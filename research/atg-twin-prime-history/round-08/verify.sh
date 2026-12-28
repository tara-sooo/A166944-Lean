#!/bin/sh
# Run from this directory with the repository's lean-toolchain on PATH.
set -eu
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
build ../round-06 Pair216
for mod in Colours Fibre Wedges Four
do
    build ../round-07 "$mod"
done
for mod in TrialSix ScaleOne Nested Cancellation ScaleShift TwoColumns GridTwo MatchedSums
do
    build . "$mod"
done
g++ -std=c++17 -Wall -Wextra -Werror -O3 census.cpp -o "$out/census"
"$out/census" > "$out/census.txt"
cmp census.txt "$out/census.txt"
python3 -B check_tensor.py > "$out/replay.json"
cmp replay.json "$out/replay.json"
python3 -B check_grid.py > "$out/grid.json"
cmp grid.json "$out/grid.json"
echo 'Round 08 finite checks passed.'
