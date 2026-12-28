# R50: actual removal of the below-radius tag comparison by a largest-prime decomposition

The R49 scale correction was necessary: the old logarithmically weighted tags \(q\le R=x^b\) can cost \(O(\mathcal S_x)\), not an arbitrarily small multiple of the prime atom merely by decreasing b. We do not try to improve that same weighted sum. Instead each composite row is assigned to its actual largest prime factor, just once. The rows whose largest prime is itself ≤R can be discarded with arbitrarily small prime-scale error by R48 simultaneous forced-hit moments.

## 1. Actual factorial bound with b explicit

Keep the original full #011 parity carrier \(a_x=A\Psi\), \(X_A=\sum a_x\), fixed class C modulo \(Q=6M\), \(L=\log x\), \(P=2u+1,N=P+2\), and
\[
 dT=a_x1_C1_{N\,\mathrm{prime}}1_{P^-(P)>w},\qquad
 dM=a_x1_C\frac{1_{P^-(N)>w}}{L V(w)}1_{P^-(P)>w},\qquad w=L^{A_w}.
\]
Put \(\mathcal S=X_A/(\varphi(Q)L^2)\), \(B_*=X_A S_Q K_Q(w)/(\varphi(Q)L)\), \(H'=S_QK_Q(w)\mathcal S/V(w)\asymp\mathcal S\). The actual model prime atom is \(\Pi_M=(1+o(1))H'\), independent of the subsequently chosen radius exponent b. Keep the same optimal Selberg square \(U_R=S_R^2\) (original coefficients \(\rho_e\), restricted to squarefree e with primes >w), on allowed primes outside Q, at radius \(R=x^b\). Thus \(g(p)=1/(p-2),h(p)=1/(p-3)\), and \(G(R)=\sum_{d\le R}h(d)\) is the full allowed squarefree harmonic sum before the low-prime condition.

Fix integer j≥2. There are constants \(b_0>0,C_j<\infty\), depending on the old geometry, j and fixed class/cutoffs, but **not** on \(0<b\le b_0\), such that with
\[
 Z_b(P)=\#\{q:w<q\le R,\ q\mid P,\ q\text{ prime}\}
\]
one has on both actual measures
\[
 \boxed{\limsup_{x\to\infty}\frac1{\mathcal S}\sum_u d i(u)\,U_R(P){Z_b(P)\choose j}
                      \le C_j/b,\qquad i=T,M.}                 \tag{1}
\]
Each b is fixed before x tends to infinity.

Here is the b-dependence in the R48 forced-pin proof, rather than extrapolating its notation \(O_{b,j}(\delta)\). For \(D=q_1\cdots q_j\) with distinct primes \(w<q_1<\cdots<q_j\le R\), choose \(jb_0<a_0\), the fixed positive old slot pin budget, with strict unused margin for the additional square radius \(2b_0\). In the full independent g model the exact conditional energy after all D primes are forced bad is (R48 selberg-small-tag-factorial-energy, eq. (1))
\[
 \frac1{G(R)^2}\sum_{\substack{r\le R\\(r,D)=1}}h(r)
                   \left|\sum_{\substack{f\mid D\\f\le R/r}}\mu(f)\right|^2
          \le C\,4^{j-1}\frac{1+\log q_1}{(\log R)^2}.           \tag{2}
\]
Indeed pair every f not containing q1 with fq1; the nonzero differences are supported on at most \(2^{j-1}\) harmonic intervals, each of logarithmic width at most \(\log q_1\). The bound \(G(v)=c_Q\log v+O_Q(1)\) is uniform in v≥1 and supplies the constant independent of b; \(G(R)\gg_Q\log R\) for each fixed b and large x.

The genuine positive conditional-slot upper of R48 (its §2) gives the pin factor \(B_*/D\), times (2) divided by the low-condition probability \(K_Q(w)\). Its constants may be fixed uniformly for \(0<b\le b_0\): choose the old prime-test block polynomials and their small fixed cutoffs once for the worst modulus exponent \((j+2)b_0\), reducing \(b_0\) if necessary. The proof conditions on each high bad pattern and bounds the old survival by a fixed multiple of its product; likelihood corrections at actual forced primes, omitted factors of the other slots, and the model g versus \(1/(p-1)\) laws are bounded independently of b. The old harmonic slot sums and class/cutoffs have not changed. Polynomial expansion rounding is power-small with the worst exponent bound; \(|\rho_e|\le1\) and \(|\ell_E|\le3^{\omega(E)}\) supply uniform coefficient estimates. Smaller fixed b only decreases this budget. Choose the strict total raw-modulus bound also to pay the count of all D≤\(R^j\) (decrease \(b_0\) once more); additive rounding is thus negligible in the sum over D. The main positive upper, up to the fixed local constant \(S_Q\), is
\[
 C_j\,\frac{B_*}{D K_Q(w)}\,\frac{1+\log q_1}{(\log R)^2}
    = C_j\,\frac{\mathcal S}{b^2 L}\,\frac{1+\log q_1}{D}.
\]
This is the explicit prime-scale conversion; \(B_*K_{\rm hi}\asymp\mathcal S/b\), not \(\mathcal S\) uniformly in b.

Summing over the real unordered j-subsets uses
\[
 \sum_{w<q_1<\cdots<q_j\le R}\frac{1+\log q_1}{q_1\cdots q_j}
                  \ll_j\log R=bL .
\]
Split \(\log q_1\) into successive dyadic-log intervals \((2^{-v-1}bL,2^{-v}bL]\), stopping at w. On each interval its log-weighted harmonic mass is \(O(2^{-v}bL)\); Mertens bounds the remaining j−1 prime reciprocal sum by \(O_j((1+v)^{j-1})\). The geometric series converges. This is exactly the R48 moment proof with the b factor retained, yielding (1).

## 2. Discard all R-smooth rows after a hard gate, not all low tag occurrences

Fix \(0<b\le\min(b_0,1/(4j))\), then \(0<\delta<b\) and write \(J=1_{P^-(P)>x^\delta}\). The actual R48 small-hit deletion gives
\[
 \sum d i\,U_R(1-J)\ll_b(\delta+o(1))\mathcal S .
\]
On J the repeated-prime rows have mass \(o_\delta(\mathcal S)\): there are \(O(x^{1-\delta}+\sqrt x)\) actual integers divisible by a square of a prime >\(x^\delta\), the original weights are pointwise fixed-log-power bounded, and \(U_R\le4^{2/\delta}\). Thus on the remaining squarefree rows, if \(P^+(P)\le R\), every prime is a distinct member of \(Z_b(P)\). Since \(P\asymp x\), necessarily \(Z_b(P)\ge1/(2b)\) eventually. Hence
\[
 {Z_b(P)\choose j}\ge \frac{(1/(4b))^j}{j!}.
\]
Combining with (1) gives the new actual smooth-row deletion
\[
 \boxed{\limsup_{x\to\infty}\frac1{\mathcal S}
       \sum_u d i(u)\,J\,U_R(P)1_{P^+(P)\le R}
        \ll_j b^{j-1},\qquad i=T,M.}                           \tag{3}
\]
No condition on the true unweighted smooth-neighbor mass is assumed. More generally if the total log mass of primes ≤R is at least \(\eta L\) on the squarefree hard-gated rows, then \(Z_b(P)\ge\eta/b\), giving \(O_j(b^{j-1}/\eta^j)\mathcal S\) for fixed \(\eta>0\), \(b\le\eta/(2j)\).

This is not a bound for the sum of **all occurrences** of the old low logarithmic tags. Such occurrences on rows also having a high prime may still cost prime-scale mass (the R49 correction). It is instead a bound on rows with no high prime available. Every other row can be assigned to its actual largest prime q>R.

## 3. Exact largest-prime residual on the original square

Let \(T_i=\sum d i\,U_R(P)\), \(\Pi_i=\sum_{P\,\mathrm{prime}}d i\). On the actual support \(U_R(P)=1\) for prime P; J passes it. For fixed \(\epsilon>0\) small after b, define the positive compact scalar
\[
 C_i^{\max}=\sum_u d i(u)J U_R(P)1_{R<P^+(P)\le x^{1-\epsilon}} .
\]
The tested rows are composite for large x. By R46 §3's actual near-size composite deletion (valid for fixed b and sufficiently small epsilon), (3) and the small-hit/repeat estimates,
\[
 \boxed{T_i=\Pi_i+C_i^{\max}+E_i,\quad
      0\le E_i\ll_j b^{j-1}\mathcal S+
                    O_b((\delta+\epsilon^2+o_{\delta}(1))\mathcal S).}         \tag{4}
\]
Every omission is a positive actual-row omission. For requested relative accuracy choose j fixed, then b sufficiently small for the uniform first constant, then delta and epsilon sufficiently small for the constants at this fixed b. This order incurs no false \(b\to0\) normalization. Repeated factors may alternatively be kept in the definition of \(C_i^{\max}\); they cost o on J.

On a surviving row q is its unique largest prime value; put \(a=P/q\). Since q>R, the unchanged square is exactly \(U_R(a)\), even if a contains q. Removing repeated primes costs o. The largest-prime condition is the genuine upper bound \(P^+(a)\le q\), and \(J(P)=J(a)\). Thus (4) sums individual actual q>R with coefficient **one**, not log q/L. The low q≤R residue of R49 is absent, while the original Selberg coefficients are unchanged. The factor \(\sum_{R<q\le x^{1-\epsilon}}1/q=O_b(1)\) is fixed, not zero.

Equation (4) also holds with any nonnegative bounded multiplier \(\Phi(\Omega(P))\) equal to one at a prime, using the same weighted omissions. No phase is needed for (4) as written.

## 4. Largest-prime model law below the half-height margin

The actual positive q envelope of routing R49 §5 applies to this thinner tag selection without further arithmetic (on J):
\[
  0\le C_{i,q}^{\max}\ll_{\delta,b,\epsilon}\mathcal S/q,\quad
 C_{i,q}^{\max}=\sum_{u:q\mid P,\ P^+(P)=q}d i\,J U_R(P).
\]
We evaluate the model on \(R<q\le x^{1/2-\kappa}\), for fixed \(\kappa>0\), extending the full companion proxy of routing R49 §7 by one true ordinary maximal-factor constraint.

For \(\tau>\delta\), let
\[
 f_{\delta,\tau}(t)=1_{\delta<t\le\tau}/t,\qquad
 D_{\delta,\tau,j}(v)=f_{\delta,\tau}^{*j}(v)/j! .
\]
These are ordinary prime-product exponent densities with all j factors at most \(x^\tau\). Put \(t_q=\log q/L,t_E=\log E/L\), and keep the original expansion \(U_R(a)=\sum_{E\mid a}\ell_E\), \(P^+(E)\le R,E\le R^2\). The model pin formula is
\[
 \boxed{\sum_{R<q\le x^{1/2-\kappa}}\left|C_{M,q}^{\max}-
 \frac{H'}{q-1}\sum_{\substack{E\le R^2\\P^-(E)>x^\delta}}
       \frac{\ell_E}{E}\sum_{j\ge1}D_{\delta,t_q,j}(1-t_q-t_E)
                      \right|=o_{\delta,b,\kappa}(\mathcal S).}                \tag{5}
\]
Empty E is included, excluded coefficients are zero, and the j range is finite. For a multiplier \(\Phi(\Omega(P))\in[0,1]\), insert \(\Phi(1+\omega(E)+j)\) in the inner sum. The density convention at a one-factor cutoff equality is immaterial to the summed L1 conclusion.

Proof of (5): use a fixed mesh of width h in the q exponent interval. On a given cell \(t_q\in[\tau,\tau+h]\), the exact indicator \(P^+(a)\le q\) is bounded below and above by two nonnegative ordinary multiplicative smooth cutoffs on a:
\[
 W^\pm(a)=\prod_{p^v\parallel a}r^\pm(\log p/L)^v .
\]
Here \(0\le r^-\le r^+\le1\); \(r^-=1\) below \(\tau-h\) and zero at and above \(\tau\), while \(r^+=1\) below \(\tau+h\) and zero above \(\tau+2h\). They are smooth monotone transition functions. They bound the indicator pointwise for all q in the cell. The other companion factors \(J(a)U_R(a)1_{\Omega(a)=k}\) are nonnegative, so the sandwich persists on the actual model. Use arbitrary bounded q tags as in routing §7, with q restricted to this cell, and split signed or complex test coefficients into nonnegative strata before making the inequalities.

For each fixed smooth cutoff the ordinary companion full-cell proxy is valid as in routing §7. In its signed E expansion insert the exact \(W^\pm(E)\) and in each j-fold complement factor integral replace the ordinary \(1_{\delta<t}/t\) by \(r^\pm(t)1_{\delta<t}/t\). This follows since W is completely multiplicative and \(\sum_{E:P^-(E)>x^\delta}|\ell_E|/E=O_{\delta,b}(1)\). Complement height stays a fixed distance above \(x^\delta\), since \(a\ge x^{1/2+\kappa+o(1)}\) and \(E\le x^{2b}\).

The nonprincipal ordinary discrepancy proof inserts the smooth log weight into the actual last-prime character/Mellin sum by partial summation (bounded variation). Fixing E and all the other j−1 prime factors B gives a bound \(O_h(\sqrt{Y/(EB)}L^C)\) by Dirichlet GRH. Since this last prime is ≥\(x^\delta\), the bound is \(O_h((Y/E)x^{-\delta/2}L^C/B)\); the harmonic B and E sums are bounded. Repeats are ordinary power-small errors on this fixed hard support. The principal proxy is defined by exact full cell counts divided by the ordinary W-macro-rough count, as in routing §7 (the macro rough threshold is distinct from the multiplier \(W^\pm\)); its asymptotic uses the corresponding smooth convolution density. At the relevant heights those densities are uniformly continuous (for j=1 the evaluation height is separated from delta and the upper cutoff is smooth). Consequently the complete companion with smooth cutoff admits the same arbitrary fixed-log Type II discrepancy bounds. Applying +1 Type II with q alone as tag, N only logrough via its positive polynomial sandwich, and the fixed unit congruence law gives the same summed L1 model evaluation as routing §7. No true N primality is imposed. The high modulus is q, not qE, so there is still no central BV gap.

We justify passage from the two smooth models to the sharp formula. With the signed E coefficients take absolute values just for this continuity error, using their bounded harmonic sum. An E-factor cutoff transition can occur only when a prime p|E has exponent within \(O(h)\) of \(t_q\). For each E its count is bounded by \(2b/\delta\), and the reciprocal q sum in each such exponent window is \(O_b(h)+o(1)\) by Mertens, uniformly in E. For a j≥2 complement transition choose one prime exponent in the band of width \(O(h)\) around \(t_q\); all other factors have bounded ordinary convolution densities (fixed delta and bounded counts), giving \(O_\delta(h)\) density discrepancy uniformly in height. For j=1, which really has a discontinuity at a sharp upper cutoff, keep E fixed: a discrepancy is possible only when
\[
       |\,1-t_E-2t_q\,|\ll h .
\]
The reciprocal q mass on this interval is \(O_b(h)+o(1)\). This pays the one-factor boundary without assuming uniform continuity of that sharp term. The same bounds compare the two smooth model formulas to the sharp formula (all E primes are ≤R<q, so its sharp E weight is one). Summed over q and E the total difference is \(O_{\delta,b,\kappa}(h)\mathcal S+o_h(\mathcal S)\). The fixed-cell L1 model input plus the actual nonnegative sandwich bounds the limsup of total absolute error in (5), divided by \(\mathcal S\), by \(O_{\delta,b,\kappa}(h)\). Let h decrease after x tends to infinity. This proves (5). No analogous actual upper/lower main for true N prime is shown.

## 5. Upper tag segment and remaining true comparison

For \(q>x^{1/2+\kappa}\) the largest-prime condition is automatic for sufficiently large x. The index can instead be the unique actual cofactor a of hard-supported squarefree P, with exponent in \([\epsilon,1/2-\kappa]\) up to O(1/L) endpoints. By R48 full-product pin law with j=1, reversed to P, the aggregate model largest-prime mass equals
\[
         H'\sum_{\substack{a\ {\rm hard\ squarefree}\\
                 \epsilon\le \log a/L\le1/2-\kappa}}
                  \frac{U_R(a)}{\varphi(a)(1-\log a/L)}
              +o_\delta(\mathcal S).                          \tag{6}
\]
In the old logarithmically weighted tag measure the prime-complement density \(1/(1-\log a/L)\) canceled against \(t_q\). **Here it must be retained.** If needed insert \(\Phi(1+\Omega(a))\) into (6). The actual model pin is conditioned on \(P/a\) prime within the same physical integer row. Boundary errors use the actual q envelope above, and the middle band \(|\log q/L-1/2|\le\kappa\) costs \(O_{\delta,b,\epsilon}(\kappa+o(1))\mathcal S\) in either population. Choose kappa after b,delta,epsilon. For fixed a the actual q-prime pin has \(O_{\delta,\epsilon}(\mathcal S/a)\) positive bound, using R49 supplement §4's positive assignment/cofactor progression. The square multiplier is deterministic in a. Thus (5),(6) specify the whole model compact statistic to arbitrarily small fixed relative accuracy with all actual tags q>R.

From (4), the signed combination is
\[
                (T_T-T_M)-(C_T^{\max}-C_M^{\max}).
\]
A sufficient positive route is to bound the full-square deficit and compact-largest-tag excess so that their sum, plus omission margins, is less than the genuine model prime atom. The actual harmonic envelope means a relative signed excess bound on surviving q-tags (or reversed cofactor tags) outside small harmonic exceptional sets suffices, but not an absolute fixed-q log contraction without the 1/q. One may also aim directly at the signed aggregate without individual precision. The new point is that the entire q≤R section of that residual has been removed by positive forced-hit moments, not by a new true arithmetic equality or by ignoring those tag contributions in the old normalization. The full-square true lower and high maximal-tag true signed comparison remain unproved. No twin infinitude or unconditional new prime-pair atom is concluded.
