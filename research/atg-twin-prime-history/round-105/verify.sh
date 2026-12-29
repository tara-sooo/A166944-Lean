#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
LEAN="${LEAN:-lean}"
v="$("$LEAN" --version)"
printf '%s\n' "$v"
[[ "$v" == *"version 4.33.1,"* ]]
log="$("$LEAN" -j1 -DwarningAsError=true -E hasSorry FastPrimeChildJoin.lean 2>&1)" || { printf '%s\n' "$log" >&2; exit 1; }
printf '%s\n' "$log"
python3 - "$log" <<'PY'
import re,sys
rows=re.findall(r"^'FastPrimeChildJoin\.(\w+)' depends on axioms: \[(.*?)\]$",sys.argv[1],re.M)
expect={'word','skew','unaligned','stretch','fast_forces_unit','four_template','choose_translation','translated_four_forces_unit','label_iff_four','prime_iff_four'}
assert len(rows)==10 and {n for n,_ in rows}==expect, rows
allowed={'propext','Classical.choice','Quot.sound'}
assert all({a.strip() for a in ax.split(',')} <= allowed for _,ax in rows), rows
print('Round 105: ten finite declarations passed; only standard axioms.')
PY
