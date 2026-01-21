#!/usr/bin/env bash
set -euo pipefail

# Get the project root directory (parent of scripts/)
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "=== Building Fortran Currency Converter ==="
echo ""

# Step 1: Build all Rust crates in the workspace
echo "Step 1: Building Rust workspace..."
cd "$PROJECT_ROOT"
cargo build --release
echo "✓ Rust workspace built successfully"
echo ""

# Step 2: Generate WASM using wasm-pack
echo "Step 2: Generating WASM with wasm-pack..."
cd "$PROJECT_ROOT/wasm"
wasm-pack build --target web --release
echo "✓ WASM package generated successfully"
echo ""

# Step 3: Build the Solid web app
echo "Step 3: Building Solid web application..."
cd "$PROJECT_ROOT/web"
# Install dependencies if node_modules doesn't exist or package.json is newer
if [ ! -d "node_modules" ] || [ "package.json" -nt "node_modules" ]; then
    echo "  Installing npm dependencies..."
    bun install
fi
bun run build
echo "✓ Solid app built successfully"
echo ""

echo "=== Build Complete ==="
echo "Output locations:"
echo "  - Rust binaries: $PROJECT_ROOT/target/release/"
echo "  - WASM package:  $PROJECT_ROOT/wasm/pkg/"
echo "  - Web app:       $PROJECT_ROOT/web/dist/"
