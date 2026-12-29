#!/bin/sh
set -eu
cd "$(dirname "$0")"
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
export LEAN_PATH="$out"
lean --version
for name in Bands Divisors Triples; do
    (cd ../round-121 && lean -j1 -DwarningAsError=true -E hasSorry -o "$out/$name.olean" "$name.lean") > "$out/$name.log"
    echo "R121 $name compiled"
done
for name in Marked Signs Pivot Ledger; do
    lean -j1 -DwarningAsError=true -E hasSorry -o "$out/$name.olean" "$name.lean" > "$out/$name.log"
    cat "$out/$name.log"
    if grep -q 'sorryAx' "$out/$name.log"; then exit 1; fi
done
python3 --version
for name in budget records; do
    python3 -B "$name.py" > "$out/$name.json"
    cmp "$out/$name.json" "$name.json"
    echo "$name.json verified"
done
echo 'Round 122 finite checks passed.'
