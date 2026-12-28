#!/bin/bash
set -euo pipefail
app=build/ios/Payload/Thapar.app
mkdir -p "$app/web"
cp docs/*.* "$app/web/"
sdk=$(xcrun --sdk iphoneos --show-sdk-path)
xcrun --sdk iphoneos swiftc -parse-as-library -O -sdk "$sdk" -target arm64-apple-ios15.0 ios/Main.swift -o "$app/Thapar"
sips -z 120 120 public/thapar.png --out "$app/Icon@2x.png"
sips -z 180 180 public/thapar.png --out "$app/Icon@3x.png"
cat > "$app/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
<key>CFBundleName</key><string>Thapar</string>
<key>CFBundleDisplayName</key><string>Thapar</string>
<key>CFBundleExecutable</key><string>Thapar</string>
<key>CFBundleIdentifier</key><string>io.github.harshpreeetsingh.thapar</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleVersion</key><string>1</string>
<key>CFBundleShortVersionString</key><string>1.0.0</string>
<key>MinimumOSVersion</key><string>15.0</string>
<key>UIDeviceFamily</key><array><integer>1</integer><integer>2</integer></array>
<key>CFBundleIconFiles</key><array><string>Icon</string></array>
<key>UILaunchScreen</key><dict/>
</dict></plist>
PLIST
plutil -lint "$app/Info.plist"
file "$app/Thapar"
(cd build/ios && zip -qr Thapar-1.0.0-unsigned.ipa Payload)
