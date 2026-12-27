# One Vandermonde tensor for a whole family of prime pairs

Paper calculation in the two-site format of [Eto, §5, Definition 5.12 and Theorem 5.15](https://arxiv.org/pdf/2612.39031#page=31). We use the [Smith evaluation from Round 06](../round-06/comparison.md#1-what-a-matrix-measures). This note identifies the contribution of the shared ratio and that of its many witnesses.

## 1. Real rows and the two-site tensor

Take $L\ge2$ different [rows](multiplicity.md#1-a-measurement-on-the-primes-themselves) of a fixed shifted label $v/u$. Thus $b_i=g_i u-2$, $c_i=g_i v-2$, $g_i\equiv25\bmod30$. Put all of them in **one** integer matrix, on two sites at distance 1,

$$
 Z_{ij}= b_i^{L-1-j} c_i^j,\quad 1\le i\le L,\quad 0\le j<L.
$$

The binary Vandermonde formula follows by extracting $b_i^{L-1}$ and evaluating the ordinary Vandermonde at $c_i/b_i$. With $N=\binom L2$,

$$
 \det Z=\prod_{i<j}(b_i c_j-c_i b_j)
       =[2(v-u)]^N\prod_{i<j}(g_i-g_j)\ne0. \tag{13}
$$

The raw slopes are distinct even though the shifted slopes are identical. [Wedges.lean](Wedges.lean) proves the product factorisation of the wedges, including $(60Q)^N$ divisibility, given their integer inputs. At $L=2$, the unlifted determinant is exactly the [four-prime observable](four-primes.md), up to sign. For that observable we also allow different labels.

## 2. Individual local values, including saturation

Let $\ell=2,3$ or 5. All $b_i$ are units there. Divide each row by $b_i^{L-1}$ and put $z_i=c_i/b_i$. The resulting matrix is locally equivalent to the usual Vandermonde. The pair distances satisfy

$$
 v_\ell(z_i-z_j)=v_\ell(2(v-u))+v_\ell(g_i-g_j).
$$

Choose $i_0$ arbitrarily. After $j$ choices, pick an unused $i_j$ minimising

$$
 e_j=\sum_{a<j} v_\ell(z_{i_j}-z_{i_a}),\qquad e_0=0.
$$

These exponents are nondecreasing, since each new minimisation has fewer choices and one extra nonnegative summand. They are precisely the local Smith orders. Indeed, change column $j$ from the monomial to the monic Newton polynomial $\prod_{a<j}(z-z_{i_a})$. This is an invertible integral triangular change over $\mathbb Z_\ell$. The column is zero above its diagonal and divisible below it by the diagonal entry, by the choice of $i_j$. Successive row operations clearing below the diagonal leave the later columns unchanged because each pivot row is zero there. The resulting diagonal entries have the stated valuations.

Set $r_\ell=v_\ell(60(v-u))$. We have $e_j\ge jr_\ell$, where $r_2\ge n+2$, $r_3\ge n+1$, $r_5\ge1$. Thus the geometric value is $H(Z)=\log L$ and for every finite-place functional at $\lambda>0$,

$$
 0\le P_{\ell,\lambda}(Z)
   =\log\sum_{j=0}^{L-1}\ell^{-\lambda e_j}
   \le-\log(1-\ell^{-\lambda r_\ell}). \tag{14}
$$

For any fixed $\lambda>0$, $P_{2,\lambda}$ and $P_{3,\lambda}$ tend to zero uniformly in $L$. The deficit $H-P$ therefore records $\log L$ up to a vanishing error. In particular, maximising the deficit over these tensors at **one** of the two places in (14) gives $\log W_n+o(1)$ for large $n$. The logarithm of the size of the matrix enters this result. It is not a lower bound on how many rows exist. Deficits relative to $H$ at a fixed scale are not added across the two places.

## 3. How much of the determinant can the two places consume?

For any prime $\ell$ write $s_j$ for the integer Smith factors. Differentiating the finite sum in the Smith formula gives

$$
 \lim_{\lambda\downarrow0}\frac{H(Z)-P_{\ell,\lambda}(Z)}{\lambda}
   =\frac{v_\ell(\det Z)\log\ell}{L}.
$$

There is a large unavoidable contribution from the integer spacing of the cofactors. Put $F_L=\prod_{j=1}^{L-1}j!$. Write $g_i=25+30t_i$ with distinct nonnegative integers $t_i$. The matrix $\binom{t_i}{j}$ for $0\le j<L$ is integral. Its determinant is the Vandermonde on the $t_i$ divided by $F_L$ by the leading coefficients. Consequently

$$
 [60(v-u)]^N F_L \ \mid\ \det Z . \tag{15}
$$

At infinity $|g_i-g_j|\le (B+2)/v$. Thus every wedge is at most $2(B+2)/Q$ in absolute value. Moreover

$$
 \log F_L=\sum_{a=1}^{L-1}(L-a)\log a=N\log L+O(N),
$$

since $\sum_{a=1}^{L-1}\log(L/a)=O(L)$ by integral comparison. For any fixed finite set of primes $S$, $v_\ell(j!)\le j/(\ell-1)$ shows that the part of $\log F_L$ on $S$ is $O_S(N)$. Retaining the contribution **outside** $S$ in (15) gives

$$
 \frac1N\sum_{\ell\in S}v_\ell(\det Z)\log\ell
 \le \log\frac{B+2}{L}-\log Q+O_S(1). \tag{16}
$$

In particular for $S=\{2,3\}$ the left side is at least $\log Q+\log12$. Thus at maximum multiplicity the quantity $D_n$ is at least $2\log Q-O(1)$. This recovers the scale of the elementary height bound. Conversely the unconditional supply (4) bounds (16) by $O_S(h^{1/100})$ for a largest fibre while $\log|\det Z|/N\sim h\log2$. Most of the determinant mass must be at places outside any fixed finite set. Counting the entire factorial term as new evidence for a large support of terminal primes would be incorrect. It comes from the spacing of the integers $t_i$, regardless of their prime factors.

## 4. Check with actual primes

Take $Q=216$, $u=48253$, $v=48469$. In $(2^{27},2^{28}]$ the complete list of cofactors for this label in (1)–(2) is
$3685,4255,4315,4555,4585,5185,5275$.
For the resulting $7$ by $7$ matrix the local Smith orders are as follows.

| Place | Orders |
| --- | --- |
| 2 | 0, 5, 11, 16, 23, 29, 39 |
| 3 | 0, 4, 8, 13, 17, 22, 27 |
| 5 | 0, 1, 2, 3, 5, 6, 9 |

[The replay](replay.py) uses exact rational elimination on every minor to obtain the determinantal divisors and compares with the greedy calculation above. The same test runs on two smaller matrices. The endpoint here is independent of $Q^2$ and tests finite identities only.
