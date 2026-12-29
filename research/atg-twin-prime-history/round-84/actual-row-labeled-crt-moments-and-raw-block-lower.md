# R84: actual row-labelled CRT moments, low-innovation strata, and a signed physical high-moment obstruction

This note treats the proposed row-labelled extension of the **actual** R83 adaptive-allocation graph. There is a positive relative CRT theorem for every fixed physical path: one representative actual row label per distinct position has its genuine prime/rough harmonic distribution at the exact common coboundary label, even with the original group damping retained. There is also a uniform bound for arbitrary partial overlaps of multiple rows at one position, according to their LCM innovations. More importantly, in the full signed row-labelled physical operator, rare literal raw blocks give an actual lower bound for its positive root moments at **every** even order, growing orders included. This rules out a relative high-moment estimate for that full extended operator, but does not rule out a signed pairing estimate for the particular true alpha vectors.

The analytic inputs are the genuine Dirichlet GRH prime progression estimate already used in R31/R52 and the original companion's path definitions and exact uniform residue-replacement proof (openai/math fixed commit 0364b3e06d1c3b91010358658966a9ae79491f15, Weighted Dilation Graphs §02, lines 84--108, 211--307). The row/mark operator expansions below are not an extrapolation of its high-moment ideal-contraction theorem.

Precision note concerning R83: its section 4 pays arbitrary fixed s-power relative accuracy for the **retained separated nonraw terms**. The original pre-Cauchy allocation Fourier truncation tail can be charged relatively by the actual v=2 mod s progression and R83 (4), with positive mass (x/s)L^C. But the original post-Cauchy fixed-log-height truncation tail, if used for the literal untruncated comparison, is only arbitrary-log-small absolutely. It remains with the physical relative residual unless a separate stronger truncation estimate is supplied. Nothing below assumes that these tails have already been paid at s^-2.

## 1. The exact row-labelled physical extension

Retain the reallocated single pin s of R83, squarefree and coprime to 6, with k=s j, 0<|j|<=L^C, original physical shift K=3k, and
\[
 Q=2|k|s,\qquad Q_s=\prod_{p\mid s}p^{v_p(Q)},\qquad Q'=Q/Q_s .
\]
We work in the strict subpower window s<=exp(L^{c_g-epsilon}), where c_g is the lower big-group exponent, and epsilon>0 fixed. Thus Q=x^{o(1)}. At p|s choose a_p=0 mod (p-1), 3a_p=1 mod p. On integers unit modulo s,
\[
 \Phi(v)=v^{-a_p}\pmod {p^{v_p(Q)}}\ (p|s),\qquad
 \Phi(v)=1\pmod {Q'} .
\]
By R83 the exact reverse e-integrality plus opposite pin is equality of the labels m'Phi(z)=mPhi(z') mod Q; this is homogeneous under the unit shared dilation. On physical positions it is the equality
\[
                    \mathcal L(n,m)=m\Phi(n)\pmod Q .        \tag{1}
\]
We retain (n,s)=1. This is the actual lifted predicate, and on nonraw patterns is the specified homogeneous comparison mask, not an assertion of literal reconstructed prime pins.

All group primes dividing K are pruned exactly as in R52/R83. In particular the pruned group palette is coprime to Q_s; on raw unit positions the original and pruned marked weights differ only by their deterministic reciprocal normalizers. Keep the same genuine pruned signed physical operator A, with its original coefficients, auxiliary exclusions and symmetrization. The raw pattern has coefficient 1, all first J slots shared, and the last ell_0 slots unshared. Throughout J,ell_0 and the ideal/probe parameters are fixed independently of x. Let M_0=J+ell_0 denote the mark-list length per group. Every physical move is n -> n+KD, with D the actual product of shared and auxiliary group primes; its adjoint moves by -KD. Its possible D have magnitude at most D_max=x^{o(1)}.

Choose actual row labels \(\mathcal R\subset[U,2U)\) among fixed-power rough integers (all prime factors >x^sigma), with U=x^u in a fixed positive polynomial range and u>sigma with a fixed margin. We may use the genuine primes in this interval, or all fixed-power rough integers there; endpoint coefficients can be zero on any unused rows. More generally a true subset with the positive row harmonic law of §2 suffices. The row extension does not presume that an arbitrary centered signed alpha is equidistributed at its nonzero support.

For each unit label lambda mod Q define the state space
\[
 (n,\mathbf p,m),\qquad (n,\mathbf p)\text{ an original physical state},
 \quad m\in\mathcal R,\quad m\mid n,\quad
 (n,s)=1,\quad \mathcal L(n,m)=\lambda .
\]
Give it the original mark-state mass \(\prod_gV_g^{-M_0}\), with counting measure also on the admissible row labels. Let \(B_\lambda\) be the operator whose transition coefficient, on this state space, is that of A between its underlying mark states. Thus the extra label equality is exact and both endpoints retain their actual divisors. Since fixed-power rough labels divide n iff they divide its original ordinary part n_*, the original invariant core can be decomposed into these m components: its designated prime and remaining ordinary coefficients stay in the corresponding endpoint function. Summing the pairings of \(B_\lambda\) over lambda is precisely the projected physical pairing with (1). The ordinary h/e slot conditions, smooth e,n size cutoffs and centered alpha are still in the original endpoint functions/separated coefficients, not newly imposed on the state space. This is the natural row-labelled extension of the original physical residual; no lower below is asserted for a further projection onto all actual ordinary-slot/e-support entries or for each additional fixed-residue-mask Fourier term.

On a polynomial-height integer n, there are at most \(C_{\sigma,\gamma}\) possible rough divisors in this row range: the total multiplicity of prime factors >x^sigma is bounded in terms of the height exponent, so the number of their divisors is bounded. On the fixed positive polynomial-height region in use, the compressed extended operators are bounded with the original absolute Schur bound times this fixed factor. One may compress to a larger fixed-ratio interval around I, containing the actual one-edge targets and all the fixed paths considered below; the one-edge lower also applies without this compression (the unrestricted row extension is bounded for each fixed x since the finite row set has at most |R| choices at any integer). This fact does not give relative block densities.

For admissible (n,m) write \(u_{n,m}\) for the vector equal to one on all original mark lists at (n,m). It is constant on those lists, as are the actual split invariant endpoint functions apart from their group-count multiplier. A row-labelled version of the original root trace would be
\[
 {\cal D}_{\lambda,R}(I)=
       \frac1X\sum_{\substack{n\in I,\ m\in\mathcal R\\
                             m\mid n,\ \mathcal L(n,m)=\lambda}}
          \langle u_{n,m},(B_\lambda B_\lambda^*)^R u_{n,m}\rangle ,
                                                               \tag{2}
\]
where I is a fixed-ratio interval at positive polynomial height X. Importantly, the vector root trace here imposes return to both n and m, but not to the initial ordered mark list, just as the original root trace did not impose return to that list. This is not the Hilbert-space trace over all ordered mark lists.

## 2. Actual row progression weights and innovation

Put \(\mu=\sum_{m\in\mathcal R}1/m\). For the true prime or full fixed-power rough choices just specified, \(\mu\asymp 1/L\). Uniformly in every reduced class b mod Q,
\[
     \sum_{\substack{m\in\mathcal R\\m=b\ (Q)}}\frac1m
       =\frac{\mu}{\varphi(Q)}(1+O_B(s^{-B}L^{-B}))             \tag{3}
\]
for each fixed B. Here and throughout L=log x. This is the actual harmonic row density, not a uniform random row assumption.

For completeness, Dirichlet GRH gives nonprincipal prime-character sums on intervals of height P with error O(sqrt(P)L^C) for polynomial-height moduli and heights. Partial summation proves (3) for prime rows, since \(\varphi(Q)=x^{o(1)}\). For rough rows the following elementary reduction suffices, even without the sharp square-root estimate for the entire product. Integers with a squared prime >x^sigma have total count O(Y x^-sigma) up to height 2Y by summing 2Y/p². For the remaining rough integers choose the unique largest prime p, write m=ap, and condition on the actual ordinary quotient a. Its range is a<=2Y/x^sigma; the p interval and the restriction p>all factors of a are exact. The nonprincipal prime estimate bounds the resulting sum by
\[
       L^C\sqrt Y\sum_{a\le 2Y/x^\sigma}a^{-1/2}
            \ll Y x^{-\sigma/2} L^C .
\]
Thus partial summation over any dyad, including \(Y\ge x^\sigma/2\), gives harmonic discrepancy x^-c L^C for a fixed c>0. Character orthogonality modulo any subpower Q gives the same absolute error in a reduced class. For the total rough harmonic mass of such dyads, summing over the largest prime with Chebyshev's upper bound gives O(1/L): the sum of reciprocals of actual allowable a is at most
\(\prod_{x^\sigma<p\le 2U}(1-1/p)^{-1}=O_{\sigma,u}(1)\).
This Euler product is bounded because the interval of logarithmic prime heights is fixed-power at both ends. On the original U dyad primes alone give the lower ~1/L. These estimates prove (3) and also the uniform upper
\[
       \sum_{\substack{a\asymp Y,\ P^-(a)>x^\sigma\\a=b\ (Q)}}1/a
                           \ll \frac1{\varphi(Q)L}             \tag{4}
\]
for every \(x^\sigma/2\le Y\le 2U\) and reduced b. An empty interval or a boundary rough dyad causes no difficulty for (4). In (3) a finite fixed-Ω or other genuine positive row subclass could instead be used if its total harmonic mass has a positive inverse-log lower and the compatible progression estimate is known; arbitrary rare signed weights are not inferred from this calculation.

Let \(\Gamma\) be a completely specified fixed-length actual group path of j_0 visits/steps (j_0 independent of x), including all endpoint permutations, patterns, active lists, auxiliary labels and forward/backward signs in the original graph. Write its physical offsets as n_i=n+K T_i, T_0=0, \(|T_i-T_j|\le 2j_0D_{\max}=x^{o(1)}\). Here the T_i are actual integers, not formal free products. Distinct physical positions correspond exactly to distinct T_i. Let d=d(\Gamma) be their number.

**Disjointness at distinct positions.** If a prime p>x^sigma divides both m_i|n_i and m_j|n_j, then p divides K(T_i-T_j). It cannot divide K (all prime factors of K are subpower), nor a nonzero T_i-T_j. Thus rows at different physical positions necessarily have disjoint prime supports, even if they are composite or have repeated factors. This is exact for fixed j_0 and the actual physical offsets. Coincidences are possible only at an identical position; one must not charge those as fresh independent rows.

**Same-position innovation.** At a previously visited offset v, let M_v be the LCM of previously selected row labels there, with initial value 1. On a new visit with m~U, define \(a=m/(m,M_v)\). Then
\[
                \mathrm{lcm}(M_v,m)=M_v a .
\]
If a>1 it is fixed-power rough and hence >=x^sigma: call this an innovation. Otherwise the new label, possibly distinct from old labels, already divides M_v. Such recombinations are real and do not create a new root modulus. At a fixed-length path the number of possible gcds g=(m,M_v) and of noninnovative labels dividing M_v is uniformly bounded: its prime-factor multiplicity is O_{j_0,\sigma}(1). For an innovative g, m=g a and its one fixed reduced class modulo Q imposes one reduced class on a. The harmonic upper (4) applies on \([U/g,2U/g)\), since an innovation requires U/g >= x^sigma/2. Consequently each innovation after fixing its class costs at most \(C/(\varphi(Q)L)\) in the incremental harmonic density \(1/a\), uniformly in the previous rows. Noninnovations have only bounded choices and make no fresh harmonic factor. This accounts for partial overlaps; counting every distinct row label as a fresh independent modulus would be false.

In particular when exactly one row is chosen per distinct position, discarding pairs with a shared prime is negligible even in the reduced-class law (3). With finitely many previously chosen rows, each of their O(1) primes p>x^sigma costs, in a new reduced row class,
\[
             \sum_{\substack{m\asymp U,\ m=b\ (Q)\\p\mid m}}1/m
                    \ll 1/(pQ)+1/U .
\]
Relative to \(\mu/\varphi(Q)\asymp1/(Q L)\) up to logarithms, this is power-small, since Q=x^{o(1)}. This elementary exclusion works for actual primes and rough integers before using their GRH harmonic main term.

## 3. Relative true root-path comparison, including the original damping

For a fixed path \(\Gamma\) define \(G_\Gamma\) as the expectation under independent uniform group-prime residues of its original nonnegative active-and-damping factor. Explicitly this is the expectation of
\[
      \prod_i\Bigl(\prod_{p\in\Lambda_i}{\bf1}_{n+K T_i=0\ (p)}
             q_i^{\#\{p\text{ group}:p\notin\Lambda_i,\
                                         n+K T_i=0\ (p)\}}\Bigr),
\]
with exactly the original endpoint/interior q_i, including the endpoint factors as appropriate. The independent auxiliary probabilities, coefficients K_nu, symmetrizing probabilities and group normalizers are not in G_\Gamma; they are the same path-constant multipliers as in the original expansion. We may set q=0 in its established exact-count interpretation, or use the fixed positive damping. Group-incompatible paths contribute zero to both laws.

Assume a strict modulus-capacity margin for these fixed paths:
\[
                              U^{j_0+1}\le X x^{-\eta}         \tag{5}
\]
with eta>0 fixed. The original group moduli of all active primes are x^{o(1)}. For any selection of actual row labels whose common physical label is lambda, all their LCM moduli at distinct offsets must be coprime by §2. Retain only this compatible event. Fix also \(v=n\bmod Q_s\) in its unit group. Then (1) determines every row class exactly:
\[
                         m_i=\lambda\Phi(v+KT_i)^{-1}\pmod Q .
                                                               \tag{6}
\]
Within one offset these classes agree, even at repetitions. Only the residue n mod Q_s is needed (Phi is 1 modulo Q'). For comparison, without fixing lambda, specifying \(b=n\bmod s\) and m_0 determines the other classes through
\(m_i/m_0=1+k T_i/b\) at p|s modulo its local Q_s component, and 1 modulo Q'. This follows by the same first-order p-adic identity as R83. The fixed-lambda version (6) is more useful because it supplies the root class as well.

The integer root congruences consist of n=v mod Q_s, n=-K T_i mod every selected row modulus (or its LCM at that offset), and the original compatible active group congruence. The Q_s, distinct-offset LCMs and group primes are pairwise coprime. Thus they have their exact joint CRT density
\[
                 \frac{1}{Q_s\prod_{\text{offset }i}M_i}
                      \times(\hbox{original active density}) .
\]
The same factor multiplies the **full original damping expectation** with a relative error smaller than any prescribed fixed inverse power of s and L. This can be verified directly using the original companion §02 uniform residue replacement, rather than assuming that it conditions on a polynomial-sized row modulus for free:

After factoring the deterministic active-prime damping, use the original bounded variables \(X_p\in[0,1]\) for unselected group primes collating the offsets. Their independent total mean is O_{j_0}(T)=O_{j_0}(log L). Truncate their elementary-symmetric omission expansion at consecutive degrees of order \(C_{B,j_0}(\log(2s)+\log L)\). The positive Bonferroni gap is then at most \((e\sum E X_p/h)^h\), and the independent product is >=exp(-O_{j_0}(T)); choosing C sufficiently large makes the relative gap O(s^-B L^-B). Each monomial adds at most h distinct group primes to the CRT. Their moduli and the number of terms are exp(O(h L^{d_g}+h log(h+2)))=x^{o(1)}, because the big-group upper exponent d_g<0.47 and \(\log s\le L^{c_g-\epsilon}\), with c_g<d_g. Including the active group product, Q_s and all row LCMs, (5) leaves a fixed power of x for all these CRT counts relative to X. The total absolute rounding error is x^{-gamma+o(1)} if X=x^gamma up to fixed powers, hence fixed-power-small relative to the main CRT density times the independent nonactive damping product. Deterministic damping factors are factored out from both sides, also when they vanish at q=0. Thus, uniformly for every compatible fixed row assignment and root residue, its actual root average equals
\[
                \frac{G_\Gamma}{Q_s\prod_i M_i}
                       (1+O_B(s^{-B}L^{-B})).                 \tag{7}
\]
No independence of the actual row choices and group marks beyond this explicit CRT has been presumed. The larger Bonferroni truncation is used only for fixed-length paths; the original high-length estimate is not extrapolated.

### 3a. An exact representative-row relative moment

Choose a single actual row m for each distinct physical offset, reused on every visit to that offset. Assign these rows their fixed-label restrictions (6); all labels at different offsets are pairwise coprime. By (3) and the coprimality exclusion of §2, summing the product of reciprocal representative weights over that assignment equals
\((\mu/\varphi Q)^d(1+O_B(s^{-B}L^{-B}))\), uniformly in v and the fixed actual path. Summing (7) over v unit modulo Q_s supplies \(\varphi(Q_s)/Q_s=\varphi(s)/s\). Hence its actual root average with one representative row per distinct offset has the relative formula
\[
 \boxed{\quad
    G_\Gamma\,\frac{\varphi(s)}s
                   \left(\frac{\mu}{\varphi(Q)}\right)^d
                   (1+O_B(s^{-B}L^{-B}))
       \quad}                                                   \tag{8}
\]
for every fixed common label lambda. Summing over lambda instead gives
\(G_\Gamma\,(\varphi(s)/s)\mu^d/\varphi(Q)^{d-1}\) with the same relative precision. All group path weights here are the original ones, and the relative error is uniform in the label and in the actual path offsets, including signed shifts.

One may sum (8) with the **signed** original path-constant coefficients within each fixed d stratum. Indeed the sum of their absolute independent group masses is at most L^{C_{j_0}}, as in the original absolute Schur proof; alternatively for fixed length this follows by partitioning repeated group-prime slots into equality patterns, using at most one reciprocal cost per distinct active label, and the actual auxiliary reciprocal laws for the other labels, with constant cost per group. Thus the original signed group path expression restricted to d distinct physical positions is multiplied by the factor in (8), with an arbitrarily inverse-s/log relative additive error in that stratum. This is a genuine signed **calibration**, not a bound asserting that the restricted group signed expression vanishes or contracts. The original ideal theorem bounds a full moment, not separately its d-restricted signed coefficients.

### 3b. Arbitrary composite row overlaps at repeated offsets

For an arbitrary row-labelled path use the LCM innovations of §2. Denote the number of innovations (including the first row at every new position) by I_0. Then \(d\le I_0\le j_0+1\) and the product of LCMs is the product of the innovative quotients a. In chronological order, once the previous rows are given, each innovative gcd has boundedly many possibilities and the next quotient has the class and harmonic upper (4). Noninnovative choices are bounded in number. Enforce row re-use at the final root if required by the moment; dropping that constraint for an upper bound is harmless. Applying (7), summing these sequential harmonic upper bounds, then summing over the bounded choice of innovation patterns and over the original group path absolute masses yields
\[
 \text{absolute root mass in innovation stratum } I_0
       \ll L^{C_{j_0}}(\varphi(Q)L)^{-I_0}
          \quad(\lambda\hbox{ fixed}).                         \tag{9}
\]
For all labels combined the bound is \(L^{C_{j_0}}L^{-I_0}\varphi(Q)^{-(I_0-1)}\). Constants include the fixed positive-rough row exponents and the original coefficient bounds. This is an upper on actual physical row assignments, not a replacement of every m by an independent draw. Unlike (8), it is not an exact signed factorization for arbitrary recombinations.

In a closed even path of length 2R, there are at most 2R distinct positions (the last is the first), and only d-1 new representative row classes after the root class if the common label is summed. Repeated visits with no innovation cannot be paid anew. An even alternating backtrack between two physical positions has d=2, I_0=2 when it reuses the two actual rows. This cannot be deleted as a synthetic degeneracy. The next section proves a stronger lower bound directly for the full signed operator.

## 4. Actual signed row-labelled moment lower: raw-block immunity

The physical residual operator A includes signed nonraw comparisons. Its entries on certain true raw blocks are immune to those signs, because of the **actual auxiliary-label exclusion** in the source physical operator definition. This produces a lower bound even for the full \(B_\lambda B_\lambda^*\) moment, not just for the termwise absolute expansion.

Construct a raw move as follows. In each pruned group choose J distinct shared primes (their product over all groups is D), and two disjoint sets of ell_0 further distinct primes, disjoint also from the shared set. They are intended to be exactly the remaining active labels at n and n'=n+KD. Require that the group divisors at each endpoint are precisely their specified M_0 labels. This exact event is compatible:
* Shared primes divide D and hence both endpoints.
* A nonshared chosen prime does not divide KD (pruned palette, disjoint from D); so requiring it at its own endpoint automatically excludes it at the opposite endpoint.
* Every other group prime does not divide KD and one bans the two distinct endpoint residues.

Writing A_act for the product of the J+2ell_0 chosen primes per group, the independent group probability of this exact event is
\[
             G_{\rm exact}= A_{\rm act}^{-1}
                          \prod_{p\text{ unchosen group}}(1-2/p)
                            \gg L^{-C}/A_{\rm act}.           \tag{10}
\]
This is the same type of true integer avoidance event as the original damping, and the relative CRT proof (7) applies to it: it uses the two nonactive residues with coefficient 1 in the bounded-prime omission expansion. Nothing is inferred about actual ordinary-slot density from this mark event.

Use the actual two representative rows m|n, m'|n' of §2, with their common fixed label lambda. Only the two-row capacity margin \(U^2\le Xx^{-\eta}\) is needed. Since K D is subpower, n' is nearby relative to X; one can restrict n to a slightly shorter fixed-ratio interval so that both endpoints remain in the positive polynomial-height region. Formula (8), with (10), counts the genuine root, group label and row tuples with this event. Summing the reciprocal products A_act^{-1} over the actual distinct shared and two extra lists costs at most a fixed-log **loss** for a lower bound: in each group the sum is \(V_g^{J+2\ell_0}(1-o(1))\), since all collision probabilities under reciprocal draws are at most O_{J,\ell_0}(1/p_min) and V_g is bounded below. Therefore there are
\[
                       \gg X L^{-C}/\varphi(Q)^2              \tag{11}
\]
such tuples for every lambda. The factor \(\varphi(s)/s\) and \(\mu^2\asymp L^{-2}\) of (8) have been included in L^-C.

There are at most L^C tuples per distinct root (n,m) with this exact-count condition. Indeed at n the original group divisor sets have exactly M_0 elements each; D must use J of these per group, and the choices of D and its ordering number at most a fixed constant per group, hence L^C overall. Each D determines n'; its extra mark labels/orders again have at most L^C choices by exact counts, and the number of rough rows m' dividing n' is uniformly bounded. Thus (11), after changing its fixed C, counts distinct genuine roots (n,m) that admit at least one such raw edge with the same fixed label.

At one such root, fix its target row m', target physical position n' and a target mark list containing every prime factor of the actual D. No nonraw comparison can contribute to this entry of \(B_\lambda^*u_{n,m}\), **regardless of the source mark list**. Indeed the move n→n' fixes the positive integer D uniquely because K is known and nonzero. Every nonraw pattern has at least one auxiliary free label in that D, and the source physical definition forbids each auxiliary free label from **both** endpoint lists. Unique factorization forces such a label to be one of the primes dividing the specified D, all of which belong to the chosen target list. So every nonraw summand into that particular target state is zero. At least one raw summand is present from the specified source list. All contributing raw entries have the same phase \(D^{i\zeta}\) and positive real factors; in the adjoint they have its conjugate. These are exact statements about the signed physical operator, not about an abstract graph with the same degrees. The label equality is already imposed by the true row choices.

Both endpoints have exact mark counts, so the original endpoint damping is 1 (also at exact-count q=0). The raw coefficient is 1, and all list probabilities, group normalizers and symmetrization averages have fixed-log cost. The target state mass is \(\prod_g V_g^{-M_0}\), and its raw contribution to \(B_\lambda^*u_{n,m}\) has modulus >=L^-C. Consequently
\[
                \|B_\lambda^*u_{n,m}\|^2\ge L^{-C},
                \qquad \|u_{n,m}\|^2\le L^C .                \tag{12}
\]
For the second bound the exact-count source mark lists number \((M_0!)^{\#g}=L^{O(1)}\), with the same true state masses. Constants depend on fixed mark/ideal parameters, but not on s,lambda,or the moment order.

The full \(P_\lambda=B_\lambda B_\lambda^*\) is positive semidefinite, with the complete original signed comparisons included. Spectral Jensen applied to the probability spectral measure of \(u_{n,m}/\|u_{n,m}\|\) gives **at every integer R>=1**
\[
  \langle u_{n,m},P_\lambda^R u_{n,m}\rangle
       \ge \frac{\langle u_{n,m},P_\lambda u_{n,m}\rangle^R}
                   {\|u_{n,m}\|^{2R-2}}
       \ge L^{-C_1 R}.                                        \tag{13}
\]
There is no assumption that other paths in this moment have nonnegative signs. Positivity of the full \(BB^*\) gives the lower from the immune target entry. Combining (11)--(13) yields the main obstruction
\[
 \boxed{\displaystyle
   {\cal D}_{\lambda,R}(I)\gg
              \frac{L^{-C_2R-C_3}}{\varphi(Q)^2},\qquad
   \sum_\lambda{\cal D}_{\lambda,R}(I)\gg
              \frac{L^{-C_2R-C_3}}{\varphi(Q)} .}              \tag{14}
\]
This lower is uniform in actual lambda. It holds even with **growing** R, for example the original R=ceil(L^0.52): the only CRT used to obtain (11) is a single raw move with two rows, not the growing-moment path CRT. The operator's J, probe parameters and other fixed data must be chosen before x as in the original argument. Formula (13) explains the explicit linear-in-R log exponent. It is not an appeal to the independent ideal model at growing row-modulus complexity. The lower concerns the original physical operator before any extra projection onto complete ordinary-slot h/e support or signed alpha directions, exactly the operator to which the proposed unmodified row-labelled root-moment approach would apply.

In particular if s, and hence phi(Q), grow beyond every fixed log power and R>=2, a proposed relative fixed-log-accuracy root bound of size phi(Q)^(-2R) (per-root mass up to any fixed log power per R) is false for the full actual row-labelled operator. The ratio of the lower (14) to such a bound has log-size factor phi(Q)^(2R-2), which dominates the fixed powers of L per R. The same conclusion for the aggregate trace is even stronger. This does not contradict the original absolute Markov/spectral moment estimate: (14) has only phi(Q)^-2 per label and its constants include the capacity/probe parameters on which absolute precision depends. Nor is it a lower bound for the particular signed alpha pairing. The lower comes from literal roots supporting a raw edge followed by the PSD inequality; its physical rarity is at the relevant pin scale. One cannot presume such directions have small alpha projection, or delete them as a negligible absolute sparse set at that relative scale, without a new argument.

## 5. Exact comparison with the required pairing budget

R83 after its natural reallocation has Q=2s²|j|, with j of fixed logarithmic-power height. Its needed signed harmonic physical residual is s^-2 with arbitrary extra logs, equivalently phi(Q)^-1 with the fixed-log factors accounted. The original root-trace-to-pairing argument would achieve this if its positive moment gained this reciprocal conductor at **each** row-labelled step. Formula (14) shows that such a uniform positive root moment estimate is impossible for the full natural extension \(B_\lambda\), even if the group trace could be transferred at all heights.

There is also an independent fixed-length capacity issue. The representative CRT result (8) and innovation upper (9) hold under (5). Even ignoring the actual low-innovation lower, a closed 2R-step representative trace has at most 2R distinct positions and at most 2R-1 new row classes after the root, so its aggregate reciprocal factor is no better than phi(Q)^(-2R+1) in that optimistic counting. A per-common-label restriction does give one extra factor at the root in (8), but only in the global interval root average with the capacity margin, not uniformly in every short physical coset block.

In the exact original pairing proof, split into blocks in the integer coset modulo |K| of length O(D_max) in coset index, as in R52. For the proposed extended space use the block PSD matrix with root vectors \(u_{n,m}\). At a fixed label and block B, its trace \(d_{B,\lambda}\) gives the elementary Holder bound
\[
 |\langle f_{B,\lambda},B_\lambda g_{B,\lambda}\rangle|
 \le\|g_{B,\lambda}\|\|f_{B,\lambda}\|^{1-1/R}
    \Bigl(d_{B,\lambda}\sum_{n,m}|f_{B,\lambda}(n,m)|^2\Bigr)^{1/(2R)} .
\]
Summing by Holder uses aggregate true endpoint squared norms and root trace. With the old pointwise endpoint envelope exp(O(sqrt L)) and boundedly many rough row labels per position, it incurs \((D_{\max}\exp(O(\sqrt L)))^{1/(2R)}\); even the above optimistic aggregate phi(Q)^(-2R+1) would also leave phi(Q)^{1/(2R)}. Fixed R cannot absorb these into arbitrary log precision in the superlog regime. The original growing R was chosen to absorb the physical block length/envelope. But \(U\ge x^{b_*}\) of fixed positive height then prevents imposing U^{2R+1}<=Xx^-eta for the all-row CRT. Thus the fixed-length calibration is not the original growing-length graph proof with better constants. Even a hypothetical solution of that modulus issue would leave the actual normalized moment lower (14).

The positive relative theorem (8) and innovation bounds (9) are on genuine arithmetic configurations and may be useful for specialized cross estimates. The signed obstruction (14) says specifically that the **whole row-labelled positive root trace** is the wrong unmodified object for arbitrary-relative conductor cancellation; a method would have to exploit the centered actual row coefficients, alter the positive norm by an additional proved structure, or cancel the literal sparse raw block contribution in a signed comparison. We have not done so. The relative physical pairing of R83, the untruncated post-Cauchy tails, and the twin-prime lower bound remain open.

