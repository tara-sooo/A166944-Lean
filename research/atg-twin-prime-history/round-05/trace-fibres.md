# Fix every terminal count and vary the traces

This is the converse experiment to [same-window.md](same-window.md). There we varied the counts at fixed traces. Here even **all** counts together can leave eight independent trace directions on actual nonterminal primes in one window. This construction uses only a fixed finite list of known twin pairs.

## 1. Explicit replacements

Let $A_j=7^{j-1}u_j$ and $r_j=A_j-2$ as follows.

| $j$ | $u_j$ | $r_j$ |
| ---: | ---: | ---: |
| 1 | 7 | 5 |
| 2 | 7 | 47 |
| 3 | 19 | 929 |
| 4 | 7 | 2399 |
| 5 | 103 | 247301 |
| 6 | 313 | 5260589 |
| 7 | 7 | 823541 |
| 8 | 7 | 5764799 |
| 9 | 13 | 74942411 |

[StarSeeds.lean](StarSeeds.lean) verifies the nine primalities, the upper endpoints and the paired histories. The first row is the lower member of a pair. For $j\ge2$ these are actual nonterminal lower roots with only upper leaves. Thus

$$
\Phi(r_j)=\Phi(A_j),\qquad G_{A_j}=1,\qquad G_{r_j}=1-2z^j/A_j.
$$

In particular the difference in trace $\nu$ is zero unless $j\mid\nu$, when it equals $j(2/A_j)^{\nu/j}$. The first eight replacements give a lower triangular matrix on the first eight traces, with nonzero diagonal $2j/A_j$. The ninth is a check just outside this cutoff.

## 2. Simultaneous prime roots

Use [§§1–2 of the balancing argument](balancing.md#1-balancing-the-sizes-without-changing-the-traces) with $m=10$ and the resulting fixed $k$. Put $h_0=\lfloor\sqrt H\rfloor$ and take

$$
a_i=\prod_{j=1}^8 r_j^{2h_0 i^j} A_j^{2h_0(k^j-i^j)},\qquad 0\le i<k.
$$

They are $1\bmod6$, distinct by the exponent of 5, have logarithm $O_k(\sqrt H)$ and are supported on a fixed set of primes. All have exactly the same $\Phi$. The balancing prime can be chosen larger than all these prime factors. In this application one can use a fixed cutoff 8 and a fixed sufficiently large balancing prime.

For the successful indices at one parameter the actual prime outputs $p_i$ therefore have identical $\Phi$, $d$ and $M$. They have the same inverse-square value of [Round 03](../round-03/seven-traces.md) since that value only uses $d$. The trace vectors are

$$
(F_\nu(p_i))_{1\le\nu\le8}=C_n+
 h_0 \left(2 F_\nu(r_j)\right)_{1\le\nu,j\le8}
 (i,i^2,\ldots,i^8)^{\mathsf T}.
$$

The common offset may have large traces. The determinant for any nine successes is the Vandermonde determinant of their indices times $h_0^8\prod_{j=1}^8 (4j/A_j)$, up to the ordering sign. Thus the affine dimension is eight. All coefficients contributing to $T_7$ are nonnegative, and the $j=\nu=1$ term alone gives

$$
T_7(p_{i'})-T_7(p_i)\ \ge\ h_0(i'-i)/56\qquad(i'>i).
$$

The separation grows in every fixed relative window. This does not force the smallest trace in the cluster to be small.

On any ten successes the additional coordinate $\log(M/p_i)$ raises the affine dimension to nine over the reals. Otherwise a nonzero rational left null vector of the ten-by-nine matrix with rows $(1,F_1,\ldots,F_8)$ would annihilate this logarithmic column too. The $\log M$ terms cancel and clearing denominators gives a nontrivial integral relation among logs of distinct primes, impossible by unique factorization. The left nullspace is one-dimensional and has a rational generator by the nine-point determinant.

## 3. Arbitrary finite dimension if the trace orders may be chosen

For a chosen dimension $s$, take primes $r_j\equiv5\bmod6$ with $d_j=d(r_j)$ strictly increasing and $r_j+2$ composite. To obtain the next one, prescribe divisibility of $r_j+2$ by $7^{d_{j-1}+1}$ and take a sufficiently large prime in that reduced progression by Dirichlet. The first step may use $d_0=0$. Set $A_j=r_j+2$. The two profiles still agree, and

$$
G_{r_j}=G_{A_j}-2z^{d_j}/M(r_j).
$$

The first changed trace is number $d_j$, with difference $2d_j/M(r_j)$. In §2 use the first $s$ replacements of this construction, powers $i^j$, cutoff $d_s$, and request $s+1$ successes. Distinctness of the coefficients follows from strict decrease in $i$ since $0<r_j/A_j<1$. The same triangular determinant argument gives affine dimension $s$ in the selected traces. This variant does not show independence of every initial segment of arbitrary length.

These tests separate two questions. Multiplicities can carry unbounded rank only if the set of terminal labels is unbounded. Many trace directions can be constructed without first producing more terminal labels. Thus high trace rank, by itself, does not supply the missing lower bound on the count tensor.
