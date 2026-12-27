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
