# Alternate-route check: true-prime positive supply of direct upper content, and its exponent cost

This is a limited actual arithmetic lower for the R02 positive envelope weight and a distinction from the R16 adjacent terminal-content threshold. It uses the supplied external Dirichlet GRH (only for prime AP lower bounds below the square-root modulus height), not a weighted twin-prime comparison. It concerns direct terminal factors of the true eligible neighbor of actual primes. The logarithmic lower required at a fixed positive beta remains missing.

## 1. Direct upper content on genuine ordinary primes

Use the actual signed descent D(p)=p−2e(p) for p>3, with e(p)=±1 according to p mod6, and its full upper-terminal envelope M(p). Fix any nonempty finite set U0 of r actual known upper twin primes, put P_0=\(\prod_{u\in U_0}u\), and for an integer m write C_+(m)=[m]_{U_0} for its full U0-supported part including all powers. The chosen upper palette is fixed, not moved with the dyad. All its primes are 1 mod6 and at least 7. Throughout L=log X.

For each fixed 0<theta<1/2 there is a genuine prime population, even in just the lower sign, satisfying
\[
 \boxed{\#\{X<p\le2X:\ p\ \mathrm{prime},\ p\equiv5\ (6),\ X^\theta\le C_+(D(p))\le c_0 X^\theta\}
                \asymp_{U_0,\theta} X^{1-\theta}L^{r-2}.}           \tag{1}
\]
Here c_0>1 can be any fixed sufficiently large constant depending only on one reserved prime of U0. We use external Dirichlet GRH for the lower. For the corresponding upper tail C_+≥X^theta the same order upper holds without GRH for every fixed 0<theta<1, and in both signs. In particular (1) is an actual positive prime-root content supply, not the R16 unweighted CRT count on arbitrary composite pairs.

For the lower choose distinct actual smooth products d in \([X^\theta,c_0 X^\theta]\), with all U0 exponents positive. There are \(\gg_{U_0,\theta}L^{r-1}\) such d: choose the exponents at r−1 primes in fixed small positive intervals of length \(\gg_\theta L\), with their total log product below theta L/2, then choose the reserved prime exponent to place d in a bounded-ratio interval. For r=1 use the empty tuple. Impose on the genuine p
\[
                    p\equiv 5\pmod6,\qquad p+2\equiv d\pmod{dP_0}.
\]
The latter class gives exactly the original exponents of every prime in U0, since the extra quotient is 1 modulo P_0. The class is reduced (p=−2 at all these large odd primes), and CRT fixes one reduced class modulo 6dP_0. The actual neighbor is D(p)=p+2 by the first condition. By the ordinary Dirichlet-GRH explicit formula in these moduli, uniformly over d in the interval and both endpoints of (X,2X], the prime count in this class is \((1+o(1)) X/(\varphi(6dP_0)L)\asymp_{U_0} X/(dL)\): the error O(sqrt X log^C X) is negligible for fixed theta<1/2. Exact terminal powers give disjoint populations for distinct d, yielding the lower in (1). One could let the theta range stay in a fixed compact subinterval of (0,1/2); no GRH statement at modulus comparable to X is used.

For the upper let d be the exact U0-part of D(p), and sum over smooth d≥X^theta. In each actual sign the p class modulo 6d is reduced. The smooth reciprocal tail bound
\[
       \sum_{d\ge T,\ d\in U_0^*}1/d\ll_{U_0}T^{-1}(1+\log T)^{r-1}
\]
follows by fixing all but one prime exponent in each bounded-width log interval. Use the ordinary prime AP upper (Brun–Titchmarsh) for d≤X^(1−epsilon) to bound its dyadic prime count by \(O_{\epsilon,U_0}(X/(dL))\), and sum the tail. For larger d≤3X the raw progression count is \(O(X/d+1)\); summing it costs \(O(X^\epsilon L^{r-1}+L^r)\), negligible against \(X^{1-\theta}L^{r-2}\) by taking fixed epsilon<1−theta. This proves the unconditional upper. Exact powers and actual sign are important for the disjoint lower; the upper does not assume the terminal set outside U0 is finite.

## 2. What that positive supply really gives for h_beta

The R02 pointwise tree bound gives \(0\le d(m):=\log(M(m)/m)\le C_*\log m\) for all units m, with an absolute C_*<0.276; the integer extension is by complete additivity of log M(m)/m. At every actual prime p, including terminals,
\[
        h_\beta(p)=(p/D(p))^\beta h_\beta(D(p)),\qquad h_\beta(d)=1\quad(d\in U_0^*).
\]
On the actual population (1) write D(p)=d a. Then a is an actual residual integer, not necessarily prime or rough at any new cutoff, with a~X^(1−theta). Thus
\[
                 h_\beta(p)\gg_{\beta,U_0} X^{-\beta C_*(1-\theta)},
\]
and the weighted prime lower on these actual rows is
\[
       \boxed{\sum_{\text{rows of (1)}}h_\beta(p)
              \gg_{\beta,U_0,\theta}X^{(1-\theta)(1-\beta C_*)}L^{r-2}.}       \tag{2}
\]
This is a fixed-beta elementary lower derived from real terminal content and GRH prime supply; no unknown neighbor primality has been assumed. However the exponent accounting is unfavorable. For 0<beta C_*<1, the exponent in (2) is smaller than the unconditioned crude exponent 1−beta C_* from all ordinary primes. The forcing of theta L units of direct zero defect has cost theta L units of prime-count exponent. When beta C_*≥1 even its improved crude weight is insufficient for any near-linear prime count. To get the X^(1−o(1)) lower that would contradict R03 under finite twins, theta would have to tend to zero if relying solely on these direct-content populations (the unconditional count upper already enforces that); then the guaranteed defect improvement proportion theta tends to zero. Alternatively a true new small-defect lower for the residual a could improve (2), but its prime factors and subsequent whole tree are exactly what this AP argument leaves unconditioned. This does not prove that all genuine primes with such content have the worst-case defect, only that forcing this content alone with the available crude residual bound fails to give the needed lower.

The cutoff theta<1/2 is a genuine relative AP accuracy boundary for this particular GRH proof. The elementary upper above remains valid beyond it. Neither the lower in (1) nor a moving-beta conclusion (obtained by making beta tend to zero) justifies the fixed positive beta desired in R02.

## 3. Exact direct-part mean and the distinction from Green terminal mass

There is an explicit way to compare the direct supported part with the full genealogy. For fixed U0 the vector \((v_q(D(p)))_{q\in U_0}\), under ordinary prime roots in a dyad and either fixed sign, converges to independent geometric-type variables with
\[
              \Pr(v_q=0)=1-1/(q-1),\qquad \Pr(v_q=k)=q^{-k}\ (k\ge1).
\]
Indeed for each fixed k≥1, v_q≥k is the actual reduced p progression modulo q^k with limiting probability 1/phi(q^k). Joint fixed-power conditions multiply by CRT, and differencing gives the stated exact probabilities. Fixed-modulus PNT suffices. The first moments are uniformly tight: BT for q^k≤sqrt X bounds the corresponding prime fractions by O_q(q^-k), and for larger q^k the raw progression bound, summed over all k with q^k≤3X, has total fraction O(L/sqrt X+L²/X). Truncating the convergent geometric tails therefore also gives the actual dyadic mean
\[
                 \mathbb E_{p\sim\nu_X}\log C_+(D(p))
                     \longrightarrow\sum_{q\in U_0}\frac{q\log q}{(q-1)^2}.       \tag{3}
\]
The same holds for a fixed finite set of all terminal endpoints in place of upper endpoints; sign and the fixed primes 2,3 are already handled. Weighting roots by log p rather than uniformly changes these bounded first moments by o(1) (or use the same AP estimates with partial summation). Thus the direct terminal content of the neighbor of ordinary prime roots has bounded *log* mean for any fixed finite palette. In contrast the complete actual terminal envelope log M(p) is at least log p, with all descendant leaf counts; the Green occupation and the old fixed-label amplification results refer to that complete tree, not to (3). Its large descendant mass cannot count as original terminal factors of D(p). Under finite terminals the full direct-part charge is exactly of the bounded-mean type (3).

Finally the R16 test on an **adjacent ordinary pair** is A(n)=C(n)C(n+2), with C now the actual entire terminal-supported part. If the pair is a true prime root p together with D(p), and p is nonterminal, then C(p)=1 and its actual adjacent content is at most D(p), hence has exponent at most 1 up to the bounded displacement. There is no possible fixed exponent surplus>1 on such prime-root rows at all. If p is terminal, both entries are genuine primes and it is already an actual twin. Thus even the positive content supply (1) is not a route to the R16 power surplus by simply switching from direct factors to a complete Green genealogy or by assuming a root is prime. A genuinely new supply of *two adjacent composite* terminal-rich integers, or the new prime itself, would be required. The above is a precise separation of the actual prime-root lower, direct content, and descendant occupation, not a claim that these exhaust all possible signed genealogy methods.
