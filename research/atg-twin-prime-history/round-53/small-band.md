# Sharp entropy contraction at polylogarithmic child heights

The [arbitrary-depth obstruction](entropy.md) suggests testing the boundary $Y=(\log X)^\gamma$. There is a phase change for the **routing problem**. This result leaves most of the history charge uncontrolled. It is independent of the Hughes estimate used in the large-child construction.

## Statement

Fix $\gamma>0$, put $L=\log X$ and $Y=L^\gamma$. For all sufficiently large $X$, take the primes in $(Y,2Y]$ with at most one deletion specified below. Denote the resulting set by $V$, its size by $N$ and its normalized reciprocal law by $\mu$. There exists a set $\mathcal P$ of $X^{1-o(1)}$ distinct primes $p\in(X,2X]$ with $p\equiv5\bmod6$, with normalized reciprocal law $\nu$, and **one fixed** kernel $K$ on actual edges $q\mid D(p)=p+2$ satisfying $\mu K=\nu$ and

$$
 \sup_{P\ne\mu}\frac{D(PK\Vert\nu)}{D(P\Vert\mu)}
             = \max(0,1-1/\gamma)+o(1).                     \tag{1}
$$

For $\gamma<1$ the ratio is identically zero. For $\gamma\ge1$ the fractional gain $\min(1,1/\gamma)$ is optimal in the limit even allowing input-dependent transitions, an arbitrary root law, and **any depths** in the actual histories, on this same child law. Indeed $\log(1/\max\mu)=\log N+O(1)=(\gamma+o(1))\log L$, and (11) of the entropy note gives the converse since $\log D_*=(1+o(1))\log L$. The statement is existential regarding the possible exceptional label.

## 1. A uniform prime supply with one deletion

We use the classical Landau–Page and Gallagher estimates in [O. Ramaré, Chennai lectures, Ch. 11, Theorems 11.1 and 11.2](https://ramare-olivier.github.io/Maths/ChennaiLectures2010.pdf#page=61). Here are the parameters and the precise consequence. Choose

$$
 Q_0=\exp((2\gamma+10)L/\log L),\qquad x=2X,\quad h=X.
$$

Then $Q_0\ge\exp(\sqrt{\log x})$ and $Q_0^{a_0}\le x/Q_0\le h$ for the fixed constant in that theorem. The absolute sum of dyadic primitive-character errors over conductors up to $Q_0$, omitting the possible one real exceptional character and subtracting $X$ from the trivial character sum, is $\ll X\exp(-c\log x/\log Q_0)=o(X)$. The exceptional factor in the bound is bounded. We never use an estimate on the exceptional character itself.

Uniformly for $M\le Q_0$ avoiding divisibility by that exceptional conductor and for $(a,M)=1$,

$$
 \#\{X<p\le2X:p\equiv a\bmod M\}=(1+o(1))\frac{X}{\varphi(M)L}. \tag{2}
$$

In fact the primitive characters inducing the characters mod $M$ are all distinct and have conductor dividing $M$. Orthogonality divides their total error by $\varphi(M)$. Passing from primitive to induced sums of $\Lambda$ costs at most $O(L^2)$ per character (prime powers on the modulus). Removing all higher powers costs $O(\sqrt X L^2)$, negligible even against $X/Q_0$. Finally $\log p=L+O(1)$ on this interval.

The moduli used below divide $6\prod_{q\in V} q^2$. If an exceptional conductor has a prime divisor in the original band, remove one such label from $V$. Otherwise it cannot divide any modulus used here, since a conductor dividing 6 cannot be exceptional for large $X$ (fixed characters, shrinking zero-free test at 1). This choice is made once. It is harmless to impose no restriction on the deleted prime as a factor of $p+2$.

## 2. Realizing the whole subset family

By the prime number theorem $N\sim Y/\log Y$. For $\gamma\ge1$ take

$$
       t=\lfloor L/(\log L)^2\rfloor,\qquad t=o(N).
$$

For $0<\gamma<1$ take $t=N$. For every $t$-subset $B\subseteq V$ write $d_B=\prod_{q\in B}q$. Impose $p=5\bmod6$ and $p=-2\bmod d_B$. By (2) this gives $(1+o(1))X/(2\varphi(d_B)L)$ primes. Exclude $q\mid(p+2)/d_B$ for every $q\in V$. A single exclusion adds a factor $q$ to the modulus $6d_B$, with relative cost at most $(1+o(1))/(q-1)$ by (2), also for a repeated factor. All these moduli are at most $6(2Y)^{t+1}<Q_0$. Since $\sum_{V}1/(q-1)\ll1/\log Y$, the total relative loss is $o(1)$. The remaining fibres are disjoint, and their full lists of first-generation factors in $V$ are exactly $B$ with no repetitions. Since $t\ge2$, the roots are nonterminal.

In every fibre keep the shortest increasing prefix whose reciprocal sum reaches $1/(10L(2Y)^t)$. This is possible by the lower bound above. The overshoot is at most $1/X$, hence the law of $B$ for a $\nu$-parent is the uniform $t$-subset law with **pointwise relative** error $O(\epsilon)$, $\epsilon=10L(2Y)^t/X=X^{-1+o(1)}$. The resulting number of roots is

$$
 |\mathcal P|\asymp\frac{X}{L}\binom{N}{t}(2Y)^{-t}=X^{1-o(1)}, \tag{3}
$$

since $t\log(2Y)=o(L)$. When $t=N$ every label reaches every selected parent, so $K(q,\cdot)=\nu$ proves (1) for $\gamma<1$.

## 3. A fixed transition, including the exact harmonic marginals

Assume $\gamma\ge1$. For an incident label $i$ we first construct weights $w_i(B)$ on the $t$ labels, extended by zero off $B$. The parent law is fixed as in §2. Denote by $m$ the law of one uniform label in the random $B$ and by $S$ the conditional law of another distinct uniform label. Then $m_i=(1+O(\epsilon))/N$, and $S(i,j)=(1+O(\epsilon))/(N-1)$ for $j\ne i$, with zero diagonal. Its norm on $m$-centered functions in sup norm is $O(1/N+\epsilon)$ by subtracting the $m$-average.

Set $a_i=N\mu_i$. Partial summation of the prime number theorem gives $\sum_{q\in V}1/q\sim\log 2/\log Y$. Thus

$$
 \frac1{2\log 2}-o(1)\le a_i\le\frac1{\log 2}+o(1),
 \qquad \max_i a_i-\min_i a_i<0.8
$$

eventually. As in (5) of the entropy note, use

$$
 b=\frac{t}{t-1}\sum_{j\ge0}S^j(\mu/m-1),\qquad
 w_i(B)=\frac{1+b_i-\bar b_B}{t}\quad(i\in B),\qquad
 \bar b_B=\frac1t\sum_{i\in B}b_i .
$$

Here $b_i=a_i-1+O(1/t)$, so the oscillation bound ensures $w_i\asymp1/t$ on every incidence. Also $\sum_i b_i/N=O(\epsilon)$ by $m$-centering. The same marginal computation as for (5) gives $E_\nu w_i=\mu_i$ exactly. Reverse these weights to define $K(i,p)=\nu(p)w_i(B(p))/\mu_i$.

Let $T(i,j)=E_\nu(w_i w_j)/\mu_i$ be the transition back to a label after this move. It is reversible for $\mu$ and

$$
             T(i,i)\ll1/t,\qquad
             T(i,j)/\mu_j=1+O(1/t)\quad(j\ne i).             \tag{4}
$$

The diagonal follows from the maximum weight. For $i\ne j$ the probability that both lie in $B$ is $(1+O(\epsilon))t(t-1)/(N(N-1))$. Given this event the remaining $t-2$ labels are uniform without replacement up to relative $O(\epsilon)$. Thus $E\bar b_B=O(1/t)$ and $E\bar b_B^2=O(1/t)$ conditionally. For the latter, center the bounded values on the remaining $N-2$ labels. Two distinct draws have covariance equal to minus their population variance divided by $N-3$, and conditioning on the two fixed labels costs $O(1/t)$ in the mean. The relative perturbation adds $O(\epsilon)$ to both moments. Consequently $E(t^2 w_i w_j\mid i,j\in B)=a_i a_j+O(1/t)$, proving (4).

## 4. From the return transition to relative entropy

For $f=P/\mu$ put $r=Tf-1$. Then $E_\mu r=0$ and (4) gives the pointwise bound

$$
 |r_i|\ll t^{-1}(|f_i-1|+E_\mu|f-1|).                       \tag{5}
$$

Indeed subtract the mean from $f$ and the stationary row from $T$. The output density is $\bar f=\sum_jw_j f_j$. Taking the expectation of $\log\bar f$ conditional on the starting label, Jensen's inequality gives

$$
 D(PK\Vert\nu)\le E_\mu[f\log(1+r)-r].                     \tag{6}
$$

All used outputs have positive density, and for large $X$ all entries of $T$ are positive.

Put $U=t/\log N$. On $f\le U$ the integrand is at most $(f-1)r$. From (5), Pinsker, and
$(v-1)^2\ll(1+U)(v\log v-v+1)$ for $0\le v\le U$, its integral there is at most $O((1+U)/t)D(P\Vert\mu)=o(1)D(P\Vert\mu)$. The scalar bound follows by continuity up to $v=2$ with the removable value at 1 and linear growth of $v\log v-v+1$ or better above 2.

On $f>U$, (5) and $-r\le1$ bound the integrand above by $f(\log^+(f/t)+O(1))$. Uniformly on this range $f\le C N$ and $\log U\sim\log t\to\infty$. Dividing this bound by $f\log f-f+1$ gives at most

$$
 \max(0,1-\log t/\log(CN))+O(1/\log U)
            =1-1/\gamma+o(1).
$$

This proves the upper bound in (1) for all laws, including arbitrarily small input divergence. The converse in the statement completes the proof.

## 5. Two costs that the contraction does not cover

**Direct incidences are sparse.** In (3) the density loss is subpower but larger than any fixed logarithmic loss. This feature is necessary for any constant gain on direct incidences with a reciprocal parent law. Suppose a family of primes in $(X,2X]$ has neighborhood exponent $1-\delta$ for fixed $\delta>0$ from this $\mu$, using only $q\mid D(p)$. Then by singletons the mean number of incident labels is at least $cN^\delta$ for some fixed $c>0$. Each root has at most $O(L)$ labels, so at least a proportion $\gg N^\delta/L$ of the parent mass has at least $r=\lfloor cN^\delta/2\rfloor$ labels (or the premise is impossible). Reciprocal weights and counting measure differ by bounded factors on the interval. The number of such roots, counting both signs and even dropping primality, is at most

$$
 2(2X+2)\!\sum_{\substack{B\subseteq V\\ |B|=r}}\frac1{d_B}
       \le 2(2X+2)\frac{(\sum_V1/q)^r}{r!}.
$$

Here one counts positive multiples of $d_B$ up to $2X+2$ for each shift. It follows that the whole family has size $\ll XL\exp(-c' r\log r)$ for large $X$ and some $c'>0$, hence $o(X/L^A)$ for every fixed $A$. This counting upper bound is specific to direct factors. The degree bound used in the converse of (1) applies at arbitrary depth.

**Almost all log-height remains.** On the constructed roots $p+2=d_B b$, with $\log d_B=o(L)$ and $\log b=(1+o(1))L$. The exact genealogy identity is

$$
 Q(p)=\log(1+2/p)+\sum_{q\in B}Q(q)+Q(b).
$$

Even paying the crude $C_1\log q$ at every marked label costs only $o(L)$ in total. The available bound for $Q(b)$ is $O(L)$, which does not give a sublinear defect. The normalization $\nu$ describes physical primes, but a gain in child-to-parent entropy alone does not lower $Q(b)$. In contrast, the large-child construction pays $O(\log L)$ for the entire residual while its fixed-degree entropy gain is vanishing. Combining those two benefits on the same roots would require a new estimate.
