#!/bin/sh
set -eu
cd "$(dirname "$0")"
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
export LEAN_PATH="$out"
lean --version
compile_round_module () {
    (cd "$1" && lean -j1 -DwarningAsError=true -E hasSorry -o "$out/$2.olean" "$2.lean") > "$out/$2.log"
    if grep -q 'sorryAx' "$out/$2.log"; then exit 1; fi
}
for name in Bands Divisors Triples; do
    compile_round_module ../round-121 "$name"
done
for name in Marked Pivot; do
    compile_round_module ../round-122 "$name"
done
echo 'R121 and R122 dependencies compiled'
for name in Four ShortTriple Pairs Witness Credit Balance; do
    compile_round_module . "$name"
    cat "$out/$name.log"
done
python3 --version
for name in pair_budget credit pair_records; do
    python3 -B "$name.py" > "$out/$name.json"
    cmp "$out/$name.json" "$name.json"
    echo "$name.json verified"
done
echo 'Round 123 finite checks passed.'
