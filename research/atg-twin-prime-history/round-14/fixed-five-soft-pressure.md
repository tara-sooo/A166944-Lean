# A fixed positive 5-adic price detects the two-point mass

Paper proof. Let `I=(B/2,B]`, `L=log B`, and take the actual physical integers n in I with n=5 mod 6. No primality label is used. For a prime q>3 set e(q)=1 at q=1 mod 6, and e(q)=-1 at q=5 mod 6, so D(q)=q-2e(q). Define the genuine completely multiplicative map on integers coprime to 6 by
```
Gamma(n)=n prod_{q^k || n} D(q)^k.
w_j(n)=5^{-lambda v_5(Gamma^j(n))},       lambda>0 fixed.
```
Here Gamma^j is j-fold iteration, and v_5 is the ordinary integer valuation. All the arguments of Gamma are coprime to 6. The w_j are completely multiplicative, lie in (0,1], decrease with j, and for any prime q>3 satisfy exactly
```
w_{j+1}(q)=w_j(q)w_j(D(q)).
```
Write T_2(B) for the count of genuine twin primes (n,n+2) with n in I. Then, unconditionally, for **every fixed lambda>0**,
```
0 <= sum_{n in I, n=5 (6)} w_3(n)w_3(n+2)-T_2(B)
   <<_lambda B/(log B)^3.                                      (1)
```
The two-point soft test therefore has the same absolute error as the hard unit test. There is no limit lambda to infinity, no changing conductor, and no terminal palette. If the definition is extended to all integers with the fixed prime factors 2,3 excluded, the progression restriction can equivalently be imposed before the tensor construction.

## 1. A uniform auxiliary upper sieve

We use the following elementary uniform upper sieve. On an arbitrary interval of length X, forbid at most three specified residue classes at each prime r>=5 up to z=X^c, with absolute c>0 sufficiently small. If rho(r) is the number of forbidden classes, then
```
# survivors << X prod_{5<=r<=z}(1-rho(r)/r).                     (2)
```
The implied constant is independent of the selected residues, of the selections of primes, and of coefficients in linear forms which give these residues.

For clarity, this can be proved by the ordinary Selberg quadratic majorant without any assumed lower distribution of the selected prime set. Omit primes with rho=0, let h(r)=rho(r)/r, g(r)=h(r)/(1-h(r)), and extend these multiplicatively to squarefree integers supported on the sieve primes. Take a divisor cutoff U=X^eta with a small fixed eta (e.g. 1/20) and let G(U)=sum_{d<=U}g(d). The Selberg weights with lambda_1=1 and support d<=U give quadratic main term 1/G(U). Indeed if Y_l=sum_{l|d} lambda_d h(d), the quadratic form is sum_l Y_l^2/g(l), and sum_l mu(l)Y_l=1; choose Y_l=mu(l)g(l)/G(U). Inverting gives
```
|lambda_d| = prod_{r|d}(1-h(r))^{-1} G_d(U/d)/G(U) <= d,
```
where G_d restricts to integers coprime to d. The CRT remainder from evaluating this quadratic majorant is O(U^6), since rho([d,e])<=[d,e]<=U^2 and |lambda_d lambda_e|<=U^2. The **full** positive squarefree expansion of prod(1+g(r)) has independent inclusion probabilities h(r) and expected log divisor sum_r h(r)log r << 3 log z. By Markov, after choosing c sufficiently small relative to eta, its mass below U is at least half. Thus G(U)>=(1/2)prod(1-h(r))^{-1}. The error O(U^6) is smaller than X/(log X)^3, which is a uniform lower bound, up to an absolute constant, on the main scale in (2). The few small intervals are absorbed in the constant.

A useful weighted form of (2) is obtained by randomizing which roots are forbidden, **independently for each prime and for each weighted linear form**, always keeping the prime-variable root forbidden. For a nonnegative completely multiplicative w<=1, the true weight of an integer is bounded by the product of w(r) over its distinct prime divisors r<=z. Select each corresponding linear-form restriction at r with probability 1-w(r). The expectation of the survivor indicator for that one integer equals this truncated radical product. Two forms use distinct independent selections even when their roots coincide at an exceptional prime. Thus averaging (2) is a rigorous upper bound on the actual weighted sum. The main product factors over r by independence of the selections across primes; it is **not** an independence assumption about the arithmetic values in the forms.

## 2. Finite weighted prime log moments

Set
```
c_lambda=5^{-lambda},  delta=(1-c_lambda)/4 > 0.
```
For primes r>=7 in two of the eight reduced classes mod 30, namely r=1 mod 6 and r=2 mod 5, or r=5 mod 6 and r=3 mod 5, one has 5|D(r), hence w_1(r)<=c_lambda. Their reciprocal sum up to z is (1/4)log log z+O(1) by Mertens in these two fixed progressions.

For true primes q in a dyad [Y,2Y], split the two possible e(q). The quantity w_2(q)=w_1(q)w_1(D(q))<=w_1(D(q)). Apply (2) to q prime and q-2e weighted by w_1. For r>=5 the two roots are distinct; q itself is not removed since q>=Y>Y^c. The expected local factor is 1-(2-w_1(r))/r. It contains the ordinary prime-variable factor 1-1/r and has a further loss of at least delta in the logarithmic exponent from the specified residue classes. Consequently
```
sum_{Y<=q<=2Y, q prime} w_2(q) <<_lambda Y/(log(2Y))^{1+delta}.  (3)
```
The signed progression need not be kept in the upper sieve, since e is fixed in each summand; ignoring that progression is an upper bound. Both signs only cost a constant. In particular for every fixed epsilon with 0<epsilon<min(delta,1),
```
sum_{q>3 prime} w_j(q)(1+log q)^epsilon/q < infinity,  j>=2.    (4)
```
This follows by summing the dyadic bound (3) and using w_j<=w_2. No uniformity as lambda tends to zero is asserted.

## 3. False composite-side mass

If n is not a true twin pair, at least one of n,n+2 is composite. Choose such a side m=aq, q its largest prime factor and a>1. Both are coprime to 6, a>=5, and the other input is aq+s with s=2 or -2. By complete multiplicativity and the exact recursion, their combined weight is at most
```
w_3(a) w_2(D(q)) w_3(aq+s).
```
For fixed a and each choice e, use the three linear forms q, q-2e, aq+s, requiring q prime and weighting the other two by w_2,w_3 respectively. Let Y=B/a; the q interval is contained in [Y/2,2Y] for large B. Outside primes dividing 2a(a+se/2), the three roots are distinct. The exceptional integer is nonzero as a>1. For generic r>=5 the expected local factor from section 1 is precisely
```
1-(3-w_2(r)-w_3(r))/r.
```
Relative to the three-root sieve product, its expectation increases by a factor <=1+C(w_2(r)+w_3(r))/r. By (4) the product of these increases is bounded in terms of lambda alone. At an exceptional prime the expected factor is at most 1; relative to the generic three-root product 1-3/r this costs at most 1+C/r for a fixed absolute C. Define F(v)=prod_{r>=5, r|v}(1+C/r). Hence uniformly in a,e,s,
```
sum_{q prime in the physical interval} w_2(q-2e)w_3(aq+s)
 <<_lambda Y/(log(2Y))^3 F(a)F(a+se/2).                         (5)
```
Here and throughout, weights are evaluated only for the actual coprime-to-6 q on the corresponding sign; the auxiliary sieve simply overcounts possible integer q. Small Y (bounded) is included by enlarging the absolute constant in (5). The randomization has been averaged *before* any summation in a; the uniform bound (2) controls every realization, so no probabilistic remainder is assumed.

The exceptional factors are harmless even for very large a: for v>=1,
```
F(v) <<_C (1+log log(v+3))^C.
```
To see this, split prime divisors at max(5,log(v+3)); the small-prime product uses Mertens, and the large ones contribute bounded reciprocal sum since their product divides v. Thus for the same epsilon as in (4),
```
F(a)F(a+se/2) <<_epsilon (1+log a)^epsilon       (a>=5).         (6)
```

It remains to pay the potentially small largest prime, without using a single worst logarithmic loss. Split by integers j>=1:
```
B^(1/(j+1)) < q <= B^(1/j).
```
All composite sides have q<B (for large B) and q>=5. We know a>=B^(1-1/j)/2, P^+(a)<=B^(1/j), and log(2Y)>=L/(j+1), since q<=2Y. Put theta=j/(10L). Then a^-theta << exp(-(j-1)/10) uniformly (theta is bounded since q>=5). On the permitted a the **tilted weighted harmonic log moment** is bounded uniformly:
```
sum_{P^+(a)<=B^(1/j)} w_3(a) a^{-1+theta}(1+log a)^epsilon
 <<_lambda 1.                                                  (7)
```
Indeed r^theta<=exp(1/10) on these primes. The Euler product has local geometric ratio b_r=w_3(r)r^{-1+theta}<=exp(1/10)/r<1/2; it is bounded by (4). Since 0<epsilon<1,
`(1+log a)^epsilon <= 1+sum_{r^k||a}k(log r)^epsilon`.
Dividing the weighted sum by its Euler product gives independent geometric exponents with E k=b_r/(1-b_r), whose total weighted log moment is bounded by (4). This proves (7), also covering a=1 in the overcount.

Multiply (5) by w_3(a), and sum a on band j using (6),(7). Its contribution is
```
<<_lambda B(j+1)^3/L^3 * exp(-(j-1)/10).
```
The j-sum converges, and both choices of composite side are covered. Prime powers, repeated largest factors, and a repeated occurrence of a given physical pair are harmless in this upper bound. At a true twin pair >5, the two primes map to each other under D, so w_3 is exactly 1 at both. This proves (1).

## 4. Exact admissible single-place ATG price, at fixed lambda

Use the same actual unlabelled integer rows and the same two sites at distance 1, with one basis vector at each site for each physical n:
```
T_B = sum_{n in I, n=5 (6)}
         Gamma^3(n) Gamma^3(n+2) e_n @ 0 tensor e_n @ 1.
```
Both Gamma values are supplied by the genuine multiplicative genealogy, with no accepted-row tags. By exact scalar valuation and the disjoint direct-sum rule on a line of length 1 (Eto, arXiv:2612.39031v1, Def. 5.12; the one-dimensional diagonal case), at the *single fixed place 5*,
```
exp P_{5,lambda}(T_B)
 = sum_n w_3(n)w_3(n+2)
 = T_2(B) + O_lambda(B/L^3).                                    (8)
```
This is the actual admissible price at fixed positive lambda, not merely its lambda to infinity limit. Thus, for example, a lower bound exp P >= c B/L^2 along arbitrarily large dyads, or even exp P >> B/L^{3-eta} with any fixed eta>0, would prove twin-prime infinitude. More precisely it suffices that limsup L^3 exp(P)/B=+infinity at one lambda>0. The implied constants in (1),(8) need not be uniform in lambda. Since the proof is on the genuine coupled physical n,n+2, it neither replaces their common sample by a product of means nor assumes any prime palette.

**Remaining obstacle.** No such fixed-positive-lambda lower price on this tensor has been proved. The soft reduction removes the previous need to take lambda to infinity. The usual scalar height upper bound is still much too large to supply the lower: log Gamma^3(n)=O(log B), and the raw Frobenius cost has the population term as well. The finite-moniod unit projection at the sole place 5 does not transfer real full rank for free. Indeed any multiplicative lift rho:Z/5^k -> Mat_d(Z) with rho(0)=0 mod5 has rho(0)^j=rho(0) in 5^j Mat_d(Z) for all j, hence rho(0)=0. Each nonunit residue a has a^k=0, so rho(a) is nilpotent even over Q. This only rules out using such an exact finite-residue lift as a generic full-rank carrier; it does not rule out a genuinely different comparison using the arithmetic genealogy.
