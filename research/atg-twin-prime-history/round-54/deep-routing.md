# Fixed entropy routing on almost the whole dyad

## Result

Use $L=\log X$, $Y=L^\gamma$ with fixed $\gamma>0$. The labels are primes in $(Y,2Y]$. A label can be sent to a prime $p\in(X,2X]$ only if that label occurs as an actual prime call in the complete R02 history of $p$. This allows descendants at arbitrary depths. A terminal contributes its own label, with no extra call to its partner. All probabilities on sets of primes below are normalized **reciprocal** weights.

**Paper claim.** Subject to the external inputs in [the two-child estimate](two-children.md), after discarding $o(1)$ of the prime roots and at most $L^{-1+o(1)}$ of the label mass, there is a single allowed Markov kernel $K$ from the remaining labels to the remaining roots, with $\mu K=\nu$, for which

$$
 \sup_{P\ne\mu}\frac{D(PK\Vert\nu)}{D(P\Vert\mu)}
                =\max(0,1-1/\gamma)+o(1).                   \tag{1}
$$

Here $\mu,\nu$ are the indicated laws on the retained sets. Discarded proportions are also $o(1)$ by count. The kernel is independent of the input law $P$. In particular one can retain $(1-o(1))X/L$ roots. In [R53](../round-53/small-band.md) every fixed positive fractional gain using **only direct factors** required $o(X/L^A)$ roots for every fixed $A$. The descendant relation makes a difference even though its asymptotic degree obstruction is identical.

The same conclusion holds starting with the subset $p\equiv5\bmod6$, or with the forced populations described in [the cofactor note](prefixes.md), by the top step there. This is an estimate for a designed transport supported on true paths. The transition probabilities are chosen here. It is not a relative variance assertion for the unmodified size-biased walk of R22.

There is a stronger conclusion below the transition. For $0<\gamma<1$, choose $\gamma<c<1$ in [the simultaneous visit estimate](coverage.md). Every label in the band occurs at every surviving root after a root loss of $O(L^{-\delta})$. No label deletion is needed and $K(x,\cdot)=\nu$ gives **exactly zero** output divergence. For $\gamma<\beta_*$ on ordinary prime dyads this already holds by the classical halving version, without Hughes. Inside the prefixes these paths can start in the residual cofactor. This argument is separate from the construction below.

## 1. A positive array of legal visits

Fix $0<\xi<1/4$ for the desired error in an exponent. Let $\mu_0$ be the reciprocal law on the original labels $V$ (one deletion allowed). Its smallest and largest atoms are comparable to $1/N$ with $N=|V|=L^{\gamma+o(1)}$. For every $u$ at a dyadic grid point up to $L$ we build a nonnegative linear operator $W_u$ from functions on $V$ to functions on $I_u$, using [the notation there](two-children.md). Its entries are supported on genuine visits. We will show at $u=L$, and uniformly at $L/(\log L)^4\le u\le L$, that

$$
 \begin{split}
 E_{\pi_u}|W_u f|^2&\ll L^{-1+\xi} E_{\mu_0}|f|^2
                                      \quad(E_{\mu_0} f=0),\\
 E_{\pi_u}|W_u1-1|^2&\le C a+o(1) ,                         \tag{2}
 \end{split}
$$

where the fixed cut $a>0$ may be arbitrarily small depending on $\xi$, with an absolute $C$. Use real functions. Work with any translate of the dyadic grid, with uniform estimates.

Put $U_0=L^\zeta$ where $0<\zeta<\xi/4$. At $aU_0\le u<U_0$ use direct incidences

$$
  W_u(p,x)=\mu_0(x)(x-1)\mathbf1_{x\mid D(p)} .
$$

Here $x\in V$ is much smaller than $p$, so the edge is genuine. The probability of incidence is $1/(x-1)+O_A(L^{-A})$, and for distinct $x,y$ the joint probability is $1/((x-1)(y-1))+O_A(L^{-A})$ for every fixed $A$. This follows by the Siegel–Walfisz theorem, in the two sign classes mod $6x$ or $6xy$, followed by partial summation. All moduli are bounded by a fixed power of $u$ (see also [Thorner–Zaman, §1](https://arxiv.org/pdf/2108.10878v2#page=3)). Thus

$$
 E_{\pi_u}W_u f=E_{\mu_0}f+O_A(L^{-A})\|f\|_2,\qquad
 \|W_u f\|_2^2\ll (\log L)\|f\|_2^2.
$$

The diagonal uses $\max_x\mu_0(x)x=O_\gamma(\log L)$. The error can absorb any fixed polynomial in $L$. Norms on the label side always use $\mu_0$ in this section.

At every $u\ge U_0$ define $W_u f=R_u g$, where $g(q)=W_v f(q)$ on $I_v$, $v\in\mathcal J_u$. Every descent uses $au\le v\le(1-a)u$, so this is a finite recursion ending in the base range. In particular an entry is a sum of nonnegative path weights on occurrences, and a path continues below each selected prime child using its actual subtree. We restrict possible paths, without adding new edges. There are $O_a(\log L)$ steps at most. For $\|f\|_2=1$ all entries tested in the recursion are bounded by a fixed power of $L$, since each $R_u$ has bounded row sum and $\|f\|_\infty\le(\min\mu_0)^{-1/2}$. They are therefore bounded by a fixed power of the current $u$.

The column identity for $R_u$ gives

$$
 E_{\pi_u}W_u f=\frac{1}{n_u}\sum_{v\in\mathcal J_u} E_{\pi_v}W_v f
                                      +O_A(L^{-A})\|f\|_2 .
$$

The error is from deleted columns only. Increase the fixed precision before summing through the depth to get $E_{\pi_u}W_u f=E_{\mu_0}f+O_A(L^{-A})\|f\|_2$ for every $A$. In particular the hypotheses of (4) of the two-child note hold on every step for centered $f$ and also for $W_v1-1$.

Choose $s=1-\xi/3$ and $a$ small enough that the coefficient in (5) there is strictly below 1. For centered unit $f$, induction in (4) gives

$$
 \|W_u f\|_2^2\ll (\log L)(U_0/u)^s .
$$

On the base this follows from the direct incidence bound. For every higher $u$, insertion of the bound for the children produces the strict factor from (5), absorbing the arbitrary inverse powers. This proves the first part of (2).

For $W_u1-1$, write the recursion as $R_u(W_v1-1)+(R_u1-1)$. The last term has norm $O(\sqrt a)+o(1)$. Using (4) and the triangle inequality gives

$$
 \|W_u1-1\|_2\le C_1\sqrt a+C_{a,\gamma}\sqrt{\log L}\,(U_0/u)^{1/4}.
$$

Indeed the weighted Euclidean norm on the right of (4) applied to the two terms of this proposed bound is subadditive, and (5) for $s=0,1/2$ gives factors bounded uniformly away from 1 for all sufficiently small $a$. Enlarge the absolute $C_1$ for the local error, and the other constant for the base range. This proves (2).

## 2. Removing small exceptional sets without creating biased columns

We give the finite argument since deleting a small root set need not preserve the law on a rare label. Suppose a nonnegative array $W$ satisfies (2) with root law $\nu_0$, squared norm bound $r=O(L^{-1+\xi})$, row sum $A=W1$ and $E_{\nu_0}(A-1)^2\le d$, where $d$ is as small a fixed number as required. Its original column masses relative to $\mu_0$ are $c(x)=E_{\nu_0} W(p,x)/\mu_0(x)$. For root subsets $B$ and label subsets $C$,

$$
 \begin{split}
 \left\| \frac{E_{\nu_0}[\mathbf1_B W(\cdot,x)]}{\mu_0(x)}
                        -E_{\nu_0}[\mathbf1_B A]\right\|_{2,\mu_0}^2
                          &\le r\nu_0(B),\\
 \|W\mathbf1_C-\mu_0(C) A\|_{2,\nu_0}^2&\le r\mu_0(C).
 \end{split}                                                \tag{3}
$$

The first inequality follows by duality on centered functions, since the difference has mean zero. Both are uniform including for sets chosen from $W$.

Fix small $\tau>0$. Initially discard rows with $|A-1|>\tau$ and columns with $|c(x)-1|>\tau$. Their masses are at most $d/\tau^2$ and $4r/\tau^2$ for $\sqrt d<\tau/2$. Now alternate discarding more columns whose cumulative incoming mass from deleted rows exceeds $\tau\mu_0(x)$, and more rows whose cumulative mass into deleted columns exceeds $\tau$. Always use the **original** weights for these tests. The process terminates on finite sets.

For details, let $b_*=2d/\tau^2$ and choose $d$ so small that $\sqrt{(2+2d)b_*}<\tau/2$. If discarded row mass is at most $b_*$, the total discarded column mass is at most $4r(1+b_*)/\tau^2$ by (3) and Cauchy–Schwarz, using the latest deleted row set also for every earlier deletion. This is $o(1)$. Outside the initially discarded rows $A\le1+\tau$, so the second part of (3) bounds the additional discarded row mass by $4r\mu_0(C)/\tau^2$. For large $L$ this preserves the bound $b_*$. Thus the total label loss is $O_\tau(r)$, and the row loss can be made arbitrarily small.

Restrict to the surviving rectangle, normalize the two reference laws separately to $\mu,\nu$, then divide each remaining row by its remaining sum to obtain a stochastic matrix $P_0$ from roots to labels. Before division each remaining sum and each column mass ratio lie in $[1-2\tau,1+\tau]$ in the original units. Consequently $m=\nu P_0$ satisfies $m/\mu=1+O(\tau)$ uniformly. The operator variance bound survives:

$$
   \operatorname{Var}_\nu(P_0 f)\ll r\operatorname{Var}_m f . \tag{4}
$$

To see it first center $f$ in $\mu$, extend it by zero and apply (2), using the lower row-sum bound. Then use invariance of variance under constant shifts and comparison of $\mu,m$. This step would not follow from a bound on average row errors alone.

## 3. A single kernel with the two prescribed laws

Let $T=P_0^*P_0$ where the adjoint is with respect to $m,\nu$. Thus $T$ is Markov, stationary and self-adjoint on labels with law $m$. Its norm on centered $L^2(m)$ is $O(r)$ by (4). Set

$$
     e=\mu/m-1,\qquad b=\sum_{j\ge0} T^j e .
$$

The series is centered and $\|b\|_\infty\le C_\gamma\tau$ for all sufficiently large $L$. In fact for any centered $g$ the sup norm of $T^j g$ is at most
$\min(1,(\min m)^{-1/2}(C r)^j)\|g\|_\infty$. Here $(\min m)^{-1}=L^{\gamma+o(1)}$. Sum the first fixed number of terms by stochasticity and the remaining geometric series in the second bound, uniformly for $\xi<1/4$. Choose $\tau$ first so that $2\|b\|_\infty<1/2$, and then choose $d$ and $a$.

Define the corrected root-to-label transition

$$
             P_1(p,x)=P_0(p,x)(1+b(x)-P_0 b(p)).
$$

It has row sums one, the same support, and label law $m(1+b-Tb)=\mu$. Its variance bound remains
$\operatorname{Var}_\nu(P_1 f)\ll r\operatorname{Var}_\mu f$.
Indeed center $f$ under $m$, write $P_1 f=P_0((1+b)f)-(P_0 b)P_0 f$, use (4) for the variance of the first term, and bound the second in squared norm by $\|b\|_\infty^2\operatorname{Var}_\nu(P_0 f)$. Finally reverse the joint law,

$$
               K(x,p)=\nu(p)P_1(p,x)/\mu(x).
$$

In particular $K$ is chosen before the test input. The density of $PK$ relative to $\nu$ is $P_1 f$ for $f=P/\mu$.

## 4. Entropy from the centered second moment

Here is the conversion for **all** input laws, including laws very close to equilibrium. A bound involving only the untruncated $\chi^2$ of the input would not suffice. Write $D=E_\mu\phi(f)$, $\phi(v)=v\log v-v+1$, with $0\log0=0$, and $g=P_1 f$. Use $T_0=L^{1-2\xi}$, $f_0=f\mathbf1_{f\le T_0}$, $g_0=P_1 f_0$, $h=g-g_0$, $w=E_\nu h$. Then $w\le D/(\log T_0-1)$ and $w\le1$. The pointwise bound $(f_0-1)^2\ll(1+T_0)\phi(f)$ holds also on the deleted tail. Hence

$$
 E_\nu(g_0-1)^2\ll r(1+T_0)D+w^2=o(D)
$$

uniformly for $D>0$. The case $D=0$ is immediate. Since

$$
 \phi(g)\le\phi(g_0)+h\log^+g,\qquad
 \log^+g\le\log(1+h)+(g_0-1)_+/(1+h),
$$

we obtain $E_\nu\phi(g)\le o(D)+E_\nu h\log(1+h)$. Here $\phi(g_0)\le(g_0-1)^2$ and the mixed term is bounded by Cauchy–Schwarz using $(h/(1+h))^2\le h$.

Split the tail into $M=O_\gamma(1+\log L)$ dyadic pieces $f_i$ with $B_i<f\le2B_i$, $B_i\ge T_0$. Let $h_i=P_1 f_i$, $w_i=E_\nu h_i$, so $\sum_i h_i=h$. If there is no tail the previous estimate suffices. By convexity of $v\log(1+v)$ followed by Jensen's inequality under $h_i/w_i$ (omit zero pieces),

$$
 E_\nu h\log(1+h)
 \le\sum_i E_\nu h_i\log(1+M h_i)
 \le\sum_i w_i\log(1+M(w_i+C r B_i)).
$$

We used $E_\nu h_i^2\le w_i^2+C r B_i w_i$ from the corrected variance bound. Each coefficient divided by $\log B_i-1$ is at most

$$
       \max(0,1-(1-\xi)/\gamma)+o(1).
$$

Indeed the numerator is at most $\log^+(B_i L^{-1+\xi})+O(\log\log L)$, while $\log B_i$ lies between $(1-2\xi)\log L$ and $(\gamma+o(1))\log L$. Since $\sum_i w_i(\log B_i-1)\le D$, this proves the claimed upper bound with fixed slack.

For each successive fixed $\xi\downarrow0$ take $\tau,d,a$ so that the allowed root loss tends to zero and start the construction beyond a sufficiently large threshold. This diagonal choice gives (1) with label loss $L^{-1+o(1)}$, without using an analytic estimate uniform in a changing cutoff. To prove the converse, the [R53 frontier bound](../round-53/Frontier.lean) and [singleton argument](../round-53/entropy.md) still apply after deletion, since $\max\mu=L^{-\gamma+o(1)}$. Each root meets at most $O(L/\log Y)$ labels across **all** levels, so the fractional gain is at most $1/\gamma+o(1)$ and at most one. This completes the paper argument.

The contraction concerns selecting **one** legal descendant. It neither erases visits to the other children nor says that those other subtrees have low charges. The construction can coexist with an ordinary positive charge slope.
