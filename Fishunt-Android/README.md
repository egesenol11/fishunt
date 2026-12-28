# Fishunt – Android Studio projesi

Oyun (HTML/JS) bir WebView içinde çevrimdışı çalışır. Kayıtlar WebView localStorage'ında tutulur.

## Çalıştırma
1. Android Studio'yu (güncel kararlı sürüm) aç → **Open** → bu klasörü seç.
2. Gradle Sync'i bekle (gradle-wrapper.jar yoksa Studio kendi Gradle'ını kullanır / otomatik indirir).
3. Telefon veya emülatör seç → ▶ Run.

## Yazı tipi (önerilir)
`app/src/main/assets/fonts/PressStart2P-Regular.ttf` dosyasını ekle (Google Fonts, OFL lisanslı, ücretsiz).
Yoksa oyun sistem monospace yazı tipiyle açılır.

## Play Store'a hazırlık
- `applicationId` (app/build.gradle.kts) kalıcıdır; yüklemeden önce son halini ver.
- Build → Generate Signed App Bundle (.aab). Anahtar dosyanı (keystore) yedekle!
- targetSdk 36: Google Play'in 31 Ağustos 2026 sonrası şartı.
- Kişisel hesaplarda üretime çıkmadan önce 12 test kullanıcısı ile 14 günlük kapalı test gerekir.
- Gizlilik politikası linki ve içerik derecelendirme formu gerekir.

## Notlar
- Oyunun kendisini düzenlemek için: `app/src/main/assets/index.html`
- Sıralama tablosu uygulamada kapalıdır (kendi sunucun olunca bağlanır).

## Reklam (AdMob bağlı, test kimlikleriyle)
Günlük sandıktaki "REKLAM İZLE" AdMob ödüllü reklam gösterir; reklam bitince ödül verilir. Reklam yüklenemediyse (internet yok, doldurulamadı) ödül direkt verilir.
Şu an Google'ın TEST kimlikleri kullanılıyor. Yayından önce değiştir:
- `AndroidManifest.xml` -> `com.google.android.gms.ads.APPLICATION_ID` (AdMob uygulama kimliği)
- `MainActivity.kt` -> `adUnit` (ödüllü reklam birimi kimliği)
Play Console'da "Reklam kimliği" ve Veri güvenliği formunu reklam kullandığına göre doldur.

## Play Store için imzalı AAB (bir kez kurulum)
1. Yükleme anahtarı üret (kendi bilgisayarında, JDK ile):
   `keytool -genkeypair -v -keystore fishunt-upload.jks -alias fishunt -keyalg RSA -keysize 2048 -validity 10000`
   Dosyayı ve şifreyi güvenli yerde yedekle.
2. GitHub > Settings > Secrets and variables > Actions: `KEYSTORE_BASE64` (dosyanın base64'ü: `base64 -w0 fishunt-upload.jks`), `KEYSTORE_PASSWORD`, `KEY_ALIAS` (fishunt), `KEY_PASSWORD`.
3. `app/build.gradle.kts` içindeki `versionCode` değerini artırıp android-app dalına gönder: Actions > "Play AAB (release)" kendiliğinden çalışır. Çıkan `Fishunt-release-aab` dosyasını Play Console'a yükle (Play App Signing açık olsun).
4. Her yeni sürümde `app/build.gradle.kts` içinde `versionCode` değerini artır.
