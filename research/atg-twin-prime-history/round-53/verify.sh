#!/bin/sh
# Use the repository lean-toolchain and Python 3.10+.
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
build . PrimeGraph
build . Boundary
build . Frontier
python3 --version
python3 -B routing.py > "$out/routing.json"
cmp routing.json "$out/routing.json"
echo 'Round 53 finite checks passed.'
