# Full internal histories: a same-object diagonal and a positive prime-source rank readout

R56. Paper results. These are growing-dimensional, bounded-entry history tensors, not an extrapolation of R55's fixed-dimensional covariance theorem. A fixed finite place and the geometric characteristic-zero rank give the same direct twin-count estimator up to a false term bounded uniformly over **all** finite places. An independent strict upper/lower on the resulting rank statistic is still missing.

## 1. Exact finite triangular identity

Work on the positive integers coprime to 6. Let E be the actual set of terminal prime endpoints of the stopped R02 history, D(p)=p-2e(p), where e(p)=1 or -1 is the reduced sign of p modulo 6. For each nonterminal prime q let C_q(n) count all literal occurrences of q in the stopped forest from the prime factors of n with multiplicity. Write C_B for the vector of all such nonterminal coordinates q<=B. Terminal coordinates are not included.

For every unit n, the full internal count C satisfies the exact identity, for nonterminal q,

    v_q(n) = C_q(n) - sum_(p>q, p nonterminal) v_q(D(p)) C_p(n).       (1)

Indeed every occurrence of q is either an initial root or an occurrence as a child of one nonterminal p. The child is strictly smaller than p, so this is a triangular identity; it has a finite triangular inverse on any bounded range. It applies over Z as well as modulo every prime ell. It uses the actual forest, not a free model of mark labels or the terminal multiplicity vector.

Fix large X, put L=log X, Hlog=log L, B=(2X+2)/5<X, and I={n integer: X<n<=2X, n=5 mod6}. If n or n+2 is prime, then C_B(n)=C_B(n+2). For a nonterminal prime root p in this pair its own coordinate is excluded, since p>B; all its child occurrences are precisely those of its eligible neighbor. If both are prime, both are terminal and have no internal occurrences. If both are composite, every initial prime factor is <=(2X+2)/5, because the complementary nontrivial integer unit is >=5, and every descendant is smaller. Thus C_B includes **all** internal occurrences at both endpoints. Since gcd(n,n+2)=1, (1) proves the exact equivalences on these composite pairs:

    C_B(n)=C_B(n+2) over Z
       iff both n,n+2 have no nonterminal prime factors;
    C_B(n)=C_B(n+2) mod ell
       iff every nonterminal prime exponent of n and n+2
           is a multiple of ell.

The reverse implications use triangular inversion. In particular this is an all-label statement, not a consequence of a fixed selected internal count, e.g. F(23).

Use the common integer matrix M_n having rows (1,C_B(n)) and (1,C_B(n+2)). Define R_infty as its number of rank-one rows in the sample, with rank computed in characteristic zero (geometric rank), and R_ell as the number whose matrix has rank one over F_ell. If N_- is the number of primes n in I and N_+ the number of prime n+2 for n in I, the number of rows with at least one prime is exactly

    N_- + N_+ - T_2(X).

For X>5 every lower twin prime in (X,2X] is 5 modulo 6. Also N_-+N_+=|P_X|+O(1), with only bounded endpoint crossings. All these prime-union rows have rank one at every place. False rank-one rows mean both endpoints composite. They are characterized as above, separately for Q and F_ell.

If E is finite, characteristic-zero false diagonal pairs are finite by the classical S-unit theorem for the equation n+2-n=2; this external statement is not needed for the quantitative unconditional estimate below. For a fixed finite ell the false composite n may then be written as s m^ell with s in the finite set of products of terminal primes with exponents 0,...,ell-1, giving O_E(X^(1/ell)) possible n (constant may depend on ell). We will obtain one bound uniform even over the union of all finite places.

## 2. A genuine simultaneous false-positive envelope

Define f(n)=1 on units modulo 6 if every nonterminal prime exponent of n is either zero or >=2; terminal prime exponents are unrestricted. Otherwise put f(n)=0. It is nonnegative and multiplicative in the usual coprime sense. By (1), every false diagonal at any finite place or in characteristic zero satisfies f(n)f(n+2)=1. This is the same envelope for all finite primes, not separate place-specific sets.

The ordinary two-prime upper sieve implies

    # {p<=T : p terminal} << T/(log(2T))^2,
    sum_(p in E) 1/p < infinity,
    sum_(p<=T, p in E) log p/p << 1+log log(3T).

Thus
    C_f=sum_n f(n)/n
       =prod_(p in E)(1-1/p)^(-1)
         prod_(p>3,p notin E)(1+sum_(j>=2)p^(-j)) < infinity.

For the TRUNCATED first logarithmic moment, expand log n=sum_q v_q(n) log q. Bound the other factors by their complete positive reciprocal products. The terminal contribution for q<=3X is at most C_f times sum_(q in E,q<=3X) log q * sum_(j>=1) j/q^j = O(1+Hlog). For nonterminals use the convergent series sum_q log q sum_(j>=2) j/q^j. Hence

    sum_(a<=3X) f(a) log a/a << 1+Hlog,
    sum_(X^(1/4)<a<=3X) f(a)/a << (1+Hlog)/L.                 (2)

No convergence of the FULL logarithmic moment is claimed. All constants in these estimates can be obtained from the uniform twin upper sieve.

Remove n or n+2 with largest prime factor <=y=X^(1/Hlog). The usual smooth-number upper (or elementary Rankin) gives O(X exp(-c Hlog log Hlog)), smaller than X L^-A for every fixed A. For example use exponent 1-tau, tau=(log Hlog)/(2 log y), on the sum of y-smooth integers <=3X. The prime-linear Euler correction is O(Hlog+sqrt(Hlog) log Hlog), while the exponential power gain is -Hlog log Hlog/2; higher prime powers are bounded. Also remove integers divisible by p^2 for some p>y, at cost O(X sum_(m>y)1/m^2)=O(X/y). These bounds apply to both sides by translation. In particular the latter removal covers repeats of terminal as well as nonterminal large prime labels.

Now write any remaining false composite pair as

    n=a p,     n+2=b r,

using the actual largest primes p,r>y of exponent one. They belong to E by the f condition; a,b>=5 (units modulo 6), f(a)=f(b)=1, and gcd(a,b)=1 since gcd(n,n+2)=1. They may be overcounted by any such expression, for an upper bound.

If a>X^(1/4), the terminal prime p is in its genuine containing dyad ~X/a, with log p>=L/Hlog. The two-form upper sieve for p and p+2s prime, s=±1, gives O(X Hlog^2/(a L^2)) choices. The two possible signs cost a fixed factor. Sum over a using (2); this is O(X Hlog^3/L^3), regardless of the additional conditions on n+2. Treat b>X^(1/4) symmetrically.

Otherwise a,b<=X^(1/4). Fix these actual cofactors and both terminal signs s,t=±1. The relation r=(ap+2)/b gives one p class modulo b. Its interval in the free progression variable has containing length O(X/(ab)), power-long; all four true primes

    p, p+2s, r, r+2t

are of positive polynomial height (at least a constant multiple of X^(3/4)). Their affine forms as functions of p have rational roots

    0, -2s, -2/a, -(2+2tb)/a.

The first three are distinct since a>=5. The last cannot equal 0 (which would require b=1), cannot equal -2/a (which would require b=0), and cannot equal -2s: that would require s a-t b=1, whereas both a and b are odd, so the left side is even. This checks the actual four-form nondegeneracy, including opposite signs. After substituting the genuine p progression the roots remain distinct. Slope and root-determinant exception factors have polynomial height in X and cost at most Hlog^C in the sieve product (split exceptional primes at L^2 and use Mertens below and the divisor count by log-size above). The ordinary fixed-dimension upper sieve, with cutoff a sufficiently small fixed power of the free interval length, gives

    << X Hlog^C/(ab L^4)

possible simultaneous primes. A local obstruction can only make the row absent. Summing the two f-weighted harmonic cofactor sums, bounded by C_f^2, proves the following **uniform union estimate**:

    #{both-composite false rank-one rows at SOME finite place or at infinity}
         << X Hlog^C/L^3.                                    (3)

This is a purely arithmetic upper on the actual nonprime diagonal, using one common f envelope, not independence of the two histories or an asymptotic for simultaneous primes.

If E is finite then the whole envelope f_*(n)=1 already writes n=s a with s supported on the finite E and a squarefull (all its prime exponents >=2). The elementary squarefull count <=Y is O(sqrt Y) (write a=u^2 v^3 with v squarefree, sum v^-3/2). Summing over s using prod_(p in E)(1-p^-1/2)^(-1)<infinity shows that the union of the false rows over ALL places is O_E(sqrt X), uniformly in ell.

## 3. Two actual estimators, with one-sided field error

Write E_v for the false rank-one number at v=infinity or any finite ell. Then

    R_v = N_-+N_+-T_2(X)+E_v,
    T_2(X)=N_-+N_+-R_v+E_v,
    0<= E_v << X Hlog^C/L^3                                  (4)

uniformly across the entire family. In particular N_-+N_+-R_v is a one-sided lower estimator for the number of actual twin pairs. It may be negative or zero and no positive lower for it is proved here. Its error is o(X/L^2) unconditionally and is power-small under finite E. This is an exact finite readout based on the complete internal history; it does not assert a method requiring less arithmetic information than actual history computation.

There is a more direct nonnegative prime-source readout that avoids subtracting the union prime mass. For p in P_X=(X,2X] prime, use the same B and the matrix M_p^0 with rows (1,0) and (1,C_B(p)). If p is terminal the vector is zero. Otherwise D(p) is composite with all factors <=B; the omitted root p>B leaves exactly the full internal count of D(p). Hence zero over Q, or zero modulo ell, implies respectively absence of nonterminal factors of D(p), or nonterminal exponents all divisible by ell. Every false zero on this prime population therefore has f(D(p))=1 and composite. D is an involution on the units modulo 6, so no multiplicity issue arises in counting its values.

Remove the same smooth and high-square exceptions at D(p), and write D(p)=a q, q>y its greatest prime of exponent one, a>=5, q genuinely terminal, f(a)=1. For a>X^(1/4), use the same two-terminal-prime upper with the harmonic tail (2), yielding O(X Hlog^3/L^3). Otherwise the three actual prime forms

    q, q+2s, p=a q+2 e(p)

have distinct rational roots 0,-2s,-2 e(p)/a since a>=5. The interval ~X/a is power-long, all forms have polynomial height, and the fixed dimension-three upper sieve gives O(X Hlog^C/(a L^3)) choices. Sum f(a)/a <=C_f. Thus the union of all false prime-source zeros over finite places or Q is also O(X Hlog^C/L^3) (or O_E(sqrt X) under finite E).

If Z_v is the number of rank-one M_p^0 on P_X over Q or F_ell, we obtain

    Z_v = 2 T_2(X)+O(X Hlog^C/L^3),                           (5)

uniformly over all places, with the only additional sign ambiguity a bounded dyad crossing (both endpoints of a twin are counted). In fact the true terminal roots are counted before any false positives. A lower for Z_v much larger than X Hlog^C/L^3 along arbitrarily large scales would force new twins. For example the natural X/L^2 lower would suffice. No such independent positive lower has been established. This is separate from the fixed-coordinate R55 variance-difference test.

## 4. One common two-site arithmetic tensor, not separate place assignments

For either sample above define T_X as the ordinary block-diagonal direct sum of its actual matrices, with independent blocks embedded in the same two index alphabets at two distinct sites of distance one. Write M for the sample cardinality and R_infty (respectively Z_infty) for the number of rank-one blocks over Q. A block of rank one has Smith nonzero invariant 1. A rank-two block has Smith invariants

    (1, g),    g = gcd of all coordinate differences of its two rows.

For M_p^0 take the gcd of C_B(p). Indeed one entry is 1, the minors with the leading column are exactly the differences, and each other 2-minor is an integer combination of those. Thus unimodular two-site maps put the whole block in this diagonal form, at every finite place. The actual vertex bound gives each coordinate, and its difference, O(L), so the positive g is at most C L.

The precise normalization follows from Eto, [arXiv:2612.39031v1](https://arxiv.org/html/2612.39031), Theorem 3.13 (two-site geometric functional equals distance times log rank), Definition 5.12 (finite-place local tensor functional, scalar shift and soft direct-sum rule) and Lemma 5.14(e) (finite integral monotonicity, hence invariance under integral isomorphisms). The explicit diag(1,p) formula just after Definition 5.12 is d log(1+p^(-lambda/d)); our distance d is one. Therefore for this SAME T_X,

    H(T_X) = log(2M-R_infty),
    exp P_(lambda,ell)(T_X)
          = M + sum_(rank_Q block=2) ell^(-lambda v_ell(g)),
    lim_(lambda->infty) exp P_(lambda,ell)(T_X) = 2M-R_ell.

The identical formulas hold with Z for the prime-source sample. H here is the geometric functional over Q (characteristic-zero rank); we do NOT identify it with an Archimedean local functional at positive lambda, whose direct-sum rule is different (Eto Remark 5.13(b)).

The finite primes at which any rank differs from the characteristic-zero rank are confined to the **same** false row envelope of (3): a block with nonzero difference and ell|g must be falsely diagonal at ell. Consequently

    sum_ell log ell * sum_(rank_Q block=2) v_ell(g)
        = sum_(rank_Q block=2) log g
        << X Hlog^(C+1)/L^3.                                 (6)

This is the corresponding sum of the negative derivatives at lambda=0 of the exponential finite-place prices. The bound counts the union of false rows once and then uses log g <=O(Hlog); it does not multiply a per-place estimate by arbitrarily many primes. It is valid also for the direct prime-source readout. Under finite E the bound improves to O_E(sqrt X Hlog).

Thus the finite/characteristic-zero rank comparisons on this full internal carrier have true simultaneous arithmetic precision below the conjectural twin-pair scale. The tensor height is finite, coefficients of each block are O(L), and both rank and local price formulas are exact. But these comparisons almost agree regardless of whether large new twin pairs exist; a generic positive rank or a product-formula cost cannot supply the missing strict rank-one mass. For (4) the needed input is an independent strict upper on R_v below the prime-count union reference, and for (5) it is an independent positive lower on Z_v at the displayed precision. Neither follows from (6), or from R55's nondegenerate fixed-dimensional covariances. Twin-prime infinitude is not proved.
