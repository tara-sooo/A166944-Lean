# R67: polynomial-height actual local cumulants, a signed soft-weight lower, and the high-factor budget

Use the true R55 populations \(P_X=(X,2X]\cap\mathbb P\), \(A_X=\{n\in(X,2X]:(n,6)=1\}\), both uniform, and the true signed neighbor \(D(p)=p-2e(p)\), \(e(p)=\pm1\) its class modulo six. Write \(u=\log X\). We compare the actual \(D(p)\) on \(P_X\) with the actual integers \(n\) of \(A_X\). The arithmetic inputs are ordinary BV at its usual half-power level, integer interval counting, the block sieve in [official #011 §07, lemma ex:block-sieve](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/07-extraction.tex), and the stated R59 harmonic bound and R66 macro-tail law. All prime labels have their actual gap-two histories. We give a nonzero signed comparison at natural \(1/u\) precision, but for a specific **local** soft test; a high-factor signed budget of the opposite sign is then necessary. These do not prove a new positive terminal main.

## 1. Polynomial-size local cumulants: the singular bias is bounded

For \(i=P,A\), define the divisibility models \(g_P(d)=1/\varphi(d)\), \(g_A(d)=1/d\) for \((d,6)=1\), and write the actual normalized remainders as
\[
 \Pr_P(d\mid D(p))=g_P(d)+r_P(d),\qquad
 \Pr_A(d\mid n)=g_A(d)+r_A(d).
\]
For each desired fixed \(J\), BV gives a \(B=B(J)\) such that
\[
 \sum_{d\le D,(d,6)=1}|r_P(d)|\ll_J u^{-J},
 \qquad D=X^{1/2}/u^B. \tag{1}
\]
Indeed for each \(d\) the true condition is two reduced classes modulo \(6d\); normalize by the true prime count and use PNT with arbitrary logarithmic accuracy for the common \(\operatorname{li}\) main. The sum of \(g_P(d)\) is \(O(u)\). For units the individual error is \(O(1/X)\). Fixed stricter powers of \(X\) as levels allow all fixed \(J\).

Fix an integer \(m\ge2\), \(0<\epsilon<1/(2m)\), \(Y\le X^{1/(2m)-\epsilon}\), and any scalar prime weights \(a_X(q)\) with \(|a_X(q)|\le C\log q\), even depending on \(X\). Consider the actual truncated additive quantity \(L_Y(n)=\sum_{5\le q\le Y}a_X(q)v_q(n)\). Its moments up to order \(m\), separately on \(D(p)\) and on \(A_X\), agree to arbitrary inverse-log precision with those of the sum of independent geometric-type valuations at the same prime labels with
\[
 \Pr(W_{P,q}\ge j)=1/\varphi(q^j),\qquad
 \Pr(W_{A,q}\ge j)=q^{-j},\quad j\ge1.
 \tag{2}
\]
For the proof truncate the prime-power pins at \(T=X^{1/(2m)-\epsilon/2}\ge Y\). Omitted powers have exponent at least two; their actual union probability is \(O(u\sum_{q^j>T,j\ge2}q^{-j})=O(u T^{-1/4})\) by counting multiples (the actual shift has bounded multiplicity), and the whole local variable is bounded by \(O(u)\). The independent-model restoration of such powers is also smaller than any fixed inverse log, by the convergent prime-power moment sums and the corresponding tail. Expand at order \(j\le m\) in the retained pins; every lcm is \(\le T^m<X^{1/2}/u^B\). For any fixed lcm there are at most \(O_m(u^m)\) ordered pin representations: choose the at most \(m\) primes from its support and exponents bounded by \(O(u)\). The absolute coefficient of each representation is \(O_m(u^m)\). Thus (1) with sufficiently large \(J\) gives all the required moment comparisons; the unit case is even smaller. The main terms (2) factor precisely at distinct primes by multiplicativity of the respective \(g_i\).

Cumulants of independent local factors add, and cumulants of fixed order are polynomials in the moments up to that order. Since all moments are polynomially bounded, the arbitrary-log error can also be used for the cumulants. Consequently for \(j\le m\)
\[
 \kappa_j(L_Y(D(p)))-\kappa_j(L_Y(n))
  =\sum_{q\le Y,q>3}a_X(q)^j
             \big(\kappa_j(W_{P,q})-\kappa_j(W_{A,q})\big)
                       +O_{j,J}(u^{-J}). \tag{3}
\]
For each fixed \(j\) the bracket is \(O_j(q^{-2})\): the \(r\)th raw moment difference at \(r\le j\) is
\(\sum_{k\ge1}(k^r-(k-1)^r)q^{-k}/(q-1)\ll_r q^{-2}\);
insert these in the finite cumulant polynomials. The sum in (3) is therefore uniformly \(O_{C,j}(1)\). In particular the variance bracket is the exact positive \(q(q-2)/(q-1)^4\) from R56, now through \(Y\le X^{1/4-\epsilon}\), not only polylogarithmic labels. The same tensor statement for the second moment with a uniform vector norm bound follows by the R56 Frobenius argument. For disjoint prime windows whose retained mixed products fit the BV level the mixed raw terms have the exact factorized model main to arbitrary-log precision; no equality of genuine high-factor samples is asserted.

This expands the actual range of the local singular bias by a fixed power. It also makes its limitation precise: even summing these Euler cumulant differences through polynomial cutoffs cannot give the \(u\)-scale signed variance required in R55. The large product/cross windows are not included in (3).

## 2. A genuine natural-scale signed soft comparison

Fix \(0<\lambda<\infty\), and let \(r_q=e^{-\lambda F_{23}(q)}\in[0,1]\), with entirely genuine history count \(F_{23}\). By R59 \(\sum_{q>3}r_q/q<\infty\). For \(Y=X^\beta\) (the positive fixed \(\beta\) will be small), distinguish:

* the distinct-factor local soft test \(B_Y(n)=\prod_{5\le q\le Y,\ q\mid n}r_q\);
* the actual full-multiplicity truncated test \(W_Y(n)=\prod_{5\le q\le Y} r_q^{v_q(n)}\).

Both are bounded by one, but in general not equal. A prime \(q\) and the integer \(q^2\) show why one must retain this distinction.

First consider \(B_Y\). Independently at each \(q\le Y\) select a forbidden divisibility condition with probability \(1-r_q\). The expectation of the avoidance indicator for any given actual row is exactly \(B_Y\). For each mask, the base \(g_i(q)\) is at most \(1/4\), and the sums on any multiplicative band \(w<q\le w^2\) are bounded uniformly, by the ordinary prime reciprocal estimate. Thus #011's block sieve applies **uniformly in the mask** at any sufficiently large fixed even \(h\); its relative main error is \(O(e^{-h})\), its absolute error uses squarefree products \(\le Y^{4h+2}\) with coefficient norm at most one. If \((4h+2)\beta<1/2\), (1) applies and gives arbitrary inverse-log error also after averaging all masks. In particular the main terms after averaging are exactly
\[
 P_i^{\rm dist}(Y)=\prod_{5\le q\le Y}
                        (1-(1-r_q)g_i(q)).
 \tag{4}
\]
Mertens and the convergent \(r_q/q\) sum imply \(P_i^{\rm dist}(Y)\sim C_i^{\rm dist}/\log Y\) with positive constants. Their ratio is
\[
 \frac{C_P^{\rm dist}}{C_A^{\rm dist}}=
 \prod_{q>3}\left(1-\frac{1-r_q}{(q-1)(q-1+r_q)}\right)<1.
\]
It is strictly less than one since \(F_{23}(23)=1\). Choose \(h\) sufficiently large after \(\lambda\), then \(\beta\) sufficiently small after \(h\); the relative errors are smaller than a fixed fraction of this gap. This proves a genuine \( \gg_{\lambda,\beta}1/u\) lower for \(E_A B_Y(n)-E_P B_Y(D(p))\), on the same actual populations as R55.

For the full-multiplicity local test, the exact independent valuation factors from (2) are
\[
 M_A(q)=E r_q^{W_{A,q}}=\frac{1-1/q}{1-r_q/q},\qquad
 M_P(q)=E r_q^{W_{P,q}}=1-\frac{(1-r_q)q}{(q-1)(q-r_q)}.
 \tag{5}
\]
They follow by summing the tail series of \(r_q^{v}\), not by pretending the valuations are Bernoulli. Both are strictly positive for \(q>3\). Define
\[
 C_i=3e^{-\gamma_{\!E}}\prod_{q>3}\frac{M_i(q)}{1-1/q}>0.
\]
The product converges since the factor differs from one by \(O(r_q/q+q^{-2})\). Here \(3\) removes the primes 2 and 3 in Mertens' product. The ratio simplifies exactly to
\[
 \boxed{\quad
 \frac{C_P}{C_A}
   =\prod_{q>3}\left(1-\frac{1-r_q}{(q-1)^2}\right)
   \le 1-\frac{1-e^{-\lambda}}{22^2}<1.
 \quad} \tag{6}
\]
We next verify that the actual truncated valuation expectations can be compared to these constants with sufficient relative precision. This is not an unrestricted independent-valuations theorem at polynomial height.

Choose a fixed finite cutoff \(Q_0\) and use the hybrid test with full valuations for \(q\le Q_0\), distinct factors for \(Q_0<q\le Y\). At every fixed small \(q\), the identity
\[
 r_q^v=1-(1-r_q)\sum_{j=1}^{\infty}r_q^{j-1}\mathbf1_{v\ge j}
\]
has coefficient absolute sum at most 2, also when \(r_q=1\) by using the zero terms directly. Truncate at \(q^j\le u^C\), choosing \(C\) sufficiently large. The difference from the full low factor is supported on actual multiples of its next power, costing \(O_{Q_0}(u^{1-C})\) on both populations (and a smaller model error). Expanding the finite product now gives a signed combination of low-prime pins \(d_0\) with total coefficient absolute sum at most \(2^{\pi(Q_0)}\); \(d_0\le u^{C\pi(Q_0)}\). These are all given divisibility incidences. For each pin, apply the uniform random-mask block sieve above, testing only \(q>Q_0\). The pin and the mask products are coprime. The main is \(g_i(d_0)\) times the high distinct-factor product, since \(g_i\) is multiplicative; the remainder is controlled by (1), with total modulus \(d_0Y^{4h+2}<X^{1/2}/u^B\) for the fixed strict inequality on \(\beta\). Low and high supports uniquely decompose such moduli, and the bounded coefficient absolute sum suffices even without that uniqueness. The relative main errors after the signed sum cost at most a fixed \(C(Q_0,\lambda)e^{-h}/\log Y\), since the product over \(q>Q_0\) is \(O_{Q_0,\lambda}(1/\log Y)\). Thus the actual hybrid expectations agree to this absolute error, plus arbitrary inverse-log error, with
\[
 \prod_{5\le q\le Q_0}M_i(q)
       \prod_{Q_0<q\le Y}(1-(1-r_q)g_i(q)).
 \tag{7}
\]

The difference between the hybrid and full local tests is not estimated simply by the unweighted probability of a large repeated prime. Pointwise it is at most \(B_Y(n)\sum_{Q_0<q\le Y}\mathbf1_{q^2\mid n}\). For each such \(q\), upper bound the latter weighted pin by dropping the \(q\)-factor from \(B_Y\) and applying the positive fixed-depth \(h=2\) block sieve at the prime-power pin \(q^2\), excluding \(q\) itself from the random masks. The expected main is bounded by an absolute sieve constant times
\[
 g_i(q^2)\prod_{\substack{5\le p\le Y\\p\ne q}}
                     (1-(1-r_p)g_i(p))
       \ll_\lambda \frac{1}{q^2\log Y}.
\]
This uses the same positive majorant (4); removing a single factor costs only a bounded multiplier. The remainder products have moduli \(q^2d\), \(d\) squarefree, \((d,q)=1,\ d\le Y^{10}\). The distinguished prime \(q\) is the unique squared prime of this modulus. Hence the sum of all absolute errors over \(q\) is paid by (1) **once** at level \(Y^{12}\), if \(12\beta<1/2\). Uniformly on both populations we have proved
\[
 0\le E_i(\text{hybrid}-W_Y)\ll_\lambda
       \frac1{\log Y}\sum_{q>Q_0}q^{-2}+O_J(u^{-J}).
 \tag{8}
\]
In (8) the constant does not depend on the large chosen accuracy \(h\) or the cutoff \(Q_0\), since the upper for the correction uses fixed \(h=2\). The analogous independent-model correction from (7) to \(\prod_{5\le q\le Y}M_i(q)\) has the same bound, by its Euler factors differing by \(O(q^{-2})\) at \(q>Q_0\).

Set \(\Delta_\lambda=C_A-C_P>0\) from (6). Given any fixed absolute precision \(\zeta>0\), first take \(Q_0\) so large that (8) and its product counterpart cost at most \(\zeta/(4\log Y)\) on either population; then take \(h\) so large that the error following (7) is at most another \(\zeta/(4\log Y)\); finally take \(\beta>0\) fixed sufficiently small for the two strict BV margins. Mertens, and all vanishing errors as \(X\to\infty\), prove
\[
 \limsup_{X\to\infty}\big|(\log Y)E_i W_Y-C_i\big|
       \le\zeta,\qquad i=P,A. \tag{9}
\]
On the prime side \(W_Y\) is evaluated on \(D(p)\); on the unit side on \(n\). In particular take \(\zeta<\Delta_\lambda/8\); for all sufficiently large \(X\),
\[
 \boxed{\qquad E_A W_Y(n)-E_P W_Y(D(p))
                      \ge \frac{\Delta_\lambda}{2\beta u}.\qquad} \tag{10}
\]
The result holds for every sufficiently small fixed \(\beta\) depending on the fixed accuracy and \(\lambda\). No fixed-\(\beta\) relative asymptotic tending to zero in (9), or arbitrary growing temperature precision, is claimed. One could choose a slowly varying cutoff by diagonal selection, but (10) already has the desired actual natural scale.

## 3. The actual high-factor signed budget and its limitation

For the full \(\lambda\)-weight \(w(n)=e^{-\lambda F_{23}(n)}\) the stopped recurrence gives \(w(p)=w(D(p))\) on all large true prime roots, including genuine terminals. Complete multiplicativity gives \(0\le w(n)\le W_Y(n)\). Write \(S_P=E_P w(p)\), \(S_A=E_A w(n)\), and
\[
 H_P=E_P[W_Y(D(p))-w(p)],\qquad H_A=E_A[W_Y(n)-w(n)] .
\]
These are nonnegative actual masses removed by the high factors. Thus the literal signed comparison has the decomposition
\[
 S_A-S_P=(E_AW_Y-E_PW_Y)-(H_A-H_P). \tag{11}
\]
By R66 equation (11) at the fixed threshold \(a=c_F/2\) and its genuine terminal upper, \(\Pr_i(F\le a u)\ll1/u\) on both populations. Therefore \(S_i\le \Pr_i(F\le a u)+e^{-\lambda a u}=O_\lambda(1/u)\), **without** assuming finite terminals. Denote a fixed bound for \(u(S_A+S_P)\) by \(C_*\). Take the fixed \(\beta\) of (10) even smaller if necessary so that \(\Delta_\lambda/(2\beta)>2C_*\). We then have the following actual positive signed lower for the high-factor losses:
\[
 \boxed{\qquad H_A-H_P\ge\frac{\Delta_\lambda}{4\beta u}.\qquad} \tag{12}
\]
It enters the full contrast (11) with the **opposite** sign to the local bias. If the terminal palette is finite, R66's fixed macro-tail result (or R55 fixed moments in that alternative) gives \(S_A,S_P=o(1/u)\), since the reference terminal band is empty. In this hypothetical case \(H_A-H_P=E_AW_Y-E_PW_Y+o(1/u)\): the high-factor correction necessarily cancels the genuine positive local contrast at its own natural scale. The unconditional bound (12) is a lower for an actual signed high-loss statistic, not an upper or lower for the terminal root count. It demonstrates why even a real positive \(1/u\) local comparison does not settle the full signed difference.

The original #011 type-II extraction gives discrepancy for a product of coefficients of the factors of one affine form; R65's remaining adjacent-prime test is not such a product. In a true/model comparison conditioned on one prime the model already has the same local \(1/(q-1)\) correction, so the positive unit-vs-prime difference (10) cannot be added as an independent signed gain there. The fixed-affine #007 ordinary bounded multiplicative correlation theorem, as checked in R64, does not give the missing relative masked adjacent-prime comparison. Likewise the high-loss difference (12) has no demonstrated sign excess after the local term in (11) is subtracted. The genuine positive main here is a local arithmetic singular-product correction, plus a rigorously forced compensating high-factor budget; it does not prove a new twin or low-history endpoint supply. No transfer to the thin R65 weighted prime carrier is asserted.
