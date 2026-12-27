# How many traces identify a nonterminal prime?

Paper proof. The prime input for the main theorem here is Maynard's cluster theorem. Neither Hughes's theorem nor the extraction estimates are needed. All ranks and spans in the main statements are over $\mathbb Q$.

## 1. What is measured

For primes $p\ge5$ set $e(p)=\pm1$ equal to $p\bmod 6$, $D(p)=p-2e(p)$. Take the [actual prime genealogy](../round-03/signed-transfer.md). Stop at either member of a twin pair when $D(p)$ is prime, recording the upper member $u$. Otherwise descend to the prime factors of $D(p)$ with multiplicity. These are smaller primes at least 5. Let $\mathcal U$ be all such upper primes $u\ge7$, including 7. Omitting the pair $(3,5)$ has no bearing on infinitude.

Write $\Phi(p)$ for the vector of multiplicities of these terminal labels, $d(p)=\sum_u\Phi_u(p)$ and $M(p)=\prod u^{\Phi_u(p)}$. One may index the rows by **all** prime coordinates via $\Phi_\ell(p)=v_\ell(M(p))$. No list of the eventual support is required to compute a window.

Use the [Round 03 pencil](../round-03/seven-traces.md) with $G_p(z)=\det(I-zH_p)$, $F_j(p)=\operatorname{tr}(H_p^j)=-j[z^j]\log G_p(z)$. Extend $G$ multiplicatively and $\Phi,d,F_j$ completely additively on positive integers coprime to 6. Define $\Psi_K=(\Phi,F_1,\ldots,F_K)$. Then

$$
G_u=1,\qquad G_{u-2}=1-2z/u,\qquad
G_p=G_{D(p)}+2e(p)z^{d(p)}/M(p)\quad(D(p)\text{ composite}).
$$

Consequently, for a nonterminal root with $d(p)>K$,

$$
\Psi_K(p)=\Psi_K(D(p)). \tag{1}
$$

This follows in $\mathbb Q[[z]]$ since the constant term is 1. We use the unnormalised counts in differences. Multiplying each row by $1/\log p$ and each column by $\log u$ preserves the ordinary rank over $\mathbb R$ but need not preserve the affine statements.

Fix $0<\rho\le1$. Keep just the primes in $(X,(1+\rho)X]$ with **composite** $D(p)$ and $p\equiv5\bmod6$. The sign $p\equiv1\bmod6$ works separately. Write $L=\log X$ and $H=\log L$.

For a fibre $Y$ of the retained roots with common $(d,F_1,\ldots,F_{d-1})$ let $V_Y$ be the span of their pairwise $\Phi$ differences. Let $R_X$ be the maximum dimension of $V_Y$ (empty maximum 0) and $P_X$ the ordinary rank of the retained $\Phi$ matrix.

**Sharp cutoff.** If $\#\mathcal U=R<\infty$, then eventually $R_X=R-1$ and $P_X=R$. If $\mathcal U$ is infinite, both ranks tend to infinity. This remains true after restricting the rows to $d(p)\ge H$. In contrast, including **one more trace** $F_d$ makes every fibre a singleton, for every window and any number of twin primes.

The recovery proof starts with existing colours. It gives no unbounded lower bound independent of those colours. Its point is that even with all the traces short of the identifying one, ordinary and affine rank on nonterminal primes still detect the infinitude question.

## 2. Why the last trace identifies the root

The degree of $G_p$ is at most $d$. The first $d$ traces determine it by the logarithmic derivative and constant term 1. At $z=1$ we get $G_p(1)=p/M(p)$, since the unnormalised matrix has determinant $p$. No nonterminal prime is an upper terminal, so the fraction is reduced and its numerator recovers $p$. Equivalently, equality for distinct $p,q$ would imply $p\mid qM(p)$, impossible. [TraceCutoff.lean](TraceCutoff.lean) checks the Newton implication through evaluation and the nondivisibility contradiction, with these arithmetic inputs explicit.

The main task is to obtain independent differences at order $d-1$ in the **same** window. Keeping the product of all upper leaves fixed would preclude this. Instead we will keep their number fixed and their products close.

## 3. Integer changes of basis for close products

Fix $s\ge2$ and distinct existing colours $u_0,\ldots,u_s$. There are at least three colours, 7, 13 and 19. Write $\lambda=(\log(u_j/u_0))_{1\le j\le s}$ as a row vector. Its entries are rationally independent by unique factorisation.

For every $\epsilon>0$ there is $B\in\mathrm{GL}_s(\mathbb Z)$ with $\|\lambda B\|_\infty<\epsilon$. Indeed, change signs and swap the first two columns as needed, and perform the Euclidean algorithm on the first two positive entries by integer column subtractions and swaps. The algorithm never terminates since their ratio is irrational. After at most two divisions the larger entry falls by at least a factor two (if the smaller is more than half the larger, the next remainder is less than half). Eventually both entries are below $\epsilon$. Subtract integer multiples of the first column from each other column beyond the second, reducing its entry in absolute value below $\epsilon$. All operations are unimodular.

Fix $m=2s+1$, and take $k=k_m\ge m$ from [Maynard, *Dense clusters of primes in subsets*, published Theorem 3.4](https://compositio.nl/Content/prize2018_maynard.pdf#page=5) with the theorem's parameter $1/100$. For $0\le i<k$ put
$$
z_i=(i,i^2,\ldots,i^s)^{\mathsf T},\qquad w_i=B z_i.
$$
Choose $\epsilon$ so small that $2\epsilon\sum_{j=1}^s k^j<\log(1+\rho/8)$. Set $n_{ij}=b_j+(w_i)_j$ for $1\le j\le s$, with fixed integer offsets $b_j$ making all these numbers nonnegative. Take $D_0> \max_i\sum_{j=1}^s n_{ij}$ integral and $n_{i0}=D_0-\sum_{j=1}^s n_{ij}$. The products
$$
A_i=\prod_{j=0}^s u_j^{n_{ij}}
$$
are distinct by invertibility and unique factorisation, are $1\bmod6$, and consist of $D_0$ upper primes with multiplicity. We have $\log(A_i/A_{i'})=\lambda B(z_i-z_{i'})$, so
$\max A_i/\min A_i < 1+\rho/8$. These integers may be huge but are fixed independently of $X$.

For an exact small check with $(u_0,u_1,u_2)=(7,13,19)$, [replay.py](replay.py) takes the two columns $(321,-199)$ and $(-50,31)$. Their determinant is 1. On indices 0 through 4 the translated products have degree 514 and largest-to-smallest ratio below $9/8$, verified by integer comparison. This checks the arithmetic of the construction for five indices only.

## 4. Clusters up to the penultimate trace

Put $N=\lceil H\rceil$, $b_i'=7^N A_i$, $B_0=\min_i b_i'$. Take $a=6n+1$ with
$$
(1+\rho/4)X/B_0\le a\le(1+\rho/2)X/B_0.
$$
The parameter interval $[x,x+y]$ has $y\asymp_\rho x\asymp_\rho X/B_0$, $x^{7/12+1/100}\le y\le x$ eventually. Consider the distinct forms $p_i(n)=b_i'(6n+1)-2$. Their outputs lie in the required window since $(1+\rho/8)(1+\rho/2)<1+\rho$. The slopes are $O(L^{\log 7})\ll(\log x)^{100}$ and the positive intercepts are $\ll x$. For 2 and 3 all outputs are units. For any other prime set $6n+1\equiv0$ to avoid all roots. Thus the family is admissible. The cited theorem gives $\gg X/(B_0 L^k)$ parameters with at least $m$ primes. No prescribed pair of indices has been selected. For the opposite sign use $5 b_i'(6n+1)+2$, replace $B_0$ by $5B_0$ in the interval and include 5 in the common cofactor. The same admissibility check applies.

Call the common cofactor $a'$ (either $a$ or $5a$). On every success $D(p_i)=a'b_i'$ is composite. Since $G_{b_i'}=1$, all successful roots for a given $n$ satisfy
$$
d=d(a')+N+D_0,\qquad
G_{p_i}(z)=G_{a'}(z)+2e(p_i)z^d/(M(a') b_i').
$$
In particular $d\ge H$, the traces through $d-1$ agree **exactly**, and the $d$-th traces differ pairwise by the Newton identity since the $b_i'$ are distinct. The common traces need not be small. A given prime can occur for at most $k$ parameters. Greedy selection loses at most $k^2$ parameters per cluster, yielding $\gg X/L^{k+2}$ pairwise disjoint clusters. For fixed $s$ and these fixed colours the conclusion thus survives deletion of $o(X/L^{k+2})$ rows.

## 5. Two bases from arbitrary successes

Pick a pivot $i_0$ and any $s$ other successful indices $i_1,\ldots,i_s$. Project the differences from the pivot onto $u_1,\ldots,u_s$. The columns are $B(z_{i_a}-z_{i_0})$. Subtracting the pivot column of the ordinary Vandermonde matrix and expanding the row of ones gives
$$
\det\left[B(z_{i_a}-z_{i_0})\right]_{a=1}^s=
\det(B)\prod_{0\le a<b\le s}(i_b-i_a)\ne0 .
$$
It is a unit at each prime $\ell\ge k$. The $2s$ successes apart from the pivot supply two disjoint groups of $s$, each a basis of the same $s$-dimensional difference space on these colours. Thus $R_X\ge s$, and $P_X\ge s+1$ by adding back the pivot, whose coordinates sum to $d>0$.

For finite $R$ all differences in a fibre lie in the coordinate-sum-zero hyperplane of dimension $R-1$. Take $s=R-1$. Otherwise fix each target $s$ first, then let $X$ increase. There is no uniform estimate here for growing $s$. This also yields the same eventual ranks or divergence with any fixed trace cutoff in place of $d-1$, since $d\ge H$ on our clusters.

The [tensor comparison](shared-root-tensor.md) uses both bases. For individual axes at the cost of relaxing the equal-degree requirement, see [balancing.md](balancing.md). [The reverse construction](trace-fibres.md) tests how much the counts alone know about the traces.
