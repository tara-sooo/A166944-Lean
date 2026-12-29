# R62: the fixed-temperature critical excess on the two actual physical populations

Fix \(\lambda>0\), \(F=F_{23}\), \(w(n)=\exp(-\lambda F(n))\) on units of six, and the actual terminal set \(E\). Let \(B_Y\) and \(C_Y=\log-B_Y\) be the high-terminal leaf logarithmic mass and its complement, with each true pair included or excluded together as in R56/R60--62. Put
\[
 U=\log Y,\quad H=\log U,\quad d={H+\log H\over U},\qquad
 T(Y)=\sum_{\substack{q\in E\\\max(q,D(q))\le Y}}{q^d-1\over q}.
\]
This is the actual boundary excess of the parallel R62 critical-pressure criterion. Denote the two unperturbed harmonic totals at this **fixed temperature** by
\[
 D_\lambda=\sum_{q>3}w(q)/q,\qquad
 Z_\lambda=\sum_{(n,6)=1}w(n)/n.
\]
Both are finite by the R59 elementary weighted sieve and the actual Euler product. The only analytic input beyond standard elementary bounds and that sieve is the R58 moving low-history bound (with its already stated R55/Hughes dependencies). No terminal-size assumption, primitive-root witness, or weighted Ford contraction is used in the identities below.

## 1. A real signed critical comparison, including a growing window above the cutoff

For any fixed \(A\ge0\), define the physical height
\[
 R_Y=\exp(U+A\log H/d).
\]
Thus \(R_Y=Y\) for \(A=0\), and \(\log R_Y/U\to1\) for every fixed \(A\). Define the actual compensated excesses on primes and integers
\[
 \begin{aligned}
 P_\lambda(Y;R_Y)&=\sum_{q\le R_Y,\ q>3\ {\rm prime}}
                   {w(q)\over q}(e^{d C_Y(q)}-1),\\
 I_\lambda(Y;R_Y)&=\sum_{\substack{n\le R_Y\\(n,6)=1}}
                   {w(n)\over n}(e^{d C_Y(n)}-1).
 \end{aligned}
\]
We prove, for every fixed \(A\) and every fixed \(B>0\), with \(\lambda\) fixed throughout,
\[
 \boxed{\quad
 P_\lambda(Y;R_Y)=T(Y)+O_{\lambda,A,B}(H^{-B}),\qquad
 I_\lambda(Y;R_Y)=Z_\lambda T(Y)+O_{\lambda,A,B}(H^{-B}).
 \quad} \tag{1}
\]
In particular the same-population signed comparison is
\[
 \boxed{\qquad I_\lambda(Y;R_Y)/Z_\lambda-
                           P_\lambda(Y;R_Y)=O_{\lambda,A,B}(H^{-B}).\qquad} \tag{2}
\]
The prime and integer excesses at this scale do **not** independently add up to a new terminal signal. The leading rare terminal contribution is shared. This is a statement on the actual height-truncated prime and integer sums, with the true high-terminal penalty retained, not on a Cramér model or only on an Euler-product formal expansion.

At \(A=0\), all actual integers \(n\le Y\) have \(B_Y(n)=0\) except possibly the presence of the straddling terminal pair's lower endpoint. That exceptional endpoint lies in \((Y-2,Y]\), so the only such integer \(\le Y\) is itself. Its perturbation is \(O(e^{dU}/Y)\), negligible. Thus (1) also evaluates the unpenalized physical critical excesses on \(q,n\le Y\).

## 2. Actual fixed-temperature weighted counts and cofactor tails

Write \(L=\log X\) for an arbitrary ordinary height dyad and \(H_X=\log L\). The elementary R59 weighted upper (valid for every fixed \(\lambda>0\)) is
\[
 \sum_{X<q\le2X}w(q)\ll_\lambda X/L^2.
\]
The R58 moving cutoff with \(K=\lfloor L/H_X^a\rfloor\), for a sufficiently large fixed \(a\), sharpens this for nonterminal primes:
\[
 \boxed{\quad
 \sum_{\substack{X<q\le2X\\q\notin E}}w(q)
                   \ll_{\lambda,b} X/(L^2 H_X^b)
                   \quad\text{for every fixed }b>0.\quad} \tag{3}
\]
On \(F\le K\), R58 bounds their unweighted count by \(O_a(X/(L^2 H_X^{a-C}))\); on the other primes the weight is at most \(e^{-\lambda K}\), which costs less than every fixed inverse power of \(L\). Take \(a>b+C+1\). This proof is only for fixed temperature, and (3) makes no assertion of saving a fixed power of \(X\).

Ordinary dyadic summation gives the weighted prime reciprocal tail \(O_\lambda(1/(1+v))\) beyond \(\log q>v\). The corresponding unit-monoid tail is
\[
 \sum_{\substack{(a,6)=1\\ \log a>v}}{w(a)\over a}
                     \ll_\lambda {1\over1+v}. \tag{4}
\]
For completeness, define \(h_j=\sum_{\Omega(a)=j,(a,6)=1} w(a)/a\). The Euler series \(\sum_j 2^j h_j\) converges, because \(2w(q)/q\le2/5<1\) and \(\sum_q w(q)/q<\infty\). Any \(a\) in the tail with \(j\ge1\) prime factors, with multiplicity, has a prime factor of log-height exceeding \(v/j\). Remove one copy of such a prime; summing over the remainder of length \(j-1\), the tail is at most
\(\sum_{j\ge1}h_{j-1}\sum_{\log q>v/j}w(q)/q\ll \sum_{j\ge1}j h_{j-1}/v\).
This establishes (4) (and the bounded small-\(v\) case follows from \(Z_\lambda<\infty\)). There is no stochastic assumption about physical factors.

We will also delete weighted smooth unit integers. For any fixed desired \(M>0\), choose a small fixed \(\delta>0\) with \(2M\delta<1\). Rankin with \(t=M\log L/L\) gives
\[
 \sum_{\substack{n\le3X,\ (n,6)=1\\P^+(n)\le X^\delta}}w(n)
 \le (3X)^{1-t}\prod_{5\le q\le X^\delta}(1-w(q)q^{-1+t})^{-1}
 \ll_{\lambda,M} X/L^M.
\]
Indeed partial summation with the weighted reciprocal-prime tail gives \(\sum_{q\le X^\delta}w(q)q^{-1+t}\ll_\lambda 1+t e^{t\delta L}(1+\log L)=O_\lambda(1)\); higher Euler powers converge uniformly since \(t\to0\) and \(w\le1\). This is a weighted smooth deletion retaining the actual weights, not an upper count for unweighted integers.

Choose one copy of the largest prime \(q\) of every remaining integer \(n\sim X\), and write \(n=a q\). Then \(q>X^\delta\) and its variable log-height is comparable to \(L\). By complete multiplicativity the weight is exactly \(w(a)w(q)\). For each actual \(a\), apply the ordinary weighted prime upper or (3) to the required \(q\)-dyad. Summing the factor \(w(a)/a\) over all units costs \(Z_\lambda\). Thus the entire dyad and the nonterminal-largest-prime part have bounds
\[
 \sum_{\substack{X<n\le2X\\(n,6)=1}} w(n)\ll_\lambda X/L^2,\qquad
 \sum_{\substack{X<n\le2X\\(n,6)=1\\P^+(n)\notin E}}w(n)
               \ll_{\lambda,b} X/(L^2H_X^b). \tag{5}
\]
For the second estimate the smooth deletion is absorbed by a sufficiently large \(M\). Repeated largest factors do not cause a multiplicity issue: the greatest-prime value and the remaining cofactor are uniquely determined by \(n\). If instead \(q\in E\) but \(a>A_0\), for a chosen auxiliary \(A_0\), the terminal-prime upper and (4) bound this weighted count, after smooth deletion, by
\[
 \ll_\lambda X/(L^2(1+\log A_0)). \tag{6}
\]
No two-prime lower or independent cofactor supply is used.

## 3. Prime critical excess

The Brun/twin upper gives reciprocal endpoint mass \(O(u^{-2})\) in each fixed-width log-height interval near \(u\). At our critical \(d\), the elementary endpoint calculation in the lead's R62 note gives
\[
 \int_1^U (e^{d u}-1)u^{-2}\,du=O(1),\qquad
 \int_1^{U/2} (e^{d u}-1)u^{-2}\,du
              \ll d\log(1/d)+ e^{dU/2}/(d U^2).
\]
The latter is smaller than every fixed inverse power of \(H\). Also
\[
 \int_{U/2}^{\log R_Y} (1+e^{du})u^{-2}\,du\ll_A H^A, \tag{7}
\]
because \(e^{d\log R_Y}=U H^{1+A}\), \(dU\asymp H\) and \(\log R_Y\sim U\). Fixed small endpoint bins obey the same estimates by direct counting.

On \(q\le e^{U/2}\) we have \(B_Y(q)=0\), because the actual descendants are smaller and every high terminal exceeds \(Y-2\). The whole weighted prime contribution here is negligible by the first bound before (3) and the displayed lower-height integral. On \(e^{U/2}<q\le R_Y\), for a nonterminal \(q\) use the pointwise \(C_Y(q)\le\log q\) (even if \(C_Y(q)<0\)) and
\[
 |e^{d C_Y(q)}-1|\le1+q^d.
\]
Equation (3) with an arbitrarily large fixed \(b\) and the dyadic version of (7) bound the absolute nonterminal contribution by \(O(H^{A-b})\). On true terminals the weight \(w(q)\) is exactly 1, and \(C_Y(q)=\log q\) on the low pairs and zero on the high pairs. Thus the terminal contribution over the actual prime range is exactly \(T(Y)\), since \(R_Y\ge Y\). These estimates prove the first formula of (1). They also show directly that positive or negative nonterminal pressure contributions in any of the indicated windows above \(Y\) vanish at the critical scale. The far tail \(q>R_Y\) is not bounded by this argument.

## 4. Integer critical excess and the actual terminal/cofactor transport

Put \(A_0=\exp(U^\theta)\) with any fixed \(0<\theta<1\), say \(\theta=1/2\). For \(n\le e^{U/2}\) the same argument using the first bound in (5) shows negligible total critical excess. For \(e^{U/2}<n\le R_Y\), use (5) to remove the nonterminal-largest-prime part and (6) to remove the large-cofactor terminal-largest-prime part \(a>A_0\); the weighted smooth deletion is also harmless. More explicitly, on all deleted rows \(|e^{d C_Y(n)}-1|\le1+n^d\). The sums of their absolute weighted perturbations cost, by (7), at most
\[
 O_{\lambda,A,b}(H^{A-b})+O_{\lambda,A}(H^A/U^\theta)
\]
plus an arbitrarily small inverse power of \(U\) from the smooth deletion. Thus the error is below any fixed inverse power of \(H\) by increasing \(b\).

The retained actual integers are exactly \(n=a q\) with \(a\le A_0\), \(q\in E\) terminal, \(e^{U/2}<a q\le R_Y\) (and unit \(a\)). Indeed \(q>e^{U/2-U^\theta}\gg A_0\) is the unique largest prime factor, and it exceeds the smooth cutoff for fixed sufficiently small \(\delta\) at the physical height \(n\). On these rows \(C_Y(a)=\log a\), since \(a<Y-2\), and \(w(n)=w(a)\). If \(q\) is high, \(C_Y(q)=0\), hence the actual perturbation factor is \(a^d-1\); if \(q\) is low, \(C_Y(q)=\log q\), hence it is \((a q)^d-1\). This is an exact use of the additive complement, including its actual terminal rule.

We have \(a^d-1\ll dU^\theta=o(1)\) uniformly over the retained cofactors. The total high-terminal contribution is negligible: its absolute value per fixed \(a\), after removing the \(w(a)/a\) factor, is at most \(O(dU^\theta\sum_{q\in E}1/q)\). For low terminal \(q\), write
\[
 (a q)^d-1=(q^d-1)+(a^d-1)q^d.
\]
The additional term costs at most \(O(dU^\theta)\) uniformly per cofactor, since \(\sum_{q\in E,\ q\ {\rm low}}q^{d-1}\le \sum_{q\in E}1/q+T(Y)=O(1)\) by the critical Brun upper. The remaining low-terminal inner sum \(\sum(q^d-1)/q\) over \(e^{U/2}<a q\le R_Y\) equals \(T(Y)+o(1)\) uniformly in \(a\le A_0\), with a quantitative error below all fixed inverse powers of \(H\). The missing lower log-heights \(u\le U/2\) cost the preceding lower-height integral. At the upper end, even taking \(R_Y=Y\), the missing low \(q\) satisfy \(q>Y/a\) and thus \(\log q\in(U-U^\theta,U]\); by the terminal upper their total weighted contribution is \(O(U H (1+U^\theta)/U^2)=O(H U^{\theta-1})\), negligible. For \(A>0\) the interval for \(R_Y\) is still larger, but we do not need a stronger estimate.

Summing now over \(a\le A_0\) with its **actual** weight \(w(a)/a\), the result is
\[
 I_\lambda(Y;R_Y)=T(Y)\sum_{a\le A_0,(a,6)=1}w(a)/a
                        +O_{\lambda,A,B}(H^{-B})
              =Z_\lambda T(Y)+O_{\lambda,A,B}(H^{-B}),
\]
using (4), \(T(Y)=O(1)\), and the preceding errors. This proves (1),(2). The common prime/ordinary-integer normalization is by \(Z_\lambda\), not by the dyadic prime density. We have not claimed that the high penalty in the entire integer series can be removed at finite \(Y\).

## 5. Real interaction in the prime-cutoff monoid versus the physical height cutoff

There is a second independently useful fixed-temperature comparison. Use an unpenalized monoid with **prime-factor cutoff** \(q\le Y\), rather than physical integer size \(n\le Y\), and define its full actual Euler mass
\[
 Z^{\rm fac}_\lambda(Y,d)=\prod_{3<q\le Y}(1-w(q)q^{-1+d})^{-1}.
\]
Its logarithmic increase over \(d=0\) is \(P_\lambda(Y;Y)+O(d)\): the first Euler powers give the unpenalized prime sum up to \(Y\) (the straddling endpoint contributes only \(O(UH/Y)\)); all higher powers cost \(O(d)\) by the mean-value theorem, the bound \(d<1/10\) eventually, \(w(q)\le1\), and the convergent series \(\sum_q\sum_{k\ge2} (\log q)q^{-0.9 k}\). Equation (1) gives
\[
 Z^{\rm fac}_\lambda(Y,d)=Z_\lambda e^{T(Y)}+o(1).
\]
On the other hand the actual integer mass stopped at size \(Y\), with the same unpenalized weights, is
\[
 Z^{\rm phys}_\lambda(Y,d):=\sum_{n\le Y,(n,6)=1}w(n)n^{-1+d}
                           = Z_\lambda(1+T(Y))+o(1)
\]
by (1) at \(A=0\) and the convergent unperturbed harmonic sum. The unpenalized/compensated difference for this range is only the possible straddling endpoint, negligible as before. Every actual integer \(\le Y\) lies in the factor-cutoff monoid; all weights are positive. Their precise difference is therefore
\[
 \boxed{\quad
 \sum_{\substack{n>Y,\ (n,6)=1\\P^+(n)\le Y}} w(n)n^{-1+d}
       = Z_\lambda(e^{T(Y)}-1-T(Y))+o(1).
 \quad} \tag{8}
\]
This is an actual finite-prime Euler-product versus actual physical-size-cutoff interaction, not an idealized stochastic pairing. The right side is the nonnegative higher interaction of the critical terminal mass, and a nonvanishing positive excess in it implies a nonvanishing terminal term by boundedness of \(T(Y)\). But the formula does not furnish such a lower: the possibility \(T(Y)\to0\) makes this real interaction tend to zero, even though each finite sum beyond \(Y\) can be strictly positive. In particular one cannot infer a limiting excess merely from ordinary multiplicativity or a finite supply of known leaf primes.

### All fixed physical-size cutoffs of the same critical factor monoid

The higher interaction in (8) has an actual limiting occupation law. Normalize the above factor-cutoff Euler mass to a probability on its actual integers, with prime-geometric parameters \(z_q=w(q)q^{-1+d}\) for \(q\le Y\), and zero above \(Y\). Mark only actual low terminal primes with
\[
 U-\sqrt H/d<\log q\le U .
\]
The critical endpoint estimate as in the lead's R62 note shows that the contribution of terminal primes below this window to \(T(Y)\) is \(O(e^{-\sqrt H})+o(1)\), because \(\sqrt H/(dU)\to0\). Hence the sum of \(z_q\) on the marked set is \(T(Y)+o(1)\), as their original reciprocal mass tends to zero. Its maximum parameter tends to zero. Their actual total occupation \(N\), counting exponent multiplicity, has distribution within \(o(1)\) total variation of a Poisson random variable of parameter \(T(Y)\). Indeed the probability of any geometric count above one is bounded by the sum of squared parameters \(o(1)\). Coupling the Bernoulli indicators with independent Poisson variables of corresponding small parameters costs another \(O(\sum z_q^2)\), by \(1-e^{-z}=z+O(z^2)\) and the probability of a Poisson count above one. Summing Poisson variables gives the claimed law.

For the unmarked primes the parameter list is within \(o(1)\) in \(\ell^1\) of the unperturbed actual \(w(q)/q\) list: their total positive shift below \(Y\) is \(o(1)\) by the formula for \(P_\lambda(Y;Y)\) and the marked excess just computed; the missing original parameters on the marked primes and above \(Y\) have sum \(o(1)\). The possible straddling terminal endpoint is negligible. Hence the normalized unmarked cofactor law converges in total variation to the fixed-\(\lambda\) unperturbed harmonic law on units, and its numerical logarithm is tight. Every marked prime has \(\log q/U=1-o(1)\) uniformly. Thus along any sequence on which \(T(Y)\to\tau\), the actual factor-cutoff harmonic probability law of \(\log n/U\) converges weakly to \({\rm Poisson}(\tau)\).

At the integer values of the physical-size cutoff one needs an additional endpoint argument, not just weak convergence. By the ordinary terminal upper,
\[
 \sum_{\substack{q\ {\rm marked}\\U-\sqrt U<\log q\le U}}z_q
                   \ll U H(1+\sqrt U)/U^2=o(1),
\]
so with probability \(1-o(1)\) every marked prime that occurs is at least \(\sqrt U\) below the top log-height. The unmarked cofactor has log-height at most \(\sqrt U/2\) with probability \(1-o(1)\), by tightness. On these events, if \(N\le m\) then \(n\le Y^m\) for every fixed integer \(m\ge1\), including \(N=0\); if \(N>m\), the uniform lower log-height of each mark ensures \(n>Y^m\) eventually. Therefore on the same actual integer monoid,
\[
 \boxed{\quad
 \sum_{\substack{n\le Y^m,\,(n,6)=1\\P^+(n)\le Y}}
                    w(n)n^{-1+d}
      = Z_\lambda\sum_{k=0}^{m}{T(Y)^k\over k!}+o(1).
 \quad} \tag{9}
\]
Here we multiplied the Poisson cumulative probability by \(Z^{\rm fac}_\lambda(Y,d)\sim Z_\lambda e^{T(Y)}\); \(T(Y)\) is uniformly bounded, and no convergence of it was required for (9). The probability calculation is an exact Euler-product law of actual integers with a prime-factor bound, not an independent sampling model for physical prime-history children. In particular it does not address the unrestricted physical sum at \(Y^m\) over primes exceeding \(Y\), nor give a nonzero \(\tau\).

## 6. Meaning for the critical boundary criterion

The fixed-temperature full compensated prime pressure of the lead's R62 criterion differs from the first sum in (1) by its actual beyond-\(R_Y\) part and the unperturbed harmonic tail. The latter tends to zero by the weighted reciprocal bounds. Thus any nonterminal pressure contribution not already represented by \(T(Y)\) must come from beyond \(\log R_Y=U+A\log H/d\) for every fixed \(A\); it is not due to a nearby false low-history cohort. Our estimates do not control that entire far tail without additional input such as the lead's fixed-temperature continuity proof. At no point do we interchange fixed \(\lambda\) and \(\lambda\to0\): typical small-temperature Mellin excess of R61 is a different effect.

Equations (1),(2),(8) give actual signed arithmetic comparisons precisely at the natural terminal-critical scale, and distinguish the linear one-large-terminal physical mass from the nonlinear unrestricted cofactor interaction. Neither R55/R60 typical covariance or Laplace information nor the elementary positivity in (8) forces a nonzero limit of \(T(Y)\) or \(V(Y)-V_*\). The missing independent positive supply at the true terminal boundary remains open.
