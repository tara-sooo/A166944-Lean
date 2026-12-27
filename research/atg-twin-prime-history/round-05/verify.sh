#!/bin/sh
# Run with sh verify.sh in this directory, using the repository's pinned Lean.
set -eu
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
export LEAN_PATH="$out"
lean --version
(cd ../round-02 &&
  lean -DwarningAsError=true -o "$out/PrimeHistoryEnvelope.olean" PrimeHistoryEnvelope.lean)
(cd ../round-03 &&
  lean -DwarningAsError=true -o "$out/EightLeaves.olean" EightLeaves.lean)
(
  cd ../round-04
  for mod in ActualPair LiftForms CyclicJets
  do
    lean -DwarningAsError=true -o "$out/$mod.olean" "$mod.lean"
  done
  lean -DwarningAsError=true PairTraces.lean
  python3 -B replay.py > "$out/round04.json"
  cmp replay.json "$out/round04.json"
)
for mod in ProfileRank TraceCutoff Residual StarSeeds FiveRoots FourForms
do
  lean -DwarningAsError=true -o "$out/$mod.olean" "$mod.lean"
done
python3 -B replay.py > "$out/round05.json"
cmp replay.json "$out/round05.json"
echo 'Round 04 and Round 05 finite checks passed.'
