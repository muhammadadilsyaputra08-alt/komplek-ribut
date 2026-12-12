plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.komplekribut.game"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.komplekribut.game"
        minSdk = 24
        targetSdk = 34
        versionCode = 3
        versionName = "1.2.0"
    }

    // Penandatanganan rilis: isi via env/GitHub Secrets (lihat README). Tanpa itu, APK debug tetap bisa dipasang.
    val ksPath = System.getenv("KR_KEYSTORE_PATH")?.takeIf { it.isNotBlank() }
    signingConfigs {
        if (ksPath != null && file(ksPath).exists()) {
            create("release") {
                storeFile = file(ksPath)
                storePassword = System.getenv("KR_KEYSTORE_PASSWORD")
                keyAlias = System.getenv("KR_KEY_ALIAS")
                keyPassword = System.getenv("KR_KEY_PASSWORD")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            // Tanpa keystore rahasia → tanda tangan debug agar APK rilis tetap bisa dipasang untuk uji.
            signingConfig = signingConfigs.findByName("release") ?: signingConfigs.getByName("debug")
        }
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    kotlinOptions { jvmTarget = "17" }
    androidResources { noCompress += listOf("ogg", "glb") }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.webkit:webkit:1.11.0")
}
