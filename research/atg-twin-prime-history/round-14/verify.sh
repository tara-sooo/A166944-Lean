#!/bin/sh
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT HUP INT TERM
lean=${LEAN:-lean}
("$lean" --version; cd ../round-02 && "$lean" -DwarningAsError=true -EhasSorry -o "$tmp/PrimeHistoryEnvelope.olean" PrimeHistoryEnvelope.lean)
LEAN_PATH="$tmp${LEAN_PATH:+:$LEAN_PATH}" "$lean" -DwarningAsError=true -EhasSorry FixedFiveGate.lean
python3 -B check_fixed_five.py | cmp - fixed-five-fixture.json
