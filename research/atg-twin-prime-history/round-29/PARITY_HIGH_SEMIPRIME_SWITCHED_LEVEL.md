# R29: the actual high-semiprime mass and the switched level needed for a factor-two bound

This calculation remains on the original parity-selecting candidate `a_x(u)=A(u)Psi(u/x)`, `X_A=sum a_x(u)`, `N1=2u+1`, `N2=2u+3`, `L=log x`, in OpenAI, *Prime Predecessors with an Even Number of Prime Factors* (September 17, 2026), §§5–8. It complements the direct balanced upper bound and direct small-least-factor subtraction already audited in R28–R29. The new unconditional assertion is a near-exact **unmasked actual semiprime mass** in the high-factor interval. The switched distribution assumption required for a fixed-power second mask is stated separately and is not proved. No twin-prime lower bound is claimed.

## 1. Unmasked actual high-semiprime mass

For a fixed compact interval `1/3<=alpha<beta<=1/2-kappa` with fixed positive kappa, let B_[alpha,beta] be the actual weighted count of N1 products of two primes with smaller prime n in `(x^alpha,x^beta]`, the other factor m=N1/n prime. These are unique ordered decompositions (n<m for all large x). Then

```
B_[alpha,beta] = (S X_A/L) [ int_alpha^beta dt/(t(1-t)) + o(1) ].        (1)
```

Here `S=2 prod_{ell>=3}(1-1/(ell-1)^2)` from original (8.3). This follows from the original unmasked Type II, but we use its proxy with the **near-exact** ordinary prime density, not merely the upper bound (8.7) on that proxy in the original paper.

To justify this precision, keep the original W=exp(sqrt L) and full log cells of width `Delta=L^{-S1}`, S1 fixed after the discrepancy exponent. In a full cell `C_Y=(Y,e^Delta Y]` in a compact positive-power range, the prime numerator in (8.5) is

```
(1+o(1)) Y Delta/(log Y)
```

uniformly by the prime number theorem with a sufficiently large arbitrary log saving. The ordinary W-rough denominator is

```
(1+o(1)) Y Delta V(W),   V(W)=prod_{ell<=W}(1-1/ell).
```

For example apply the two-sided block lemma (original 8.1) on ordinary integers of the full cell with depth `2 ceil((log L)^2)` and density 1/ell. The divisor level is `W^{O((log L)^2)}=x^{o(1)}` and the total elementary lattice remainder is `x^{o(1)}`, uniformly negligible relative to the polynomial-length cell `Y Delta` times V(W). The main-term relative error is exponentially small in `(log L)^2`. This proves

```
c_pr(C_Y) = (1+o(1))/(w L V(W)),    w=log Y/L,                         (2)
```

uniformly in the cell, and it remains the same density if a factor range cuts the cell. This uses no prime-pair input.

Now replace only `1_{m prime}` in (1)'s defining count by the original `B_pr(m)`, using Theorem 6.1 and Lemma 8.5 with `n prime` as the bounded companion. This is unmasked, and its total error is `o(X_A/L)`. Since n>x^alpha>W, after replacement `P^-(m)>W` is equivalent to `P^-(N1)>W`. On every contributing true row `log m/L=1-log n/L+O(1/L)`. Thus (2) inserts the coefficient `1/((1-log n/L)L V(W))` up to relative o(1). On any fixed small exponent bin the remaining actual weighted n-pin sum is exactly the one in original Lemma 8.7:

```
X_A V1(W) [ log(beta'/alpha') + o(1) ].
```

The finite mesh and continuity of 1/(1-t), followed by letting the mesh refine, give (1), since `V1(W)~S V(W)`. This proves an actual unmasked main term even though no fixed-power second-neighbor mask has been transferred.

For the full high region up to the limit 1/2, the limiting integral is

```
int_{1/3}^{1/2} dt/(t(1-t))=log 2.
```

The omitted thin balanced strip is handled by the original/R28 direct upper box bound, not by extending the mesh through a degenerate endpoint. In the intended masked extraction below it is at most an arbitrarily small constant times `X_A K2(y)/L` after choosing kappa sufficiently small.

## 2. A genuinely weaker conditional switched target

Fix a small exponent b>0 and put `y=x^b`, `K2(y)=prod_{5<=ell<=y}(1-1/(ell-2))`. For each one of the actual semiprime cohorts in Section 1, let

```
B_d=sum_{N1=pq in that actual cohort, d|N2} a_x(u),    B=B_1.
```

The relevant switched local model is `g(d)=prod_{ell|d}1/(ell-2)` on squarefree d coprime to 6. At small ell>=5 the unit classes of u already exclude the zero class of N1 (its two factors are very large), leaving ell−2 classes, and N2 excludes one different class. The proposed distribution on the full small-power divisor range is the explicit additional analytic assumption

```
sum_{d<=x^{theta_s}, squarefree, (d,6)=1} |B_d-B g(d)|
       = o(B/L^A), for some sufficiently large fixed A,               (3)
```

for some fixed `theta_s>0` smaller than 1/3, uniformly over the fixed finitely many bins to which it is applied. At primes larger than the original guaranteed support cutoff for u this is a proposed density, not a formal consequence of mere N1 being a semiprime. The polynomial-level statement (3) on these **actual** weighted semiprime rows is currently missing. In particular the original Theorem 7.1 counts u before either factor of N1 is required prime, so it does not prove (3). One-sided divisor upper bounds without signed-sieve control are not (3).

The standard dimension-one linear upper sieve is enough if (3) is available; no near-exact masked Type II equality is needed for this high sector. The local products for g have the dimension-one hypothesis, by ordinary Mertens and the convergent O(ell^-2) perturbation of the prime reciprocal densities. Use level `x^{2b}<=x^{theta_s}` (so choose `2b<=theta_s`) and sieve N2 to y. The standard upper function at s=2 is `F(2)=exp(gamma_E)`. With (3), we get

```
sum_{u in the actual semiprime cohort, P^-(N2)>y} a_x(u)
 <= (exp(gamma_E)+o(1)) B K2(y).                                     (4)
```

Using `s=theta_s/b >= exp(gamma_E)` with a suitable sublevel gives the weaker desired constant 2 as well. This is a conditional upper bound, not a claimed proved new distribution. Formula (1) then makes the high unbalanced sector at most `(2 log 2+o(1)) S X_A K2(y)/L` (and using (4) improves 2 to exp(gamma_E)). The original exact Buchstab coefficient subtracts log 2 for this region; the extra cost of the factor-two relaxation is only log 2, leaving `1-log 2>0` of the original prime extraction coefficient 1, before the still-needed error from the low/middle region and the direct balanced strip. Thus the weaker target is mathematically sufficient for **this sector**, and it only requires an arbitrarily small positive switched level, since b can then be chosen smaller. It does not require controlling the whole fixed-power mask to a two-sided near-exact relative main term on every factor configuration.

This conforms to the actual switching formalism of the primary paper *Weighted sieves with switching*, Math. Proc. Cambridge Philos. Soc. 179 (2025), 351–372, DOI [10.1017/S0305004125000258](https://doi.org/10.1017/S0305004125000258). Its §§2.3,3, Assumption 3.1 (A4),(A5), and §5 explicitly require distribution for the switched sequence **and** comparability of its main term with the original population. The theorem for `(p,P3)` at its quoted levels cannot be reused as those hypotheses on our semiprime-conditioned population. Here (1) supplies the actual total B; (3) is exactly the absent switched arithmetic input.

## 3. Why pinning n and then upper-sieving m cannot give factor two at the original level

Contrast (3) with the most direct proposed substitute: pin the true small factor n=x^{t+o(1)} (t in `[1/3,1/2-kappa]`) and use original unit-class distribution up to `x^vartheta`, `vartheta<1/2`, to upper-sieve m=N1/n for primality. Even **optimistically granting** that the second roughness mask is already imposed with its correct K2(y) factor and consumes no part of the level, every congruence modulus is at least n times the sieve divisor of m. Hence its available divisor level is at most

```
D_m=x^{vartheta-t+o(1)}.
```

If a disjoint second-mask polynomial consumes a log-level budget eta, replace vartheta−t by vartheta−t−eta; ignoring eta is the favorable case. Since `m=x^{1-t+o(1)}`, a sieve for its primality may use cutoff `z=sqrt(m)` (any smaller cutoff is also an upper bound). In the standard dimension-one linear sieve its s-value is `2(vartheta-t)/(1-t)` and its upper function satisfies `s F(s)=2 exp(gamma_E)` for 0<s<=3, and `(s F(s))'=f(s-1)>=0` above 3. This is exactly equations (2.4) and Lemma 2.5 of the above primary paper (which also explains using a smaller cutoff for s<=1). Therefore the most favorable standard envelope for this available level is proportional to `2/log D_m`; choosing a different smaller sieve cutoff cannot improve this leading factor within that envelope.

Compared to the model prime density in m, the upper-sieve multiplier is at least

```
  2(1-t)/(vartheta-t) >= 2(1-t)/(1/2-t) >= 8,          (1/3<=t<1/2).
```

The inequality increases strictly for t>1/3. Equivalently, the pointwise multiplier-2 requirement for this pinned method would need a level `log D_m/L >= 1-t`, or total `vartheta>=1` even before paying a secondary sieve. This is a comparison of the **available classical upper-sieve guarantee**, not a theorem that the actual rows have eightfold excess or that all analytic methods need level one.

In the same units as (1), the most favorable leading integral supplied by the pin-and-sieve envelope is

```
2 int_{1/3}^{1/2-kappa} dt/[t(vartheta-t)],                            (5)
```

provided vartheta exceeds the upper endpoint; otherwise the level has already run out on part of the interval. At vartheta<1/2, even restricting to t<=0.48, (5) is at least `8 log(24/13)>4.9`, far above `2 log 2<1.387`. Thus this cannot pay the high-sector subtraction under the original sub-square-root level. For the full high region, if one instead grants `1/2<vartheta<=1`, the leading value is `(2/vartheta) log((3vartheta-1)/(2vartheta-1))`, which reaches `2 log 2` only at vartheta=1. With a nonzero second-mask budget the pin method is still more expensive. This is why switching **the already semiprime-conditioned N1 population** and then sieving the second neighbor to its small b cutoff is the appropriate weaker objective, whereas applying Type I directly after fixing its least prime does not meet the factor-two target.

## 4. The original positive assignment majorant really does overcount ordinary mass

One might instead count both true m,n primes through ordinary PNT/BV after applying the assignment majorant 8.3 (and sieve the second neighbor in the resulting prime boxes). That would no longer be the pinned m prime upper envelope. But the original assignment drops all macro ordinary-slot conditions, and its large constant is not just an artefact of a bad estimate. The following simple actual integer comparison makes the limitation precise; it is **not** an assertion about the overcount ratio restricted to high semiprime rows.

Let M(u) be the nonnegative assignment/random-mask majorant in original (8.14), before Psi. Write `H_Q=H_Q^{mic} H_Q^{mac}` with macro bands j<j'. For fixed assignment a and mask, write

```
u=D1 R p,
```

where R is supported on group primes which are allowed by the mask or divide D1, `R<=x^{1/20}`, and p is one large true prime in the proper interval so that `Psi(u/x)>=c_Psi`. Since `D1<=x^{1/20}`, these primes p are >=x^{9/10} times a fixed constant, outside all sieving and group ranges. The prescribed u automatically survives the assignment mask. For each R the PNT gives `>> x/(D1 R L)` such p uniformly, and for a fixed assignment each representation is unique (p is the unique large prime of v=u/D1). The truncated harmonic R sum is its Euler product over allowed group primes, up to negligible error uniformly in the mask: the original Rankin tail argument (Lemma 5.1, or its undamped group Euler product) gives `O(L^C exp(-c L^{3/5}))` for the omitted `R>x^{1/20}`. Averaging the allowed Euler product over masks gives at least `prod_{p in P}(1+q0/(p-1))`, which is `H_P(1+o(1))`, since the extra derivative factor in (5.7) differs from one by `O(exp(-L^{1/10}))` per group. This lower bound also holds at group primes dividing D1, where no random ban is imposed. Finally `sum_a lambda_a/D1=H_Q^{mic}` as in the proof of (8.13). Thus

```
sum_u M(u)Psi(u/x) >> x H_Q^{mic} H_P/L.
```

The original true candidate satisfies `X_A << x H_Q H_P/L` by Lemma 5.2, with constants independent of the micro/macro split j'. Therefore the ratio is at least a constant times `1/H_Q^{mac}`. For fixed j', as x tends to infinity,

```
H_Q^{mac} -> [ (log(6/5))^{r0}/r0! ]^{j'},
```

and the bracket is strictly smaller than 1. In particular making the micro cutoff increasingly small (choosing j' larger) can make the ordinary overcount arbitrarily large. The overcount already occurs on integer rows with one large prime in the residual ordinary part, which lie outside the prescribed many macro slots. Simply proving an accurate prime-pair sieve for this much larger majorant would not, without new estimates on these omitted macro profiles, establish the factor-two constant for the original A. This ordinary ratio is not transferred as a prime-pair ratio; it diagnoses why an accurate sieve of the enlarged population is not automatically an accurate sieve of our target.

**Remaining scope.** The unconditional new assertion is (1), and the further comparison captures exactly the weaker high-sector task (3)/(4). The true power-level second-neighbor distribution conditioned on these actual semiprimes, or another upper mechanism giving (4), is still unproved. The low/middle unbalanced sector remains separate. No conclusion on twin-prime infinitude has been obtained.

## 5. Actual switched distribution at all fixed logarithmic levels

The switched population B_d of Section 2 does have a genuine, sharper-than-required relative distribution at every *logarithmic-power* level. Precisely, for every fixed C>0 and the same fixed high-factor interval `[alpha,beta]`,

```
sum_{d<=L^C, d squarefree, (d,6)=1} |B_d-B g(d)| <<_{C,alpha,beta} B L^{-15}.       (6)
```

The fixed power 15 here is deliberately conservative: it is limited by the original candidate's principal unit-class correction (minimal candidate prime L^20), and is not being asserted for arbitrary savings. It is more than enough for a fixed-log-power sieve. This result concerns exactly the actual semiprime subset, not an unsigned proxy population. We prove it using only the already-audited R27 logarithmic mask replacement and weighted unit-class remainder.

First apply the m-prime proxy replacement to each `d|N2`-masked sum, by the R27 character insertion on `mn=-2 mod d`. For d coprime to 6 the normalized expansion has total absolute coefficient mass one; the modified discrepancy exponent pays the extra character modulus L^C. Ask for the original Type II arbitrary log saving large enough that its errors summed over d<=L^C are `O(x L^{-A0})` for any prescribed fixed A0. The actual n remains prime, and n>W. The resulting proxy density in (2) can be used with arbitrarily large logarithmic *relative* accuracy: use the ordinary cell block-sieve denominator with depth `2 ceil((log L)^2)` as there, the prime numerator PNT with its arbitrary log saving, and choose S1 after the enlarged discrepancy exponent and the required accuracy. Replacing log Y by log m costs O(Delta/L) in relative value, which is also paid by S1. All such approximation errors may be summed crudely over the L^C divisors and the fixed divisor moments for the true rows; choosing the accuracy sufficiently large makes their aggregate `O(x L^{-A0})`.

To avoid losing a fixed log power through the variation in the remaining factor size, use its exact elementary expansion. With `t_n=log n/L` and `v_u=log((2u+1)/x)`, bounded uniformly in u~x, we have

```
(log m)/L = 1-t_n+v_u/L,
1/((log m)/L) = sum_{j=0}^J (-1)^j v_u^j/[L^j (1-t_n)^{j+1}] + O_J(L^{-J-1}),      (7)
```

uniformly since beta<=1/2-kappa. Choose fixed J large enough to pay the crude aggregate bounds just mentioned. For each j set `Psi_j(u/x)=Psi(u/x) v_u^j` and `X_{A,j}=sum_u A(u)Psi_j(u/x)`. These are nonnegative, smooth weights on the same support, whose fixed-order derivatives are bounded uniformly in x (since v=log(2u/x+1/x) on the compact positive support); `X_{A,j}<<_j X_A`. The proof of the R27 weighted unit-class estimate (3) of the small-least-prime note is uniform for each such weight: the Fourier integral norms, total variations and prime-polynomial bounds used in the original proof remain bounded for fixed j. Its remainder is therefore `O_j(xL^{-D}+X_A L^{-17})` for every fixed D, with the same principal correction ceiling.

For each n prime in the interval and d<=L^C, impose both `n|N1` and `d|N2`. In the remaining ordinary W-rough sieve on N1 every prime ell|d is automatically excluded from N1 (its value N1=-2 mod ell is nonzero), so simply omit those primes from the bad-prime polynomial. The two pinned classes are units, `n>W>d`, and the exact independent unit-class model for the sieve mass is

```
X_{A,j}/((n-1)phi(d)) * prod_{3<=ell<=W, ell not dividing d}(1-1/(ell-1))
 = X_{A,j} V1(W)/(n-1) * g(d).                                      (8)
```

Use the two-sided W-sieve as in the original Lemma 8.7 with depth `2 ceil((log L)^2)`, whose relative main-term error is `O(exp(-c (log L)^2))`. All complete modulus products are `Q=n d d_W<=x^{1/2-kappa+o(1)}<x^vartheta` for the same fixed vartheta=1/2-kappa/2. Here d_W is squarefree and coprime to d by construction. In summing over all n,d,d_W, n is the unique prime divisor of Q greater than W; once n is fixed, the ambiguity between the bounded d and d_W is at most tau(Q), and in each choice the unit class is uniquely prescribed. Thus the R27 tau-weighted remainder bounds the **whole sum** of the absolute upper/lower-sieve errors in (8) for each j by `O_j(x L^{-D}+X_A L^{-17})`. The additionally bounded bin coefficient `(1-t_n)^{-j-1}` costs only a constant. The relative block-product error is negligible after summation, since `sum_{d<=L^C}g(d)<<_C log(L^C)=O_C(log L)` by the Euler product, and the sum of 1/(n-1) over our fixed prime exponent interval is bounded.

After (7) and the proxy factor `1/(L V(W)) asymp L^{-1/2}`, the resulting model for each d is

```
B_d = g(d) M_J + E_d,
M_J = (V1(W)/(L V(W))) * sum_{j=0}^J (-1)^j L^{-j} X_{A,j}
                       * sum_{n prime in interval} (1-t_n)^{-j-1}/(n-1),
sum_{d<=L^C}|E_d| << X_A L^{-17-1/2} + O(x L^{-A0}).                (9)
```

All already fixed exponents and J are allowed in the implied constants; A0 can be taken initially sufficiently large in terms of C_A. The stated fixed principal ceiling suffices. Since d=1 is present and B_1=B is the actual population, the common model M_J may now be replaced by B. The extra total error is bounded by `|E_1| sum_d g(d)`, which is at most the right side of (9) times O(log L). From (1), `B asy X_A/L` on each fixed nonempty interval. This proves the claimed conservative relative remainder (6) (indeed the displayed principal correction would allow an exponent slightly larger than 16 before choosing a round bound).

As an unconditional consequence for this **same actual semiprime population**, for every fixed `a>0`,

```
sum_{u in cohort, P^-(N2)>L^a} a_x(u) ~ B K2(L^a).                   (10)
```

Use the joint-density g in (6) and an ordinary two-sided block sieve at y=L^a. For any fixed sufficiently large even depth h, its support is L^{a(4h+2)}, which is one of the levels covered by (6). Its relative main-term error is O(e^-h), while the summed (6) remainder is negligible compared with `B K2(y) asy B/(log L)`. Take first x to infinity and then h to infinity. This proves (10), retaining only the original semiprime rows and actual integers. In contrast, no fixed positive-level analogue of (6) has been proved; such an analogue (even at an arbitrarily small level) is the input in (3) needed for the high-sector power-roughness estimate. In particular (10) is not an extrapolation to y=x^b and does not settle that step.
