# Thapar

Independent campus dashboard demo for TIET, Patiala. It is unaffiliated with the university. Classes, attendance, meals, hostel details, and the demo profile are sample data.

[Open the web app](https://harshpreeetsingh.github.io/Thapar/) · [Downloads](https://github.com/harshpreeetsingh/Thapar/releases/latest)

## What it does

The app keeps a weekly timetable, attendance totals, an attendance calculator, assignments, hostel request drafts, and a hostel mess menu in one place. Data stays in `localStorage` on the current browser or installed app.

- **Web:** open the GitHub Pages site in a current browser.
- **Android 8+:** install the signed APK from Releases and compare it with `SHA256SUMS.txt`.
- **iPhone and iPad:** open the site in Safari, tap Share, then Add to Home Screen. Enable Open as Web App if that option appears.
- **iOS IPA:** the unsigned archive is for developers who can sign and provision it.

No university login, request submission, food ordering, or cross-device sync is connected. Do not enter personal or sensitive information.

## Run locally

Use Node 22 or newer.

```bash
npm ci
npm run dev
```

The dev server listens on port 1421. Open `/mobile.html` for the phone simulator. With Chrome installed and the server running, `npm test` runs the mobile feature checks. `npm run lint` checks the source, and `npm run build` writes the production files to `dist/` and copies them into `docs/` for GitHub Pages.

## Design notes

The UI is a React single-page app built with Vite. Production output is a single HTML file so the same build can be served from GitHub Pages, packed into the Android WebView, and loaded by the iOS wrapper. Hash routes (`#schedule`, `#attendance`, `#tasks`, `#services`, `#hostel`, `#mess`) keep reloads and shared links on the current page. A service worker caches the shell for offline reloads over HTTPS.

Android and iOS builds wrap that static site. The Android WebView blocks network loads; GitHub links open in the system browser. Native packages from the v1.0.0 release were built and inspected, not tested on physical devices.

## Limitations

Attendance figures and the timetable are examples, not a live TIET feed. Editing a day stores a local override; **Restore sample day** puts the generated sample back. Hostel drafts are labelled as local and are never sent to FretBox. The attendance calculator assumes equally weighted classes and does not change the stored record.

## Native builds

`bash ios/build.sh` needs Xcode on macOS and writes an unsigned IPA from `docs/`. Android needs JDK 17, Android SDK 34, and a private keystore. Export `ANDROID_HOME`, `THAPAR_KEYSTORE`, and `THAPAR_PASS`, then run `bash android/build.sh`. Keep signing keys out of Git.

## Community

[Join the Discord](https://discord.gg/yzRuSd8bgT) for setup help, troubleshooting, and ideas. Mention **Thapar** in **#app-support**. Use GitHub Issues for reproducible bugs, and report security concerns privately.

## License

MIT. See [LICENSE](LICENSE).
