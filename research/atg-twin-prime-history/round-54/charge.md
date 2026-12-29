# A sharper second moment and a short-interval cofactor bound

The claims here are on paper. In addition to [the two-child estimate](two-children.md), we use the **first** moment in [R04, normal order](../round-04/normal-order.md), hence Hughes's stated Theorems 3 and 12. No assumption on the number of twin primes is imposed.

## 1. The full charge

Let $F$ be real and completely additive on integers coprime to 6, with $|F(p)|\ll\log p$ and $F(p)-F(D(p))=O(1)$ on primes $p>3$. Put $G(n)=F(n)-c_F\log n$ there, using the R04 slope. For any $\epsilon>0$,

$$
              E_{\pi_u} G(p)^2\ll_\epsilon u^{1+\epsilon}.
              \tag{1}
$$

Here $\pi_u$ is the reciprocal prime law on $(e^u,2e^u]$. Equivalently the log-weighted sum through $X$ is $O_\epsilon(X(\log X)^{1+\epsilon})$. R04 gave exponent $3/2+\epsilon$.

The applications include $F=Q$, the sum of $\log(1+2/v)$ over every lower-sign occurrence $v$ in the full tree, terminals included. Recall [R02](../round-02/prime-envelope-chen-weight.md) and [R52, §1](../round-52/conditional-major-branch-gluing-and-low-loss-seed-obstruction.md). The recurrence is exact at a composite shift up to the single local charge. Across a terminal pair the two values are 0 and $\log(1+2/v)$ for the lower label $v$. Also $0\le\log(M(p)/p)\le Q(p)\ll\log p$. Positivity of the R04 slope for the envelope and the first moment give $c_Q>0$.

### Proof

Write $P=e^u$, $h=\log2$, $\sigma=1+\epsilon$ with $0<\epsilon<1/4$. Use the dyads and the fixed small parameter $a$ from the two-child estimate. From R04, for arbitrarily small fixed $\eta>0$,

$$
                E_{\pi_v}G(q)=O_\eta(v^{1/2+\eta}).          \tag{2}
$$

Indeed (3)–(5) of R04 for the first moment give $P_F(x)=c_F\log x+O_\eta((\log x)^{1/2+\eta})$. Center using the PNT and partially sum the cumulative log-weighted error over this dyad.

Prove (1) by a uniform induction with target norm $M u^{\sigma/2}$, $M\ge1$. We can assume the bound for all real $v\ge\log 4$ with $v\le u-h$ by advancing in strips of width $h$. Bounded initial ranges are covered by increasing $M$. Partial end bins can be bounded using a containing full dyad with lower log endpoint at most $u-h$ whenever the primes being estimated are $\le P$. Constants multiplying $M$ in the two end ranges below are independent of small $a$.

We estimate $G(D(p))$ by groups of its prime factors. Factors 2 and 3 never occur.

* **Repeated occurrences beyond the first.** Their absolute cost is $\ll\sum_{q^j\mid D(p),\,j\ge2}\log q$. For $q^j\le P^{1/2}$ the probability of divisibility is $O(1/q^j)$ by Brun–Titchmarsh in the two signs. In fact the second moment on this range is bounded. For pairs with product or least common multiple at most $P^{1/2}$ use the same bound with the least common multiple, summing the convergent series $\sum_q\sum_{j\ge2}j(\log q)^2/q^j$ for equal primes and the product series for unequal primes. To cover the remaining pairs, first do this only for powers $\le P^{1/4}$. The event of any larger power has probability $\ll u\sum_{q^j>P^{1/4},\,j\ge2}q^{-j}\ll u P^{-1/16}$ by counting multiples up to $2P+2$ and using convergence at exponent $3/4$. The entire cost is $O(u)$ pointwise. Thus the repeated part costs $O(1)$ in norm.

* **Small distinct factors below the middle dyads.** They are at most $2P^a$. Brun–Titchmarsh applies to both single factors and distinct pairs since their product is $\le4P^{2a}$. The square of the norm is at most a constant times

$$
 \sum_{q\le2P^a}G(q)^2/q+
                  \left(\sum_{q\le2P^a}|G(q)|/q\right)^2
       \ll_\sigma M^2(au)^\sigma .
$$

The induction gives this by summing $O(M^2 v^{\sigma-1})$ and $O(M v^{\sigma/2-1})$ respectively per dyad. Harmless primes at the bottom are included.

* **Middle distinct factors.** Apply (2) of the two-child note with $z=G$. By (2) above the squared dyadic mean term there is $O_a(u^{1+2\eta})$. Take $2\eta<\epsilon$. The diagonal is bounded by

$$
 M^2\sum_{v\in\mathcal J_u} Z_v v^\sigma
   \le (1/\sigma+o(1)) M^2 u^\sigma .
$$

The coefficient $1/\sigma$ follows from $Z_v\sim h/v$ and the grid spacing $h$. This gives a strict margin in norm.

* **Large factors within the transfer range.** Above the middle dyads there is at most one factor, at least $P^{1-a}/2$. Up to $P\exp(-2u^\alpha)$ use (1) of the two-child note on $G(q)^2$. The harmonic sum over these dyads is $\ll_\sigma (a+1/u)M^2 u^\sigma$.

* **The last factor outside the transfer range.** Write $D(p)=bq$ so $b\le 3\exp(2u^\alpha)$. For $b<2u^{100}$ the forms $q,bq\pm2$ give $O(P F_0(b)/(b u^2))$ primes by the two-form sieve in [R32, §2](../round-32/direct-support-amplification.md). This also covers $b=1$, including genuine terminals. By (8) there the probability is $O((1+\log u)/u)$, so the crude bound $G(q)^2\ll u^2$ costs $o(u^\sigma)$.

For each remaining dyadic block $B\le b<2B$, $B\ge u^{100}$, let $R=3P/B$. For primes $q\in[P^{1/10},R]$ let $f(q)$ count $b$ in this block with $bq+2s$ prime, for each fixed sign $s$. The [R04 sieve moment (C)](../round-04/sieve-moments.md) gives, with $k=\lfloor\log u\rfloor$,

$$
      \sum_q f(q)^k\le (R/u)(C k B/u)^k .
$$

Here $\log R\sim u$ and $R<P$ eventually. The induction summed on descending dyads gives $\sum_q G(q)^2\ll(R/u)M^2 u^\sigma$ on this range. Hölder and $\max_q G(q)^2\ll u^2$ therefore give

$$
 \frac{u}{P}\sum_q G(q)^2 f(q)
  \ll M^2 u^\sigma \frac{k}{u},
$$

since $(u^{2-\sigma})^{1/k}=O(1)$ and $M\ge1$. The sum over $O(u^\alpha)$ blocks is $o(M^2 u^\sigma)$, as $\alpha<1$.

The shift error costs $O(1)$ in norm. The triangle inequality now gives a coefficient at most
$\sigma^{-1/2}+C_\sigma(a^{\sigma/2}+\sqrt a)+o(1)$
relative to $M u^{\sigma/2}$. First choose $a$ sufficiently small, then the starting scale, then $M$. This proves (1) without any regularity hypothesis on $G$ in short intervals.

## 2. Cofactors in intervals, including very thin prefixes

Let $L=\log X$, $H=\log L$. Consider integers $n$ in an interval inside $[T,4T]$ of length $\Delta$, with $\log T\asymp L$ and $w=\log(4T/\Delta)=o(L)$. Suppose $m$ is a positive unit modulo 6, $mT\asymp X$, $m/\varphi(m)\ll1$. Restrict to any family of such $n$ with $mn-2$ prime and $(n,6)=1$, of size $\gg\Delta/L$. Extra conditions or repetitions are not needed. The following estimates use uniform constants in the hypotheses. We have

$$
 \Pr\{|G(n)|>D\}
 \ll_\eta \frac{w+1}{L}+\frac{L^{1+\eta}}{D^2}
                  \qquad(D>0,\ \eta>0).                      \tag{3}
$$

The law can be uniform or proportional to $1/(mn-2)$. We give a separate argument for this conditioning because integer normal order alone gives no such transfer.

Set $U=\log T$, $R=4T\exp(-2w-4)$, so $\log R\sim U$. For a prime power $l=q^j\le R$ the one-form upper sieve applied after dividing by $l$ bounds the probability of divisibility by

$$
 \ll\frac{L}{l\log(\Delta/l)}
 \ll\frac{L}{l(1+\log(4T/l))}.
$$

Indeed the variable length is $\Delta/l\ge e^{w+4}$, and $(ml)/\varphi(ml)\ll1$. The estimate also follows by Brun–Titchmarsh in the interval for the prime modulo $ml$. Cauchy–Schwarz with weights $\log q$ bounds the squared contribution of all these powers by $O(L)\sum_{q^j\mid n,\,q^j\le R}G(q)^2/\log q$. On averaging, powers $j\ge2$ cost $O(L)$ for $l\le\sqrt T$ by convergence, with an exponentially small tail above $\sqrt T$. For $j=1$ use (1) with exponent $1+\eta/2$. The bound for the averaged square is

$$
 \ll_\eta L+L^2\sum_{v\le\log(4T)}
   \frac{(1+v)^{-1+\eta/2}}{1+\log(4T)-v}
 \ll_\eta L^{1+\eta},                                        \tag{4}
$$

where $v$ runs over lower log endpoints of dyads meeting $[5,R]$. Split the sum at half its height. Enlarging the last dyad merely changes constants.

The event of a higher power $q^j>R$, $j\ge2$, has exponentially small probability by the same integer count as in §1, since $T/\Delta=\exp(o(L))$. For a prime $q>R$ write $n=cq$, $c\le4T/R$. The forms $q,mcq-2$ are tested in an interval of length $\Delta/c=\exp(\Theta(L))$ or larger on the same logarithmic scale. Their singular cost is $\ll F_0(m)F_0(c)\ll F_0(c)$ by the hypothesis on $m/\varphi(m)$ and convergence of the correction of order $1/\ell^2$. The two-form upper sieve gives $O(\Delta F_0(c)/(c L^2))$ candidates. Summing over $c$ and normalizing costs $O((1+w)/L)$. Now (4) and Markov give (3).

In particular for $D=L^{1/2+\eta}$ the exception fraction is $O_\eta((1+w)/L+L^{-\eta})$. For a fixed positive fraction of log-height as the deviation it is $O_\eta((1+w)/L+L^{-1+\eta})$. The exceptional fraction is an **upper** bound. It cannot rule out a subpower-density tail.
