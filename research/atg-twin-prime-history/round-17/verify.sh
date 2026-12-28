#!/bin/sh
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT HUP INT TERM
lean=${LEAN:-lean}
"$lean" --version
(cd ../round-02 && "$lean" -DwarningAsError=true -EhasSorry -o "$tmp/PrimeHistoryEnvelope.olean" PrimeHistoryEnvelope.lean)
export LEAN_PATH="$tmp${LEAN_PATH:+:$LEAN_PATH}"
(cd ../round-14 && "$lean" -DwarningAsError=true -EhasSorry -o "$tmp/FixedFiveGate.olean" FixedFiveGate.lean)
(cd ../round-15 && "$lean" -DwarningAsError=true -EhasSorry -o "$tmp/TwinSquareParity.olean" TwinSquareParity.lean)
(cd ../round-16 && "$lean" -DwarningAsError=true -EhasSorry -o "$tmp/ActualIntegerCycles.olean" ActualIntegerCycles.lean)
"$lean" -DwarningAsError=true -EhasSorry -o "$tmp/ResidueCycle36.olean" ResidueCycle36.lean
"$lean" -DwarningAsError=true -EhasSorry ResidueCycle72.lean
