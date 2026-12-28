# A second log-rough neighbor on the parity-selecting candidate

## Scope and inputs

This is an extension of the printed estimates of OpenAI, *Prime Predecessors with an Even Number of Prime Factors*, September 17, 2026 (official math-release item 011, Sections 5–8; Theorem 6.1, Theorem 7.1, Lemmas 8.1–8.9). In the downloaded primary text these are pp. 22–45. The graph results and proxy results imported there are used as external inputs, not reproved here. This note is an analytic argument, not a Lean result. It gives a genuine second-neighbor roughness constraint, **not** a two-prime extraction at a positive-power cutoff.

Keep the original weight `a_x(u)=A(u) Psi(u/x)` of (5.3), and `X_A=sum a_x(u)`, `L=log x`, `H=log L`, `W=exp(sqrt L)`. Thus `X_A >> x L^{-C_A}`, `a_x>=0`, every prime factor of a supported u is at least `L^20`, u is odd, and `Omega(2u)` is even. Put `N_1=2u+1`, `N_2=2u+3`. On this support `N_2` is coprime to 6. (`u` is a unit modulo 6.) The target is:

**Proposition.** For every fixed `a>0`, writing `y=L^a`, the very same weight satisfies

```
sum_{u: N_1 prime, P^-(N_2)>y, 2u squarefree} a_x(u)
    >>_a X_A/(L log y).
```

In particular, since `A(u)<=L^{C_0}`, this supplies `>>_a x/L^{C_A+C_0+1}/log y` distinct true prime values `N_1` on each sufficiently large dyad with the original squarefree parity predecessor and a second rough neighbor. Constants and thresholds can depend on fixed a. The growth of y is not asserted uniformly in a.

## 1. Unit-class remainder with multiplicity

For squarefree odd d, let

```
r(d,c)=sum_{u=c (mod d)}a_x(u) - X_A/phi(d),    (c,d)=1.
```

For every fixed `vartheta<1/2` and D, the proof of Theorem 7.1 gives the following slightly strengthened estimate:

```
sum_{d<=x^vartheta, d squarefree odd} tau(d) max_{(c,d)=1}|r(d,c)|
    << x L^{-D} + X_A L^{-17}.                         (1)
```

Indeed the proof of (7.2) takes absolute values of the nonprincipal character sums, independently of the unit c. Decomposition of the character into primitive conductor f and complementary squarefree h (coprime f,h) leaves the weight `tau(f)tau(h)`. Also `sum_{h<=x^vartheta}tau(h)mu^2(h)/phi(h)<<L^2` by the Euler product. On a dyad F for f, the factor `tau(f)<<_epsilon F^epsilon` can be placed in (7.7), which is then bounded by

```
x L^{B_0} F^epsilon (1/F + 1/sqrt(P) + 1/sqrt(R) + F/sqrt(x)).
```

Choose fixed epsilon sufficiently small that `epsilon<1`, `epsilon vartheta<c/2`, and `(1+epsilon)vartheta<1/2`, where P,R>=x^c are the two factor sizes from (7.5). Summing over F>L^K yields an arbitrary logarithmic saving by increasing K. The small primitive conductors f<=2L^K are treated by the original Siegel–Walfisz step with a larger arbitrary log saving, absorbing tau(f), the h sum, and all conductor/factor dyads. The error from deleting Q0 primes dividing h is still power-small. Finally the principal correction is bounded by

```
X_A L^2 max_{u in support} sum_{p|u} 2/(p-1) << X_A L^{-17},
```

since all prime divisors are >=L^20 and their number is <=log(2x)/(20 log L). Nothing depends on the residue c. This proves (1). The correspondence is on unit classes only; a condition forcing a nonunit u is empty on the relevant small-prime support if that prime is smaller than the actual prime factors, but is not assumed empty in general. Below the only nonunit requested by N2 is at 3, where it really is empty; all other requested classes are units.

## 2. Type II with polylogarithmic second-neighbor masks

For any fixed C2>0 and odd d<=L^{C2}, the mask `d|N_2=mn+2` may be inserted in Theorem 6.1. Use exact multiplicative character orthogonality on mn:

```
1_{mn=-2 (mod d)} = 1/phi(d) sum_{chi mod d} overline(chi(-2)) chi(m)chi(n).
```

For nonunits both sides vanish. The sum of absolute coefficients is one. Absorb the two characters in the two separate coefficient sequences. If the unmodified alpha obeys (6.1) with exponent `B+C2` in place of B, every modified alpha obeys (6.1) with exponent B: products of characters have moduli at most `L^{B+C2}`; the prescribed Mellin range remains allowed. The original size, support and coefficient bounds do not worsen. Taking the proxy precision S1 only after requiring the enlarged discrepancy exponent is legitimate by Lemma 8.2.

We fix an explicit upper polynomial `U_2>=I_2=1_{P^-(N_2)>y}` on primes 5<=ell<=y. Partition the primes into blocks `(y^{2^{-j-1}},y^{2^{-j}}]` for j>=0 (stop when all primes >=5 have been included), and in block j use the even Bonferroni sum of degree `2(h2+j)` in its bad divisibility events. Multiply the block upper sums. They are nonnegative pointwise, their product has coefficients of absolute value at most one on squarefree divisors, and its support is `d<=y^{4h2+4}=L^{C2}`. On any independent Bernoulli model with bad densities at most `1/(ell-2)`, the block density sum is bounded by an absolute constant C, and the exact block survival is bounded below by an absolute positive constant (all bad densities <=1/3). The expected upper-minus-exact error is at most `C^{2(h2+j)+1}/(2(h2+j)+1)!`; summing the relative errors over j gives `E U2 <= (1+O(e^{-h2})) E I2` for sufficiently large h2. This is uniform even if some densities are zero. In particular the polynomial itself does not depend on the local density model. No conditions at 2,3 are needed on the true candidate. Then all original test replacements in Lemma 8.5, including the two successive replacements in the balanced pair sum, remain true after insertion of U2. Sum the preceding individual estimate with arbitrary Type-II saving exceeding `C_A+C2+4`. The total replacement error is `o(X_A/(L log y))`. The coefficient bound in the original theorem remains one for each separated term; a larger uniform supremum for the aggregate polynomial is not assumed.

We have the explicit upper majorant above, hence true weighted composite counts with I2 are bounded by the corresponding counts with U2. In the upper bounds below we retain the same U2, including its signs, when evaluating model main terms.

There is an additional exact fact for larger masks. In (6.13)–(6.18), hold a single odd d fixed during Cauchy–Schwarz and keep `d|mn+2` at both endpoints. Then a pair of representations satisfies

```
d|(m'-m)n=2ekn,    N_2=2eh+3=mn+2.
```

We have `(n,d)=1`; also `(e,d)|3` and 3 does not divide e (its primes are ordinary-band primes >L^20). Hence `(e,d)=1` and `d|k`. By (6.17) all nonzero k are at most a fixed power of L. Thus for larger d the off-diagonal is empty for this single mask, before using the graph. However, this does **not** prove the aggregate replacement for a power-level lower/upper polynomial. The Cauchy diagonal prefactor is still `EV≈x L^{-K0}` and the original diagonal bound is `x L^{O(1)}`; summing these bounds over polynomially many d loses a polynomial factor. Even a hypothetical individual diagonal `x/d` would sum the resulting square roots to `sqrt(D)` at level D. Applying Cauchy directly to a sieve polynomial instead contains mixed pairs d,d' and their gcd, not a shared d. The large-d non-diagonal cancellation cannot simply be used in that mixed sum. The printed Theorem 4.1 itself also asks for polylogarithmic shift and character conductors.

## 3. Initial sifted mass and the unbalanced subtraction

Define the common product

```
K_2(y)=prod_{5<=ell<=y, ell prime} (1-1/(ell-2))  ~ c_2/log y,  c_2>0.
```

Take the original initial cutoff `z=x^{b1}`, with fixed small b1, so y<z. At each prime ell<=z the unit class of u is the local probability space in (1). For ell=3 the N1 bad condition is one unit class and the N2 bad condition is impossible. For ell>=5 the N1 and N2 zero classes are distinct units. Their union if ell<=y has density `2/(ell-1)`, and otherwise the density is `1/(ell-1)`. Thus the local product is exactly `V1(z) K_2(y)`, with V1 of (8.3). It satisfies the two uniform density hypotheses of Lemma 8.1 (maximum density 1/2). Each squarefree sieve term expands into at most `tau(d)` unit classes. The original cutoff `z^{4h+2}<x^vartheta` and (1) handle all such errors as `o(X_A/(L log y))`. Consequently the same lower bound as (8.26) holds, multiplied by K2(y):

```
sum_{P^-(N1)>z, P^-(N2)>y} a_x(u)
 >= (S X_A/L) K_2(y) [ e^{-gamma_E}/b1 (1-O(e^{-c/b1})) + o(1) ].     (2)
```

Now let n be a prime in the original fixed bin `(x^gamma,x^gamma']`, n<=x^{1/2-kappa}, and n>W. The upper sum needed after the Type-II proxy replacement is the original conditional small-prime weight with U2 inserted. Use an upper block polynomial U_W for W-roughness of N1, at depth `2 ceil(H^2)`, and multiply by U2, which is nonnegative. The CRT expectation is computed on independent uniform unit classes of u at primes <=W, independently of the single unit class for n. All products of divisors occurring are at most `n W^{O(H^2)} y^{4h2+4}<x^vartheta`. The prime n is uniquely recovered as the only prime divisor >W. For each fixed divisor from U2 the remaining divisor from U_W is determined up to choices of overlapping primes; weighted errors can be bounded by at most `tau(d)` for their union: a common prime in the two predicates has zero contribution, since its two zero conditions are incompatible. Thus an expanded nonzero term specifies at most one choice of which zero predicate occurs at each ell dividing the union, and there are at most tau(d) choices. Equation (1) suffices (also after summation over all n and bins).

For the model expectation, `0<=U_W-I_W<=U_W-L_W`; its expectation is `O(e^{-cH^2}V1(W))` by the imported block lemma (here I_W is the exact indicator). Since the supremum of U2 is at most `L^{C2}`, replacing U_W by I_W in this expectation incurs negligible error. Conditional on I_W the second bad local density at ell<=y, ell>=5 is exactly `1/(ell-2)`, independently between primes. Hence

```
E[I_W U_2] <= V1(W) K_2(y)(1+O(e^{-h2})),
```

by the explicit block-polynomial expectation bound in Section 2. Summing `1/(n-1)` over the bin gives `log(gamma'/gamma)+o(1)`. Therefore the upper analogue of (8.27) with U2 is

```
<= X_A V1(W) K_2(y) [(1+O(e^{-h2})) log(gamma'/gamma)+o(1)].             (3)
```

The substitution of the rough-factor proxy has already been justified with U2. By (8.9) and its finite-bin integral bound (8.24), equations (2),(3) leave at least `S X_A K_2(y)/(2L)` on prime N1 or on the balanced composite sector, provided b1 is fixed sufficiently small and subsequently h2 sufficiently large in terms of b1. The extra upper-polynomial error is `O(e^{-h2}/b1)` in the coefficient, since the bin total is O(1/b1). There is no cancellation of the leading positive term due to a fixed-depth polynomial approximation chosen before b1.

## 4. Balanced pairs with the second mask

Use exactly the assignments, majorant, random masks (8.13)–(8.14) and box sizes of Lemmas 8.3,8.4. For any fixed assignment a with product D1 and a fixed mask, the base congruence is `mn=1 (mod D1)`, and the bad residue counts are (8.16). Denote their local bad densities by g_box. Split these conditions between ell<=y and ell>y. At ell<=y, ell>=5, ell not dividing D1, no prime belongs to a group P for all large x (group primes are >=exp(L^{1/10})); therefore ell is banned and ell<W. The previously forbidden products are 0 and 1, with respectively 2ell-1 and ell-1 residue pairs. The pair count remaining is `(ell-1)(ell-2)`. The new zero condition `mn=-2` has ell-1 residue pairs disjoint from these. Thus conditioned on the original exclusions, the new local density is exactly `1/(ell-2)`. If ell divides D1 there is already `mn=1`, so `mn+2=3` and new bad density is zero. At ell=3 the correction is redundant; U2 ignores it. Likewise parity at 2 is not needed in the upper box majorant.

For the CRT calculation use an upper sieve U_low for original box exclusions at ell<=y, with growing depth `2 ceil(H^2)`, and U_high at ell>y up to x^theta with h=2 as in (8.17). Their product times U2 is a nonnegative majorant for the weighted box sum with U2. Their divisor levels are respectively `exp(O_a(H^3))=x^{o(1)}`, `(x^theta)^10`, and `L^{C2}`. In the model, U_high is independent of the two low polynomials. The error replacing U_low by its exact exclusion indicator in the expectation of `U_low U2` is `O(L^{C2} e^{-cH^2} prod_low(1-g_box))`. The conditional expectation of U2 is bounded by a constant times K2(y), since its bad density is `1/(ell-2)` except for ell|D1 with density zero. Those exceptions alter the product by at most

```
prod_{ell|D1, ell>=5}(1-1/(ell-2))^{-1} = O(1)
```

uniformly, using (8.18) and all ell|D1 >=L^20. The base D1 may be nonsquarefree, with exactly phi(D1) pairs mod D1. A U2 term at ell|D1 is incompatible and contributes zero; at ell not dividing D1 it prescribes a disjoint product class from the old bad events. Thus no extra lattice-modulus factor beyond the product of the three levels is needed; the expanded terms count at most `tau(d)^{O(1)}` local choices for each union modulus, with total level `D'=x^{10theta+o(1)}`. The lattice remainder (8.17), summed with the same assignment weights and fixed divisor moments, remains

```
<< x^{o(1)} H_Q L^{O(1)} [ x^{1/20}(M1+M2)D' + x^{1/10} D'^2 ]
 = o(X_A V(W)^2 K_2(y)),
```

by the strict power margins in (8.20). This holds uniformly in mask and assignment. The high-product expected factor and the remaining original main term are bounded exactly as (8.18)–(8.19), with the additional factor K2(y) and an absolute block-lemma constant. Hence the analogue of (8.15) holds with U2:

```
sum_{box, mn=N1, P^-(m),P^-(n)>W} a_x(u) U_2(N2)
    <= C'_box X_A V(W)^2 K_2(y).                                     (4)
```

The same explicit polynomial U2 works with these zero densities by its Section 2 expectation bound; no additional uniformity assertion about the imported lemma is necessary.

The constant in (4) can be taken independent of kappa,b1,h2,S1 (for sufficiently large even h2): the high upper constant is the original fixed-depth one, the low polynomial relative errors tend to zero, and the U2 expectation is at most `2 K2(y)` times the bounded D1 correction. The thresholds may depend on all fixed parameters. Consequently dyadic summation as in (8.21) and both proxy replacements yield balanced composite mass, with I2, at most

```
C'_bal (kappa+1/L) X_A K_2(y)/L + o(X_A/(L log y)),
```

where C'_bal is fixed before choosing kappa. First choose kappa so that `C'_bal kappa<S/4`, then b1 as required for (2),(3), then h2 as in Section 3, and finally the arbitrary log savings, discrepancy exponent (including C2), and proxy precision S1. This closes the order of choices. The surviving true-prime mass is `>> X_A K2(y)/L`. By Lemma 5.3's actual proof the squareful loss is `O(X_A H L^{-19})`, hence negligible even relative to this smaller scale. This proves the proposition.

## 5. Exact scope of the remaining analytic input

The argument applies to any fixed log-power y because every mask divisor has fixed logarithmic-power size; arbitrary Type-II accuracies absorb the complete polynomial expansion. An appeal to countably many fixed a can give an unspecified very slowly increasing a(x), but no explicit rate and no fixed power of x. At a positive-power cutoff the mask polynomial has polynomially large conductors and cannot be charged to the same log savings. The exact single-mask off-diagonal removal of Section 2 also fails to provide the necessary signed aggregate replacement, as explained there.

A simultaneous factorization `mn=N1`, `rs=N2` would impose `rs-mn=2`. In the original Cauchy square `m'-m=2ek`, the transformed endpoints are `z=m'h`, `z+k=mh'`; a specified second factorization is the additional equation `rs=(m'-m)z/(k m')+3`. It is not a condition on either invariant core `(mpr=z*)` alone. Two independent endpoint second factorizations would add two such relations and have no representation established by (4.5)–(4.7). This identifies the first unlicensed stage rather than asserting the graph method cannot ever be extended. The proposition proves a new actual simultaneous roughness supply for the already parity-selected smooth predecessor cohort, not a prime-pair theorem or a bypass of two-sided parity.
