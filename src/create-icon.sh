#!/bin/sh
set -eu

iconset="src/set-piece-pro.iconset"
mkdir -p "$iconset"
for size in 16 32 128 256 512; do
  sips -z "$size" "$size" src/app-icon.png --out "$iconset/icon_${size}x${size}.png" >/dev/null
  if [ "$size" -le 512 ]; then
    double=$((size * 2))
    sips -z "$double" "$double" src/app-icon.png --out "$iconset/icon_${size}x${size}@2x.png" >/dev/null
  fi
done
iconutil -c icns "$iconset" -o src/icon.icns
rm -rf "$iconset"
