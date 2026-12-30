# A global upper for the unchanged signed sum, not a relabeling of its complement

Write $L=\log x$, $H=\Pi_2x/L$, $M=H/L$; $N_2$ counts actual prime pairs at distance 2 in the same slab. All $o(1)$ statements below are in these normalizations. Keep the asymmetric arithmetic test and its half-slab exactly as in [R120](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md). In particular $Q_{PP}=(2+o(1))LN_2$; the elementary upper $N_2=O(M)$ makes the normalized error $o(1)$. Its retained global quantity satisfies
$$ R=\beta H+ Q_{AA}-Q_{PP}+o(H),\qquad \beta=2(1-\log(33/16)).            \tag{1}$$
Here $A$ is the **physical** weight: at a squarefree semiprime $rs$, $r<s$, $t=(\log r)/L$, $A=0$ for $t\le .01$, $A=\log r/\log(rs)$ for $.01<t\le.48$, and $A=1$ above that threshold. Primes are not semiprimes. All occurrences of a prime partner below are genuine.

## 1. A previously discarded term already belongs to the same sum

Keep $w$ and $g=A^2/w$ of [R123](../round-123/response.md), both zero outside the stated semiprimes. If the least factor exponent is $t\in[.125,.25]$, then
$$g(rs)=\left(\frac{t}{3.48t+.13}\right)^2+O(1/L).$$
For $.25<t\le.48$ it is $t^2+O(1/L)$; beyond $.48$ it is one. These formulas are uniform on their respective sectors. The limiting response is nondecreasing. The symmetry inequality gives
$$ Q_{AA}\le L\sum_{\text{both orientations}}g(m)w(y). $$
On the *same* two orientations R123 bounded $L\sum g(m)(P(y)+w(y))$ by $2.827955432497H+o(H)$. The [well-factorable completion](r127-well-factorable-pinned-completion-full-response.md) and its [six-length improvement](r127-six-scale-frozen-response.md) bound precisely that full sum by $2.797930H+o(H)$. Only the majorizing sieve changes; the actual $g,w,P$ do not. The bare term $L\sum g(m)P(y)$ need not be discarded.

In one orientation let $C_W=\sum_{y\ {\rm prime}}(\log y/L)W(m)$ be the **literal signed** Chen weight from [R117](../round-117/signed-chen-scorecard.md), with $y=m\pm2$. [R118](../round-118/fixed-lewulis-score-positive-signed-residual-threshold.md) gives $C_W\ge (.89719-o(1))M$ without assuming twin primes. The reverse sign uses the same theorem with the opposite fixed nonzero residue and the same local factors: ordinary BV, the fixed-residue BFI/Wu/Pascadi inputs, and the PNT product integral do not distinguish those signs. End adjustments by two integers cost $o(M)$. On a genuine twin $W=1$. At a squarefree semiprime with least exponent in $[.125,1/3]$, $W=1/2$ except when both prime factors are $\le x^{1/3}$, impossible on this slab; above $1/3$ it is one. At rough degree at least three, $W\le0$ (the one-small-factor triple correction matters); it vanishes off its support. Thus it is safe to use the actual signed lower, without replacing $\mu$ or the underlying source. Squareful rough exceptions, if present in a boundary version, are $o(M)$. Bounded weights on the true rough support allow removal of the factor $\log y/L=1+O(1/L)$ at cost $o(M)$ by the usual dimensional-two upper.

Write $C(a)$ for true prime partner count with $m$ prime **or** a squarefree semiprime with least factor $>x^a$, in one orientation. For $.2\le a\le .27$ (here only finitely many rational cuts are needed), the individual unconditional lower is
$$ C(a)/M\ \ge\ \frac{2}{B}\left[\log(B/a-1)-I_3(a)-U_4(a)\right]-o(1),
 \qquad B=.5709,                                                        \tag{2}$$
where
$$I_3(a)=\frac{1}{3}\int_a^{1-2a}
    \frac{\log((1-a-t)/a)}{t(1-t)}\,dt,\qquad
 U_4(a)=\frac{(1-4a)_+^3}{144a^3(1-3a)}.$$
Indeed the ordinary lower linear sieve on shifted true primes at level $B$ has coefficient $(2/B)\log(B/a-1)$ since $2<B/a<3$. On the fixed hard-rough support only three and four factors remain to be subtracted; five distinct factors $>x^{1/5}$ cannot fit. Moving the slab endpoint by two costs $O(1)$. The positive true fixed-product upper sieve of Wu, Lemme 7, in the normalization of [R120](../round-120/balanced-chen-benchmark-and-two-orientation-mixed-pair-cancellation.md), gives at most $(2/B)I_k$ for each bare simplex. $I_3$ is the actual symmetric integral divided by $3!$. The simplex for four unordered factors has coordinate volume $(1-4a)_+^3/(3!\,4!)$ and its product denominator is $\ge a^3(1-3a)$, by multiplying out the nonnegative increments over $a$. Use the same disjoint fixed mesh boxes, positive upper and lower envelopes, powers/repetitions removal, and exponent slack $4/7-B>0$ as R120; there is no assertion of joint distribution at two unspecified pins. At $a=1/4$ we reuse the sharper certified $C(a)>.35876M$ of R120. For the rational upper integration over $[l,h]$ we bound the numerator at $l$ and use $\min(l(1-l),h(1-h))$ in the denominator, valid whether or not the interval crosses $1/2$.

## 2. Spend weighted lower bounds without charging twins twice

Let $g_1=625/12769=(.125/(3.48\cdot.125+.13))^2$, $\alpha=2g_1$, and $V=1/9-\alpha>0$. Take cuts $.20,.21,.22,.23,.24,.25,.26,.27$ in increasing order, and put
$$v_i=\min\{V,g(a_i)-g_1\}-\min\{V,g(a_{i-1})-g_1\},\qquad a_0=.125.$$
Use the limiting $g(t)$ here. Then $v_i\ge0$, $\sum v_i=V$, and the weights above $.25$ are actually zero. Using more precomputed cuts cannot create new mass. Pointwise on a genuine semiprime with $t\le 1/3$,
$$\alpha W(m)+\sum_i v_i\,1_{C(a_i)}\le g_1+\min(V,g(t)-g_1)\le g(t)$$
on $t\ge.125$; below $.125$ the left is zero. The symbol $1_{C(a_i)}$ in this line denotes **membership** of the actual pair in the count. On $t>1/3$ the left is at most $\alpha+V=1/9\le g(t)$. On every other composite it is nonpositive. On prime $m$, its value is $\alpha+V=1/9$, which we pay **once** from the twin term. Consequently, in each orientation,
$$\sum g(m)P(y)+N_2/9\ \ge\ \alpha C_W+\sum_i v_i C(a_i)-o(M)
 \ \ge\ (.09639317-o(1))M.                                            \tag{3}$$
This is a lower for a true mixed term, not an assertion that twins have this abundance. In particular (3) has content even under a finite-twins hypothesis, when the true semiprimes alone must supply the displayed mixed mass.

Combine (1) and (3) with the positive full response, retaining both orientations. The certificate gives
$$
 \limsup_{x\to\infty}\left(\frac R H+\frac{16}{9}\frac{N_2}{M}\right)
 \le 3.157306.
$$
For the uncorrected $R_{34}$ of [R124](../round-124/ledger.md), add its fixed error $.000088208436$ to the right. This is an **upper on the original global sum** $R$, not a threshold on a newly excised region. It improves the old $3.380117754044$ and is compatible with all R126 credits and countercontrols. Do not add the numerical improvements of alternative positive responses. With only R123's original positive response the same argument gives $3.187332$.

**What remains.** The twin criterion concerns the surplus of $R$ over $Q_{AA}$, not $R$ alone: one would need a strict independent upper $R-Q_{AA}<(\beta-\varepsilon)H$ on infinitely many slabs (or a smaller gap exceeding all errors). No such statement follows by subtracting an *upper* for $Q_{AA}$ from this upper for $R$. Formula (3) is achieved on actual mixed pairs but, by itself, does not force a positive number of twins. The analytic distribution inputs remain paper-level.
