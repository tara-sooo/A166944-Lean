# A conditional first-passage renewal law on the actual prime genealogy

Paper supplement to the Collatz comparison. This transfers the *structure* of one part of Tao's argument, not his Collatz estimate as an arithmetic theorem about primes. Every transition below is a real prime factor of the specified neighbor of its actual preceding prime.

## 1. What is used from Tao, and what is different here

Tao, [Almost all orbits of the Collatz map attain almost bounded values, arXiv:1909.03562](https://arxiv.org/pdf/1909.03562), proves Theorem 1.3 in logarithmic density, not the full Collatz conjecture. In the PDF Theorem 1.6 and Proposition 1.11, equations (1.19)--(1.20), reduce the task to negligible failure to cross a large threshold and total-variation stabilization of the whole first-crossing law from two logarithmic starting windows. Proposition 1.9 approximates a finite Syracuse valuation sequence by independent geometric variables; Propositions 1.14 and 1.17 supply high-frequency mixing for the 3-adic offset. The latter proof uses the two-dimensional renewal geometry detailed in §7. These ingredients are specific to the Syracuse affine formula and its 2-adic valuations. They do not give prime-factor or terminal independence in the present genealogy.

One part of the architecture can be implemented by ordinary Bombieri--Vinogradov: a *subprobability* transport between consecutive prime-factor scales with a uniform error much smaller than its positive mass. We prove this for one explicit choice of actual branch weights, then concatenate the same restricted paths. The resulting conditional first-passage laws forget the initial scale. The survival probability of the selected paths, however, decays as a log power. This is precisely the gap from Tao's whole-probability assertion.

## 2. Single actual branch transport

For primes \(p>3\), put \(D(p)=p-2e(p)\), where \(e(p)=1\) for \(p=1\bmod6\), and \(-1\) otherwise. Stop at a genuine terminal (when \(D(p)\) is prime). At a nonterminal choose one prime child \(q\) with probability
\[
 K(p,q)=\frac{v_q(D(p))\log q}{\log D(p)}.
\]
The probabilities sum exactly to 1. This is a single path of the full-factor genealogy, not the A166944 least-factor policy, and not the product iterate \(F^j(n)\). The nonterminal path strictly descends. For convenience the stopped terminal rows of K are zero (mass leaving the chosen path description).

Fix \(\beta>1\) and \(a>2\beta\). Write
\[
 I(x)=[x,x^\beta),\quad
 Z_x=\sum_{p\in I(x)}\frac{\log p}{p},\qquad
 \mu_x(p)=\frac{\log p}{p Z_x}\mathbf 1_{p\in I(x)}.
\]
All indices in these sums are true primes. Let \(K_{x,a}\) be K restricted to parent band \(I(x)\), child band \(I(x^{1/a})\), discarding other transitions. Its row sums are at most one. Set \(c_a=(\log\beta)/a\). For every fixed \(M>0\),
\[
 \|\mu_x K_{x,a}-c_a\mu_{x^{1/a}}\|_1
       \ll_{\beta,a,M}(\log x)^{-M}.                            \tag{1}
\]
Here the norm is the sum of absolute coordinate differences on actual primes, twice the usual total-variation distance if both masses were probabilities.

**Proof.** Each candidate \(q\) is between \(x^{1/a}\) and \(x^{\beta/a}\). Because \(\beta/a<1/2\), the moduli \(6q\) lie in the usual fixed-sub-half Bombieri--Vinogradov range uniformly for every cutoff \(t\in I(x)\). No terminal parent can have such a child. In the contribution to \(\mu_x K_{x,a}(q)\), replacing \(\log p/\log D(p)\) by 1 costs \(O(1/(x\log x))\) in total, since the original K has row sum at most 1 and these logs differ by \(O(1/p)\).

We may also replace \(v_q(D(p))\) by \(1_{q\mid D(p)}\). Indeed for \(k\ge2\) only \(O_{\beta,a}(1)\) values of k can occur. The two congruence classes for the positive integers \(p\) with \(q^k\mid D(p)\) have harmonic mass in the parent interval \(O(\log x/q^k+1/x)\) each. Summing after multiplication by \(\log q/Z_x\) costs a fixed negative power of x, because \(q\ge x^{1/a}\), \(q\le x^{\beta/a}\), and \(Z_x\sim(\beta-1)\log x\).

For the remaining true prime divisibility, the two reduced progressions modulo \(6q\) have total density coefficient \(1/(q-1)\): \(p=1\bmod6,p=2\bmod q\), and \(p=5\bmod6,p=-2\bmod q\). The ordinary absolute-sum Bombieri--Vinogradov error bound (with arbitrary fixed log saving) and partial summation against \(1/p\) give
\[
 \sum_{q\in I(x^{1/a})}
 \left|\sum_{\substack{p\in I(x)\\q\mid D(p)}}\frac1p
                -\frac{\log\beta}{q-1}\right|
          \ll_M(\log x)^{-M}.
\]
In detail, for each \(t\in[x,x^\beta]\) the sum over those q of absolute counting errors is \(O_N(t/\log^N t)\), for arbitrary fixed N. Partial summation evaluates the endpoints divided by t and integrates the same bound against \(dt/t^2\); taking \(N>M+1\) gives the result. The main integral \( \int_x^{x^\beta}dt/(t\log t)=\log\beta\). Weighting by \(\log q/Z_x=O_{\beta,a}(1)\) preserves the L1 saving. Finally replace \(1/(q-1)\) by \(1/q\) at a power-small cost. The PNT with its usual error gives
\(Z_{x^{1/a}}/Z_x=a^{-1}+O_M((\log x)^{-M})\).
This proves (1).

In particular, the total weight of the actual restricted branch transition is asymptotic to \(c_a\), and *conditional on this restriction* the law of the actual child is asymptotic in total variation to the log-weighted prime law of its new band. This statement is stronger than a moment estimate, but does not assert a pointwise random factor model for individual parent primes.

## 3. Real multiscale paths, with a finite renewal alphabet

Use finitely many choices
\[
 a_\ell=a_0\beta^\ell,\quad 0\le\ell<m,\quad a_0>2\beta.
\]
The respective child bands have disjoint half-open log intervals, so actual branch choices in distinct bands are disjoint events. Put \(c_\ell=(\log\beta)/a_\ell\). Choose \(m\) large enough that \(m\log\beta>1\). We have \(\sum c_\ell<1\) (indeed at most \(\log\beta/[2(\beta-1)]<1/2\)), and \(\sum c_\ell a_\ell>1\). Thus there is a unique \(\nu\in(0,1)\) with
\[
 \sum_{\ell=0}^{m-1} c_\ell a_\ell^\nu=1 .
\]
The numbers \(b_\ell=c_\ell a_\ell^\nu\) form a probability vector. They are a mass-change normalization of the asymptotic actual route weights, not independent hidden labels supplied to the arithmetic.

Starting with a prime sampled by \(\mu_X\), follow the K-path. At reference scale \(x_0=X\), retain a step only if its actual child belongs to one of the specified bands \(I(x_0^{1/a_\ell})\); then let \(x_1=x_0^{1/a_\ell}\). Repeat. Stop successfully at the first reference index k with \(x_k\le Y\), for \(X>Y\) and large \(Y\). Other transitions fail the selected path condition. Each retained step is a genuine branch; at every earlier reference scale the actual label exceeds Y, while the successfully stopped label is at most \(Y^\beta\). This is a reference-scale first passage, not the assertion that the very last step is the first time the label is at most \(Y^\beta\).

For any fixed finite word \(w=(\ell_1,\ldots,\ell_k)\), write \(C_w=\prod_{i=1}^k c_{\ell_i}\) and \(x_i=x_{i-1}^{1/a_{\ell_i}}\). The unnormalized actual endpoint law \(\rho_w\) on the event of this prescribed sequence satisfies
\[
 \|\rho_w-C_w\mu_{x_k}\|_1
     \ll_M C_w(\log x_k)^{-M},                                \tag{2}
\]
uniformly over all starting X and all such lengths k, once \(x_k\) is large. To prove it, expand the telescoping error from (1). Later actual substochastic kernels contract the L1 norm even on signed measures. After division by \(C_w\), the jth error is bounded by
\[
 (\log x_k)^{-M}
       \prod_{i=j}^k \frac{a_{\ell_i}^{-M}}{c_{\ell_i}}.
\]
For sufficiently large fixed M, the maximum of the finitely many \(a_\ell^{-M}/c_\ell\) is less than 1, and summing the geometric series proves (2). Any desired smaller log-power saving follows by increasing M first. In particular this estimates the probability of the *whole word* with a small relative error, despite its vanishing probability. No step conditions a fresh, independently resampled prime in place of the actual child.

Now put \(L=\log X,\ L_Y=\log Y,\ t=\log(L/L_Y)\). Let \(H_i\) be abstract independent renewal increments equal to \(\log a_\ell\) with probabilities \(b_\ell\), and define
\[
 S_k=\sum_{i=1}^k H_i,\quad
 J_t=\min\{k:S_k\ge t\},\quad T_t=S_{J_t}-t.
\]
The reference stop for a word is exactly this stopping rule for the corresponding increments. Its overshoot \(T_t\) lies in \([0,\log a_{\max}]\) and \(x_k=Y^{e^{-T_t}}\). Since actual word events are disjoint, sum (2) over the stopping words. The exact algebraic change of weights
\[
 C_w=\left(\prod_{i=1}^k b_{\ell_i}\right)
       \left(\prod_{i=1}^k a_{\ell_i}\right)^{-\nu}
     =\left(\prod_{i=1}^k b_{\ell_i}\right)
       (L_Y/L)^\nu e^{-\nu T_t}
\]
then gives the unnormalized law \(\rho_{X,Y}\) of the successfully stopped *actual prime*:
\[
 \left\|(L/L_Y)^\nu \rho_{X,Y}
       -{\mathbb E}_{b}\big[e^{-\nu T_t}\mu_{Y^{e^{-T_t}}}\big]\right\|_1
        \ll_M (\log Y)^{-M}.                                  \tag{3}
\]
The bound is uniform for \(X>Y\) and \(Y\) large in terms of the fixed alphabet, because every stopped \(x_k\ge Y^{1/a_{\max}}\).

In particular
\[
 {\Pr}(\text{success})=(L_Y/L)^\nu
   \left({\mathbb E}_{b}e^{-\nu T_t}+O_M((\log Y)^{-M})\right)
   \asymp (L_Y/L)^\nu.                                        \tag{4}
\]
The entire selected path has length between \(t/\log a_{\max}\) and \(t/\log a_0+1\). Thus for fixed large Y this gives actual paths of length \(\asymp\log\log X\), with a polynomial-in-log success mass, tracking their stopped distributions in relative error. It is not the R19 orthogonal support or singular-value statement.

## 4. Conditional stabilization and comparison with Tao

Choose \(a_0\) so that \(\log a_0/\log\beta\) is irrational; this preserves \(a_0>2\beta\). The finite positive increment law is then nonlattice. Use Blackwell, [Extension of a renewal theorem, Pacific J. Math. 3 (1953), Theorem 1](https://msp.org/pjm/1953/3-2/pjm-v3-n2-p03-p.pdf#page=2): its renewal measure has limiting mass \(h/\mathbb E_b H\) on each translated interval of fixed width h. Since the step law here is finite, writing the overshoot tail as a sum of renewal measure over the intervals \([t+z-\log a_\ell,t)\) for \(\log a_\ell>z\) directly gives
\[
 \Pr_b(T_t>z)\ \longrightarrow\
       \frac{1}{\mathbb E_b H}\sum_\ell b_\ell(\log a_\ell-z)_+
       \quad(z\ge0).
\]
The limiting overshoot law is continuous. Endpoints of the renewal intervals cause no problem: their limiting masses are zero by applying Blackwell to intervals of arbitrarily small fixed width.

For fixed Y, the prime coordinate space in (3) is finite (all primes below \(Y^\beta\)). As a function of the overshoot, \(\mu_{Y^{e^{-T_t}}}\) changes only at finitely many positions where a prime enters or leaves its interval. Thus weak convergence of \(T_t\) to its continuous limiting law gives convergence in L1 of the expectation in (3) on this finite space. Since the renormalizing factor \(\mathbb E e^{-\nu T_t}\) is bounded away from zero, (3) establishes conditional stabilization: for each fixed large Y, the limsup as \(X,X'\to\infty\) of the total-variation distance between the two successfully stopped actual-prime laws (conditioned on success separately in each case) is
\[
 O_M((\log Y)^{-M}).
\]
This also holds comparing adjacent logarithmic starting scales. It is a genuinely prime-specific first-passage transport law, in the restricted sense specified in §3.

It is **not** the analogue of Tao's full Proposition 1.11: here the successful mass (4) tends to zero as X tends to infinity with Y fixed, rather than tending to one. Keeping only this conditional law cannot propagate near-total input probability to almost bounded values. The discarded branches, in particular larger shifted-prime factors beyond the Bombieri--Vinogradov sub-half range, have not been evaluated by this transport. The root \(p\) is sampled with log-prime weight \(\log p/p\) and the branch is log-size biased; neither is the log-density measure on all integers in Tao's theorem.

## 5. Quantitative example and limitation for the twin problem

Take \(a_0=2\beta(1+\epsilon)\) with the above nonlattice condition, then let the fixed-parameter choices approach \(\beta\downarrow1,\ \epsilon\downarrow0,\ m\log\beta\to\infty\). The sum defining \(\nu\) is the right-endpoint logarithmic Riemann sum converging to
\[
 \int_{\log2}^{\infty}e^{-(1-\nu)z}\,dz
       =\frac{2^{\nu-1}}{1-\nu}.
\]
Consequently one can make the fixed exponent \(\nu\) arbitrarily close from above to \(1-\alpha_*=0.3588142\ldots\), where \(\alpha_*2^{\alpha_*}=1\). Each choice of alphabet is fixed before taking scales to infinity; no uniformity in growing alphabet is asserted.

For a fixed genuine terminal q, a final progression \(p=5\bmod6,\ p=-2\bmod q\) from a sufficiently large but fixed stopped scale has a positive fraction of its \(\mu\)-law (by prime AP distribution), and on it the actual next-child probability at q has a positive lower bound depending on the fixed scales and q. The error in (3) can be made small compared to this fraction by fixing a sufficiently large Y. On any selected actual path, the product of the successive log weights is comparable to \(\log q/\log p\) for each individual terminal occurrence: the ratio factors \(\log r/\log D(r)\) are uniformly bounded in total product because the nonterminal path decreases by at least a fixed factor and \(\log D(r)-\log r=O(1/r)\). Thus one recovers a mean leaf-count lower with log power arbitrarily close below \(\alpha_*\). R02 PRIME-RELATION-HEIGHT-WITNESSES §2 already proves that scalar exponent by a direct one-moment BV recursion; it is not new here. The new information is the genuine multiscale route mass, stopping-scale overshoot mixture and its total-variation stability.

This transfer shows how a renewal architecture can be used without assuming independent factor labels. It depends only on real divisibility with the actual prime parent and conventional prime progressions. It works under finite twins as well, and merely transports positive weight into preexisting terminal directions when those are supplied. No statement here forces a new twin terminal or a closed walk above Y. The missing analogue of Tao's stronger transport would be a genuine estimate for the unretained large-child paths (and, to force twins, positive recurrence rather than just eventual passage into small nonterminal scales).
