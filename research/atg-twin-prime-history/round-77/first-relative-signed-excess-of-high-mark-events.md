# R77 lead: a smaller genuine signed excess in the common rare high-mark law

R76 establishes equality of the *leading relative* prime-parent and ordinary-cofactor exact high-mark laws. Equality at leading relative order does not mean that their signed difference is exactly zero. In the strict individual GRH margin one can resolve the much smaller first local discrepancy for an exact nonempty selection in one high ratio-two dyad, even on a genuinely power- or subpower-rare source. This is a true positive marked-event excess. Its scale, conditioning and the distinction from the unmarked full-history and adjacent-prime comparisons are essential.

Use the two actual normalized probability laws \(P_d,A_d\) of R76: \(p=da+2\sim X\) is a prime of sign 1 in the former; in the latter a is an ordinary integer from the same cofactor interval and same reduced class modulo six. Let \(v=\log X,H=\log v\), fix \(\theta+\kappa<1/2\), and suppose \(d\le X^\theta\) is six-unit. Set either \(Y=\exp(H^2)\) or \(Y=v^B\) with a fixed \(B>2\). Let \(J\) be any supplied set of actual primes \(Y<q\le2Y\), excluding primes dividing d; no Gaussian, equidistribution, or lower density for J is assumed.

Choose an integer \(m\ge1\), potentially growing with X, satisfying \(m=o(Y)\) and \((m+J_0+1)\log(2Y)\le\kappa v\), where \(J_0\) is an even truncation order of size \(H^2\) (a suitable fixed multiple suffices). Write \(M(a)=\{q\in J:q\mid a\}\). Let \(F(S)\ge0\) be any supplied weight of size at most \(X^{o(1)}\) supported on exact subsets with \(|S|=m\). Denote by
\[
      I=\mathbb E_{\mathsf A}F
\]
its expected mass in the independent reference with parameters \(p_q=1/q\). Assume \(I\ge X^{-c}\) for a fixed \(c<1/2-\theta-\kappa\). This includes all subpower rare exact marked-event masses and many power-rare ones. Then
\[
 \boxed{\quad
 \mathbb E_{P_d}F(M)-\mathbb E_{A_d}F(M)
      =(1+o(1))\,
          \mathbb E_{\mathsf A}
                        \left[F(S)\sum_{q\in S}\frac1q\right]
      \asymp \frac{m}{Y}I>0 .
 \quad}                                                       \tag{1}
\]
The estimate is uniform in d, J and F with the stated margins, and survives averaging over arbitrary positive d weights with their same normalized mixture. It also holds for the two actual laws separately conditioned on \(P^-(a)>Y_0=v^{B_0}\), with fixed \(B_0>0\) and \(Y_0<Y\), as in the R76 supplement. No conditioning on the opposite neighbor itself being prime is included.

### Proof

For each \(S\) the independent reference probability on the prime side has parameters \(1/(q-1)\), by the exact reduced AP pin formula (the d-primes have been removed from J). Denote it by \(\mathsf P\). The proof of R76 uses only positivity and two consecutive inclusion--exclusion truncations for the complement of S. Here their errors must be evaluated more carefully than \(o(I)\).

The harmonic intensity \(\Lambda=\sum_{q\in J}1/(q-1)\) is \(O(1/\log Y)\), by the ordinary prime harmonic upper on a ratio-two dyad. The expectation of the two-polynomial gap on either independent model, after weighting by F, is
\[
             \ll I\, e^{O(\Lambda)}
                      \frac{\Lambda^{J_0}}{J_0!}.
\]
The relation to I uses the exact pointwise model ratio in (4) of R76, bounded by \(1+O(m/Y)\) in the present range. With \(J_0\asymp H^2\) the gap is \(\exp(-c_1H^2\log H) I=o(I m/Y)\), in both choices of Y. The support of every monomial is \(\le X^\kappa\); the coefficient bound \(F_{\max}2^{m+J_0+1}=X^{o(1)}\) follows from the assumed product height reservation and \(\log Y\to\infty\). Summing normalized GRH errors on the actual prime population gives \(X^{-(1/2-\theta-\kappa)+o(1)}\), smaller than \(I m/Y\) by the strict exponent margin and \(Y=X^{o(1)}\). Ordinary lattice errors are smaller still. Thus both actual weighted expectations agree with their independent model masses up to \(o(I m/Y)\), not just \(o(I)\).

If the common fixed-log-power roughness condition is included, insert the separate positive small-prime Bonferroni bounds as in R76 §5. Their support is \(X^{o(1)}\) and their modeled relative error has order \(\exp(-c_2H^2\log H)\) if the truncation degree is a suitable multiple of \(H^2\). After the normalized low-product factor and the high-mark absolute Euler coefficient cost these errors remain \(o(I m/Y)\). The strict GRH margin is unchanged. On the prime and ordinary sides the small-prime modeled population factors differ, but dividing by the corresponding actual population counts removes them. The high parameters are unchanged, since the new low pins have disjoint support from J.

It remains to subtract the two modeled masses exactly. For every S in the stipulated support, the exact modeled likelihood ratio is
\[
 \frac{\Pr_{\mathsf P}(M=S)}{\Pr_{\mathsf A}(M=S)}
     =\prod_{q\in S}\left(1+\frac1{q-1}\right)
        \prod_{q\in J\setminus S}\left(1-\frac1{(q-1)^2}\right).
\]
Its logarithm equals
\[
       \sum_{q\in S}1/q
                   +O\left(\frac{m}{Y^2}
                                   +\frac{\Lambda}{Y}\right).
\]
Indeed the nonselected product contributes \(O(\sum_{q\in J}q^{-2})=O(\Lambda/Y)\), the correction of the selected logarithms is \(O(m/Y^2)\), and \(\sum_{q\in S}1/q\ge m/(2Y)\). Since \(\Lambda=o(1)\) and \(m\ge1\), the error is uniformly \(o(\sum_{q\in S}1/q)\). Since \(m/Y=o(1)\), exponentiation gives the same leading first-order difference from one. Multiply by the positive F weight and sum, and then use the stronger actual-to-model errors proved above. This proves (1). No assumption about the actual density of J was used beyond the lower on I and the universal dyad harmonic upper.

### Interpretation and limitations

The lower on I is compatible with the actual deep fixed-stage R67/R76 tag families in a ratio-two band of log-height \(H^2+O(1)\), with a smaller fixed height allocation so that the complement truncation fits the product budget. For the all-selected negative actual labels in that construction the present excess is positive at the additional relative scale \(m e^{-H^2}\) (up to bounded factors), even though both marked populations have the same leading relative deep rare mass. This is the genuine prime-conditional divisibility bias at the specified high prime labels, not a new unknown twin atom.

For the complete additive history, the residual charge cutoff in R76 is paid with fixed conditional moments only to relative \(o(1)\), and that error need not be \(o(m/Y)\), especially for \(Y=\exp(H^2)\). It handles the common leading charge bracket but does **not** transfer the small signed excess (1) to the unconditioned full history. When \(Y=v^B\) the marked excess is only inverse-logarithmic relative and fixed moments with a sufficiently wider residual cutoff can in principle preserve it; a fixed-linear rare mark event in this height regime can nevertheless be power-sparse (and has to meet the above strict margin). The resulting conditional selected-event bias is not an adjacent true-prime correlation or an independent new terminal supply. No conclusion about the sign of the missing actual full history/neighbor comparison or about twin-prime infinitude is drawn.


## 5. Preserving the signed excess through a wide genuine residual cutoff at a fixed-linear rare scale

There is one regime where the residual deletion error can be made smaller than the signed difference (1), rather than only smaller than the leading rare mass. Take \(Y=v^B\) with fixed \(B>2\), and use the unconditioned actual cofactor laws of the theorem. Assume the fixed absolute residual moments of R74 and their ordinary counterpart, and \(d/\varphi(d)\) bounded. Restrict an exact marked family further to the actual event
\[
                  A(a/h_S)\le v^{3/4},
       \qquad h_S=\prod_{q\in S}q,
       \qquad A(n)=\sum_{q}v_q(n)|G(q)|.
\]
The prime and ordinary residual moment calculation of R76 §4 can now pay the much smaller marked excess. Indeed \(dh_S\) lies inside the fixed half-power margin and its totient ratio remains bounded since \(m/Y=o(1)\). For any sufficiently large fixed even \(k_0\), the raw moment on each pin gives exceptional mass, after multiplying by the positive \(F(S)\) and summing, at most
\[
                  O(v^{-k_0/4})e^{O(\Lambda)} I
                      =o(I\,m/Y)
\]
by choosing \(k_0>4B\). This uses no independence of the remainder and the chosen labels: one drops only the other-marks avoidance when estimating the positive exceptional term, and compares \(\sum_S F(S)\Pr(S\subset M)\) to the exact rare model mass via the same Euler bound. Thus (1) remains valid with this actual residual cutoff imposed on **both** populations. The analogous statement on fixed-log-rough populations has only the extra \(O(H)\) normalization cost in this upper; increase the fixed moment to absorb it.

For a concrete fixed-linear charge bracket, suppose a supplied actual label family in this single dyad has
\[
   -C_1\log q\le G(q)\le-c_1\log q,\qquad
                      M_T=\sum_{q\in T}1/q\ge Y^{-I_0+o(1)}
\]
with fixed \(I_0<1\), \(c_1>0\), and the labels avoid d. Such a power-rare actual type, for sufficiently small fixed fractional deficits, is among the previous fixed-palette-pin source results (or one may take it as an explicit input). This is **not** inverse-log density at the q-height. Choose \(\beta>0\) sufficiently small, \(m=\lfloor\beta v/(B H)\rfloor\), and \(B\) sufficiently large that \(B(1-I_0)>2\). Take \(F=1\) on exact size-m sets consisting entirely of labels in T and with no other labels in the chosen dyad J. The independent ordinary exact-event probability obeys
\[
             I\ge e^{-O(\Lambda)}\frac{M_T^m}{m!}(1-o(1))
                  \ge X^{-\beta(I_0+1/B)+o(1)} .
\]
Here the ordered-draw collision loss tends to zero because \(m^2/(Y M_T)=o(1)\). Choose \(\beta<\kappa\) sufficiently small that \(\beta(I_0+1/B)<1/2-\theta-\kappa\); the strict product and rare-mass margins therefore hold. The exact chosen label charge is a fixed-linear negative bracket on scale v. The simultaneous residual cutoff \(v^{3/4}\) retains it for the full cofactor \(G(a)\) and, on the true nonterminal prime rows, for \(G(p)-G(d)\) after the bounded shift.

In particular even **after** this genuine fixed-linear negative-charge residual control the prime-conditional count of the specified marked event has a positive relative excess \(\asymp m/Y\) times its ordinary count fraction. This uses a power-sparse fixed-fraction type already supplied by the previous theory; it neither improves that type's leading density exponent nor supplies a fixed-linear event of inverse-log or subpower rarity. The excess is on a precisely marked conditional bracket, not the unconditioned level event \(G\le-\delta v\), so other patterns can contribute an opposite signed difference. It also does not give a relative equality or sign for the full exponential pressure, where the residual exponential factor must be retained rather than bounded by a wide cutoff. These are exactly the respects in which the present genuine local sign is weaker than the unresolved true global two-prime comparison.

