#!/bin/bash
# Build web bundle: UCS (klasik) + game.js (ESM→IIFE, three.js ikut terbundle)
set -e; cd "$(dirname "$0")/.."; export NODE_PATH=/opt/npm-tools/node_modules
mkdir -p web/lib
cat src/ucs_engine.js src/ucs_poses_expanded.js src/ucs_register.js src/ucs_cast_komplek_ribut.js src/ucs_fight_clips.js src/ucs_family_clips.js > web/lib/ucs.js
/opt/npm-tools/node_modules/.bin/esbuild src/app.js --bundle --minify --format=iife --target=es2019 --alias:three=./vendor/three.module.js --outfile=web/game.js --log-level=warning
ls -la web/game.js web/lib/ucs.js
