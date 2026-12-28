# A fixed family of local quadratic readouts with subpower false mass

Paper argument, 2026-12-28, separated from the weighted Pell readout. All statements are pure arithmetic counts on the actual Round 15 map, not factor-recovery procedures. Let F(q)=D(q) be the eligible neighbour of prime q>3, F completely multiplicative, Γ(n)=nF(n) on (n,6)=1, and S the set of actual twin endpoints q>3. The known exact parity identity is that Γ²(n) is a square if and only if sf(n) is supported on S.

The point here is that one fixed family of **local** quadratic characters on Γ²(n) gives a quantitative bounded readout whose false contribution on the entire prime population is subpower; with the finite-terminal hypothesis it also bounds its total on all squarefree integers, without a prime mask. No lower estimate contradicting that upper bound is established.

## 1. The readout on each actual integer

For an odd prime ell and positive integer a, define
```
e_ell(a) = 0                         if v_ell(a) is odd,
         = ( unit_ell(a) / ell )     if v_ell(a) is even,
unit_ell(a)=a/ell^v_ell(a).
```
Only the local valuation and local unit residue at this ell are used. In the **proof** one may write m=sf(a), which gives the exact identity
```
e_ell(a) = (m/ell).
```
Indeed an odd valuation means ell|m, giving zero; otherwise the unit is m times a square at ell. This identity does not prescribe supplying the globally computed squarefree kernel to each local readout.

Fix a height B, let L=log B, H=log L, and choose
```
z=exp(H²),       k=floor(3 L/H²).
```
For large B let P be the number of odd primes ell≤z, and D the set of squarefree products d of exactly k different such primes. Its cardinality N=binom(P,k) satisfies
```
d≤z^k≤B³,        N≥B^(3−o(1)).
```
Indeed the prime number theorem gives P≍exp(H²)/H², while k≍3L/H². Thus log(P/k)=H²−H+O(1), and log binom(P,k)≥k log(P/k)=3L−o(L).

Define on the **same** n at every site
```
U(n)= | (1/N) sum_{d∈D} prod_{ell|d} e_ell(Γ²(n)) |².        (1)
```
All factors are real in [−1,1], so 0≤U≤1. If Γ²(n) is a square then U(n)=1 even at ell dividing Γ²(n); the use of the local unit, rather than the unmodified Legendre symbol of Γ²(n), is essential. In the proof (1) also equals U_m=|N^−1 sum_{d∈D}(m/d)|² for m=sf(Γ²(n)).

For any fixed A0>0 one can instead use z=L^A0 and k=floor(3L/(A0 H)); this gives N≥B^(3(1−1/A0)−o(1)) for A0>1. Thus a sufficiently large fixed polylog cutoff gives any prescribed small fixed power of false mass below; the subexponential-in-H choice above provides one readout working at every fixed small exponent.

## 2. Quadratic large-sieve estimate and actual prime inputs

Use [Heath-Brown, *A mean value estimate for real character sums*, Theorem 1, Acta Arithmetica 72 (1995)](https://matwbn.icm.edu.pl/ksiazki/aa/aa72/aa7234.pdf#page=3). For odd squarefree m,d the estimate, after quadratic reciprocity (split m mod4 if needed), is
```
sum_{m≤M, sf odd} |sum_{d≤Q, sf odd} a_d (m/d)|²
   ≪_epsilon (MQ)^epsilon (M+Q) sum_d |a_d|².
```
Apply it with M=Q=ceil(B³), coefficients 1 on D, zero otherwise. Dividing by N² yields
```
sum_{m≤B³, sf odd} U_m ≪_epsilon B^(3+6epsilon)/N.
```
For every fixed δ>0 this is O_delta(B^δ) by taking epsilon small and using N≥B^(3−o(1)). The implied constant is for fixed δ, not asserted uniform as δ→0. For the fixed-polylog alternative the corresponding upper exponent is 3/A0+6epsilon+o(1).

For every prime q>3 that is not a twin endpoint, m_q=sf(Γ²(q)) contains q as its largest prime factor, hence q↦m_q is injective. Indeed
```
Γ²(q)=q D(q)^2 F(D(q)),
```
and if D(q) is composite, each prime r|D(q) is at most (q+2)/5, with D(r)<q. Also m_q≤B³ for q≤B and large B. More generally, on all n≤B one has Γ²(n)=nF(n)²F²(n), and F(v)≤v^c with c=1+log(7/5)/log 5<1.21 by complete multiplicativity. Thus m_n≤nF²(n)≤n^(1+c²)<B³. All these m_n are odd squarefree.

True twin endpoints have m_q=1 and U(q)=1. All other actual prime roots are injected into the large-sieve population, so in (B/2,B],
```
sum_{q prime in (B/2,B]} U(q)
     = 2 T_2(B) + O_delta(B^delta)                          (2)
```
for every fixed δ>0, where T_2 counts lower twins beginning in the dyad; the two endpoint discrepancies cost O(1). The same bound holds on any subset of nonterminal prime roots. Equation (2) controls the actual **mean square**, not only the number of complete all-passes. Restricting to all-passes yields the weaker counting statement since an all-pass also has U=1.

## 3. All squarefree inputs under finite terminal support

Assume just for this upper estimate that the actual S is finite. For squarefree n,(n,6)=1, the map n↦m_n=sf(Γ²(n)) has multiplicity at most 2^|S|. In fact equality of outputs means the xor of the squarefree parity vectors of the two inputs lies in ker(I+A)^2, the span of the true endpoints S from Round 15. With one input fixed there are at most 2^|S| such parity vectors, and squarefreeness fixes the integer from its vector. This argument uses the true arithmetic parity theorem, not the local tests as an approximate substitute.

All m_n≤B³ as above, hence
```
sum_{n≤B, n squarefree, (n,6)=1} U(n) ≪_{S,δ} B^δ          (3)
```
for every fixed δ>0. This includes the m=1 terms (at most 2^|S| squarefree accepted n in this hypothesis); integer squares other than 1 are not being used to supply a large diagonal.

Therefore an unconditional lower ≥B^c for any fixed c>0 on arbitrarily high scales, on this single squarefree population with the predetermined readout (1), would prove infinitely many twin primes. It requires no prime mask on n. We have not obtained such a lower. For the actual prime population (2) the usual twin-density lower scale B/L² would of course suffice, and its false error is far smaller than that scale.

## 4. The remaining positive correlation is on the actual common input

Define two genuinely completely multiplicative signs on v by
```
u_ell(v)=(-1)^v_ell(v),     v_ell^*(v)=(unit_ell(v)/ell).
```
The local e_ell is *not* itself completely multiplicative (two odd valuations can add to an even one). The exact expansion is
```
e_ell(v) = (1+u_ell(v)) v_ell^*(v)/2.
```
Hence each summand in (1) expands into 2^k actual completely multiplicative characters on Γ²(n). On prime inputs this means fixed expressions of the form χ(q) χ(F(D(q))), not assigning a separately successful q to each ell. Since all signs are evaluated on the same n, expanding the square in (1) gives
```
(1/N²) sum_{d,e∈D} sum_{n in the actual population}
               prod_{ell|d} e_ell(Γ²(n)) prod_{ell|e} e_ell(Γ²(n)).      (4)
```
The diagonal d=e on all squarefree n contributes at most B/N≤B^(−2+o(1)), and cannot supply the desired positive power. On individual prime q the analogous bound is even smaller. Positive semidefiniteness of a Gram matrix bounds (4) below by zero, not by its diagonal; signed off-diagonal terms can cancel. Changing coefficient phases to obtain a different large eigenvector would change the prescribed local comparison.

The large sieve has now supplied an unconditional subpower upper for the nonterminal part on true primes and a finite-S upper on squarefree integers without masking primes. The missing input is a **genuine positive lower** for (4) at a scale exceeding this false mass. Ordinary single-character marginal distribution estimates, or products of independently measured local signs, do not evaluate its growing common-character family. In particular the uniform random-leaf-character moments from the separate Pell note have a law compatible with every fixed finite S and do not supply this lower. No proof of twin-prime infinitude results from (1)–(4).
