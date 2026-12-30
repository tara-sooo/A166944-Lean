# Ordinary Collatz components on a genuine prime with a sifted fixed-shift neighbor

Let \(T\) be the ordinary shortcut \(3n+1\) map, \(L=\log x\), \(I=(x,2x]\), \(b_x(f)=x^{-1}\sum_{n\in I}f(n)\).
Weights \(0\le f\le1\) are *exact* \(T\)-invariants, uniformly, including sums of indicators of whole merging components. We do not impose a conjectural probability law on the components. Let
\[
 C_x(f,z)=x^{-1}\sum_{p\in I}(\log p)\,f(p)\,1_{P^-(p+2)>z},\qquad
 V(z)=\prod_{3\le\ell\le z,\ \ell\ {\rm prime}}(1-1/(\ell-1)).
\]
The prime and its neighbor are the literal pair \(p,p+2\). The prime 2 is omitted in the local product because these large primes are odd. Uniform comparisons below are to the **natural relative normalization** \(V(z)\asymp1/\log(2z)\).

**Results on Dirichlet GRH.** Using the quantitative finite coalescence input specified below:
1. For \(3\le z=x^{o(1)}\), \(C_x(f,z)/V(z)=b_x(f)+o(1)\) uniformly in \(f\) along that choice of \(z=z(x)\). Thus the distribution of the component of a genuine prime with this genuine sifted neighbor agrees in total variation with the current ordinary integer component law, not merely with a dyadic limit if one exists.
2. If a component has \(b_x\ge b>0\) on unbounded dyads, then for some **fixed** \(\eta=\eta(b)>0\) it contains \(\gg_b x/L^2\) genuine primes on those dyads whose neighbors are composite, have *no prime factor* \(\le x^\eta\), and hence have at most \(K(b)<\infty\) prime factors counted with multiplicity. We may even demand that no factor of the neighbor be a true lower twin label. The cutoff and finite factor bound here can depend on the component; no claim about \(K=2\), the R124 fixed cutoff, or a new twin follows.
3. With external [U], Part II §3 in the [R125 source audit](../round-125/sources.md), (2) applies to **each actual merging component**, including any nonconvergent component if there is one. Without [U], (1) and (2) with their stated population hypotheses still hold. Quantitative GRH is needed for the mean square of true primes in progressions; mere Dirichlet equidistribution of fixed progressions does not suffice.

## Which inputs already exist

[Petojević–Tamura, arXiv:2611.39424v1](https://arxiv.org/abs/2611.39424v1) already prove in Theorem 12.53 the qualitative RH prime/integer equality uniformly even for invariant sets with bounded finite defect. The unsifted prime sampling in this round is an independent quantitative derivation of that qualitative phenomenon, **not a priority claim**. Their Corollaries 12.49 and 13.35 give almost-boundedness and upper-density transfers on a more strongly restricted population (genuine primes with a prime or rough two-prime neighbor). An upper estimate for the frequency of a specified set in that population does not imply the present lower bound for an individual positive-density component. Conversely, our factor bound \(K(b)\) cannot be substituted for their two-prime restriction.

For translations we use [their Theorem 13.19 and equation (13.25)](https://arxiv.org/html/2611.39424v1), with canonical \((\ell,m)=(2,3)\), \(3<4\); their Remark 12.14 attributes the standard case to [Leen, *Exact rates in Collatz synchronization*, Theorem 2.11](https://doi.org/10.5281/zenodo.23268751). For any nonzero integer translation \(j\) and integer \(n\ge1\), the proportion of binary residue classes modulo \(2^n\) not yet exhibiting balanced coalescence is at most
\[
               C\sqrt{(1+\log(2+|j|))/(n+1)}.                        \tag{1}
\]
This is a *finite class* assertion: on every good class the two positive integer trajectories meet, at a common time with the same number of odd steps. It is much stronger in its displacement dependence than the elementary chaining argument in the [first mixed-window paper](mixed-windows-on-the-actual-chen-population.md). With just the latter proof one obtains item 1 for \(\log z=o(\sqrt L)\), not (2). We use (1) as an external paper theorem, not a Lean verification.

## 1. Keep the sifting gain when moving \(f\)

Choose a fixed \(s_0=\lfloor(\log_2 x)/4\rfloor\), \(Q=2^{s_0}\). On each single admissible binary progression \(p\equiv c\bmod Q\) there are at most
\[
                C_1 x/(Q L\log(2z))                                   \tag{2}
\]
primes in \(I\) with \(p+2\) \(z\)-rough, uniformly for \(3\le z\le x^{\epsilon_0}\), where \(\epsilon_0>0\) is small absolute. Indeed on \(p=c+Qv\), the interval length is \(x/Q\gg x^{3/4}\). Sieve the first form to \(w=x^{\epsilon_0}\) and the second to \(z\); at odd \(\ell\le z\) the two forbidden roots are distinct, whereas only one root is used for \(z<\ell\le w\). Non-reduced binary classes contain no large prime. For completeness the dimension-one/two Selberg upper has denominator
\(G(R)=\sum_{d\le R}\mu^2(d)\prod_{\ell\mid d}\rho(\ell)/(\ell-\rho(\ell))\), primes restricted to \(3\le\ell\le w\), \(\rho(\ell)\) the stated root count, \(R=x^{1/50}\).
The untruncated Euler product is \(\asymp\log w\,\log(2z)\). In its normalized product measure the expectation of \(\log d\) is \(\sum\rho(\ell)\log\ell/\ell\le2\log w+O(1)\). Choose \(\epsilon_0<1/500\); Markov shows the truncated sum is at least a fixed fraction of that product. The upper square-weight has coefficients of absolute value at most 1 (from the standard explicit Selberg weights) and a rounding error \(O(R^{2+o(1)})\) using at most \(2^{\omega([d,e])}\) residue classes per term. This is power-small relative to (2). This proof also applies with \(Q=1\) and variable \(v\) in a comparable long interval, or with one extra odd prime excluded from sieving at bounded cost.

On a good class for translation \(-j\), \(f(p-j)=f(p)\). For \(1\le j\le h\le x^{1/3}\), applying (2) to the exceptional classes from (1) gives
\[
 \sum_{\substack{p\in I\\P^-(p+2)>z}}(\log p)\,|f(p-j)-f(p)|
       \ll x V(z)\sqrt{(1+\log(2h))/L}.                              \tag{3}
\]
The gain \(V(z)\) was retained *before* taking an absolute value over any auxiliary sieve divisors. Replacing \(f(p)\) by its backward \(h\)-term average costs the right side of (3). Interchange the sums to get
\(\sum_{n\in I} f(n)\,h^{-1}\sum_{n<p\le n+h}(\log p)1_{P^-(p+2)>z}\).
The two end strips cost \(O(hL)\) before dividing by \(x\), by counting all possible integer positions. We never claim invariance of the shifted roughness mask.

## 2. Short intervals of sifted genuine primes, in mean

Let \(D\ge z\), \(s=\log D/\log z\), \(h=\lceil D^4 L^{12}\rceil\), with \(D\le x^{1/20}\); thus \(h<x^{1/3}\) and \(h=o(\sqrt x)\). We use the elementary uniform version of the [fixed progression variance](fixed-progressions-and-full-terminal-fingerprint.md), for odd \(d\le D\), \((a,d)=1\):
\[
 \sum_{n\in I}\big|\vartheta(n+h;d,a)-\vartheta(n;d,a)-h/\varphi(d)\big|
                    \ll x\sqrt h\,L^2+O(hL).                         \tag{4}
\]
To check uniformity, the error in the cited [explicit formulas, Lemmas 1–2](https://doi.org/10.1007/s00208-026-03383-y) with truncation \(x/2\) is \(O(\log^2(dx))=O(L^2)\). The classical unit zero count is \(O(\log(d(2+|t|)))=O(L)\) up to height \(O(x)\). Removing missing Euler factors in the imprimitive case costs \(O(L\log(2d))=O(L^2)\), and prime powers in an interval of length \(h=o(\sqrt x)\) cost \(O(L^2)\). Consequently the Gram row bound \(O(L^2)\), multiplicative-to-additive average, and second-moment bound \(O(xhL^4)\) in that proof are absolute in this range. Character orthogonality uses an average over \(\varphi(d)\) characters, with no factor \(\varphi(d)\) in the unnormalized progression error. Take Cauchy–Schwarz and allow two incomplete unit intervals to obtain (4). Dirichlet GRH is assumed for all arising conductors.

On the actual prime subset of each individual short interval use upper and lower fundamental-lemma divisor weights \(\lambda_d^\pm\) for \(P(z)=\prod_{3\le\ell\le z}\ell\), with level \(D\), \(|\lambda_d^\pm|\le1\), supported on squarefree \(d\mid P(z)\). Their divisor sums bound the indicator above and below pointwise. With density \(g(d)=1/\varphi(d)\), Mertens gives uniform sieve dimension one, including the harmless factor at 3. The standard fundamental lemma (dimension one, e.g. [Tao, Notes 4, Lemma 17 and Corollary 19](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/)) gives
\[
             \sum_d\lambda_d^\pm g(d)= V(z)(1+O(\epsilon(s))),\qquad
                       \epsilon(s)\longrightarrow0\quad(s\longrightarrow\infty).
\]
Only the corresponding one-sided lower/upper bounds, with absolute uniform constants, are needed. Equivalently one may use the upper and lower dimension-one beta-sieve main terms tending to 1. The progression for \(d\mid p+2\) is the single unit class \(-2\bmod d\). Multiply the inequalities by \(f(n)\ge0\), sum in \(n\), use (4) taking absolute values for at most \(D\) terms. Thus the relative error in the normalized comparison, including (3), is at most
\[
 \left|{C_x(f,z)\over V(z)}-b_x(f)\right|
 \ll \sqrt{(1+\log(2h))/L}+\epsilon(s)
       +{D L^2\log(2z)\over\sqrt h}
       +{(h+D)L\log(2z)\over x}.                                    \tag{5}
\]
There is no assertion that an individual short interval has the prime main term.

For item 1 choose, for example, \(\log D=(L\max(\log(2z),\log(2L)))^{1/2}\). This is \(o(L)\) and \(\log D/\log z\to\infty\) if \(\log z=o(L)\); eventually \(D\le x^{1/20}\). Each error in (5) tends to zero, including the third since \(\sqrt h\ge D^2L^6\). Normalization at \(f=1\) converts the uniform absolute bound for all component unions to total variation. With only the elementary binary descent replace the first term by \((1+\log h)/\sqrt L\), and choose \(\log D=(\sqrt L\max(\log(2z),\log(2L)))^{1/2}\) when \(\log z=o(\sqrt L)\).

For item 2 first fix \(s\) large enough that the second error is \(<b/8\), then choose positive \(d_0<1/20\) sufficiently small that the first error at \(D=x^{d_0}\) is \(<b/8\) for all large \(x\). Set \(\eta=d_0/s<\epsilon_0\), \(z=x^\eta\). The other errors vanish. On dyads with \(b_x(1_{\mathcal C})\ge b\), the logarithmic mass is \(\ge (b/2)xV(z)\gg bx/(\eta L)\), with an absolute Mertens lower constant. For actual counts divide by \(L+O(1)\). The ordinary twin upper on the same dyad costs at most \(C x/L^2\); reduce \(\eta\) further, increasing \(s\) if necessary while leaving the first-term budget intact, to make that loss at most one quarter of the preceding actual lower. The surviving mate is composite, and
\(\Omega(p+2)\le\log(2x+2)/(\eta L)\le K(b)\) for a fixed integer \(K(b)\). All multiplicities are included. No inference that the mate is a semiprime is possible from this upper bound.

## 3. Optional: require that the actual neighbor have no genuine terminal factor

For \(z\to\infty\), including the fixed power just selected, only \(t>z\) can be a terminal divisor of a surviving \(p+2\). For \(z<t\le x^{1/4}\), fix that *actual* lower twin label. Write \(p=t v-2\), with \(v\) \(z\)-rough. The variable \(v\) ranges over length \(x/t\ge x^{3/4}\). Sieve \(v\) to \(z\) and \(t v-2\) to \(x^{\epsilon_0}\). The proof of (2), omitting the single prime \(t\) if necessary, gives \(O(x/(t L\log z))\). Brun's twin upper and partial summation give \(\sum_{t>z}1/t\ll 1/\log z\). For \(t>x^{1/4}\), write \(p=at-2\) as in the [full fingerprint tail proof](fixed-progressions-and-full-terminal-fingerprint.md), now with \(a\le(2x+2)x^{-1/4}\) also \(z\)-rough. The fixed-\(a\) three-prime upper there is \(O(x(\log(2L))^C/(aL^3))\), and the ordinary rough harmonic sum over \(a\) is \(O(L/\log z)\) by an Euler product. These two losses are collectively
\[
        O\!\left({x\over L\log z}
         \left({1\over\log z}+{(\log(2L))^C\over L}\right)\right)
                    =o\!\left({x\over L\log z}\right).
\]
This is absolute in the component choice, and small compared with the retained positive count in item 2. In particular positive supply persists after discarding all terminal factors and all twin endpoints. For the subpower regime \(\log z=o(L)\) the twin upper itself is already \(o(x/(L\log z))\).

**Boundary of the conclusion.** We pay for the two-term arithmetic condition at its true relative scale and put genuine almost primes of component-dependent bounded order on the opposite side of a genuine prime. The exponent has not been made large enough to force even two factors, nor uniformly at the fixed R124 geometry for an arbitrary component. In fact the nontwin and no-terminal restrictions above illustrate how an actual positive theorem can hold without supplying a single new twin. A fixed-gap signed comparison of the R124 coefficient on its own physical population remains a separate missing result.
