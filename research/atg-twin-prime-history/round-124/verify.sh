#!/bin/sh
set -eu
cd "$(dirname "$0")"
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
export LEAN_PATH="$out"
lean --version
compile_round_module () {
    (cd "$1" && lean -j1 -DwarningAsError=true -E hasSorry -o "$out/$2.olean" "$2.lean") > "$out/$2.log" || { cat "$out/$2.log"; exit 1; }
    if grep -q 'sorryAx' "$out/$2.log"; then exit 1; fi
}
for name in Bands Divisors Triples; do
    compile_round_module ../round-121 "$name"
done
compile_round_module ../round-122 Marked
echo 'R121 and R122 dependencies compiled'
for name in Product Pin Transfer Margin Rows; do
    compile_round_module . "$name"
    cat "$out/$name.log"
done
python3 --version
for name in geometry product_cost pin_budget actual grid; do
    python3 -B "$name.py" > "$out/$name.json"
    cmp "$out/$name.json" "$name.json"
    echo "$name.json verified"
done
echo 'Round 124 finite checks passed.'
