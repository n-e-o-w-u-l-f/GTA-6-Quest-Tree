#!/usr/bin/env bash
set -euo pipefail

# SixNG v0.58.1 has an official Linux x86_64 release. Keep this version pinned
# and verify the publisher's SHA-256 before extracting any executable.
SIXNG_VERSION="${SIXNG_VERSION:-v0.58.1}"
if [ "$SIXNG_VERSION" != "v0.58.1" ]; then
  echo "BLOCKED: No pinned checksum is configured for $SIXNG_VERSION." >&2
  exit 2
fi
SIXNG_ARCHIVE="SixNG-v0.58.1-linux-x64.tar.gz"
SIXNG_SHA256="9e559a6c09fb6162d47a2f7368bc610582073c5f7cf067f4ce18f4a658e4bad4"
SIXNG_BIN_DIR="${SIXNG_BIN_DIR:-$HOME/.local/opt/SixNG-v0.58.1}"
SIXNG_URL="https://github.com/holdmysocks/SixNG/releases/download/v0.58.1/$SIXNG_ARCHIVE"

marker="$SIXNG_BIN_DIR/.sixng-release-sha256"
if [ -x "$SIXNG_BIN_DIR/sixng" ] && [ -x "$SIXNG_BIN_DIR/sixng-gui" ] && [ -f "$marker" ]; then
  IFS= read -r installed_sha < "$marker"
  if [ "$installed_sha" = "$SIXNG_SHA256" ]; then
    echo "SIXNG_READY: $SIXNG_BIN_DIR (v0.58.1, release marker verified)"
    exit 0
  fi
fi

for cmd in curl sha256sum tar find cp; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "BLOCKED: Required command not found: $cmd" >&2
    exit 2
  fi
done

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
archive="$tmp/$SIXNG_ARCHIVE"
unpack="$tmp/unpack"
mkdir -p "$unpack" "$(dirname "$SIXNG_BIN_DIR")"

echo "Downloading official SixNG $SIXNG_VERSION Linux x86_64 release..."
curl --fail --location --silent --show-error "$SIXNG_URL" --output "$archive"
printf '%s  %s\n' "$SIXNG_SHA256" "$archive" | sha256sum --check --status || {
  echo "BLOCKED: SixNG archive SHA-256 mismatch; refusing to install." >&2
  exit 3
}

tar -xzf "$archive" -C "$unpack"
cli="$(find "$unpack" -type f -name sixng -print -quit)"
gui="$(find "$unpack" -type f -name sixng-gui -print -quit)"
if [ -z "$cli" ] || [ -z "$gui" ] || [ "$(dirname "$cli")" != "$(dirname "$gui")" ]; then
  echo "BLOCKED: Release archive does not contain sixng and sixng-gui together." >&2
  exit 3
fi

release_dir="$(dirname "$cli")"
staging="$tmp/install"
mkdir -p "$staging"
cp -a "$release_dir/." "$staging/"
if [ ! -f "$staging/sixng" ] || [ ! -f "$staging/sixng-gui" ]; then
  echo "BLOCKED: Extracted release layout is not supported." >&2
  exit 3
fi
chmod u+x "$staging/sixng" "$staging/sixng-gui"
mkdir -p "$SIXNG_BIN_DIR"
cp -a "$staging/." "$SIXNG_BIN_DIR/"
printf '%s\\n' "$SIXNG_SHA256" > "$marker"

test -x "$SIXNG_BIN_DIR/sixng"
test -x "$SIXNG_BIN_DIR/sixng-gui"
echo "SIXNG_READY: $SIXNG_BIN_DIR (v0.58.1, SHA-256 verified)"
