# Actual ordinary Collatz components contain arbitrarily large prime-free finite neighborhoods

**Scope.** A finite-prime-extraction obstruction, distinct from the earlier ATG formal-parent menu obstruction (R78) and from the 2-adic density/deterministic repair comparison (R86). It preserves an arbitrarily specified *actual ordinary Collatz orbit component*, using Monks's arithmetic-progression sufficiency theorem, already used in R128. It does not assert a prime-free infinite component or an obstruction to all possible unbounded inverse words.

Use the shortcut Collatz map T(x)=x/2 for positive even x and (3x+1)/2 for positive odd x. The undirected component equivalence is eventual intersection of two ordinary forward orbits. Its actual inverse moves at y are E(y)=2y and, when a positive odd integer, O(y)=(2y-1)/3. For a finite formal inverse word w of length l in E,O, its final rational affine value can be written

    f_w(x) = (2^l x-b_w)/3^a,       0<=a<=l,    b_w>=0.           (1)

For the empty word a=b_w=0. Appending E replaces b_w by 2b_w and leaves a unchanged; appending O replaces b_w by 2b_w+3^a and increments a. This proves (1). It also gives b_w<=3^l-2^l by induction. Only legal positive-integer inverse paths are actual graph paths.

## 1. Any fixed finite inverse-word menu can be simultaneously blocked

Fix:
- any actual positive orbit component C (specified by a positive seed);
- any arithmetic progression x=r mod m with m>=1;
- any finite menu W of inverse words, including the empty word if desired.

Choose distinct auxiliary primes ell_w>3 coprime to m, one for each w in W. By CRT impose the original x=r mod m and the further reduced-denominator numerator conditions

    x = b_w (2^l)^(-1) mod ell_w      for every w in W.           (2)

These are legitimate residue conditions because ell_w is prime to 2 and 3. They have a common residue class modulo m product_w ell_w, regardless of whether the inverse words themselves happen to be legal there.

For sufficiently large positive x in this class, every rational f_w(x) is strictly bigger than ell_w, because its slope in (1) is positive. If the inverse word is legal, f_w(x) is a positive integer, and (2) implies ell_w divides it (the denominator is coprime to ell_w). Thus every legal output is composite. If the word has a nonintegral, nonpositive, or otherwise invalid intermediate step it is not an actual inverse path in the first place; no conclusion about its primality is needed. The empty word is forced composite in exactly the same manner when included.

Now every tail of the common arithmetic progression is sufficient for ordinary Collatz by Kenneth M. Monks, *The sufficiency of arithmetic progressions for the 3x+1 conjecture*, theorem 1.1 (2006), primary source https://monks.scranton.edu/content/pubs/SufficiencyRev4.pdf . Given the seed specifying C, the theorem says some member of each such tail has a genuine forward intersection with the seed's orbit. Therefore there are arbitrarily large x in the chosen actual component C and the original progression, satisfying all conditions (2). This proves the following.

**Theorem.** In every actual ordinary Collatz component and every specified arithmetic progression, for every fixed finite inverse-word menu, arbitrarily large positive starts have no prime output under any legal member of that menu. In particular for every h one can take all 2^(h+1)-1 inverse words of length at most h, including the zero-length word. These actual starts have no prime among any of their genuine predecessors at inverse distance <=h, and are themselves composite.

The obstruction lies entirely in the fixed **finite** menu. No single x is selected to block a countably infinite list of conditions. Nor is a bound comparing h with the eventual height of x inferred from Monks's sufficiency.

## 2. Strengthening: all actual forward and reverse neighbors at any fixed radius

One can impose a stronger finite local condition on the same actual component. Use the four rational affine maps

    F0(x)=x/2,   F1(x)=(3x+1)/2,    E(x)=2x,   O(x)=(2x-1)/3.

Every word w in these maps has a rational affine value

    F_w(x)=(A_w x+B_w)/C_w,

with A_w,C_w positive integers whose prime divisors belong to {2,3}, and B_w an integer. This follows directly by composing the four maps, retaining an unreduced common denominator if necessary. For all formal words of length <=h, repeat (2) with residue x=-B_w A_w^(-1) mod ell_w, choosing independent primes ell_w>3. Take x sufficiently large so every indicated rational output exceeds its assigned ell_w. Whether any given word is an actual path is decided by the actual parity and positive-integrality conditions; the residue argument applies to every legal word. The total number of prescribed words is at most (4^(h+1)-1)/3 and the CRT modulus is finite.

Every actual vertex in the undirected graph distance <=h from x is attained by some legal word of these four types. Therefore the same Monks argument gives arbitrarily large x in every specified component and progression for which the **entire genuine undirected radius-h ball is free of primes**. This includes all forward and backward local possibilities, not just a preselected single path. For the basin of 1 this is an unconditional assertion about actually convergent x. If a bad orbit exists, the same assertion holds in its actual component, without presuming a nonconvergent orbit.

The shortcut graph suffices for this statement. It also excludes primes at any fixed ordinary unsimplified radius h: an ordinary odd step is the shortcut odd step followed by a doubling to its intermediate even value, and the reverse operations can be represented by at most two shortcut edges. Apply the shortcut result with radius 2h if using the ordinary unsimplified convention.

For fixed original m, one may choose the assigned primes among the first O_m(4^h) primes excluding 2,3 and divisors of m. The elementary prime upper bound for the index implies the logarithm of the resulting CRT modulus is O_m((h+1)4^h). This is a bound for the finite congruence certificate, **not** for the first actual component representative in that class. It makes no claim concerning a menu depth that grows at any given rate with the size of the root.

## 3. Consequences for the proposed common arithmetic bridge

The genuine Monks theorem permits an eventual ordinary Collatz component to hit every congruence class, including every finite CRT block used here. It does not permit a genuine prime ancestor to be obtained from any fixed collection of local inverse moves, even when one is allowed to search along the entire finite neighborhood and when the source component is individually fixed.

This differs from R78's genuine prime-genealogy parent-menu obstruction: here the blocked starts are **not merely CRT-admissible numbers**, but arbitrary high members of any prescribed actual ordinary Collatz component (in particular actual members of the basin of 1, or of a counterexample component if such exists). It also differs from the R86 topological cofinality/finite repair results, which do not directly assess a prime gate on every finite route.

For the R128 mixed signal S(n)=B(n) and [some genuine terminal t divides n+1], one can in particular choose C to be the basin of 1 and the original progression n=0 mod P0, where P0 is the product of any already-known finite terminal palette. These true convergent starts avoid all known-terminal divisibility at n+1 and can be made simultaneously prime-free in every prescribed finite neighborhood. This does not evaluate S at those n: n+1 may or may not contain a new actual terminal. It demonstrates that ordinary finite inverse/repair accessibility cannot simply be converted into an actual-prime source at the old-label-excluding gate.

The positive unknown in this route is an actual prime ancestor supplied by an adaptively unbounded family (or a different true arithmetic positive-label mechanism). No argument above proves all-prime avoidance throughout any infinite component. No implication between Collatz convergence and twin-prime infinitude is asserted.
