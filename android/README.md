# Android app

A [Trusted Web Activity](https://developer.chrome.com/docs/android/trusted-web-activity): a small app that opens the [live page](https://skaffa.github.io/albert-heijn-bonuskaart-generator/) full screen in Chrome.

A change to the page shows up in the app by itself. A new build is only needed to change the app's name, icon, colours or address.

## Building

You need JDK 17 or newer and the Android SDK. Android Studio has both.

1. Put `bonuskaart.keystore` and `signing.properties` in this folder. They are not in this repo and should never be: anyone who has them can make updates that phones accept as the real app.
2. For an update, raise `versionCode` in `app/build.gradle.kts`, so phones know it is newer.
3. Run `./gradlew assembleRelease` (on Windows `gradlew.bat assembleRelease`).

The app ends up in `app/build/outputs/apk/release/app-release.apk`.

## If the app shows an address bar

The site has to confirm that it trusts the app, in [`.well-known/assetlinks.json`](https://skaffa.github.io/.well-known/assetlinks.json) in the `skaffa.github.io` repo. The fingerprint in that file has to match the signing key:

```bash
keytool -list -v -keystore bonuskaart.keystore -alias bonuskaart
```
