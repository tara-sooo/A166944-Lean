#!/bin/sh
set -eu
cd "$(dirname "$0")"
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
export LEAN_PATH="$out"
lean --version
build() {
    (cd "$1" && lean -j1 -DwarningAsError=true -E hasSorry \
      -o "$out/$2.olean" "$2.lean")
}
build ../round-02 PrimeHistoryEnvelope
build . Visits
build . Window
build . Covariance
python3 --version
python3 -B replay.py > "$out/replay.json"
cmp "$out/replay.json" replay.json
echo 'Round 55 finite checks passed.'
