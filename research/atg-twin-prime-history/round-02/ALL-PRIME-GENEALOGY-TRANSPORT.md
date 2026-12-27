# All-prime terminal genealogy: a genuine ATG midpoint, and quantitative dispersion of every tail direction

Paper deductions on the complete prime set. The full-factor genealogy here is **not** the A166944 least-factor physical trajectory. The two do have an exact geometric overlap described below. The claims do not prove twin-prime infinitude or the mixed-transport hypotheses of `COMPLETE-PRIME-MIXED-TRANSPORT.md`.

## 1. Setup and the limitations of a scalar height

For primes p≥5 let e(p)=±1 according as p≡±1 (mod 6), and put p*=p−2e(p). For a true twin pair p,p* give its two primes the same unit vector in the free abelian group on genuine twin pairs. For every other prime p define

    Φ(p)=Σ_{r prime} v_r(p*) Φ(r),
    Φ(n)=Σ_r v_r(n) Φ(r)  for positive n coprime to 6.

Every partner p* is coprime to 6. When p* is composite, each of its prime factors is strictly less than p, even if e(p)=−1; recursion therefore terminates. For all primes p, including twins, the exact equality is Φ(p)=Φ(p*). All entries are nonnegative integers. Under finitely many twins the common target is the same finite lattice Z^d; without that hypothesis it is the free abelian direct sum with potentially infinitely many basis elements, and each vector still has finite support.

The scalar f(n)=sum of entries of Φ(n) is well defined and completely additive **without** assuming finitely many twins. Each genuine prime has f(p)≥1 and f(p)≪log p. Indeed if a prime p expands into r_1⋯r_k=p*, counting multiplicity k≥2, then ∏(r_i−1)≤p−1 and ∏(r_i+1)≥p+1. For the first inequality, decreasing just one factor by one lowers the product by at least 5, larger than the required margin of at most 3. The plus version follows by increasing just one factor by one. Applying the minus inequality inductively and weighing every terminal leaf by log 4 gives f(p)log 4≤log(p−1). Under a finite terminal maximum one also gets f(p)≫log p from the plus inequality with terminal weights bounded by log(maximum+1). Thus positivity or integrality of this scalar and the exact equality f(p)=f(p*) are not by themselves contradictions: they already hold for the possibly infinite genuine terminal set.

At a physical six-lattice site v with a genuinely prime-bearing side, the two neighbor vectors agree: Φ(v−1)=Φ(v+1). At a dry site (neither neighbor prime) no such equality follows. This is exactly the complete predicate P(v) in the mixed-transport note, not the predicate for a thinned sample of primes.

## 2. The exact genealogy/ATG double stride

For n coprime to 6 write e(n)=±1 according to its class. The six-lattice center of a neighbor m=qn, where q≥5 is prime, is

    v=qn−e(q)e(n).

Apply the actual full-factor genealogy substitution q→q*=q−2e(q), without changing n. The resulting neighbor q*n lies on the opposite side of its center

    v'=(q−2e(q))n+e(q)e(n).

The following identities are exact:

    Φ(qn)=Φ(q*n),
    v−v'=2e(q)(n−e(n)).                                (1)

Thus if q is split (e(q)=+1) and n is prime, the full-factor substitution is a displacement 2d(n) on the physical lattice. When n is an original legal label at v, its first half-stride is actually legal, but a second consecutive n-stride is not: from n|v±1, after the first stride the landing is 0 or ±2 mod n, none of which are ±1 mod n for n≥5 (for n=5, ±2 are also distinct from ±1). For inert q the substitution points upward, not along the decreasing graph. For composite cofactor n, d(n) is not an original prime-label move at all.

In particular take the **same positive split-only Chen cohort if supplied**, x−1 an actual prime, x+1=st with s,t≡1 mod 6, s<t and t>w, hence s is its unique legal first label. The actual landing, and the genealogical opposite-side anchor, are

    x=st−1,    y=s(t−1),    x'=s(t−2)+1,
    x'=2y−x,   x−y=y−x'=d(s).

The terminal-vector equalities, on the indicated actual neighbors, are

    Φ(x−1)=Φ(x+1)=Φ(x'−1)=Φ(s(t−2)).                    (2)

The first equality uses the true prime at the original Chen root, the second uses the all-prime relation Φ(t)=Φ(t−2). If x'+1 also happens to be genuinely prime, its vector also equals this common vector. The latter primality has **not** been proved. Under finite twins t−2 is composite for large t. The only unconditional standard Chen lower cohort need not be split-only; (1) is fully general and the displayed orientation-specific specialization is conditional on retaining such a cohort.

The real trajectory after y need not hit x', and n=s cannot complete the virtual second stride in one real step. Nor does (2) constrain either Φ(y−1) or Φ(y+1): they are different integers, both coprime to s. Formula (1) is an exact geometric bridge, not a statement of conserved Φ along the real policy. More generally if a legal q fires at v and q|v−σ, the landed value divisible by q is the even coordinate `f(v)−σ−e(q)` in `{f(v)−2,f(v),f(v)+2}`, not either odd neighbor; this can preserve a q-factor in a five-point observable but not the entire genealogy vector. Any proposed transportation of Φ(v±1) in the physical graph has to pay this discrepancy, rather than treating the virtual double stride as two legal edges.

## 3. All directions survive at all prime tails

For every Y, the integer span of the actual vectors `{Φ(p):p>Y}` is the whole terminal lattice (including infinite rank as a direct sum). To see this, take a terminal prime q≤Y. By CRT choose primes p>Y with `p≡1 mod 6`, `p−2≡q mod q²`, and `p−2≠0 mod r` for every prime 5≤r≤Y other than q; also require p≠0 mod those primes. This selects one admissible reduced residue class, hence has infinitely many primes by Dirichlet. The factor q occurs exactly once in p−2 and every other factor is >Y. Therefore

    Φ(q)=Φ(p)−Σ_{r>Y}v_r(p−2)Φ(r).

A terminal prime larger than Y is already a generator in the tail. The claim follows for each basis vector, and therefore also after reduction modulo any integer. In particular no nonzero linear functional that kills all sufficiently large prime vectors can isolate a smaller prime vector. This differs from an exact boundary-label selector based on a private physical prime: even if the actual label q is fresh in the physical strip, the genealogy map cannot supply a globally valid such linear selector by pretending its color is independent of all other large primes.

## 4. Quantitative directional dispersion using the complete shifted-prime relation

More strongly, for any proper subgroup H of the terminal lattice write

    B_H={p≥5 : Φ(p)∉H},
    D_H(x)=Σ_{p≤x, p∈B_H}1/p.

There is a terminal prime q whose vector is outside H. For this fixed q,

    D_H(x) ≥ (1/2) log log log x − O_q(1)  (x→∞).       (3)

The constants can be uniform over all proper H **under finite twins**, since then q can be chosen from a fixed finite list of terminal primes. The proof below only uses one q, and is equally valid for projection to a subgroup in an infinite terminal lattice if that q is specified. Thus (3) is a new real prime-distribution consequence of the complete genealogy relation, not by itself a contradiction to finite rank.

### Uniform lower pin and upper tail

Fix a sufficiently small absolute c>0 and put Y=Z^c. For any interval [X,2X] with √Z≤X≤Z, consider primes p≡1 mod6 with p−2≡q mod q², and with p−2 divisible by no bad prime r≤Y other than q. The prime sequence in the fixed progression modulo 6q² has distribution up to level X^{1/3} by Bombieri–Vinogradov. At every sieve prime r≠q, r≥5, the excluded residue for p modulo r is the reduced residue 2, with relative density 1/(r−1). The dimension-one lower fundamental lemma applies uniformly to the subset of bad primes (its dimension product upper bound is inherited from the full primes), since log(X^{1/3})/log Y is sufficiently large. The main factor `∏_{r≤Y, r∈B_H, r≠q}(1−1/(r−1))` is comparable to `exp(−D_H(Y))`, with uniform constants, because 1/(r−1)−1/r has convergent sum and the squared terms also converge. The sieve remainders from the single reduced residue at each d sum, by BV with fixed modulus 6q² absorbed, to O_q(X/log^A X) for arbitrary fixed A. This is smaller than the main term, since D_H(Y)≤log log Y+O(1). Thus the number of these genuine primes is at least

    c_q (X/log X) exp(−D_H(Y)).                          (4)

Now bound the number of primes p in the same interval for which some *bad* prime r>Y divides p−2; upper bounds may drop the fixed q pin. Split at X^{1−ε} for 0<ε≤1/10. For Y<r≤X^{1−ε}, Brun–Titchmarsh gives

    ≪ (X/(ε log X)) [D_H(3Z)−D_H(Y)].                  (5)

For r>X^{1−ε} write p−2=tr, so `t≤2X^ε`. Fix t. Both r and tr+2 are prime. Their fixed-dimensional Selberg upper sieve in r, on an interval of size O(X/t), is

    ≪ X F(t)/(t log²X) + O(X^η),

where η is a sufficiently small absolute fixed exponent and `F(t)=∏_{l|t,l>2}(l−1)/(l−2)`; the local obstruction for even t can be ignored for this upper bound. Rounding is uniform for t≤2X^ε by using small fixed power support. The harmonic mean bound `Σ_{t≤T}F(t)/t≪log(2T)` follows directly by expanding the finite product over squarefree divisors of t: the resulting coefficients have absolutely convergent sum after multiplication by 1/d, from `∏_l(1+1/[l(l−2)])`. Summing these counts, including t=1 without any twin lower theorem, bounds all the very-large-factor primes by

    ≪ (X/log X)(ε+1/log X).                            (6)

The last estimate does not require that r∈B_H. All upper bounds are on actual primes in the same additive intervals as (4).

### A growth inequality and iteration

Put a=exp(−D_H(Y)), ∆=D_H(3Z)−D_H(Y). In the nontrivial range `D_H(Y)≤(1/2)log log Z` we have a≥(log Z)^{-1/2}. Choose ε=κ a with κ>0 a sufficiently small constant depending on the constant c_q in (4). If ∆≤κ' a² for a sufficiently small constant κ', (5)–(6) remove at most half the lower bound (4), uniformly in the indicated X range. Each surviving p has exactly one bad factor q in p−2 (exponent 1), and all its other factors have Φ in H. Since H is a subgroup and Φ(q)∉H, the exact equality Φ(p)=Φ(p−2) implies p∈B_H. Hence in **every** dyadic interval [X,2X] inside [√Z,Z], the number of bad primes is at least `(c_q/2) a X/log X`. There are ≍log Z disjoint such dyadic intervals, and their weighted harmonic sum is ≫_q a, a contradiction to ∆≤κ' a² (since a≤1 and κ' can be further diminished). This proves

    D_H(3Z)−D_H(Z^c) ≥ κ'_q exp(−2D_H(Z^c))             (7)

in the stated nontrivial range and for all sufficiently large Z. When D_H(Z^c) is above that range, it is already much larger than the desired bound (3).

To iterate, choose any sufficiently large x₀ and set `x_{j+1}=3x_j^(1/c)`, so `log log x_j=Θ(j)` for large j. If D_H(x_j)≤(1/2)log log(x_j^{1/c}), apply (7) with Z=x_j^{1/c}; writing W_j=exp(2D_H(x_j)) gives `W_{j+1}≥W_j+2κ'_q`. Otherwise `W_j≥log(x_j^{1/c})≫j` already. By monotonicity and induction W_j≫_q j, and interpolation to arbitrary x gives (3). All constants in this proof depend at most on q and absolute sieve parameters, not on H, which establishes the claimed finite-terminal uniformity. In particular no proper subgroup can contain all but a harmonically summable subset of prime vectors; this conclusion is stronger than integer tail span alone.

## 5. Relation to the completed-prime mixed physical DAG, and what is still missing

If the actual genealogy had finite rank d, every prime vector for p≤X would have nonnegative coordinates bounded by O(log X), so there are only O_d((log X)^d) possible colors. This does not identify the actual endpoints: different crossing primes can share a color and cannot be equated physically. The uniform estimate (3) states that **every** proper subgroup or nonzero modular character of this finite lattice must see infinitely much prime harmonic mass outside its kernel, quantitatively ≥(1/2)log log log X−O(1). It can supply real directional input to a future simultaneous distribution inequality for additive neighbor differences, unlike a hypothetical independent random terminal color. It does not assert that the colors have uniform prime frequencies at polynomial scales, or that the two additive vectors at all prime-bearing centers contradict those frequencies. A finite-rank lattice can have this kind of dispersion; the statement itself also applies in suitable quotient projections without a finite-twin assumption.

The unweighted neighboring-vector difference is exactly zero on every original full-prime birth and every PP boundary endpoint. On a real non-PP crossing, the q-factor moves to an even neighbor and no conservation of this difference has been derived. On a split-only Chen history the symmetric anchor (2) is genuinely determined by the genealogy, but the true path only uses its first half-stride; reaching the opposite anchor, or another vertex with the same vector, requires additional arithmetic and physical contact control. Neither (1)–(2) nor the tail estimate can substitute for the true effective all-prime mixing of `COMPLETE-PRIME-MIXED-TRANSPORT.md`. The open bridge is a quantitative relation of these complete-prime colors or their differences to the actual common-path loads (or a sufficiently strong multidirectional anti-concentration statement on the physical lattice). The proved directional lower bound is only logarithmic in loglog X; it is not a small-enough atom estimate to contradict the density ≍1/log X of actual prime-bearing centers. No claim of twin infinitude is made.

## 6. Actual complete-prime affine general position in a growing quotient (under finite terminal rank)

The uniformity in H of (3) admits a further genuine joint distribution statement. Assume the terminal rank d is finite, put `L=log X`, `H₀=log L`, `K=log H₀`, and choose an odd prime M comparable to `K^(1/4)` (rounding the endpoints by a fixed factor is immaterial). For every nonzero linear form ℓ over F_M on the terminal lattice, set

    g(n)=exp(2πi ℓ(Φ(n))/M)  for gcd(n,6)=1,
    g(2)=g(3)=1, extended completely multiplicatively.

The following bound is uniform over ℓ, every ζ in the Mth roots of unity, and the two fixed shifts a=±2:

    #{p≤X: g(p+a)=ζ} ≪ π(X) (log M)²/M.                 (8)

In particular, since for every true prime p≥5 we have `g(p)=g(p−2e(p))`,

    max_{proper affine hyperplane U⊂ F_M^d}
    #{p≤X: Φ(p) mod M belongs to U} / π(X)
                   ≪ (log M)²/M = o(1).                 (9)

The corresponding bound on `[X,2X]` follows by applying the cumulative estimate at 2X (the choice of M is still in range), since π(2X) is comparable to the prime count in that dyadic interval. Successively sampling d+1 true primes from this same entire population, the affine span of the previous i vectors is proper for i≤d, and is contained in a proper hyperplane. Uniformity in (9) shows that their actual reduced vectors are affinely independent with probability `1−O_d((log M)²/M)`. Thus this is a genuine complete-prime joint general-position conclusion, not just a formal full span or one chosen color. It is a macro-interval result, not a uniform short-strip statement for adaptive path selections.

**Proof.** For a unit-modulus multiplicative function define the usual squared pretentious distance by `D(f,h;x)²=Σ_{p≤x}(1−Re(f(p) conj(h(p))))/p`. Fix any power j with `1≤j<M`; in all the following estimates replace g by g^j. Its nontrivial kernel is a proper subgroup, so (3), with the finite-terminal uniform constant, gives

    D(g^j,1; exp(√L))² ≫ K/M² ≍ √K.

Indeed the smallest nonzero root-of-unity angular cost is ≫M^{-2}, and `logloglog(exp(√L))=K−log 2`. For |t|≤L^{-1/2}, the distance from 1 to `n^{it}` through `exp(√L)` is O(1), using `1−cos(t log p)≤(t log p)²/2` and the usual prime harmonic log-square sum. Triangle inequality yields `D(g^j,n^{it};X)²≫√K` in this range.

For `L^{-1/2}<|t|≤2T`, take `T=K^20`. Since (g^j)^M=1, the unit-circle power inequality gives

    D(g^j,n^{it};X)² ≥ M^{-2} D(1,n^{iMt};X)² ≫ H₀/M².

For the last inequality, restrict the prime sum to `exp(√L)<p≤X`. By the PNT with its usual zero-free-region error and partial summation, the sum of `1−cos(Mt log p)` divided by p there equals, up to o(1), the integral of `(1−cos(Mt u))/u` from √L to L, uniformly for |Mt|≤2M K^20. Integration by parts bounds the cosine integral by O(1) because |Mt|√L≥1, whereas the nonoscillating integral is H₀/2. This proves the advertised uniform minimum distance ≫√K for |t|≤2T. The quantitative Halász bound in [Granville–Soundararajan, Pretentious Multiplicative Functions and an Inequality for the Zeta-Function, quantitative mean bound p.206](https://dms.umontreal.ca/~andrew/PDF/Norm.pdf#page=2), in its form `(1+min D²)e^{-min D²}+1/√T`, therefore gives

    (1/X)|Σ_{n≤X} g(n)^j| ≪ K^{-10}   uniformly in 1≤j<M.

Apply [N. M. Timofeev, Multiplicative Functions on the Set of Shifted Prime Numbers, Math. USSR Izvestiya 39 (1992), Theorem 2, p.1192](https://www.mathnet.ru/links/27971d3bc57f10216baecbc40fe2f5a5/im971_eng.pdf#page=4), which bounds the fraction of primes with `|g(p+a)−ζ|≤∆` by

    C_a [∆ log²(1/∆) + (log²(1/∆)/∆) Σ_{1≤j≤1/∆} |Σ_{n≤X}g(n)^j|/(jX)].

This theorem is for any fixed nonzero shift a and fixed unimodular ζ, uniformly in g and the radius. Take ∆=2/M. Only nonzero powers below M occur, so the bound is `O_a((log M)²/M + M(log M)^3 K^{-10})`, proving (8). No assertion of a full Halász theorem on shifted primes, which has substantially different difficulties, is used here. Equation (9) then follows by applying (8) to the two actual allowed signs of each prime. All constants in the character estimates before Timofeev are uniform in the proper kernel by finite terminal rank, a point that allows M to grow at this specified slow rate.

### Fixed-modulus strengthening: nonpretentiousness relative to every Dirichlet character

For every fixed odd prime M and nonzero ℓ, the same g is nonpretentious to all Dirichlet characters times `n^{it}`. Here is the elementary extra argument, which is not needed for (8). If the pertinent harmonic distance were finite, raising the quotient to a power divisible by M and the Dirichlet character order would imply `Σ_p (1−cos(ct log p))/p<∞`, impossible by the PNT for t≠0. Thus t=0, and the mismatch set between g(p) and the relevant character χ(p) (or inverse, according to sign convention) has convergent prime harmonic sum. Also χ^M must be principal by Dirichlet, since away from finitely many modulus primes a nontrivial χ^M would yield a positive-density mismatch. Thus χ has odd order. The trivial case is already ruled out by (3).

For a nontrivial odd-order Dirichlet χ modulo d₀ there exists a reduced residue class b modulo lcm(6,d₀) such that b≡1 mod6, `gcd(b−2,d₀)=1` and `χ(b)≠χ(b−2)`. Otherwise all local character ratios `χ_r(u/(u−2))` at prime-power factors of d₀ would be constant over the available local unit pairs, by varying each independently in the CRT. At every r≥5 the set of achievable ratios is exactly the set of units z with z−1 a unit; for any unit h there exists z with both z and hz in that set (exclude just 1 and h^{-1} at r). Constancy would therefore imply χ_r(h)=1 for all h. At 3 the ratio ranges over the entire coset −1 mod3, implying triviality on the principal units; at 2 it ranges over the coset −1 mod4 for exponent at least 2, with the same conclusion on principal units (exponent 1 is trivial). These leave only characters of order dividing 2, which are trivial here. This contradicts nontrivial χ and proves the existence of b.

In that fixed prime progression b, avoid the finitely many mismatched prime factors up to Y in p−2. Prime AP distribution gives a lower density bounded below independently of Y, because their reciprocal sum converges (modulus factors are already excluded by gcd). The middle-factor BT and very-large-factor two-prime upper bounds (5),(6), now with a fixed small ε and then Y large, remove fewer than half of these primes due to a mismatched factor >Y. For every remaining p, `g(p−2)=χ(p−2)≠χ(p)`, so by the all-prime genealogy equality p itself is a mismatch prime. This gives positive density of mismatch primes on the dyadic macro intervals, contradicting harmonic convergence. The nonpretentious assertion follows. Halász applied to g^j times any fixed Dirichlet character (1≤j<M), and orthogonality on reduced progressions, now imply that every nontrivial modular character of Φ has zero mean on each fixed arithmetic progression of integers; nonunit progressions reduce by their fixed gcd and complete multiplicativity. This proves uniform distribution of Φ(n) modulo a fixed M in each fixed progression of integers. It still does not imply joint shifted-neighbor independence there, or uniformity of actual primes in adaptively selected physical basins.

The anti-concentration (9) concerns **actual prime births** on a growing macro population. It cannot be transferred automatically to the common short-cut Chen routes: even an affine-hyperplane bound on the full macro sample does not preclude locally selected intervals or transport basins having very biased color populations. Nor is it a joint zero-difference bound for Φ(v−1)−Φ(v+1) on all six-lattice centers, needed to contradict the density of genuine prime-bearing centers. The missing transport or true joint estimate is explicitly separate.
