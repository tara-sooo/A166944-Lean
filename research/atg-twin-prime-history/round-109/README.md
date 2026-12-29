# Round 109: genuine high descendants at arbitrary depth, not just the first prime children

These three independently paper-reviewed results compare the actual prime genealogy with finite segments of ordinary Collatz orbits. They do not suppose eventual Collatz convergence, and do not create a new twin endpoint.

* On one actual line of descent, any finite path with at least one proper step has an affine relation with six-unit slope greater than one; its normalized offset stays bounded independently of the number of steps. Subsequent true terminal swaps are allowed. A large prime ancestor and any such descendant cannot meet in the specified short translated time window. In particular on a prime dyad above the explicit threshold, the even positive-time diagonal trace of the true log-share kernel, after this many-to-one observation, is **exactly** the number of true terminal endpoints. A faithful readout does not prove that there are new endpoints.
* On distinct branches of the complete tree (stopped at terminal leaves), the exact common split and an adaptation of the classical signed residue-chain bound show the following. For any fixed alpha>0 there is a fixed kappa(alpha)>0 such that, among primes X<p<=2X, after removing at most O(X^(1-epsilon)) roots, all distinct literal occurrences above X^alpha in the whole tree have disjoint ordinary orbit segments through kappa log_2 X. No bounded depth, GRH, or Hughes input is needed for this separation.
* On the positive prime-or-balanced-semiprime Chen population, one can also impose internally coalescing neighborhoods of growing radius around the root and any genuine large prime children. On the semiprime alternative the three first-generation neighborhoods are mutually disjoint. Their behavior distinguishes the alternatives, but does not specify the amount of positive mass in the prime alternative. The stronger neighborhood statement on this rare carrier is for the first generation, not all depths.

The finite same-lineage arithmetic kernel is new local Lean code. From this round's directory execute:

    LEAN=/path/to/lean-4.33.1-linux/bin/lean bash verify-descendant.sh ../round-105/FastPrimeChildJoin.lean

The research lead and author both ran the script as a fresh build. It compiled the matching R105 dependency and checked three new declarations with warnings treated as errors and sorry forbidden (exit 0; only standard axioms). The independent reviewer also replayed the three declarations against that matching compiled dependency and independently reviewed the paper arguments. The probabilistic counts, genuine sibling estimate, trace interpretation, and analytic transfers are not thereby Lean theorems.
SHA256:
- DescendantJoin.lean: bf43769080a58c371785bafa1a081b1e0299accaa433705b8133bc3eadddeb8b
- all-depth-descendant-separation-and-coarse-terminal-resolvent.md: 30be112b12aab36394b6bad83e7ebbe1a4ce3eef68955364589f6416c3bc370b
- all-depth-sibling-branch-collatz-separation.md: 124772fc9b2863293b5bb0e36623a76c7971a4e71e191a52b9ca19044797287a
- growing-ordinary-collatz-clusters-on-actual-chen-stars.md: c80d72ba9c25c308d2f79700a2c69e25ec7931fca7ce67280d44fab28aa89b9a
- verify-descendant.sh: 06bd3163bd2b73461bf2a50fefef9b98e15020f2cb3777f72bd33b237d6b4e42
