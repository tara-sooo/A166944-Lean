# Joint Dickman law: the discrete two-prime endpoint and its parity

2026-12-27, research note. Prime distribution only. No twin-prime lower bound is claimed.

## 1. What the primary source actually proves

OpenAI, *The joint Dickman law for consecutive integers*, 24 September 2026, [original GitHub PDF](https://github.com/openai/math/blob/main/preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf) ([raw PDF](https://raw.githubusercontent.com/openai/math/main/preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf)), 84 pp. Theorem 1.1, p. 2, gives, for every **fixed** 0<a,b<1,

    X^{-1} #{2 <= m <= X: P+(m) <= m^a, P+(m+1) <= m^b}
        -> rho(1/a) rho(1/b).

This is ordinary unweighted density at all large scales, fixed shift one. Section 1.1, p. 3, explicitly distinguishes this from the earlier quantitative almost-all-scales theorem with growing parameters. Neither an error term uniform into the microscopic endpoint, shift two, a conditional law on a growing adaptive-history record, nor a cofactor-sign law is part of this theorem. Treat it as an external input, not as an independently formalized theorem in this repository.

For a,b>1/2, the upper-tail product equals

    t(a)t(b),   t(a)=1-rho(1/a)=-log a.

The same result gives subtracted dyadic intervals [X,2X]. A genuine direct transfer to the center n of n-1,n+1 is possible **on odd centers only**: n=2m+1, so P+(n-1)=P+(m), P+(n+1)=P+(m+1), for large m. Since replacing log m by log(2m) incurs o(1), sandwiching thresholds by fixed a±epsilon and b±epsilon proves

    X^{-1} #{X<n<=2X: n odd, P+(n-1)>(n-1)^a,
                                P+(n+1)>(n+1)^b}
      -> (1/2)t(a)t(b).

Every such neighboring integer pair is even and composite. The actual twin centers are even; this transfer alone supplies none. One must not apply the original shift-one theorem to the missing odd-integer pair (n-1,n+1).

## 2. An unconditional obstruction stronger than an unknown convergence rate

Put L=log X and let c,d be fixed numbers in (0,log 3). Define the two microscopic upper-tail density on the macroscopic slab by

    D_X(c,d)=X^{-1} #{X<n<=2X: P+(n-1)>(n-1)^(1-c/L),
                                  P+(n+1)>(n+1)^(1-d/L)}.

Let T_X be the number of actual twin centers in the same slab. For all sufficiently large X (depending on fixed c,d), **D_X(c,d)=T_X/X exactly**.

Indeed the upper-tail test is the integer cofactor test m/P+(m) < m^(c/L). Uniformly on m in [X-1,2X+1], the right side tends to e^c in (1,3); thus the permitted cofactors are contained in {1,2}. For even n both neighbors are odd, hence both cofactors equal 1. For odd n both neighbors are even, and since the prime P+ on these scales exceeds 2, both cofactors must equal 2. Then (n-1)/2 and (n+1)/2 are consecutive large primes, which is impossible. Conversely every twin pair satisfies every strictly positive cutoff here.

The continuous Dickman product at the same parameters is

    t(1-c/L)t(1-d/L) = cd/L^2 + O_{c,d}(L^-3).

Choose (c,d)=(u,u),(v,v) with 0<u<v<log 3. The two actual counts coincide, but the two continuous products differ by (v^2-u^2)/L^2+O(L^-3). The triangle inequality implies the endpoint-scale impossibility

    liminf_{X->infty} L^2 sup_{0<c,d<log 3}
       |D_X(c,d)-t(1-c/L)t(1-d/L)| >= (log 3)^2/2.        (E)

First prove for each fixed u,v and then let u decrease to 0 and v increase to log 3; no uniformity of the cofactor approximation in all c,d is assumed. In particular, an extension of the original law to shift two with an absolute o(X/L^2) remainder **uniform throughout the prime endpoint is false**, independently of whether twin primes are infinite. Even a hypothetical lower relative main term with the continuous product cannot give the right simultaneous asymptotic at multiple cutoffs there. At the original shift one, both m and m+1 cannot be primes for large m, so the analogous upper-tail at every fixed 0<c,d<log 2 is identically zero rather than ~cd/L^2.

The CDF formulation itself also has a larger one-site obstruction. At a_X=b_X=1-L^-2, the upper-tail of each original neighbor is exactly primality on [X,2X]. For consecutive m,m+1 the two prime events are disjoint for large m. PNT therefore gives joint smoothness density 1-(2+o(1))/L, whereas rho(1/a_X)^2=1-2/L^2+O(L^-4). Absolute uniform o(1/L) CDF error near the endpoint is already impossible for the original shift, not just unknown.

This does **not** contradict any fixed-exponent theorem. A limit on every fixed rectangle is compatible with changing the values of the indicators on all prime and prime-pair sites, since their total density is zero. In the two-dimensional prime endpoint, the discrete cofactor law has to replace the continuous product. A more precise fixed-parameter rate by itself would not justify extrapolation of the wrong main term.

## 3. Exact endpoint matrix: what must replace the product

For a fixed positive integer A define K(m)=m/P+(m). For large m, K(m)<=A iff m=a p for a unique integer a<=A and prime p>A. On the slab the one-site endpoint law is elementary and already discrete:

    #{X<m<=2X: K(m)<=A} = sum_{a<=A} (pi(2X/a)-pi(X/a))
      ~ (X/L) sum_{a<=A} 1/a.

With a Liouville mark the corresponding main coefficient is -sum_{a<=A} lambda(a)/a. This uses fixed A and PNT, not a claim about growing A. A fixed c not in log(N) in the preceding test gives A=floor(e^c); it is a finite staircase, not c.

For the two sites define, for fixed a,b>=1,

    N_{a,b}(X)=#{X<n<=2X: (n-1)/a and (n+1)/b are positive integer primes}.

For fixed A,B and sufficiently large X,

    #{X<n<=2X: K(n-1)<=A, K(n+1)<=B}
       = sum_{a<=A,b<=B} N_{a,b}(X).                        (1)

The summands are disjoint, and N_{1,1}=T_X. For the sign-marked version, the contribution of N_{a,b} has the deterministic pair of signs (-lambda(a),-lambda(b)). This identity is on the same actual integer population; it does not use independent-site modeling of the primes.

If g=gcd(a,b) does not divide 2, there are no solutions. Otherwise put ell=lcm(a,b) and choose a solution n0 modulo ell to n0≡1 (mod a), n0≡-1 (mod b). The two prime tests in the summand are exactly the fixed integer affine forms

    (ell/a)t+(n0-1)/a,        (ell/b)t+(n0+1)/b,

with t in the corresponding slab. Their determinant is 2/g, up to orientation. For fixed a,b this is nonzero; if either form is nonprimitive or the pair has a local obstruction, only bounded small exceptional values can contribute. Otherwise the elementary two-dimensional upper-bound sieve gives N_{a,b}(X) ≪_{a,b} X/L^2: for each large enough prime there are two distinct roots of the product in t. Consequently (1) is O_{A,B}(X/L^2), but the coefficients of these individual prime-pair counts remain unknown. No positive lower bound on N_{1,1} follows from a marginal or from this upper bound. At the smallest permitted cofactor rectangle (1) is precisely the twin-prime counting problem.

## 4. Explicit sign bridge on the same endpoint population

For any sufficiently large n, if K(n-1),K(n+1)<=4 and lambda(n-1)lambda(n+1)=+1, then n is a genuine twin center. The converse is immediate.

* If n is even, both cofactors lie in {1,3}. Equal signs of the neighbors are equivalent to equal signs of the cofactors. They must both be 1 or both be 3. The latter forces 3 | gcd(n-1,n+1), impossible.
* If n is odd, both cofactors lie in {2,4}. Equal signs imply equal cofactors since lambda(2)=-1 and lambda(4)=+1. Both 4 violates gcd(n-1,n+1)|2; both 2 would give consecutive large primes.

At cap 5 the implication as a pointwise integer statement fails already at n=34: its neighbors 33=3*11 and 35=5*7 both have sign +1 and cofactors 3 and 5. This is not an asymptotic assertion about such two semiprime neighbors.

For the ATG wheel n≡0 mod 6 the same proof extends the cap from 4 to 6: cofactors in {1,5}, with (5,5) prohibited. More generally for a fixed wheel and n both neighbors coprime to it, let r<r' be the first two primes outside the wheel. Require r>2 and r<=A<min(r',r^2). With K(n±1)≤A, allowed cofactors are {1,r}. Equal signs force twins by gcd if r>2. In all these cases the sign test concerns the exactly selected same population. It is **not** permissible to insert a sign distribution averaged over a much larger set to get positive mass here. For c,d<log 3 in §2, on the endpoint population all signs are actually (-1,-1), not four equiprobable states.

## 5. Proof-level reasons the published amplifier does not yet close this gap

Page/section references below are to the original linked GitHub PDF, not to an informal secondary account.

- §2.1, Lemma 2.1 and (2.6), pp. 6–9: finitely many bins with mesh 1/J, fixed J, fixed phase vectors. Counts take values in a fixed finite set and labels are unchanged by every fixed multiplier once x is large. This gives one-site laws in each fixed arithmetic progression; it does not state a joint law conditioned by progressively smaller CRT cylinders of a growing adaptive history.
- §2.2, Proposition 2.2 and Lemma 2.3, pp. 9–10: mixed decorrelation shift one and the weighted short-average vanishing, with inner x→∞ at fixed B and outer B→∞. The real short-average input is a mean-square error tending to zero, not a relative rare-event bound.
- §4.1, (4.1)–(4.3), and §4.5, Lemma 4.4, pp. 26–27, 33–34: a nonzero fixed-size subsequential correlation profile W is multiplied by a positive-mean bounded-L2 divisor amplifier. Conditional expectation of the limiting profile on a finite modulus q is chosen for a fixed error, then B is taken large enough to avoid q. A correlation of size X/L^2 has zero normalized limit and need not yield any nonzero W. After multiplying by L^2 to force a nonzero value, the boundedness/L2 argument is not the one in the paper. This is not an available uniform estimate on sparse CRT-conditioned paths.
- §5.1, pp. 36–37: the shift-one identity follows from n=am, n+1=c l_a, a-b=jc and n'=b l_a, n'+j=a l_b. For general shift h the corresponding formal identity is b l_a+h j=a l_b (with l_a=(am+h)/c), but arithmetic constraints, reverse substitutions and kernel estimates must then be checked for h. At h=2 the low prime 2 is absent from the high auxiliary support for large B; this suggests a fixed-shift adaptation, not a published theorem for odd neighbor pairs. Even granting such an adaptation, (E) holds.
- Replacing large-prime bin labels by exact primality or relative microscopic cofactor cutoff destroys (2.6): a fixed admissible multiplier can turn a prime into a composite. Fixed absolute large-prime-bin tests still have this invariance, but the passage from such bins to the moving relative endpoint is not uniform there. For a Liouville factor the reindexing includes signed phases lambda(a)lambda(b); if both initial marks have Liouville factors some phases cancel, but the nonnegative real feature comparison of the original argument is not by itself a rare-event parity theorem. The sign bridge in §4 is not supplied by that calculation.
- §10, final proof of Proposition 2.2, pp. 76–77, deliberately fixes parameters, feature degrees, moduli and divisor multipliers in the inner limit. The positive contradiction constant derives from a correlation bounded away from zero. §11, pp. 77–80, uses fixed-grid Fourier inversion and a continuity sandwich for moving thresholds; a small fixed cutoff error cannot resolve the discrete cofactor staircase at c/L.

Thus the theorem's genuine contribution is an all-scale natural-density law for large-prime labels. An endpoint extension must instead establish a discrete prime-pair law, or positive mass for the explicit parity-filtered microscopic set in §4, both at X/L^2-type scale. Neither is supplied by the existing qualitative amplification, and uniform relative continuation of its continuous product would be mathematically false. This conclusion remains true even if shift-two and qualitative signed extensions are proved separately.
