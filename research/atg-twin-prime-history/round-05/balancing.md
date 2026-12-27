# Supplement on recovering a single coordinate

Use the notation and fixed relative window of [same-window.md](same-window.md). This separate construction balances general multipliers, including the [replacements with identical profiles](trace-fibres.md). It uses fewer matching traces than the sharp theorem. Here $L=\log X$, $H=\log L$ and $K=\lfloor\log H/(12\log 7)\rfloor$, or any fixed nonnegative cutoff as explained below.

## 1. Balancing the sizes without changing the traces

Fix a required number $m\ge2$ of successful forms. Let $k=k_m\ge m$ be supplied by [Maynard, *Dense clusters of primes in subsets*, published Theorem 3.4](https://compositio.nl/Content/prize2018_maynard.pdf#page=5), taking $\epsilon=1/100$. Consider distinct positive $a_i\equiv1\bmod6$ for $0\le i<k$ satisfying $\log a_i\le C\sqrt H$ for a fixed $C$. Their prime divisors may be in $\mathcal U$ or in a fixed finite set. The $a_i$ can vary with $X$. In this supplement (1) refers to the [trace identity](same-window.md#1-what-is-measured), and $\rho$ is the relative width there.

Set $Q=7^{K+1}$. There exists a prime
$r\in(Q^3,2Q^3]$ with $r\equiv5\bmod6$, $r\equiv-2\bmod Q$ for all sufficiently large $X$. Use [Thorner–Zaman, Corollary 3.1 and (3.2)](https://arxiv.org/pdf/2108.10878#page=7) with modulus $6Q$ of radical 42, one reduced class, upper endpoint $2Q^3$ and length $Q^3$. The ratio of length to totient is $\asymp Q^2$ and exceeds $(2Q^3)^{7/12+1/100}$. For the fixed radical the exceptional-zero exclusion there applies eventually, and the relative error tends to zero. In particular $r\to\infty$ and $r\ll H^{1/4}$.

Since $D(r)=r+2$ is divisible by $7^{K+1}$ and exceeds $Q$, the root is nonterminal and $d(r)\ge K+1$. Also $r$ divides none of the $a_i$ for large $X$. Put $l=r^2$, $h=(r+2)^2$. These are both $1\bmod6$, and $\Psi_K(l)=\Psi_K(h)$ by (1). The point of these two multipliers is that $h/l>1$ tends to 1. For a fixed trace cutoff one can instead use a sufficiently large fixed $r$ in the same progression by Dirichlet, chosen so that the interval margins below hold.

Set
$$
t_i=\left\lfloor\frac{\log a_i}{\log(h/l)}\right\rfloor,\qquad
N=1+\max_i t_i,\qquad b_i=a_i l^{t_i}h^{N-t_i},\qquad B=h^N.
$$

Then $B\le b_i<(h/l)B$. The $b_i$ are distinct since $v_r(b_i)=2t_i$ and equal $t_i$ preserve distinctness. They are $1\bmod6$, have $d(b_i)>K$, and
$$
\log B=O_C((1+r\sqrt H)\log r)=o(H),\qquad
\Psi_K(b_i)=N\Psi_K(h)+\Psi_K(a_i).
$$

## 2. Prime clusters in every window

Take $a=6n+1$ with $(1+\rho/4)X/B\le a\le(1+\rho/2)X/B$. This is an interval of parameters $[x,x+y]$ of length $y\asymp_\rho x\asymp_\rho X/B$, $x^{7/12+\epsilon}\le y\le x$ eventually. Consider

$$
p_i(n)=b_i(6n+1)-2.
$$

The outputs lie in the required window for large $X$. The slopes are $6b_i=(\log x)^{o(1)}$, the intercepts $b_i-2$ are positive and $\ll x$. For 2 and 3 every output is a unit. For each other prime take $6n+1\equiv0$ to avoid all roots. Thus the family is admissible and the cited theorem gives $\gg_{m,\rho} X/(B L^k)$ parameters with at least $m$ primes. No prescribed pair of indices has been selected. On every success the sign is $-1$, $D(p_i)=b_i a$ is composite, and (1) gives

$$
\Psi_K(p_i)=\Psi_K(a)+N\Psi_K(h)+\Psi_K(a_i). \tag{2}
$$

For the opposite sign replace the forms by $5b_i(6n+1)+2$ and replace $B$ in the parameter interval by $5B$. Now $D(p_i)=5b_i a$ and $\Psi_K(5)$ is added to the common offset. The admissibility check also works at 5.

Each prime can occur for at most $k$ parameters, since fixing the form fixes $n$. Greedy selection loses at most $k^2$ parameters per chosen cluster and yields $\gg X/L^{k+1}$ pairwise disjoint clusters. In particular these conclusions for fixed $m$ survive deletion of $o(X/L^{k+1})$ retained roots. All size estimates are uniform for the indicated $a_i$ at fixed $C,m,\rho$.

## 3. Recover a single coordinate

**One coordinate at a time.** For any $u\in\mathcal U$ with $u\le\exp(\sqrt H)$ take $m=2$, $a_i=u^i$. For two successes $i<j$,

$$
\Phi(p_j)-\Phi(p_i)=(j-i)e_u,\qquad F_\nu(p_j)=F_\nu(p_i)\quad(1\le\nu\le K).
$$

Here $e_u$ is a standard basis vector. This recovers individual axes even in the difference space if equal degree is dropped. These two rows have different leaf counts. [ProfileRank.lean](ProfileRank.lean) verifies the common-list construction for powers, the difference against an arbitrary rational score and the resulting dual rank implication. It does not supply the prime parameters.
