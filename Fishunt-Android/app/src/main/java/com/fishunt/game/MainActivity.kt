package com.fishunt.game

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.util.Base64
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import java.io.File
import androidx.credentials.CredentialManager
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.NoCredentialException
import androidx.lifecycle.lifecycleScope
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import kotlinx.coroutines.launch
import com.android.billingclient.api.AcknowledgePurchaseParams
import com.android.billingclient.api.BillingClient
import com.android.billingclient.api.BillingClientStateListener
import com.android.billingclient.api.BillingFlowParams
import com.android.billingclient.api.BillingResult
import com.android.billingclient.api.ConsumeParams
import com.android.billingclient.api.PendingPurchasesParams
import com.android.billingclient.api.Purchase
import com.android.billingclient.api.PurchasesUpdatedListener
import com.android.billingclient.api.ProductDetails
import com.android.billingclient.api.QueryProductDetailsParams
import com.android.billingclient.api.QueryPurchasesParams
import org.json.JSONObject
import com.google.android.gms.ads.AdError
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.MobileAds
import com.google.android.gms.ads.rewarded.RewardedAd
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback

class MainActivity : AppCompatActivity() {

    private lateinit var web: WebView
    private var rewarded: RewardedAd? = null

    // Firebase > Authentication > Google sağlayıcısındaki Web client ID
    private val webClientId = "687496703283-e8lpjva5f9c9t21acq8n5k1vsp0627r4.apps.googleusercontent.com"

    private fun gsi(token: String, err: String) {
        web.evaluateJavascript("window.__gsi&&window.__gsi(${JSONObject.quote(token)},${JSONObject.quote(err)})", null)
    }
    private var loadingAd = false
    @Volatile private var vibOn = true

    // ---- Google Play Faturalandırma (uygulama içi satın alma) ----
    // Ürün kimlikleri Play Console > Uygulama içi ürünler'de aynen bu adlarla açılmalı.
    private val skus = listOf("fh_starter", "fh_gem_50", "fh_gem_150", "fh_gem_400", "fh_gem_1000")
    private val oneTime = setOf("fh_starter")          // tek seferlik: tüketilmez, onaylanır (acknowledge)
    private var billing: BillingClient? = null
    private val details = HashMap<String, ProductDetails>()
    private var pageReady = false
    private val pendingJs = ArrayList<String>()

    private fun js(code: String) {
        runOnUiThread { if (pageReady) web.evaluateJavascript(code, null) else pendingJs.add(code) }
    }
    private fun iapResult(sku: String, ok: Boolean, msg: String) {
        js("window.__iapResult&&window.__iapResult(${JSONObject.quote(sku)},$ok,${JSONObject.quote(msg)})")
    }
    private fun sendPrices() {
        val o = JSONObject()
        details.forEach { (k, d) -> d.oneTimePurchaseOfferDetails?.let { o.put(k, it.formattedPrice) } }
        js("window.__iapPrices&&window.__iapPrices(${JSONObject.quote(o.toString())})")
    }

    private val purchasesListener = PurchasesUpdatedListener { r, list ->
        when (r.responseCode) {
            BillingClient.BillingResponseCode.OK -> list?.forEach { handlePurchase(it, true) }
            BillingClient.BillingResponseCode.USER_CANCELED -> iapResult(lastSku, false, "")
            BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED -> { queryOwned(); iapResult(lastSku, false, "Bu ürün zaten sahipsin") }
            else -> iapResult(lastSku, false, "Satın alma tamamlanamadı")
        }
    }
    private var lastSku = ""

    private fun handlePurchase(p: Purchase, fresh: Boolean) {
        val bc = billing ?: return
        val sku = p.products.firstOrNull() ?: return
        if (p.purchaseState == Purchase.PurchaseState.PENDING) {
            if (fresh) iapResult(sku, false, "Ödeme onay bekliyor. Onaylanınca ürün eklenecek.")
            return
        }
        if (p.purchaseState != Purchase.PurchaseState.PURCHASED) return
        if (sku in oneTime) {
            if (!p.isAcknowledged) {
                bc.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.purchaseToken).build()) { r ->
                    if (r.responseCode == BillingClient.BillingResponseCode.OK) iapResult(sku, true, "")
                }
            }
        } else {
            // Önce oyuna ver, sonra tüket. Tüketme başarısız olursa bir sonraki açılışta tekrar denenir.
            iapResult(sku, true, "")
            bc.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(p.purchaseToken).build()) { _, _ -> }
        }
    }

    private fun queryOwned() {
        val bc = billing ?: return
        if (!bc.isReady) return
        bc.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build()) { r, list ->
            if (r.responseCode == BillingClient.BillingResponseCode.OK) list.forEach { handlePurchase(it, false) }
        }
    }

    private fun connectBilling() {
        if (billing?.isReady == true) return
        val bc = billing ?: BillingClient.newBuilder(this)
            .setListener(purchasesListener)
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .enableAutoServiceReconnection()
            .build().also { billing = it }
        bc.startConnection(object : BillingClientStateListener {
            override fun onBillingSetupFinished(r: BillingResult) {
                if (r.responseCode != BillingClient.BillingResponseCode.OK) return
                val q = QueryProductDetailsParams.newBuilder().setProductList(skus.map {
                    QueryProductDetailsParams.Product.newBuilder().setProductId(it).setProductType(BillingClient.ProductType.INAPP).build()
                }).build()
                bc.queryProductDetailsAsync(q) { res, result ->
                    if (res.responseCode == BillingClient.BillingResponseCode.OK) {
                        result.productDetailsList.forEach { details[it.productId] = it }
                        sendPrices()
                    }
                }
                queryOwned()
            }
            override fun onBillingServiceDisconnected() {}
        })
    }

    // YAYIN ÖNCESİ: bunu kendi AdMob ödüllü reklam birimi kimliğinle değiştir (şu an Google'ın TEST kimliği).
    private val adUnit = "ca-app-pub-3940256099942544/5224354917"

    private fun loadAd() {
        if (loadingAd || rewarded != null) return
        loadingAd = true
        RewardedAd.load(this, adUnit, AdRequest.Builder().build(), object : RewardedAdLoadCallback() {
            override fun onAdLoaded(ad: RewardedAd) { rewarded = ad; loadingAd = false }
            override fun onAdFailedToLoad(e: LoadAdError) { rewarded = null; loadingAd = false }
        })
    }

    private fun adResult(ok: Boolean) {
        web.evaluateJavascript("window.__adResult&&window.__adResult($ok)", null)
    }

    @SuppressLint("SetJavaScriptEnabled", "JavascriptInterface")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        MobileAds.initialize(this) {}
        loadAd()
        connectBilling()

        val loader = WebViewAssetLoader.Builder()
            .addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        web = object : WebView(this) {
            // Sistem dokunma/uzun basma titreşimlerini tamamen kapat: titreşim sadece oyunun kendi ayarıyla çalışır
            override fun performHapticFeedback(feedbackConstant: Int): Boolean = false
            override fun performHapticFeedback(feedbackConstant: Int, flags: Int): Boolean = false
        }.apply {
            isHapticFeedbackEnabled = false
            isLongClickable = false
            setOnLongClickListener { true }
            setBackgroundColor(Color.parseColor("#1A1626"))
            overScrollMode = View.OVER_SCROLL_NEVER
            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true                       // localStorage (kayıt) için şart
                mediaPlaybackRequiresUserGesture = false       // müzik/ses
                allowFileAccess = false
                allowContentAccess = false
                cacheMode = WebSettings.LOAD_DEFAULT
                textZoom = 100
            }
            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(v: WebView, r: WebResourceRequest): WebResourceResponse? =
                    loader.shouldInterceptRequest(r.url)
                override fun onPageFinished(v: WebView, url: String?) {
                    pageReady = true
                    pendingJs.forEach { v.evaluateJavascript(it, null) }
                    pendingJs.clear()
                    if (details.isNotEmpty()) sendPrices()
                }
            }
            addJavascriptInterface(Bridge(), "Android")
            loadUrl("https://appassets.androidplatform.net/index.html")
        }
        setContentView(web)

        // Çentik / sistem çubukları: oyun zaten env(safe-area-inset-*) kullanıyor, WebView'a boşluk veriyoruz.
        ViewCompat.setOnApplyWindowInsetsListener(web) { v, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.displayCutout())
            v.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            WindowInsetsCompat.CONSUMED
        }
        WindowInsetsControllerCompat(window, window.decorView).isAppearanceLightStatusBars = false
        hideBars()

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                // Açık menü/dükkan varsa kapat, yoksa uygulamadan çık
                web.evaluateJavascript("(function(){return window.__back?window.__back():false})()") { r ->
                    if (r != "true") {
                        isEnabled = false
                        onBackPressedDispatcher.onBackPressed()
                    }
                }
            }
        })
    }

    private fun cancelVibration() {
        try {
            val v: Vibrator? = if (Build.VERSION.SDK_INT >= 31)
                (getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager).defaultVibrator
            else @Suppress("DEPRECATION") (getSystemService(Context.VIBRATOR_SERVICE) as Vibrator)
            v?.cancel()
        } catch (e: Exception) {}
    }

    // Tam ekran: saat, bildirim ve gezinme çubuğu gizli; kenardan kaydırınca geçici görünür.
    private fun hideBars() {
        val c = WindowInsetsControllerCompat(window, window.decorView)
        c.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        c.hide(WindowInsetsCompat.Type.systemBars())
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideBars()
    }

    override fun onPause() {
        super.onPause()
        web.onPause()
        web.pauseTimers()   // arka planda müzik ve oyun döngüsü durur
    }

    override fun onResume() {
        super.onResume()
        web.onResume()
        web.resumeTimers()
        connectBilling()
        queryOwned()
    }

    override fun onDestroy() {
        web.destroy()
        super.onDestroy()
    }

    inner class Bridge {
        @JavascriptInterface
        fun vibrate(ms: Int) {
            if (!vibOn) return
            val d = ms.coerceIn(1, 500).toLong()
            val v: Vibrator? = if (Build.VERSION.SDK_INT >= 31)
                (getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager).defaultVibrator
            else @Suppress("DEPRECATION") (getSystemService(Context.VIBRATOR_SERVICE) as Vibrator)
            v?.vibrate(VibrationEffect.createOneShot(d, VibrationEffect.DEFAULT_AMPLITUDE))
        }

        @JavascriptInterface
        fun shareImage(base64Png: String, text: String) {
            try {
                val bytes = Base64.decode(base64Png, Base64.DEFAULT)
                val dir = File(cacheDir, "images").apply { mkdirs() }
                val f = File(dir, "fishunt.png")
                f.writeBytes(bytes)
                val uri = FileProvider.getUriForFile(this@MainActivity, "$packageName.fileprovider", f)
                runOnUiThread {
                    val i = Intent(Intent.ACTION_SEND).apply {
                        type = "image/png"
                        putExtra(Intent.EXTRA_STREAM, uri)
                        putExtra(Intent.EXTRA_TEXT, text)
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    }
                    startActivity(Intent.createChooser(i, null))
                }
            } catch (e: Exception) { /* paylaşım başarısızsa sessizce geç */ }
        }

        // Google ile giriş: WebView içinde Google girişi engelli olduğu için yerel Credential Manager kullanılır.
        @JavascriptInterface
        fun googleSignIn() {
            runOnUiThread {
                val cm = CredentialManager.create(this@MainActivity)
                val opt = GetGoogleIdOption.Builder()
                    .setFilterByAuthorizedAccounts(false)
                    .setServerClientId(webClientId)
                    .setAutoSelectEnabled(false)
                    .build()
                val req = GetCredentialRequest.Builder().addCredentialOption(opt).build()
                lifecycleScope.launch {
                    try {
                        val c = cm.getCredential(this@MainActivity, req).credential
                        if (c is CustomCredential && c.type == GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL) {
                            gsi(GoogleIdTokenCredential.createFrom(c.data).idToken, "")
                        } else gsi("", "fail")
                    } catch (e: GetCredentialCancellationException) {
                        gsi("", "cancel")
                    } catch (e: NoCredentialException) {
                        gsi("", "nogoogle")
                    } catch (e: Exception) {
                        gsi("", "fail")
                    }
                }
            }
        }

        // Reklam hazır değilse (internet yok, doldurulamadı) ödül direkt verilir.
        @JavascriptInterface
        fun showRewardedAd() {
            runOnUiThread {
                val ad = rewarded
                if (ad == null) { adResult(true); loadAd(); return@runOnUiThread }
                var earned = false
                ad.fullScreenContentCallback = object : FullScreenContentCallback() {
                    override fun onAdDismissedFullScreenContent() { rewarded = null; adResult(earned); loadAd() }
                    override fun onAdFailedToShowFullScreenContent(e: AdError) { rewarded = null; adResult(true); loadAd() }
                }
                ad.show(this@MainActivity) { earned = true }
            }
        }

        @JavascriptInterface
        fun setVibration(on: Boolean) {
            vibOn = on
            if (!on) cancelVibration()
        }

        @JavascriptInterface
        fun buyProduct(sku: String) {
            runOnUiThread {
                lastSku = sku
                val bc = billing
                val d = details[sku]
                if (bc == null || !bc.isReady || d == null) {
                    connectBilling()
                    iapResult(sku, false, "Google Play şu an kullanılamıyor, biraz sonra tekrar dene")
                    return@runOnUiThread
                }
                val pr = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(d).build()
                val r = bc.launchBillingFlow(this@MainActivity, BillingFlowParams.newBuilder().setProductDetailsParamsList(listOf(pr)).build())
                if (r.responseCode != BillingClient.BillingResponseCode.OK) iapResult(sku, false, "Satın alma başlatılamadı")
            }
        }

        @JavascriptInterface
        fun share(text: String) {
            runOnUiThread {
                val i = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_TEXT, text)
                }
                startActivity(Intent.createChooser(i, null))
            }
        }
    }
}
