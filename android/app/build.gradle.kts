import java.util.Properties

plugins {
    id("com.android.application")
}

// The signing key is not in this repo, see README.md. Without it the build still works, but the app is unsigned.
val signing = Properties()
rootProject.file("signing.properties").takeIf { it.exists() }?.inputStream()?.use { signing.load(it) }

android {
    namespace = "io.github.skaffa.bonuskaart"
    compileSdk = 36

    defaultConfig {
        applicationId = "io.github.skaffa.bonuskaart"
        minSdk = 26
        targetSdk = 36
        versionCode = 1
        versionName = "1.0"
    }

    signingConfigs {
        if (!signing.isEmpty) {
            create("release") {
                storeFile = rootProject.file(signing.getProperty("storeFile"))
                storePassword = signing.getProperty("storePassword")
                keyAlias = signing.getProperty("keyAlias")
                keyPassword = signing.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
            signingConfig = signingConfigs.findByName("release")
        }
    }
}

dependencies {
    implementation("com.google.androidbrowserhelper:androidbrowserhelper:2.8.0")
}
