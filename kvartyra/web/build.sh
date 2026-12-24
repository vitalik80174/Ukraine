#!/bin/sh
# Bundles src/app.js with three.js and the path tracer (web/package.json) into one classic script for the WebView.
# Needs esbuild: uses the one in /opt/npm-tools if present, otherwise `npx esbuild`.
cd "$(dirname "$0")"
[ -d node_modules/three-gpu-pathtracer ] || npm install --legacy-peer-deps --no-package-lock --no-audit --no-fund
ESB=/opt/npm-tools/node_modules/esbuild/bin/esbuild
[ -x "$ESB" ] || ESB="npx esbuild"
$ESB src/app.js --bundle --minify --format=iife --target=es2020 --outfile=../src/main/assets/app.js
