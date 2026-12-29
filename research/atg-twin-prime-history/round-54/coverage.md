# Simultaneous visits up to the exponent allowed by the tree size

Let $L=\log X$, $H=\log L$. Count literal prime calls, including the starting vertex, in the genuinely stopped tree of a prime $p\in(X,2X]$. Its nonterminal children are the prime factors of $D(p)=p-2e(p)$ with multiplicity, $e(p)=\pm1$ according to $p\bmod6$. A terminal has no child. Use two choices of tree.

| Tree | Exponent $\beta$ | Depth constant $d_\beta$ | Inputs for this note |
| --- | --- | --- | --- |
| Keep only $q\le\sqrt p$ at every edge | $\beta_* 2^{\beta_*}=1$ | $(\log 2+1/\beta_*)^{-1}$ | Classical PNT, Siegel–Walfisz, BV, BT and upper sieves |
| Full | $1$ | $1$ | Also the R21 relative comparison from Hughes |

Here $\beta=\beta_*\simeq0.64119$ in the first line. Write $N_t(p;h)$ for occurrences of $t$ in the chosen tree at depth at most $h$. The first tree is contained in [R40's tree](../round-40/complete-shallow-terminal-tree-size.md) with all leaves genuine, so every lower in that line holds there, too.

**Paper theorem.** Fix $0<c<\beta$, $0<\epsilon<\beta-c$ and $\eta>0$. For some $\delta>0$, outside a **single** set of primes of proportion $O(L^{-\delta})$,

$$
 \boxed{\quad N_t(p;(d_\beta+\eta)H)
             \ \ge\ L^{\beta-\epsilon}/t
            \qquad\text{for every prime }5\le t\le L^c .\quad}     \tag{1}
$$

The same assertion holds uniformly inside **each** of the original or forced [prefixes](prefixes.md), counting only paths that first enter the remaining cofactor $n=b/M$ by a prime child with log-height between two fixed powers of $L$ strictly below 1. For this extension we need the prefix length and lower count there. For ordinary prime dyads, the classical line has no dependence on the other R54 notes or on Hughes. The probability can use counting, reciprocal weights or log weights.

In the full tree, for ordinary prime dyads, [R34](../round-34/support-to-quantitative-visit-weight.md) also gives the following refinement when the depth limit is removed. For **any** fixed $\sigma>0$, on one set of the same type, with $c<1$,

$$
         N_t(p;\infty)\gg L/t^{1+\sigma},\qquad
         h_t(p)\gg (\log t)/t^{1+\sigma}
                   \quad(5\le t\le L^c,\ t\text{ prime}).        \tag{2}
$$

Here $h_t$ is the actual size-biased hitting probability. This refinement uses the extra inputs of R34. The two depth constants in (1) are sufficient, with no assertion that smaller constants are impossible.

The point about quantifiers is that [R34](../round-34/support-to-quantitative-visit-weight.md) and [R39](../round-39/classical-shallow-halving-tree-multiplicity.md) gave **all** labels up to exponents $1/2$ and $\beta_* /(1+\beta_*)$ respectively, with larger ranges for **most** labels. We will pay for a shortage of branches just once, before taking a union over labels. A fixed number of bad branches for the *same* label can then be charged to one actual product of distinct divisors. The finite symmetric-sum and union inequalities are checked in [Amplification.lean](Amplification.lean), as described in [finite §1](finite.md).

## 1. Multiplicity of a single label with constant success probability

Here and below all constants may depend on the fixed slacks. Use $I_u=(e^u,2e^u]\cap\mathbb P$, $Z_u=\sum_{p\in I_u}1/p\sim(\log2)/u$, $\pi_u(p)=1/(pZ_u)$. Let $\Theta=1/2$ or $1$ according to the table. Choose $s<\beta$ close to $\beta$, $0<a<\theta<\Theta$, with $a$ small and $\theta$ close to $\Theta$. Write $h=\log 2$ and

$$
 \mathcal J_u=\{v=u-jh:j\ge1,\ au\le v\le\theta u\},\qquad
 S_u(z)=\sum_{v\in\mathcal J_u}Z_v(v/u)^z
              \longrightarrow S(z)=\int_a^\theta r^{z-1}\,dr .
$$

Require $S(s)>1$, possible since $\Theta^\beta/\beta=1$. Also require

$$
                 -S'(s)/S(s)>1/(d_\beta+\eta/2).
$$

This is possible simultaneously by continuity, since at the limiting parameters the left side is $\log(1/\Theta)+1/\beta$. All cuts are now fixed. The grid can be translated freely.

Here are the only estimates for genuine divisors we need. Let $z(q)\ge0$ on the selected dyads be bounded by a fixed power of $u$, and let $A_z(p)=\sum_{q\mid D(p)} z(q)$ there, counting each prime only once. Put $M_i=\sum_q z(q)^i/q$. Then

$$
 \begin{split}
 E_{\pi_u} A_z &=(1+O(u^{-\tau}))M_1+O_A(u^{-A}),\\
 E_{\pi_u} A_z^2 &\le(1+o(1))M_2+C M_1^2+O_A(u^{-A})           \tag{3}
 \end{split}
$$

for some $\tau>0$ and arbitrary fixed $A$. For the full case these are (1)–(2) of [the two-child estimate](two-children.md), padding to a larger symmetric range by zeros. For the classical case use Bombieri–Vinogradov with moduli $6q$ in the two signs, also for $z^2$. The largest modulus is $O(e^{\theta u})$ with $\theta<1/2$, and the main weight $1/(q-1)$ differs from $1/q$ by relative $O(e^{-au})$. Partial summation on the prime dyad transfers the maximal progression errors to $\pi_u$. Polynomial factors are absorbed by increasing the log saving. For distinct $q,r$ the modulus $6qr\le24e^{2\theta u}$ is below $e^u$ by a fixed power. Brun–Titchmarsh gives an upper $O_\theta(1/(qr))$ for the two allowed classes together. Positivity gives (3) without a signed pair comparison. Every tested divisor gives a genuine edge, and in the classical case is below $\sqrt p$.

Fix a small $\zeta>0$, $U_0=L^\zeta$, and one actual $5\le t\le L^c$. Define a nonnegative score at height $aU_0\le u\le L$ by

$$
 B_u(p)=
 \begin{cases}
 (t-1)\mathbf1_{t\mid D(p)} & u<U_0,\\
 \displaystyle\sum_{v\in\mathcal J_u}
    \frac{(v/u)^s}{S_u(s)}
      \sum_{q\in I_v,\ q\mid D(p)} B_v(q) & u\ge U_0 .
 \end{cases}                                                   \tag{4}
$$

At the bottom $t$ is smaller than $\sqrt p$ and the divisor is proper. At every other step there are $O_a(1)$ children in use and at most $O_\theta(\log L)$ steps. Thus all scores are polynomially bounded in $L$ and also in the current $u$. Siegel–Walfisz at the bottom applies uniformly to $6t$, giving mean $1+O_A(L^{-A})$ and second moment $O(t)$. The first part of (3) and the exact normalization of the main term imply

$$
               E_{\pi_u}B_u=1+o(1)
$$

uniformly. Indeed the propagated means are convex combinations up to relative $O(U_0^{-\tau})$ and arbitrary additive savings per step, over $O(\log L)$ steps.

We claim

$$
            E_{\pi_u} B_u^2\ll 1+t(U_0/u)^s.                    \tag{5}
$$

The squared first-moment term of (3) is bounded. Insert the proposed bound multiplied by a constant into the diagonal term. The coefficients of the constant and the decaying term are respectively

$$
 (1+o(1))\,S_u(2s)/S_u(s)^2,\qquad (1+o(1))/S_u(s).
$$

Both are strictly below one uniformly at large $L$, since $S(2s)<S(s)$ and $S(s)>1$. Taking a sufficiently large constant closes the induction from the base. This is where the square estimate retains the exponent of the first moment.

## 2. What one unit of score certifies

Each path contributing to (4) has weight at most $t(U_0/u)^s$. Indeed the powers telescope to the bottom log-height, every normalizer exceeds one, and the last factor is $t-1$. Choose one literal occurrence for each distinct divisor at every vertex. Distinct paths in (4) now specify distinct genuine occurrences, even if their numerical labels later agree.

Long paths can be removed. Let $m=\lfloor(d_\beta+\eta/2)H\rfloor$. Score of depth greater than $m$ (including the last edge to $t$) has taken at least $m$ recursive steps. To bound its expectation, replace $(v/u)^s$ in the first $m$ such steps by $(v/u)^{s+\lambda}$, with the same denominator, and set the score to zero on reaching the base before step $m$. The original contribution is bounded by $(L/(aU_0))^\lambda$ times this modified score, by telescoping. By the first part of (3), the expectation of the latter is at most

$$
       O(1)\left(S(s+\lambda)/S(s)+o(1)\right)^m+O_A(L^{-A}).
$$

For example start with the uniform mean bound on the remaining $B$, then take one supremum per step over the parent heights. Modified scores are no larger than (4). For sufficiently small fixed $\lambda>0$,
$\lambda+(d_\beta+\eta/2)\log(S(s+\lambda)/S(s))<0$
by the derivative condition. Thus the removed expectation is $o(1)$.

Choose fixed $0<r_0<r_1<r_2<r_3<1$ near 1, and $\zeta$ sufficiently small, so that

$$
                 s(r_0-\zeta)>\beta-\epsilon>c .
$$

At every log-height $u\in[L^{r_0},L^{r_1}]$ the second moment in (5) is $O(1)$. The score of depth at most $m$ has mean $1+o(1)$ and bounded second moment. Cauchy–Schwarz gives probability bounded below by a positive constant that this score is at least $1/2$. Each such prime therefore satisfies

$$
                        N_t(p;m)\ge L^{\beta-\epsilon}/t        \tag{6}
$$

for large $L$. The fixed slack absorbs the factor $1/2$. We have proved this on a positive proportion of **every** such dyad, uniformly in $t$.

## 3. Two tests at the top, one shared by all labels

Take full dyads within each log window $[L^{r_0},L^{r_1}]$ and $[L^{r_2},L^{r_3}]$. Call the two resulting prime sets $A,B$. Their harmonic masses are $(r_1-r_0)H+o(1)$ and $(r_3-r_2)H+o(1)$, respectively. Write $A_t$ for the subset of $A$ satisfying (6). Its harmonic mass is $\gg H$ by §2.

For a prime $q$ in the outer window $B$, call it bad for $t$ if no prime of $A_t$ divides $D(q)$. On each dyad of $B$ the proportion of these primes is $O(L^{-\delta_1})$ for a fixed $\delta_1>0$. Indeed $A$ lies below every fixed positive power of the dyad scale. Apply the no-divisor upper sieve of [R37, (4)](../round-37/classical-uniform-multiplicity-amplification.md) to $A_t$ and both signs. This is a deterministic set of primes for each $t$. Summing the dyads gives

$$
        \sum_{q\in B\ \mathrm{bad\ for}\ t}1/q
                         \ll H L^{-\delta_1}.                   \tag{7}
$$

Every other such $q$ has the required visits to $t$ by depth $m+1$.

Consider first the ordinary roots. Let $J(p)$ count distinct $q\in B$ dividing $D(p)$. [R37, (5)–(6)](../round-37/classical-uniform-multiplicity-amplification.md) gives $\Pr(J(p)<\kappa H)\ll L^{-\delta_2}$ for some $\kappa,\delta_2>0$. This event is independent of the **choice of target** in the sense that exactly the same set of roots is excluded once. No probabilistic independence from any other event is needed.

For each fixed $k$, the probability that specified distinct $q_1,\ldots,q_k\in B$ divide $D(p)$ is $\ll_k1/(q_1\cdots q_k)$ by Brun–Titchmarsh, since the product is $\le\exp(k L^{r_3})=X^{o(1)}$. Summing over actual distinct bad divisors in (7) gives

$$
 \Pr(\exists t\le L^c:\ \text{at least }k\text{ distinct bad divisors for }t)
              \ll_k L^c (C H L^{-\delta_1})^k.                 \tag{8}
$$

Take $k$ fixed with $k\delta_1>c$. Off this event and the single low-$J$ event, **each** $t$ has at least $\kappa H-k+1$ distinct good first branches, on the same root. One is enough for (1) since $m+2\le(d_\beta+\eta)H$ eventually. These two top edges also satisfy the halving restriction. The argument uses an upper bound for multiple actual divisibilities, even though success sets of different labels can have large intersections.

For clarity, the two outer estimates also hold in each [prefix](prefixes.md). Here $p=m_0 n-2$, $m_0=dM$, $n$ runs through a segment of length $\Delta=X^{\Omega(1)}$, $m_0/\varphi(m_0)\ll1$, and we have $\gg\Delta/L$ selected primes. Count only $q\in B$ dividing $n$. A specified product $f$ of $k$ such primes costs $O_k(1/f)$ relatively by BT on the progression of step $m_0 f$, since $\log(\Delta/f)\gg L$. For the low-$J$ bound, for any subset $C\subset B$ sieve the variable $n$ to forbid $m_0n-2=0\bmod\ell$ at primes $\ell\nmid m_0$ and also $n=0\bmod q$ for $q\in C$. The latter primes are all coprime to $2m_0$ with two distinct forbidden classes. The dimension-at-most-two upper sieve gives

$$
 \#\{n:\ p\text{ selected},\ q\nmid n\ (q\in C)\}
       \ll \frac{\Delta}{\log\Delta}\frac{m_0}{\varphi(m_0)}
                                \exp(-\sum_{q\in C}1/q).
$$

Indeed use the same proof as R37 with sieve limit a small fixed power of $\Delta$, above $B$, dropping the first class for primes dividing $m_0$ and ignoring 2 and 3. For squarefree moduli the remainder is at most two to the number of prime factors by interval counting. Each extra class multiplies the ordinary prime product by $(q-2)/(q-1)$. Divide by the lower count, and select each $q\in B$ for $C$ with auxiliary probability $1/2$. Then $E2^{-J}\ll\exp(-\tfrac12\sum_{q\in B}1/q)$, as in R37. Markov proves the common low-$J$ bound for sufficiently small $\kappa$. The original band exclusions need not be imposed in either upper bound. This proves the extension, also to any weighted mixture of such prefixes.

## 4. Consequences and limits

For (2), first apply R34 on a small fixed range $t\le L^{c_0}$ where $0<c_0<c$ and $c_0(2+\sigma)<1$. Its failure is a fixed negative power of $L$. For $t>L^{c_0}$ apply (1) with $\epsilon<c_0\sigma$. This gives the occurrence lower throughout. For a fixed $t$ the different occurrences have disjoint visit events under the size-biased walk by strict descent. Each path has weight comparable to $\log t/\log p$ by [R34, (8)](../round-34/support-to-quantitative-visit-weight.md), which proves the second lower.

The exponent for simultaneous coverage is sharp away from equality. In the first case [R40](../round-40/complete-shallow-terminal-tree-size.md) bounds the mean total size even of the enlarged halving tree by $L^{\beta_*+o(1)}$. For $c>\beta_*$ the number of primes to visit is $L^{c+o(1)}$, so even the probability of full coverage tends to zero. In the full case, when $c>1$, the [R53 frontier bound](../round-53/Frontier.lean) on the band $(L^c/2,L^c]$ already makes coverage impossible for large $X$. Neither argument decides equality. Conversely the label 5 alone in (1) forces at least $L^{\beta-\epsilon}/5$ true terminal occurrences. For the halving case this upgrades the R40 mean exponent to the typical exponent for leaves and vertices of its enlarged tree, by Markov for the upper.

The two tests are motivated by the same-start exceptional count in [Banthia's interval paper, (9)](https://github.com/anotb/collatz-density/blob/39759688d4c4f57379b428cb8ebfd3b9c6ab52e1/k4/interval.tex#L443-L467). Here (8) works because missing a specified label requires **all** available branches to miss it. For low full charge, one costly branch can already be an obstruction. The argument yields no corresponding power of a small probability for that event. Covering all existing primes below a threshold, including all existing terminal labels there, does not prove that any of the new labels is terminal.
