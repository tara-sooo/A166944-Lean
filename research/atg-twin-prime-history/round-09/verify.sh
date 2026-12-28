#!/bin/sh
# Run with the pinned Lean toolchain on PATH and Python 3.10+.
set -eu
cd "$(dirname "$0")"
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
export LEAN_PATH="$out"
lean --version
build() {
    (cd "$1" && lean -DwarningAsError=true -o "$out/$2.olean" "$2.lean")
}
build ../round-02 PrimeHistoryEnvelope
build ../round-03 EightLeaves
build ../round-04 ActualPair
build ../round-05 StarSeeds
build ../round-06 PowerPairs
build ../round-07 Fibre
build ../round-08 TrialSix
for mod in Transpose Height Cover Repeated
do
    build . "$mod"
done
for name in incidence rectangles square
do
    python3 -B "$name.py" > "$out/$name.json"
    cmp "$name.json" "$out/$name.json"
done
echo 'Round 09 finite checks passed.'
