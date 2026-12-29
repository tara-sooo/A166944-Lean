# R58: moving low-history windows and the common-cofactor part of signed covariance

Use the actual stopped histories of R55--57. Here $F=F_{23}$, the literal count of the internal label 23, which is nonnegative and completely additive on positive units of 6. Every true terminal prime belongs to $E=\{p>3:D(p)\text{ is prime}\}$, where $D(p)=p-2e(p)$, $e(p)=\pm1\bmod6$; it has $F(p)=0$. For a nonterminal $p>23$ we have $F(p)=F(D(p))$, and every child is strictly smaller than its parent. Put $L=\log X$ and $H=\log L$. All estimates are in actual populations. The *only* new external input beyond the classical sieve and R04's elementary growing-prime-forms estimate is the already established paper estimate in R55 covariance (1),(2),(5), including its stated Hughes dependencies. No prime-twin lower is assumed.

## 1. Statement: a larger moving window than a fixed zero atom

For every sufficiently large fixed $A$, let
$$
 K=\lfloor L/H^A\rfloor,\qquad
 J=\lfloor H/(20\log H)\rfloor,\qquad
 X_0=X^{1/(100J)} .
$$
There are absolute constants $A_*>0,C_*>0$ (one may increase them throughout) such that, for any fixed $A>A_*$,
$$
 \boxed{\#\{p\in(X,2X]:p\text{ prime},\ F(p)\le K,\ p\notin E\}
 \ll_A {X\over L^2 H^{A-C_*}}.} \tag{1}
$$
In particular, for any prescribed fixed $B>0$ the moving threshold can be chosen $K=\lfloor L/H^A\rfloor$ with $A=A(B)$ so that the actual low count equals (|E\cap (X,2X]|) up to (O_B(X/(L^2H^B))). The result does not condition on finite twins. It is a true tail upper calibration, not a lower on that tail.

More precisely, suppose $C=C_X(n)$ is the vector of all literal internal prime counts with cutoff $B_X=(2X+2)/5$, as in the R56--57 actual rank readout. On all actual integers in this note it is nonnegative, completely additive and has $\ell^1$-norm at most $C_0\log(2X+2)$, with $F_{23}$ as a coordinate for large $X$. Define $P_X$ and $A_X$ as the real primes and units of 6 in the dyad, $N=|P_X|\asymp X/L$, $M=|A_X|\asymp X$, and their actual vector means $\mu_P,\mu_A$. With $\mathcal A=\{a\le X_0:(a,6)=1,\ \|C(a)\|_1\le K\}$, define actual counts
$$
 T_1=|E\cap P_X|,\quad
 T_a=\#\{p\in P_X: D(p)=a q,\ q\in E\}\quad (a>1),\qquad
 E_a=\#\{q\in E:X<a q\le 2X\}.
$$
For $a\in\mathcal A\setminus\{1\}$, the terminal $q$ (if present in (T_a) or (E_a)) is much larger than $a$ and is the unique largest prime factor; $T_a$ is the genuine triple count of R57. No duplicate root is counted by different such $a$.

For $z=P,A$, define the lower-tail covariance contribution with the **whole-cohort** mean,
$$
 W_z(K)=E_z[(C-\mu_z)(C-\mu_z)^T\,\mathbf1_{\|C\|_1\le K}].
$$
We prove the following signed, same-cofactor comparison (in Frobenius norm):
$$
 \boxed{
 W_P(K)-W_A(K)=
 \sum_{a\in\mathcal A}\left[
 {T_a\over N}(C(a)-\mu_P)^{\otimes2}
 -{E_a\over M}(C(a)-\mu_A)^{\otimes2}
 \right]+O_A\left({L\over H^{2A-C_*}}\right).} \tag{2}
$$
Here and below the numerical value of $C_*$ can be enlarged by an absolute constant. In particular, the lower-tail error is below $L/H^B$ for any fixed desired $B$ by choosing $A$ sufficiently large. This is a finite dimensional growing vector with the true $\ell^1$ norm and no artificial multiplicity. Equation (2) is a contribution to covariance, not a comparison of covariances conditioned on the tail.

## 2. Uniform harmonic bounds for the moving low-prime monoid

Write (Z_K=\{q>3\text{ prime}:F(q)\le K\}) and $S_K$ for its multiplicative monoid. Any unit $n$ with $F(n)\le K$ lies in $S_K$, since $F\ge0$. The converse is not needed and is generally false. In a nonterminal root with $F(p)\le K$, all actual children and all its cofactors belong to $S_K$; $F\$ never increases along this branch.

R55 covariance (2),(5) gives the unconditional real-prime second moment
$$
 E_{p\sim Y}(F(p)-c\log p)^2\ll \log Y(1+\log\log Y),\qquad c>0.
$$
The reciprocal law used there is equivalent for this nonnegative estimate to the uniform dyadic prime law. This bound includes the possible terminal term: the ordinary twin upper sieve gives $T_E(u)\ll1+\log u$ and $J_E(u)\ll u$. Consequently, for $\log Y\ge C_1(K+1)$, with a fixed sufficiently large $C_1$, Chebyshev and the prime upper give
$$
 |Z_K\cap[Y,2Y]|\ll Y (1+\log\log Y)/(\log Y)^2. \tag{3}
$$
All constants in (3) are independent of (K,Y). Summing dyads, one has, for $v\ge C_2(K+1)$,
$$
 \sum_{q\in Z_K,\log q>v}{1\over q}\ll{1+\log v\over v}. \tag{4}
$$
Below this threshold the ordinary prime Mertens bound suffices. The full Euler product, with no truncation in $a$, therefore gives
$$
 D_K:=\sum_{a\in S_K}1/a
   =\prod_{q\in Z_K}(1-1/q)^{-1}\ll K+1. \tag{5}
$$
Indeed the low-prime sum is at most $\log(K+1)+O(1)$ and (4) bounds the high-prime tail. For a truncated log moment we use nonnegative Euler factorization:
$$
 \sum_{a\in S_K,a\le3X}{\log a\over a}
 \le D_K\sum_{q\in Z_K,q\le3X}{\log q\over q-1}
 \ll D_K(K+1+H^2)\ll_A K^2. \tag{6}
$$
For the high part of the last sum use (3) and dyadic summation; for the low part use the standard prime weighted Mertens upper. Here $K=L/H^A+O(1)\gg H^2$ for every fixed $A$. We do **not** assert convergence of the untruncated logarithmic moment.

We will use a uniform Rankin bound for $S_K$ integers of size at most (3Y) with greatest prime at most $Y^{1/(100J)}$. Take either $\log Y\gg L$ and $t=(2J+10)H/\log Y$, or $\log Y\gg L/J$ and $t=10H/\log Y$. The product of tilted factors satisfies
$$
 \prod_{q\in Z_K,q\le Y^{1/(100J)}}(1-q^{-1+t})^{-1}\ll K+1. \tag{7}
$$
To see this, $tK=o(1)$ uniformly for $A>4$. Up to $\exp(C_2(K+1))$ the additional prime sum is at most $2t\sum (\log q)/q=O(tK)$. Above this threshold use (4) and partial summation to bound the additional sum by
$$
 O(t e^{t\log Y/(100J)}(1+H^2))=o(1).
$$
The exponent at the upper cutoff is at most (.04H) eventually in either choice. Higher Euler powers have a uniformly bounded sum as $t\to0$. The untilted product is (5), hence (7). Rankin now bounds the smooth count by $O(Y(K+1)e^{-t\log Y})$; fixed factors such as 3 in the size cutoff cause no change.

One ordinary cofactor count will be important: uniformly for $\log B\gg L/J$ and $B\le3X$,
$$
 |S_K\cap[B,2B]|\ll B K H^5/L^2. \tag{8}
$$
Use the second choice of tilt in (7) to delete the smooth $S_K$ integers (cost (O(BK/L^{10}))). On the rest choose one copy of the largest prime $q>B^{1/(100J)}$. Write $a=bq$, with $b\in S_K$. The $q$-interval is dyadic with log height $\gg L/J^2\$, so it exceeds the threshold in (3) when $A>4$. For each actual $b$ the count is $\ll(B/b) H J^4/L^2$, and (5) sums all $b$. Since $J\le H$, this proves (8). Repeated highest factors cause no multiplicity problem for an upper bound.

## 3. Moving-window largest-child proof

Study actual roots $p\sim X$ with $F(p)\le K$, and follow at most $J$ largest-child steps. For each nonterminal parent $p_i\$ write $p_i=a_i p_{i+1}+2s_i$, $a_i\in S_K, a_i\ge5, s_i=\pm1$. A step has *small* cofactor if $a_i\le X_0$. Prior to the first non-small step, fixing the prefix gives an affine root in the current parent at scale $Y\asymp X/A'$ with $A'=\prod a_i\le X^{.01}$, hence $\log Y\ge .98L$ eventually. The interval is covered by a bounded number of dyads, uniformly in the prefix length: the composed additive offset divided by its total multiplier is at most (1/2) from $a_i\ge5$. Reciprocal summation over all prefixes of length (i-1) costs at most $(2D_K)^{i-1}$.

At each such parent delete all steps whose actual largest child is at most $Y^{1/(100J)}$. This is an $S_K$-smooth $D(p_i)$ in the containing interval; each integer corresponds to at most two shifted parents. The first choice of tilt in (7) bounds its count by $O(YK L^{-2J-10})$. All choices of prefix and first bad step cost $O(X L^{-4})$ in total, in fact much smaller, since $(2D_K)^J\le (C L)^J$. Henceforth each tested largest child has log height $\gg L/J$. This is a deletion only for the upper bound.

### 3.1 A first large cofactor

At step $i\le J$ suppose $a>X_0$, after a fixed small prefix, with current parent scale $Y$. Split actual $a$ into dyads ([B,2B)); then $\log B\gg L/J$ and the child variable $t=p_i$ (renumbering this step's child) is restricted to a bounded-ratio interval of scale $Q\asymp Y/B$ with $\log Q\gg L/J$. We may use a containing interval of length a fixed multiple of $Q$. In this paragraph $t$ is the child of the $i$-th edge from the original root. Fix the signs and prefix. The $i$ recovered prime ancestor forms have positive slopes and rational zeros $c_\ell/a$ with nonzero distinct $c_\ell$. This follows from the affine compositions $z\mapsto a_j z+2s_j$: any composition starting at zero gives a first value of magnitude 2 and all following magnitudes strictly increase for $a_j\ge5$. A collision between different (a,a') requires $a'=(c_{\ell'}/c_\ell)a$. The collision graph has maximum degree at most $i^2$ and can be partitioned into at most $i^2+1$ colors. In each color the forms from distinct cofactor labels and the variable $t$ have distinct rational zeros. These are the literal actual cofactor labels, not independent synthetic choices.

Put $h=\lfloor H/(2i)\rfloor\ge2$ eventually, $w=C H^3/L$ for a sufficiently large constant $C$, and write
$$
 N_B=C' B K H^5/L^2,\qquad N_Q=C' Q H^3/L^2
$$
as numerical **upper bounds**, using (8),(3) for the actual cofactor and child counts respectively. For a color let $f(t)$ count its cofactor labels for which all $i$ ancestor forms are prime. Expand the $h$-th moment among prime $t$; a tuple with $j$ different labels has at most $h^{2(h-j)}N_B^j$ choices and $ij+1\le2\lfloor H\rfloor+1$ distinct prime forms including $t$. The coefficient heights are $X^{O(1)}$ with absolute exponent, because the small-prefix product is at most $X^{.01}$ and each $a\le O(X)$. The determinant product has log height $O(H^2L)$. Apply R04 sieve-moments $A$ (the explicit growing-dimension elementary Selberg upper). Its rough singular bound $(C H)^{ij+1}$ is allowed since the variable log-height is $\gg L/J\$, and $k=ij+1=O(H)$; $(C k/\log Q)^k(CH)^k\le w^k$. All tested prime values are above that sieve cutoff $Q^{1/(200k)}$, since $t\asymp Q$ and its ancestors are larger. The main term for this tuple class is at most $O(h^{2(h-j)}N_B^j Q w^{ij+1})$. The sum is bounded by a constant times the $j=h$ upper term: $N_B w^i/h^2\to\infty$ because $\log B\gg L/J\gg H^2$. The counting remainder is $O(N_B^h Q^{3/5})$, negligible against $Q w^{ih+1}N_B^h$ since $\log Q\gg L/J$. The same holds using the elementary moment expansion with actual counts smaller than these numerical bounds.

Minkowski over the colors now gives
$$
 (\sum_{t\,\mathrm{prime}}f(t)^h)^{1/h}
 \ll (i^2+1)N_B w^i(Qw)^{1/h}
$$
for the sum over all cofactors. Hölder on the actual $Z_K$ child set, whose cardinality is at most $N_Q$, bounds the count by
$$
 \ll (i^2+1)N_B w^i N_Q^{1-1/h}(Qw)^{1/h}
 \ll {Y K H^{10}\over L^4}(C H^3/L)^i .
$$
Here $L^{1/h}\le e^{4i}$ is absorbed in the absolute constant to power $i$, and $i^2+1\ll H^2$. Enlarge the $H^{10}$ constant power if necessary; all displayed powers are absolute and do not grow except the stated $i$-dependent factors. Summing $O(L)$ cofactor dyads, the prefix reciprocal choices and the signs, the total first-large contribution is bounded by
$$
 {X H^{C_3}\over L^3}
 \sum_{i=1}^{J}(C K H^3/L)^i
 \ll_A X/L^3 \tag{9}
$$
when $A>C_3+10$. No individual long-cofactor prime asymptotic is asserted here.

### 3.2 All small cofactors

If the largest-child branch ends at its first terminal after $j\$ edges, $1\le j\le J$, and all cofactors are small, fix their actual values and signs. There are (j+2) true prime forms: the terminal child, its genuine partner, and the $j$ ancestor primes. All rational roots are distinct as in the preceding argument; evaluating a composition at the integer root $\pm2$ of the partner cannot give zero because magnitudes strictly increase from a value of magnitude 2. The variable interval has log-height at least (.98L). Apply R04 $A$ with rough singular bound, and absorb $Q^{3/5}$ into the main upper since $j=O(H)$. Sum reciprocally over the small cofactors by (5); the count is at most
$$
 {C X H^4\over L^2}(C K H^2/L)^j. \tag{10}
$$
There is no need to assume the earlier distinct-root terminal event happens at all. At $j=1$, this proves the required one-step bound $O(X/(L^2 H^{A-6}))$. In deriving (2) we retain the actual triples at this first step rather than upper bound them. For $j\ge2$ the sum of (10) is $O(X/(L^2 H^{2A-8}))$.

If all first $J$ steps are small with no earlier terminal, the (J+1) prime forms for the last child and ancestors suffice, without its partner, giving $O(X H^2 L^{-1}(C K H^2/L)^J)$. Since
$$
 J\log(C K H^2/L)=-((A-2)/20+o(1))H,
$$
this is $O(X/L^3)$ for every sufficiently large fixed $A$. This includes a terminal exactly at step $J$ if needed for an upper bound. Equations (9),(10) and the smooth deletion prove (1), with an absolute $C_*$, say any sufficiently large fixed choice in place of the displayed crude exponents. More precisely, all false low roots other than the actual one-step terminal roots with $a\le X_0$ number
$$
 O_A(X/(L^2 H^{2A-C_*})). \tag{11}
$$
This is uniform in a smaller actual low gate, in particular $\|C(p)\|_1\le K$, since that implies $F(p)\le K$.

## 4. The actual integer low tail and common-cofactor calibration

Any integer in $A_X$ with $\|C(n)\|_1\le K$ has $F(n)\le K$ and belongs to $S_K$. Delete integers with greatest prime at most $X_0$ using (7), at cost $O(X/L^4)$. For the others write $n=a q$ using its largest prime $q>X_0$; $a\in S_K$, $F(q)\le K$.

First suppose $q\notin E$. For each fixed $a$ the actual dyad for $q$ has log height $L_q\gg L/J$, and $H_q=\log L_q=H+O(\log H)$. Apply (1) at this dyad with fixed parameter $A'=A-2$, which is legitimate for $A$ chosen large: eventually $K\le L_q/H_q^{A'}$ uniformly in all these dyads. Adjusting the harmless containing intervals or endpoint inequalities does not change the estimates. Therefore, for each $a$ the number of such nonterminal $q$ is
$$
 \ll_A (X/a)J^2/(L^2 H^{A-2-C_*}).
$$
Sum over $a\in S_K$ by (5) and absorb $J^2\le H^2$; the total is
$O_A(X/(L H^{2A-C_4}))$ for an absolute $C_4$.

Next suppose $q\in E$, but $a>X_0$. By (6),
$$
 \sum_{a\in S_K,X_0<a\le2X}1/a\ll_A K^2 J/L.
$$
The actual terminal prime count in each required dyad is at most $C(X/a)J^2/L^2$, by the two-prime upper sieve and $log q\gg L/J$. Summing proves the bound $O_A(X K^2 J^3/L^3)\ll_A X/(L H^{2A-3})$. Thus the entire integer low gate, apart from its true $q\in E,a\le X_0$ rows, has size
$$
 O_A(X/(L H^{2A-C_4})). \tag{12}
$$
The converse rows have no duplication: if $a\le X_0$, then $q\asymp X/a\gg a$ is the unique largest prime. By complete additivity and $C(q)=0$, $C(aq)=C(a)$ exactly.

On prime roots $p\in P_X$, the root label itself is above $B_X$ and omitted in $C$. For composite $D(p)$ all of its prime factors are at most $B_X$, and the actual history recursion gives $C(p)=C(D(p))$. Hence if $D(p)=a q$ with $a\le X_0,q\in E$, this is exactly $C(a)$, and $a$ is the uniquely determined cofactor of its largest child. At a terminal root we set $a=1$, and the same equality holds $(C(1)=0)$. Consequently the retained prime and integer rows in (11),(12) are exactly the actual $T_a$ and $E_a$ on the same filter $a\in\mathcal A$; not every element of $S_K$ is included in that filter. There is no use of independent divisibility or a presumed prime count on the terminal partner progression.

For either population and every discarded low row, the squared-vector outer product has Frobenius norm $\|C-\mu_z\|_2^2\ll L^2$, from the nonnegative $\ell^1$ vertex bound. Multiply (11) by $L^2/N\asymp L^3/X$, and (12) by $L^2/M\asymp L^2/X$. Each norm error is $O_A(L/H^{2A-C_*})$ with $C_*$ enlarged once. This proves (2) directly with actual centered vectors, without estimating the coordinate dimension. Notice that the prime and integer denominators are different, and the centering is by their *respective* actual means.

## 5. Meaning and limits

This enlarges R57's fixed zero-atom calibration to a tail cutoff of order $L/H^A\$, at the R55 target covariance precision $L/H^B$. The retained terms in (2) are explicit same-object arithmetic counts of true triples versus true terminal pairs; their differences have no proven sign. If the terminal palette is finite, both sets of retained terms vanish at large $X$, since $a\le X_0$ and the terminal label would have to be above $X^{1-o(1)}$; the entire signed lower-tail contribution is then $O_A(L/H^{2A-C_*})$. That does not imply the same statement for an arbitrary tail at fixed fraction of the mean, nor provide a positive lower.

The independent local PSD comparison of R56 concerns raw low-prime valuation tensors and does not order the covariance of these two populations. The full covariance gap is (2) plus the signed contribution from the complement $\|C\|_1>K$; it is not permissible to drop that complement because its signed covariance difference need not be positive. Thus this is a concrete separation of the extreme tail at nearly the height scale, with its common true terminal cofactors paid at the requested log-log norm precision. It is not a proof of a lower on the full R55 gap or on twin-prime infinitude. All new counting arguments here are paper estimates, with the stated R55 moment (and its external inputs) kept separate from elementary arithmetic and sieve steps.
