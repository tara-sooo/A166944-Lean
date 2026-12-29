# R94: an actual mark-independent physical root-moment floor, and the remaining signed matching projection

This note takes the R93 arithmetic symmetric nuclear-cost result as context but establishes a different obstruction directly on the REAL physical graph and its original mark-independent roots. It also calculates what happens to the dangerous pure degree-J ideal space when the INPUT is constant, and isolates the exact norm limitation on the previous actual high-pin matching. No lower bound is asserted for the true signed prime/proxy alpha pairing. These statements do not contradict the already proved moving-carrier cancellation at a smaller exponent.

Primary graph definitions: OpenAI/math pinned 0364b3e06d1c3b91010358658966a9ae79491f15, #011 03-shifted.tex, graph inputs before sh:transference and sh:physical-multiplier; the companion's corresponding Local Transference root moment and symmetric copying. We use R91's actual marked carrier arithmetic and R85's actual high-pin matching deletion. The ideal comparison asymmetry/symmetric nuclear lower is the other arithmetic manuscript symmetric-comparison-nuclear-cost-and-actual-projection-necessity.md; our physical lower does not need its trace-rank proof.

## 1. Setup on the actual physical states, not an ideal projection

Use all the genuine small and big groups P_g of the original graph, harmonic masses V_g between fixed positive bounds, G groups in total, and the moving source J shared marks and ell unshared marks, M=J+ell. In the proposed parameters L=log x, H=log L, ell=ceil(L^beta), J=ceil(L^(3 omega)) with 0<beta<<omega and the already certified R91 margins. For an actual position n a state is an ORDERED list of M distinct group prime divisors in each group; its measure is prod_g V_g^-M with counting measure in n. Let u_n be the vector equal to one on all its actual ordered lists at n, zero elsewhere. This is precisely the original mark-independent position root (not a row-labelled root, and not an arbitrary ideal test). Its norm may vary with n.

Fix the original integer shift k!=0 coprime to all group primes, with |k| below their minimum, and the common Mellin phase zeta real. Denote the actual physical residual operator by A and its unique raw component by A_0. In a raw move n'=n+kD, D has J distinct primes per group shared by the two actual lists. The other ell positions in each group are independently chosen as genuine endpoint divisors in the row operation. The two half-dampings at n,n' are exactly

      q0^((omega_P(n)-MG + omega_P(n')-MG)/2),

and the raw coefficient is D^(i zeta). There is no extra ordinary-factor core in the choice u_n. The original two independent symmetrization averages over the M slots are included.

Every nonraw comparison has at least one genuine auxiliary free prime in its displacement product, which is required to be absent from BOTH endpoint actual lists by the original physical operator. It may be repeated among auxiliary draws but is still absent from those lists. This rule is essential for the physical result below. We do not assert it for an alternative coupled design that changes the auxiliary ban.

All position products D are subpower by the R91 margins. We average n in a fixed positive polynomial-height interval I=(X,2X] and, if compressing the operator for this test, keep a fixed wider positive interval containing all possible single-step targets of those n. The integer CRT counts below have power-long free intervals for all marked products because (J+3ell)G L^d=o(L). On the source geometry X is of a fixed positive polynomial height. The estimates hold for all large x and are uniform for the specified shift range, even when k is a moving subpower shift.

## 2. Raw and nonraw are disjoint in the output of ONE actual position root

For fixed n and a proposed target state (n',q-list), the integer D=(n'-n)/k is uniquely determined (ignore if it is not a positive integer). A raw contribution to that output requires EVERY prime of D to occur in the proposed target list. A nonraw contribution must have at least one auxiliary free prime divisor of D which is absent from the target list. These two conditions are mutually exclusive by actual unique factorization, including if auxiliary primes repeat. Summing all possible source lists above the same n, both permutations, and all patterns does not alter this incompatibility.

On the norm of the adjoint applied to the mark-independent position root, we therefore have the exact support separation

                  ||A^* u_n||² >= ||A_0^* u_n||².             (1)

The original comparison signs and complex Mellin factors cannot cancel the raw term in these output states. This is stronger for this purpose than saying raw and nonraw are disjoint for a fixed pair of ordered lists: the disjointness persists after the source-list sum defining u_n. It is NOT asserted after summing over different source positions n; the raw output of one position and nonraw output of another may overlap.

## 3. Exact symmetrized raw output and its averaged squared norm

In one group write a(n)=omega_g(n) and c_M=binom(M,J)=binom(M,ell). Fix the shared UNORDERED set D_g of exactly J labels in a compatible source and target list. The source permutation selects this set with probability 1/c_M (all shared orders integrated). For each shared order, the specified target ordered list is obtained by summing its ell! orders of the target-unshared labels and then the uniform target permutation. Thus the coefficient, before the common phase and damping, is

                       (1/c_M)(ell!/M!) V_g^-ell.              (2)

Both source and target state masses are V_g^-M, so adjointing requires no additional ratio for an individual pair. There are M! binom(a(n)-J,ell) source ordered lists containing D_g. Their sum in A_0^*u_n consequently yields at each compatible target list the group factor

                      (1/c_M) (a(n)-J)_ell V_g^-ell.           (3)

Only its modulus matters, since the actual raw phase D^(i zeta) is common to all these terms. Summing over compatible target lists, whose number is M! binom(a(n')-J,ell) and whose measure is V_g^-M, gives the exact norm identity

 ||A_0^*u_n||² =
   Σ_(D admissible,J labels/group,D|n)
   q0^(omega_P(n)-MG+omega_P(n+kD)-MG)
   prod_g [ c_M^-2 V_g^(-M-2ell)
            (a_g(n)-J)_ell² M! binom(a_g(n+kD)-J,ell) ] .       (4)

Terms with fewer than M labels at either endpoint vanish. The sum is over actual unordered shared sets in each group; there is no duplicate displacement for another collection of sets by unique factorization (the groups are disjoint).

### Sharp lower on the actual raw contribution

Restrict (4) to actual n,n'=n+kD with EXACTLY M distinct group primes at each endpoint, in every group (powers may repeat, but are not needed). For each group choose disjoint unordered sets D_g,A_g,B_g of sizes J,ell,ell, where D_g is shared and A_g,B_g are the genuinely present unshared primes at n,n'. On the exact-count restriction the extras must be disjoint because a prime in the group outside D_g cannot divide both n and n+kD: k is a unit and D has no such prime. Thus these sets are determined by each such occurrence. The root congruences are

                   n=0 mod D A,       n=-kD mod B,

where D,A,B denote the products over groups. Their exact CRT modulus is DAB. Every other group prime p is forbidden to divide either endpoint; the two forbidden residue classes differ, since p not in D and p not dividing k. The prime-local density is exactly 1-2/p, after the fixed root congruences.

This no-extra exclusion is uniformly evaluated at the true integer root. Its product is >=L^-C (the total group harmonic mass is O(H)). For clarity one can use successive Bonferroni truncations at degree of order H² on the unselected group primes' two bad residue classes. The independent total harmonic bad mass is O(H), so the model absolute factorial gap is smaller than every fixed inverse log power. Each added distinct-prime product has logarithm O(H² L^d) and the log of total number of terms has the same order; adding the fixed DAB product remains x^o(1). Consequently actual CRT rounding on I gives a relative error smaller than every fixed log power even after division by the model survival product >=L^-C. This uses only genuine fixed residue populations. No primality correlation between opaque endpoint variables is used for this restriction.

Thus the actual n count for any such fixed D,A,B is >=c X/(DAB) times a uniform L^-C. On these roots the damping in (4) is exactly one and per-group counting factor is

                c_M^-2 V_g^(-M-2ell) (ell!)² M!.

The normalized reciprocal sum over the unordered disjoint D_g,A_g,B_g is

               (1+o(1)) V_g^(J+2ell)/(J! (ell!)²),

uniformly and jointly over all groups: order the three sets, then use independent draws under the genuine reciprocal law and the union bound O(G(J+2ell)^2 exp(-L^a)) for coincidences. This tends to zero with the actual polynomial J,ell. Multiplying the count and weights, and using M=J+ell, proves

     (1/X) Σ_(n in I) ||A_0^*u_n||²
          >> L^-C prod_g [ ell! / (V_g^ell binom(M,ell)) ].     (5)

This is a positive actual lower on the mark-only root norm. It is not a lower on an original alpha-weighted source.

### Matching sharp leading upper

Drop the damping in (4), which is between zero and one on admissible terms. The two ordered ell-lists encoded by (a_g(n)-J)_ell² may overlap in j coordinates; their overlap identifications have count binom(ell,j)^2 j!, and their distinct union has size 2ell-j. The target binomial factor equals the ordered ell-list count divided by ell!. All source-unshared and target-unshared primes are disjoint in the true root congruences. Ignore any further restrictions on the lists for an upper. Their joint modulus including the J shared labels remains x^o(1), so the actual compatible CRT count per fixed choices is at most (1+o(1)) X/(D A_union B). The reciprocal sum over their product in one group is at most V_g^(J+3ell-j)/J! after accounting for the J unordered shared labels; the j-overlap factor is as above. Multiply the factor of (4), including M!/ell!, and sum j. The result is

    (1/X) Σ_(n in I) ||A_0^*u_n||²
     <= (1+o(1)) prod_g [ (1/binom(M,ell))
                         Σ_(j=0..ell) binom(ell,j)^2 j! V_g^-j ]
     <= (1+o(1)) prod_g [ ell! exp(2 sqrt(ell V_g))
                              / (V_g^ell binom(M,ell)) ].      (6)

The last factorial inequality is the exact overlap calculation of R91, since after putting h=ell-j its ratio to ell!V_g^-ell is Σ_h (ell)_h V_g^h/(h!)² <=exp(2 sqrt(ell V_g)). No growing divisor-moment upper or ideal uniform prime measure is used. Thus (5)--(6) pin the leading exponent of this **actual** one-step norm. With M=J+ell,

  log true average raw norm squared
      = G ell (2 log ell-log J)+O(G ell+H)
      = -g_* (3omega-2beta) ell H² + O(ell H)

in the original fixed group geometry G=g_*H+O(1) and the indicated polynomial-logarithmic moving counts. For fixed ell the same exact products apply with their ordinary H² scale. In particular this is a real floor at the existing moving-exponent order, not a proof that the physical moment can achieve every larger proportional constant.

## 4. All moment orders: a true position-root lower

The original actual position root mass has average

    (1/X) Σ_(n in I) ||u_n||² = 1+o(1).

Indeed expand its full ordered M distinct prime lists with measure prod V_g^-M, count n multiples of the true full product, and use the same uniform CRT count and independent reciprocal distinctness probability. This holds for moving M because M G L^d=o(L) and M²G exp(-L^a)=o(1). No invariant core weight is in this mass.

Apply the usual positive spectral Jensen inequality to A A^* and the unit normalization of each nonzero u_n: for every integer R>=1,

   <u_n,(AA^*)^R u_n> >= ||u_n||²
                                (||A^*u_n||²/||u_n||²)^R.

Sum in n and apply the scalar convexity again with weights proportional to ||u_n||². Inserting (1),(5) proves the fully actual root-moment necessary lower

  (1/X) Σ_(n in I) <u_n,(AA^*)^R u_n>
    >= [(L^-C prod_g ell!/(V_g^ell binom(M,ell)))]^R
                                      /(1+o(1))^(R-1).         (7)

A constant in the lower can be absorbed into L^-C. The explicit denominator form avoids falsely interpreting an o(1) as negligible after an arbitrary growing R; equivalently absorb it into a fixed constant per step. This holds for every moment order on the same finite/compressed physical Hilbert space, including the growing orders used in transference, with no need to control the CRT of a growing walk to prove the LOWER. The actual one-step CRT and positive functional calculus suffice.

This is a real floor for the original UNLABELLED physical position-root moment, not just the arbitrary ideal symmetric operator norm lower and not the row-labelled positive counterexample of R84. In particular improving that original averaged u_n-root moment to achieve a gain of smaller order than exp(-C ell H²) per step is impossible while retaining the same raw/auxiliary-ban architecture. The currently achieved exp(-c ell H²) graph precision is consistent with (7). New comparison coefficients may enlarge the left side but cannot remove its disjoint raw output for one n. Changing the graph architecture or analyzing the actual centered endpoint pairing across different positions is not ruled out.

## 5. Why a small mark-fibre projection alone does not remove the obstruction

There is a true small Hoeffding projection for the fixed-n physical fibre, but it does not commute with the normalization of the physical operator. We make that distinction explicit because it is an attractive but invalid shortcut around the symmetric nuclear lower.

At fixed n, the actual physical fibre embeds isometrically into the product reciprocal-prime space by

         f_n(p-list)=F(n)1_(actual distinct list divides n)
                            sqrt(prod_(all selected p) p),

including any half-damping in F(n) if desired. Indeed the ratio of the physical list measure prod V_g^-M to the product reciprocal list probability is the product of the prime labels. In one group D_n, the actual divisor set, has at most O(L^(1-a)) elements, so

           mu_g(D_n) << L^(1-a) exp(-L^a)

on polynomial-height physical positions. Any function supported on D_n^M has, after averaging the ell coordinates outside a chosen J-subset, squared conditional-mean norm at most mu_g(D_n)^ell times its full norm², by Cauchy in those ell coordinates. Projection onto the pure mean-zero Hoeffding component is no larger than that conditional-mean norm; summing the binom(M,J) orthogonal degree-J components gives the bound

    ||P_degree J f_n||² <= binom(M,J) mu_g(D_n)^ell ||f_n||².

Tensor across big groups (projecting one group leaves the support in the other groups unchanged), and sum in actual n. The same bound survives positional Fourier transform because that transform commutes with the fixed group-coordinate projections. This is an exponentially small true projection in the reciprocal FIBRE norm.

But the physical conjugated raw operator is not ideal reciprocal refresh. Replacing the count V_g^-ell on a target-unshared list B by its reciprocal law mu(B) prod_(p in B)p, and accounting for the isometric factors at both endpoints, gives an extra kernel multiplier

                      sqrt(P_source-unshared P_target-unshared).

Shared primes cancel in this formula. Those unshared multipliers can be enormous, and the target position changes with the actual copied product. Thus the fibre projection above does not by itself control the corresponding physical bilinear form by an ideal low-degree operator restriction. In fact (7) provides a real example where the endpoint is just mark-independent and nevertheless its averaged root moment has the positive factorial floor. Any proposed projection theorem must track the actual operator's weights/shift and not just a fibre support probability.

There is also a precise related IDEAL leakage calculation on a constant input. Let P_S be the arithmetic symmetric pure-degree-J projection in every big group, and lambda=binom(M,J)^(-G_b), G_b=#big groups. At any real frequency Theta (Mellin frequency zero suffices), the raw operator on the constant 1 symmetrizes the phase

                  phi_Theta = e(Theta prod_(g big,i<=J)p_(g,i))

over the J-subsets of the M coordinates in each group. Write Q_all for the tensor product of mean-zero projections in the J copied coordinates. The original symmetric injection (equation (1) of the arithmetic nuclear-cost note) gives exactly

           ||P_S T_raw(Theta)1||²=lambda ||Q_all phi_Theta||².

All nonraw source comparisons have a freed SOURCE coordinate absent from coefficient, displacement and target, and are independent of the final ell source coordinates, as in the original asymmetric family. With P_S on the source the surviving mean-zero coordinate kills each such comparison, for EVERY Theta, not just zero. The analogous absent target coordinate from the other block gives the adjoint version.

For a specific copied coordinate i, condition on all others and average its actual normalized reciprocal law. Orthogonality of the distinct integer frequencies Bp_i in Theta over [0,1] gives

       integral_0^1 ||E_i phi_Theta||² dTheta
                               =Σ_(p in P_g) mu_g(p)^2
                               <=max_p mu_g(p).

The E_i are commuting coordinate projections. Thus

 integral_0^1 ||Q_all phi_Theta||² dTheta
       >=1-Σ_(g big,i<=J)Σ_p mu_g(p)^2
       >=1-O(G_b J exp(-L^c)).

It follows that the full asymmetric ideal residual satisfies

    integral_0^1 ||P_S T(Theta)1||² dTheta >=lambda(1-o(1)),     (8)

and likewise for its adjoint. Markov's inequality even bounds by a vanishing small fraction the frequencies where the displayed copied-coordinate projection norm is far below one. Thus an ideal low-degree INITIAL constant vector does not stay away from the dangerous degree after a raw step. This uses the real group reciprocal probability and the actual phase multiplier. It does not bound the weighting of these frequencies by the actual positional Fourier transform of an alpha carrier; an endpoint-specific estimate for that weighting would require further information. In particular the arithmetic nuclear lower for arbitrary S functions is not turned into a lower of the signed prime correlation by (8).

## 6. Exact signed norm limitation on the actual single-pin matching

Return now to the R85 actual high-pin raw small-row region, not the unlabelled root moment. Retain its common label lambda=m Phi(N) mod Q and its positive relative deletion of vertices of row ambiguity or multiple neighboring positions. After that proved pruning the surviving true (N,lambda) raw components have at most two neighboring positions (isolated vertex or one two-position match) and at most ONE actual row m at a participating position. Distinct genuine mark lists on the same positions remain, with their exact weights. We make no assumption that the two true endpoint ordinary high profiles have become independent.

Consider the actual raw operator restricted to this true matching with whatever full ordinary profile and legitimate physical masks are retained, acting on the direct sum of its actual position/label mark fibres. A position/label source can only contribute to the unique matched target fibre. The images under the adjoint of vectors supported in DISTINCT source position/label fibres consequently have disjoint output supports. On one such source fibre the actual row alpha_m is a scalar factor common to every term (m is unique); write the vector there as alpha_m H_N,lambda where H is the literal remaining actual endpoint coefficient and its permitted phases (it may be zero, and multiple ordinary representations are allowed). Then there is the exact identity

 ||A_raw,match^* F_alpha||²
      = Σ_(N,lambda) |alpha_(m(N,lambda))|²
                    ||(A_raw,match^*) H_N,lambda||².          (9)

There is no cross-position interference in this norm, even when full ordinary slot conditions in H are retained. This holds for every choice of alpha signs obeying the same magnitudes, including the genuine centered alpha; it is just the actual matched aggregate and not an artificial diagonal approximation. For a raw block with killed source/target restrictions, the same disjoint-support reasoning applies; if imposing further masks splits the fibre, the row scalar still factors. We have not claimed a lower bound on the remaining H block norms.

Hence on this genuine high-pin **matching** a PSD norm or a nonbacktracking norm that sees only this one-source image cannot use the signed cancellations of alpha between differing positions: its exact value depends on |alpha_m|². The desired signed bilinear edge sum <F_alpha,A_raw,match G_alpha> remains potentially canceling, and direct centered-row on the actual matched pair (as in R89/R90 intermediate-band work), or a treatment before discarding the nonraw cross-position interference, is still necessary. A centered global endpoint before the R85 projection can also have interference between outputs of DIFFERENT source positions (the limitation of (1)); this is an actual available degree of freedom, not accounted by any of the positive root lowers.

Equations (7),(8),(9) are distinct: (7) is a positive exact unlabelled physical root-moment lower; (8) is constant-input ideal leakage with actual reciprocal laws; (9) is a structural sign-blindness result on the isolated real high-pin matching. None claims the sign of the surviving complete high ordinary profile pairing. A genuine new alpha-specific comparison across positions or simultaneous free ordinary products is still needed to solve the original true second-prime endpoint. The existing moving-carrier rough-neighbor result at exp(const ell H²) is entirely compatible with all three facts.
