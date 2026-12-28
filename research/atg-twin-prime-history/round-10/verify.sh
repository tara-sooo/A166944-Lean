#!/bin/sh
set -eu
cd "$(dirname "$0")"
LEAN=${LEAN:-lean}
"$LEAN" -DwarningAsError=true -EhasSorry PivotSlots.lean
LEAN="$LEAN" sh ./verify-frequency-type.sh
