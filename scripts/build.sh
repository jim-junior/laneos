#!/usr/bin/env bash

set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"

PROFILE_DIR="$PROJECT_ROOT/profile"
OUTPUT_DIR="$PROJECT_ROOT/out"
WORK_ROOT="$PROJECT_ROOT/work"

mkdir -p "$OUTPUT_DIR" "$WORK_ROOT"

WORK_DIR="$(mktemp -d "$WORK_ROOT/build.XXXXXXXX")"

echo "Building LaneOS..."
echo "Profile: $PROFILE_DIR"
echo "Output:  $OUTPUT_DIR"
echo "Work:    $WORK_DIR"

sudo mkarchiso \
    -v \
    -m iso \
    -w "$WORK_DIR" \
    -o "$OUTPUT_DIR" \
    "$PROFILE_DIR"

echo "Build completed successfully."

ls -lh "$OUTPUT_DIR"/*.iso
