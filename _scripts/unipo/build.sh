#!/bin/bash
# Refresh the vendored explorer with Node 20+ and npm. Jekyll needs no JS build.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
out="$here/../../demos/unipo/dist"
rev=b09426ed1c226d569d51c9b383aa78b0acd7ae04
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"
curl -fsSL "https://codeload.github.com/poloclub/unipo/tar.gz/$rev" |
  tar -xz --strip-components=1
patch -p1 < "$here/rail.patch"
npm ci --ignore-scripts --no-audit --no-fund
node_modules/.bin/svelte-kit sync
cp "$here/build.mjs" .
echo 'export const base = "https://poloclub.github.io/unipo";' > paths.js
echo 'import { mount } from "svelte";
import Explorer from "./src/routes/+page.svelte";
mount(Explorer, { target: document.body });' > explorer.js
export VITE_STEP_DATA_BASE=https://huggingface.co/datasets/aereecho/xpo-explainer-data/resolve/main
node build.mjs
mkdir -p "$out"
cp dist/explorer.{js,css} dist/NOTICES.txt "$out/"
