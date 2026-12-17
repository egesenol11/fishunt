plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    // Sabit debug imzası: Firebase/Google girişi için SHA-1 parmak izi her derlemede aynı kalsın
    signingConfigs {
        getByName("debug") {
            storeFile = file("debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
    }

    // Play'e yüklenecek imza (yükleme anahtarı): GitHub Secrets'tan gelir. Yoksa release imzasız derlenir.
    val upKs = System.getenv("KEYSTORE_FILE")
    if (upKs != null && file(upKs).exists()) {
        signingConfigs.create("upload") {
            storeFile = file(upKs)
            storePassword = System.getenv("KEYSTORE_PASSWORD")
            keyAlias = System.getenv("KEY_ALIAS")
            keyPassword = System.getenv("KEY_PASSWORD")
        }
    }

    namespace = "com.fishunt.game"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.fishunt.game"   // Play'e yüklemeden ÖNCE kalıcı olarak seç, sonra değiştirilemez
        minSdk = 26
        targetSdk = 36                       // Google Play: 31 Ağustos 2026'dan beri API 36 şart
        versionCode = 1
        versionName = "1.0.0"
    }

    buildTypes {
        release {
            signingConfigs.findByName("upload")?.let { signingConfig = it }
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

kotlin {
    compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) }
}

dependencies {
    implementation("androidx.core:core-ktx:1.16.0")
    implementation("androidx.appcompat:appcompat:1.7.1")
    implementation("androidx.activity:activity-ktx:1.10.1")
    implementation("androidx.webkit:webkit:1.14.0")
    implementation("com.google.android.gms:play-services-ads:24.4.0")
    implementation("androidx.credentials:credentials:1.5.0")
    implementation("androidx.credentials:credentials-play-services-auth:1.5.0")
    implementation("com.google.android.libraries.identity.googleid:googleid:1.1.1")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.9.0")
    implementation("com.android.billingclient:billing-ktx:8.0.0")
}
