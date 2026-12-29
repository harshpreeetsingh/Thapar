# Thapar

An independent, student-built campus companion prototype for Patiala. This project is unaffiliated with TIET. All classes, attendance records, meals and hostel details are sample data.

[Open Thapar](https://harshpreeetsingh.github.io/Thapar/) · [Downloads](https://github.com/harshpreeetsingh/Thapar/releases/latest)

- **Web** — open the dashboard in a modern browser.
- **Android 8+** — install the signed APK from Releases. Compare the file digest with SHA256SUMS.txt before installing.
- **iPhone and iPad** — open the website in Safari, tap Share, then Add to Home Screen. Turn on Open as Web App if available. The separate unsigned IPA is for developers who can sign and provision it for their own devices.

Plan a timetable, project attendance, manage tasks, draft hostel requests and save meals. Changes are stored locally in this browser or app. Clearing app data removes them. No university login, request submission, ordering or cross-device sync is connected. Avoid entering personal or sensitive information.

## Development

Use Node 22 or newer. Run `npm ci` and `npm run dev`. Visit `/mobile.html` for the phone simulator. With Chrome installed and the local server running on port 1421, run `npm test`.

Run `npm run build` to build the web app and copy the contents of dist into docs for GitHub Pages. Run `bash ios/build.sh` with Xcode on macOS to create the unsigned iOS archive from docs. Android uses JDK 17, Android SDK 34 and a private signing keystore. Export ANDROID_HOME, THAPAR_KEYSTORE and THAPAR_PASS, then run `bash android/build.sh`. Keep keys outside Git.

## Community

[Join the Discord](https://discord.gg/yzRuSd8bgT) for setup help, troubleshooting and ideas. Mention **Thapar** in **#app-support**. Use GitHub Issues for reproducible bugs and report security concerns privately.
