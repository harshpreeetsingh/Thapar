#!/bin/bash
set -euo pipefail
tools="$ANDROID_HOME/build-tools/34.0.0"
jar="$ANDROID_HOME/platforms/android-34/android.jar"
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
mkdir -p build "$out/classes" "$out/dex" "$out/res/mipmap-xxxhdpi"
cp public/thapar.png "$out/res/mipmap-xxxhdpi/icon.png"
"$tools/aapt2" compile --dir "$out/res" -o "$out/res.zip"
"$tools/aapt2" link -o "$out/base.apk" -I "$jar" --manifest android/AndroidManifest.xml -A docs "$out/res.zip"
javac -source 8 -target 8 -classpath "$jar" -d "$out/classes" android/Main.java
"$tools/d8" --min-api 26 --lib "$jar" --output "$out/dex" "$out"/classes/io/github/harshpreeetsingh/thapar/*.class
(cd "$out/dex" && zip -q ../base.apk classes.dex)
"$tools/zipalign" -f 4 "$out/base.apk" "$out/aligned.apk"
apk=build/Thapar-1.0.0.apk
"$tools/apksigner" sign --ks "$THAPAR_KEYSTORE" --ks-pass env:THAPAR_PASS --out "$apk" "$out/aligned.apk"
"$tools/apksigner" verify --verbose --print-certs "$apk"
