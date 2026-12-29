# Finite checks and their scope

Use the repo's Lean 4.33.1 and standard Python 3.10 or later. Run `sh verify.sh` here. The script builds the R02, R08 and R53 dependencies in a fresh temporary directory, then the four new modules with `-j1 -DwarningAsError=true -E hasSorry`. It prints the axiom dependencies and compares the Python output byte for byte with [replay.json](replay.json). See the [recorded run](lean-replay.txt). No prime-distribution theorem or real logarithm calculation is formalized in this directory.

## 1. What the kernel checks

- [Residual.lean](Residual.lean) stores $e^Q$ as a numerator and a denominator without cancellation. The constructors multiply the ratio $(v+2)/v$ at each lower-sign occurrence and 1 at each upper-sign occurrence. Theorems `original` and `decorate` project to and lift from R02 with the very same terminal list. Theorems `factors`, `seven` and `forced` check the sign, the entire $7^j$ history of cost ratio 1, and the residual formula at $p=6k+5$ given a proper split $7^j d b=p+2$ with histories for $d,b$. Here the Lean variable $b$ in `forced` is the stripped cofactor called $n$ in [prefixes](prefixes.md).
- In the same file, `extend` and `realize` lift any chosen path of proper factors, with a specified charged history of its last vertex, to a charged history of the starting prime. The lifted list includes **all** side branches after the specified subtree. The cross-multiplied inequality says that the final ratio cannot exceed that of the full root.
- [Balance.lean](Balance.lean) checks the finite rational correction to a joint array $W$, multiplying each entry by $1+b(x)-g(p)$. Theorem `marginals` needs the two starting marginals, centering and a linear balance equation. Theorems `support` and `supportedHistory` use positivity of the multiplier. Solvability of the system for the general graph is argued in [deep-routing](deep-routing.md).
- [Amplification.lean](Amplification.lean) checks the shared-exception argument of [coverage §3](coverage.md) with natural-number weights after scaling. For each target $t$ list its bad primes once. The function $f(t,p,q)$ is the zero-one test of $q$ at root $p$. Theorem `many` turns at least $k$ hits into a positive elementary symmetric sum. Theorem `power` bounds the weighted sum by $C(\sum b(q))^k$ from joint bounds on length-$k$ sublists. Theorem `simultaneous` charges a common exceptional mass only once and adds these bounds over all targets. Its hypotheses include the root-by-root charge inequality and joint bounds. With $b(q)=D/q$ for a common multiple $D$, scale the root weights by $D^k$ to use an upper $C/\prod q$ in the original units. The arithmetic input for those joint bounds is on paper.

## 2. A transport with no direct edges

[Example.lean](Example.lean) and [replay.py](replay.py) use $X=270000000$. Here $p+2=7^2\cdot31\cdot q$ and $q-2=rxy$. The following are actual primes and factors.

| $p$ | $q$ | $r$ | $x$ | $y$ |
| ---: | ---: | ---: | ---: | ---: |
| 272081759 | 179119 | 103 | 37 | 47 |
| 324687767 | 213751 | 109 | 37 | 53 |
| 518387609 | 341269 | 137 | 47 | 53 |

Theorems `rowA`, `rowB`, `rowC` and `paths` verify the prime calls $p,q,x,y$ and both two-edge paths in each row. Theorem `noDirect` excludes all nine possible direct divisibilities by $37,47,53$. The Python search takes the first admissible $r$ for each pair, excluding any prime factor of $r$ in $(30,60]$. It checks the factorization, the full charge formula and solves the two-variable linear system for the correction, starting with uniform choices within rows and fixing the last potential at zero.

Theorem `reciprocal` checks the resulting six positive integer masses and the total. Multiplying each row sum by its prime $p$ gives a constant, and multiplying each column sum by its label gives another constant. Thus normalizing yields both reciprocal marginals. Dividing columns by their sums gives one fixed kernel $K$ from labels to roots. Theorem `overlap` checks that every pair of distinct columns has a common row receiving at least $352970/10^6$ of **each** column. The Python result gives the exact maximum pairwise total variation. Its ceiling in millionths is $647030$.

### Why this bounds relative entropy for every input

The remaining implication is on paper. Write $\delta$ for the maximum pairwise total variation of the output laws of the labels. For any two laws $A,B$ one has $\operatorname{TV}(AK,BK)\le\delta$ by convex combinations. For $t>0$ set

$$
 J_t(P,Q)=\sum_i(P_i-tQ_i)_+-(1-t)_+ .
$$

It equals the smaller mass of the positive and negative parts of $P-tQ$. Write those parts as $aA,bB$ with probability laws $A,B$, ignoring the trivial zero-mass case. If $a\le b$, the positive mass after applying $K$ is at most $a\operatorname{TV}(AK,BK)$. Interchange signs for $b\le a$. Thus $J_t(PK,QK)\le\delta J_t(P,Q)$. Integrating against $dt/t$ proves

$$
 D(PK\Vert\nu)\le0.647030\,D(P\Vert\mu),\qquad \nu=\mu K .
$$

Indeed for $v\ge0$ the integral of $(v-t)_+-(1-t)_+-(v-1)\mathbf1_{t<1}$ against $dt/t$ equals $v\log v-v+1$. Use $v=P_i/Q_i$, weight by $Q_i$ and sum. All reference masses here are strictly positive. This is an upper bound for this fixed example, without any assertion of optimality.

## 3. A separate cofactor census

In the same dyad take all primes $p=31\cdot49 n-2$ with $n=1\bmod6$ and $31\nmid n$. Let $b=(p+2)/31$. The four groups require $7^j\mid b$ and are nested. There is no other band exclusion and no stopping prefix in this finite census.

| Minimum $j$ | Roots | Lower median of $e^{Q(b)}$ | $Q(b)=0$ |
| ---: | ---: | ---: | ---: |
| 2 | 5257 | $133/83$ | 523 |
| 3 | 751 | $66199/44503$ | 89 |
| 4 | 113 | $7/5$ | 17 |
| 5 | 21 | $169/121$ | 3 |

The Python calculation sieves the progression through $\sqrt{2X}$ and evaluates every charge by rational arithmetic using [the R53 routines](../round-53/routing.py). Removing available factors of 7 at a fixed root leaves the charge unchanged. The medians compare different sets of primes. The data neither estimate the asymptotic slope nor test the existence of arbitrarily large low-charge populations.
