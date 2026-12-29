#!/bin/sh
# Exploratory finite sample only. Requires C++17, Python 3 and NumPy.
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT HUP INT TERM
c++ -O3 -std=c++17 leaf_entropy_probe.cpp -o "$tmp/leaf_entropy_probe"
"$tmp/leaf_entropy_probe" 4194304
"$tmp/leaf_entropy_probe" 16777216 "$tmp/weights.txt"
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python3 finite_monoid_probe.py "$tmp/weights.txt" "${1:-6}"
python3 exact_sample_comb_columns.py "$tmp/weights.txt" 8
OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python3 comb_weight_tilt_probe.py "$tmp/weights.txt"
