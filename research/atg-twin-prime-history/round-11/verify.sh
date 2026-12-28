#!/bin/sh
set -eu
cd "$(dirname "$0")"
"${LEAN:-lean}" -DwarningAsError=true -EhasSorry UpperContent.lean
python3 -B check_pivot_surplus.py | cmp - pivot-surplus-check.json
