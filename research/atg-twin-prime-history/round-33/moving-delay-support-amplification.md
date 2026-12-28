# Moving-delay support amplification at the linear inverse-mass scale

Round 33 refinement of [R32 direct support amplification](../round-32/direct-support-amplification.md). We retain the external R21 relative rare-child theorem, as in the preceding work. The new growth stage costs the **linear** inverse mass \(m^{-1}\), without the extra fixed power \(m^{-1-\delta/3}\). It uses a variable product split in the actual two-divisor Bonferroni estimate, followed by an elementary nonlinear moving-delay subsolution. The additive error still requires a mass-dependent anchor. This is a support theorem, not a theorem of relative concentration of conditional harmonic weights, and supplies no new terminal labels.

For nonempty finite A of actual prime labels \(>3\), use the notation of R32:
\[
 \begin{gathered}
 G_A=\{p:\text{the genuine full stopped factor tree of }p
                        \text{ contains a label in }A\},\\
 m=\sum_{q\in A}1/q,\quad Z=\max A,\quad
 S_A(u)=\sum_{\substack{q\in G_A\\q\le e^u}}1/q,\quad
 L=\log X .
 \end{gathered}
\]
The actual tree branches at the prime factors of \(D(p)=p-2e(p)\) for nonterminals and stops at genuine twin endpoints. Put
\[
 V_A=\max\{1,\log(2Z),m^{-\sigma}\}\max\{1,m^{-1}\}
\]
for any prescribed fixed \(\sigma>0\). There is a constant \(t_0\) such that, if \(\min A\ge t_0\), uniformly in A and X,
\[
 \boxed{\quad
 \Pr_{p\sim\nu_X}(p\notin G_A)\ll_\sigma\min\{1,V_A/L\}.
 \quad}                                                        \tag{1}
\]
Here \(\nu_X\) is the actual log-prime-weighted root law on \((X,2X]\); the same estimate holds for uniform roots over those true primes. In addition
\[
 \boxed{\quad
 \sum_{\substack{p\notin G_A\\p>Y}}\frac1p
       \ll_\sigma V_A/\log Y\quad(\log Y\ge C_\sigma V_A),
 \qquad
 \sum_{p\notin G_A}\frac1p\le \log V_A+O_\sigma(1).
 \quad}                                                        \tag{2}
\]
In particular the missing-label set for any fixed nonempty actual tag has finite harmonic mass. Small fixed tags can also be handled, as explained below.

For singleton labels the improved estimate gives, for every fixed \(\sigma>0\),
\[
 \Pr_{p\sim\nu_X}(t\notin\text{full tree of }p)
                \ll_\sigma \min\{1,t^{1+\sigma}/L\}             \tag{3}
\]
uniformly over **all actual primes** \(t>3\), not just terminal endpoints. Consequently every such prime \(t\le L^c\), simultaneously in the same actual root tree, is visited by a set of roots of probability \(1-o(1)\) for every fixed \(c<1/2\). More explicitly the failure probability is
\[
          \ll_\sigma L^{-1+c(2+\sigma)}
          \quad\text{if }c(2+\sigma)<1.                         \tag{4}
\]
No density of genuine twin endpoints is used in this simultaneous assertion. If A is an existing true terminal dyad of natural mass \(m\gg(\log Z)^{-2}\), (1) allows \(V_A\ll(\log Z)^3\) by taking fixed \(\sigma<1/2\); for a genuine broad terminal cohort with \(m\gg(\log Z)^{-1}\), one can use \(V_A\ll(\log Z)^2\) for fixed \(\sigma<1\). The actual existence of these large cohorts is not part of the theorem.

## 1. Variable two-divisor split and a nearly linear lower

Fix a near exponent \(1/2<\alpha<1\) for the R21 relative rare-child theorem and a fixed \(d<1/2\). At root scale \(X=e^u\) use arbitrary sets B of actual prime labels in
\[
             5\le q\le e^{u-u^\alpha}.
\]
Let \(S=S_B=\sum_{q\in B}1/q\),
\(M_B(p)=\sum_{q\in B}{\bf1}_{q\mid D(p)}\),
and \({\cal E}_X F=X^{-1}\sum_{X<p\le2X}(\log p)F(p)\).
As in R32 (5), BV on \(q\le X^d\), plus the relative rare-tag comparison on the remaining allowed primes, gives a fixed \(\delta_1>0\) such that
\[
 {\cal E}_X M_B\ge(1-Cu^{-\delta_1})S-O_J(u^{-J})                 \tag{5}
\]
for every prescribed fixed J. The rare theorem permits the displayed moving upper endpoint, and its tag is an arbitrary indicator on actual primes, not necessarily a density class. On the BV part the main coefficient \(1/(q-1)\) dominates \(1/q\).

We now need the dependence on the parameter in R32 (6). For every \(0<\varepsilon<1/4\) with \(\varepsilon u\ge2\log 6+1\), that proof gives the explicit uniform upper
\[
 {\cal E}_X {M_B\choose2}
        \le C\left(S^2/\varepsilon+\varepsilon S+S/u\right).     \tag{6}
\]
The constant C here is absolute, independent even of the chosen epsilons shrinking with the scale. Indeed, for \(qr\le X^{1-\varepsilon}\), Brun--Titchmarsh with modulus \(6qr\) has logarithmic denominator
\(\log(X/(6qr))\ge\varepsilon u/2\). Its true weighted pair count after division by X is \(\ll1/(\varepsilon qr)\), with absolute implied constant. Sum over the allowed q,r. For the larger products, set \(D(p)=a q r\), \(a\le3X^\varepsilon\), and fix the smaller q in B and a. The variable r lies in a dyad-scale interval of length comparable to \(X/(aq)\ge c X^{(1-\varepsilon)/2}\), since one only counts q<r. Retaining both its genuine primality and that of \(a q r+2e\), the R32 uniform two-form sieve gives \(O(X F(aq)/(a q u^2))\), where \(F(n)=\prod_{\ell\mid n,\ell>3}(\ell-1)/(\ell-2)\). For every prime q, \(F(aq)\le(4/3)F(a)\). The reciprocal cofactor sum \(\sum_{a\le3X^\varepsilon}F(a)/a\ll1+\varepsilon u\) follows from its convergent positive divisor expansion as in R32 (8). The sieve constant is uniform as \(\varepsilon\) varies in \((0,1/4)\), since the r-interval length is always at least a fixed \(X^{3/8}\). Normalizing and summing the surviving tagged q gives the last two terms of (6). This checks both the small-product BT denominator and the near-product sieve at the varying split.

When \(S\le s_0\) for a sufficiently small fixed \(s_0>0\), choose
\[
       \varepsilon=\max\{\sqrt S,u^{-1/2}\}.
\]
This belongs to the permitted range for all large u (and satisfies the BT restriction even for a very small tag). The terms in (6) are respectively \(\le S^{3/2}\), \(\le S^{3/2}+u^{-1/2}S\), and \(S/u\). Combining (5), (6), and Bonferroni, with
\(\omega=\min\{\delta_1,\,1/2,\,1-\alpha\}>0\),
gives, uniformly on such B,
\[
 {\cal E}_X{\bf1}_{M_B>0}\ge
             S(1-C\sqrt S-Cu^{-\omega})-C_Ju^{-J}.              \tag{7}
\]
The zero-mass case is harmless. This is a lower for a nonnegative support count, not a relative two-child asymptotic.

For actual G_A, every q in it is at least \(\min A\) by strict descent. The support identity of R32 (1) holds for \(p>2Z+2\), so seeing any divisor in \(B\subset G_A\) implies \(p\in G_A\). Choose the base
\[
          u_0=C_\sigma\max\{1,\log(2Z),m^{-\sigma}\}.           \tag{8}
\]
For \(u\ge u_0\), the cutoff \(u-u^\alpha\ge\log Z\), so \(S_A(u-u^\alpha)\ge m\). Choose fixed J so large that \(J>\omega+1/\sigma\). The additive term of (7) can then be absorbed into \(C S u^{-\omega}\) whenever \(S\ge\min(m,s_1)\), for a fixed \(s_1\in(0,s_0)\). Indeed for \(m\le1\), (8) implies \(m\ge(C_\sigma/u)^{1/\sigma}\). When S is bounded below by the fixed \(s_1\), the same absorption is immediate after increasing the base constant. The constants are independent of A, m, and Z.

With a larger fixed C define
\[
        F_u(x)=x(1-C\sqrt x-Cu^{-\omega}).
\]
Choose \(s_0\) small enough and \(u_0\) large enough that \(F_u\) is nonnegative and increasing on \([0,s_0]\). Take \(s_1<s_0/2\) fixed, small enough also for §2. Choose \(t_0\) with \(1/t_0<s_0-s_1\). If \(S_A(u-u^\alpha)\le s_0\), apply (7) to its entire support subset up to the cutoff. Otherwise select actual labels in that subset until its submass first reaches \(s_1\); no increment exceeds \(1/t_0\), so this submass lies in \([s_1,s_0]\). Monotonicity of \(F_u\) and the above absorption imply in both cases, with \(g_A(X)={\cal E}_X{\bf1}_{p\in G_A}\),
\[
 g_A(e^u)\ge F_u\!\left(\min\{S_A(u-u^\alpha),s_1\}\right).
                                                                    \tag{9}
\]
In particular no fixed relative loss near the initial tiny m has been incurred in choosing the support subset; the constant cap is used only after sufficiently large support already exists.

## 2. Integrable nonlinear losses in the moving-delay growth

Use the exact dyad integration inequality R32 (14):
\[
 S_A(v)-S_A(u_0)\ge
       \int_{u_0}^{v-\log2}\frac{g_A(e^u)}{u+\log2}\,du .
\]
The integrand weights each true root p by at most \(1/p\), because for its contributing dyads \(\log p/\log(2X')\le1\) and \(\int_{p/2}^p dX'/X'^2=1/p\). Set \(u_*=u_0+\log2\) and
\[
 \tau(s)=s-\log2-(s-\log2)^\alpha .
\]
For \(s\ge u_*\), this function is increasing, \(\tau(s)\le s-1\), \(\tau(u_*)\ge\log Z\), and
\(\tau(s)\ge s(1-C_\tau s^{-\omega})\)
after enlarging the base. Changing \(u=s-\log2\) in (9) only increases its \(O(s^{-\omega})\) error coefficient by a fixed constant. Thus with suitably enlarged C in \(F_s\),
\[
    S_A(v)\ge m+
       \int_{u_*}^v \frac{F_s(\min\{S_A(\tau(s)),s_1\})}{s}\,ds .
                                                                    \tag{10}
\]
All bounds still hold for arbitrary non-dyadic v.

If \(m\ge s_1\), saturation is already available at the base. Otherwise define V on the initial delay interval \([\tau(u_*),u_*]\) by
\[
              V(s)=m s/u_* .
\]
Thereafter solve the elementary scalar ODE
\[
 s V'(s)=V(s)(1-K\sqrt{V(s)}-Ks^{-\omega}),\qquad V(u_*)=m,     \tag{11}
\]
until it first reaches \(s_1\), and keep it constant \(s_1\) thereafter. Choose K sufficiently large relative to C and \(C_\tau\), choose \(s_1\) so small, and the base so large, that \(K\sqrt{s_1}+K u_*^{-\omega}\le1/2\). The vector field is locally Lipschitz for positive V, and the solution is positive, increasing, with log-slope between \(1/2\) and 1 before the cap. After the cap the log-slope is zero. The linear initial extension has log-slope one. Hence on every relevant comparison interval
\[
   V(\tau(s))\ge (\tau(s)/s)V(s),\qquad V(\tau(s))\le V(s).
\]
All these arguments use the real delay, not a constant proportional-height truncation.

Since \(F_s\) is nonnegative on this range, for \(s\ge u_*\),
\[
 \begin{split}
 F_s(V(\tau(s)))&
   \ge V(s)(1-C_\tau s^{-\omega})
                    (1-C\sqrt{V(s)}-Cs^{-\omega})\\
 &\ge V(s)(1-C\sqrt{V(s)}-(C+C_\tau)s^{-\omega})
           \ \ge\ s V'(s)
 \end{split}
\]
before the cap, by the choice of K. After the cap the last expression \(sV'(s)\) is zero, so the required inequality remains true. This proves the integral subsolution property. On the initial delay interval \(S_A\ge m\ge V\), since all A labels already lie there. Use the monotonicity of \(F_s\) and induction over successive unit intervals starting at \(u_*\) (the delayed argument never exceeds \(s-1\)). Formula (10) then gives \(S_A(v)\ge V(v)\) throughout. The initial integral constant \(m=V(u_*)\) is retained, and the cap cannot disrupt the induction.

The gain over R32 is that the losses on the right of (11) are integrable in log time *while V grows*. Before saturation at \(s_1\),
\[
 \log\frac{V(s)}{m s/u_*}
       =-K\int_{u_*}^s\sqrt{V(v)}\,\frac{dv}{v}
        -K\int_{u_*}^s v^{-\omega}\,\frac{dv}{v}.
\]
The lower log-slope \(d\log V/d\log v\ge1/2\) implies
\[
 \int_{u_*}^s\sqrt{V(v)}\,\frac{dv}{v}
      \le2\int_m^{V(s)}\frac{dy}{\sqrt y}
      \le4\sqrt{s_1},
 \qquad
 \int_{u_*}^\infty v^{-\omega}\,\frac{dv}{v}
      =u_*^{-\omega}/\omega .
\]
Thus
\[
           V(s)\ge c\,m s/u_*                                  \tag{12}
\]
with a fixed positive c independent of m,u_*. The cap is necessarily reached by \(s\ll u_*m^{-1}\), for otherwise (12) would exceed it. Combining all cases gives the true support lower
\[
    S_A(u_1)\ge s_1\quad\text{for some}\quad
                u_1\ll_\sigma u_0\max(1,m^{-1})\ll_\sigma V_A .
                                                                    \tag{13}
\]
This proves the desired **linear** inverse-mass growth factor. The loss \(u_0\) in the anchor is still present: an initial individual mass below every power of \(\log Z\) cannot in general absorb the arbitrary fixed-power additive error in (5) at log-height comparable only to \(\log Z\).

## 3. Support saturation, exact inverse-log tail, and common-root coverage

After (13), for \(u\ge2u_1+u_0\) the delayed argument \(u-u^\alpha\) exceeds \(u_1\), and (9) gives \(g_A(e^u)\ge c s_1>0\). As in R32, the preceding positive dyad integration then reaches any fixed large constant K in \(S_A\) by log-height \(C_{\sigma,K}V_A\): only a constant multiplicative growth in log-height is needed once the lower density \(cs_1\) holds.

The genuine no-good-divisor upper sieve R32 (11), uniform in the actual support set, gives for a fixed small d>0
\[
     {\cal E}_X{\bf1}_{p\notin G_A}\ll e^{-S_A(dL)}.              \tag{14}
\]
This includes the actual root primality and the additional exclusions \(p=2e\bmod q\) for all good labels \(q\le X^d\); no distributional assumption on those labels is used. Choose K so large that (14) is at most \(1/4\) whenever \(S_A(dL)\ge K\). By the PNT, \(g_A(e^u)\ge1/2\) for all \(u\ge C_\sigma V_A\). Integrating once more gives \(S_A(v)\ge\frac12\log(v/(C_\sigma V_A))\) for \(v\ge C_\sigma V_A\) (adjusting its constant for endpoints), so (14) yields the preliminary bound \(O_\sigma((V_A/L)^{1/2})\) on the missing-root density.

Now sum this preliminary bound dyadically for the missed **reciprocal** prime labels of height \(u\ge C_\sigma V_A\). Their harmonic contribution on each dyad is at most \(u^{-1}{\cal E}_{e^u}{\bf1}_{p\notin G_A}\ll_\sigma V_A^{1/2}u^{-3/2}\). With fixed log mesh \(\log2\) the entire high harmonic sum is \(O_\sigma(1)\). Mertens on the full prime interval therefore gives, for \(v\ge C_\sigma V_A\),
\[
             S_A(v)\ge\log(v/V_A)-O_\sigma(1).
\]
Substitute into the same actual upper sieve (14); this proves (1) with its exact inverse-log exponent. No stronger pointwise kernel estimate has been assumed. For the refined missed-label tail, now sum the final \(O_\sigma(V_A/u^2)\) dyad harmonic contributions above \(u=\log Y\), giving \(O_\sigma(V_A/\log Y)\). The small height portion below \(C_\sigma V_A\) has total ordinary prime reciprocal mass at most \(\log V_A+O_\sigma(1)\). This proves both parts of (2).

For singleton A consisting of an actual prime \(t\ge t_0\), \(m=1/t\) and \(\log Z=\log t\). Thus \(V_A\ll_\sigma t^{1+\sigma}\), which proves (3) on this range. For each of the finitely many actual primes \(5\le t<t_0\), choose a fixed genuine prime q with \(q\ge t_0\), \(q>2t+2\), \(q\equiv1\bmod6\), and \(q\equiv2\bmod t\), using the prime theorem in the fixed reduced progression. Its D(q) is composite and contains t as an actual factor, so any full tree containing q contains t. Estimate (1) for this fixed singleton q proves the missing-root bound \(O_\sigma(1/L)\) for t, with all the finite constants absorbed. Since the complement of \(G_{\{t\}}\) is contained in the complement of \(G_{\{q\}}\), the finite harmonic complement conclusion holds also for the small t. Any A containing such a t inherits that finiteness, even when the quantitative uniform bound in (1) was stated with \(\min A\ge t_0\).

Finally sum (3) over the actual primes \(t\le L^c\) (an upper by all integers suffices). For \(c(2+\sigma)<1\), the result is the bound (4). This proves simultaneous coverage of every already-existing prime label up to the moving threshold by the **same** actual full root tree. Here nonterminal labels are ordinary internal visits, and genuine terminal labels occur as leaves. The result is independent of whether the endpoint set is finite or infinite. It gives support membership, not a uniform relative approximation of the absorption proportions, and cannot replace the genuinely unknown positive supply of new true endpoints.
