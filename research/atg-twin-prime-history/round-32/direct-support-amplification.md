# Direct support amplification for a growing actual prime palette

R32. The existing R23 terminal coverage theorem reaches every true terminal \(t\le(\log X)^c\) simultaneously for typical roots when \(c<1/4\), by an absolute quadratic concentration estimate. Here a different argument improves **coverage** to every fixed \(c<1/2\). It does not improve the R22 mean-square error or assert comparable relative weights of each covered terminal. It uses the R21 relative rare-child comparison (and hence its stated external Hughes input), BV, Brun--Titchmarsh, and an elementary two-form upper sieve. Neither twin infinitude nor an independent supply of terminal labels is assumed.

As before, \(D(p)=p-2e(p)\), \(e(p)\in\{1,-1\}\) represents \(p\bmod6\), and E is the literal genuine twin endpoint set above 3. The full actual tree of p uses all prime factors of D(p) with multiplicity when p is nonterminal, and stops at a terminal. Thus every nonterminal child is strictly smaller than p. For any finite set A of **actual** prime labels \(>3\), let
\[
 G_A=\{p>3\ {\rm prime}:\text{the genuine full tree rooted at }p
                              \text{ contains a label of }A\}.
\]
Equivalently \(G_A\) is the support of the actual probability of visiting A along the size-biased branch, since all genuine edge probabilities are strictly positive. The label p itself is visited. For \(p>2\max A+2\), the following is exact:
\[
 {\bf1}_{p\in G_A}={\bf1}_{\exists q\mid D(p),\ q\in G_A}.         \tag{1}
\]
For nonterminal p this follows from the full tree recursion. For a terminal p in this range, p and its actual partner D(p) are both terminal and outside A, so both sides are zero.

Write \(L=\log X,\ m=w(A)=\sum_{q\in A}1/q,\ Z=\max A\). Let \(\nu_X\) be the normalized log-weighted actual prime root law on \((X,2X]\). For each fixed \(0<\delta<1/4\), there is a fixed \(t_0=t_0(\delta)\) and a constant independent of \(A,Z,X\) such that, if \(\min A\ge t_0\),
\[
 \Pr_{p\sim\nu_X}(p\notin G_A)
  \ll_\delta \min\{1,V_A/L\},
 \quad
 V_A=\max\{1,\log(2Z),m^{-\delta/3}\}
                  \max\{1,m^{-1-\delta/3}\}.                   \tag{2}
\]
This estimate concerns support, not the conditional probability weight on A once it is present.

In particular for **every actual terminal** t (including the small fixed labels), uniformly in t,
\[
 \Pr_{p\sim\nu_X}(h_t(p)=0)
   \ll_\delta \min\{1,t^{1+2\delta/3}/L\}.
                                                                    \tag{3}
\]
Here \(h_t\) is the actual absorption probability at t. Consequently for every fixed \(c<1/2\), on one set of true roots of probability \(1-o(1)\) in each large dyad, the same full actual tree contains **every** existing genuine endpoint \(t\le L^c\). Indeed (3), with \(\delta\) sufficiently small in terms of c, gives the failure bound
\[
 \Pr\big(\exists t\in E,\ t\le L^c:\ h_t(p)=0\big)
       \ll_\delta L^{-1+c(2+2\delta/3)}=o(1).              \tag{4}
\]
The union bound does not require any density of the genuine endpoint set. The normalized uniform-prime root law has a bounded ratio to \(\nu_X\) on the dyad, so the same coverage conclusion holds for that law. Unlike R23, we do not conclude \(h_t(p)/\lambda_t\to1\) simultaneously over this larger palette, nor the R23 large multiplicity lower. An actual occurrence does at least give \(h_t(p)\gg\log t/L\) by the genuine telescoping edge probabilities.

## 1. A relative first-mark gain for rare divisor support

For an arbitrary subset B of primes \(5\le q\le X^\theta\), with a fixed \(0<\theta<1\), define
\[
 S_B=\sum_{q\in B}1/q,\quad
 M_B(p)=\sum_{q\in B}{\bf1}_{q\mid D(p)},\quad
 {\cal E}_X F=X^{-1}\sum_{X<p\le2X}(\log p)F(p).
\]
All sums over p concern true primes. The distinct-factor first moment has the uniform lower
\[
       {\cal E}_X M_B\ge(1-o(1))S_B-O_J(L^{-J})                \tag{5}
\]
with arbitrary prescribed fixed J. To prove this, split q at \(X^d\) with fixed \(d<1/2\) smaller than \(\theta\). Use BV for the two unit progressions modulo \(6q\) for \(q\le X^d\). Their total main coefficient is \(1/(q-1)\ge1/q\) after normalization, and the absolute error is arbitrary inverse-log over any subset of these distinct moduli. For \(q>X^d\) use the R21 relative rare-child theorem with indicator tag \(g(q)={\bf1}_{q\in B}\); their upper limit \(X^\theta\) lies in its permitted range \(X\exp(-L^{\alpha_1})\) for any of its fixed \(\alpha_1<1\) and all sufficiently large X. The resulting relative power saving and arbitrary additive error prove (5). No new asymptotic for two variable children is used.

For a small fixed parameter \(0<\varepsilon<1/4\), we also have
\[
 {\cal E}_X {M_B\choose2}
       \ll_\varepsilon S_B^2+C\varepsilon S_B+C S_B/L,          \tag{6}
\]
with the constant C of the last two terms independent of \(\varepsilon\). This decomposition of the two-child error is what permits an almost coefficient-one growth of support when \(S_B\) is small.

For distinct \(q,r\in B\), \(q<r\), with product \(qr\le X^{1-\varepsilon}\), apply Brun--Titchmarsh with modulus \(6qr\) to the two possible progressions \(p\equiv2e\bmod qr,\ p\equiv e\bmod6\). The total weighted count divided by X is \(O_\varepsilon(1/(qr))\): the log in BT's denominator is at least \(\varepsilon L-O(1)\), and \((q-1)(r-1)\asymp qr\). Summing yields \(O_\varepsilon(S_B^2)\).

For the remaining pairs \(qr>X^{1-\varepsilon}\), write
\[
           D(p)=a q r,\qquad 1\le a\le 3 X^\varepsilon .
\]
Fix the smaller prime q in B, a, and the sign e; drop the requirement \(r\in B\) but retain that r is a genuine prime and \(p=a q r+2e\) is a genuine prime. Since \(q<r\), only \(q\le\sqrt{(2X+2)/a}\) can occur. Hence the integer-variable interval for r has length of order
\(H_0=X/(a q)\ge c X^{(1-\varepsilon)/2}\), with r comparable to \(H_0\). The elementary two-form upper sieve (proved in §2) gives at most
\[
       C\frac{X}{a q L^2}F(aq),
 \qquad
       F(n)=\prod_{\substack{\ell\mid n,\ \ell>3\\ \ell\ {\rm prime}}}
                              \frac{\ell-1}{\ell-2}.            \tag{7}
\]
The bound is uniform in a and q, even when their product varies, since the sifted variable r has length at least a fixed power of X (uniformly for \(\varepsilon<1/4\)). For each prime \(q\ge5,\ F(aq)\le(4/3)F(a)\). The elementary divisor expansion gives
\[
 \sum_{a\le H}F(a)/a
 \le (1+\log H)\prod_{\ell>3}\left(1+\frac1{\ell(\ell-2)}\right)
 \ll1+\log H .                                                  \tag{8}
\]
Indeed expand \(F(a)=\sum_{d\mid a}g(d)\) with \(g(d)=\prod_{\ell\mid d}1/(\ell-2)\) for squarefree d supported on \(\ell>3\), zero otherwise, and sum the harmonic cofactor. Normalize (7) with \(\log p/X\ll L/X\), sum a and the two signs, then sum the surviving smaller tagged q. The answer is \(C(\varepsilon+1/L)S_B\), as required for (6). We neither assume relative asymptotics for near-product pins nor discard them at an absolute error larger than the rare tag. Upper sieving with the second true form r is essential in this part.

In particular, for any \(0<c_0<1\) chosen as close to one as desired, first choose \(\varepsilon>0\) sufficiently small, then a sufficiently small constant \(s_0>0\), and finally X sufficiently large. For \(S_B\le s_0\), (5)--(6) and Bonferroni give
\[
 {\cal E}_X{\bf1}_{M_B>0}
             \ge c_0 S_B-O_J(L^{-J}).                          \tag{9}
\]
The threshold \(s_0\) and all sufficiently-large constants are fixed, independently of the particular prime tag B. If \(B\subset G_A\) and \(X>2Z+2\), the indicator on the left is bounded above by \({\bf1}_{p\in G_A}\) by (1). We will select B from the same actual support set G_A, not from a newly sampled population.

## 2. Uniform upper sieves used here

We record the elementary upper bound to specify the needed uniformity in the forbidden sets (and in the coefficients of (7)). Consider an interval of integers of length O(H), with \(\nu_\ell\) forbidden residue classes modulo every prime \(5\le\ell\le z=H^d\), where \(1\le\nu_\ell\le2\). For fixed sufficiently small \(d>0\), the count avoiding all the classes is
\[
             \ll H\prod_{5\le\ell\le z}(1-\nu_\ell/\ell).       \tag{10}
\]
The constant is uniform in the actual residues. Here is a short Selberg upper-bound verification. Put \(P_z=\prod_{5\le\ell\le z}\ell\), \(g_0(d')=\prod_{\ell\mid d'}\nu_\ell/\ell\) for squarefree \(d'\mid P_z\), and \(h(d')=\prod_{\ell\mid d'}(1/g_0(\ell)-1)\). With cutoff \(R=H^{1/20}\), define \(G(R)=\sum_{d'\le R,\ d'\mid P_z}1/h(d')\). For real sieve weights \(\lambda_{d'}\) supported on those \(d'\) with \(\lambda_1=1\), square the sum of weights over simultaneous forbidden congruence divisors of each integer. This majorizes the indicator of no forbidden residue. The main quadratic form is
\[
 \sum_{d',e'}\lambda_{d'}\lambda_{e'}g_0([d',e'])
   =\sum_{\ell'\le R,\ \ell'\mid P_z}
      h(\ell')\left(\sum_{\ell'\mid d'}\lambda_{d'}g_0(d')\right)^2.
\]
This follows from \(g_0([d',e'])=g_0(d')g_0(e')/g_0((d',e'))\) and the divisor sum for \(1/g_0\). Set the inner variables to \(\mu(\ell')/(h(\ell')G(R))\) and recover the \(\lambda\)'s by Möbius inversion. The main quadratic form is then \(1/G(R)\), and \(\lambda_1=1\). The recovered weights have
\[
 |\lambda_{d'}|\le\prod_{\ell\mid d'}(1-g_0(\ell))^{-1}\le d' .
\]
For interval counting the error per modulus \([d',e']\) is \(O(\prod_{\ell\mid[d',e']}\nu_\ell)\le O(d'e')\); summing with the displayed weight bound is \(O(R^6)\). The full sum of \(1/h(d')\) over all squarefree products of the sifting primes is \(\prod_{\ell\le z}(1-g_0(\ell))^{-1}\). Dividing by it produces independent prime selections with probabilities \(g_0(\ell)\). Under this finite measure the expected log of the selected product is
\(\sum_{5\le\ell\le z}g_0(\ell)\log\ell\le2\log z+O(1)\)
by Mertens. Choose d so small that this is less than \(\frac12\log R\) for large H. Markov shows \(G(R)\) is at least half the full sum. Thus the main term is bounded by the right side of (10), and the \(O(H^{3/10})\) rounding is absorbed since the product is \(\gg1/(\log H)^2\). This proves (10) without uniformity assumptions on the forbidden residue sets.

For (7), sieve r in its interval with the excluded classes for r and \(a q r+2e\). If \(\ell\nmid aq\), the two classes are distinct; if \(\ell\mid aq\), only the r-class is excluded, since \(2e\ne0\bmod\ell\). The form values exceed the sifting threshold. The product in (10) is \(\ll F(aq)/(\log H_0)^2\), because \(\prod_{5\le\ell\le z}(1-2/\ell)\asymp1/(\log z)^2\). Since \(\log H_0\gg L\) uniformly for \(\varepsilon<1/4\), this proves (7) with the needed absolute constant.

The second application is an upper for roots missing the entire actual support. Define
\[
 S_A(u)=\sum_{\substack{q\le e^u\\q\in G_A}}1/q,\qquad
 g_A(X)={\cal E}_X{\bf1}_{p\in G_A}.
\]
For \(X>2Z+2\) a missing root p has no q in \(G_A\) dividing D(p). For each of the two signs, sieve the integers \(p\in(X,2X]\) by the ordinary primality exclusion \(p=0\bmod\ell\) and, at every \(q\in G_A,\ q\le X^d\), the additional distinct exclusion \(p=2e\bmod q\). We may drop the sign class modulo six for this upper, multiplying by two. Apply (10) with H=X, \(z=X^d\). Its product is
\[
 \prod_{5\le\ell\le z}(1-1/\ell)
       \prod_{\substack{q\le z\\q\in G_A}}(1-1/(q-1))
  \ll L^{-1} e^{-S_A(dL)} .
\]
Multiplying the resulting prime count by \(\log(2X)/X\) proves the uniform support upper
\[
        {\cal E}_X{\bf1}_{p\notin G_A}\ll e^{-S_A(dL)}.          \tag{11}
\]
No density estimate for \(G_A\) was used in constructing the sieve.

## 3. The almost coefficient-one support bootstrap

Fix the desired \(0<\delta<1/4\). Choose constants \(c_1<1,\ \theta'<\theta<1,\ 0<\beta<1\) sufficiently close to one that
\[
       \beta<c_1(\theta')^\beta,\qquad 1/\beta<1+\delta/3.       \tag{12}
\]
This is possible: first choose \(\beta\in((1+\delta/3)^{-1},1)\), then take \(c_1,\theta',\theta\) close enough to one. Set \(\sigma=\delta/3\). Apply (9) with some \(c_0>c_1\) sufficiently close to one, obtaining constant \(s_0\in(0,1)\). Choose \(t_0\) sufficiently large that \(1/t_0\) is much smaller than \((c_0-c_1)s_0\); decrease \(s_0\) or enlarge \(t_0\) if necessary. By strict descent, every q in \(G_A\) is at least \(\min A\), hence its reciprocal is at most \(1/t_0\).

Choose the starting log-height
\[
 u_0=C_\delta\max\{1,\log(2Z),m^{-\sigma}\},
 \qquad m=\sum_{q\in A}\frac1q .
\]
Take \(C_\delta\) sufficiently large that \(\theta'(u_0+\log2)\ge\log Z\), \(e^{u_0}>2Z+2\), and all scale thresholds in the estimates above hold. For \(u=\log X\ge u_0\) we claim
\[
               g_A(e^u)\ge c_1\min\{S_A(\theta u),s_0\}.       \tag{13}
\]
Indeed \(S_A(\theta u)\ge m\) because A is in its own support and all A lie below \(e^{\theta u}\). If \(S_A(\theta u)\le s_0\), apply (9) to its entire actual prime set \(B=G_A\cap[5,e^{\theta u}]\). If \(S_A(\theta u)>s_0\), take a subset of it with \(s_0-1/t_0\le S_B\le s_0\), by adding its prime labels until the last addition would exceed \(s_0\) (if equality occurs stop). Such a subset exists because every individual mass is at most \(1/t_0\). Apply (9) to this B. The small loss \(1/t_0\) is absorbed by the fixed margin \(c_0-c_1\). In either case the arbitrary additive term in (9) is negligible relative to \(\min(m,s_0)\), after choosing the fixed input power J with \(\sigma J>1\) and then increasing \(C_\delta\). This holds also for arbitrarily small m: if \(u\ge C_\delta m^{-\sigma}\), then \(u^{-J}/m\le C_\delta^{-J}m^{\sigma J-1}\), while \(m\ge s_0\) costs only a fixed absolute constant. This establishes (13) uniformly.

For clarity the conversion from this weighted dyad estimate to a growth rate with almost coefficient one uses an exact integral envelope, not a factor-of-two dyadic loss. For all \(v\ge u_0+\log2\),
\[
 S_A(v)-S_A(u_0)
 \ \ge \int_{u_0}^{v-\log2} \frac{g_A(e^u)}{u+\log2}\,du.       \tag{14}
\]
For each p counted in this integral \(\log p/(u+\log2)\le1\), and its contribution is at most
\(\int_{p/2}^p dX'/X'^2=1/p\), where \(X'=e^u\). All such p lie in \((e^{u_0},e^v]\). This proves (14) also at non-dyadic endpoints. Using (13) and enlarging \(C_\delta\) so \(\theta(s-\log2)\ge\theta's\) for \(s\ge u_*:=u_0+\log2\), we obtain
\[
 S_A(v)\ge m+c_1\int_{u_*}^{v}
                  \min\{S_A(\theta's),s_0\}\frac{ds}{s}.       \tag{15}
\]
Take the capped subsolution \(V(s)=\min\{s_0,m(s/u_*)^\beta\}\) on \([\theta'u_*,\infty)\). On its initial delay interval \([\theta'u_*,u_*]\), all A are already present, so \(S_A(s)\ge m\ge V(s)\). Where the power is uncapped, \(s V'(s)=\beta V(s)\le c_1 V(\theta's)\) by (12); where capped the derivative is zero and the same inequality holds. Integrating this differential subsolution and using (15) gives \(S_A(v)\ge V(v)\) on the next interval \([u_*,u_*/\theta']\). Repeat on successive intervals \([u_*(\theta')^{-j},u_*(\theta')^{-j-1}]\), where the delayed argument is already controlled. This proves the estimate for all v, including the cap crossing. It is a proof on the actual monotone prime harmonic sum, not an assumed stochastic recursion.

In particular a fixed positive harmonic mass \(s_0\) is reached by log-height
\[
 u_1\ll_\delta u_0\max\{1,m^{-1/\beta}\}\ll_\delta V_A.           \tag{16}
\]
For all \(u\ge u_1/\theta+u_0\), (13) then gives \(g_A(e^u)\ge c_1s_0\). Integrate by (14) from this new base. It follows that \(S_A(v)\) reaches any prescribed constant K by \(v\le C_{\delta,K}V_A\). This last step costs only a fixed multiplicative constant in log-height: integrating \(c_1s_0/u\) increases the harmonic sum by \(c_1s_0\) times the log of that multiplicative factor. All constants are independent of the size of A and Z.

## 4. Saturation of the actual support and coverage

Use the upper sieve (11) with the fixed exponent d from §2. Choose the constant K so large that its upper bound \(C e^{-K}\le\delta/2\). By (16) and the succeeding growth, \(S_A(d u)\ge K\) for all \(u\ge C'_\delta V_A\). The ordinary PNT gives \({\cal E}_{e^u}1\ge1-\delta/2\) uniformly for large u. Hence
\[
               g_A(e^u)\ge1-\delta\qquad(u\ge C'_\delta V_A).
\]
Now integrate (14) once more, starting at this last log-height. For \(v\ge C'_\delta V_A+\log2\),
\[
 S_A(v)\ge(1-\delta)\log\!\left(
               \frac{v}{C'_\delta V_A+\log2}\right).
\]
Applying (11) at \(v=dL\), for sufficiently large \(L/V_A\), yields
\[
 {\cal E}_X{\bf1}_{p\notin G_A}\ll_\delta(V_A/L)^{1-\delta}.
\]
For smaller \(L/V_A\) use the trivial count bound and enlarge the constant.

We can now recover the exact inverse-log power one in the final miss bound. Fix \(v_0=C'_\delta V_A+\log2\) sufficiently large. On any dyad with left log endpoint \(u\ge v_0\), the missed prime reciprocal mass is at most
\[
 \sum_{\substack{e^u<p\le2e^u\\p\notin G_A}}\frac1p
 \le \frac1u\,{\cal E}_{e^u}{\bf1}_{p\notin G_A}
 \ll_\delta V_A^{1-\delta}u^{-2+\delta}.
\]
Sum these dyads on the entire range above \(e^{v_0}\); their log mesh is \(\log2\), and the integral of the last bound is \(O_\delta(1)\). Thus even the whole high missed-label harmonic mass is bounded:
\[
             \sum_{\substack{p>e^{v_0}\\p\notin G_A}}\frac1p
                      \ll_\delta1.                            \tag{17}
\]
Mertens on all true prime labels now yields
\(S_A(v)\ge\log(v/v_0)-O_\delta(1)\) for every \(v\ge v_0\). Substitute \(v=dL\) into the same true support sieve (11) to obtain
\({\cal E}_X{\bf1}_{p\notin G_A}\ll_\delta V_A/L\) at large \(L/V_A\), with the trivial bound in the complementary range. Normalizing the log-weighted prime law changes the constant only. This proves (2) with its exact final inverse-log exponent: the preliminary power \(1-\delta\) sufficed to make the missed-harmonic-mass integral converge.

For \(A=\{t\}\) with \(t\ge t_0\) we have \(m=1/t\) and \(Z=t\), so \(V_A\ll_\delta t^{1+2\delta/3}\), proving (3) on that range even for general actual prime labels. For each of the finitely many labels \(5\le t<t_0\) that are genuine primes, choose a fixed prime \(q\ge t_0\) with \(q\equiv2\bmod t,\ q\equiv1\bmod6\) and \(q>2t+2\). Such a q exists by the prime theorem in a fixed reduced progression. Then \(t\mid D(q)\), so q is nonterminal and its real tree contains t. Any root containing q also contains t, whence (2) for \(\{q\}\) bounds the miss probability for t by \(O_{\delta,t_0}(L^{-1})\). There are only finitely many such choices and their constants can all be included in the constant of (3). Finally for the moving palette \(t\le L^c\), sum (3) over at most \(L^c\) labels, obtaining (4). This proof concerns one common root set, not differently chosen roots for different t. Every supplied label is already a genuine prime, and every terminal covered is already a genuine endpoint.

## 5. Difference from a mean-proportional variance estimate

The original R22 quadratic comparison has error \(O(L^{-b})\) for bounded real tests (b<1/2). Its Fourier transfer of the square of an additive shifted-prime test is absolute, and for a rare positive terminal harmonic function \(h_T\) it does not yet give an error proportional to \(\mu=\lambda(T)\). Positivity and the R28--31 relative source and ordered-visit laws do not themselves constitute such a two-sibling conditional covariance estimate. In particular the marginal first-moment relative law does not control simultaneous terms \(h_T(q)h_T(r)\) for arbitrary small sets of child factors, and ordered visits along one path are not the two factors in the quadratic harmonic recurrence. A proof of a relative weighted concentration statement still needs an appropriate improvement of that recurrence or other new input.

The present workaround needs only the zero/nonzero support recursion (1), so its two-child estimate (6) may drop one of the two tags in the near-product region. The resulting \(O(\varepsilon S_B)\), as opposed to a fixed absolute error or a fixed relative loss of unknown size, suffices for the support bootstrap. It is not the full signed quadratic comparison and cannot be substituted into R22 to conclude \(h_t(p)\sim\lambda_t\).

This enlarges the currently proved simultaneous actual endpoint coverage range from \(c<1/4\) to \(c<1/2\), under the same external rare-tag input. It is genuinely about existing labels in full prime genealogies; no new endpoint existence follows. If the true endpoint palette is finite then the growing palette eventually stabilizes, consistently with this conclusion.
