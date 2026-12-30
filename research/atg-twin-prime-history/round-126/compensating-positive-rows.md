# Why a true two-pin negative contribution cannot simply be subtracted globally

Independent audit: both orientations of [the R124 ledger](../round-124/ledger.md), with exactly the same $W''$ and normalization $H$. Let $\delta=1/3650,\ \zeta=.00035$ and put
$$
 E=\{m\in\mathcal D:\#\{p\mid m:x^\delta<p\le x^\zeta\}\ge2\}.
$$
Write $C_{\rm tiny}$ for the subset with exactly two such primes and every other prime $>x^{.245}$. No degree truncation is imposed on $E$.

1. In the [two-small-tag cutoff](r126-two-small-tag-signed-deletion.md), the constant is one, the nonconstant divisor coefficients are bounded by 35, and every monomial uses modulus at most $x^{36\delta}$. Replacing $W'$ by $W''=W'-X$ is justified by [R124 transfer §4](../round-124/transfer.md): the same short-divisibility estimate holds for $X$, including the *constant* $b=1$. In particular $\sum W''=R+o(H)$. The only enlargement in the positive error is of the pointwise coefficient $C' L\tau(m)$, with $C'=1+3650+4{3650\choose2}=26641351$, to $(C'+C_X)L\tau(m)$ with $C_X=30{3650\choose3}=242935824000$. Both partners are $x^{.01}$-rough. The shape of the band boundary, its sieve upper and the cost of repeated primes are unchanged.
2. Thus the signed sum over $\mathcal D\setminus E$ approximates $R$ with limsup absolute error at most $(6.80\cdot10^{-8})(C'+C_X)H/C'$. The ordinary [R124 product cutoff](../round-124/product-cut.md) approximates $R$ by the sum over all of $\mathcal D$ with limsup error $<2\cdot10^{-17}H$. Subtraction gives
$$
       \limsup\frac{|\sum_E W''|}{H}<.000620144 .
$$
It is the signed sum that is small, not the sum of positive terms.
3. In [the two-pin core estimate, §§1–2](two-pins-on-the-same-signed-sum.md) restrict both bands to $\delta<\log r/L,\log s/L\le\zeta$. The reference less the exceptional interval in one orientation per $H/\varphi(rs)$ exceeds $1.184$ in the **summed** lower. The new harmonic mass for the two actual pins in the two orientations is $\log^2(511/400)$. Thus
$$
      \liminf[-\sum_{C_{\rm tiny}}W'']/H
        \ge1.184\log^2(511/400)>.07101452047 .
$$
4. The exact set identity now gives the unconditional lower
$$
       \liminf\frac{\sum_{E\setminus C_{\rm tiny}} W''}{H}
                  > .07039437 .
$$
A *positive* signed contribution of natural size is therefore necessary on the rest of this class. The two signs are genuinely compensating even with both prime factors selected on the same shifted-integer carrier. This is not a lower bound for a twin-prime count. It supplies no bound on the **full** signed complement in the R124 criterion; in particular we do not assign the positive cost to any one degree.

The [variation refinement](r126-two-tag-signed-variation.md) further bounds the difference after grouping by *the actual pair of small primes*, not merely by the number of these primes. The bounds are for distinct choices of aggregation; they are not additional debits to add to the inequalities above.
