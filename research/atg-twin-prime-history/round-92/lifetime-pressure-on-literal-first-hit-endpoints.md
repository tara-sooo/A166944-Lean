# Round 92: tilted pressure for literal first-hit endpoints, not only pair labels

R88 established a marginal joint CLT for actual terminal-pair identity and a parity-adjusted first-hit sign. R91 extended the actual lifetime pressure and the positive-fraction local time laws to every real 0<z<1, stated on pair labels. In this note we extend the **unadjusted first-hit endpoint** test. This distinction matters: after absorption the two real endpoints swap, and observing a late state is not the same as observing the first endpoint hit. No unadjusted sign balance is assumed.

Let E be the actual set of terminal prime endpoints, t↦t^* its actual twin-partner involution, P the literal log-share prime rule, tau first entry into E, and t_hit the actual first endpoint visited. For a complex |phi|<=1 on E and |z|<=1 put

    f_{z,phi}(p)=E_p[z^tau phi(t_hit)].

Every actual path has bounded finite length before hitting, so the per-root generating function is a finite polynomial. The exact recurrence is now

    f_{z,phi}=z P f_{z,phi} + 1_E [phi(t)-z phi(t^*)].      (1)

In particular the correction is not (1-z)phi unless phi is constant on pairs. If phi is an antisymmetric sign on each pair the correction is (1+z)phi.

## 1. Actual endpoint pressure limits, every fixed real positive tilt

The R91 variable-cofactor comparison is for arbitrary actual bounded f, so it applies to this endpoint test. Averaged over actual primes in a large dyad, the absolute contribution of the correction in (1) is O(1/log X), uniformly in |z|<=1 and |phi|<=1, by the true twin upper sieve. Thus it is absorbed in the explicit H^D/L end term of R91 (1). For fixed positive real z the all-endpoint positive test phi=1 is exactly the lifetime weight of R91. Every bounded endpoint test satisfies |f_{z,phi}|le f_{z,1}; hence its true dyadic mean absolute envelope is O(L^(z-1)), uniformly on compact positive real z intervals.

The R91 exact cumulative equation, positive self-normalization and integrable relative derivative therefore give, with no further distributional assumption,

    rho^{hit}_{z,X}(B) = L^(1-z) E_{mu_X,P}[z^tau 1_{t_hit in B}]
                           -> rho^{hit}_z(B)

in TV on the actual countable endpoint set E, with arbitrary fixed loglog-power convergence rate, uniform over B and compact real z intervals inside (0,1). This is not an inference from the parity-adjusted sign or from pair-label pressure: it uses the true first-step recurrence (1). The same proof for z=1 is allowed (the arbitrary bounded comparison and positive scalar equation hold there), with total mass one because actual descent always hits a terminal. Its marginal reproduces the actual unadjusted endpoint arrival law, where available in earlier rounds.

We must check positivity rather than infer it from a pair-label pushforward. For fixed real z>0 and any nonempty B⊂E, f=E z^tau 1_{t_hit in B} is a genuine bounded nonnegative function with seed f(t)=1 for t∈B. Though the correction in (1) can be negative at its opposite endpoint, the lower bound used in R91 comes from small literal prime children of actual large roots. Such children can only occur at **nonterminal** large roots: at a terminal root p its only child is p^*, comparable to p, so it is never a q<=X^theta in the BV lower for a fixed theta<1/2. Consequently the R91 lower m(v)≥c_z b(theta v)/v holds unchanged, from the actual nonterminal rows and the positive known seed, even for a one-endpoint B. The same polynomial lower for C(v)=B_f(v)-A_f(exp v)/exp v and backward integrable perturbation argument rule out zero limit. Thus rho^{hit}_z assigns strictly positive mass to every existing endpoint, even for a test selecting just one of the two endpoints of a genuine pair.

For each z its pushforward to pair labels is exactly rho_z, since the defining actual measures push forward in that way before the limit. The two endpoint weights of a given pair need not be equal; no such conclusion follows from the pair law and this paper does not force it. This gives a genuine actual tilted orientation law rather than a sign convention on stationary pairs.

## 2. Literal first-hit endpoint / exact integer lifetime local law

The same full-circle argument of R91 Section 4 now applies to the literal endpoint-valued generating measure. Indeed for z=r exp(i theta) its absolute cumulative norm is bounded by that of f_r,1 (actual positive polynomial-coefficient domination); the signed terminal correction in (1) costs O(1/L). The one-step error on the circle is therefore O(H^-A L^(r-1)+H^D/L). The finite-T variation-of-constants estimate with T=exp(H^beta), beta<1/2, is unchanged. Its positive finite measure at r has a total tilt lifetime mean O(log T) by the same r+epsilon moment ratio, so on theta=O(H^-1/2) its endpoint-valued coefficient tends in TV to rho^{hit}_r. Uniform central-arc continuity and whole-circle Gaussian domination follow as in R91. Thus for integer k with r=k/H in any fixed compact subset of (0,1),

    Pr_{mu_X,P}(tau=k, t_hit in .)
          = [e^-H H^k/k!] (rho^{hit}_r + o_TV(1)),
    Pr_{mu_X,P}(tau<=k, t_hit in .)
          = [e^-H H^k/k!] (rho^{hit}_r/(1-r)+o_TV(1)).

These are actual **first-hit endpoints**, not the terminal state observed at time k after possible further swaps. Both statements retain the full pair probability when summed over the two endpoints, so recover the R91 result. In particular the exact-time unadjusted orientation expectation of an arbitrary antisymmetric terminal test is its evaluation against rho^{hit}_r times the actual Poisson prefactor (up to the stated absolute error on that scale). The adjusted exact-time sign is its product by (-1)^k. A cumulative adjusted sign cannot be inferred simply by replacing the endpoint law with a uniformly oriented measure; the time-parity weighting matters.

The corresponding conditional distribution of actual endpoint labels at an exact rare time k is rho^{hit}_r/rho^{hit}_r(E) to o(TV), since the denominator is positive uniformly in compact r ranges. This is a real tilted first-arrival structural law, on exactly the genuine existing endpoint set.

The restriction r=k/H to fixed compact subsets of (0,1) is essential for the controlled saddle and its coefficient. Nothing establishes this law at k=0 or a uniform nonvanishing as r->0. At tau=0 it would be the original true terminal atom. Thus these new literal endpoint statistics do not prove a single additional twin pair or imply ordinary Collatz.

## 3. Joint central limit theorem for literal endpoints via the genuinely absorbed rule

A different actual operator legitimately gives the unadjusted endpoint/time CLT, even at central clocks not covered by the rare saddle. Define P_stop to be exactly P at every nonterminal, and at each existing terminal endpoint t put P_stop(t,t)=1 instead of swapping. This changes no actual path **before or at its first entry into E**. In particular tau and t_hit are the same genuine random variables as before. After entry the actual new state remains the literal first-hit endpoint, so the threshold event {tau<=k,t_hit∈B} is now exactly the one-time event {state at time k lies in B} under P_stop. This is an explicit new absorbed operator, not a claim about unadjusted endpoint information in P's late swapping state.

For any bounded test f the one-step changes compared to P satisfy

    ||mu_X P_stop - mu_X P||_TV <=2 mu_X(E)=O(1/L),
    ||H_v P_stop - H_v P||_TV <=2 H_v(E)=O(log(2v)/v).

The first is the classical true-twin upper, the second its harmonic summation already in R88. Both are smaller than O(v^-c) or O(L^-c), 0<c<1/2. Consequently the R88 uniform one-step mixture identity, with its exact Duhamel summation across the cut latent Poisson process using the **genuine P_stop after cutting**, is valid unchanged. At K+R all actual physical states of the stopped reference process are at the literal endpoint hit and will stay there. The overshoot H_{V_K} is independent of K. Its eventual endpoint law tends uniformly to rho^{hit}_1, as established in Section 1. The same cutoff window and uncut terminal upper thus prove

    sup_{k,B} |Pr_{mu_X,P}(tau<=k,t_hit in B)
                       -Phi((k-H)/sqrt H) rho^{hit}_1(B)|
                               <<_c H^(-c/(2(1+c))).

The equality of the threshold random variables for P and P_stop here is exact because both genuine processes coincide until the first terminal. This proves the unadjusted literal endpoint independence in the annealed central clock, not just the pair independence or adjusted sign law of R88.

The general actual square transfer (R87/R88) also persists for P_stop: for bounded f the two squared outputs differ only on terminal-root rows, so their true dyadic mean difference is O(1/L) times the fixed sup bound squared. The diagonal coefficient remains one, and the triangular off-diagonal formula remains valid with that extra smaller error. Use actual h_{k,B}(p)=P_stop^k 1_B(p), where B is a subset of E. These cumulative tests obey h_k=P_stop h_{k-1} and are nondecreasing for nonnegative B. The full variance-contraction argument of R88 applies with the new normal centering rho^{hit}_1(B) and the just proved uniform annealed endpoint/time CLT. In particular the same diagonal 1/2 upper, signed triangular mean cancellation and tail-supremum recursion yield, for each fixed 0<a<1/6,

    sup_{k, |phi|<=1} E_{p~X}
       |E_p[phi(t_hit)1_{tau<=k}]
                     -Phi((k-H)/sqrt H)rho^{hit}_1(phi)|²
                                    <<_a H^-a.

The actual endpoint palette truncation costs at most the previous high-pair tail, since the endpoint projection has exactly that pair marginal. The finite normal grid plus random endpoint signs proof of R88 now gives, for every fixed c'<1/2, an expected supremum over all integer thresholds and actual endpoint subsets of size O((log H)^-c'). No unproved conditional independence of intermediate actual prime factors is used.

For completeness the same absorbed operator also makes the individual-root eventual first-endpoint law a +harmonic vector. Its expectation law converges by Section 1 at z=1, and the centered square argument of R87 (with the same O(1/L) terminal-row replacement) gives dimension-free concentration and expected TV convergence at the corresponding O(H^-c) rate. Unlike the raw swapping rule, its stationary terminal endpoint probabilities need not be balanced between the members of a pair. It is essential that we explicitly distinguished the two true post-hit dynamics; no conclusion on the literal unadjusted first-hit sign follows merely from the R86/R88 raw adjusted-sign formulas.

These statements again retain the true terminal support, whether finite or infinite. Even this stronger actual endpoint-and-clock law cannot identify new terminal pairs.
