# Two nearby repair failures can have the cost of one

Use the positive shortcut $T(2n)=n$, $T(2n+1)=3n+2$. Write $x\sim y$ for ordinary forward intersection, allowing separate clocks. This is the same relation for the raw map. As in R83, the local comparison at $m$ is between $m$ and $6m+1$. Define

$$
 F_t(m)=[T^i m\ne T^j(6m+1)\text{ for every }0\le i,j\le t],
 \qquad F_\infty(m)=[m\not\sim6m+1].
$$

Let $B$ denote eventual entry to 1 and put $E_g(m)=[g(m)\ne g(6m+1)]$ for an exact binary invariant on positive integers. Then $E_B\le F_\infty\le F_t$. The first inequality need not be assumed an equality. In this note $t$ counts shortcuts.

## 1. A fixed, small offset with exact agreement

For $u\ge0$ put $m=4096u+3649$, $P=243u+217$ and $Q=729u+650=3P-1$. Then

$$
 T^{12}m=T^{12}(m+2)=P,\qquad
 T^{13}(6m+1)=T^{13}(6(m+2)+1)=Q.                 \tag{1}
$$

These four identities, their consequence for arbitrary invariant labels and the equivalence for actual orbit intersection are proved for **all** $u$ in [RepairGrid.lean](RepairGrid.lean). Advancing either orbit by any finite number of steps leaves eventual intersection unchanged. Thus

$$
 F_\infty(m)=F_\infty(m+2)=[P\not\sim Q],\qquad
 E_g(m)=E_g(m+2)=[g(P)\ne g(Q)].
$$

This is an exact statement on an odd residue class. It gives no equality of the two *first* meeting times. No primality assumption is used. In fact the equalities concern every integer in a class, even if there are only finitely many twin primes.

## 2. Sharp count at a logarithmic deadline

Take fixed $0<\delta<1$ and $t=\lfloor\delta\log_2 X\rfloor$. On the integers $X\le u<2X$,

$$
 \sum F_t(4096u+3649)F_t(4096u+3651)
                 \asymp_\delta X/\sqrt{\log X}.                  \tag{2}
$$

The upper bound already holds for the first factor alone. Thus even on a fixed progression a product of two marginal savings would be false. These are actual two-clock tests, not merely absence of a formal certificate. The conclusion uses the paper estimate R87 §2 for the upper bound. The lower bound has a short direct proof.

**Lower bound.** Consider synchronous prefixes of $P,Q$ as functions of $u$. On each residue of length $s$ in bits, the two $s$-step outputs have odd slopes $3^{j_1},3^{j_2}$ in the remaining variable. Their initial exponent difference is 1. Conditional on the exposed bits, the next bit complements both parities. The difference either holds deterministically or changes by a fair sign. One can use a fresh independent sign from a stack at each mismatch and a different independent bit at each hold, since the mismatch decision precedes the next bit. If a simple fair walk from 1 stays positive for its first $t$ changes, the difference stays positive for all of the first $t$ ordinary dates. This has probability $\binom{t}{\lfloor t/2\rfloor}2^{-t}\gg1/\sqrt{t}$ by reflection. Counting residue classes modulo $2^t$ costs $O(2^t)$ in the interval.

On such a surviving residue, a putative early intersection for one of the two comparisons is an affine equation in the remaining variable. The slopes of its sides, with a common power of two suppressed, are $3^a2^{-i}$ and $6\cdot3^b2^{-j}$. Identity requires $j=i+1$. If $i<12$ that identity would propagate to (1), which has unequal slopes. If $i\ge12$, the two forms at the same further date after (1) still have distinct slopes. Hence at most one accidental parameter is lost per residue, comparison and clock pair. The total loss is $O((t+1)^2 2^t)=o(X/\sqrt t)$. This argument covers visits to the known cycle as well.

**Upper bound.** If the affine tails $P,Q$ have fused by synchronous time $t-13$, the two concrete comparisons have met by $t$. The map $u\mapsto P$ preserves uniformity on each binary quotient. The chart $P\mapsto 3P-1$ is nonidentity and compatible. The R85–87 upper bound $O(t^{-1/2})$ for its certificate tail, followed by the same interval count, proves (2). No independence hypothesis is used.

## 3. A finite-test sufficient condition, with explicit exponent

For any specified function $t(X)\ge0$ with finite integer values define the actual double-failure count $N_t(X)$ by the left side of (2) with this deadline. For the reduction below it suffices to work on all large dyadic $X$.

**Criterion.** With paper inputs [F] and [U] in [sources.md](sources.md), ordinary Collatz follows if for some $b>\log_2 3$ one proves

$$
                         N_t(X)\ll X/(\log X)^b .               \tag{3}
$$

For example $b=1.59$ suffices. The estimate uniform in all sufficiently large octaves has **not** been obtained. For any proposed computable deadline (3) tests a finite procedure on a shrinking fraction of an explicit progression. It does not assume knowledge of a single nonterminating input. By (2) and monotonicity, any $t(X)\le\delta\log_2 X$ along arbitrarily large dyadic scales with fixed $\delta<1$ is ruled out for this particular estimate. The bound at longer clocks is open. Choosing a deadline after consulting an eventual-outcome oracle would defeat the purpose.

Here is a quantitative transfer proof. We include the elementary details because a finite book alone does not imply a bounded-cost comparison across every adjacent pair. For an arbitrary exact invariant $g$, let $f(u)=[g(P(u))\ne g(Q(u))]$. By (1), $f(u)$ is bounded by the summand defining $N_t$. Thus (3) implies the same bound for $f$ on $[1,X]$ by geometric summation.

Use the undirected comparison $P(u)\leftrightarrow Q(u)$ as a **formal extra rule**, not an equality of labels. Its normalized ends are distinct and of odd slope. [F], Theorem 1, gives finite collections of paths, one on each of finitely many residue classes above a fixed cutoff, joining $3n+1$ to $3n+2$ and odd $n$ to $3n$. Every extra call along any one path has parameter a positive-slope rational affine function of $n$, integral and injective on the given class. A change at the endpoints forces at least one actual failed call. Hence, up to $X$,

$$
 \sum d(n)+\sum s(n)\ll X/(\log X)^b,\quad
 d(n)=[g(3n+1)\ne g(3n+2)],\quad s(n)=[g(3n)\ne g(n)] .             \tag{4}
$$

Initially the assertion about $s$ is on odd arguments. Use $s(2n)=s(n)$ and sum over powers of two, separating odd parts below $\sqrt X$, to get (4) as stated. All constants may depend on the fixed paths. No control on books varying with the scale is needed.

Put $r_\pm(n)=[g(3n\pm1)\ne g(n)]$. The elementary identities behind the following bounds are included in the Lean file. For $n=2k+1$ one has $r_+(n)=0$ and $r_-(n)=d(k)$. For $k>0$,

$$
 r_+(2k)\le d(3k)+r_+(3k)+s(k),\qquad
 r_-(2k)\le r_-(3k)+s(k).
$$

Indeed the odd steps at $6k\pm1$ give $9k+2,9k-1$, respectively. Iterating at most $J$ times, the $i$th argument is $(3/2)^i n$ on a subset of $2^i\mid n$. For each fixed stage and charge it is injective, and the final unresolved set has size at most $X/2^J$. Hence

$$
 \sum_{n\le X}(r_+(n)+r_-(n))
 \ll X\left(2^{-J}+(3/2)^J(\log X)^{-b}\right).
$$

Take $J=\lfloor b\log_3\log X\rfloor$. By the triangle inequality through $3n+1,3n+2$ the number of adjacent changes up to $X$ is bounded by the sum of $r_+(n)+d(n)+r_-(n+1)$. It is $O(X/(\log X)^{b\log_3 2})$. This explains the exponent threshold. In particular the dyadic proportions of adjacent changes are summable.

**Why summability suffices.** This last step follows the argument of [U], Part I §5. Write $H(N)=\sum_{1\le n\le N} g(n)$ and let $D(N)$ count adjacent changes. For $a=2,3$,

$$
             H(aN)=aH(N)+O(D(3N+3)+1).
$$

For 2 use $g(2n)=g(n)$ and compare each pair to its even representative. For 3 use the representative $3n+2$ in each triple with $0\le n<N$. These representatives have labels $g(2n+1)$, whose sum differs from $H(N)$ by $O(D(2N)+1)$. Endpoint terms cost a constant.

Thus $2^{-j}H(\lfloor2^j x\rfloor)$ converges locally uniformly for $x\ge0$ by summability. Its limit is Lipschitz and scales linearly under both 2 and 3, hence equals $\alpha x$ by density of their multiplicative group. In the dyadic octave of index $k$, propagate every label to its descendants by $n\mapsto2n,2n+1$. The fraction differing from the ancestor in any later octave is at most $\sum_{j\ge k}2^{-j-1}D(2^{j+1})$. Yet descendants of each fixed ancestor in a late octave form an interval with mean tending to $\alpha$. Taking the late octave first and then $k\to\infty$ gives $\min(\alpha,1-\alpha)=0$. By [U], Part II §3, a nonconstant exact invariant has both colors of positive upper density. Thus $g$ is constant. Apply this to $B$, for which $B(1)=1$.

## 4. What was gained

This proof gives a uniform explicit exponent for any **fixed** pair of distinct normalized odd-slope forms to which [F] applies, by replacing $P,Q$ in (4). It uses only the unsigned discrepancy. [U] also treats individual orientations, with an unspecified sufficiently large exponent. The argument here needs no estimate for one orientation alone.

In particular, under Collatz failure the double **eventual** discrepancies of $B$ in (1) exceed $X/(\log X)^b$ by unbounded factors along dyadic scales for every $b>\log_2 3$. Under the same paper inputs (3) is a sufficient bound on **finite** computations. No converse at a prescribed deadline is asserted. The lower bound (2) and the exact coupling (1) are useful independently of any claim about [F] or [U]. See [grids.md](grids.md) for the higher dimensional form.
