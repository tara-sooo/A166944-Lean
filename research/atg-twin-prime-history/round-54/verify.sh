#!/bin/sh
# Rebuild the lightweight dependency chain including the R53 graph.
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
build ../round-08 TrialSix
build ../round-53 PrimeGraph
build . Residual
build . Balance
build . Amplification
build . Example
python3 --version
python3 -B replay.py > "$out/replay.json"
cmp replay.json "$out/replay.json"
echo 'Round 54 finite checks passed.'
