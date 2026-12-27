#!/bin/sh
# From round-06, with the repository's pinned Lean on PATH.
set -eu
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
export LEAN_PATH="$out"
lean --version
(cd ../round-02 &&
  lean -DwarningAsError=true -o "$out/PrimeHistoryEnvelope.olean" PrimeHistoryEnvelope.lean)
(cd ../round-03 &&
  lean -DwarningAsError=true -o "$out/EightLeaves.olean" EightLeaves.lean)
(cd ../round-04 &&
  lean -DwarningAsError=true -o "$out/ActualPair.olean" ActualPair.lean)
(cd ../round-05 &&
  lean -DwarningAsError=true -o "$out/StarSeeds.olean" StarSeeds.lean)
for mod in AnchorOrder LocalArea Packing Overlaps PowerPairs Pair216 Truncated216
do
  lean -DwarningAsError=true -o "$out/$mod.olean" "$mod.lean"
done
python3 -B replay.py > "$out/replay.json"
cmp replay.json "$out/replay.json"
echo 'Round 06 finite checks passed.'
