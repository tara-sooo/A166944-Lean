# A sharp threshold for terminal content on adjacent ordinary integers

Throughout, `n≡5 (mod 6)`, and limits are over positive such n. A **terminal** is an endpoint >3 of a genuine twin pair. For a positive integer m coprime to 6 define F multiplicatively by `F(q)=q−2e(q)` for a prime q, with e(q)=1 for q=1 mod 6 and −1 for q=5 mod 6. No assertion below supplies infinitely many terminals.

## 1. The tested quantity involves the actual histories

Write S for the set of terminals, not assumed known or finite. Let C(m) be the entire part of m supported on S (all multiplicities). Two formulas for the same quantity are
```
C(m) = product over q^a || m of gcd(q,F²(q))^a
     = gcd(m,F^{2k}(m))       for k ≥ ceil(log_2(m+2)).
```
A terminal is swapped with its partner by F. A nonterminal q has at least two child factors and each is at most (q+2)/5. Every prime divisor in F²(q) is strictly below q, including one more step from a terminal child (it can increase by at most 2). For the even-depth formula, follow every branch until its first terminal: when the current prime is nonterminal, the next is < half of it. After at most ceil(log_2 m) such steps the branch lies in a true two-cycle. At common even depth, all original terminal factors of m have returned with at least their original multiplicities; no nonterminal remains anywhere. Taking the gcd with the original m now proves the formula. In particular, no later terminal recovered from a different branch can artificially increase the gcd past its original exponent. F is specified using the actual factorization as a mathematical object; no claim about efficient evaluation is involved.

For `A(n)=C(n)C(n+2)`, coprimality of the two odd numbers gives A(n)=[n(n+2)]_S. The following is a **paper theorem**, using only a classical finite-S theorem in its upper direction:
```
limsup log A(n)/log n  =  1   if there are finitely many twin pairs;
                         2   if there are infinitely many.
```
Indeed, for finite S apply Bugeaud–Evertse–Győry, [Theorem 2.1(i)](https://arxiv.org/pdf/1708.08290#page=3) to the squarefree polynomial X(X+2): for every fixed ε>0 its S-part is O_{S,ε}((n(n+2))^{1/2+ε}). The estimates for each ε are not effective cutoffs here. The sequence n=5^{2j+1} attains exponent at least one. In the infinite case the actual lower twin primes attain exponent two; no value can exceed n(n+2).

For clarity about the places, there is also a direct specialization of the p-adic Subspace Theorem. On the primitive vector (n,1), use (X,Y) at infinity. At a finite ℓ in S choose (X,Y) if ℓ divides n and (X+2Y,Y) if it divides n+2; if neither, either is fine. These pairs are linearly independent, and ℓ cannot divide both sides. For each fixed choice the product of the two linear-form values over all the places is n/A(n). The finitely many choices are legitimate only in the finite-S direction. A product <n^{-ε} puts (n,1) on finitely many proper rational linear subspaces; each line contains at most one such vector. This is a degree-one, fixed-place comparison. No degree uniformity or proof of a speculative adelic comparison is needed for this step.

**Remaining sufficient input:** for even one fixed ε>0, exhibit infinitely many n with A(n)≥n^{1+ε}, independently of assuming new twin primes. Neither complete terminal smoothness nor primality of n or n+2 would be required. No such input is known here.

## 2. Rigorous positive supply below the threshold

Fix a nonempty finite set S0 of r actual terminals, and fix 0<α<1. In every sufficiently large dyadic interval (B/2,B], with L=log B, one has
```
#{n≡5 (6): [n(n+2)]_{S0} ≥ (n(n+2))^{α/2}}
                     ≍_{S0,α} B^{1−α} L^{r−1}.                 (1)
```
The cumulative analogue for integral polynomial values is [Bugeaud–Evertse–Győry, Theorem 2.3](https://arxiv.org/pdf/1708.08290#page=4). We give the elementary argument for this single dyadic progression; it does not subtract unrelated upper and lower asymptotics.

For the upper bound, put d=[n(n+2)]_{S0}. Then c_αB^α≤d≤2B². Every prime power of d is assigned to n or n+2, at most 2^r choices; each choice gives one residue class modulo d. A fixed-width interval on the log d axis contains O_{S0}((1+log d)^{r−1}) possible S0-supported d: fix all exponents but the last one and bound that one by the interval width. Thus the dyadic tail of Σ_{d≥T}1/d is O_{S0}(T^{-1}(1+log T)^{r−1}). Summing O_r(B/d+1) over d proves the upper bound, as the error O_{S0}((1+L)^r) is absorbed when α<1.

For the lower bound, reserve one prime q0 in S0. Choose positive exponents for the other r−1 independently in small intervals of lengths ≫_{S0,α}L, so their combined logarithmic mass is <αL/2. For r=1 the empty tuple suffices. Select the exponent of q0 to place d in [2B^α,2q0 B^α]. This gives ≫L^{r−1} different d, each with full support. Assign each prime of S0 to one of the two integers; impose exact valuation a for the assigned integer, using one residue class modulo q^{a+1}. The opposite integer is automatically a unit there. With the progression modulo 6 the total modulus is 6d·∏_{q∈S0}q=O_{S0}(B^α)=o(B), so this gives ≫_{S0}B/d actual n for each d. Exact S0-parts make different d disjoint. Since (n(n+2))^{α/2}≤2B^α on the interval for large B, this proves (1). With r≥2 one may fix a nonempty group of primes for each side and choose all the nonreserved exponent intervals with positive lower endpoint times L: both n and n+2 then carry a fixed positive power of B in terminal factors on this same population.

The [102 certified lower/upper pairs](../round-07/Colours.lean) have **204** distinct endpoints: the pairs are disjoint as their centers are distinct multiples of six. Hence the lower bound for the full A(n) already holds with logarithmic factor L^{203}. The implied constants and the threshold B0 depend on this fixed list. If S is finite, (1) for the full S gives its exact order with logarithmic exponent |S|−1. If S is infinite, (1) for arbitrarily large fixed subsets shows that the quotient by B^{1−α} exceeds any fixed power of log B eventually. It is a mistake to pass from the known finite lower to this last assertion, to set α=1 in (1), or to let the list grow with B without controlling the constants.

## 3. Even an unbounded factor at the threshold need not suffice

For 0<θ<1 choose growing a=5^i, b=7^j with log a/log(ab) approaching θ. The congruences n=0 mod a, n+2=0 mod b and n=5 mod 6 give a solution in [ab,7ab] by CRT. For these composite pairs both sides supply positive-power, prescribed-proportion terminal mass, and A(n)≥n/7.

In fact two fixed endpoints alone can give A(n)/n unbounded, of order at least log n along a subsequence. The specific number 5 is primitive modulo 7 and 5^6≡43 (mod 49), so by the elementary primitive-root lifting theorem 5 generates the units modulo each 7^j. Consequently there exists 1≤u≤6·7^{j−1} with 5^u=−2 mod 7^j. Reduction modulo 7 gives u≡1 mod 6. The selected exponents tend to infinity since no fixed 5^u+2 has unbounded 7-adic valuation. At n=5^u we have C(n)=n and C(n+2)≥7^j ≥ (7/(6 log 5)) log n. This is an existence example with **fixed** small bases, not an efficiency claim. It does not prove that arbitrary logarithmic powers occur at the threshold.

Therefore a second-moment enlargement of the subcritical CRT count or an unbounded logarithmic overshoot alone will not establish the fixed power surplus in §1. The [common matrix measurement](stable-two-row-pressure.md) retains the actual joint object; its price law still needs an independent supply on these very same rows.
