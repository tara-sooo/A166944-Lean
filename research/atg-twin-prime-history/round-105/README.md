# Round 105: when short Collatz meetings identify genuine twin edges

For a lower-oriented true prime p, let q be a **prime divisor** of p+2. An unexpectedly early meeting of their actual unshifted Collatz trajectories certifies q=p+2, with zero false positives once p>5·18^h (at most h shortened steps on each trajectory). The compatible translation theorem from R86/R87 bounds false negatives at the absolute natural scale; it does not imply a relative bound for a sparse infinite set. On the marked R103 Chen population the whole neighbor p+2 itself can meet p early even if it is composite, while neither of its proper prime factors can. This identifies exactly where transfer from the neighboring integer to prime children fails.

Adding the same t between 0 and 15 to both endpoints yields an exact four-step test at p>225000. Thus twin-prime infinitude is logically equivalent to an infinite supply of actual passing prime-child edges for one fixed t. This is a finite recognition theorem, not a proof of supply. For genuine twins a specified t selects one congruence class modulo 16, not an independent opportunity for positivity.

The integer word/height argument, translation cover and prime-child equivalence are formalized in FastPrimeChildJoin.lean. Independently replayed with the official Lean 4.33.1 toolchain: ten printed declarations; at most propext, Classical.choice and Quot.sound; no sorry. Run `bash verify.sh` with that Lean executable on PATH (or LEAN=/path/to/lean). The analytical and infinitude-level corollaries are paper arguments. External Dirichlet GRH enters the *positive weighted R103 Chen supply* only, not the finite criterion or the bare twin upper. Neither the twin prime nor the usual Collatz conjecture is proved here.

SHA256 of the source and replay files:
- FastPrimeChildJoin.lean: 90e0faefe1c53fc435c66b9dee6a5a64583087d1a0525dd8feb0be7d1f5ea223
- short-collatz-meetings-and-a-four-step-exact-prime-child-test.md: a6f954aa6af12cd60369ff3955563d917528e446d5fb3c323da5f798668185f9
- verify.sh: cb5d2a924cbd33483853b7830bfbbb2d50a8e7fa6ce0d9515ae60ded6492527d
