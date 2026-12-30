# An explicit whole-population comparison in the two genuine prime factors

We work on the *original*, unpinned, physical pair \(y=m+\epsilon=qs\), \(\epsilon=\pm2\), \(x^{.01}<q<s\) prime, with the literal [R120](../round-120/asymmetric-semiprime-matching-and-largest-factor-removal.md) weights \(A,B,P\). The two orientations may be treated separately. Write \(\Pi_2=\prod_{p>2}(1-(p-1)^{-2})\), \(L=\log x\), \(H=\Pi_2 x/L\). This paper gives a real whole-domain signed comparison for any product of two independently chosen tests on the individual prime factors, and an explicit obstacle to using that comparison after restricting to the genuinely live high-rough parent set. We do not claim the required upper on that set.

For \(z\ge1\) set
\[
 G_z(m)=2\Pi_2
 \sum_{\substack{t\le z\\t\ {\rm odd,\ squarefree}}}
 \ \prod_{p\mid t}\frac{1-(p-1)1_{p\mid m}}{p-2} .
 \tag{1}
\]
The empty product is one. Fix \(0<\sigma<1/2\). For every \(N>0\), uniformly over arbitrary real tests \(|h(q)|,|g(s)|\le1\),
\[
 \left|\sum_{y=qs} A(y)h(q)g(s)
      \{\log m\, [P(m)+A(m)]-B(m)-G_{x^\sigma}(m)\}\right|
       \ll_{N,\sigma} x/L^N .                                  \tag{2}
\]
There is no small divisor of \(m\) named or required here. Both genuine source types on \(m\) remain present. This is a result on the *combination* in braces, not three separate approximations for prime, semiprime and higher-degree parents. In particular (2) does not evaluate \(R_A\), \(S\), or \(Q_{AA}\) separately.

## 1. The actual short main with a character left on the partner

Use the two short sums \(T_1,T_2\) of [R121](../round-121/short-divisors.md). On all parents the Vaughan decomposition and the exact squarefree-semiprime matching in R120 give
\[
 T_1-T_2=\log m\, [P(m)+A(m)]-B(m)
\]
up to errors with absolute sum \(O(x^{1-c})\) for some \(c>0\), allowing logarithms. These errors are the prime powers and the proper-prime-power complementary factors when the largest-factor gate removes a higher-degree parent. They remain negligible with any bounded partner weights.

Apply the [character splitting](two-factor-rectangle-transfer.md) with \(b=b'=1\) and \(K=1\), **retaining** small primitive characters. Above \(t=L^J\) (where \(t\) is the primitive conductor, and \(J\) is large depending on the requested precision) the bilinear large sieve directly bounds the discrepancy; the two prime slots need not individually satisfy Siegel–Walfisz for the chosen tests. For each retained conductor \(t\le L^J\) the \(T_2\) term has zero coefficient to arbitrary log precision after imposing \(t\mid d\ell\), by the coprime Möbius sum with no logarithmic derivative. There are only polylogarithmically many local divisors and characters. On \(T_1\), \(t\mid d\) and \(d\) is odd squarefree, so all other \(t\) give zero. Substitute \(d=t f,(f,t)=1\). The \(\log(m/t)\) term has zero main; the negative-logarithm term is
\[
 \frac{\mu(t)}{\phi(t)}\,2\Pi_2\prod_{p\mid t}\Big(1-\frac1{p-1}\Big)^{-1}
       =\frac{2\Pi_2\mu(t)}{\prod_{p\mid t}(p-2)} .
\]
This is the actual derivative main of R121 (2), now conditioned on \(t\mid d\). Control the \(\log m\) by partial summation or common endpoint boxes before discarding its zero main; a bounded error per row would not suffice. The primitive character factor is \(\sum_{\chi \bmod t}^{*}\overline{\chi(\epsilon)}\chi(y)\). Here all slots of \(y\) are larger than \(t\), hence units. For squarefree odd \(t\), the Chinese remainder theorem and ordinary character orthogonality give \(\prod_{p\mid t}((p-1)1_{p\mid m}-1)\). Combined with \(\mu(t)\) this yields exactly the \(t\)-term of (1). We obtain (2) initially with \(G_{L^J}\).

For extending the cutoff, reverse the same finite identity on each larger squarefree \(t\). On units the summand becomes \(2\Pi_2\mu(t)\sum_{\chi}^{*}\overline{\chi(\epsilon)}\chi(y)/\prod_{p\mid t}(p-2)\). If \(t\) meets \(q\) or \(s\), these character terms vanish whereas (1) need not. This discrepancy is power-small: for \(\ell=q\) or \(s\), \(\ell\nmid m\), so terms with \(\ell\mid t\) cost \(1/(\ell-2)\) times the absolute divisor envelope on the other primes. Uniformly,
\[
 |G_z(m)|\ \le\ 2\Pi_2\,\tau(m)\!
  \sum_{\substack{u\le z\\u\ {\rm odd,\ squarefree}}}\frac1{\prod_{p\mid u}(p-2)}
   \ \ll x^{o(1)}L
\]
by splitting off the primes of \(t\) dividing \(m\); see the Euler calculation below. Thus nonunits cost \(O(x^{1-.01+o(1)})\) in total. Also \(\phi(t)/\prod_{p\mid t}(p-2)\ll L^{O(1)}\) by the prime harmonic bound. The primitive large sieve on \(Q<t\le2Q\), followed by Cauchy on the separate bounded factor tests, now gives
\[
 \ll L^{O(1)}\bigl(Q\sqrt x+x/\sqrt U+x/\sqrt V+x/Q\bigr)       \tag{3}
\]
on each common outer box, \(q\asymp U\gg x^{.01},s\asymp V\gg\sqrt x,UV\asymp x\); use the classical [large sieve](https://doi.org/10.1112/S0025579300004708). The endpoint \(Q\le x^\sigma\) lies strictly below \(\sqrt{x}\). Above a sufficiently high log power the final term pays any prescribed log precision. One can use partial summation/Perron cutoffs here, or obtain the endpoint precision by the same elementary boxes as follows. For a fixed polynomial-size shell the elementary power-resolution proof in §2 applies. For the intermediate shell \(L^J<t\le x^{\sigma_0}\) (any fixed \(0<\sigma_0<\sigma\)), use boxes of relative width \(L^{-T}\) and charge the absolute \(|G|\) on bad product endpoints by a fixed divisor moment and Cauchy: \(\sum_{m\le x}\tau(m)^2\ll xL^3\), the bad slabs have \(O(x/L^T+1)\) integers, and the \(q=s\) ordering boundary has \(O(x/L^T+\sqrt x)\) candidate pairs (ordered multiplicity bounded). The same estimate pays smooth weight errors at arbitrary log precision. There are only \(L^{O(T)}\) common boxes; choose \(T\), then \(J\) sufficiently large, then the Möbius error precision. Together these estimates permit extension from \(L^J\) to \(x^\sigma\) and prove (2).

## 2. A change in the polynomial cutoff is invisible to separated tests but large throughout the high-rough gate

For any fixed \(0<\sigma_1<\sigma_2<1/2\), let
\(K_*(m)=G_{x^{\sigma_2}}(m)-G_{x^{\sigma_1}}(m)\). There exists \(c>0\), depending only on these exponents and the source cutoffs, such that
\[
     \sup_{|h|,|g|\le1}\left|\sum_{y=qs}A(y)h(q)g(s)K_*(m)\right|
                         \ll x^{1-c}.                           \tag{4}
\]
This is stronger than subtracting (2), because **the entire shell is polynomial**. In (3) each term now saves a fixed power on every dyadic strip. Cover the factor ranges with boxes of multiplicative width \(1+x^{-\eta}\), with \(x^{2\eta+o(1)}\) boxes, and choose \(\eta\) small enough to retain a power. Sum interval and ordering boundary errors against the absolute bound \(x^{o(1)}\) for (1): the slab endpoints cost \(O((x^{1-\eta}+1)x^{o(1)})\), the diagonal \(O((x^{1-\eta}+\sqrt x)x^{o(1)})\), and the variation of \(\log q/\log y\) on the retained boxes costs the same. Use \(q=x^{.48}\) as an exact box edge. Each \(y=qs\) has at most two orderings before resolving the diagonal. This proves (4) for the genuine weights and half-slabs, not just rectangular surrogate supports.

On *every* parent with \(P^-(m)>x^{\sigma_2}\) the same shell is positive and
\[
 K_*(m)=(\sigma_2-\sigma_1)L+O(1).                               \tag{5}
\]
Indeed the sum of \(1/\prod_{p\mid t}(p-2)\) over odd squarefree \(t\le z\) is \((2\Pi_2)^{-1}\log z+O(1)\). To see the constant, its Dirichlet series divided by \(\zeta(1+w)\) has Euler product
\((1-2^{-1-w})\prod_{p>2}(1-p^{-1-w})(1+p^{-w}/(p-2))\);
its value at zero is \(1/(2\Pi_2)\). Its coefficients have a finite absolute small positive power moment, by the \(O(p^{-2})\) local linear difference and quadratic term. Convolve back with \(1/n\) and sum the harmonic progression to obtain the formula.

The live subset in our application is not just an arbitrary set of integers. Put
\[
 \mathcal H=\{\,m\text{ squarefree},\ P^-(m)>x^{.003},\
                    P^+(m)\le x^{.52},\ \Omega(m)\ge3\,\}.
\]
On this set the original higher-degree gate is retained (there is no assertion that \(B(m)\ne0\) pointwise). On actual \(A\)-partner pairs,
\[
                       \sum_{\mathcal H}A(y)\gg x/L^2.            \tag{6}
\]
Here is a direct ordinary-level proof. Require three distinct true prime divisors of \(m\) with log heights respectively \([.150,.152],[.160,.162],[.171,.173]\). Their product \(b\) has height in \([.481,.487]\). Each of the three factors is below the ceiling, and \(m/b\le x^{.519}(1+o(1))<x^{.52}\). In the genuine \(A\)-source sift \(b\mid m\) further by all primes below \(x^{.003}\) at extra level \(x^{.009}\). They are coprime to the three markers; \(y\) is odd, and the odd sieve density is \(1/(p-1)\). The combined fixed-class level is at most \(x^{.496}\) and the modulus representation multiplicity is bounded by a fixed divisor power. The [ordinary true-source product distribution](../round-121/short-divisors.md) therefore pays all remainders. The lower linear sieve at \(s=.009/.003=3\) has strictly positive lower factor. Hence the weighted incidence count is bounded below by a positive constant times \((\sum_y A(y))(\sum_b1/\phi(b))\prod_{3\le p\le x^{.003}}(1-1/(p-1))\gg x/L^2\). The sum over the three disjoint polynomial prime bands tends to a positive constant. Squareful parents on this rough support cost \(O((x^{1-.003}+\sqrt{x})x^{o(1)})\), and there is bounded marker multiplicity because all marked primes exceed \(x^{.15}\). This proves (6) with no assumption on the sign of the original \(B\).

For example use \(\sigma_1=.001,\sigma_2=.002\). By (5)–(6) the actual \(\sum_{\mathcal H}A(y)K_*(m)\) is at least \(c_0 H\) for some \(c_0>0\) on every sufficiently large slab. On the whole \(A\)-source, (4) holds instead. Consequently for any sum \(\Phi(q,s)=\sum_i c_i h_i(q)g_i(s)\) with bounded normalized factors and \(C=\sum_i|c_i|\),
\[
 \sum_{y=qs} A(y)|K_*(m)|\,|1_{\mathcal H}(m)-\Phi(q,s)|
               + O(C x^{1-c})\ \ge\ c_0 H .                      \tag{7}
\]
In particular even a growing budget \(C=o(x^c/L)\) cannot replace this high-only gate to \(o(H)\) precision in the indicated analytic norm. This concerns the expressly specified factor tests and weighted norm, not general algorithms. The genuine positive in (5) is a *kernel* signal localized on this gate: it is **not positive signed \(B(A-aP)\)**. Treating (2) as if it remained valid after arbitrary parent-dependent selection would thus be wrong even at main order. The needed upper on the high-only original contrast from R136 remains open.
