# R65: actual prime-only rare-label correction and middle-band localization on the true shifted-prime carrier

Use the full original #011 carrier, in the +3 adaptation of R44--48. Write \(P=2u+1,\ Q=2u+3\); the tested true prime is \(Q\). Put \(L=\log x,\ H=\log L,\ w=L^{a_w}\) with the fixed large log-rough exponent from those notes. The fixed admissible class modulus is denoted \(\mathfrak Q\) (to distinguish it from the prime \(Q\)). Let \(a_x(u)=A(u)\Psi(u/x)\), \(X_A=\sum a_x(u)\), and retain the actual measure
\[
 dT(u)=a_x(u)\mathbf1_{\rm fixed\ class}\mathbf1_{Q\ {\rm prime}}
                                  \mathbf1_{P^-(P)>w}.
\]
Retain also the ordinary comparison measure \(dM\) of R48/R52 when specified. Its \(Q\)-prime indicator is replaced by \(Q\)'s \(w\)-rough indicator divided by \(L V(w)\). We use the already proved input \(B=\sum dT\asymp X_A/(\varphi(\mathfrak Q)L\log w)\), the natural scale \(\mathcal S=X_A/(\varphi(\mathfrak Q)L^2)\), and R45/R48's actual pin and square upper bounds. These contain their previously stated external inputs; none of them is a two-prime main. All the new estimates below retain the true \(Q\)-prime restriction. The aim is to remove a specific remaining rare-label part of the real positive decomposition, not to suppose the full exact-low/prime comparison has been solved.

Write \(F=F_{23}\), \(N\) for literal leaf count if needed, and \(w_\lambda=e^{-\lambda F}\) on units of six for a fixed \(\lambda>0\). Its positive harmonic prime sum and loglog-moment of the unit monoid are finite by R59 and the elementary weighted reciprocal tail, also used in R62. R58 gives the true moving low-label bound for \(K=L/H^A\) (fixed sufficiently large \(A\)); the set \(Z_K=\{q>3\ {\rm prime}:F(q)\le K\}\) has harmonic monoid sum \(O(K+1)\). We may take smaller \(K\) as well. All small power exponents used below are fixed before \(x\) grows.

## 1. A genuine four-form prime-only complement upper

The original carrier admits the positive slot-deletion upper already used in R45 (its source is #011 §06, cg:prime-convolution): retain all remaining actual ordinary/group factors in \(V\), leave the designated ordinary **true prime** \(r\) from the top band free, and write \(u=V r\). Its nonempty interval has size comparable to \(Y_0=x/V\ge x^{\tau_0}\) for some fixed \(\tau_0>0\), and the sum of nonnegative residual harmonic coefficients \(b_0(V)/V\) is \(O(H_Q H_P)\), while \(X_A\asymp xH_Q H_P/L\). The upper may drop the parity projection and retain a bounded smoothing majorant; it is still an upper for the original weight, with all its remaining slots genuine. No distribution of two prime affine values is assumed.

Let \(t\ge5\), \(t\le x^\epsilon\), be a fixed actual cofactor coprime to \(\mathfrak Q\), with \(P^-(t)>w\), and impose \(t\mid P\). Necessarily \((t,V)=1\). Together with the fixed external class this imposes one reduced progression on \(r\) (or gives the empty constraint); its free length is \(\asymp Y_0/(\mathfrak Q_{\rm odd}t)\) up to fixed containing intervals, with a fixed positive power margin for sufficiently small \(\epsilon\). Here \(\varphi(\mathfrak Q_{\rm odd})=\varphi(\mathfrak Q)\) in the usual even-class convention, and changing fixed constants has no effect. Define
\[
 m=P/t=(2Vr+1)/t.
\]
If \(m\) is a true prime, test the true \(r,Q,m\) and separately use the actual neighbor \(D(m)=m-2e(m)\), fixing its sign in turn for the upper. In the free progression the four rational zero roots in the \(r\)-coordinate, before the affine progression change, are proportional to
\[
 0,\quad -3,\quad -1,\quad -(1-2et)
\]
with common denominator \(2V\). They are distinct because \(t\ge5\). This is the exact affine reason that the fourth root is available on a nontrivial cofactor. For \(t=1\) in the genuine twin orientation \(D(m)=Q\), and it would be wrong to use a fourth distinct root.

For a mask \(0\le v(\ell)\le1\) on the primes, impose the fourth test by independently selecting its bad residue at each sieve prime with probability \(1-v(\ell)\). The other three roots are always forbidden. At primes not dividing the slopes, pin moduli or determinants, and outside a fixed finite set, the averaged local factor is \(1-(4-v(\ell))/\ell\). Its ratio to \((1-1/\ell)^4\) is \(\exp(v(\ell)/\ell+O(\ell^{-2}))\); the coefficient 1 in this exponent is important. The exceptional factor is
\[
 S(t)\ll(1+\log\log(3t))^C.
\]
Indeed, apart from \(2,3,\mathfrak Q,V\), the exceptional primes divide the explicit product of \(t,1-2et,1+et\); all these nonzero integers have size \(O(t)\). At primes dividing \(V\) omit the unnecessary tests and pay the product \(\prod_{\ell\mid V}(1+C/\ell)=1+o(1)\) by the original palette lower bound \(L^{20}\) and polynomial height of \(V\). At fixed class primes pay a fixed constant; at the primes of \(t\) the omitted tests are covered by \(S(t)\). These are actual polynomial-height integers, not ideal independent prime labels.

Apply the ordinary dimension-at-most-four Selberg upper uniformly for every mask realization on the actual free integer progression. One can use a small fixed power of its length for the sieve cutoff, well below the true \(r,Q,m\) sizes. The three true-prime tests therefore pass on each counted row. The elementary square-weight remainder of size \(O(N_{\rm free}^{3/5})\) is uniform, absorbed by the upper \(N_{\rm free}/L^4\) due to its fixed power height. Averaging the masks now gives the upper with the extra factor \(\exp(\sum_{\ell\le z}v(\ell)/\ell)\). There are only two possible signs \(e\); for an upper in each sign one may enlarge the free progression after choosing its corresponding actual affine neighbor form.

Three actual fourth-root weights may be used:
* \(w_\lambda(m)\) for fixed positive temperature, because \(w_\lambda(m)=w_\lambda(D(m))\) off the terminal when \(m\) is large, and dropping prime factors only increases the weight. At a terminal \(D(m)\) is a true prime above the cutoff, so the tested product is empty. Take \(v(\ell)=w_\lambda(\ell)\); its prime harmonic sum is finite.
* \(c^{N(m)}\) for any fixed \(0<c<1\), by the same exact recursion and terminal empty-product upper. Here \(v(\ell)=c^{N(\ell)}\).
* The actual flag \(\mathbf1_{F(m)\le K}\), where \(K=L/H^A\) or a smaller positive threshold. On a nonterminal all prime factors of \(D(m)\) are in \(Z_K\), and on a terminal the test is again empty. Take \(v(\ell)=\mathbf1_{\ell\in Z_K}\). By R58's uniform prime harmonic estimate \(\sum_{\ell\in Z_K}1/\ell\le\log(K+1)+O(1)\); the factor lost on the fourth root is therefore \(O(K+1)\), not an unspecified power of \(K\).

In each case \(m\sim x/t\) is of fixed positive-power height. Sum the actual residual \(b_0(V)/V\) and use the normalization of \(X_A\). Dropping \(P\)'s low rough test only enlarges the upper and loses no claimed factor of \(L\). This proves
\[
 \boxed{\quad
 \sum_{\substack{u:\ Q\ {\rm prime},\,{\rm class}\\
                  t\mid P,\ m=P/t\ {\rm prime}}}
 a_x(u)\,J(m)
 \ll \mathcal S\,{S(t)\over t L}\,\mathfrak M(J),\quad} \tag{1}
\]
where \(\mathfrak M=O_\lambda(1)\) or \(O_c(1)\) for the fixed soft weights and \(\mathfrak M=O(K+1)\) for the low-history flag. The constants have the fixed geometry and the strict pin margin understood. All labels are actual; there is no Type-II extrapolation for a power-size second prime mask.

## 2. Exact-low prime-only correction, and near-size localization

Retain the physical Selberg square \(U_R(P)\) and hard gate \(J_\delta=1_{P^-(P)>x^\delta}\) of R48/R52, with \(R=x^b\). On retained rows let \(d(P)\) be the exact squarefree product of all prime factors \(\le R\); repeated-factor rows were paid as in R52. The exact-low model uses \(d\le x^\theta\) and the true count of the higher complement. Choose these fixed radii with \(\theta<\epsilon\) as above. In the case \(k=1\) the complement \(m=P/d\) is a true prime, and \(U_R(P)=U_R(d)\), exactly. On the hard gate \(U_R(d)\le4^{\omega(d)}\le4^{\theta/\delta}\). The harmonic sum of allowed \(d\)'s is bounded by an absolute-in-\(x\) constant depending on the fixed power intervals. Summing (1) and using \(S(d)\ll H^C\) thus gives
\[
 \boxed{\quad
 \sum_{\substack{\text{true }Q\text{-prime rows},\ {\rm exact\ low}\ d>1\\
                d\le x^\theta,\ P/d\ {\rm prime}}}
 dT\, U_R(P)\,J_\delta(P)\,J(P/d)
       \ll \mathcal S\,{H^C\over L}\mathfrak M(J).
 \quad} \tag{2}
\]
Consequently this entire **prime-only high complement sector with a nontrivial exact low product** is negligible at the natural square scale when weighted by a fixed soft low-history weight, or when the complement satisfies \(F\le L/H^A\) with \(A>C+1\). The true prime \(P\) row \(d=1,k=1\), i.e. the genuine twin atom on this true shifted-prime cohort, is explicitly exempt. This is a rare-label deletion on the positive R52 exact-low decomposition at its true physical scale. It is not an estimate of the whole unweighted \(k=1\) sector or a signed equality of its means.

The same (1) gives a near-size composite deletion. If actual \(P\) is composite with a prime \(m>x^{1-\epsilon'}\) dividing it for sufficiently small fixed \(\epsilon'>0\), then \(5\le t=P/m\ll x^{\epsilon'}\) and \(P^-(t)>w\). For the full soft weight on \(P\), \(w_\lambda(P)=w_\lambda(t)w_\lambda(m)\), sum (1) using \(\sum_t w_\lambda(t)S(t)/t<\infty\). Thus all these near-size composite labels have weighted total \(O_\lambda(\mathcal S/L)\) (also after a hard-gate square of bounded size). If instead \(F(P)\le K\), then \(t\) belongs to the actual monoid \(S_K\), and \(F(m)\le K\). R58 gives \(\sum_{t\in S_K}1/t\ll K+1\); on \(t\le x^{\epsilon'}\) the pointwise singular bound \(S(t)\ll H^C\) suffices. The same sum of (1) yields
\[
 \sum_{\substack{\rm true\ cohort,\ P\ composite,\ F(P)\le K\\
                  \exists\, m\mid P\ {\rm prime},\,m>x^{1-\epsilon'}}}
        dT
       \ll \mathcal S\,{H^C\over L}(K+1)^2 . \tag{3}
\]
This is \(o(\mathcal S)\) for \(K=L^\vartheta,\ 0<\vartheta<1/2\). For the longer R58 window \(K=L/H^A\), only the fixed exact-low sum (2) avoids this second cofactor cost; we do not claim (3) is small there.

## 3. Removing the small-product/low-middle parts of an actual low-history cohort

The actual (unweighted) high-pin upper R45 gives, for all squarefree \(D\le x^{\delta_0}\) supported above \(w\) and coprime to the fixed class,
\[
 \sum dT\,\mathbf1_{D\mid P}\ll B/D.
 \tag{4}
\]
Its prime-power variant for \(q^j\le x^{\delta_0}\) is R45's compact-neighbor-label calculation. Here \(\delta_0>0\) can be reduced to a small fixed number as needed. Let \(K=L/H^A\) or smaller (take fixed \(A>4\)). We give two further deletions for actual \(F(P)\le K\).

First remove repeated prime factors on the log-rough cohort. For \(q>w,\ q^2\le x^{\delta_0}\), the prime-power version of (4) bounds their total by \(O(B/w)=o(\mathcal S)\) for the fixed large \(a_w>1\). For \(q^2>x^{\delta_0}\), counting actual multiples of \(q^2\) gives \(O(x^{1-\delta_0/2+o(1)})\) after the candidate pointwise bound \(A\le L^{C_0}\), negligible at \(\mathcal S\). Henceforth for this upper we may restrict to squarefree \(P\).

Choose a fixed \(0<\gamma<\min(\delta_0/2,\epsilon'/2)\), then a sufficiently large fixed \(M_0\), and finally \(0<\beta<\gamma\) very small, with \(\gamma+\beta<\delta_0\), \(M_0\beta<1/2\) and \(M_0\gamma>6\). If the actual product of the prime factors of \(P\) that are \(\le x^\beta\) is at least \(x^\gamma\), it has a squarefree subproduct \(D\mid P\) in \([x^\gamma,x^{\gamma+\beta}]\), by greedy accumulation. Since \(F(P)\le K\), every factor of \(D\) belongs to \(Z_K\). The reciprocal harmonic mass of these subproducts is small. With \(t_0=M_0 H/L\), the R58 moving monoid argument gives
\[
 \prod_{\substack{q\in Z_K\\q\le x^\beta}}
       (1-q^{-1+t_0})^{-1}\ll K+1 .
\]
For clarity, \(t_0K=o(1)\) controls the extra tilted low-prime harmonic sum up to \(\exp(CK)\); above it the true reciprocal tail
\(\sum_{q\in Z_K,\log q>v}1/q\ll(1+\log v)/v\) from R58 controls the remaining extra sum by \(O(t_0e^{M_0\beta H}(1+H^2))=o(1)\). Higher powers converge uniformly. Rankin therefore bounds the relevant reciprocal subproduct tail by
\[
 \sum_{\substack{D\ge x^\gamma,\ P^+(D)\le x^\beta\\D\in S_K}}
                         1/D
       \ll (K+1)L^{-M_0\gamma}.
\]
Multiplying by the actual pin upper (4) proves the deletion
\[
 \sum_{\substack{\rm true\ cohort,\ F(P)\le K\\
               \prod_{q\le x^\beta,\ q\mid P}q\ \ge x^\gamma}}dT
                    =o(\mathcal S). \tag{5}
\]
This is stronger than ruling out the all-small-largest-factor sector alone.

Second, any factor \(q\in[x^\beta,x^{\delta_0}]\) of such a row belongs to \(Z_K\). Apply the R58 true low-history prime bound at each dyad of \(q\), with parameter \(A-1\), since \(\log q\asymp_\beta L\) and \(K\le \log q/(\log\log q)^{A-1}\) uniformly there for large \(x\). The terminal part has its ordinary Brun upper and the nonterminal part is still smaller. Thus
\[
 \sum_{\substack{x^\beta\le q\le x^{\delta_0}\\q\in Z_K}}1/q
                          \ll_\beta 1/L.
\]
The actual (4) at these primes yields \(O(B/L)=o(\mathcal S)\), since \(B/\mathcal S\asymp L/\log w\) and \(\log w\to\infty\). This deletes every low-history actual row with any factor in that intermediate pin range, not only the least factor.

In particular combining (3),(5) and this last deletion when \(K=L^\vartheta\), \(0<\vartheta<1/2\), yields a precise remaining positive-cohort geometry at the desired error scale:
\[
 \begin{gathered}
 \text{apart from }o(\mathcal S)\text{ mass, a composite }P
     \text{ with }F(P)\le K\text{ has }\\
 P=d_{\rm sm}\,q_1\cdots q_k,\qquad d_{\rm sm}<x^\gamma,\quad
 P^+(d_{\rm sm})\le x^\beta,\quad
 x^{\delta_0}<q_i\le x^{1-\epsilon'},\quad k\ge2,\quad q_i\in Z_K .
 \tag{6}
 \end{gathered}
\]
The primes are distinct on the retained rows. At least one such prime is needed by \(P\asymp x\); if exactly one occurred, the remaining cofactor would be \(<x^\gamma\), contradicting the excluded near-size sector. All three deletions are genuine upper bounds with the **same true \(Q\)-prime condition**, using only the previous positive progression upper and the new four-root estimate. The same statements hold at the square energy scale when restricting to the hard \(P\)-rough rows (the hard gate bounds \(\Omega(P)\), so a bounded \(U_R(P)\) multiplier preserves all \(o(\mathcal S)\) removals). This deliberately leaves the high-middle multiple-label sector (6). We have not asserted a lower on it or on its complement's prime atom, or a power-pin asymptotic beyond (4).

## 4. A controlled signed replacement of the actual high complement charge

There is a different deterministic exceptional-set transfer that applies to **all polynomial-height factor labels**, including the high-middle range, without asking for relative individual high-tag asymptotics. Fix a sufficiently large fixed terminal cutoff \(Y_1\) and use the R56 compensated slope-zero scalar
\[
 G_{Y_1}(q)=F(q)-a_{Y_1} C_{Y_1}(q),\qquad
 a_{Y_1}=c_F/(1-b_{Y_1}).
\]
R55's fixed all-moment estimates apply to it unconditionally in the size of \(E\). Fix \(\delta>0\) and \(\eta>0\). For any prescribed \(D>0\), an arbitrary sufficiently high fixed moment gives
\[
 \sum_{\substack{x^\delta\le q\le C_1 x\\q\ {\rm prime}\\
            |G_{Y_1}(q)|>L^{1/2+\eta}}}{1\over q}
             \ll_{\delta,Y_1,\eta,D} L^{-D} . \tag{7}
\]
Indeed in every ordinary dyad of this polynomial range the exceptional prime proportion costs any prescribed log power; dyadic summation of its reciprocal mass (with log heights comparable to \(L\)) gives the displayed bound. This uses only the **actual** sparse prime exceptional set, not a distribution of macro labels on the shifted-prime sample.

A fixed \(q\le C_1 x\) divides the actual \(P=2u+1\) on at most \(O(x/q+1)=O(x/q)\) integers in the containing interval. The full weight is bounded by \(L^{C_0}\). Consequently (7) costs \(O(x L^{C_0-D})=o(\mathcal S)\) on the entire candidate even before retaining true \(Q\) prime; the same is true on \(dT,dM\) since the latter's extra normalizer is \(\ll\log w/L\). On the hard-\(\delta\) gate \(U_R(P)\) is bounded by a fixed constant, so the error remains below every prescribed inverse log power of the natural scale by choosing \(D\) first. No high-prime pin asymptotic is used in this deletion.

On every remaining hard-rough row, in any actual factorization \(P=d m\), both \(d\) and \(m\) have at most \(O_\delta(1)\) prime occurrences, all of polynomial height. By exact additivity
\[
 |F(m)-a_{Y_1}C_{Y_1}(m)|\ll_\delta L^{1/2+\eta}.
\]
We may therefore replace, for example, the normalized moving phases on the high complement of R52 by
\[
 e^{itF(m)/L}\quad\leadsto\quad e^{it a_{Y_1} C_{Y_1}(m)/L},
                  \qquad |t|\le L^\kappa,\quad\kappa+\eta<1/2 .
\]
The pointwise difference is \(O(L^{-1/2+\eta+\kappa})=o(1)\). The actual full-square upper \(O_b(\mathcal S)\) from R45/48 then gives \(o(\mathcal S)\) signed error on each actual cohort, with either fixed bounded weights of the other labels or the exact-low/count strata of R52 (which partition the same rows). The same reasoning with the nonnegative capped weight permits
\[
 e^{-\lambda F(m)}
      \quad\leadsto\quad e^{-\lambda\max(a_{Y_1} C_{Y_1}(m),0)},
 \qquad \lambda\le L^{-1/2-\xi},\ \eta<\xi
\]
at \(o(\mathcal S)\) for the square-weighted pairings, by the elementary relative estimate on good rows and the bounded bad-event loss. The old square small-hit omission gives \(O_b(\delta)\mathcal S\) for removing the hard gate, if required; choose \(\delta\) fixed and small after the square radius. This is a genuine elimination of the ordinary-history part of these conditional phase/soft means on the same true \(Q\) prime sample, not just on the model. It needs neither raw-tag reconstruction nor a conditional GRH at each large label.

The true high-terminal component \(C_{Y_1}=\log-B_{Y_1}\) still appears in this replacement. A fixed finite phase \(e^{2\pi i\Omega(m)/\ell}\), or a phase at frequency proportional to \(L\) in \(F\), is not covered by the low-frequency assertion; replacing it would improperly multiply the error by that frequency. Also when \(Y_1\) exceeds a hypothetical finite terminal palette the remaining soft phase is approximately the usual deterministic log phase on **both** tested populations. That fact does not yield a signed true-vs-model lower at the prime atom.

## 5. Closing the rare-composite part of the retained exact-low square by the existing high-tag envelope

One can complete this particular rare-history deletion on **all retained R52 exact-low rows** by using the earlier R49 actual compact prime-tag envelope, rather than attempting new individual-tag signed comparisons. The R49 compact-prime-tag-model-and-harmonic-envelope manuscript, §5 (6), gives on the original hard-gated square the positive actual bound \(\ll_{\delta,b,\epsilon'}\mathcal S/q\) per true compact high label \(q\in(R,x^{1-\epsilon'}]\), with a log-tag multiplicity \(v_q(P)(\log q/L)\). This envelope applies even above the half-height boundary, by its actual complementary-variable micro-assignment sieve; division by \(\log q/L\ge b\) makes it an upper \(\ll\mathcal S/q\) with the hit indicator alone. It does not assert a true pin main.

Indeed, on an R52 retained exact-low row with \(k=\Omega(P/d)\ge2\), every complement factor is \(>R=x^b\), so its actual largest prime \(q\) satisfies \(x^b<q\ll x^{1-b}\). Choose \(\epsilon'<b\). If \(F(P)\le K=L/H^A\), then \(F(q)\le K\) by nonnegativity; by the same R58 actual terminal and nonterminal reciprocal tail estimates used in §3,
\(\sum_{x^b<q\le x^{1-\epsilon'},q\in Z_K}q^{-1}\ll_b1/L\).
The hard-square envelope just quoted therefore bounds all these true \(k\ge2\) low-history rows by \(O(\mathcal S/L)\). With \(k=1,d>1\) they were already deleted at \(o(\mathcal S)\) in (2) (use \(F(P/d)\le K\)). The sole remaining \(d=1,k=1\) rows are actual prime \(P\) simultaneously with true prime \(Q\). Thus on the retained exact-low physical square we have
\[
 \sum_{\text{retained exact-low}}dT\,J_\delta U_R(P)\,
       \mathbf1_{F(P)\le L/H^A}
     =\sum_{\substack{\text{true cohort}\\P\ {\rm prime}}}a_x(u)+o(\mathcal S)
\]
for sufficiently large fixed \(A\). The true prime-pair rows pass all the hard and exact-low restrictions and have square value 1 and \(F(P)=0\). The omitted-row errors for returning to the original log-conditioned square are exactly the previously charged R48/R52 errors, not a new assertion of \(o(\mathcal S)\) for all such omissions at fixed cutoff parameters. This supplement closes the retained rare-composite sector without requiring a contrary true pin lower. It does **not** identify the model selector mass with the model prime atom (the latter may have nonterminal prime \(P\)), nor the whole unweighted \(k\)-distribution. A bounded-precision true factor-phase comparison is still missing.

## 6. Scope

These are positive upper deletions and signed replacement estimates on the actual full carrier, not the false assumption that the actual \(Q\)-prime cohort has the model high-factor distribution. They remove the rare prime-only complements with nontrivial exact low product and several concrete low-history parts of the full true cohort. Before hard/exact-low restriction the residual (6) contains multiple real high-middle labels, precisely where the fixed-level progression estimate and the free-slot fourth form no longer suffice; the existing R49 hard-square envelope closes that rare part on the retained exact-low statistic as shown above. They do not remove the entire unweighted prime-only \(k=1\) term of R52, nor the unweighted high mixed comparison. Inserting \(f_c(P)\) or \(w_\lambda(P)\) into the comparison as a whole would also change its model prime atom: a model row with \(P\) genuinely prime need not have \(Q\) prime and so need not be a terminal for the stopped gap-two history. It is not legitimate to assert that this model atom retains weight one (or the terminal fugacity \(c\)). Thus no positive prime-pair lower follows just by the new rare-sector smallness. The external inputs are those already stated in R45/R48/R52 for the carrier/normalization and positive true-prime upper, and R55/R56/R58--59 when their moment or harmonic estimates are used. All four-root/progression and sparse-exception transfer arguments are paper calculations.
