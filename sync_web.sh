#!/bin/bash
# Salin web/ → android/app/src/main/assets/web (jalankan setelah tools/build.sh)
set -e; cd "$(dirname "$0")"; rm -rf android/app/src/main/assets/web; mkdir -p android/app/src/main/assets; cp -r web android/app/src/main/assets/web; echo "synced $(du -sh android/app/src/main/assets/web | cut -f1)"
