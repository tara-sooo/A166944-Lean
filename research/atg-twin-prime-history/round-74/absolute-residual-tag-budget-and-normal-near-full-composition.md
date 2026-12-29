# R74: an absolute tag budget on real prime progressions, and controlled near-full composition

R73 gives a relative near-full selector by taking the entire rough complement of the actual residual in an already supplied rare-prime AP cohort. It does not guarantee a negative profile at the individual new tags. This note gives a much stronger unconditional-in-terminal-size upper budget on their absolute history charges, valid at **any fixed progression exponent below one** on the raw genuine prime incidence. The budget replaces the earlier need for an separately supplied prime-conditioned good residual in many moderate-deficit applications. It also allows the R73 near-full source to have its individual rough labels constrained to normal deviation ranges and to contain genuinely negative and positive macroscopic Gaussian labels. The new negative-label charge on a relative positive portion is of square-root, not linear, size. No additional fixed-proportion deficit density or new terminal supply is asserted.

## 1. An absolute residual charge, with no need for an individual AP lower

Fix the completely additive, zero-slope compensated observable \(G\) of R55--73. In particular \(|G(q)|\le C_G\log q\), and its actual fixed even prime moments have the bound \(E|G(q)|^{2r}\ll_r v^r\) on true-prime dyads of log-height \(v\), with the originally stated R55 analytic dependencies. Define the **positive absolute literal-factor charge**
\[
                 A(a)=\sum_{q\mid a}v_q(a)|G(q)|
\]
on six-unit integers. In contrast with \(|G(a)|\), this quantity does not allow a cancellation between different true prime factors.

Let \(L=\log X\), fix \(\theta<1\) and \(D_0<\infty\), and let \(d\) be any six-unit integer with \(d\le X^\theta\) and \(d/\phi(d)\le D_0\). Write \(P_d\) for the actual primes \(p\in(X,2X]\) with \(p\equiv1\bmod6,\ p\equiv2\bmod d\), and \(a=(p-2)/d\). For every separately fixed even \(m\ge2\), we prove
\[
 \boxed{\quad
       \sum_{p\in P_d} A(a)^m
                \ll_{m,G,\theta,D_0}\frac{X}{L\phi(d)}\,L^{m/2}.
 \quad}                                                        \tag{1}
\]
This is an upper on raw genuine prime incidences, **not** an assumption about individual relative AP counts at \(d\). It is valid beyond the half-power range because all its low-prime joint terms are nonnegative, and hence can use Brun--Titchmarsh directly instead of a signed independent-prime comparison. There is no claim of a uniform conditional probability bound for a pin whose prime mass is very small or zero.

### Small prime-power factors

Choose a fixed \(0<\nu<(1-\theta)/(2m)\) and put \(Z=X^\nu\). The sum of the small prime-power parts of \(A(a)\) is
\[
                A_s(a)=\sum_{\substack{q^j\mid a\\q^j\le Z}}|G(q)|.
\]
Expand the positive \(m\)-th power and group tuple coordinates having the same prime. Each tuple of \(m\) prime powers imposes their least common multiple \(h\), with \(h\le Z^m\), on the actual integer residual. This is exactly the genuine reduced class \(p\equiv2\bmod dh\) with the fixed mod-six sign. Since \(d h\le X^{\theta+m\nu}\) with fixed slack from one, Brun--Titchmarsh bounds its true prime count by
\[
                    \ll_{m,\theta} X/(L\phi(d)h).
\]
Indeed \(\phi(dh)\ge\phi(d)\phi(h)\), and the latter \(\phi(h)\) is at least \((4/5)^m h\) as the tuple uses at most \(m\) six-unit primes. The bound also holds when some of these factors already divide \(d\).

For a block of \(r\) occurrences of the same prime \(q\), summation over possible exponents can be bounded by extending to all positive exponents:
\[
       \sum_{j_1,\ldots,j_r\ge1}q^{-\max(j_1,\ldots,j_r)}
                         \ll_r 1/q
\]
uniformly for \(q\ge5\). Moreover the actual R55 prime moment upper and Hölder on each dyad imply
\[
        \sum_{q\le Z}\frac{|G(q)|^r}{q}\ll_r L^{r/2}
                     \qquad(1\le r\le m).
\]
For \(r=1\) no signed harmonic estimate is needed: interpolate from the positive second moment, then sum the \(O(v^{-1/2})\) dyadic reciprocal costs in logarithmic height. For general \(r\) the dyad cost is \(O(v^{r/2-1})\), summing to the displayed power. Multiplying across the finitely many partitions of the \(m\) tuple indices gives \(O_m(L^{m/2})\) for the weighted prime-power denominator sum. This proves the contribution of \(A_s^m\) to (1) using only nonnegative upper AP comparisons.

### High repeated powers

The union of events \(q^j\mid a,\ q^j>Z,\ j\ge2\) is counted by ordinary integer residuals, even without the true prime condition. Any contributing \(q^j\le2X/d\), so the interval count \(O(X/(d q^j)+1)\) is \(O(X/(d q^j))\). The reciprocal sum of these high repeated powers is \(O(Z^{-1/4})\), by comparison to the convergent sum of \(q^{-3j/4}\), \(j\ge2\). On any one residual, \(A(a)\le C_G\log a\ll L\). Thus the entire high-repeated-power contribution to the \(m\)-th moment is at most
\[
                    O_m((X/d)L^m Z^{-1/4}),
\]
power-small against the right of (1). This includes powers of high primes, not just of the small prime labels.

### Large distinct factors

There are only \(O_\nu(1)\) distinct \(q>Z\) in any actual \(a\). Their sum to the \(m\)-th power is therefore bounded by a constant times the sum of \(|G(q)|^m\) over these factors. Write \(a=bq\), split \(b\) into dyadic intervals \([B,2B)\), and put \(Q=X/(dB)\). The actual prime \(q\) then falls in a containing fixed-ratio interval of size \(Q\), with \(Q\gg_\nu X^\nu\) on contributing blocks. Let \(F_{d,B}(q)\) count the actual \(b\) yielding a true prime \(p=dbq+2\) in the preceding class. Dropping the extra sign condition only enlarges an upper.

As in the raw large-factor proof of R67 and R68, before any relative normalization,
\[
            \sum_{q\text{ prime}} F_{d,B}(q)^2
                              \ll Q(B/L^2+B^2/L^3).            \tag{3}
\]
For clarity, this upper does not need \(d<\sqrt X\). Expanding the square, the equal \(b\) terms use the genuine prime forms \(q,dbq+2\); the distinct \(b,b'\) terms use the three forms \(q,dbq+2,db'q+2\). Their rational roots are distinct for distinct \(b,b'\), and all tested genuine primes are of fixed polynomial height in \(X\). The elementary fixed-dimensional upper sieve on \(q\)'s polynomial interval gives \(O(Q/L^2)\) or \(O(Q/L^3)\) times the singular inflation factors. One may use the same explicit Selberg proof as R72 with a sufficiently small fixed polynomial cutoff in \(Q\), at most three exclusions per prime, and power-small rounding. For primes greater than three the exceptional roots and slopes are paid by
\[
     J(d)J(b),\qquad
     J(d)J(b)J(b')J(|b-b'|),\quad
          J(n)=\prod_{\ell\mid n,\ \ell>3}(1+C_2/\ell),
\]
respectively, with \(C_2\) an absolute fixed constant. The factor \(J(d)\) is uniformly bounded by the stipulated \(d/\phi(d)\) bound. Every fixed power of \(J(n)\) has bounded ordinary mean, by its positive squarefree divisor expansion and the convergent mean Euler product. Hölder on the actual pairs \(b,b'\), using this mean for all three factors (and the fact that any nonzero difference occurs at most \(O(B)\) times), gives \(O(B^2)\); the diagonal gives \(O(B)\). This proves (3) in the entire asserted exponent range.

On the actual \(q\)-interval the true fixed prime moment upper is
\[
                \sum_{q\text{ prime},\,q\asymp Q}|G(q)|^{2m}
                                  \ll_{m,\nu} Q L^{m-1}.
\]
Cauchy--Schwarz with (3) gives
\[
 \sum_{q\text{ prime}} |G(q)|^m F_{d,B}(q)
     \ll QL^{(m-1)/2}(\sqrt B/L+B/L^{3/2}).
\]
Compare with the unweighted scale \(X/(L\phi(d))\ge Q B/L\). The block ratio is at most \(O(L^{(m-1)/2}(B^{-1/2}+L^{-1/2}))\). Summing the dyadic \(B^{-1/2}\) over all blocks costs \(O(1)\), and there are \(O(L)\) blocks for the second term. Thus their total is \(O(L^{m/2})\) times the required scale, whether or not any individual d has its expected AP population. Combining the small factors, high powers and distinct large factors by the elementary positive finite-sum moment inequality proves (1).

## 2. Aggregate consequences: no hidden linear negative source, and normal high labels

Take any nonnegative base weights \(a_d\) in the range of (1), satisfying the actual preceding lower of R73,
\[
            S_0=\sum_d a_d \#P_d\ge c_0 (X/L) H_0,
                     \qquad H_0=\sum_d a_d/\phi(d),             \tag{4}
\]
with fixed \(c_0>0\). It is enough to have that lower on a restricted actual preceding population; upper estimates from all the primes in \(P_d\) cover that population as well. Summing (1) and applying Markov gives on these actual same-source incidences
\[
       \sum_d a_d\#\{p\text{ in the preceding population}:
                                  A((p-2)/d)>T\sqrt L\}
                              \ll_{m,c_0} T^{-m} S_0.           \tag{5}
\]
In particular some fixed \(T\) large enough retains a positive proportion with \(A(a)\le T\sqrt L\); it can retain as high a fixed proportion as desired by increasing \(T\). This holds for a rare prescribed modulus family without any bound on its reciprocal mass from below other than the relative normalization (4). It also holds beyond one half, for example on the actual relative aggregate populations of R72 and its combined above-five-eighths application.

This has two distinct consequences. First, if the preceding base history deficit \(\Delta=Lw\) is much larger than \(\sqrt L\), a positive relative portion automatically has \(|G(a)|\le A(a)\le T\sqrt L=o(\Delta)\). Thus the moderate-deviation good-residual input formerly left separate in R73 is available from (1),(4) when the base source has bounded \(d/\phi(d)\) and fixed exponent slack. There is no need for an individual prime-conditioned signed Gaussian law. For example \(\Delta\asymp \sqrt{LH/\log H}\), \(H=\log L\), has this property. Secondly, any subset of literal prime factors of \(a\), chosen even after seeing the actual prime parent and its entire history, has absolute charge at most \(A(a)\). In particular it cannot add a fixed \(\delta L\) of negative charge on a relative positive proportion of the preceding population: by (5) the incidences on which it can do so are \(O_{m,\delta}(L^{-m/2}S_0)\) for every fixed even order \(m\). This is stronger than a bound on \(G(a)\) itself, because selecting only negative labels can no longer exploit a large unseen cancellation. Likewise the total literal log-height of those residual labels with \(G(q)\le-\delta\log q\) is bounded above by \(A(a)/\delta\).

There is also a uniform compositional deletion at high labels. Fix \(0<\rho<1/2\), and any cutoff \(Y\to\infty\). Call an actual prime \(q>Y\) abnormal here if
\[
                         |G(q)|>(\log q)^{1/2+\rho}.            \tag{6}
\]
The relative preceding weight of residuals having **any** such factor is
\[
                   O_B\big((\log Y)^{-B}+L^{-B}\big)S_0        \tag{7}
\]
for each separately fixed \(B>0\), with the constants allowed to depend on \(\rho\) and the fixed parameters. Indeed for \(q\le X^\nu\) use the pointwise Brun--Titchmarsh upper on the incidence \(q\mid a\) as in Section 1. R55's actual fixed high prime moment makes the abnormal reciprocal mass on a log-height-\(v\) dyad \(O_m(v^{-1-2m\rho})\); summing the dyads above \(\log Y\) gives an arbitrary fixed negative power of \(\log Y\) on choosing \(m\) sufficiently large. For \(q>X^\nu\), an abnormal factor has charge \(\gg_\nu L^{1/2+\rho}\); (5), with a sufficiently large separately fixed moment order, gives the \(L^{-B}\) bound. One may use a single fixed \(\nu\) in this large-factor argument and choose the small-factor cutoff sufficiently small for (1) separately; the pointwise small \(dq\) AP upper only needs a fixed slack below exponent one. More explicitly, choose \(\nu<(1-\theta)/2\) for this split; in the subsequent application of (5) its proof may use a different, smaller internal cutoff without affecting its conclusion. This establishes (7).

In particular for every fixed \(\delta>0\), on a relative \(1-o(1)\) portion of the preceding mass, **none** of the true rough labels above a growing \(Y\) has positive or negative \(G(q)\) of magnitude at least \(\delta\log q\). This follows directly from (6)--(7), since \(1/2+\rho<1\). This deletion uses the actual high prime factors of the same residual, not a model outer sample.

## 3. Retain a normal rough complement, with actual macroscopic tags of both signs

Apply the R73 smooth--rough complement selector to (4). Retain \(s=\prod_{q\le Y}q^{v_q(a)}\), \(b=a/s\), \(D=db=(p-2)/s\), with \(\log s\in[cW,W]\) for \(H\ll W=o(L)\), \(Y=e^{\xi W}\), using its precise fixed ratios. The two smooth-part exclusions of R73 use only upper estimates relative to (4), so their relative losses can be made arbitrarily small fixed numbers by selecting the cutoff constants. We may simultaneously impose (5) with large fixed \(T\) and delete (7), on this same actual incidence mass. Then
\[
             A(b)\le A(a)\le T\sqrt L,\qquad
             |G(q)|\le(\log q)^{1/2+\rho}\quad(q\mid b).         \tag{8}
\]
These are genuine extra constraints on the initially unrestricted rough complement. In particular they hold on the whole literal factor list of the selected \(b\), including repetitions.

We can add a positive compositional statement, rather than solely ruling out abnormal large charges. The nondegenerate fixed R55 Gaussian law for this \(G\) gives on every sufficiently large prime dyad of log-height \(v\) actual families of both signs with reciprocal mass \(\gg_G1/v\) and values
\[
                   c_3\sqrt v\le \pm G(q)\le c_4\sqrt v
\]
for suitably fixed \(0<c_3<c_4\); the plus and minus signs define disjoint true-prime families. Choose a fixed broad logarithmic ratio \(R_1\) sufficiently large, and then a fixed small exponent \(\epsilon_1>0\). In the polynomial-height band
\[
                         [X^{\epsilon_1},X^{R_1\epsilon_1}]
\]
take the actual dyadic families of the two signs, forming palettes \(\mathcal T_+\) and \(\mathcal T_-\). By summing their positive dyadic harmonic lower, each has mass at least \(c_5\log R_1\), as large a fixed number as desired. Choose \(R_1\epsilon_1\) below \((1-\theta)/200\) so both palettes are in an elementary R72 closed-sieve cutoff. Their prime factors already dividing \(d\) may be omitted when applying that sieve: such an omission has harmonic mass \(O_\theta(X^{-\epsilon_1}/\epsilon_1)=o(1)\) uniformly. The two closed upper estimates therefore give
\[
 \sum_d a_d\#\{p\in P_d:
           \text{no factor of }(p-2)/d\text{ in }\mathcal T_\pm\}
               \ll_\theta e^{-c_5\log R_1}(X/L)H_0.             \tag{9}
\]
Here the R72 proof applies with sieve parameters scaled to the fixed slack \(1-\theta\), exactly as in R73: \(R=X^{(1-\theta)/10}\), \(z=X^{(1-\theta)/100}\). Its upper constant is fixed independently of the palette width; the error \(O(R^4 L^4)\) is power-small. Choose \(R_1\) large enough after that constant and \(c_0\) are fixed. Thus both exclusions have arbitrarily small fixed relative mass by (4). The auxiliary heights are above \(Y\) for large \(X\) because \(W=o(L)\). A sufficiently small fixed \(W/L\) could also be used with \(\log Y/L<\epsilon_1\).

Impose (9) jointly with the two smooth-part conditions and (8), using the union bound and no independence. After tuning the fixed constants, any desired fixed fraction less than one of the original preceding mass can be retained (for large \(X\)). Each retained actual \(b\) has distinct genuine factors \(q_-\in\mathcal T_-\), \(q_+\in\mathcal T_+\). In particular
\[
             \log q_\pm\ge\epsilon_1 L,\qquad
                         \pm G(q_\pm)\ge c_3\sqrt{\epsilon_1 L}.
                                                                    \tag{10}
\]
If \(q_\pm\) already divided the preceding \(d\), the exclusion proof could have used the other primes by the negligible omission; the actual factors found in the residual are what matters. They are above \(Y\), so are included in the actual rough complement \(b\) with their actual multiplicity.

Define the negative and positive literal charges of \(b\) by
\[
 N_-(b)=\sum_{q\mid b}v_q(b)(-G(q))_+,\qquad
 N_+(b)=\sum_{q\mid b}v_q(b)(G(q))_+.
\]
Equations (8),(10) yield on this relative positive same-parent population
\[
                    c\sqrt L\le N_-(b),N_+(b)\le T\sqrt L       \tag{11}
\]
for a fixed \(c>0\). Thus the extra negative-tag charge, when measured even after selecting only its negative factors, is genuinely nonzero at the square-root scale, and that scale is also a relative upper on the good cohort. Both signs themselves carry a positive fixed fraction of log-height, but their costs per log-height go to zero. More specifically, a product of the preceding \(d\) and **only** rough-complement \(b\) factors having nonpositive \(G(q)\) omits the macroscopic \(q_+\); it is at most
\[
                             2X^{1-\tau-\epsilon_1}
\]
on these selected incidences. If one also allows all factors of the original residual \(a=bs\), including the smooth part \(s\), the corresponding bound is \(2X^{1-\epsilon_1}\), still a fixed positive loss of log-height. Neither negative-only selection can give the near-full height of R73 on this same population. The assertion is not that all actual primes have such a factor, but that this restriction holds on an arbitrarily high fixed relative fraction of the supplied preceding cohort, after the stated choices. Separately (5) rules out a further fixed-linear negative cost from any chosen subset on a relative positive fraction, whether or not it contained the particular Gaussian witnesses.

## 4. A precomputed controlled near-full source, and the remaining gap

Use the genuine preceding rare modulus weights of (4), with the same negative profile \(G(d)\in[-C_1 Lw,-c_1 Lw]\), where \(Lw/\sqrt L\to\infty\). In R73's full-modulus definition restrict the rough factor \(b\), independently of the later true parent, to satisfy (8) and to contain the two designated actual Gaussian sign witnesses (10). Also require
\[
       |G(D)-G(d)|\le T\sqrt L,\qquad
       -(C_1+o(1))Lw\le G(D)\le-(c_1-o(1))Lw.                 \tag{12}
\]
For definiteness the latter restrictions can be replaced by fixed explicit bounds \(-(C_1+c_1/2)Lw\le G(D)\le-(c_1/2)Lw\) for sufficiently large \(X\). All these conditions are on the actual integer \(b\) and \(D=db\), hence can be included in the predefined coefficient of R73. They are satisfied by the actual good incidences in Section 3, since \(G(D)-G(d)=G(b)\) and \(|G(b)|\le A(b)\). In particular (12) does not need \(W=o(Lw)\) to control the difference by a worst-case \(|G(s)|\): absolute literal charge directly controls \(b\). The true parent has \(G(p)=G(d)+G(a)+O(1)=G(d)+O_G(\sqrt L)\) on the same retained incidence. This also avoids needing a supplied individual good-residual law for the moderate regime, using (5) at the preceding relative normalization instead.

The uniform upper natural mass of R73 comes from the unrestricted \(Y\)-rough \(b\) population in its prescribed height range, so all these additional restrictions can only shrink that upper. The actual incidences above prove the same relative prime AP lower on the **controlled** near-full coefficient family. The reverse mass lower from full-modulus Brun--Titchmarsh loses the same \(\tau\) as in R73 (no stronger natural lower is claimed here merely from these restrictions). If the earlier tags are below \(Y\), decomposition and 1-boundedness are retained; for other base weights the same nonnegative sum over decompositions is used. No well-factorability of the arbitrary complete rough complement is asserted.

This gives a more precise version of the positive near-full selector: the residual's literal charges can be kept absolutely small at the square-root scale, its high tag histories all lie in a fixed power-normal window, and it can be required to contain actual macroscopic witnesses of both Gaussian signs. The fixed-proportion low cost of \(D\), when present, still comes from the already supplied base rare source; (5) in fact rules out extracting another fixed linear charge from the *unselected residual labels* on a relative positive portion of that same population. It does not rule out unrelated rarer new prime births or an entirely different mechanism, and does not upper-bound the true rare-tail population independently of the specified preceding cohort. The selector preserves, rather than improves, the leading exponent of the existing low-root supply. All moment orders and exponent margins used here are fixed. The external R55 moment inputs are those already stated in R67--68; there is no new formal verification of them, and no new Lean theorem or twin endpoint.
