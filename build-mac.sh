#!/bin/bash
# Subbalaxmi personal Mac build. Source and data are separate from the upstream reference checkout.
set -euo pipefail
SUBBALAXMI_PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"
export PATH="$HOME/.cargo/bin:$PATH"
if [ -z "${SDKROOT:-}" ] && [ -d /Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk ]; then
  export SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk
fi
export APPLE_SIGNING_IDENTITY="${APPLE_SIGNING_IDENTITY:--}"
cd "$SUBBALAXMI_PROJECT_ROOT/showcase/tauri/sidecar"
if [ ! -d node_modules ]; then npm ci --ignore-scripts --no-audit --no-fund; fi
npm run build
./fetch-node.sh aarch64-apple-darwin
cd ..
mkdir -p dist
cp ../desktop.html dist/
for SUBBALAXMI_ASSET_DIR in jarvis onboarding panel; do
  ditto "../$SUBBALAXMI_ASSET_DIR" "dist/$SUBBALAXMI_ASSET_DIR"
done
npx --yes --package @tauri-apps/cli@2.12.4 tauri build --bundles app --ci
