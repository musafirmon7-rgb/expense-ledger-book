# Expense Ledger Book

Expense Ledger Book is an Android app for recording income and expenses, managing categories and groups, tracking multiple currencies, attaching receipt photos, and creating reports. Records are saved locally on the device. Optional Supabase room sync and online exchange-rate updates are available when configured.

## Build the Android app

Pushes to the repository and manual workflow runs build a debug APK with GitHub Actions. Download `app-debug.apk` from the `ExpenseLedger-APK` artifact and install it on an Android device. The debug APK is intended for testing and direct installation, not Play Store distribution.

The workflow downloads the app's versioned JavaScript libraries and bundles them into the APK so ledger screens, PDF generation, and QR tools work without a network connection. Exchange-rate refresh and Supabase sync require internet access.

## Build locally

Install Java 17, Android SDK platform 35, Android build-tools 35.0.0, and Gradle 8.9, then run:

```sh
bash ledger/fetch-libs.sh
gradle --no-daemon -p ledger assembleDebug
```

The APK is written to `ledger/app/build/outputs/apk/debug/app-debug.apk`. Back up your ledger from the app before uninstalling it or moving to a new device.
