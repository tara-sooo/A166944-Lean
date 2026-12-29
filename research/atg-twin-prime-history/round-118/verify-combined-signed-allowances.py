#!/usr/bin/env python3
"""Check only rational arithmetic of the R118 combined conditional thresholds."""
from fractions import Fraction as Q
from pathlib import Path
import runpy
c = runpy.run_path(str(Path(__file__).with_name("certify-same-W-margin.py")))
assert c["Ilo"] > Q(360,1000)
assert c["Jhi"] < Q(201,1000)
assert c["Jhi"] - c["Ilo"]/2 < Q(20635,1000000)
assert Q(107,1000)-Q(21,1000)-Q(80,1000) == Q(6,1000)
assert Q(291,1000)-Q(21,1000)-Q(260,1000) == Q(10,1000)
print("Combined signed-model and full-price allowances checked; true correlation remains open.")
