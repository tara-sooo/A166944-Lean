# Growing distinct predecessor marks and the sharp universal rank

We use the R118 positive true-parent and ordinary integer-model measures on the half-slab with $N=m+2$ hard rough. In a fixed band $I=[\exp L^a,\exp L^b]$, $0<a<b<1$, let $h=\sum_{r\in I}1/r\asymp H=\log\log x$ over actual primes and $V=\omega_I(m-1)$. S0 weights and cutoffs do not change.

## 1. Increasingly many distinct genuine marks

For integer $\ell\ge1$ set $B_\ell=(V)_\ell/h^\ell$ using the falling factorial, zero if $V<\ell$. For $2\ell\le h$ and $|F|\le1$,
$$
 \left|\sum_m \sigma(m)F(m)(B_\ell(m)-1)\right|
 \ll S_*e^{O(\ell^2/h)}\left(\ell/\sqrt h+\ell^2/h\right).
$$
In particular every $\ell=o(\sqrt{\log\log x})$ is allowed at $o(S_*)$ cost, independently on both measures and hence in their difference. It introduces ordered, distinct real $r_1,\ldots,r_\ell\in I$, each dividing $m-1$, with normalization $h^{-\ell}$, and the literal progression $m=1+(r_1\cdots r_\ell)t$. Products stay subpower; no row-dependent denominator appears.

R118 gives $\sum\sigma(V)_j\ll S_*h^j$ uniformly in $j\le h$ and $\sum\sigma(V-h)^2\ll S_*h$. Counting common indices of two ordered tuples gives
$$
 (V)_\ell^2=\sum_{i=0}^\ell\binom{\ell}{i}^2i!\,(V)_{2\ell-i}.
$$
Since $\binom{\ell}{i}^2i!\le\ell^{2i}/i!$, this bounds $\sum\sigma B_\ell^2\ll S_*\exp(\ell^2/h)$.

Pointwise $|B_\ell-1|\le(1+B_\ell)\ell(|V-h|+\ell)/h$. For $B_\ell\ge1$ use $B_\ell-1\le B_\ell\log B_\ell\le B_\ell\ell(V-h)/h$. For $B_\ell<1$ and $V\ge\ell$, replace each factor $(V-i)/h$ by its minimum with 1. The product only decreases and $1-\prod u_i\le\sum(1-u_i)$ for $0\le u_i\le1$. If $V<\ell$ the claimed upper is at least 1. Cauchy and the two moment estimates now give the result.

For finitely many disjoint bands the same proof inserts $\prod_j B_{\ell_j,j}$ at cost
$$
 \ll S_* \exp\!\left(O\!\left(\sum_j\ell_j^2/h_j\right)\right)
 \sum_j\bigl(\ell_j/\sqrt{h_j}+\ell_j^2/h_j\bigr)
$$
when $\ell_j=o(\sqrt{h_j})$. The mixed factorial upper uses the R118 progression bound on the union of the chosen distinct primes, uniformly with one constant. Expand the mixed seconds as above, then telescope and use Cauchy. No assertion uses ranks of order a positive power of $\log x$.

## 2. A sharp boundary for all bounded tests in the ordinary model

Uniform $o(S_*)$ cannot extend to $\ell\sim c\sqrt h$ for all bounded tests on both measures. Already in the ordinary integer model choose the subcohort where $q=N=m+2$ is a true prime and $q-2$ has no prime factor $\le w=L^A$. We do not require $q-2$ to be prime: no twin-prime supply is presupposed.

Under the probability obtained by normalizing this subcohort, for each **fixed** nonnegative $j$ and every fixed $B>0$,
$$ \mathbb E(V)_j=h^j+O_{A,j,B}(L^{-B}). $$
Keep the actual $\log(q-2)/L$ weight for this arbitrary-log precision. Each ordered selection of distinct band primes $d=r_1\cdots r_j$ imposes $q\equiv3\bmod d$. The parent model excludes $q\equiv2\bmod s$ for odd primes $s\le w$; 2 is automatic. Adjacent Bonferroni polynomials of rank comparable to $H$ have relative gap smaller than each fixed inverse log, since the sum of their local hazards is $O(\log H)$; all small moduli satisfy $\log e=O(H^2)$. Since the two prime ranges are disjoint and $r_i>3$, the conditions $q\equiv3(d)$ and $q\equiv2(e)$ give one reduced class modulo $de$. Each modulus occurs at most $j!$ times and is $x^{o(1)}$ for fixed $j$.

Ordinary Bombieri–Vinogradov, with maxima over classes and interval endpoints, yields arbitrary-log total error. Partial summation gives the same principal integral weighted by $\log(q-2)/L$ for each modulus. The normalizer $1/(L V_0(w))$ is common. At $j=0$ the subcohort mass $S_{\rm sub}\sim S_*=\Pi_2 x/L^2$ since the ratio of the product of $1-1/(s-1)$ over odd primes $s\le w$ to $V_0(w)$ tends to $2\Pi_2$. Before replacing it by its asymptotic, the $j$-th factorial mass equals the actual $S_{\rm sub}$ times the sum, over the distinct ordered primes, of $\prod(r_i-1)^{-1}$, to $O_{A,j,B}(S_{\rm sub}L^{-B})$. Take enough log precision to absorb the $h^j$ multiplication of the zero-th moment error. Repeat-index and $1/(r-1)$ versus $1/r$ corrections are $\ll_j(1+h)^j\sum_{r\in I}r^{-2}\ll_{B,j} L^{-B}$. This proves the stated moments.

They agree to this precision with the factorial moments of a Poisson variable with mean $h$. Converting to centered scaled moments gives $(V-h)/\sqrt h\Rightarrow Z$ standard normal (the normal law is moment-determinate). For $\ell/\sqrt h\to c\in(0,\infty)$, Taylor expansion on $V/h\to1$ yields
$$ \log B_\ell=c(V-h)/\sqrt h-c^2/2+o_{\mathbb P}(1). $$
The falling product contributes $-\ell(\ell-1)/(2V)+O_{\mathbb P}(\ell^3/V^2)$; $V<\ell$ has probability tending to zero. The second moment in §1 divided by $S_{\rm sub}\asymp S_*$ gives uniform integrability. Hence
$$
 \mathbb E_{\rm sub}|B_\ell-1|\longrightarrow
 \mathbb E|e^{cZ-c^2/2}-1|=4\Phi(c/2)-2>0 .
$$
Integrating separately on $Z>c/2$ and its complement gives the last equality. The bounded test $\mathbf1_{\rm sub}\operatorname{sgn}(B_\ell-1)$ therefore witnesses failure of universal $o(S_*)$ approximation on this genuine integer model.

**Scope.** This sharp boundary is for universal normalized mark insertion. It is not an impossibility statement for the particular S0 test, or even an obstruction proved on the true-parent measure by itself. The genuine progression always retains $N=3+dt$; no value for its signed comparison is supplied and no twin-prime lower follows.