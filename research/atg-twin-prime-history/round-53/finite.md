# Finite experiment and certificate boundaries

Run `sh verify.sh` from this directory with Lean 4.33.1 and Python 3.10+ on PATH. The script builds the two earlier modules and the three new modules in a fresh temporary directory with one Lean worker, then reproduces [routing.json](routing.json) byte for byte. See [lean-replay.txt](lean-replay.txt) for a run on Python 3.12.16. There is no native proof evaluation or external primality oracle. The arithmetic estimates for large parameters and information inequalities are paper proofs.

## Selection and coverage

Here $Y=1031$, $X=515Y^2=547424915$. Among nonterminal primes in $(Y,2Y]$ choose the 12 lowest $(\exp Q(q),q)$ in lexicographic order. This is a finite choice by the child histories alone. The maximum selected $\exp Q(q)$ is $49/47$. For each unordered pair $q<r$ enumerate every $1\le b<Y$ with $(b,6)=1$ and $X<p=bqr-2\le 2X$ prime. Such a prime is 5 mod 6, and conversely a row with these sizes and that prime residue has $(b,6)=1$. The only factors larger than $Y$ are $q,r$. There are 388 parents in 65 of the 66 possible cells. The missing pair is $(1783,1847)$.

* [PrimeGraph.lean](PrimeGraph.lean) verifies the stated child list consists of nonterminal primes in the band. It certifies **one** prime parent per occupied cell by trial division in the kernel using the R08 block lemma, and exhausts the missing cell by short divisor witnesses. The graph theorem is an equivalence for every increasing pair from the list.
* [Boundary.lean](Boundary.lean) verifies uniqueness of the increasing pair for a factorization with a small cofactor, and the existence of complete R02 histories including the cofactor, for every occupied cell. [Frontier.lean](Frontier.lean) separately proves the bounds on arbitrary cuts.
* [routing.py](routing.py) is responsible for the ranking, full census and weighted arithmetic. It uses trial division, exact rational multiplication of all occurrence charges (including costs below $b$), and checks the identity for each parent. It tests that each parent has only one owner. These computations, including the following matrix and subset tests, are outside Lean.

The asymptotic marker selection is **not** used in this example. We use all 388 roots with normalized reciprocal law $\nu$, on the 12 children the normalized reciprocal law $\mu$.

## Expansion and a negative control

The code checks $\nu(N(A))^{20}\ge\mu(A)^{16}$ over all $4096$ subsets, with endpoints automatic. Integer intervals of width $10^{-12}$ suffice to certify many comparisons, with exact integer powers used in ambiguous cases. The test with 15 in place of 16 fails already at $\{1783\}$. Thus the least exponent is in $(0.75,0.8]$. By §4 of [the entropy note](entropy.md), 0.8 works for routing **adapted to the input**.

Writing $I(B)$ for parents both of whose selected labels are in $B$, the maximum of $\nu(I(B))/\mu(B)^2$ over nonempty sets is at most 1.082677. Both labels cannot equal 1123, so $\nu(I(\{1123\}))=0$, whereas rejecting even one appearance of that label removes at least 0.232658 of the root mass. This distinguishes two different tests on exactly the same population.

## A fixed kernel for every input

The construction is explicit. Put $u_i=U/q_i$, $v_{ij}=\sum_{p\in F_{ij}} V/p$ for common multiples $U,V$ (products in the script), $s_u=\sum_i u_i$, $s_v=\sum_{i<j}v_{ij}$, $d_i=\sum_{j\ne i}v_{ij}$ and $n=12$. Define

$$
 e_i=2s_v u_i-s_u d_i,\qquad \sum_i e_i=0 .
$$

On a complete graph the skew flow $(e_i-e_j)/n$ into $i$ from $j$ would have row sum $e_i$. Reroute the missing flow in equal shares through the $n-2$ intermediate vertices. Denote the resulting skew array by $F_{ij}$, so the code stores $n(n-2)F_{ij}$ as integers. On each occupied cell use

$$
 w_i=\tfrac12+\frac{F_{ij}}{2s_u v_{ij}},\qquad w_j=1-w_i .
$$

The largest $|2w_i-1|$ is at most 0.825527. The row sums give $E_\nu w_i=\mu_i$ exactly, taking $w_i=0$ off its incidences. Reverse the joint law as in (5) of the entropy note.

The script certifies the following for every real $g$:

$$
 \sum_{i<j}\frac{v_{ij}}{s_v}w_i w_j(g_i-g_j)^2
 \ \ge\ 0.416\sum_{i<j}\mu_i\mu_j(g_i-g_j)^2 .
$$

On the left the weights are those in the corresponding cell. It rounds each left coefficient down to a multiple of $10^{-8}$ and each right coefficient before multiplication by 0.416 up to the same precision. Fixing the last coordinate to zero preserves all differences. The difference of the two resulting quadratic forms on the other 11 coordinates has strictly positive pivots by exact rational Schur complements. This proves the displayed inequality for the unrounded coefficients. No spectral approximation enters.

For $g=\sqrt{P/\mu}$ we have $E_\mu g^2=1$ and $g^2<20$ by the checked bound on $\min\mu$. Put $m_0=E_\mu g\le1$. For $F(v)=v^2\log v^2$ the second derivative is $4\log v+6$ for $v>0$. In Taylor's formula about $m_0$ the coefficient of $(v-m_0)^2$ is bounded above, for $0<v\le\sqrt{20}$, by

$$
 \int_0^1(1-u)\,[6+4\log((1-u)m_0+uv)]\,du
 \le 3+2\log\left(\frac{2m_0+v}{3}\right)
 \le 3+2\log\left(\frac{2+\sqrt{20}}3\right)<5.
$$

This is Jensen for the density $2(1-u)$, and the resulting Taylor inequality extends to $v=0$ by continuity. Averaging and using $F(m_0)\le0$ yields
$D(P\Vert\mu)=E_\mu F(g)\le5\operatorname{Var}_\mu(g)$.
Inequality (8) in the entropy note before its last comparison now gives

$$
 D(PK\Vert\nu)\le (1-0.416/5)D(P\Vert\mu)=0.9168\,D(P\Vert\mu).
$$

This is a certified upper bound for one fixed kernel. The grid exponent 0.8 above does not certify this same kernel. Finally, using uniform choice of a sibling instead of the corrected weights gives $m_i=d_i/(2s_v)$, $S(i,j)=v_{ij}/d_i$ for $i\ne j$, $S(i,i)=0$. The bound $2\max_i\chi^2(S(i,\cdot)\Vert m)\le0.694717$ in the output certifies (4) of the entropy note with that coefficient, relative to $m$.
