#!/bin/zsh
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR/apps/web"

echo "Building static export for Thailand Market Twin (Academic)..."
npm run build

echo "Deploying to Cloudflare Pages (thailand-market-twin-academic)..."
npx wrangler pages deploy out --project-name=thailand-market-twin-academic --branch=main
