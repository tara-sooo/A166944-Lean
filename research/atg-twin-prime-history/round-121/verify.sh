#!/bin/sh
set -eu
cd "$(dirname "$0")"
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
export LEAN_PATH="$out"
lean --version
for name in Bands Divisors Phase Triples; do
    lean -j1 -DwarningAsError=true -E hasSorry -o "$out/$name.olean" "$name.lean"
done
python3 --version
for name in certify fourier records; do
    python3 -B "$name.py" > "$out/$name.json"
    cmp "$out/$name.json" "$name.json"
    echo "$name.json verified"
done
echo 'Round 121 finite checks passed.'
