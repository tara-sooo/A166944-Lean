#!/bin/sh
set -eu
cd "$(dirname "$0")"
"${LEAN:-lean}" -DwarningAsError=true -EhasSorry RelativeContent.lean
python3 -B check_content_price.py | cmp - content-price-fixture.json
