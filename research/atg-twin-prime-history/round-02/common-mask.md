# A fixed common prime-label mask preserves an actual least history

Lean 4.33.1 core-only proof and exact finite controls on the original integer graph. This does **not** assert the analytic supply of a suitable mask or that a masked stop is a true twin. Pinned arithmetic graph: ac1fe6e3c88105112850aedb57e1742155d7f254.

## Mathematical interface

Fix a single candidate list g(x) of labels at each physical site x (in the original application ascending primes), a physical successor next(x,q), and one global removal list S. The masked graph uses the order-preserving list filter g_S(x)=[q∈g(x):q∉S]. No candidate is added. In particular, no root may choose its own S.

A genuine least-prefix record from a to z consists of its exact finite chosen word q_1,…,q_k: at each actual intermediate site the current q is the head of its full candidate row, and next determines the following physical site. Suppose no q_i belongs to S, while every candidate in g(z) does. Then:

* The first original head is still the first retained head, irrespective of any other removed candidates in that row.
* Inductively the entire old word and every corresponding physical coordinate are retained.
* At z the filtered row is empty, so the masked history stops at that same physical site. It cannot be advanced by a larger retained label.
* These statements hold simultaneously for **every** supplied start satisfying the record conditions with the very same S, and with every common budget at least the largest supplied record length.

The Lean executable reads the candidate row even at fuel zero; this distinguishes a genuine empty-row stop (rough=true) from merely reaching a nonempty candidate row at the old fuel cut (rough=false). The source provides both a theorem using a relational least-prefix record and a direct theorem accepting the old run itself. The latter proves the old executable implies a valid least-prefix record; route identity is not a premise. It also proves that any flagged masked rough stop has a genuinely empty masked row. The filter preserves Pairwise ≤ and the masked head is a least member of the retained row.

**Scope of roughness.** A mask-rough stop is empty with respect to the supplied candidate graph, not a true prime or necessarily a true all-divisor roughness test. If g(x) only lists labels that were legal under an old least-factor-square constraint, and one wants a new graph whose least factor and legality cap are recomputed after deletion, a different previously illegal large label could become newly legal at an old nonempty stop. To obtain the corresponding theorem for true roughness up to the desired cutoff, supply the complete ordered hit-prime row up to that cutoff. When that row is emptied by the common mask, recomputing the active least factor cannot uncover a hit below the same cutoff. These two interpretations are separately tested in the finite controls below.

## Lean declarations and acceptance

File CommonLeastMask.lean, namespace ATHistory.CommonMask. Key independent reusable results:
- prefix_mask and exec_of_prefix (exact shared-prefix and executable theorem).
- exec_prefix and exec_masked_of_run (a genuine record recovered from actual execution).
- masked_sorted and masked_head_least (order and minimum preservation).
- exec_rough_iff_row_empty (separates rough stop from fuel).
- common_mask_all_roots and common_mask_all_larger_budgets (one global S; arbitrary roots and sufficiently large common budgets).
- SmallActualReplay.allThree (the actual finite row dictionary in the next paragraph, all three starts and every common fuel≥5).

No Mathlib imports, no placeholders or new axioms. Command: lean -E hasSorry -E warning CommonLeastMask.lean. Version 4.33.1, exit 0; see common-mask-lean.txt for exact kernel axiom output. The major results use only propext and/or Quot.sound; exec_prefix uses no axioms. Lean proves the abstract graph and concrete row-table statements; the actual row provenance is separately checked against the pinned graph in Python, not claimed to follow from the abstract axioms.

## Two exact positive shared-endpoint controls

1. w=160, cut=912: three genuine top-strip starts 1392,1362,1356 (none on either other prefix) reach the actual non-boundary site 1332 under distinct original least words [7,5,7,5,37], [29], [5,7,5,7]. The old record lengths are 5,1,4, each with rough=false. Take one common mask S={11,31,43}; every old selected label stays. The actual **entire** candidate list at 1332 of hit primes≤160 is exactly S, and the exact corresponding powers in 1332±1 have valuations (3,1,1). All three words are replayed with rough=true at 1332, including every common fuel≥5 in Lean. The supplied 11-row table is checked against the real pinned integer graph in Python.

2. Pinned marked-case-8.json: six original protected lower-mark starts from the actual one-mark case w=300007, cut=3397658550 and the genuine least policy:

| Original marked root | Physical post-mark start | Recorded moves |
|---:|---:|---:|
|3398259618|3398255976|57|
|3398273868|3398270640|39|
|3398277768|3398272212|53|
|3398301858|3398299062|92|
|3398303268|3398298546|101|
|3398303478|3398299986|139|

All reach the actual non-boundary integer z=3398221398 and none of the starts lies on another recorded path. The original words contain **none** of the fixed four labels S={38273,44819,75821,88789}. The full original hit-prime row up to w at z is exactly S, and each p∈S occurs to exponent 1 in its indicated neighbor z−1 or z+1 (the other neighbor is not divisible by p). The original cutoff run at each recorded length has rough=false. Retain the same common S. Filtering the legal graph, filtering the raw full prime rows, **and recomputing the least-prime-square legal bound from the remaining raw rows** all reproduce the same physical word, every actual site, and the common mask-rough stop, both at that budget and at twenty further moves of available fuel. This is an execution check on actual retained marked origins, not an assertion that the screen supplies six such origins in every cut.

For a positive simultaneous boundary-valuation check in both controls, P_s is the product of actual used selected labels in the recorded word, D=lcm_s P_s, and w_s=D/P_s. Thus P_s w_s=D exactly for every start, gcd_s w_s=1, and every masked prime p has v_p(D)=v_p(P_s)=v_p(w_s)=0 for **all** starts, despite its positive valuation at one of the actual shared terminal's two neighbors. At precision at least p² (also p³ at p=11), scalar transfer units w_s equal D P_s^{-1} modulo that same p-power. The JSON records all exact common endpoint valuations and these simultaneous units, together with the actual words. This uses one positive boundary parameter, not separate implicit endpoint choices by prime or by start. It does not infer true twin status.

Verification: python3 -B common_mask_replay.py /path/to/pinned/repo. Standard library only. Output common-mask-results.json. The analytic step still open is quantifying the supply of histories whose retained words avoid a single affordable common removal set, and relating mask-rough endpoints back to original true stops.
