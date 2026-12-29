#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
LEAN="${LEAN:-lean}"
base="${1:-$here/FastPrimeChildJoin.lean}"
v="$("$LEAN" --version)"
printf '%s\n' "$v"
[[ "$v" == *"version 4.33.1,"* ]]
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cp "$base" "$tmp/FastPrimeChildJoin.lean"
cp "$here/DescendantJoin.lean" "$tmp/DescendantJoin.lean"
cd "$tmp"
"$LEAN" -j1 -DwarningAsError=true -E hasSorry -o FastPrimeChildJoin.olean FastPrimeChildJoin.lean >/dev/null
log="$(LEAN_PATH="$tmp" "$LEAN" -j1 -DwarningAsError=true -E hasSorry DescendantJoin.lean 2>&1)" || { printf '%s\n' "$log" >&2; exit 1; }
printf '%s\n' "$log"
python3 - "$log" <<'PY'
import re,sys
rows=re.findall(r"^'DescendantJoin\.(\w+)' depends on axioms: \[(.*?)\]$",sys.argv[1],re.M)
expect={'affine_forces_unit','descent_affine','descent_no_fast_join'}
assert len(rows)==3 and {n for n,_ in rows}==expect, rows
allowed={'propext','Classical.choice','Quot.sound'}
assert all({a.strip() for a in ax.split(',')} <= allowed for _,ax in rows), rows
print('Three finite descendant declarations passed; only standard axioms.')
PY
