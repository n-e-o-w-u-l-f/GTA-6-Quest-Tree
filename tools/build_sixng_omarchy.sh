#!/usr/bin/env bash
set -euo pipefail

SIXNG_SOURCE_DIR="${SIXNG_SOURCE_DIR:-$HOME/src/SixNG}"
if ! command -v cargo >/dev/null 2>&1 || ! command -v rustc >/dev/null 2>&1; then
  echo "BLOCKED: Rust and Cargo are required on Omarchy." >&2
  exit 2
fi
if [ ! -f "$SIXNG_SOURCE_DIR/Cargo.toml" ]; then
  echo "BLOCKED: SixNG source checkout not found at $SIXNG_SOURCE_DIR." >&2
  echo "Set SIXNG_SOURCE_DIR to the existing SixNG source directory." >&2
  exit 2
fi
version="$(rustc --version | awk '{print $2}')"
if [ "$(printf '%s\n' 1.85.0 "$version" | sort -V | head -n1)" != "1.85.0" ]; then
  echo "BLOCKED: SixNG requires Rust 1.85 or newer; found $version." >&2
  exit 2
fi

cd "$SIXNG_SOURCE_DIR"
echo "Building SixNG CLI + GUI on Omarchy (Linux); Linux is not listed as a supported platform in the current README, so this is a compatibility check."
cargo build --release --no-default-features -p sixng-cli -p sixng-gui
test -x target/release/sixng
test -x target/release/sixng-gui
echo "BUILD_OK: $SIXNG_SOURCE_DIR/target/release/sixng"
echo "BUILD_OK: $SIXNG_SOURCE_DIR/target/release/sixng-gui"
