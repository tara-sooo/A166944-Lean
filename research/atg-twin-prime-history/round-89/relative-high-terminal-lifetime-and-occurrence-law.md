# R89: relative joint lifetime law on genuine high terminal endpoint cohorts

This strengthens the R88 ordinary-source lifetime CLT in a genuinely rare moving terminal window, using the R62--63 relative single-tag and true near-collar comparisons instead of the absolute one-step total-variation estimate alone. The theorem concerns the actual prime-history path and first-hit **endpoint**, not just its pair. It also yields a precise obstruction to a relative quenched extension of the ordinary CLT on this rare cohort. It assumes neither a finite nor an infinite actual terminal palette.

Inputs: R62 relative-finite-root-terminal-law-and-critical-window.md, R63 literal-terminal-leaf-tail-and-entropy.md (their actual single-tag/near-prefix comparisons with the stated external Hughes/R55 inputs), and the exact actual high-path logarithmic distortion estimate of R25/R56. R88's ordinary hitting-time result motivates the question but its absolute error is not substituted for a relative high-terminal comparison. No external theorem is newly assumed or independently reverified.

## 1. Statement and exact actual lifetime recursion

Write D(p)=p-2e(p), with e(p) the genuine six-unit sign, and let K be the literal log-share path rule K(p,q)=v_q(D(p))log q/log D(p). Let E be all genuine terminal endpoints of twin pairs, tau the first entry into E, and p_tau the actual first-hit endpoint. Every true nonterminal edge shrinks the integer label by a fixed factor, so tau is finite on each path. The transition between actual terminal endpoints need not be used after stopping. On terminal starts tau=0.

Fix Y large and U=log Y. Let T be ANY subset of the actual terminal endpoints in (Y,2Y], not necessarily a union of complete pairs. Put

                       m_T=Σ_(t in T) log t/t.

We work on the same reciprocal-prime root distribution nu_X of R62--63 in the dyad (X,2X], write v=log X, and use their genuine range for any separately fixed 0<gamma<1:

              U+C_0 U^alpha <= v <= L,       U>=L^gamma,        (1)

where 1/2<alpha<1 is the already established R55 single-tag exponent, C_0 is sufficiently large fixed, and L is the auxiliary upper log-height of R63. Uniformly in all actual T, all (1), and every integer k>=0, there is a fixed rho>0 such that

    E_(nu_X) Pr_p(tau<=k, p_tau in T)
      = (m_T/U) Pr(1+Poisson(log(v/U))<=k) + O(U^(-2-rho)).      (2)

The Poisson is a reference time distribution only. Equation (2) is a relative natural-scale theorem whenever m_T has its natural allowed size ~1/U; it gives additive precision for all sparser sets. In particular it is NOT a relative error down to one individual terminal of mass exponentially smaller than the error.

Define h_k(p)=Pr_p(tau<=k,p_tau in T), and h(p)=Pr_p(p_tau in T). On every genuine nonterminal p,

                  h_k(p)=K h_(k-1)(p)       (k>=1),

and on a terminal p, h_k(p)=1_T(p) for all k>=0, exactly. The zero-time function h_0 is the terminal indicator. On a dyad in (1), even for initially terminal roots this recursion h_k=K h_(k-1) holds, because both possible endpoints of such a large terminal pair lie outside T. This is the only place this unrestricted transition through terminal starts is used. We never use K^k 1_T as a first-hit endpoint test on a lower terminal-containing dyad (terminal partners would interfere). For all genuine states and times 0<=h_k<=h.

## 2. Relative recurrence with the correct high-terminal collar

Use the translated log2 grid of R62--63 through the requested root dyad, and let v_*=U+C_0U^alpha+O(1) be the first full grid lower endpoint above the collar. Set b=log2, v_i=v_*+i b, and a_{k,i}=E_(nu_(exp v_i))h_k. All contributing labels are >=Y except for harmless dyad boundary conventions. R62 (3)--(5) give the following **full actual** nonterminal collar upper and one-dyad bound:

    Σ_(q nonterminal, q<=exp(v_*+O(1))) h(q)log q/q
                           << U^(-1-d),
    E_(nu_(exp w)) h(q)1_(nonterminal q)
                           << U^-2 (1+log U)^C

through the collar, where d>0 is any sufficiently small fixed number below 1-alpha (fixed log factors absorbed in the first bound). Every h_k obeys the same bounds by positivity. For every k>=0 the actual terminal part of this collar equals exactly m_T, because first-hit endpoints at terminal starts have tau=0. The far cutoff R_i=exp(v_i-2v_i^alpha) is above ALL members of T for the fixed wide collar choice. It may truncate the nonterminal collar itself on the first upper dyads; in that case the retained part still obeys the same absolute full-collar upper. Thus its source is m_T+O(U^-1-d), uniform in k.

On high dyads, R63 supplies the true upper E h <<U^-2 (using m_T<<1/U, the ordinary upper twin sieve). Its R62--63 conditional near-prefix estimates apply to K h_(k-1) by 0<=h_(k-1)<=h, with upper O(U^-2 v_i^-xi) after keeping the indicated far-after-short-prefix and long-near terms and choosing fixed exponents xi>0 small enough. Near the initial collar its fixed log losses are absorbed exactly as in R63; no error per time step is accumulated here. On the original far part use R55 single-tag comparison as in R62 (6), with actual bounded tag h_(k-1)(q) log q/v_i. Uniformly in k, the result is

  (1+O(v_i^-xi))/v_i * Σ_(q<=R_i) h_(k-1)(q)log q/q
                         + O_J(v_i^-J).

The main is O(U^-2) by the actual positive h upper plus collar source. The retained repeats and log-neighbor correction have their same small R62--63 errors. The relative input is applied to genuine tag values, not an independent model of descendant labels.

Extend the upper-grid portion of the sum from its cutoff to all complete lower dyads below v_i. The omitted top band has width O(v_i^alpha), and each high dyad contributes O(U^-2) to its log-prime reciprocal sum. Thus the cost after division by v_i is O(U^-2 v_i^(alpha-1)). One partially included dyad at the cutoff (and harmless endpoint dyads) is bounded by its full absolute h upper or, when in the collar, the collar bound. In converting complete reciprocal-prime means to log-prime reciprocal sums, variation of log q across a dyad costs O(U^-2/w) at log-height w; the total normalized error is O(U^-2(1+log(v_i/U))/v_i). The usual dyadic prime mass normalization errors are within the R63 margins. These facts give, for k>=1,

      a_{k,i}= m_T/v_i + (b/v_i) Σ_(j<i) a_(k-1,j) + error_(k,i),
      |error_(k,i)| << U^(-1-d)/v_i + U^-2 v_i^-xi_0,            (3)

with fixed d,xi_0>0, independent of all k and all actual T; choose J sufficiently large in the far transfer. This is an equality with absolute error: the original positive near term was bounded, the original far transfer was an equality to the stated precision, and all extensions were bounded. In particular we do not infer a relative lifetime law by multiplying the ordinary R88 CLT error by a guessed rare-event mass.

On the upper grid h_0 is zero, so a_{0,i}=0 exactly. All actual below-grid nonterminal contributions were paid by the old collar bound rather than assigned a time distribution.

## 3. The reference equation and the uniform error resolvent

For v>=U define the model functions

       f_0(v)=0,
       f_k(v)=(m_T/U) exp(-ell) Σ_(j=0..k-1) ell^j/j!,
                       ell=log(v/U),  k>=1.

They satisfy the exact Volterra identity

        f_k(v)=m_T/v + (1/v) integral_U^v f_(k-1)(w) dw.        (4)

Indeed change variables w=U exp(s) in the integral; equivalently the Poisson partial sum solves the elementary stopped unit-rate renewal equation. This is an abstract scalar equation; it does not posit independent prime choices on an actual path.

The bound 0<=f_k<=m_T/U<<U^-2 is uniform. For k>=1, differentiation gives |f_k'(v)|=(m_T/U) exp(-ell) ell^(k-1)/[(k-1)! v] <= C U^-2/v (also at ell=0 by the usual zero-power convention). Thus in (4) the part of the integral on [U,v_*] costs at most O(U^-2 * U^alpha / v_i), within the first error of (3) after reducing d. The lower-grid Riemann sums replace the rest of the integral with absolute error O(U^-2(1+log(v_i/U))/v_i) by the uniform derivative. Hence the values f_k(v_i) satisfy the same discrete recurrence (3), with the same bound on the errors, after adjusting fixed constants.

Subtract the two recurrences. Let e_{k,i}=|a_{k,i}-f_k(v_i)|, and choose the fixed uniform envelope

                  eta_i=C(U^(-1-d)/v_i+U^-2 v_i^-xi_0),

where the same positive d,xi_0 may be reduced if needed. Then

                  e_{k,i} <= eta_i+(b/v_i)Σ_(j<i)e_(k-1,j),
                  e_{0,i}=0.                                  (5)

There is an exact discrete error resolvent independent of the lifetime k. Define recursively E_i=eta_i+(b/v_i)Σ_(j<i)E_j. By induction e_{k,i}<=E_i for all k,i. Set S_i=bΣ_(j<i)E_j. Since v_(i+1)=v_i+b,

              S_(i+1)/v_(i+1)=S_i/v_i+b eta_i/v_(i+1),
              E_i=eta_i+Σ_(j<i)b eta_j/v_(j+1).                (6)

The two series in this explicit upper are bounded by integrals of the fixed powers v^-2 and v^(-1-xi_0). Uniformly in i they give O(U^-2-d+U^-2-xi_0). The same bound holds for eta_i. Thus e_{k,i}=O(U^-2-rho) for a fixed rho>0, for every k and every allowed grid point. The requested root is a grid point; all needed lower dyads lie in the R63 scope. There is no growing number of errors multiplied by an unproved relative independence. Equations (3)--(6) prove (2).

In particular when v=C U for fixed C>1 the conditional reference lifetime is the finite distribution 1+Poisson(log C), not the ordinary lifetime of mean log v. When v/U grows polynomially and log(v/U)->infinity, this reference yields the usual centered and normalized Poisson CLT with center 1+log(v/U), scale sqrt(log(v/U)). Whenever the actual target mass m_T/U is large compared with U^-2-rho, conditioning (2) by the actual total hit probability (R63, or take k->infinity here) preserves this reference law to relative error O(U^-2-rho/(m_T/U)). At the natural m_T~1/U scale this error is O(U^-rho). No known lower at that scale is assumed.

## 4. Joint time/endpoint total variation, orientations, and immediate edges

Let T_0=E intersect (Y,2Y], and view the true averaged subprobability of the pair (tau,p_tau) on the discrete set N_0 times T_0. Its reference measure is

       Pr(1+Poisson(log(v/U))=j) * [log t/(U t)]
                    at each (j,t),  t in T_0.                   (7)

For fixed k, (2) is uniform over every subset T of T_0, so the l1 discrepancy of the two cumulative endpoint vectors is O(U^-2-rho). Indeed the signed discrepancy's positive and negative masses are each bounded by the supremum over all subsets. Consequently the l1 discrepancy for the exact time j, obtained by differencing neighbors k=j and k=j-1, is bounded by twice that cumulative error.

Since v<=U^(1/gamma), the Poisson parameter ell<= (1/gamma-1)log U. Choose a sufficiently large fixed constant M_gamma and sum exact-time errors only through j<=M_gamma log U. The omitted model probability is O(U^-A) for any prescribed fixed A by increasing M_gamma and using the elementary Poisson Chernoff bound. The actual omitted endpoint mass is no larger than the model omitted mass plus O(U^-2-rho), by subtracting (2) at this cutoff from its total-mass limit. Summing the O(log U) retained errors and absorbing this logarithm into a smaller exponent yields the genuine full joint bound

   Σ_(j>=0,t in T_0)
     |Pr_(root nu_X)(tau=j,p_tau=t)
       - Pr(1+Poisson(log(v/U))=j) log t/(U t)|
                                  << U^(-2-rho'),               (8)

rho'>0 in the same scope (1). The sum is over literal first-hit endpoints and raw integer time in the PRIME log-share path (one actual nonterminal factor step per unit time). There is no conflation with Collatz time.

For complete selected terminal pairs one can include both endpoints via two adjacent numerical dyads and the same estimates with U shifted by O(1). Alternatively repeat the above proof with T in (Y,2Y+2], which changes only the harmless collar endpoint. With this latter formulation the reference U is common to both endpoints. The total difference of their reference endpoint weights log t/(U t)-log(t+2)/(U(t+2)) is exponentially small in U. Thus (8) implies near-balance of the actual **unadjusted** first-hit orientation jointly with the exact hitting time, at the natural absolute error U^-2-rho'. Multiplying the time-j signed orientation discrepancy by (-1)^j gives the parity-adjusted orientation discrepancy with the same l1 bound. This proves the R86 moving high anti-phase conclusion at every cumulative time as well, while R88's ordinary joint anti-phase argument alone did not assert the unadjusted first-hit orientation. It does not assert balance for an arbitrarily sparse pair below the additive error floor.

There is a more accurate direct-step formula. In range (1), the true event tau=1 and p_tau in T is simply the direct K mass of T at a nonterminal parent (terminal parents outside T and its mates contribute zero). Every t in T is below the far cutoff. There is no near remainder, and the actual R55/R62 relative tag formula gives directly

   Pr_(root nu_X)(tau=1, p_tau in T)
       = (1+O(v^-xi)) m_T/v + O_J(v^-J) + O(U^C exp(-c U)),     (9)

for fixed xi,c>0, arbitrary fixed accuracy J, and some fixed C in the polynomial-log-height regime. The last term covers any high repeated-factor/endpoint normalization errors not absorbed in the tag formula; v<=U^(1/gamma) keeps it negligible. This uses the same actual divisor incidence, not a relative asymptotic for each exponentially sparse t. It can be substantially sharper than (8) for v/U large and for masses above this particular additive tag precision.

At the **thin upper collar** v-U=O(U^alpha), even when outside the far region, R62's actual simultaneous-parent sieve also has the more precise positive upper, for each fixed j>=1,

 Pr_(root nu_X)(tau=j,p_tau in T)
     <<_j U^-2 [(1+max(v-U,0))/U]^(j-1)
                    (1+log(2+max(v-U,0)))^(C_j).               (10)

This follows by the R85/R62 distinct affine prime forms t, its mate, and its j true ancestors on t~Y, using their fixed-dimensional upper sieve. The literal total multiplier A of those ancestors is in a fixed-ratio interval around exp(v-U); summing its ordered positive cofactor harmonic products costs O_j((1+max(v-U,0))^(j-1)) by leaving the last cofactor's harmonic sum in its fixed-ratio interval. The normalized root law and the genuine j+2 prime tests give the factor U^(-j-1); the singular inflation has the displayed ordinary log of the log-height gap from the determinant size bound. Every actual path probability is at most one; summing the true paths only overcounts the target event. If no physical multiplier interval is possible the count is zero. For arbitrarily long paths, the R62 fixed-prefix sieve upper with sufficiently large fixed prefix length cuts off their true mass at an arbitrary required fixed inverse-U power in the O(U^alpha) collar. In particular the full true tau>=2 part in that collar is O(U^(-2-(1-alpha)) (1+log U)^C), by summing the finitely many j>=2 and the long-prefix remainder. At a bounded log gap, there are only boundedly many actual edges possible anyway, and (10) exhibits the further inverse-log saving for depth >=2.

These bounds verify the natural immediate-route dominance close to a high terminal, without invoking a new twin or bounded-cofactor simultaneous-prime lower. In particular (9) is not asserted when the required far condition fails.

## 5. Literal leaf-depth law and the obstacle to a rare quenched relative limit

For a true root p in the input dyad and actual terminal t in T_0, let N_{j,t}(p) count literal terminal occurrences of label t at depth j in the COMPLETE stopped factor tree, every multiplicity retained. A single occurrence-path probability is the product of step log shares (a repeated factor gives the corresponding number of literal occurrences). Along a path ending at t>=Y, the nonterminal ancestors strictly increase by at least a fixed factor when followed backwards. Therefore the product of log-neighbor distortion factors log p_i/log D(p_i) is 1+O(1/(Y log Y)) uniformly over the whole path, by summing their geometric high-height errors. This is the actual R25/R56 path-log identity. It gives

       Pr_p(tau=j,p_tau=t)
           = N_{j,t}(p) log t/log p * (1+O(1/(Y log Y))).       (11)

It is an exact multiplicity comparison up to the indicated error, including the case of no such occurrence. On the entire target dyad log t=U+O(1), log p=v+O(1), so the factor is uniformly (U/v)(1+O(1/U)). Restore the literal depth counts from (8),(11). The mean joint count vector, scaled by U/v, differs in l1 from the same model (7) by O(U^-2-rho') after reducing rho'<1, since total actual high mass is O(U^-2). Equivalently its natural reference for the expected number of depth-j literal t leaves is (v/U)*log t/(U t) times the same Poisson probability, summably over time and terminal dyad. One must distinguish this size-weighted occurrence distribution from uniformly choosing a root conditional on containing a high leaf.

There is a sharp obstruction to upgrading the rare high-window statement to an ordinary-source quenched RELATIVE lifetime limit. Write

               H_T(p)=Σ_j Pr_p(tau=j,p_tau in T)

for any actual target T in this high dyad. The same path-log bound implies every root which contains at least one such terminal occurrence has H_T(p)>=c U/v. Thus the following unconditional-on-supply inequalities hold on the true reciprocal-prime root dyad:

         Pr_(nu_X)(H_T(p)>0) <= C (v/U) E H_T
                                 << v/U³,
         E H_T² >= c (U/v) E H_T.                              (12)

The upper uses R63's true O(U^-2) mean (also a consequence of (2)). In the large subrange v=o(U³), which includes any fixed root/terminal log-height ratio, almost every genuine prime root has ZERO actual high-target hitting probability. If a genuine target cohort has natural mean H_T~U^-2, then (12) also forces

         Var(H_T) >= c(U/v) E H_T - (E H_T)²,

which can be much larger than the square of its mean. In particular at fixed v/U the variance is of the same order as the mean, not the square of the mean. This is a true rare-event phenomenon on the same actual source, not a countermodel to the R88 absolute quenched result. It precludes transferring its typical-root convergence to a relative per-root law in such a high window merely by refining an absolute error. Conditional-on-existence roots would require different physical weights or a new relative analysis of counts/multiplicities. When v is much larger than U³ this obstacle alone no longer decides any such concentration.

The results distinguish three actual regimes: the ordinary small-terminal lifetime with center log log X (R88), the rare high-terminal endpoint-conditioned lifetime with its shorter exact Poisson reference (2),(8), and the literal-leaf occurrence depth law (11). Positive mass at a useful high-terminal natural scale is still a separate arithmetic supply problem; all of these laws are compatible with a finite genuine terminal palette. They do not prove a signed lower in the original true prime-source ATG comparison or a new actual twin pair.
