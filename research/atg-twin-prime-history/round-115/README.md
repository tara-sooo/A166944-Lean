# Round 115: actual prime genealogies in the relaxed Collatz graph

In almost every actual prime tree, neighborhoods of radius X^rho around distinct prime occurrences of size at least X^alpha, for any fixed 0<rho<alpha, are at distance of order log X even in the undirected relaxed Collatz graph. The separation is unconditional with a power-small exceptional root population, across arbitrary tree depths and arbitrary independent legal move choices. A uniform six-step contraction proves the undirected upper, not a directed upper. The external Price and Crnjak directed reachability theorems are compatible with this lower bound; they are not assertions about ordinary Collatz.

The second paper shows that translation by +9 can collapse these distances on a different comparison: a true root p versus the whole integer p+2. Distinguish unconditional logarithmic-in-logarithm delay on a real Chen 1-or-2-factor population, unconditional logarithmic delay with two prescribed macroscopic factors via Linnik without hard roughness control, and GRH-conditional logarithmic delay on a bounded-degree composite, exact marked root population. None supplies a genuine twin endpoint.

The finite edge words and all-positive undirected length bound (nine Lean declarations) were independently replayed with Lean 4.33.1, -j1 -DwarningAsError=true -E hasSorry, with only standard axioms. The all-depth estimates and progression lower bounds were independently reviewed on paper, not formalized in Lean. The branch contains no modifications to preceding rounds.

SHA256:
- RelaxedUndirectedDistance.lean: 1e50561ff7e91dff678a1652e50f5aa3eb64062ea384051357f8e43c7ab37a3b
- fixed-translation-distortion-on-true-chen-and-marked-prime-roots.md: 893aabc1545075d2bab3622257f90f5926a121f47ef35da6ec6591ed4240de11
- two-sided-relaxed-collatz-distances-on-actual-prime-genealogies.md: 5db98272de1b9b61b77e18d08738bc116cd59953e7543417b095348b046da339
