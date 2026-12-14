# Near arrivals up to the full upper endpoint

This paper estimate is for **all legal edges**, independently of any path policy. It removes a loss in §§3–4 of [the previous packing argument](../twin-prime-paired-congruences/packing.md). In particular it treats two labels of size comparable with $w$ without a top deletion. Notation is as in [setup](setup.md).

## Theorem C (paper)

Let $Q_1=\exp(L^{3/4})\le B\le w$. Fix $h\in6\mathbb Z$, $|h|\le L^2$. Count pairs of legal edges from different sources in the macroscopic slab $[X/5,X/2]$ with labels $q,r\in[B,w]$ and targets $y,y+h$. Uniformly in these parameters the count is
$$
 \ll \frac{X}{(\log B)^4}. \tag{13}
$$
For the part $q,r\ge X^{1/4}$ the stronger bound $O(X/L^4)$ holds, with $O(X/L^6)$ per pair of dyadic boxes. All constants are absolute. In particular at $h=0$ and $B=Q_1$, on a positive proportion of good cuts there are only $O(n_0/L)$ such pairs, **including** the upper endpoint.

### 1. Preliminary cases

Equal labels are impossible. In that case the sources differ by $h$ and the common prime divides one of $h,h-2,h+2$. For $h=0$ the sources coincide, and otherwise each nonzero difference has magnitude $<B$.

The sources are $y+d(q), y+h+d(r)$. Their difference $A=h+d(r)-d(q)$ is a nonzero multiple of 6. If $\min(q,r)\le X^{1/4}$, fixing the two signs and pinning the distinct primes leaves a progression of length $\gg X^{1/4}$. Sieve both centers at cutoffs $q^c,r^c$ for sufficiently small fixed $c<1/2$, omitting pinned primes, at level $X^{1/10}$. Legality implies these avoidances. The fixed-dimensional upper bound including rounding is
$$
 \ll \frac{X F(A)}{qr(\log q)^2(\log r)^2}.
$$
The rounding $O(X^{1/10}(1+L)^3)$ per progression is absorbed. The uniform prime mean in [setup §2](setup.md) applies also to these boxes: their logarithms are at least a fixed multiple of $L^{3/4}$, and the shifts have polynomial height. Split the signs of $e$ first and omit zero arguments. Summing dyadically gives (13), since $\sum_{p\ge B}1/(p\log^2 p)\ll(\log B)^{-2}$.

### 2. Replacing the short progression

Let $q\asymp U,\ r\asymp V$ now be in dyadic boxes with both primes at least $X^{1/4}$. Write $\epsilon,\epsilon'\in\{1,-1\}$ for signs giving divisibility at the two sources. Fix also both signs of $e$ when defining
$$
 \alpha=\epsilon-e(q),\quad \beta=h+\epsilon'-e(r),\quad
 \Delta_0=\beta-\alpha .
$$
Then for integers $u,v$
$$
 y+\alpha=qu,\quad y+\beta=rv,\quad rv-qu=\Delta_0 .
$$
Legality requires the four integers
$$
 u+1,\quad q(u+1)-2\epsilon,\quad
 v+1,\quad r(v+1)-2\epsilon'
 \tag{14}
$$
to have no prime factor below $X^{1/8}$. Indeed the two neighbors at the first source are $q(u+1)$ and $q(u+1)-2\epsilon$, and the second pair is analogous. For the estimates below we use a smaller common cutoff $z=X^{c_2}$ with sufficiently small fixed $c_2>0$. The large primes $q,r$ may themselves be sieved for primality up to $z$.

### 3. Unequal shifts

Suppose $\Delta_0\ne0$. For fixed prime $q$ we have $q\nmid\Delta_0$. Leave **both** $r$ and $v$ variable in a rectangle of lengths $\asymp V,\asymp X/V$ containing the necessary ranges. We impose $rv\equiv\Delta_0\bmod q$ and enlarge to this whole rectangle. Dropping a residue restriction on $r\bmod 6$ after fixing the signs only enlarges the count. The five polynomials to sieve in $(r,v)$ are
$$
 r,\quad v+1,\quad r(v+1)-2\epsilon',\quad
 rv-\Delta_0+q,\quad rv-\Delta_0+q-2\epsilon . \tag{15}
$$

For each squarefree $d\le X^{1/100}$ supported on primes between 11 and $z$, and each pair of classes $(r,v)\bmod d$, the count on the modular hyperbola is
$$
 \frac{q-1}{q^2}\frac{\mathcal V}{d^2}
 +O\left(q^{1/2+o(1)}+1+\frac{V+X/V}{q}\right), \tag{16}
$$
where $\mathcal V$ is the rectangle's area. To see this write $r=r_0+di,v=v_0+dj$. The corresponding intervals for $i,j$ have lengths $V_1,V_2$ differing from the scaled side lengths by $O(1)$. Translate each variable modulo $q$ by its residue offset times $d^{-1}$. Their product is now a fixed nonzero class $\Delta_0 d^{-2}$. Expand the two interval multiplicities modulo $q$ by Fourier inversion. The zero frequencies give $(q-1)V_1V_2/q^2$. With exactly one zero frequency the complete sum has absolute value 1, by inversion on the nonzero classes. With both nonzero the complete sum is a Kloosterman sum bounded by $q^{1/2+o(1)}$ by the Weil bound, e.g. [I. Shparlinski, *Modular Hyperbolas*, (1)–(4)](https://arxiv.org/pdf/1103.2879#page=3). The sum of absolute nonzero Fourier coefficients of each interval before normalization is $O(q\log q)$, by the geometric progression bound even for intervals longer than $q$. Thus the errors are $O(q^{1/2+o(1)}+(V_1+V_2)\log q/q)$ before rounding the side lengths. In (16) the single-zero term with its logarithm is absorbed by $O(1+(V+X/V)/q)$ since $\log q/q$ is bounded. This argument does not use distribution of primes in individual modular hyperbolas.

At a sieve prime $l$ the forbidden pairs for (15) number $5l+O(1)$ uniformly. There are $l$ pairs at $r=0$, and for $r\ne0$ the four forbidden values of $v$ are
$$
 -1,\quad -1+2\epsilon'/r,\quad
 (\Delta_0-q)/r,\quad(\Delta_0-q+2\epsilon)/r .
$$
Within each displayed pair of two they are different, and each cross equality determines at most one $r$. This uniformity includes primes dividing $\Delta_0$ or $q-\Delta_0$. The local proportion is bounded by $5/l$.

Apply the fixed-dimensional upper sieve at level $X^{1/100}$ to the rectangle sequence (16). Its main term is $\ll X/(q L^5)$. There are at most $d\,5^{\omega(d)}$ forbidden class pairs modulo $d$ by CRT. Thus the total error per $q$ is at most
$$
 X^{2/100+o(1)}
 \left(q^{1/2}+1+(V+X/V)/q\right)=o(X/(q L^5)).
$$
Here $q^{3/2}\ll X^{3/4}$ and $V+X/V\ll X^{3/4}$. By $\sum_{q\asymp U}1/q\ll1/L$, the box costs $O(X/L^6)$.

### 4. Equal shifts

If $\Delta_0=0$, then $q\ne r$ forces $y+\alpha=qrt$ for an integer $1\le t\ll X/(UV)$. For fixed $t$ use a rectangle for $q,r$ of sides comparable to $U,V$. Sieve the six polynomials
$$
 q,\quad r,\quad rt+1,\quad qt+1,\quad
 q(rt+1)-2\epsilon,\quad r(qt+1)-2\epsilon'. \tag{17}
$$
For $l\nmid t$, $l\ge 11$, the forbidden locus has $6l+O(1)$ points over $\mathbb F_l$. There are four distinct lines of length $l$ and two curves of length $l-1$. Each curve meets each line in at most one point, and on the intersection of the curves $q-r=2(\epsilon-\epsilon')$, giving a quadratic with nonzero leading coefficient. For $l\mid t$ we can omit the prime. The local product is therefore bounded by
$$
 \ll L^{-6}\prod_{l\mid t}(1+C/l).
$$
The multiplicative factor has bounded arithmetic mean, by expansion and $\prod_l(1+C/l^2)<\infty$. The rectangle count for one class pair has error $O(U/d+V/d+1)$ from rounding. With at most $d\,6^{\omega(d)}$ class pairs per modulus the total at level $X^{1/100}$ is $O(X^{2/100+o(1)}(U+V+1))=o(UV/L^6)$. The upper sieve and the sum over $t$ now give $O(X/L^6)$ per box again.

There are $O(L^2)$ pairs of large boxes and a bounded number of sign choices. This completes (13). The estimate on cuts follows from the $O(w)$ possible cuts per configuration and Markov. $\square$

## 5. Protecting the actual exits at positive radius

For $B=b$ put $s_b=\lfloor L/D^4\rfloor$. This tends to infinity and $\log s_b\asymp H$. The number of pairs of a protected exit and **any** legal edge of label $\ge b$ landing within $s_b$ of it on the slab is
$$
 \ll X s_b/(L^2 m)+O(X^{4/5}) . \tag{18}
$$
By a protected exit here we mean an exit computed from a marked origin with the required window properties. We count even the edges from outside the marked family. The estimate is also valid if different origins use different lower marks selected from their admissible sets.

**Proof.** Let $q$ be the lower mark and let $p\ge b$ be the approaching label. Its source is $v=E+t+d(p)$ with $|t|\le s_b$, $6\mid t$. Since $R<a-E\le R+Z_0+1$ and $s_b=o(R)$, the case $p=q$ would give $2<x-v<q-2$, impossible for two signed hits. If $v=x$ with $p\ne q$, then $|p-q|\ll Z_0+R+s_b+1=X^{o(1)}$. Pin both primes at $x$ and drop all other conditions, counting this case **once per $x$ and pair of labels** since $t$ is determined by $x,q,p$. The bound is
$$
 \ll \sum_q\sum_{0<|p-q|\ll Z_0+R+s_b+1}(X/(qp)+1)
 \ll X^{1-3\delta+o(1)}+X^{4\delta+o(1)} .
$$
This is absorbed by the first term in (18).

Otherwise $v\ne x$ and $v$ is strictly above the entire window. Pin $q$ at $x$ and $p$ at $v$ after specifying the window transcript and $t$. Use roughness through $b^{1/3}$ at both centers, necessary by the mark condition and legality. As in [transfer §2](transfer.md), expose the class through $Y=\kappa L$ and record all first hits above it in the window, through $Z_0$. In the independent model the $x$ condition costs $\ll 1/m$. Conditional on it, sum over the actual successful window histories with their probabilities. For each history the possible $t$ surviving the small field through $Y$ number $\ll s_b/H^2$, by sieving the interval of $t$ through a small fixed power of $s_b$ at level $s_b^{1/2}$. For each such $t$ the conditional probability at $v$ of no hit from $M$ to $b^{1/3}$ is $\ll H^2/m$. Indeed at most one window test above $M$ was made and the centers are all distinct. The overlap bound from [setup §3](setup.md) applies even if the window history is fixed. One can fix the whole field through $M$ for this estimate. Summing the model costs thus gives $O(s_b/m^2)$ uniformly in $q,p$.

For the actual count apply the positive upper bin weights of [transfer §§3–4](transfer.md) to the window and the two roughness conditions through $b^{1/3}$. Above this cutoff sieve only $x$ through $X^{3\delta}$ at level $X^{1/10}$, omitting $p$ if necessary. The extra mean is $\ll m/L^2$. The pin at $v$ is valid because its offset has been fixed on each transcript. All CRT rounding is $O(X^{1/10+\kappa+o(1)})$ per $q,p,t$, including the exposed classes and transcripts, by the same bin bound with $k=0$. There are $\le X^{1/2+4\delta+o(1)}$ such parameters. This justifies the total rounding in (18).

There is one harmonic sum to retain carefully: $\sum_{b\le p\le w}1/p$ need not be bounded uniformly in $D$. To obtain (18) use the following extra sieve above $b^{1/3}$. At $v$ keep the avoidances also through $p^{c_3}$ whenever $p^{c_3}>b^{1/3}$, with sufficiently small fixed $0<c_3<1/2$, simultaneously with the stated sieve at $x$. This is still a fixed-dimensional sieve of level $X^{1/10}$ with the larger of the two cutoffs a sufficiently small fixed power of $X$. Omit the two pins. The extra factor in the mean is
$$
 \ll \min(1,m/(\log p)^2)
$$
with constant depending on $c_3$, by Mertens and the $O(L/b^{1/3})$ bound for overlaps. The bound on rounding is unchanged. Now $\sum_{p\ge b}m/(p\log^2p)\ll1$ and $\sum_q1/q\ll1$. This proves (18). $\square$

Consequently the number of such pairs in the selected cuts is $O(n_0 s_b/m)=O(n_0/(LD^2))$. Distinct starts can be assumed more than $s_b$ apart by [Theorem A](legal.md). Together with (13), this will allow contacts to be ignored on a positive interval after a large jump. The argument of (18) does not extend by simply pretending that the window exit is a uniformly chosen site.
