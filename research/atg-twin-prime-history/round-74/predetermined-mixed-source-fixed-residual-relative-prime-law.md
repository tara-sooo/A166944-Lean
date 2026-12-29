# R74 lead: predetermined mixed rare products with fixed residual, at relative prime precision

R73's mixed rough-complement extraction preserves an existing genuine aggregate parent cohort, even for preceding moduli above the individual GRH range. In the strictly sub-half-power regime one can instead specify the entire mixed source **before** any parent prime is selected, use a fixed genuine six-unit residual, and prove a relative prime asymptotic on that support. This uses only ordinary rough factors, elementary Bonferroni, Dirichlet GRH, and R68's genuine conditional moment. It does not prove the relative prime asymptotic for the full *pure rare-tag* product, which is a different problem.

Write \(v=\log X,\ H=\log v,\ Y=\exp(H^3)\). Keep the fixed slope-zero \(G\) with its stated moment hypotheses. Fix a six-unit integer \(a_0\ge5\), a fixed \(0<\theta<1/2\), and any nonnegative genuine tag array \(w_d\) supported on six-unit \(d\le X^\theta\) with \(d/\varphi(d)\) bounded and with common charge bracket \(-C\Delta\le G(d)\le-c\Delta\). Assume \(\Delta\gg\sqrt{vH/\log H}\) (deep iterlog or fixed-fraction deficits are allowed). No inverse-log lower on the normalized source mass is needed. Take
\[
 t=\sqrt v(H/\log H)^{1/4}=o(\Delta),\qquad
 I_d=\left((X-2)/(a_0d),(2X-2)/(a_0d)\right].
\]
On each d let \(\mathcal B_d\) consist of the **predetermined** ordinary integers b in \(I_d\) such that
\[
        a_0db\equiv5\bmod6,\qquad P^-(b)>Y,\qquad |G(b)|\le t .
\]
All b are actual six-units. Define the finite nonnegative coefficient on genuine h by
\[
                 \lambda_h=\sum_{db=h}w_d\,1_{b\in\mathcal B_d}.
\tag{1}
\]
Multiple representations are deliberately summed. The true parent test is \(p=a_0h+2\) prime, \(p\sim X\), with sign \(p\equiv1\bmod6\). Thus every selected h has total log-height \(\log h=v-O_{a_0}(1)\), and the fixed literal residual is \(a_0\), not a post-selected residual from the parent. Our conclusion is
\[
 \boxed{\begin{split}
 \sum_h\frac{\lambda_h}{\varphi(h)}
     &=(1+o(1))\,\frac{\log2}{6}\,V_6(Y)
                                      \sum_d\frac{w_d}{\varphi(d)},\\
 \sum_h \lambda_h\,1_{a_0h+2\ {\rm prime}}
     &=(1+o(1))\,\frac{X}{2v}
                    \sum_d\frac{w_d}{\varphi(a_0d)}
                       \prod_{5\le\ell\le Y}
                          (1-g_{a_0d}(\ell)),\\
 V_6(Y)&=\prod_{5\le\ell\le Y}(1-1/\ell),\\
 g_m(\ell)&=\begin{cases}1/\ell,&\ell\mid m,\\
                          1/(\ell-1),&\ell\nmid m .
                   \end{cases}
 \end{split}}\tag{2}
\]
The products are over primes \(\ell\). Both estimates are uniform relative to the genuine rare weights, including their arbitrarily small total mass (if all weights are zero the identities are trivial). In particular the second sum is \(\asymp_{a_0} (X/v)\sum_h\lambda_h/\varphi(h)\).

## 1. Actual prime extraction with the ordinary rough-factor condition

Fix d and put \(m=a_0d\). A prime \(p\sim X\) with \(p\equiv2\bmod m,\ p\equiv1\bmod6\) defines its genuine integer \(b=(p-2)/m\) in \(I_d\). For any squarefree e made from odd primes \(\ell\ge5\), the actual further pin \(e\mid b\) is the single reduced class \(p\equiv2\bmod me,\ p\equiv1\bmod6\), including when e shares primes with m. GRH gives
\[
 \#\{p\sim X:p\equiv2\bmod me,\ p\equiv1\bmod6\}
    = \frac{(1+O(1/v))X}{2v\varphi(me)}
          +O(\sqrt X v^C).
\]
Here the common relative \(O(1/v)\) comes from the same logarithmic-integral main term for every modulus; in the Bonferroni sum one keeps that main term before its final replacement. The local ratio \(\varphi(m)/\varphi(me)\) is exactly the product of the displayed \(g_m(\ell)\). Truncate the exclusion of primes dividing b up to Y at two consecutive Bonferroni orders \(J,J+1\) with \(J\) even and \(J\asymp H\). Their maximal e and total number of terms are at most \(\exp(O(H^4))=X^{o(1)}\). All summed GRH errors remain power-small relative to \(X/(v\varphi(m)H^3)\), by the strict fixed half-power margin.

The corresponding independent local exclusions have total forbidden mass \(\sum_{\ell\le Y} g_m(\ell)\ll\log\log Y\ll\log H\), uniformly in m. Their Bonferroni gap is \(\le(eC\log H/J)^J=o(H^{-3})\), using the elementary symmetric-sum bound. The product main itself is bounded above and below by fixed positive multiples of \(V_6(Y)\asymp H^{-3}\): for each prime outside m its ratio to \(1-1/\ell\) is \(1-1/(\ell-1)^2\), and for primes dividing m the ratio is one. The infinite product of these factors converges positively. We obtain uniformly in every actual d
\[
 \#\{p\sim X:\ p=mb+2,\ p\equiv1\bmod6,\ P^-(b)>Y\}
       =(1+o(1))\frac{X}{2v\varphi(m)}
                                      \prod_{5\le\ell\le Y}(1-g_m(\ell)).
\tag{3}
\]

## 2. Remove charge exceptions on the same prime rows

Since \(m=a_0d\le X^{\theta'}\) for fixed \(\theta<\theta'<1/2\) and \(m/\varphi(m)\) is bounded, R68 gives, for every fixed even \(k\), the true conditional cofactor moment \(O_k(v^{k/2})\) on this base parent progression **before** imposing roughness. By Markov, the number with \(|G(b)|>t\) is at most
\[
    O_k\left(\frac{X}{v\varphi(m)}
                                  (\log H/H)^{k/4}\right)
              =o\bigl(X/(v\varphi(m)H^3)\bigr)
\]
by choosing a fixed \(k>12\). Thus the deletion is relative even to the smaller rough prime population (3). This proof uses neither an individual high-modulus prime estimate nor a sharply trimmed character sum. Summing the surviving positive counts against the genuine \(w_d\) directly proves the second asymptotic of (2), because each contribution in (1) is precisely a true row with that representation \(h=db\).

## 3. Natural mass on the predetermined source

For ordinary integers b in \(I_d\) with the single required reduced class modulo 6, the analogous elementary residue counts and Bonferroni give harmonic mass
\[
          \sum_{\substack{b\in I_d,\ m b=5\bmod6\\P^-(b)>Y}}b^{-1}
                   =(1+o(1))(\log2)/6\, V_6(Y).
\]
For example the integer interval counts have exact density \(1/(6e)\) for the additional squarefree divisor e; their same truncated sum has only \(X^{o(1)}\) total lattice remainder. Counts on subintervals and partial summation give the stated harmonic main, with relative error uniform on the full dyads of polynomial height. The ordinary fixed-moment upper deletes \(|G(b)|>t\) at a harmonic cost \(O((\log H/H)^{k/4})=o(V_6(Y))\), again for fixed \(k>12\). Finally
\[
   \frac1{\varphi(db)}
       =\frac1{\varphi(d)b}\prod_{\ell\mid b,\ \ell\nmid d}(1-1/\ell)^{-1}
       =\frac{1+o(1)}{\varphi(d)b}
\]
uniformly: b is Yrough and its number of prime factors is at most \(O(v/\log Y)\). Expand the positive sum of (1) over representations. This proves the first asymptotic in (2), without requiring \(b\) coprime to d.

All such h have \(G(h)=G(d)+G(b)=-\Theta(\Delta)\) on the same bracket, and every actual true parent has \(G(p)=G(h)+G(a_0)+O(1)\). Its full negative bracket therefore survives. For standard genuine source arrays \(w_d\le1\), distinct actual parent count differs from weighted incidence by at most the maximum actual d-divisor multiplicity, \(X^{o(1)}\); in a fixed number of polynomial-height tag bands it is bounded. If the initial source is power sparse, this theorem does not improve its leading density exponent.

The result provides genuine relative fixed-residual prime extraction for a **mixed** predetermined rare source, with one large ordinary rough factor. It is simpler than a marked Type I/II argument in this strict sub-half-power prescribed-d range. It does not produce a prescribed full product of rare negative-G tags: the variable rough factor is ordinary and is only required to have small total compensated fluctuation. Nor does this argument extend to arbitrary preceding d above the square-root range, where the R73 adaptive positive selector from an already established parent cohort is different. In particular the density of the original fixed-fraction source, the true adjacent-prime sign comparison, and new twin-prime terminal supply remain unresolved.


## 4. Fixed-power roughness and a bounded number of genuine additional labels for deep deficits

There is a second, complementary conclusion when \(\Delta\gg v^{3/4+\varepsilon_0}\) for some fixed \(\varepsilon_0>0\) (in particular fixed-linear deficits or the previously constructed fixed-stage deep iterlog deficits). In this case replace \(Y\) by \(Y_\delta=X^\delta\), for a sufficiently small **fixed** \(\delta>0\), and \(t\) by \(t_{\rm deep}=v^{3/4}\). In addition require that b be composite. Define the predetermined coefficient as in (1) with these modified conditions. Then
\[
 \sum_h \lambda_h/\varphi(h)\asymp_\delta
                \frac1v\sum_d w_d/\varphi(d),\qquad
 \sum_h\lambda_h\,1_{a_0h+2\ {\rm prime}}
        \gg_\delta (X/v)\sum_h\lambda_h/\varphi(h).
\tag{4}
\]
Every selected b has a bounded number of literal **actual** prime factors between 2 and \(O_\delta(1)\), all of size at least \(X^\delta\). Thus this variant prespecifies a mixed near-full actual low-history source with a fixed residual and just a bounded number of additional polynomial-height child labels. Their aggregate compensated charge is \(o(\Delta)\); the original rare density budget is not improved. Unlike (2), no sharp relative asymptotic at the fixed-power cutoff is asserted.

For proof fix \(0<\eta<1/2-\theta\). Use the positive upper and lower one-dimensional fundamental-lemma sieve weights at level \(X^\eta\) (on squarefree e, coefficients bounded by one). Their standard fixed ratio \(s=\eta/\delta\) is as large as necessary by choosing \(\delta\) small after \(\eta\). The exact true AP counts and the exact local probabilities \(g_m(\ell)\) of §1 still apply for every \(e\le X^\eta\). Their summed GRH errors are power-small relative to \(X/(\varphi(m)v^2)\) after this fixed strict margin, uniformly over d. The density is dimension one and its product compares to \(1/(\delta v)\) uniformly in m, as shown by the convergent product ratio in §1. Thus the genuine prime count with \(b\) \(X^\delta\)-rough is at least
\[
                    c_*\frac{X}{\delta v^2\varphi(m)}
\]
with a fixed \(c_*>0\) valid for all sufficiently small fixed \(\delta\) at the chosen \(\eta\).

A uniform elementary two-prime upper sieve for the distinct forms \(b\) and \(m b+2\) in the free b interval gives
\[
       \#\{b\in I_d:\ b,\ m b+2\text{ true primes}\}
                   \ll X/(v^2\varphi(m)).
\]
Indeed the interval has polynomial size \(\asymp X/m\), primes outside \(2m\) give two distinct roots, and primes dividing m remove just the zero-root of the b form; the usual local correction is \(\ll m/\varphi(m)\) times an absolute constant because \((m,6)=1\). The fixed sieve-level remainder is power-small. This upper is independent of the choice of \(\delta\). Choose \(\delta\) still smaller so that this entire b-prime contribution is less than a fixed half of the previous lower. The selected b is then genuinely composite and \(X^\delta\)-rough, hence has \(2\le\Omega(b)\ll_\delta1\), including multiplicities. 

By the same true fixed moment bound in §2, the actual \(|G(b)|>v^{3/4}\) rows before imposing either condition number \(O_k(X/(v\varphi(m))v^{-k/4})=o(X/(v^2\varphi(m)))\) for any fixed even \(k>4\). This deletion is legitimate even at the smaller rough-composite count. The corresponding ordinary rough-composite b harmonic mass is \(\asymp_\delta 1/v\) per full dyad, by the same fundamental lemma for ordinary integers and the ordinary prime upper \(O(B/\log B)\); using small enough \(\delta\) again makes the composite portion positive. Ordinary fixed moments remove the charge exceptions relatively, and \(\varphi(db)=(1+o(1))\varphi(d)b\) uniformly because now every b-factor is at least \(X^\delta\). Expand the positive sums as before to prove (4).

Subject to the separately established R74 absolute-residual moment refinement (which uses positive coefficients and does not require individual AP lowers), one may strengthen the charge cutoff here to \(\sum_{q^j\Vert b}j|G(q)|\le v^{3/4}\): the exact same Markov deletion pays the actual and ordinary exceptions. It then follows that each of the boundedly many appended high child labels has \(|G(q)|=o(\log q)\), so none of them by itself supplies a new fixed-fraction negative tag. This clarifies what the stronger bounded-factor near-full construction does and does not add.

