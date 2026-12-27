# A tensor of three distinct prime roots with a common trace vector

Paper argument. All variables and the choice of a single sign are as in [same-window.md](same-window.md). The ATG input is Tokuhiro Eto, [arXiv:2612.39031v1, §§7.2–7.3](https://arxiv.org/pdf/2612.39031#page=42). We use preflats on rational tensors as in that paper, with unrestricted rational leg maps. We do not infer a simultaneous adelic height bound from these rules.

## 1. One tensor determined by the window

Use only the prime roots in $(X,(1+\rho)X]$ with $D(p)$ composite. In the following sum $p,q,t$ are **pairwise distinct**, have the chosen sign and have exactly the same $(d,F_1,\ldots,F_{d-1})$. No bound on their common trace value is imposed. Let $v_{pq}=\Phi(q)-\Phi(p)$, using the union of the finite coordinate supports in the window. Set

$$
\mathcal A_X=
\sum_{p,q,t} e_{p,q,t}\otimes
 v_{pq}\otimes v_{pq}\otimes v_{pt}\otimes v_{pt}.
$$

The first leg, with a separate basis element per permitted ordered triple, is at the origin. The next two are at $(1,0),(-1,0)$ and the last two at $(0,1),(0,-1)$. The same pivot $p$ is used on both diagonals. No terminal root is an index of this tensor. For $X$ too small to give a nonzero tensor set the diagnostic to zero by convention. This convention does not assign a preflat value to the zero tensor.

**Paper conclusion.** For every preflat $f$ in the cited setting, writing $R=\#\mathcal U$,

$$
\begin{array}{ll}
R<\infty:& f(\mathcal A_X)=4\log(R-1)\quad\text{for all sufficiently large }X,\\[2pt]
R=\infty:& f(\mathcal A_X)\longrightarrow+\infty .
\end{array} \tag{1}
$$

Including $F_d$ in the fibre test removes every triple by [root recovery](same-window.md#2-why-the-last-trace-identifies-the-root). The thresholds for any given bound are uniform in $f$. There are at least two colours, 7 and 13. In fact the same conclusion holds for arbitrary nonzero rational coefficients on each triple, even coefficients that vary with the window.

## 2. Restrictions and the cost of the four legs

Write $r$ for the dimension of the span of all differences in the sum, across all fibres. Work with a nonzero tensor. The four outer spaces may be compressed to this span by linear projections with inverse inclusions on the support. The restrictions in both directions preserve $f$. Start at the origin, with value zero by (const), then move the four outer legs by distance 1. Eto's moving-legs inequality (T4) gives

$$
f(\mathcal A_X)\le4\log r.
$$

The alphabet of triples is large but travels distance zero. For finite $R$, every difference has coordinate sum zero, so $r\le R-1$.

For the lower bound take the cluster in [§5](same-window.md#5-two-bases-from-arbitrary-successes) for any fixed $s$ with at least $s+1$ available colours. Write its pivot as $p$ and its two groups as $q_1,\ldots,q_s$ and $t_1,\ldots,t_s$. Contract the central leg by the functional 1 on exactly these $s^2$ triples $(p,q_i,t_j)$ and 0 elsewhere. If weights were inserted use their reciprocals instead of 1. The disjointness of the groups makes **every** selected triple available. Send $v_{pq_i}$ to $e_i$ on each of the first two outer legs and $v_{pt_j}$ to $e_j$ on each of the other two. The maps exist since both groups are independent. After removing the one-dimensional leg by (push) the restriction is

$$
\sum_{i,j=1}^s e_i\otimes e_i\otimes e_j\otimes e_j .
$$

It consists of two independent shared indices on the two diagonals. By (mono) and Eto's Theorem 7.6 its value $4\log s$ is a lower bound. For finite $R$ take $s=R-1$. Otherwise take $s$ arbitrarily large but fixed before choosing $X$. This proves (1) at the paper level.

For the unweighted tensor the same **restriction maps** can be taken over $\mathbb Z_{(\ell)}$ for every prime $\ell\ge k_{2s+1}$, by projecting to the chosen coordinates and inverting the two Vandermonde minors. In particular the reduction of the integer tensor admits this restriction modulo all those primes. Equality of traces in the definition was tested over $\mathbb Q$ before reduction. No comparison of preflat values at different places is asserted.

## 3. A test with no central leg

The full tensor in §1 lets the functional select a subfamily. To separate that operation from the effect of coupling two arms, keep just one such cluster, remove the central leg and form

$$
B_C=\sum_{i,j=1}^s C_{ij}
 v_{pq_i}^{\otimes 2}\otimes v_{pt_j}^{\otimes 2}.
$$

For any rational matrix with all entries nonzero, including $C_{ij}=1/(q_i-t_j)$, this tensor has value **exactly** $4\log s$ for every such preflat. Indeed the two basis changes have inverses on their images, so this is exactly Eto's $T_C$ up to mutual restrictions. Apply his Theorem 7.8, which uses the copying argument. For $s>1$ the displayed Cauchy weights have full matrix rank, by the Cauchy determinant formula and the distinct roots. Replacing them by 1 collapses the coefficient rank to 1 and leaves this value unchanged. This observation concerns a selected cluster, not the sum of all untagged triples.

## 4. A finite witness and the obstruction

Here are five roots in $(650000000,1300000000]$. Each $p+2$ factors entirely into upper terminals, with nine prime factors counted with multiplicity. Thus $G_p(z)=1-2z^9/(p+2)$ and all eight leading traces vanish.

| Role | $p$ | $p+2$ | Difference in $(\Phi_7,\Phi_{61})$ |
| --- | ---: | --- | --- |
| pivot | 653069597 | $7^7\cdot13\cdot61$ | $(0,0)$ |
| $q_1$ | 854955281 | $7^6\cdot13^2\cdot43$ | $(-1,-1)$ |
| $q_2$ | 1025378261 | $7^5\cdot13^2\cdot19^2$ | $(-2,-1)$ |
| $t_1$ | 900838391 | $7^6\cdot13\cdot19\cdot31$ | $(-1,-1)$ |
| $t_2$ | 1144674347 | $7^5\cdot13^3\cdot31$ | $(-2,-1)$ |

For any two of these roots the common divisor of the shifted neighbours is at least $7^5$. Thus the [common-factor check](close-pair.md#1-exactly-what-cancels) also applies. The same integer map $(x,y)\mapsto(x-2y,y-x)$ works on both arms, even in characteristic 2. [FiveRoots.lean](FiveRoots.lean) checks primality, the neighbours, upper factors, histories and decoded coordinates. [replay.py](replay.py) separately computes the first nine traces by matrix multiplication and tests the two contractions. This witness gives a lower bound $4\log 2$ in the window at the penultimate trace, here 8. It alone has no asymptotic consequence.

The reverse direction of (1) is the important limitation. The construction starts with $s+1$ actual upper primes. An intrinsic lower bound tending to infinity for $\mathcal A_X$ would solve the target, but a lower bound obtained by supplying more colours cannot do that. For example, projecting histories onto any fixed $R$ colours **before** differencing bounds the four-leg cost by $4\log R$ even with arbitrarily many distinct roots. The number of available roots alone cannot establish growth by this route.
