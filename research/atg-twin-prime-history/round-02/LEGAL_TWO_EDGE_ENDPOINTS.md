# Two genuine ATG moves: distinct rough exits and the cost of false near-square exits

**Status:** paper deductions about actual integers, at base `ac1fe6e`. Not a Lean proof, and **not a proof of the twin-prime conjecture**. The result uses the original legal edges, not the post-window scan with artificial steps of length 6. The source set is a specified subfamily of all original double-mark candidates, **not** a claim about every preselected protected list. It does not rely on such protection, an independence hypothesis, or a completed long trajectory.

## 1. Statement

Use the scales of [round 3](../../openai-tensor-arithmetic-core-round3/CORE_CHALLENGE.md): `X=6 floor(w²/48)`, `L=log X`, `H=log L`, `R asymp LH`, and `X/4<=J<=X/3` on the lattice of multiples of six. Write `p(v)` for the least prime divisor of `(v-1)(v+1)`. A true terminal in the strip is precisely a twin center; the graph's true test is `p(v)>w`. In this note `δ>0` is fixed sufficiently small, `y=X^(3δ)`, `T=sqrt(X)/10`, and `I=(2R,R²]`. Endpoints and labels below are positive integers or primes as indicated.

Define a history by:

* the marked origin `x ≡ 0 (mod 30)`, `J+2w<=x<=J+3w`, `p(x)>=y`; primes `X^(3δ)<q<=X^(4δ)`, `X^(5δ)<r<=X^(6δ)`, with `q≡1 (mod 30)`, `q | x-1`, `r | x+1`;
* `a=x-q+1`, `p(a)=l`, `l∈I`, `l≡1 (mod 30)`, `l | a-1`, `u=a-l+1`; the only prime in `I` dividing `u-2` is `l`.

The selected `q` is legal since `q<r<=y²<=p(x)²`. The `l` step is the genuine **least**-factor step. It crosses the entire window `[a-R,a]` in one move. For large `w`, both sources stay above `J+w+1`, hence are not boundary stops, and neither is true. No forged edge or discarded prefix is needed.

Let `B(z)` count these histories with `p(u)>=z`. The following order-of-magnitude statements have constants depending only on fixed parameters:

1. **Unconditional weak supply**, on every sufficiently large cut: there are `≫ w/(L⁴ H²)` **physically vertex-disjoint** genuine two-move histories with `p(u)>=y`.
2. **False tail**, on a positive proportion of the original good cuts: at most `O(w/(L⁵ H²))` histories have `p(u)>=T` but do not end at a twin.
3. **Same-parity false tail**, simultaneously: at most `O(w/(L⁶ H²))` histories have `p(u)>=T`, `λ(u-1)λ(u+1)=+1`, and do not end at a twin. Here `λ(n)=(-1)^Ω(n)`, counting multiplicities. This is an upper bound over **actual** false exits, not an application of a conjectural parity cancellation.

Consequently on unbounded cuts satisfying these upper bounds, either `B(T) / [w/(L⁵ H²)] → ∞` or the same-parity count divided by `w/(L⁶ H²)` tending to infinity suffices for infinitely many twin primes. A sufficiently large fixed ratio works as well. One or both counts can instead be made **on the macroscopic slab** of admissible origins with `w` in both denominators replaced by `X`; that formulation does not require matching a lower bound to the good cuts. The comparison at this larger threshold remains **open**. The weak supply is at a fixed *small* power, not at the near-square threshold. Most of these weak exits may be composite on one or both sides. The tests give sufficiency only and are not claimed easier than establishing the conjecture by another route.

## 2. Lower sieve and genuine disjointness

Impose the positive pins `x=0 (30), x=1 (q), x=-1 (r), a=1 (l)`, a single class modulo `m=30 q r l`. At `l` we have `u=2` and `x=q` modulo `l`, so retain `q not ≡ ±1 (mod l)`. At `q,r` there are no roughness tests (they exceed `y`). At primes dividing 30 all three centers are 0. At all other primes impose the two exclusions at `x,u` below `y`, at `a` below `l`, and the **single extra exclusion** `u≠2 mod p` for primes `p∈I`, `p≠l`. For `p=7` there are at most six exclusions, the extra band being above 7. At any larger prime at most seven. There is no local obstruction. The local avoidance product is uniformly

`≫ (log y)^(-4)(log l)^(-2) ∏_{p∈I}(1-O(1/p)) ≫ L^(-4) H^(-2).`

Here one can discard finitely many small factors after their positive lower bound; use generic maximal root counts and `O(1/p²)` beyond. The last product is bounded below since `Σ_{2R<p<=R²}1/p=O(1)`. The multiplicative weights obey a fixed dimension-seven product bound. Apply the lower fundamental lemma at level `X^ζ`, say `ζ=1/30`, choosing `δ` so small that `ζ/(3δ)` gives a positive lower product. Each modulus count on the progression has an error of at most the number of forbidden classes, so the total error is `O(X^(ζ+o(1)))` per pinned triple. The free progression length on the cut is `asymp w/m`: the error is absorbed uniformly, since `10δ+ζ<1/2`.

The reciprocal prime sums in the specified logarithmic bands are bounded below, also in the class 1 modulo 30 for `q,l`, by the PNT in that fixed progression. Uniformly for each `l∈I`, deleting the two classes `q=±1 mod l` costs `O(1/l)` in the reciprocal *q*-sum: dyadically apply Brun–Titchmarsh at the polynomial `q` scale, with `l` polylogarithmic. The lower bound follows after summing `1/(q r l)`. No independence of the three root locations has been assumed.

The number of histories using any fixed physical vertex is bounded in terms of `δ`, not of `X`. With `x` fixed, the polynomial prime factors `q|x-1` and `r|x+1` have bounded multiplicity, and `l=p(a)`. With `a` fixed, `q|a-2`, and then only boundedly many `r` occur. With `u` fixed, the band uniqueness determines `l` from `u-2`, then `a` is fixed. Sum these three bounds even if the same site plays different roles in different histories. Greedy selection therefore retains a fixed fraction with **disjoint physical vertices, including endpoints**.

## 3. Single false pin

A non-twin with `p(u)>=T` has at least one composite neighbor, whose least factor is a prime `P∈[T,C sqrt X]` for an absolute fixed `C`. Count either sign, pin `P | u±1`, and keep roughness only through `y` at both `u,x` and through `l` at `a`; the extra band exclusion may be dropped. The prime `P` is distinct from all three original pins. On the macroscopic slab apply the upper fundamental lemma at level `X^ζ`. For fixed primes this costs

`≪ X F(q-1) F(l-1) F(q+l-2) / (q r l P L⁴ H²) + O(X^(ζ+o(1))).`

Here `F(h)=∏_{p|h(h-2)(h+2),p>=5}(1+C_0/p)`; increase `C_0` when necessary. The three nonzero center differences are positive multiples of 30, none of magnitude 2. The fixed-dimensional local comparison is just the usual collision-factor estimate for pairs of translates. The incoming mark `r` affects the pins but not those differences. The singular factors have a bounded harmonic mean over the bands: first sum the two `q`-dependent factors using the **prime mean lemma** in [round 3, §2](../../openai-tensor-arithmetic-core-round3/README.md); then the `l` factor, with `l>2R≫L`. The `r` reciprocal sum is bounded. But now `Σ_{T<=P<=C sqrt X}1/P ≪ 1/L`, by the prime upper bound on a fixed-ratio interval. The error summed over the primes is `O(X^(1/2+10δ+ζ+o(1)))`. This proves the slab bound `O(X/(L⁵ H²))`.

## 4. Both neighbors composite: do not count two square-root pins by termwise CRT

For `p(u)>=T`, each neighbor is prime or exactly a product of two primes, repeats allowed, because `T³>u+1`. If the two Liouville signs agree and the exit is false, write

`u-1=PA,  u+1=QB,  QB-PA=2,`

with `P,A,Q,B` primes in `[T,C' sqrt X]`. The pairs on different sides are coprime; repeated primes on one side need not be excluded. Fix `P,q,r,l`. The three history pins plus 30 give `u=c mod m`, `m=30qrl`. If `gcd((c-1)(c+1),m)>1` the count is zero, since all factors of the neighbors exceed the primes in `m`. Otherwise the two variable integers `Q,B` lie in a rectangle with both sides `O(sqrt X)`, and must satisfy
`QB=2 mod P,quad QB=c+1 mod m.`
There are `φ(m)≤m` admissible class pairs modulo `m`; `P∤m`.

Set `C_1=q+l-2`, `C_2=l-1`, so `x=u+C_1`, `a=u+C_2`. For primes `s∤mP`, `s<y`, sieve `Q,B` and `A=(QB-2)/P` for primality, and `x±1` for roughness. Up to `l` also sieve `a±1`. Thus exclude:
* `Q=0` or `B=0`; `QB=2`;
* `QB=-C_1,2-C_1` and, when active, `QB=-C_2,2-C_2`.

For a generic prime the two zero lines have union size `2s-1`, and every distinct nonzero forbidden product gives `s-1` further pairs. Root coincidences or coincidences with zero divide a factor in the same three `F`'s as in §3. The model upper product is therefore
`≪ L^(-5) H^(-2) F(q-1)F(l-1)F(q+l-2)`.
Omitting the finitely many small primes and the three pins changes the bound only by a fixed constant; each sieve prime has at most `7s` forbidden pairs.

For squarefree `d<=X^ζ`, `(d,mP)=1`, each specified pair modulo `md` on the modular hyperbola `QB=2 mod P` has count
`Vol (P-1)/(P² (md)²) + O(P^(1/2+o(1))+1)`.
Indeed write both variables in the prescribed progressions, complete the scaled intervals modulo the prime `P`, and use the Weil bound at the two nonzero frequencies. Single-zero Ramanujan sums and rounding the interval lengths contribute `O(1+log(P)(sqrt(X)/(md)+1)/P)`, absorbed above since `P asymp sqrt X`. This is the nonzero-shift box estimate already derived in [sparse-gate transfer, arrivals §3](../../twin-prime-sparse-gate-transfer/arrivals.md); it holds for incomplete intervals, not just complete residue families.

At each `d` sum over at most `m*d*7^ω(d)` class pairs. The upper sieve main term for fixed primes is at most
`C X F(q-1)F(l-1)F(q+l-2) / (P m L⁵ H²)`.
Its total error for fixed primes is `O(m X^(2ζ+1/4+o(1)))`. Summing errors over `P,q,r,l` gives `O(X^(3/4+2ζ+20δ+o(1)))=o(X/L^A)` for every fixed `A`. Thus the tiny new exponent used for the history data fits even in this bilinear count. Harmonic averaging of the main, including `Σ1/P≪1/L`, gives `O(X/(L⁶ H²))`. Treating `P,Q` as two pinned CRT primes instead would leave essentially no free variable and **does not** give this result.

Finally each marked origin on the slab belongs to `O(w)` cuts out of `asymp X`; Markov with large fixed factors makes both upper bounds simultaneous on a positive fraction of the original positive-proportion good cuts. Good-cut status concerns the cut, not the assertion that the new specific two-step roots pass all the separate forward/ingress screens.

## Analytic inputs and relation to the long-history program

The lower/upper fixed-dimension input is [Tao, 254A Notes 4, lemma 17 and corollary 19](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/). The bounded singular-series average and the nonzero-shift modular hyperbola estimate are at the fixed parent links above. No positive lower bound for twin centers, no Liouville cancellation, no high-dimensional independence and no new distribution theorem for primes in progressions is assumed. The weaker sufficient high-threshold test comes with an actual (but much coarser) unconditional supply. This is a different sparse, fixed-depth test, **not** a proof of the old `A(D²)` bound.

