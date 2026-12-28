# Unblocking the physical prime: a common-height statistic with a quantitative false-positive bound

The Round 11–12 population p=23 (mod 30) deliberately made p+2 divisible by 5. Here return to **all** true primes B/2<p≤B with p=5 (mod 6). In particular the original prime can itself start a twin pair. Let L=log B, H=log L, and let T₂(B) count actual twins from those roots. Write n=p+2, M(p) for the true upper-leaf envelope, E=gcd(n,M(p)), and R=n/E. The original history gives E equal to the part of n supported on upper twins, with multiplicities, including at a lower twin (where M(p)=p+2). The [two projective heights](../round-11/one-root-content.md) give log E without selecting upper factors or a second prime. Natural logarithms are used.

## 1. An unblocked tail theorem

For every fixed 0<θ<1, uniformly in 1≤T≤B^θ,
```
0 ≤ #{p : R≤T} − T₂(B) ≪_θ B(1+log(2T))/L³.                  (1)
```
There is no hypothesis on the number or density of true twin primes. R=1 does **not** imply that the original row is a twin: p=89 gives n=7·13=91 and E=91. The theorem bounds actual composite neighbours, not just failures in a model. For any fixed β>0 partial summation at T=B^(1/2), bounding the remaining weights by B^(−β/2), gives an unconditional positive scalar readout
```
T₂(B) ≤ Σ_p [gcd(p+2,M(p))/(p+2)]^β ≤ T₂(B)+O_β(B/L³).       (2)
```
In particular no label for the large prime or for its prime status is inserted in the definition of (2).

**Proof of (1).** Write U for the actual upper twins. The elementary two-linear-form upper bound gives #U∩[x,2x]≪x/log²x, hence Σ_{q∈U,q>z}1/q≪1/log z. The Euler product over U converges at 1. In fact for 0<γ<1,
```
Σ_{a∈U*} (1+log a)^γ/a < infinity,
```
by subadditivity of the γ-power and Σ_{q∈U}(log q)^γ/q<∞. All implied constants in this argument can be taken from the elementary upper sieve; no hidden lower bound on U is used.

If n is not prime and R≤T, write n=R a q where q is the largest prime factor of E and a∈U*. Here E≥B^(1−θ)/2 and Ra>1. Take K>6/(1−θ) fixed and 0<c<1/K. If q≤B^c, put s=1−K H/L. The Euler product over q'∈U, q'≤B^c at s is bounded: below exp(L/H), (q')^(1−s)≤exp K; above that cutoff the reciprocal sum at s is O(L^(cK)H/L). Thus the number of possibilities for E at a given R is O_K((2B/R)^s) by Rankin's bound. Summing in R costs at most O(B(1+log(2T))/L^5).

Otherwise q≥B^c. For a fixed Ra>1, the three distinct linear forms q,q−2,Ra q−2 must all be primes. Their generic local exclusions are three distinct residues at primes outside 2Ra(Ra−1). The elementary fixed-dimensional upper sieve, as in [Round 09, §3](../round-09/repetitions.md), gives at most
```
C_c B/(Ra L³) F(a) F(R) F(aR−1),   F(b)=∏_{ell|b}(1+C/ell)
```
for an absolute sufficiently large C. Indeed the free interval has length comparable to B/(Ra)≥B^c/2, so one can use a fixed small power of that length for the sieve; omit 2 and 3. The sole duplicate-form case Ra=1 is exactly the prime-pair diagonal already removed.

Here is the averaging that avoids a spurious power of H:
```
Σ_{R≤T, aR>1} F(R)F(aR−1)/R ≪ (1+loglog(3a))^C' + log(2T).    (3)
```
Put h_a=1+loglog(3a). For R≤exp(C_1 h_a³) use the pointwise bound F(b)≪(1+loglog(3b))^C' and the harmonic sum. Above this, average on each dyad X<R≤2X. The mean of F(R)^2 is O(1) by expanding its squarefree divisors with coefficients at most C_2^omega(d)/d. For F(aR−1)^2, primes above z=(log(10aX))² contribute a bounded factor by the logarithmic size of aR−1. The positive product up to z can be expanded to at most J=ceil(C_3(1+loglog(10aX))) distinct primes with an absolute O(1) pointwise tail: the sum of its prime coefficients is O(loglog z), and the factorial tail bounds all omitted terms. Every retained d is at most exp(O((1+loglog(10aX))²))≤X, adjusting the fixed dyad threshold. If (d,a)=1 there are ≤2X/d values in the required residue, otherwise none. Hence the dyadic mean is O(Σ C_2^omega(d)/d²)=O(1); use Cauchy and sum the dyads harmonically. This proves (3). The earlier fractional log moment absorbs F(a) times every fixed power of h_a in Σ_{a∈U*}1/a. This yields (1).

## 2. Uniform moments at the natural scale

Put x_p=log E/log(p+2), a number in [0,1] calculated on the same physical row. Uniformly over all real m≥2,
```
0 ≤ Σ_p x_p^m − T₂(B) ≪ (B/L²)·(1/m+1/L).                    (4)
```
Thus for *any* m(B) tending to infinity, however slowly, the error is o(B/L²). This is an absolute error on the classical scale, not a relative asymptotic if twins themselves are exceptionally sparse.

For x_p≥1/2 apply (1) at T=(B+2)^(1−t) for 1/2≤t≤1 (e.g. θ=2/3). Layer-cake integration for the false cases uses ∫ m t^(m−1)(1−t) dt ≤1/(m+1); its lower-end boundary term is O(2^(−m) B/L²). For x_p≤1/2, all q^i,r^j in the double expansion of (log E)^2 have lcm≤E≤sqrt(B+2). Brun–Titchmarsh bounds the number of actual p in the residue −2 by O(B/(L φ(lcm))). Distinct upper primes give at most O(H²) in the coefficient sum since Σ_{q≤B,q∈U}log q/q≪H. For the same prime the sum of (2k−1)/φ(q^k) is O(1/q), and Σ_{q≤B,q∈U}log²q/q≪L. Division by (log n)^2 and the additional factor 2^(−m+2) prove (4). One may also use the centred Mellin weight n^(−β)(E^β−1): for β=c H/L, c>0 fixed, its sum differs from T₂(B) by O_c(B/(HL²)). On E≤sqrt(B+2), bound E^β−1≤β log(E) E^β and use the first-moment version of the same upper bound; on E>sqrt(B+2) use (1) and partial summation up to 2sqrt B. At a twin the omitted n^(−β) costs O(B L^(−2−c)) by the ordinary twin upper sieve.

## 3. In a positive rough-neighbour population

Fix 0<η<1/4 and require P^−(n)>n^η. This population has size ≫_η B/L²: the one-dimensional lower sieve on prime inputs at level B^(1/2−ε) has s>2, with the dyadic main term; n not divisible by 3 automatically selects p=5 mod 6. See the [linear-sieve calculation in Weighted sieves with switching](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/weighted-sieves-with-switching/986429394BA969687D48224E177E2F1C). This lower bound is for the **whole** rough population.

Among its non-twins, for each fixed j≥1 the number for which E contains at least j upper factors (counting multiplicity) is
```
O_{η,j}(B/L^(j+2)).                                             (5)
```
Choose one upper factor q, write n=aq, a>1. The three-form upper sieve in §1 applies with c<η. All prime factors of a exceed (B/2)^η, so F(a)=O_η(1). If j≥2 choose j−1 further upper factors in a; if j=1 choose one ordinary prime factor r of a. Overcounting, including repeated primes, is harmless. Leave the last chosen prime r for the factor F(t r−1), where a=tr. Expand this positive weight, uniformly in t≤2B, at primes ≤L² and to O(H) factors with absolute O(1) tail as in (3). All moduli d are ≤exp(O(H²)). For r in a dyad [Z,2Z] at height ≥(B/2)^η, the constraint tr≡1 mod d has at most one class. The elementary upper sieve for r,r−2 in this class bounds its count by O_η(Z F(d)/(d log² Z)); if r is ordinary the same argument gives one log. Nonunit forced residues for a prime form give no large prime outputs. Summing the expansion by Σ C^omega(d)F(d)/d²<∞ and then summing the dyads harmonically costs O_η(1/L) for an upper r, O_η(1) for an ordinary r. Other chosen upper factors cost O_η(1/L) each. The unrestricted remaining rough cofactor has reciprocal sum O_η(1) by the Euler product over [(B/2)^η,2B]. This proves (5).

In particular R=1 at a false root requires at least two such factors. If R>1, x_p<1−η. Therefore on this same rough population the nonnegative error in Σ x_p^m is at most
```
O_η( (1−η)^m B/L³ + B/L⁴ ),  m≥1.                             (6)
```
If one works on the actual rough Chen subpopulation (n prime or exactly two rough prime factors), the same upper estimates apply by restriction. We have not proved that a positive proportion of the rough or Chen roots has E>1. In particular (1)–(6) cannot be applied to promote the known size of those populations to a positive count of twins.
