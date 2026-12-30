# R150 verification boundary

The final round introduces a handoff and a finite Lean kernel, not another analytic theorem. From `research/atg-twin-prime-history/round-150` in the repository, use the official **Lean 4.33.1** executable and Python 3 with its standard library:

```sh
lean --version
lean -j1 -DwarningAsError=true -E hasSorry FinalHandoff.lean
python3 ../round-143/r143-combined-low-atoms-certificate.py
python3 ../round-144/r143-combined-prime-three-certificate.py
python3 ../round-147/missing-cell-coefficient-check.py
python3 ../round-148/pin-constant-check.py
```

The Lean file uses `Std` only. Its 3 definitions and 7 theorems are checked with no `sorry` and no nonstandard axioms; the file prints the axioms used. The integer accounting uses the common scale 10,000 (so 1.9016 is exactly 19,016 units), and the final disjunction lemma takes the **unproved** lower/strict-upper separation on one and the same quantity as its hypothesis. The quantity and threshold may be selected after assuming both conjectures false. This checks the quantifier order, not the existence of that separation.

The four fraction-based scripts respectively check the R143 low-atom constants, the R144 prime-times-three bound, a finite portion of the R147 coefficient algebra, and the R148 mark/dispersion constants. The all-orders statement in R147 is a separate paper argument; the script alone checks only the displayed finite range. These scripts neither count asymptotically many true twin primes nor verify Collatz convergence. The external analytic dependencies of the paper arguments have not been rebuilt inside this Lean project.

The wording “independent audit” here means a separate internal proof review, relevant exact replays, and fixed-commit byte/blob readbacks, not independent journal peer review. Old round files and canonical project files are not modified by this handoff.
