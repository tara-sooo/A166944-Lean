# Fixed prime progressions, ordinary Collatz components, and the full terminal fingerprint

This is a paper-level fixed-conductor strengthening of [the ordinary prime sampling theorem](true-prime-sampling-of-ordinary-collatz-components.md). The short-interval proof and its fixed-palette application were provided by the independent auditor; the lead extends the statement to the complete set of genuine terminal incidences below. No distributional input about **two fixed-gap shifted primes** is asserted here.

For fixed \(q\), reduced \(a\), \(L=\log x\), and any exact ordinary shortcut-Collatz invariant \(0\le f\le1\), assume RH for \(\zeta\) and GRH for the primitive Dirichlet characters of conductors dividing \(q\). Then
\[
 \left| {\varphi(q)\over x}\sum_{\substack{x<p\le2x\\p\equiv a\bmod q}}
       (\log p) f(p) - {1\over x}\sum_{x<n\le2x} f(n)\right|
       \ll_q {\log(2L)\over\sqrt L}.                                      \tag{1}
\]
All constants are independent of \(f\); \(f\) may be chosen afresh for each \(x\) or residue. For applications taking a limit over all fixed \(q\), assume the corresponding family of individual GRH statements. The source and status of the project's external #384 input are given in the companion paper. No correlation conjecture for zeros is invoked.

## 1. A fixed-conductor short-interval bound

Put \(h=\lceil L^8\rceil\), \(Z=x/2\). For a primitive character \(\chi\) the truncated explicit formulas in [Kandhil, Languasco and Moree, Lemmas 1–2](https://doi.org/10.1007/s00208-026-03383-y) (also [2024 preprint, §2.1](https://arxiv.org/html/2411.19762v1#S2.SS1)) give on the stated RH/GRH, for \(x\le u\le4x\),
\[
 \psi_\chi(u)=\delta_\chi u-
       \sum_{|\gamma|\le Z}{u^{1/2+i\gamma}\over1/2+i\gamma}+O_q(L^2).
\]
Here the conductor-one case uses the zeta explicit formula; \(\delta_\chi=1\) exactly in that case. Count multiplicities and both signs of the ordinate; conjugate symmetry for a non-real \(\chi\) is not assumed. The difference of the Chebyshev sums of an imprimitive character and its inducing primitive character is \(O_q(L)\), from prime powers at the finitely many primes dividing \(q\). Use also the classical local zero count \(O_q(\log(2+|t|))\) per interval of length one (e.g. [Assing, Lemma 26](https://www.math.uni-bonn.de/people/assing/lectures/analytic_nt.pdf)). All references here are analytic inputs, not branch Lean builds.

Write \(F(u)=\psi_\chi(u)-\delta_\chi u\). For \(0\le b\le2h/x\), each zero contributes to the multiplicative increment through the coefficient
\[
 c_\gamma={ (1+b)^{1/2+i\gamma}-1\over1/2+i\gamma},
 \qquad |c_\gamma|\ll \min(b,(1+|\gamma|)^{-1}).
\]
Integrate \(v^{-1/2+i\gamma}\) from \(1\) to \(1+b\) for the first bound. The unit-interval zero count and splitting near \(1/b\) give \(\sum_{|\gamma|\le Z}|c_\gamma|^2\ll_q bL\); if \(1/b>Z\), the same bound follows from \(b^2 Z L\). For \(v\in[\log x,\log(3x)]\), the Gram kernel of \(e^{i\gamma v}\) is bounded in absolute value by \(O(\min(1,1/|\gamma-\gamma'|))\), with the diagonal interpreted as \(O(1)\). The absolute row sums are \(O_q(L^2)\) by the unit-interval count and the harmonic sum. Hence integration and \(2|c_\gamma c_{\gamma'}|\le|c_\gamma|^2+|c_{\gamma'}|^2\) bound the squared norm of the sum by \(O_q(L^2\sum |c_\gamma|^2)\). Returning to \(u=e^v\) gives
\[
 \int_x^{3x}|F(u(1+b))-F(u)|^2du \ll_q x^2 b L^3+xL^4.                  \tag{2}
\]

For an arbitrary locally square-integrable complex \(F\), insert \(t+h+s\), \(0\le s\le h\), between \(t\) and \(t+h\), square the triangle inequality, average over \(s\), and integrate \(x\le t\le2x\). In the two resulting terms the base is \(u=t\) or \(t+h\) and the nonnegative increment \(r\le2h\); write \(b=r/u\), so \(dr=u\,db\le3x\,db\). Enlarging the domain on a nonnegative integrand gives
\[
 \int_x^{2x}|F(t+h)-F(t)|^2dt\ll {x\over h}
      \int_0^{2h/x}\int_x^{3x}|F(u(1+b))-F(u)|^2du\,db
      \ll_q xhL^3+xL^4.
\]
With \(h=\lceil L^8\rceil\), the contribution from powers \(p^j\) with \(j\ge2\) to each increment has absolute value \(O(L^2)\): for each exponent there are \(O(1+h/\sqrt x)=O(1)\) possible integral bases, and \(O(L)\) exponents each of weight \(O(L)\). Removing powers and using character orthogonality for fixed \(q\) gives
\[
 \int_x^{2x}\left|\vartheta(t+h;q,a)-\vartheta(t;q,a)-h/\varphi(q)\right|^2dt
     \ll_q xh L^4.                                                       \tag{3}
\]
Integral \(h\) makes the non-linear prime increment constant on unit intervals. At most two incomplete intervals may be treated at cost \(O(h^2 L^2)\) in the unnormalized second moment. This is a mean square, not a pointwise short-interval prime theorem.

## 2. Transfer to actual components and fixed terminal patterns

The prime-weighted absolute translation bound in [mixed windows, §3](mixed-windows-on-the-actual-chen-population.md) remains valid on a subset, in particular on \(p\equiv a\bmod q\). Thus replacing \(f(p)\) by \(h^{-1}\sum_{j=1}^h f(p-j)\) in (1) costs \(O_q(\log h/\sqrt L)\). Interchanging finite sums gives the prime increment in (3); both endpoints together cost \(O_q(hL/x)\) after normalization. Cauchy–Schwarz in (3) leaves \(O_q(L^2/\sqrt h)\). This proves (1). It is important that the one-prime translation bound itself uses a positive prime count on each bad binary class; no missing log is charged to ordinary integer discrepancy.

Let \(\mathscr T=\{t>3:t,t+2\ {\rm prime}\}\) be the actual set of lower twin labels. For a true root \(p\equiv5\bmod6\), use the actual direct fingerprint \(\mathcal R(p)=\{t\in\mathscr T:t\mid p+2\}\). These are actual one-step incidences (for all sufficiently large \(p\) at each fixed \(t\)); they are not arbitrary-depth reachability. Let \(\mu_x\) be the distribution of the *ordinary merging component* of an integer sampled uniformly in \((x,2x]\), and let \(\nu_x\) be the joint distribution of the merging component of a true prime \(p\equiv5\bmod6\) in the same dyad and its whole fingerprint, sampling these primes with weight \(\log p\). Either uniform or log-weighted prime sampling gives the same limits, by the relative \(O(1/L)\) variation on this dyad.

For a fixed finite palette \(T\subset\mathscr T\) put \(q=6\prod_{t\in T}t\). The reduced residue sets for exact bits \(A\subset T\), in the fixed orientation, have relative mass among the \(5\bmod6\) classes
\[
   \pi_T(A)=\prod_{t\in A}{1\over t-1}\prod_{t\in T\setminus A}{t-2\over t-1}.
\]
Summing (1) over these classes and normalizing (use (1) at \(f=1\)) shows that the joint distribution of the component and \(\mathcal R(p)\cap T\) differs from \(\mu_x\otimes\pi_T\) in total variation by \(O_T(\log(2L)/\sqrt L)\). Indeed in any event the component fiber over each pattern is an arbitrary union of components and is a permissible \(f\). The normalized integer interval endpoints have size \(x+O(1)\). This is a positive joint distribution for genuine primes and actual eventual components, not merely for finite repair clocks.

## 3. The complete set of direct bits

Let \(\pi\) be the product of independent Bernoulli variables on \(\mathscr T\) with inclusion probabilities \(1/(t-1)\). Brun's classical two-prime upper and partial summation give \(\sum_{t>Y}1/(t-1)\ll1/\log Y\), so \(\pi\) is concentrated on finite subsets, whether or not \(\mathscr T\) is infinite.

There is a comparable unconditional tail for true primes. Fix \(Y\), and first take \(Y<t\le x^{1/4}\). For each actual label, count \(p\equiv-2\bmod t\) by Brun–Titchmarsh, even without the orientation. This gives a total \(O(x/(L\log Y))\). For \(t>x^{1/4}\), write \(p=at-2\), \(a\le(2x+2)/x^{1/4}\). At fixed positive \(a\), \(t,t+2,at-2\) must all be prime. Coinciding values at isolated small arguments do not enter the range (and literal equality of two affine forms never occurs for \(a>0\)). A three-dimensional Selberg upper sieve on \(t\) in an interval of length \(O(x/a)\ge c x^{1/4}\) bounds the count by
\[
 O\!\left({x\over a L^3}(\log(2L))^C\right)
\]
for an absolute \(C\), uniformly in \(a\). To check uniformity, the only exceptional residue primes divide \(2a(a+1)\); outside them there are three distinct roots. Omitting the exceptional primes costs at most a fixed power of \(\log(2L)\) by Mertens and \(2a(a+1)\ll x^2\). One can sieve to \(x^{c_0}\) for small absolute \(c_0>0\) in this long interval; all three actual primes on the retained part exceed that cutoff. The square-weight rounding error of size \(x^{O(c_0)}\) per \(a\), for sufficiently small \(c_0\), is absorbed in the displayed bound. These are **upper** estimates only, including if there is a local obstruction. Summing over \(a\) gives \(O(x(\log(2L))^C/L^2)=o(x/L)\). After division by the oriented prime count, it follows that
\[
 \limsup_{x\to\infty}\nu_x\{\mathcal R(p)\not\subset[1,Y]\}\ll1/\log Y .
\]
Project the two joint laws to labels \(\le Y\), replace their discarded bits by zero, and bound the two extension errors by their respective high-bit probabilities. First let \(x\to\infty\) with \(Y\) fixed using §2, then \(Y\to\infty\). Thus
\[
              \boxed{\ \|\nu_x-\mu_x\otimes\pi\|_{\rm TV}=o(1).\ }      \tag{4}
\]
There is no uniform-in-\(q\) progression theorem hidden in this order of limits. The component law itself need not converge. Removing all true twin endpoints changes the normalized true prime law by \(O(1/L)\), hence does not alter (4).

For any **fixed** finite \(A\subset\mathscr T\), \(\pi(\{A\})>0\). For any actual component of positive upper integer density, (4) provides infinitely many actual **nontwin** prime roots in that component with \(\mathcal R(p)=A\), exactly even with respect to all other true labels. No [U] is needed for this assertion once that component's positive upper density is supplied. With [U], Part II §3 of [R125's external source audit](../round-125/sources.md), it holds for every ordinary component, including any hypothetical nonconvergent component. In particular any one such fixed exact-fingerprint prime set is a sufficient test set for ordinary Collatz under the stated inputs. This uses only *existing* actual terminal labels and not a lower bound for fresh ones. If there are only finitely many twins, every statement above is still consistent. No shift-two prime-pair mean square, no running-time bound on where one component meets such a prime, and no new positive estimate for the R124 signed Chen balance follow.
