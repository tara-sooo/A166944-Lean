# R63: actual low-leaf coefficients and uniform small-fugacity critical pressure

Let \(N(p)\) be the literal number of terminal leaves, counted with multiplicity, on the real signed stopped tree of a prime \(p>3\), extended completely additively to units of six. Thus \(N=1\) exactly on genuine terminal primes \(E\); at nonterminal primes \(N(p)=N(D(p))\ge2\), with the actual \(D(p)=p-2e(p)\). Put \(f_c(n)=c^{N(n)}\) for \(0<c<1\) and \(g_c(n)=f_c(n)/n\) on positive units. In this note the letter \(c\) is a fugacity, **not** the normal-order slope of the internal-label count.

We use the classical random-mask upper and direct error induction of the parallel R63 small-leaf-fugacity manuscript. The new count estimates and the quantitative refinements below use only actual prime-form upper sieves and elementary Euler products, without the external primitive-root or Hughes comparison results. No unknown terminal supply is assumed.

## 1. A fixed-fugacity third prime-form saving off the terminal root

Fix \(c_0\in(0,1)\). The R63 elementary two-mask argument gives
\[
 \sum_{X<p\le2X} f_{c_0}(p)\ll_{c_0} X/(\log X)^2,
 \qquad \sum_p f_{c_0}(p)/p<\infty .
\]
We sharpen this on the actual nonterminal part:
\[
 \boxed{\quad
 \sum_{\substack{X<p\le2X\\p\notin E}}c^{N(p)}
             \ll_{c_0} c^2 X/(\log X)^3
             \quad(0<c\le c_0).\quad} \tag{1}
\]
The proof is first at \(c_0\). The weighted prime reciprocal tail above log-height \(v\) is \(O_{c_0}(1/(1+v))\). The associated actual unit monoid has the same weighted harmonic tail by the factor-pigeonhole argument: the Euler series \(\sum_a 2^{\Omega(a)} f_{c_0}(a)/a\) converges, and any product above \(e^v\) with \(j\) prime factors has one factor of log-height \(>v/j\). In particular \(\sum_a (1+\log a)^\xi f_{c_0}(a)/a<\infty\) for every fixed \(\xi<1\).

Remove the nonterminal parents whose actual \(D(p)\) is smooth to \(X^\delta\), for a sufficiently small fixed \(\delta>0\). Weighted Rankin with \(t=M\log\log X/\log X\) and \(2M\delta<1\) shows the contribution \(O_{c_0,M}(X/(\log X)^M)\): the Euler prime sum with tilt \(t\) is bounded via the reciprocal tail by \(O(1+t X^{t\delta}\log\log X)\), and the higher powers converge uniformly. The map to \(D(p)\) is injective on the tested units. Take \(M\ge5\).

Write each remaining parent as \(p=a q+2s\), with \(q>X^\delta\) its true largest child (one copy), \(a\ge5\) its cofactor, and \(s=\pm1\). Exactly \(f_{c_0}(p)=f_{c_0}(a)f_{c_0}(q)\). Fix \(a\) and both signs, including the eligible sign \(e\) of \(q\). For every true prime \(q\) in the required interval and sieve primes \(\ell\le z=(X/a)^\kappa\) with a sufficiently small absolute \(\kappa>0\), we have
\[
 f_{c_0}(q)\le \prod_{\ell\mid q-2e,\ \ell\le z} f_{c_0}(\ell).
\]
On a nonterminal \(q\) this follows from its actual recursion and dropping repeated or untested factors; on a terminal \(q\) its true partner \(q-2e\) is prime above \(z\), so the product is empty and the inequality is true. Thus test the actual two prime forms \(q,a q+2s\), and at each sieve prime select an additional forbidden root of \(q-2e\) with probability \(1-f_{c_0}(\ell)\), independently for this elementary masking calculation. The three rational roots are distinct since \(a\ge5\). Off the finitely many prime divisors of the slopes and pair determinants, the expected local survivor density is \(1-(3-f_{c_0}(\ell))/\ell\). Relative to the usual three-form product its extra factor is bounded by a constant, by the convergent sum of \(f_{c_0}(\ell)/\ell\) (skip a fixed bounded set of very small primes in the comparison).

Apply the ordinary fixed-dimension Selberg upper with these actual root sets and average the independent masks. The determinant-prime exceptional factor is bounded by \(S(a)\ll(1+\log\log(3a))^C\), as in R56/R57; the slopes and determinants are products of \(a,a\pm1\) and fixed constants. This upper, including the elementary sieve remainder of size \(O((X/a)^{3/5})\), is uniform in \(a\) with \(X/a\gg X^\delta\), so the remainder is absorbed by the main upper envelope. Consequently the sum of \(f_{c_0}(q)\) over these actual two-prime rows is at most
\[
 \ll_{c_0,\delta}{X S(a)\over a(\log X)^3}.
\]
Multiply by the actual \(f_{c_0}(a)\) and sum all possible cofactors. The just established monoid log moment pays the singular factor \(S(a)\). Hence the nonterminal weighted sum is \(O_{c_0}(X/(\log X)^3)\). Finally \(N(p)\ge2\) on this sector, so \(c^{N(p)}\le(c/c_0)^2 c_0^{N(p)}\); this proves (1).

In particular the total prime dyad mass is
\[
 \sum_{X<p\le2X} f_c(p)=c|E\cap(X,2X]|+O_{c_0}(c^2 X/(\log X)^3).
 \tag{2}
\]
This isolates the true first coefficient in a physical interval, not just in the infinite generating function. Another consequence, by dyadic summation, is the uniform higher nonterminal harmonic log-moment
\[
 \sum_{p\notin E} {c^{N(p)}(1+\log p)^\xi\over p}
                \ll_{c_0,\xi} c^2 \qquad(0\le \xi<2). \tag{3}
\]
The terminal part need not have a convergent first logarithmic moment and is not included in (3).

## 2. Fixed leaf degree and the actual largest-terminal path

For every fixed integer \(k\ge2\), consider a root with exactly \(k\) literal leaves. Choose a terminal occurrence \(q\) of maximal numerical prime label, and follow its literal path from the root; if there is a tie any deterministic choice suffices. Let its depth be \(j\), so \(1\le j\le k-1\). There are at most \(k-1\) internal vertices in the entire tree: every internal vertex has at least two child occurrences. For each such vertex \(p\), \(D(p)\ge25\) and \(p/D(p)\le27/25\). Telescoping along all branches gives
\[
 p\le(27/25)^{k-1}\prod_{\rm leaves}q_{\rm leaf}
       \le(27/25)^{k-1}q^k,
 \qquad q\gg_k X^{1/k}.
\]
This conclusion concerns the largest genuine terminal leaf, not necessarily the child selected by following the largest prime at every intermediate step.

Along the chosen path write each parent as \(p_i=a_i p_{i+1}+2s_i\), where the \(a_i\ge5\) are the actual products of all sibling prime occurrences. From complete additivity of \(N\), \(\sum_{i=0}^{j-1}N(a_i)=k-1\). In particular every \(a_i\) belongs to the actual unit subset \(N(a_i)\le k-1\). On that subset \(f_{c_0}(a_i)\ge c_0^{k-1}\), so its unweighted reciprocal sum and log moments of order less than one are finite by the preceding weighted monoid estimates.

Fix these cofactors and signs. With \(A_*=\prod a_i\), the root is an affine function of the terminal variable \(q\), with leading coefficient \(A_*\) and additive constant of absolute value at most \(A_*/2\). Its variable scale \(X/A_*\) is \(\gg_k X^{1/k}\) on the retained cases. The \(j\) ancestor primes, \(q\), and its true terminal partner \(q\pm2\) form \(j+2\) distinct rational-root prime forms: a nonempty signed affine composition \(z\mapsto a_i z+2s_i\) cannot send zero to zero (successive magnitudes increase from magnitude 2), and evaluating an ancestor at the partner-form root \(\pm2\) cannot vanish either. Apply the ordinary fixed-dimensional upper sieve in the actual interval for \(q\). The singular factor is \(\ll_k (1+\log\log(3A_*))^{C_k}\); all prime-form values exceed the small sieve cutoff, and the remainder is absorbed uniformly using the log-height bound. Sum the resulting \(X/(A_* (\log X)^{j+2})\) upper over the actual cofactors with the indicated bounded leaf-degree restriction. Their reciprocal log moments pay the singular factor, since \(j\le k-1\). We obtain
\[
 \boxed{\quad
 \#\{p\sim X:N(p)=k,\ \text{chosen maximal terminal depth}\ge m\}
                  \ll_k X/(\log X)^{m+2}
          \quad(1\le m\le k-1).\quad} \tag{4}
\]
This is a genuine small-leaf hierarchy, independent of the internal-label zero-history result. No unproved lower for low-leaf counts is used.

At \(j=1\), writing \(p=a q+2s\) with terminal \(q\) gives \(N(a)=k-1\). Let \(A_0=\exp((\log X)^\theta)\), with fixed \(0<\theta<1\), and fix \(0<\xi<1\). Using the reciprocal log moment of some order strictly between \(\xi\) and 1 to pay the singular factor after extracting the tail \((\log a)^\xi\), the contribution from \(a>A_0\) is \(O_k(X/(\log X)^{3+\theta\xi})\). For \(a\le A_0\), the terminal child \(q\asymp X/a\gg a\) is both the unique greatest child and the unique maximal terminal occurrence. Conversely every actual triple on such a cofactor with \(N(a)=k-1\) has leaf degree \(k\). Therefore, in terms of the genuine \(T_a(X)=\#\{p\sim X:D(p)=a q,\ q\in E\}\) from R57, we have the sharp common-cofactor coefficient identity
\[
 \boxed{\quad
 \#\{p\sim X:N(p)=k\}
 =\sum_{\substack{5\le a\le A_0\\N(a)=k-1}}T_a(X)
    +O_{k,\theta,\xi}(X/(\log X)^{3+\theta\xi}),\qquad k\ge2.\quad} \tag{5}
\]
The deeper cases are paid by (4). Degree 1 consists exactly of true terminal primes. Equality of terminal labels at different branches is allowed in the derivation of (4); no disjointness of all descendants is asserted. At a small retained cofactor, the large terminal label is physically unique.

## 3. Actual generating coefficients and an explicit classical radius

For any \(s\ge0\) where \(E_s=\sum_{q\in E}q^{-s}<\infty\), set
\(A_k(s)=\sum_{p:N(p)=k}p^{-s}\). The \(k\)-leaf rooted plane trees without unary vertices give a particularly simple coefficient upper. Order the children at each actual internal root, e.g. in increasing prime order. Given the resulting rooted tree and its terminal labels, all internal labels are uniquely determined, if the tree is realizable, because \(D\) is an involution on the units in question: the product of the child prime labels determines the one possible parent. Thus actual prime roots inject into such labelled trees. At every internal vertex \(D(p)/p\le25/23\), so telescoping gives
\[
 A_k(s)\le S_{k-1}\,(25/23)^{s(k-1)} E_s^k,
 \tag{6}
\]
where \(S_{k-1}\) counts plane rooted trees with \(k\) leaves and no unary vertices. This is an upper on actual coefficients, not an assertion every plane tree has prime parents.

To give an explicit radius, put \(a=(25/23)^s\), \(x=c E_s\), and use the generating upper \(Q=x+a Q^2/(1-Q)\): a leaf contributes \(x\), an internal ordered sequence of at least two rooted subtrees contributes a factor \(a\). This bounds (6), since the number of internal vertices is at most \(k-1\). More precisely one can attach the per-vertex factor \(a\) directly in the actual tree inequality, instead of replacing it by \(a^{k-1}\), and thereby use that smaller upper \(Q\). Its positive power-series solution is
\[
 Q(x)={1+x-\sqrt{(1+x)^2-4(1+a)x}\over2(1+a)} ,
\]
with convergence for \(0\le x<(\sqrt{1+a}-\sqrt a)^2\). Therefore
\[
 \sum_p c^{N(p)}p^{-s}=c E_s+O_s(c^2 E_s^2)
\]
through this small-\(x\) range (as \(x\to0\)), with an explicit sufficient convergence radius in \(c\). This quantifies the R63 qualitative zero-fugacity abscissa limit. In particular for a finite terminal set the choice \(s=0\), \(c<(\sqrt2-1)^2/|E|\), proves even the unweighted \(\sum_p c^{N(p)}<\infty\). If \(E\) is infinite this series diverges for every \(c>0\) because each terminal contributes \(c\).

At \(s=1\) all the coefficients and the analytic power series on \(0\le c<c_0\) are genuine harmonic quantities. The second coefficient has a strictly positive independent lower from the already existing actual primes 23, 37, 47: their \(D\) values are \(5^2,5\cdot7,7^2\), with 5 and 7 genuine terminal primes. Hence
\[
 A_2(1)\ge 1/23+1/37+1/47>0 .
\]
The finite positive second coefficient reflects actual nonterminal roots without supplying any unknown endpoint. By (1), each higher-degree coefficient has prime reciprocal tail \(O_k((1+v)^{-2})\) above log-height \(v\), unlike the possibly larger tail of \(A_1(1)=\sum_{E}1/q\).

## 4. Uniform \(c\to0\) precision of the actual critical calibration

Fix the critical offset \(A\) and put \(U=\log Y\), \(H=\log U\), \(d=(H+\log H-A)/U\). Let
\[
 \tilde g_{c,Y}(p)=c^{N(p)} p^{-1}e^{d C_Y(p)}
              =c^{N(p)}p^{-1+d}e^{-d B_Y(p)}
\]
using the very same actual high terminal mass and complement as R62. Write the unweighted true boundary excess \(T(Y)=\sum_{t\in E,\ \max(t,D(t))\le Y}(t^d-1)/t\), which is \(O_A(1)\) by Brun. At a true low terminal the increment of \(\tilde g\) over \(g_c\) is \(c(t^d-1)/t\), while a high terminal has no increment at all.

We strengthen the direct small-fugacity contraction of the parallel R63 note by tracking \(c\) and the error rate. There is \(c_*>0\) depending only on \(A\) and the fixed reference bounds, and a fixed \(C\), such that for all \(0<c\le c_*\), **uniformly even if \(c=c(Y)\) tends to zero**,
\[
 \boxed{\quad
 \sum_{p\notin E}|\tilde g_{c,Y}(p)-g_c(p)|
                      \ll_A c^2 H^C/U .
 \quad} \tag{7}
\]
In particular the actual full prime and Euler-log pressures obey
\[
 \boxed{\begin{split}
 V_c(Y)-V_c &=cT(Y)+O_A(c^2 H^C/U),\\
 \log Z_c(Y)-\log Z_c &=cT(Y)+O_A(c^2 H^C/U).
 \end{split}} \tag{8}
\]
Here all shifted sums are shown finite by the direct error induction, as in the parallel R63 theorem, not assumed.

For details let \(b(p)\) equal \(g_c(p)\) except on low terminals, where add \(\Delta(p)=c(p^d-1)/p\). Then \(\sum_p b(p)=O_A(c)\), uniformly by (2) or the baseline harmonic upper and the true \(T(Y)\) bound; \(Z_b=1+O_A(c)\). We also have
\[
 \sum_{a\ge5} b(a)(1+\Omega(a)) S(a)
                       \ll_A c(1+H)^C , \tag{9}
\]
where \(S(a)\ll(1+\log\log(3a))^{C_1}\) is the three-prime singular upper. To check the factor \(c\), the normalized Euler law has \(E 2^\Omega=1+O_A(c)\) for sufficiently small \(c\). Thus all bounded-power polynomial-log moments of \(\Omega\), restricted to \(\Omega\ge1\), are \(O_A(c)\). Further
\[
 \sum_q b(q)(1+\log\log(3q))^{C_1}
       \ll_A c(1+H)^{C_1},
\]
by the fixed \(c_0\)-weighted dyadic upper, \(g_c\le(c/c_0)g_{c_0}\), and the \(cT(Y)\) new terminal mass at labels \(\le Y\). For \(a\ne1\), \(\log a\le\Omega(a)\max_{q\mid a}\log q\), hence the singular weight is bounded by a constant times a polynomial-log function of \(\Omega(a)\) plus \(\sum_q v_q(a)(1+\log\log(3q))^{C_1}\). In the independent geometric Euler law \(E[(1+\Omega)v_q]\ll_A b(q)\), using \(E\Omega=O_A(c)\) and the geometric second moment. Multiplying by \(Z_b\) proves (9). This is a positive arithmetic monoid sum, not any independence of actual child primes.

For a true nonterminal parent, telescoping the child's actual product from \(g_c\) to \(b\) marks one changed terminal occurrence. For fixed cofactor \(a\ge5\), sum the changed terminal \(\Delta(t)\) over the actual triples \(t,t\pm2,a t+2s\). The three rational roots are distinct for all such \(a\). The same elementary fixed-form sieve bounds the weighted sum over \(t\le Y\) by
\[
 \ll_A c\, S(a)\left(d+{e^{dU}\over dU^3}\right)
          \ll_A {c S(a)(1+H)\over U}.
\]
Indeed the main weighted log-height integral is \(\int_1^U(e^{du}-1)u^{-3}du\ll d+e^{dU}/(dU^3)\). The uniform \(O(R^{3/5})\) count remainder over terminal-variable dyads \(t\asymp R\) costs at most \(O(cd)\), by \((t^d-1)/t\ll d(\log t)t^{d-1}\) and \(d\to0\). The usual determinant singular factor is valid for arbitrary fixed \(a\), even \(a\) longer than the terminal variable: the local root counts and counting remainder only use their bounded number, and \(S(a)\) pays their actual integer determinants. Multiply by the true cofactor weight and the multiplicity bound \(v_t(a)+1\le\Omega(a)+1\), and sum \(a\) using (9). The total terminal forcing is \(O_A(c^2 H^C/U)\). The signed exponent distortion from \((D(p)/p)^s\) versus \(D(p)/p\), \(s=1-d\), contributes \(O(c^2d/p^2)\) per nonterminal \(p\) since \(g_c(D(p))\le c^2/D(p)\). Thus the total residual in the parallel direct-error induction is \(O_A(c^2H^C/U)\).

The first-order child error coefficient is bounded by a fixed constant times \(\sum_{a\ge5} b(a)(1+\Omega(a))=O_A(c)\), by the actual cofactor map and the at most two signs; decrease \(c_*\) once so it is at most \(1/4\). The higher-order Euler Taylor bound has a uniform constant for small total error: \(\sum b(q)=O_A(c)\), and \(b(q)+|\tilde g_{c,Y}(q)-b(q)|\le\max(\tilde g_{c,Y}(q),2b(q))<1/2\). At each fixed height the sums converge from the summable terminal boundary. Injectivity of \(D\) bounds the sum of the positive product remainder by the ordinary positive Euler Taylor remainder. Starting with zero nonterminal error at terminal height and iterating the recurrence \(E_h\le\eta_Y+\frac14 E_{h-1}+C E_{h-1}^2\) now gives \(E_h\le 2\eta_Y\) for all sufficiently large \(Y\), with constants uniform for \(0<c\le c_*\). This proves (7) upon passage to all heights, and the first part of (8) by adding the exact terminal mass. For the Euler logarithm the nonterminal discrepancy in higher powers is bounded by the same absolute \(\ell^1\) error. The terminal discrepancy in powers of order at least two has sum \(O(c^2d)\): use the mean value theorem for \(c^k(q^{-k(1-d)}-q^{-k})/k\) and the uniformly convergent series \(\sum_{q,k\ge2}(\log q)q^{-0.9k}\). This proves the second formula of (8) with the same rate.

The uniform estimate also gives a genuine analytic coefficient assertion. For each fixed \(k\ge2\),
\[
 \sum_{p:N(p)=k}{|e^{dC_Y(p)}-1|\over p}
             \ll_A c_*^{\,2-k} H^C/U . \tag{10}
\]
Apply (7) at \(c=c_*\) and retain that nonnegative subseries. Equivalently the entire fixed-fugacity critical prime pressure is an absolutely convergent power series in \(c\) on smaller disks, with its true degree-one increment exactly \(cT(Y)\) and all higher-degree increments tending to zero at the stated coefficient bounds. For complex \(c\), absolute convergence and the estimates follow by replacing \(c\) by \(|c|\); no complex-weight sieve or positivity assertion is needed. In particular one can divide the real pressure increment by \(c\) even at arbitrarily small moving \(c>0\), obtaining \(T(Y)+O_A(cH^C/U)\). This uniform zero-fugacity limit is in sharp contrast to the small-temperature onset restrictions for \(e^{-\lambda F_{23}}\), where the harmonic mass grows like \(1/\lambda\).

## 5. Scope for independent low-leaf supply

The actual positive second coefficient, the coefficient hierarchy (4),(5), and the uniform critical formula (8) add information not furnished by a single fixed-temperature terminal synonym. They explicitly separate every fixed nonterminal leaf degree and control all the higher analytic increments, even when the fugacity moves. However these higher coefficients can be positive in the unshifted harmonic series while their critical increments vanish, as (10) shows. Under a hypothetical finite terminal palette, \(T(Y)\to0\); all the displayed estimates, including the explicit positive \(A_2(1)\), remain consistent.

For a true positive low-leaf lower at a new height scale one would still need a supply of actual roots with unusually small \(N(p)/\log p\), e.g. from the largest-terminal path with genuinely new high terminal labels. The upper (4) does not produce this supply, and bounding ordered candidate trees by a generating function does not make any of their internal candidate values prime. Neither the known small terminal pairs nor the analytic radius in (6) imply additional terminal labels. No unconditional positive natural-scale twin lower or infinitude is claimed.
