# Typical external predecessor marks preserve the same signed Chen comparison

## 1. Exact task and statement

The root variable is $m\in[x/2,x-2]$, its actual neighbor is $N=m+2$, $L=\log x$, $H=\log L$, and $S_*=\Pi_2 x/L^2$. Use the literal squarefree Chen weight $W_x(N)$ of R117, including the special three-prime term. This note does not alter the weight and does **not** prove the remaining signed comparison.

Use either of these two positive measures, both supported on $P^-(N)\ge x^{1/8}$:
- true: $(\log m/L)\mathbf1_{m\ {\rm prime}}$;
- ordinary parent model: $(\log m/L)\mathbf1_{P^-(m)>w}/(L V_0(w))$, $w=L^A$ for any fixed $A>0$, $V_0(w)=\prod_{\ell\le w}(1-1/\ell)$.

The indicator imposing the common support is implicit in each measure. It is not necessary to impose squarefreeness until defining the test. Let $\sigma$ denote either measure and count sums on the stated half-slab. For a fixed number $k$ choose pairwise disjoint prime bands
$$
 I_j=[\exp(L^{a_j}),\exp(L^{b_j})],\qquad 0<a_j<b_j<1.
$$
Define $h_j=\sum_{r\in I_j}1/r=(b_j-a_j)H+O(1)$ and $V_j(m)=\#\{r\in I_j:r\mid m-1\}$ (all sums over $r$ here are prime sums). Then **for any actual test $|F_x(m)|\le1$, uniformly including signed tests**,
$$
 \left|\sum_m\sigma(m)F_x(m)\left(1-\prod_{j=1}^{k}\frac{V_j(m)}{h_j}\right)\right|
 \ll_{a,b,k,A} S_* H^{-1/2}. \tag{1}
$$
The unsigned total of either measure is $O(S_*)$; this theorem does not assert a total or a moment asymptotic on a new rare subcohort. It estimates the error at the full original absolute scale. It cannot be invoked as a relative result on an arbitrarily thinner selected set.

## 2. Three-residue upper bound on each actual progression

Fix one band $I$, $h=\sum_{r\in I}1/r$, a squarefree product $d$ of $j\le 2h+O(1)$ distinct primes from it, and the actual progression $m\equiv1\bmod d$. Then $d\le\exp(O(HL^{b}))=x^{o(1)}$. Uniformly in those choices,
$$
 \sum_{m\equiv1(d)}\sigma(m)\ll S_*/d,\qquad
 \sum_{\substack{m\equiv1(d)\\ r\nmid m-1\ (r\in I,\ r\nmid d)}}\sigma(m)
 \ll (S_*/d)e^{-h}. \tag{2}
$$
The first bound also holds for products formed from finitely many such bands, with the same size constraint on $\log d$.

Here are details of the elementary positive sieve used for both claims. To upper bound the true sequence use $U=x^{1/1000}$ and forbid the two residues $m=0,-2\bmod\ell$ for all primes $\ell\le U$ (one at $2$). For the model only the residue $-2$ is forbidden above $w$; below $w$ both are forbidden. The model multiplier is at most $1/(L V_0(w))$. For the second estimate forbid $m=1\bmod\ell$ for $\ell\in I\setminus\{r:r\mid d\}$. Those primes are all $>w,3$ and $<U$ for large $x$. For $\ell\mid d$ the two base conditions are already satisfied: $m=1$ and $N=3\bmod\ell$ with $\ell>3$. For the remaining primes the progression substitution $m=1+d t$ is invertible. Thus each forbidden class count $\nu(\ell)\le3$ is strictly below $\ell$.

For clarity, the fixed-dimensional Selberg upper is uniform even though the band and $d$ vary. With $Z=x^{1/25}$, the positive denominator of the usual Selberg square is the sum, over squarefree $s\le Z$ supported at these primes, of $\prod_{\ell\mid s}\nu(\ell)/(\ell-\nu(\ell))$. Removing $s\le Z$ gives the inverse full product. Under this product distribution, $\mathbb E\log s\le\sum_{\ell\le U}3\log\ell/\ell=(3+o(1))\log U$, so Markov leaves a fixed proportion at $s\le Z$. The sieve upper is therefore $\ll (x/d)\prod(1-\nu(\ell)/\ell)+Z^2 L^{O(1)}$. Indeed there are exactly the CRT product number of residue classes per squarefree modulus, each with counting error at most one; the Selberg coefficients at $u\le Z$ are bounded by $\prod_{\ell\mid u}(1-\nu(\ell)/\ell)^{-1}\ll L^{O(1)}$, and summing divisor weights for the lcm up to $Z^2$ costs a fixed log power. The remainder is absorbed by the positive main upper even when the third residue is imposed: $d=x^{o(1)}$ and the product is at least an inverse fixed power of $L$.

In the true case the ordinary two-residue product is $\asymp L^{-2}$. In the model the base product is $\asymp (L\log w)^{-1}$ and the multiplier is $\asymp(\log w)/L$. At $\ell\mid d$ omission changes either base product by $1+o(1)$ uniformly, since $j\ll H$ and all such primes exceed $\exp(L^a)$. Over $I\setminus d$ the third root has ratio $1-1/(\ell-2)$ for true roots and $1-1/(\ell-1)$ in the model. The log of the product is $-h+o(1)$ for each, uniformly in $d$. This proves (2) without a lower sieve or a joint-model independence premise.

## 3. Concentration without assuming a prime-factor probability law

For $j\le h$, (2) applied to the *exact* distinct factor set of size $j$ gives
$$
 \sum_{V=j}\sigma(m)\ll S_* e^{-h}\frac{h^j}{j!}. \tag{3}
$$
For $j\le h$ the first half of (2), with no absence conditions at all, gives
$$
 \sum_m\sigma(m){V(m)\choose j}\ll S_*\frac{h^j}{j!}. \tag{4}
$$
The implied constants are uniform in $j$, including growing $j$ in the stated ranges: the prime factors of $d$ are all large and there are no redundant orderings. For $\sqrt h\le t\le h$ the lower tail is at most $C S_*\exp(-ct^2/h)$ by summing (3) and the elementary Poisson Chernoff bound. For the upper tail $V\ge h+t$ use $j=\lfloor t/2\rfloor$ in (4); the ratio of $h^j$ to the descending product of the first $j$ integers starting from $\lceil h+t\rceil$ is $\le [h/(h+t/2)]^j\le \exp(-ct^2/h)$. In particular $\sum_{V>2h}\sigma\ll S_*e^{-c h}$.

Fixed joint moments $\sum\sigma\prod V_i^{c_i}\ll_{k,c}S_*\prod(1+h_i)^{c_i}$ follow by expanding into factorial moments and applying the first bound (2) to the product of all fixed chosen primes; distinct bands make the product unambiguous. Integrating the two tails up to $t=h$, and bounding the remainder $V>2h$ by Cauchy with the fixed fourth moment, proves $\sum \sigma|V-h|^2\ll S_* h$. Telescope the product $\prod(V_j/h_j)-1$ and apply Cauchy with the fixed mixed moments to each summand. This yields (1), with no independence between the test and the counts.

## 4. A legal actual marked version of the missing sign

Apply (1) with $F_x(m)=\mu(m+2)W_x(m+2)$ divided by a fixed absolute constant (the rough support allows at most eight prime factors); also with $W_x$ alone. After expanding the product of distinct-band counts, the signed true-minus-model difference can, at $O(S_*/\sqrt H)$ absolute cost, be replaced by
$$
 \frac{1}{\prod h_j}\sum_{r_1\in I_1,\ldots,r_k\in I_k}
 \sum_{\substack{x/2\le 1+d t\le x-2\\ d=r_1\cdots r_k}}
 \frac{\log(1+d t)}{L}
 \left[\mathbf1_{\{1+d t\ {\rm prime}\}}-
 \frac{\mathbf1_{\{P^-(1+d t)>w\}}}{L V_0(w)}\right]
 \mu(3+d t)W_x(3+d t). \tag{5}
$$
The original weight $W_x$ already imposes the common rough/squarefree support. The inner sum is over genuine integers $t$; both affine forms have their literal values. The equality is an absolute-error statement, not an assumed main term for a single tuple. The scale per chosen progression is at most a constant times $S_*/d$, by (2). No conditioning on a special rare profile is needed for the averaged identity. The growing number of eligible marks produces the needed normalization by the *same* $\prod h_j$ on the two sides.

In particular the recently isolated fixed allowance $O(10^{-2} S_*)$ for the signed transfer is large enough to absorb (1) at sufficiently large $x$. The construction gives an actual contact point between predecessor mark/switch methods and the unweighted S0 scalar. It does **not** transfer a theorem for marks on $N$: all the primes $r_j$ divide $m-1$, whereas $N\equiv3\bmod d$. In general $\mu(3+dt)$ is not a product of a factor depending only on $d$ and one depending only on $t$. Neither BFI applied to the unsigned root nor pointwise fixed-$d$ log savings control the sum in (5). We have removed the loss from introducing these external marks; we have not evaluated the remaining signed correlation, generated new twin pairs, or inferred anything about convergence of ordinary Collatz.