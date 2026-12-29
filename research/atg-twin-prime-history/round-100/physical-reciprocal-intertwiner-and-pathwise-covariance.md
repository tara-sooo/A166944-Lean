# R100: exact physical/reciprocal intertwiner and removal of genuine pathwise means

This note follows the R99 canonical physical fibre observation and the R98 pooled actual CRT projection. It computes the actual operator in the canonical reciprocal probability space, including its unshared-coordinate multiplication and true cofactor transport. It then gives a positive conditional reduction that holds for an **arbitrary actual opposite endpoint**, not assumed to be a group-observable vector: the same real path's weighted conditional mean term is small, and the exact remaining expression is the within-class arithmetic covariance. In particular, the actual full-degree fibre projection is not an intertwining of the physical operator with the ideal low-degree compression. We keep the original graph and all the genuine source/target ordinary profiles. No new upper for the covariance or new twin-prime lower is claimed.

Notation and source are as in the prior actual moving-carrier notes: #011, OpenAI/math fixed commit 0364b3e06d1c3b91010358658966a9ae79491f15, §03-shifted physical multiplier, and original companion physical graph. The true group law is mu_g(p)=1/(V_g p), and M=J+ell is the number of distinct ordered active primes per group. Let L=log x, H=log L. The full-length analytic assertion below uses the R98 arithmetic strengthened Wrough relative centered-row estimate under external Dirichlet GRH, manuscript full-Wrough-character-and-long-observable-dft-projection.md (initial SHA c836d97a...), and the proven pooled actual projection (R98 tensor SHA bebbee66...). The shorter-length version uses the earlier R95 relative estimate instead. The proof is on the original unlabelled physical group paths, not on the previously rejected extended row-labelled moment model.

## 1. Exact canonical isometry and the actual weighted Fourier operator

Write S for a physical ordered list, P(S) for its product, and w(S)=prod_g V_g^{-M}. Its true measure at n is w(S) counting measure subject to P(S)|n and the prescribed distinctness in each group. The reciprocal product law of the same ordered tuple is mu(S)=w(S)/P(S). Thus the exact isometry into l2(Z) tensor L2(mu) is

    (I f)(n,S)=1_{S valid at n} sqrt(P(S)) f(n,S).              (1)

The range is supported on the actual divisibility and distinctness relations. In the original operator, the endpoint half-damping is a multiplication depending on its true n and omega_P(n); absorb it into f and g before applying (1). It is <=1 on valid states. This does not alter the following algebra. One may keep it explicitly instead.

Consider one original pattern. Write R for the product of all copied labels, A and B for the products of the unshared source and target labels, C for the independent auxiliary product in the freed copy slots. Thus P(S)=RA, P(T)=RB and n'=n+kRC. The true unshared slot count of group g is t_g=ell+|C_g|. Auxiliaries have their prescribed reciprocal probability measure and are forbidden from both endpoint lists; repetitions among them are allowed. Multiplying the copied and unshared reciprocal measures by R A B gives exactly the physical joint coefficient w_joint=prod V_g^{-M-t_g}. Substitution of (1) into the physical bilinear form consequently leaves the factor sqrt(A B), since the two endpoints contribute denominator sqrt(R A R B). In particular

    physical pair = sum_{n, all pattern labels}
        mu_joint * K_nu D^{i zeta} sqrt(A B)
             overline{F(n,S)} G(n+kRC,T),                     (2)

where F=I f, G=I g after the displayed damping convention, D=RC, the auxiliary reciprocal law is included in mu_joint, and the actual auxiliary exclusion constraint is retained. All symmetrizations are the original independent averages over the endpoint slot permutations. This formula follows term by term, including nonraw patterns, and not by approximating a root divisor event as independent.

Discrete Fourier transform in n (extending finite inputs by zero) in (2) gives an exact operator-valued integral, whose tuple kernel for each theta is the usual shared-copy/auxiliary ideal kernel with phase e(theta kRC) D^{i zeta}, but with an extra **sqrt(p) for every unshared endpoint coordinate**, and with the actual auxiliary-list exclusion. The small-group coordinates have been retained here; any further explicit small-residue reduction must respect these weights. Equation (2), restricted to its actual support range, is the genuine intertwining. The uniform norm of the unweighted ideal operator of the companion theorem is not by itself a uniform norm of this weighted tuple kernel.

For the raw pattern there are no auxiliary exclusions. Its free-slot covector, in the true group Hilbert space H_g=L2(mu_g), is

    C_v h = <v,h>,   v(p)=sqrt(p),   ||v||^2=#P_g/V_g.          (3)

The original unweighted ideal contraction uses the constant vector 1 instead. If Q_g projects off constants, the fraction of v's squared norm in constants is

    |<1,v>|^2/||v||^2 =
              (sum_{p in P_g} p^{-1/2})^2/(V_g #P_g)
          = O(1/log Y_2),                                    (4)

where the original genuine group lies in [Y_1,Y_2] with log Y_2/log Y_1=6/5. This follows from prime counting/partial summation, since sum p^{-1/2}~2 sqrt(Y_2)/log Y_2 and #P_g~Y_2/log Y_2. Thus v/||v|| is almost entirely mean-zero, rather than nearly the unweighted constant covector.

For example, in the unrestricted reciprocal *weighted raw* symmetrized space at zero translation frequency and zeta=0, on one group the pure degree-M block is C_{Q_g v}^{* ell} C_{Q_g v}^{ell}, i.e. contraction in the ell final coordinates followed by its symmetric adjoint. Its norm is ||Q_g v||^{2ell}, attained on the all-(Q_g v) symmetric tensor. This observation concerns the raw Fourier kernel before imposing (1)'s joint n/list support; we do not assert such a norm for the compressed actual physical operator. It does show why merely proving that the physical input is almost entirely in pure degree M does not imply a small weighted raw pairing. In particular the pure-degree J obstruction for the unweighted comparison and this actual range constraint are genuinely different spaces.

At a fixed real n and copied list R, the norm of the free-slot functional (3) restricted to actually eligible ordered distinct t_g-tuples is exactly

    || C_{v^{tensor t_g}} 1_eligible ||^2
      = (omega_g(n)-r_g)_{t_g}/V_g^{t_g},                      (5)

where r_g is the number of fixed copied active labels in that group, and (a)_t is the falling factorial; if insufficient divisors exist, both sides are zero. This is because multiplication of the reciprocal tuple law by prod p just cancels every reciprocal and leaves the actual number of eligible lists divided by the true normalizer. Extra excluded actual labels remove their number from the eligible set on both sides. In particular the small reciprocal mass projection of the physical fibre and the huge weights in (3) have exactly this local factorial compensation; it is not an unrelated norm loss that one can omit.

A concrete actual one-coordinate check illustrates the non-continuity of discarding low-degree fibre components through (3). For the genuine group and n uniform in a polynomial-height dyad, put F_n(p)=sqrt(p) 1_{p|n}. The constant projection E F_n has squared norm at most O(L/(V_g Y_1)) times that of F_n, by Cauchy over the eligible actual primes, exactly as in the higher-degree fibre estimate. However the weighted outputs have averages

    E_n C_v(F_n) = 1+o(1),

    E_n C_v(E F_n)
       = (sum p^{-1/2})(sum p^{-3/2})/V_g^2 + o(1)
       ~ 4 sqrt(Y_2/Y_1)/(V_g^2 log Y_1 log Y_2).              (6)

The first uses E 1_{p|n}=1/p+O(1/X), and the second uses the very same identity on E F_n=V_g^{-1} sum_{p|n} p^{-1/2}. Prime partial summation gives sum p^{-3/2}~2/(sqrt(Y_1) log Y_1). All root rounding errors are x^{-c+o(1)}, as this genuine group is of subpower height. The latter average diverges rapidly on the original broad group log band. Thus even the true arbitrarily small low-degree component can have much larger weighted output than the original actual input. This is an exact actual one-slot calculation, not a synthetic high-mode test unrelated to the probability laws. It does not establish a lower bound for the full signed moving carrier. It simply rules out discarding the small canonical fibre piece by continuity of the unweighted ideal comparison.

## 2. The actual cofactor transport and restoration of unweighted conditional pairing

There is a more natural conditional-coordinate description of (2). For fixed pattern and all labels as above, write n=RA r, n'=RB r'. The exact transport is

    B r' - A r = k C.                                         (7)

In any compatible actual transition A and B are coprime: a common prime would be a group prime dividing kC, but k is coprime to the whole group palette in the original range, and the auxiliary primes of C are forbidden from either endpoint list. This uses the prescribed actual graph; without the exclusions one must instead retain the gcd and the compatibility condition. Shared labels are distinct from either set of unshared labels as required by endpoint distinctness. All congruences in (7) are then reduced unique classes, even if the auxiliary product C has repeated factors.

Choose one solution (r0,r0') of (7). Every solution is

    r=r0+B z,    r'=r0'+A z,   z integer.                       (8)

The actual root progression has step RAB. On cofactor l2 spaces the decimator d_{B,r0} h(z)=h(r0+Bz) is a partial isometry of norm one, with adjoint inclusion into its literal congruence class. If one disintegrates the isometry (1) using the cofactor coordinates r,r', the resulting raw/one-pattern transport in this pair of fibre spaces is exactly sqrt(A B) times d_{B,r0}^* d_{A,r0'}, with its actual phase, exclusions and endpoint multipliers. In particular no general bound ||d_{B,r0}h|| <= ||h||/sqrt B holds for an arbitrary h; h could be supported completely on that very class. The free slot weights and this congruence conditioning must be handled together.

On the positive side, return to the original finite physical pairing with label measure mu_joint. For these fixed literal labels, its normalized root term is exactly

    K_nu D^{i zeta} mu_joint * (RAB/X)
           sum_{z in the actual root interval} overline{f(RA(r0+Bz),S)}
                                       g(RB(r0'+Az),T),        (9)

with any endpoint damping included. This is just w_joint=mu_joint RAB, with (8) inserted; the normalized progression grid has step RAB/X=x^{-c+o(1)}. For bounded smooth functions of the real normalized height n/X, including bounded Mellin-band test functions of that height, ordinary Riemann summation in (9) gives the corresponding unweighted reciprocal joint-label integral with the translated height n'/X, with error controlled by the grid step times their total variation. This holds uniformly for all true labels and full moving parameter margins at subpower product heights. In this statement one either absorbs smooth endpoint multipliers into the functions, or brackets the actual group damping by its literal CRT monomials and integrates on the resulting root classes; the latter route is the next section. There is no comparable general Riemann estimate for functions with just bounded L2 norm. The actual root density RAB/X is the correction missing from an identification of (1) and the unweighted ideal tensor. It is returned by physical root averaging, not by a separate choice of probability for the two endpoint labels.

The same conditional viewpoint permits an exact, useful removal of means for completely general opposite arithmetic endpoint functions, using actual centered-row information at the first endpoint rather than smoothness of both.

## 3. True per-path weighted mean removal, with arbitrary opposite endpoint

Fix the original actual full path of length t<=t_*=O(L^.52) (or the earlier short length). This means all original pattern choices, copied/unshared/auxiliary labels and permutations, and any required orientations; it does not fix the running root n. The real positions are n_i=n+h_i with fixed genuine integer offsets. Take a genuine fixed-ratio root interval I_X; enlarge the other position buffers to contain all reached positions, which is possible because the full displacement is subpower. Any genuine terminal cutoffs are part of its endpoint function, allowed to be zero. Thus a path has a fixed long root interval and is not being restricted to an arbitrary tiny intersection of cutoff supports.

The active prime conditions are either incompatible, in which case the path is empty, or specify one root class n=a mod Q where Q is the lcm of all its actual active-label primes. Repeated labels receive only their true common modulus. The path coefficients and phases outside the group damping product are fixed, possibly signed or complex. The exact nonnegative damping of a fixed compatible path has form

    W_pi(n)=d_pi prod_{p not active}(1-X_p(n)),                 (10)

where d_pi is the constant contribution from the already active primes, 0<d_pi<=1, and the remaining X_p(n) lie in [0,1] and are supported on at most t+1 actual root residues. This is exactly the original group-residue damping: hits at already active primes, even at other visits, are determined by the root class. Let

    M_pi = sum_{n in I_X, n=a mod Q} W_pi(n).

The original active capacity log Q=O(t_* (J+ell)H L^d)=o(L) holds. For every remaining prime p, E X_p<= (t+1)/p, and all such primes exceed exp(L^a) for some fixed a>0. Thus the independent CRT survival has lower bound exp(-2 Lambda) with Lambda=O((t+1)H) and all individual means o(1). Approximate the damping by its adjacent Bonferroni polynomials of degree h=C t_* P H for a large fixed C, as in R98. All their actual moduli and their term count have logarithm o(L) under the approved 3omega+.52+d<1 margin. The true CRT rounding errors are exp(-cL+o(L)) relative to the positive root density. The factorial gap is at most Lambda^{h+1}/(h+1)! and is arbitrarily smaller than exp(-O(tH)) by choosing C. Consequently

    M_pi = d_pi (|I_X|/Q) prod_{p not active}(1-E X_p)
                        (1+o(1)),

    M_pi >= d_pi (c X/Q) exp(-O((t+1)H)).                      (11)

The estimates are uniform on actual compatible paths. They apply to its prescribed group damping; they do not treat the ordinary endpoint profiles as independent.

Let f be the actual one-sided centered endpoint of R95/R98, with its full ordinary-slot coefficient in h and alpha_m its original true prime/rough row. One may include original source parity and bounded group-dependent factors in its residual b(h;S), as permitted there, and any original phase/interval cutoffs of its allowed precision. Apply its signed relative root-class theorem to (10) after the same true Bonferroni expansion. The fixed prime normalizer d_pi is factored off. The absolute main-term cost is (X/Q) exp(O(tH)) times its prescribed true row precision; the positive omission error is paid by the actual divisor envelope on each class, as in the existing proof. Thus for every fixed A0>0 the actual proxy precision can be chosen so that

    | sum W_pi(n) f(n,S0) | <= d_pi (X/Q) L^{-A1 t_*P}

for an arbitrarily larger fixed A1 than A0. The row precision and cell sizes are exactly those of R98, still log precision o(L); no larger arbitrary modulus is imposed on the row. Dividing by the actual positive (11) gives the uniform weighted mean estimate

    |mu_f,pi| := |M_pi^{-1} sum W_pi(n) f(n,S0)|
                             <= L^{-A0 t_*P}.                 (12)

Both sums here are on the same real root class, not a model distribution for h. This is true also with cut subintervals of length x^{c-o(1)} when the row precision is strengthened to pay their relative lengths; it suffices here to use the long root interval above.

Now allow G to be an arbitrary actual terminal L2 function, and in particular the other complete ordinary-profile endpoint with genuine shifted row coefficients. For this fixed path define its actual weighted mean mu_G,pi using the identical measure W_pi(n) and terminal n_t=n+h_t. The exact conditional covariance identity is

    sum W_pi(n) overline{f(n,S0)} G(n_t,St)
       = M_pi overline{mu_f,pi} mu_G,pi
           + sum W_pi(n) overline{(f(n,S0)-mu_f,pi)}
                                   (G(n_t,St)-mu_G,pi).       (13)

There is no factorization or independence assumption here. In particular each path may use different actual cofactor classes and a completely different mu_G,pi, even when the terminal state has many possible histories.

Sum these identities with the original signed pattern coefficients, phases and true path slot normalizers. Taking absolute values of only the mean contribution, Cauchy and (12) give

    sum_pi |w_pi| M_pi |mu_f,pi mu_G,pi|
       <= L^{-A0 t_*P} (sum_pi |w_pi| M_pi)^{1/2}
           (sum_pi |w_pi| sum_n W_pi(n)|G(n_t,St)|^2)^{1/2}.   (14)

Here w_pi denotes precisely the outside signed path coefficient and true normalization factors, with auxiliary draws integrated in their actual reciprocal probability law. The first total positive mass is <=X L^{O(t_*P)} and the second <=L^{O(t_*P)} ||G||^2. Indeed the original physical absolute Schur bound (or its undamped version with actual O(L) divisors per group choice) holds by the copied-label/auxiliary displacement determining the next actual position before counting its unshared target divisors; reversal gives the same column estimate. The actual initial state mass is O(X). These are the same true estimates independently checked in R98 §2 and the arithmetic strengthened full-length proof. Equivalently one may sum actual root densities backwards with first occurrences paid by exactly their reciprocal and repeated labels counted only once in the modulus. In either calculation the full path remains physical and no new number of modes or terminal cofactor count has been multiplied in.

Choose A1 in (12) sufficiently large to absorb these path costs. The total actual mean contribution in (13) then is

    O(sqrt(X) ||G|| L^{-A t_*P})                                (15)

for any prescribed fixed A>0. The equality for the original pairing is therefore its sum of the actual **within-path conditional covariance** terms in (13), with the error (15). This is a positive conditional transfer to the same physical measure and arbitrary opposite endpoint. Unlike the fixed-final pooled projection, it removes the mean on each whole true path's own congruence class, even if that class depends on all its intermediate labels and cannot be one fixed final observation. It is also distinct from treating the opposite full ordinary profile as an independent draw.

What remains is a bound for these covariances (with the original signed pattern coefficients), not for an isolated conditional root mean. In the single-edge cofactor coordinates (8) they are exactly covariances of the genuine arithmetic endpoints along the SAME free integer z. The canonical high-M fibre statement cannot decouple those two evaluations, and the unweighted ideal comparison may only be invoked with the additional actual transference hypotheses, not through (1) alone. The present result provides a classwise subtraction which a further relative two-product estimate might exploit. It does not prove that the remaining centered covariances are small, or that the actual root row source has an independent second-endpoint prime supply.

## 4. Scope of the constructive and negative portions

Equations (1)–(5) and (7)–(9) are exact finite operator/progression identities for the original graph with genuine labels. Their weight and density factors show precisely where root disintegration is needed. Equations (11)–(15) are a positive real conditional transfer under the existing actual one-sided centered-row input; the long version inherits its external Dirichlet GRH and full moving log-margin conditions. The opposing input G was never required to have smooth ordinary coefficients. Equation (6) is a genuine actual single-coordinate norm countercontrol to an invalid projection shortcut, not a proof of a full signed lower. No statement about the solved/unsolved status of any unrelated conjecture, nor any new true twin-prime result, follows.

