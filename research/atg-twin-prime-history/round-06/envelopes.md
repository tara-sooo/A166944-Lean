# Distinct ratios of the actual determinant envelopes

The [truncation example](truncation.md) has many distinct shifted ratios but just one envelope ratio, 1. This suggests changing what is counted. The resulting criterion needs no trace equalities and has an exact growth exponent.

## 1. An observable using only two root matrices

Let $X<p<q\le2X$ be primes of lower sign with both $p+2,q+2$ composite. From the [Round 03 matrix](../round-03/seven-traces.md) compute the positive integer
$$
M(p)=p/\det(I-H_p)
$$
and similarly for $q$. It is the product of the upper leaf labels. Put $g=\gcd(M(p),M(q))$ and $B_p=M(p)/g,\ C_q=M(q)/g$. For $Q=6^n$, $h=Q^2$ count the **distinct** fractions $C_q/B_p$ with
$$
C_q\le 2^h,\qquad Q\mid(C_q-B_p),\qquad 0<Q(C_q-B_p)\le B_p . \tag{12}
$$
Call the count $E_n(X)$ and the count with the additional constraint $d(p)=d(q)$ by $E_n^{=}(X)$. We use the displayed orientation, so a ratio below 1 does not contribute. These counts can be defined without specifying $\mathcal U$. There is no condition on $\gcd(p+2,q+2)$, individual trace values, or on the size of $q-p$.

For every window
$$
N_n(X)\le E_n^{=}(X)\le E_n(X).
$$
In fact each exact reduced pair of [the original test](ratio-count.md#1-observable) has $M(p)=M(a)b$, $M(q)=M(a)c$, since both reduced products are made entirely of upper primes. The original ratio is preserved.

## 2. The exponents

As in [the counting law](ratio-count.md#2-counting-law), take any $X_n$ with $2^h\le\log X_n$. On the same infinite set $\mathcal G$ of certified indices, at finite $R=\#\mathcal U$,
$$
E_n^{=}(X_n)\asymp_{\mathcal U} h^{R-3},\qquad
E_n(X_n)\asymp_{\mathcal U} h^{R-2}. \tag{13}
$$
The liminf of $\log(1+E)/\log h$ over all indices equals the respective exponent. Both quotients tend to infinity if $\mathcal U$ is infinite.

**Lower bounds.** For equal degree, use the inclusion above. For the unrestricted count, fix $r\ge4$ known upper primes and run [the same pigeonhole construction](ratio-count.md#3-producing-many-formal-ratios) with products $\prod_{i=1}^r u_i^{t_i}$, $0\le t_i\le\lfloor\gamma h\rfloor$. Use no balancing coordinate. Take $\gamma$ small enough so that their $K$-th powers remain at most $2^h$, for the same fixed $K=k_2-1$. There are now $\gg h^r$ products and still only $O(h^2)$ cells. The resulting $\gg h^{r-2}$ formal ratios have coprime numerator and denominator before powering. Either of the latter may be 1. If desired, multiply every form multiplier by a common 7 to ensure a proper split even for a multiplier originally equal to 1, rescaling the parameter interval by the same factor. This keeps the slopes $O(\log X)$ and the congruence check unchanged. For any two successful indices the common cofactor cancels in the ratio of envelopes, leaving the corresponding power of the formal ratio. The at-most-$K$ preimage argument of §4 there gives $\gg h^{r-2}$ distinct observed ratios. The inputs vary with $n$ but the number of forms is fixed.

**Upper bounds.** Fix a finite catalogue $S$ of upper primes containing $7,13,19$. Restrict attention to fractions supported on $S$. The signed exponents $t_u$ of a fraction each satisfy $|t_u|\le h$. For equal degrees they sum to zero. Otherwise they sum to $d(q)-d(p)$, an integer between $-h$ and $h$ because both reduced products are at most $2^h$ and every prime is at least 2. Fix this sum as well as every coordinate outside $7,13,19$. The quotient of two points in this slice belongs to the same set $D_n$ of [the area calculation](area.md#3-counting-within-a-fixed-list-of-colours). Hence the bounds for this catalogue are
$$
E^{=}_{n,S}(X)\le J_n(2h+1)^{|S|-3},\qquad
E_{n,S}(X)\le J_n(2h+1)^{|S|-2}.
$$
Here $J_n$ is the explicitly bounded three-colour displacement count. Take $S=\mathcal U$ in the finite case. For the infinite case fix $r$ before passing to large $n$ in the lower bounds. This proves (13) with exactly the same qualifications about the scales as for the original test.

## 3. What changes and what remains open

The tensor in [the two-place comparison](comparison.md#3-a-tensor-determined-by-the-prime-window) can use one block per distinct fraction in (12). The local price identities apply unchanged with the reduced envelope coordinates. In particular, the two families in [the truncation note](truncation.md) that have equal full profiles within a pair contribute no ratio to (12) from that pair. The true example at modulus 216 contributes $48469/48253$.

In the exact enumeration of $(65536,131072]$, there are 2,198 eligible roots and 2,414,503 unordered prime pairs before the comparisons. The [replay](replay.json) checks the inclusions as sets, sorting roots by prime size. All count columns are numbers of distinct fractions.

| $Q$ | $N_n$ | $E_n^{=}$ | $E_n$ |
| ---: | ---: | ---: | ---: |
| 6 | 801 | 12715 | 31953 |
| 36 | 22 | 390 | 983 |
| 216 | 0 | 7 | 14 |
| 1296 | 0 | 0 | 0 |

These windows are far below the asymptotic parameter range. The larger finite counts show that (12) admits many additional witnesses. The critical unresolved estimate is a lower bound for the number of **different** quotients growing faster than every fixed power of $h$ along certified indices. Many realizations with the same quotient can never establish it. The construction of the lower bounds in §2 explicitly starts with existing colours and cannot justify this step.
