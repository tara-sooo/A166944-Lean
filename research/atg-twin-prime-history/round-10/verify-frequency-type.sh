#!/bin/sh
# Lean 4.33.1 and Python 3.10+. Run from any directory; no project edits.
set -eu
cd "$(dirname "$0")"
LEAN=${LEAN:-lean}
out=$(mktemp -d "$PWD/.verify-frequency.XXXXXX")
trap 'rm -rf "$out"' EXIT
"$LEAN" --version
"$LEAN" -DwarningAsError=true -EhasSorry FrequencyType.lean
python3 -B check_frequency_type.py > "$out/frequency-type-check.json"
cmp frequency-type-check.json "$out/frequency-type-check.json"
echo 'Frequency type finite checks passed.'
