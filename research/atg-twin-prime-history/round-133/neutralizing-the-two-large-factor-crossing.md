# A signed change of summand that makes the full even/odd crossing family vanish

This is a representation of the **same** R120/R124 true half-slab comparison $R-Q_{AA}$. It is not a population model for the prime partner, nor is it another negative credit. We retain the [R132](../round-132/higher-rough-threshold-and-shorter-global-tail.md) squarefree parent population $\mathcal D_h$, $h=.001, v=.01, L=\log x, \sigma=\log(m)/L$, the two orientations and the original $P(y),A(y)$ throughout. Write $J(m)=\{q\mid m:x^h<q\le x^v,\ q\text{ prime}\}$; divisors, marks and their memberships below are actual integer ones. Units $H=\Pi_2x/L$.

The [companion calculation](even-small-block-envelope-limit.md) shows that two parts alone of a concrete family in the remaining outside sum force the old **ordinary, positive-only upper-envelope calculation** to pay more than $5.52H$, above the sufficient $4.33H$. This is not an actual positive lower. We now remove that entire family pointwise for **both** actual partners, for all its multiplicities, while keeping the same full signed quantity within $.002352H$ at degree 37. We do not claim to have paid the rest of the outside sum; some other entries can worsen.

## 1. The replacement, independent of whether a row belongs to the crossing family

Start with the exact R124 $W''=B(A-P)-Z-Y-X$.

1. Drop from $Y,X$ those *marked terms* with at least two of the marked primes in $J(m)$. All other marked terms retain their precise cutoffs, weights and table omissions. Pair marks with both small cannot be in the upper range. An upper triple with two small has middle $\le .01<.095$ and was inactive. Thus every term actually removed has the lower cutoff .48; its mark height is at most .46. Call this intermediate score $W^f$.
2. In $Z_A$ alone, if the marked prime $q\in J(m)$, replace the sum over $d\mid m/q,\ qd\le x^{.48}$ of $\mu(d)$ by the same sum restricted to $P^-(d)>x^v$, with 1 admitted. Do not change $Z_P$, or the other $Z_A$ marks. This modification, suggested by the independent auditor, refers to the short complementary divisor, not a claim of equidistribution of the entire physical cofactor.
3. For $.48\le\theta\le.485$ let
$$
 H_\theta(m)=\sum_{u\mid m,\,u\le x^\theta,\,\#(J(m)\cap\operatorname{supp}(u))\ge2}\mu(u).
$$
Add the following term to the score after steps 1 and 2:
$$
 L(A(y)-P(y))\left[(\sigma-.48)H_{.48}(m)-\int_{.48}^{.485} H_\theta(m)\,d\theta\right].
$$
This is a deterministic finite short-divisor score (the integral of the step function can equally be written as a sum of clipped log intervals). Denote the final score by $W^\natural$. We do not change $B$, the opposite partner weights, the two endpoints, or $Q_{AA}$.

On every protected [R124 one-pin row](../round-124/pinned-signs.md) in $\mathcal D_h$ there is at most one prime of $J(m)$, because the other factors exceed $x^{.17}$. Every change vanishes there, including step 2: a squarefree parent has no second small prime for that $d$. The actual pinned lower at least $3.784859056717H$ in R132 is retained once.

## 2. Actual signed cost of these changes, before truncating degree

We give absolute bounds on the resulting **signed sums**, not bounds for all pointwise differences. We use the R132 [direct sifted short-divisor estimate, §§2–5](../round-132/two-tag-union-signed-deletion.md). To recall its content, a marked monomial $b\mid m$ on $\mathcal D_h$ is compared, against the original genuine $P$ or $A$ sequence, to its $V(x^h)/\varphi(b)$ main term. Dimension-one upper and lower sieves at level $x^{.4999-\theta}$, for a pre-sieve short modulus $b\le x^\theta$, have relative fork at most
$$
 g(s)=4\rho(s-1)/s,\qquad s=(.4999-\theta)/h,
$$
where $\rho$ is Dickman's function. Individual error bounds need not be relative: the true BV errors sum with any fixed divisor multiplicity at this level, including the usual deletion of nonunit source factors. Aggregate relative $o(1)$'s are harmless since the rough reciprocal mass is bounded. The common normalization $4/h$ covers both orientations and both nonnegative partner responses. Split positive and negative monomial coefficients before using upper/lower estimates. R132's squareful error is $o(H)$. All estimates below are limiting ones as $x\longrightarrow\infty$.

For the removed pair/triple marks take the crude mark coefficient mass $c=4\cdot7^2/2+30\cdot7^3/6=1813$. The unsigned short-divisor mass from $d$ is at most 480; the signed principal sum has absolute value bounded by $\rho(.02/h)$ since all underlying cutoffs exceed the marked height by at least .02. This gives step 1 cost at most
$$
 (4/h)c\,[480g(19.9)+\rho(20)]<1.10\cdot10^{-7}.
$$
The test on which primes constitute each mark does not look at the complementary $d$.

For step 2 the mass of possible small marks is bounded by $\lambda=2.303>\log(10)$. In the complementary divisor the removed principal is the difference of the two rough Möbius sums with cutoffs $h$ and $v=.01$, at endpoint $w=.48-\log_x q\ge .47$. Both are small: their limits are $\rho(w/h),\rho(w/v)$, up to the negligible fixed-label exclusion. This follows exactly as in R132 by uniform finite Mertens simplex summation. For the absolute sieve-fork term the removed subset of divisors has reciprocal sum at most 480. A safe bound is
$$
 (4/h)\lambda[480g(19.9)+2/46!]<1.4\cdot10^{-10}.
$$

For step 3 partition the nonzero terms in $H_\theta$ by the two smallest small primes **of the divisor** $u$, say $q<r$. The divisor $u=qr d$ then has $P^-(d)>r$, and conversely any such representation on the squarefree parent is counted once. The sign is $\mu(d)$, and $qr\le x^{.02}$. Conditional on $q,r$, the principal Möbius sum limit is $\rho((\theta-\log_x(qr))/\log_x r)$, of magnitude at most $1/45!$ uniformly, because the argument is at least 46. For completeness uniformity in the moving lower and upper cutoffs follows from the finite prime-slot simplex expansion for $h\le\log_x r\le v$ and $.46\le\theta-\log_x(qr)\le.485$: bracket on a fixed grid, use Mertens on the fixed boxes, bound the absolute contributions of moving boundary strips by their limiting reciprocal mass, and then shrink the strips. In the equivalent direct representation each combined modulus has only divisor-power multiplicity. We may integrate the same uniform two-sided bounds over $\theta$; or partial-sum the explicitly bounded clipped weight. $\sigma$ can be replaced by 1 in the main estimate: it differs uniformly by $O(1/L)$, and the total absolute rough monomial bound for this fixed mark count is $O(H)$ once the single outer $L$ is included. The corresponding new error is $o(H)$. Since the total mark mass is at most $\lambda^2/2$, a conservative total normalized allowance is
$$
 (4/h)\frac{\lambda^2}{2}\left[.52(480g(19.9)+1/45!)+.005(485g(14.9)+1/45!)\right]<1.11\cdot10^{-6}.
$$
These bounds use only $\rho(z)\le1/\lfloor z\rfloor!$; they can be sharpened considerably. Together the three signed modifications cost less than $1.23\cdot10^{-6}H$ on all degrees.

## 3. Pointwise cancellation on genuine profiled rows

Consider any squarefree parent with exactly $K\ge4$ small slots of log heights $h<t_i\le v$, $s=\sum t_i\le .02$, $a=\min t_i$, and precisely two other slots $e,f$ of log heights
$$
 .48-s< e\le .48-s+a,\qquad f=\sigma-s-e.
$$
Thus $0<s+e-.48\le a\le.005$, $e>.46$, and on the actual dyad $f>.5$ and $f\le .52$ for all sufficiently large $x$. Every proper small subset plus $e$ is short at .48; the full small set plus $e$ is not. The large $f$ is never part of a short divisor here.

* In $W^f$ the algebra of the [original family](even-small-block-envelope-limit.md), with the pair/triple small marks removed, yields coefficients $L(-1)^K(K-f,f)$ for $(A(y),P(y))$. The mixed $e$-small upper pair has full short complement among the remaining small slots at .49 and contributes zero. No mixed triple with $e$ and two small slots is active; its middle is below .095. The raw term comes from the missing all-small extension, and small primes at or below $x^v$ are not logarithmic slots for $B$.
* With step 2, each small $Z_A$ mark has exactly $d=1$ and the prime of height $e$ in its remaining sum (any single small slot plus $e$ is short); their signs cancel. There are no other eligible singleton marks on this profile. The resulting pair of coefficients is $L(-1)^K(-f,f)$.
* In $H_\theta$ pair each all-small divisor containing at least two small primes with its extension by $e$. The paired summands have opposite signs. Every proper subset pair is available throughout $\theta\in[.48,.485]$. The only incomplete pair is the **full** small subset while $\theta<e+s$. Consequently
$$
 H_\theta(m)=(-1)^K 1_{\theta<e+s}.
$$
The expression in brackets in step 3 therefore equals $(-1)^K(\sigma-.48-(e+s-.48))=(-1)^K f$. It cancels both true coefficients exactly:
$$
                      W^\natural(m,y)=0 .
$$
This last identity has no prime-density assumption, no averaging of $f$, and no assumption about the relative supply of even and odd $K$. It is also valid for actual $\sigma=\log_x m$, not just for its limit 1. It applies only to the stated region, not all two-large-factor or all crossing profiles.

## 4. Degree 37 still suffices for the full comparison

For the remaining old $B,Z,Y,X$ terms the [R132 absolute tail](../round-132/higher-rough-threshold-and-shorter-global-tail.md) $.000468082405H$ is still a majorant: within any old mark group we retain only a subset of its specified mark slots, before taking the uniform integral majorant. For small $Z_A$ omit all old such marks from this retained group, and pay their new restricted tail separately. We must not simply assume the same Fourier bound for a restriction on $d$.

Write $d\nu(t)=1_{t\ge h}e^{-5t}dt/t$; its mass is $<4.728$. Small slots have mass $h_L<2.303$, and slots above $v$ have mass $h_H=E_1(.05)\le \log 20-.576+.05<2.470$, using the same elementary bound for Euler's constant as [R132](../round-132/higher-rough-threshold-tail-budget.py). Put $b=7.243>2h_H+h_L$. Distribute $L=\sigma^{-1}\sum_{p\mid m}\log p$ and use the same ordinary positive prime-product upper $4.11$ (both orientations and tilt cost $e^5<149$) as in [R122](../round-122/tail.md) and R124. For the new small singletons, unmarked small slots enter in one way and high slots in at most two ways in the absolute complementary divisor count. At degree $k+1$ the pivot either *is* the marked small prime or is not. In the latter case the marked slot has mass at most $h_L$, and the pivot can enter or not enter the short divisor, costing at most two. Thus for degrees $>37$ this absolute tail costs at most
$$
 2\cdot4.11\cdot149\sum_{k\ge37}
 \left(\frac{b^k}{k!}+2h_L\frac{b^{k-1}}{(k-1)!}\right)<1.79\cdot10^{-7}.
$$
Finally the one-to-one divisor definition gives $|H_\theta|\le2^{\Omega(m)}$, **without** an additional binomial factor for the two prime tags. Both parts of step 3 together therefore cost in absolute tail at most
$$
 2\cdot4.11\cdot149\cdot.525\sum_{k\ge37}\frac{2(2\cdot4.728)^k}{k!}
 <.000158 .
$$
All tail sums extend the positive numerical majorants, not the count of possible actual degrees, which is bounded by the fixed rough cutoff. The [rational verifier](neutral-crossing-budget.py) combines the unrounded budgets.

Consequently
$$
  \limsup\frac1H\left|R-\sum_{\mathcal D_h,\,\Omega(m)\le37}W^\natural\right|
  < .002352.
$$
In place of the earlier outside use
$O_{\rm new}=\sum_{\mathcal D_h\setminus\mathcal P_h,\Omega\le37}W^\natural-Q_{AA}$,
where $\mathcal P_h$ is precisely R132's retained favorable family. The old identity and lower bound give: $O_{\rm new}/H\le4.33$ on unbounded slabs would force genuine twins with strict slack $>.0046H$ in the weighted twin comparison. **No such upper has been proved.** We have not carried over old outside pointwise signs, even at small degree, after changing their summands. Nor may we subtract either the former $5.52H$ ordinary-envelope figure or an old negative credit from the new global outside. Its significance is narrower: a previously unaffordable, explicitly identified alternating family now contributes exactly zero while preserving the full actual comparison and its protected true lower.
