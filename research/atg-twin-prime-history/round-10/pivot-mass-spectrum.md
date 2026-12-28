# Counting the actual starting primes: a sharp cost for separated denominators

A paper result. Use the original [Round 09 cluster](../round-09/repetitions.md), with $Q=6^n$, $h=Q^2$, $B=2^h$, $L=\log B$ and the fixed cap $B^\tau$, $0<\tau<5/12$. For clarity, write $b_i=p_i+2$. At a pivot $a$, $u_{ai}=b_a/(b_a,b_i)$, including $u_{aa}=1$. Distance is $d_B(u,v)=L^{-1}\log(\operatorname{lcm}(u,v)/(u,v))$. Fix $m\ge2$.

* $P_{n,m}(\delta)$ counts the **distinct actual minimum primes** of increasing $m$-tuples in this window that form a cluster, and whose $m$ denominators at the minimum are pairwise at distance $\ge\delta$. Distinct starting primes need not lie in a common cluster.
* $F_{n,m}(\delta)$ is the maximum number of such starting primes for **one** primitive shape, likewise in the window. Neither counts the same starting prime twice.
* Requiring the separation condition at **every** pivot of each tuple, or allowing disjoint occurrences only in $F$, leaves the exponents below unchanged.

Let $\mathcal U$ be the upper twin primes, $\kappa=\limsup_{t\to\infty}\log(1+\#(\mathcal U\cap[1,t]))/\log t$, and put
$$
 C_m={\binom m2\over\lfloor m^2/4\rfloor}.
$$
For each fixed
$$
 0<\delta<\min\{\tau,5/(12C_m)\},\tag{1}
$$
there are unconditional upper bounds
$$
 \limsup_n {\log(1+P_{n,m}(\delta))\over L}\le1-(1-\kappa)C_m\delta,
 \qquad F_{n,m}(\delta)\ll B^{1-C_m\delta}.\tag{2}
$$
If $\mathcal U$ is infinite, the first is **equality**, and the second has sharp exponent **at all sufficiently large scales**:
$$
 \lim_n {\log(1+F_{n,m}(\delta))\over L}=1-C_m\delta.\tag{3}
$$
Even extremely sparse infinite $\mathcal U$ is allowed. If $\kappa>0$, the gain $\kappa C_m\delta$ in the aggregate over one shape is attained along a subsequence. This is different from the [number of shapes in one cluster](../round-09/spectrum.md).

**A sufficient target.** A proof without an input supply of colours that, on unbounded scales, $P_{n,m}(\delta)\ge B^{1-C_m\delta+\epsilon}$ for some fixed $m,\delta,\epsilon>0$ as in (1), would give $\kappa\ge\epsilon/(C_m\delta)>0$, hence infinitely many twin primes. Repetition of a single fixed shape cannot itself do this; the upper bound for $F$ in (2) is independent of any assumptions.

## 1. Upper bound: one modulus at the actual physical pivot

Set $D=\operatorname{lcm}_i u_{0i}$. Then $D\mid b_0$ and it is supported on $\mathcal U$ by the exact trace criterion of [Round 08](../round-08/cross-gap.md). For every prime-power layer $\ell^j$, the cuts $\{i:\ell^j\mid u_{0i}\}$ have sizes $c$ and $m-c$. They charge precisely $c(m-c)\log\ell$ to the **sum** over unordered pair distances before dividing by $L$. No layer can charge more than $\lfloor m^2/4\rfloor\log\ell$. Hence
$$
 C_m\delta L\le\log D.\tag{4}
$$
For a fixed shape its actual $D$ is fixed across all copies, so there are at most $O(B/D)$ integers $p_0$ in the window with $D\mid p_0+2$ (since $D\le B+2$). For the union over shapes, sum this upper bound **once per distinct modulus**, not per possible shape. For $\kappa<s<1$, $\sum_{D\text{ supported on }\mathcal U}D^{-s}<\infty$. Therefore the count is $O_s(B^{1-(1-s)C_m\delta})$; for $\kappa=1$ use $P\le B$. This gives (2), including finite $\mathcal U$.

## 2. Balanced cuts of a binary cube survive thinning

Choose $\alpha>C_m\delta$ arbitrarily close with $\alpha<5/12$ and $\alpha/C_m<\tau$. All auxiliary forms can be taken with an absolute slope cap $B^{\tau'}$ for fixed $\alpha<\tau'<5/12$; the **final** reduced pair cap remains the stated $B^\tau$, also when $\alpha>\tau$. Allow a small slack $\epsilon>0$ below these strict margins. Make $b$ coordinates split equally among the $\binom{m}{\lfloor m/2\rfloor}$ different subsets of size $\lfloor m/2\rfloor$. The $m$ row words of the incidence table have all distances exactly $b/C_m$: each coordinate separates $\lfloor m^2/4\rfloor$ pairs, and every pair has the same total.

For any fixed $c,\eta>0$ and $b$ sufficiently large in these multiples, **any** set of density at least $c$ in the $b$-cube contains $m$ words with every distance between $(1/C_m-2\eta)b$ and $(1/C_m+2\eta)b$. Indeed distance $f$ from a uniform word to this set is 1-Lipschitz. Its bit exposure martingale has increments taking values in intervals of width at most 1 (pair the remaining completions by flipping the current bit); the two tail bounds are $\exp(-2t^2/b)$ by the exponential-moment bound $\mathbb E e^{s\Delta}\le e^{s^2/8}$. Since $\Pr(f=0)\ge c$, $\mathbb E f\le\sqrt{b\log(1/c)/2}$. For $b$ large the complement of the $\eta b$ neighborhood has measure $<1/m$. Translate all $m$ template words by a single random XOR: there is a translate for which all have nearby good words. With $2\eta<1/C_m$ the chosen words are distinct. We do **not** assume a dense subset contains a prescribed exact translated configuration.

## 3. Prime realizations for a palette of pairs

For each bit $j$ arrange two relatively prime positive integers $u_j,v_j$, with all $b$ operand-pair supports disjoint. The two operands at a bit have equal degrees, agree modulo $Q$, have log masses $(\alpha/b+o(1))L$, and differ in log by at most $1/(40bQ)$. They are made exclusively of available upper twin primes and avoid the exceptional prime of the [Round 09 prime forms](../round-09/repetitions.md#3-common-factor-and-prime-form-moments). Form all binary words $w$ by taking one operand per bit. Attach a cloud $U$ of distinct products of five further fixed colours, each at log height at most $\epsilon L$, of equal degree, in one residue class, and in a log interval of width $1/(16Q)$. Take a subset of size $N\asymp h^2$: the [fixed-colour lattice box](repeated-separated-shapes.md#2-attach-full-dimensional-clouds-keep-the-separation) with five colours supplies $N\gg h^2$. Thus $N\rho\to\infty$, and $N$ is polynomial in $h$. The slopes $wz$, $z\in U$, are distinct across groups. For each fixed $t$ all successful outputs are real primes with the common-history and short-gap conditions; for the moment estimates use the auxiliary cap $B^{\tau'}$. The common factor $A$ of Round 09 has $\log A=o(L)$ and the number $x$ of tested parameters is at least $B^{1-\alpha-\epsilon-o(1)}$.

For a fixed marker, the number of prime slopes in its cloud has mean $\gg N\rho$ and second moment $\ll (N\rho)^2$. Consequently on a positive proportion of parameters a proportion at least $c>0$ of all $2^b$ markers have a true prime. Constants $c$ depend on the fixed auxiliary cap and smoothness exponent, not on $b$, the particular operands, clouds or $n$ (which must of course be sufficiently large). This is [Round 09, (4)](../round-09/repetitions.md#3-common-factor-and-prime-form-moments), not a lower bound for any two fixed forms simultaneously. Apply §2 to the occupied markers and choose actual successful slopes. For marker words $y,z$ and any pivot word $a$, the distance between the two bare denominators is the sum, over the bits $y_j\ne z_j$, of the log mass of the operand selected by $a_j$, divided by $L$. Each reduced pair height is likewise the sum of chosen operands over differing bits. Multiplication by the small cloud factors changes the former by at most $4\epsilon$, the latter by at most $2\epsilon$ (componentwise positive part is 1-Lipschitz). Taking $\eta,\epsilon$ sufficiently small gives **all-pivot** separation $\delta$ and all reduced heights $<\tau L$. Sorting the $m$ actual primes does not change these properties.

If $\mathcal U$ is infinite, we can do this on **every large** $n$ with fixed colours: choose $7b$ disjoint marker colours and five cloud colours, and apply the powered close-pair construction in [repeated-separated-shapes](repeated-separated-shapes.md#1-centres-a-finite-progression-of-ratios-of-macroscopic-reduced-height) independently in each block, aiming at log height $\alpha L/b$. The rounding error on that scale is $O(\sqrt h)=o(L)$; the log ratio after powering is $o(1/Q)$ for each fixed block. The exceptional prime eventually avoids these fixed colours. There are only $(2^b N)^m=B^{o(1)}$ different ordered choices of slopes. One choice therefore works for at least $B^{1-\alpha-\epsilon-o(1)}$ parameters. For this one choice distinct parameters give distinct minimum primes, and the usual greedy loss $\le m^2$ gives root-disjoint copies if requested. Their individual tuples are clusters; all those copies together are **not** asserted to be a cluster. Let $\epsilon\downarrow0,\alpha\downarrow C_m\delta$ to prove (3). The same lower exponent holds for $P$, settling the case of infinite support with $\kappa=0$.

## 4. Selecting many different physical pivot moduli

Suppose $\kappa>0$. For fixed $0<\kappa'<\kappa$ there are arbitrarily large dyadic intervals $(t,2t]$ containing $\gg t^{\kappa'}$ upper colours: otherwise dyadic summation would contradict the defining limsup (use an intermediate exponent if needed). Fix a large $D_0$ with $D_0\kappa'>6$. Set $n$ least with $h^{D_0}\ge2t$, so all the new colours are between $c_{D_0}h^{D_0}$ and $h^{D_0}$. Run the analytic estimate with fixed smoothness exponent $D_0+1$. Remove its at most one exceptional prime and the reserved fixed cloud colours; make $b$ disjoint new-colour pools, each of size $N_j\gg_{b,D_0} h^{D_0\kappa'}$. The density constant in §3 can be fixed before choosing $b$. In pool $j$ take all squarefree products of
$$
 d=\left\lfloor{\alpha L\over bD_0\log h}\right\rfloor
$$
different members. They have log mass $(\alpha/b+o(1))L$. Their number $S_j=\binom{N_j}{d}$ is $\ge B^{(\alpha/b)(\kappa'-1/D_0)-o(1)}$. Group by residue and log bins of width $1/(40bQ)$. There are $O_b(h^2)$ cells. In the largest cell choose **two** products. Among all ordered pairs from the unrestricted pool the proportion sharing any prime is at most $d^2/N_j$ by a union bound. Even after restricting both to the largest cell this costs $O_b(h^4d^2/N_j)=o(1)$. Thus there are $\gg_b S_j^2 h^{-4}$ ordered relatively prime pairs in that cell. This is a counting argument about products of the supplied primes, not an independence claim about actual prime outputs.

Over all choices of these $b$ pairs, §3 counts at least
$$
 B^{1-\alpha-\epsilon-o(1)}\prod_{j=1}^b S_j^2
$$
successful assignment/parameter incidences; select one witnessed minimum $p$ per incidence. To count distinct $p$, observe that its selected marker product divides $p+2$. An integer $\le B+2$ has at most $B^{o(1)}$ divisors uniformly (e.g. the elementary bound in [Round 09](../round-09/spectrum.md#1-a-cross-pair-forces-a-smaller-numerator)). A chosen divisor that is a marker uniquely determines its selected operand in each of the disjoint pools. The other operand has at most $S_j$ choices there. The binary orientations cost at most $2^b$, and the pivot's cloud factor has at most $N=B^{o(1)}$ choices. With full assignment, selected slope and $p$ given, its linear form determines $t$ uniquely. Thus the overcount is at most $B^{o(1)}\prod_j S_j$, giving
$$
 P_{n,m}(\delta)\ge B^{1-\alpha-\epsilon+\alpha(\kappa'-1/D_0)-o(1)} .
$$
Taking the subsequence limsup, then $D_0\to\infty$, $\kappa'\uparrow\kappa$, and the strict slacks to zero proves equality in (2). The order is existential in all fixed parameters; no uniform rate of convergence of the supply is assumed. No strict excess over the finite-colour ceiling or twin-prime infinitude has been proved.
