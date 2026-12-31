#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cp "$ROOT_DIR/config/affiliate-links.json" "$ROOT_DIR/site/data/affiliate-links.json"
echo "Synced config/affiliate-links.json -> site/data/affiliate-links.json"
