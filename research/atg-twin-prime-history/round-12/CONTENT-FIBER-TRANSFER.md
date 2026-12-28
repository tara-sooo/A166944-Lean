# A one-root divisor-mass transfer to actual full-trace fibres

This is a deterministic population transfer, not a new estimate for twin-prime
supply. It uses the actual upper content of each root, not a chosen palette of
inserted colours. No two-prime asymptotic or correlation of the prime events is
required in the transfer. Definitions and the full-trace characterization are
those of R07--R09 and the one-root content note.

Let $Q=6^n$, $B=2^{Q^2}$, $L=\log B$,
$\mathcal P_B=\{p\in(B/2,B]:p\equiv23\pmod {30},\ p\ \text{prime}\}$.
Write $D(p)=p+2$, $E(p)=\gcd(D(p),M(p))$, with $E(p)$ supported
exactly on the true upper-prime set $\mathcal U$. Choose
$Y=B^\sigma$, $0<\sigma<\tau<5/12$. Define the unnormalised positive
divisor-incidence mass
$$
 F_Y=\sum_{p\in\mathcal P_B}
       \sum_{\substack{d\mid E(p)\\d\le Y}}d.
\tag{1}
$$
One can equivalently use the weights $\varphi(d)$ throughout the
transfer, since $\varphi(d)\le d$.

## Actual full-trace cells

For each incidence $(p,d)$ in (1), form its label
$$
 (j, a, D_{\rm leaf}(p), p\bmod Q, i(p)),
 \quad 2^j\le d<2^{j+1},\quad a=(p+2)/d,
$$
where $D_{\rm leaf}(p)$ is the existing leaf degree of the physical prime
history. The index $i(p)$ partitions the physical interval $(B/2,B]$
into intervals of length at most $B/(16Q)$. There are $O(Q)$ such bins.
The degree bound $D_{\rm leaf}(p)=O(L)$ is uniform even without finitely
many colours.

Different incidences in one cell have different primes, because $a$ is
fixed and $d=(p+2)/a$. All these primes have the same degree and the same
residue modulo $Q$. For two of them $p<q$, one has
$Q(q-p)\le B/16<p$. Their physical common factor is
$g=a\gcd(d_p,d_q)>1$ for large $B$; both reduced factors
$b=d_p/\gcd(d_p,d_q)$, $c=d_q/\gcd(d_p,d_q)$ are supported on actual
upper primes, and the degree condition makes their residual multiplicities
equal. The full-trace characterization in R07--R08 therefore applies
exactly. The reduced ratio has numerator and denominator at most
$Y<B^\tau$, as required. (Our argument counts occurrences of whole real
roots, not copies of a prime generated from a model.)

In shell $2^j=T\le Y$, the common $a$ has at most $O(B/T)$ possible
values. Thus there are $O(BLQ^2/T)=O(BL^2/T)$ possible cells in that shell.
Every cell of size less than $K$ contains $d$-weight less than $2TK$.
Summing over the $O(1+\log Y)$ shells gives the uniform bound
$$
 \boxed{\quad
 \sum_{\substack{(p,d)\ {\rm in\ cells\ of\ size}<K}}d
       \ll K BL^2(1+\log Y)\ll K BL^3 .
 \quad} \tag{2}
$$
The same bound holds for the $\varphi(d)$-weight. In particular, if
$F_Y/(BL^3)\to\infty$, at least half the weight belongs to cells of size
$$
 K\gg F_Y/(BL^3),
\tag{3}
$$
by choosing the absolute implied constant small enough. An arbitrary
physical prime in one such cell has at least $K-1$ other true primes
satisfying *all* of the exact pair conditions. The primes in a cell lie in
one fibre of the true map
$R(p)=(p+2)/E(p)$ (for roots, as opposed to the underlying multiplicative
map $\widetilde R(m)=m/\gcd(m,M(m))$), because
$R(p)=\widetilde R(a)\widetilde R(d)=\widetilde R(a)$.

This is a transfer from a one-root observable directly to true multi-root
fibres. It does not assert that arbitrary pairings of distinct populated
cells are legal. It also does not assert fixed positive pairwise separation
of all the **anchored** reduced denominators.

## Relation with the capped one-root content

For the totient weight, on $E(p)\le Y$, the inner sum in (1) equals $E(p)$
exactly by $\sum_{d\mid E}\varphi(d)=E$. On $E(p)>Y$, it is at most $E(p)$;
it need not dominate the capped weight $Y$: a prime colour bigger than
$Y$ supplies no nontrivial divisor in the sum. Thus one must use the
actual truncated divisor observable, or the uncapped mass restricted to
$E\le Y$, rather than substitute a pointwise cap comparison without
proof.

Nevertheless the established positive one-root AP law for each fixed finite
subset $S\subset\mathcal U$, $|S|=r$, gives
$$
 \sum_p\sum_{\substack{d\mid E(p)\\d\le Y}}\varphi(d)
 \gg_S B L^{r-1}.
\tag{4}
$$
Indeed retain only $S$-supported $d\le Y$; the weight $\varphi(d)$
cancels the AP density, uniformly for the fixed smooth moduli. The number of
such $d$ is $\asymp_S L^r$. Since this fixed set avoids the moving
exceptional prime eventually, this is a direct consequence of
the previous one-root law, not an additional simultaneous-prime theorem.
Equations (2)--(4) give actual full-trace cells of size
$\gg_S L^{r-4}$ whenever $r\ge5$. Under finite colours these
logarithmic growth exponents are compatible with the fixed-palette ceiling;
infinite colours make them unbounded by taking successively larger fixed
$S$. An unbounded sequence of logarithmic growth exponents of the maximal
size of one of the actual cells in (2) is therefore equivalent to infinite
colours: if there are only $r$ colours, every cell contains at most
$O_{\mathcal U}(L^{r-1})$ supported divisors in one factor-two shell,
by fixing $r-1$ exponents and counting possibilities for the last.
There is no unconditional unbounded-exponent lower bound here.

## Incidence weight versus distinct physical pivots

The half-weight assertion is a statement about **incidences**. Although
a prime appears at most once in any one cell, it can appear in many
different cells (one for each permitted divisor). Let
$$
 \mathcal G=\{p\in\mathcal P_B:\text{some incidence }(p,d)
                   \text{ is in a cell of size }\ge K\},\qquad
 D_Y=\max_{p\in\mathcal P_B}\#\{d:d\mid E(p),\ d\le Y\}.
$$
Then, for the threshold from (3),
$$
 \tfrac12 F_Y
 \le \sum_{p\in\mathcal G}\sum_{\substack{d\mid E(p)\\d\le Y}}d
 \le D_Y\sum_{p\in\mathcal G}\min(E(p),Y)
 \le D_Y Y\,|\mathcal G|.
\tag{5}
$$
Thus $|\mathcal G|\ge F_Y/(2YD_Y)$. Unconditionally
$D_Y\le\max_{m\le B+2}\tau(m)=B^{o(1)}$, where $\tau(m)$ is the
divisor function. One may not simply count all incidences as distinct
pivots. With a fixed full palette of $r$ colours, a factor-two shell has
$O_\mathcal U((1+\log Y)^{r-1})$ supported divisors; geometric shell
summation bounds the inner $d$-weight of any prime by
$O_\mathcal U(Y(1+\log Y)^{r-1})$, improving (5) in this finite case.

A second form makes the one-row nature particularly literal: restrict
(1) from the outset to $E(p)\le Y$ and use just $d=E(p)$ at each such
prime, with weight $E(p)$. The same number-of-cells argument then gives
(2)--(3) for this restricted mass, and there is **no repeated charge
of any physical prime**, across any cells. In the finite-palette case,
the exact one-root main term for $E\le Y$ supplies the same
$\asymp_\mathcal U B L^{r-1}$ restricted mass, so at least half that
single-row mass belongs to actual full-trace cells of size
$\gg_\mathcal U L^{r-4}$. The [full-content law (1a)](true-residual-fibre-transfer.md) also supplies a lower bound for this restricted mass on an infinite palette: keep any fixed set of r colours and use every distinct supported D≤Y. That law counts exact E=D with at least a fixed positive multiple of B/(D L) roots, even when unlisted colours exist; hence the single-row restricted mass is at least a constant times B L^(r−1), and the same lower fibre size follows. This last argument does not produce a new colour.

None of these statements guarantees a fixed positive separation of the
anchored reduced denominators: distinct partners can have a common reduced
denominator but different numerators. The gain here is an exact
population-level implication from one-root mass to genuinely full-trace,
equal-degree large fibres, with its full repeated-incidence cost exposed.
