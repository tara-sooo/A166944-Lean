# R81: global nonsquare coefficient, standard higher-dimensional sieve, and positive parity dual

R80 gives a strict nonsquare improvement on a restricted conductor block but not on all primes. Here we test the standard higher-dimensional sieve on the actual conditional GRH level, and prove a global positive dual obstruction adapted to the W-rough conditional model. The dual works also for distinct row-labelled prime pins. It gives a gap between the lower bound for an arbitrary paid positive polynomial and the square upper in dimension two. No actual prime-state lower is inferred from the dual.

## 1. DHR at the true conditional level does not improve the global coefficient

Use the R79/R80 actual conditional prime base M (the genuine free ordinary slot under full profiles, or the first true row prime), with its subpower low masks, and strict paid GRH level D=x^delta, delta below its available margin. The generic combined high pin density for the two remaining row forms is

    g(p)=2/(p-1), p>W=exp(sqrt(log x)),

with the same nonzero slope/collision exceptional primes omitted. Their reciprocal sum is negligible. The dimension-two upper-sieve local product to z=x^b is

    V_g(z)=prod_(W<p<=z, retained)(1-g(p))
          =(1+o(1)) (log W/log z)^2.

The usual sieve dimension condition is satisfied uniformly: the local product quotient is bounded by the corresponding dimension-two Mertens ratio (with its standard fixed O(1/log w) error); omitting exceptional primes only decreases this quotient, and setting g=0 below W also preserves the upper condition. The polynomial logarithmic level and divisor-weighted remainder of the DHR upper theorem fit the R79 conditional positive prime progressions for every fixed strict delta: squarefree d<=D, with the fixed-power divisor weight, costs x^(delta+o(1)) class/error terms beyond the already paid subpower low masks, and the GRH power margin dominates. This is still the true conditional base, not a new distribution statement on all prime pairs.

For comparison take the DHR upper function F_2(s), s=log D/log z. Its precise definition is the one quoted in Franze–Kao, *Almost-prime values of reducible polynomials at prime arguments*, arXiv:1812.11280v1, §4 equations (19)-(25), https://arxiv.org/pdf/1812.11280, using Diamond–Halberstam's higher-dimensional sieve Theorem 9.1. For s<=alpha_2 it equals 1/sigma_2(s), where the Ankeny–Onishi function solves

    sigma_2(s)/s^2 = 1/(8 e^(2 gamma_E))  (0<s<=2),
    (s^-2 sigma_2(s))' = -2 s^-3 sigma_2(s-2)  (s>2).

For s>alpha_2 the coupled DHR upper equation is

    (s^2 F_2(s))'=2s f_2(s-1),

with f_2>=0. The positivity and conventions are the standard DHR ones, not a use of the lower sieve below its sifting limit; the initial Ankeny–Onishi equation with these signs and normalization is displayed explicitly in J. W. Porter, *Some numerical results in the Selberg sieve method*, Acta Arith. 20 (1972), first page, https://matwbn.icm.edu.pl/ksiazki/aa/aa20/aa2047.pdf (also compare Iwaniec, *Rosser's sieve*, Acta Arith. 36 (1980), §2.3). The quantity s^2 F_2(s) is therefore constant 8 e^(2 gamma_E) on 0<s<=2, nondecreasing up to alpha_2 by the initial equation and nondecreasing thereafter by the coupled equation. For the use of the DHR theorem itself take z<=D, i.e. s>=1; no s<1 theorem is required here.

The DHR upper for the true-prime predicate (which survives any such cutoff below the row heights) has positive main M V_g(z) F_2(s). Relative to M/(V(W)L)^2, L=log x, its leading coefficient is

    e^(-2 gamma_E) b^-2 F_2(s)
      = e^(-2 gamma_E) delta^-2 s^2 F_2(s)
      >= 8/delta^2.                                 (1)

This is EXACTLY the leading coefficient of the ordinary optimal square at R=sqrt D from R80. A dimension-two beta-sieve which improves a Selberg bound at some LARGE s is not thereby an improvement at the globally normalized true-prime scale. The s^2 normalization and the initial branch matter. This checks a real standard nonsquare candidate, using its precise local density and actual progression budget. For dimension one the analogous standard linear sieve initial F_1(s)=2e^gamma_E/s and delay equation give the same conclusion with coefficient 2/delta.

No general theorem that (1) is globally optimal among all nonsquare polynomials is claimed. Indeed Maynard, *Counting primes* (ICM 2022 Fields lecture, https://www.mathunion.org/fileadmin/IMU/Prizes/Fields/2022/jm.pdf, discussion of higher-dimensional optimality near p.10) explicitly distinguishes the classical 2^k k! upper coefficient from the 2^k parity obstruction and the unresolved optimality for higher dimensions. This is the same constant-scale distinction after the present level normalization. The following sections establish a concrete dual version adapted to this W-rough conditional local problem.

## 2. A positive parity dual matching the actual high pin moments to stretched-exponential accuracy

This is a countermodel for the information supplied by the paid local moments, NOT a distribution of the actual conditional prime rows. We will use ordinary auxiliary integers, weighted positively, and match all squarefree high-product moments d<=D with a uniform error small enough for the usual bounded/divisor-bounded sieve coefficients.

Fix a positive epsilon, set Y=D^(1+epsilon), and let n run over [1,Y]. Denote by n_> the complete prime-power part supported on primes >W. Let lambda be Liouville and choose the nonnegative weight

    a(n)=1-lambda(n_>)    (0 or 2),    A=sum_(n<=Y) a(n).

Unlike the ordinary parity example, parity here ignores every SMALL prime <=W. This retains the exact W-rough harmonic normalization even though the auxiliary integers themselves may have small factors.

We claim uniformly for T>=Y/D,

    sum_(n<=T) lambda(n_>) << T exp(-c_epsilon,delta sqrt L).  (2)

Here is an elementary convolution proof using the external RH specialization of #384 for ordinary Liouville cancellation (classical bounds also suffice). Put f(n)=lambda(n_>) and define multiplicatively v_W by v_W(p^j)=2 for j>=1,p<=W; v_W(p^j)=0 for j>=1,p>W. Then f=lambda*v_W exactly, including all powers. Standard RH Perron on zeta(2s)/zeta(s) gives sum_(n<=T)lambda(n)<<_eta T^(1/2+eta) for fixed eta>0. Split the convolution at a=T^1/2. On the small side this estimate costs T^(1-c_0) sum v_W(a)/a (take e.g. eta<1/4). The full harmonic product is prod_(p<=W)(1+2/(p-1))<< (log W)^2. On the large side use the trivial |lambda|<=1 and Rankin at sigma=1/log W:

    sum_(a>T^1/2) v_W(a)/a
      <= exp(-log T/(2log W))
               prod_(p<=W)(1+2/(p^(1-sigma)-1))
      << (log W)^2 exp(-log T/(2log W)).

The product perturbation is bounded: the sum over p<=W of (p^sigma-1)/p is O(1) by the standard reciprocal-log prime sum. Since log T>=epsilon delta L, both bounds prove (2). This uses only ordinary one-variable Liouville cancellation, not a shifted Liouville theorem. In particular A=Y(1+O(eta_L)) with eta_L=exp(-c sqrt L), reducing c if necessary.

For EVERY squarefree d<=D with all primes >W, complete multiplicativity of f gives the exact divisor sum

    sum_(d|n,n<=Y) a(n)
         = floor(Y/d) - lambda(d) sum_(m<=Y/d) f(m).

By (2), under the normalized auxiliary measure this is

    Pr(d|n)=(1+O(eta_L))/d.                            (3)

The rounding 1 is power-small relative to Y/d. The uniform constant may depend on epsilon,delta fixed before x. Formula (3) is not exact moment equality; the error is explicitly paid below.

The same measure has a large all-zero state for every observed high prime p<=D. Indeed take n=a q with a W-smooth, a<=D^(epsilon/2), and q a true prime >D up to Y/a. These representations are unique and have f(n)=-1, hence weight 2. They contain no prime in (W,D]. The lower limit >D removes only a power-small relative portion of the prime interval, uniformly for the displayed a. PNT and log(Y/a)<=log Y give

    Pr(no high prime p<=D)
       >= (2-o(1))/log Y *
              sum_(a<=D^(epsilon/2), P^+(a)<=W) 1/a
       = (2-o(1))/(V(W) log Y).                     (4)

The last equality follows from the full W-smooth Euler product and exactly the same reciprocal Rankin estimate without v_W, whose tail is exp(-c sqrt L) relative. One may retain only these a q rows for this lower; no brittle assertion about all zero states is needed. This is why parity on n_>, not on the whole n, is essential: parity of the small a does not reduce the factor 2.

### Exact matching of the small local correction and two colors

For dimension two take two independent copies of this auxiliary distribution. At a given retained p their unadjusted indicators Z_1,Z_2 have local reference independent Bernoulli 1/p, and their two-copy moments for all products d<=D are given by (3). Apply an independent local stochastic channel at each such p as follows. The states 10 and 01 are retained; state 11 is converted to 10 or 01 with equal probabilities; state 00 is converted to each of 10 and 01 with probability a_p, otherwise remains 00, where a_p is the unique choice making the target single-color probabilities 1/(p-1). Since the reference single-color mass after dissolving 11 is 1/p-1/(2p^2), we take

    a_p = [1/(p-1)-1/p+1/(2p^2)]/(1-1/p)^2
             = O(p^-2), positive.

For p>W this defines a valid conditional probability, with 2a_p<1. The *reference* law after the channel is exactly the desired mutually exclusive color law: probabilities 1/(p-1) for each color, 1-2/(p-1) for neither, zero for both. This sharpens merely adjusting the union g_0=2/p-1/p^2 to 2/(p-1).

Under the actual parity auxiliary measure the joint colored inclusion moments of any product d<=D have uniform relative error O(eta_L) compared to these reference values. To see this, the probability of output color 1 conditional on the two inputs is the multilinear polynomial

    a_p+(1-a_p)Z_1-a_p Z_2+(a_p-1/2)Z_1 Z_2

(and the exchanged expression for color 2). The sum of the absolute coefficient-weighted reference expectations is 1/p+O(1/p^2). In expanding a tested product of color conditions, the prime products in EACH independent input are divisors of d, so (3) applies. The total absolute error is O(eta_L) times the product of these absolute local sums, which equals the target joint moment times 1+o(1) uniformly (all primes exceed W and d<=D). Repeated same-color conditions are Boolean, and the presence of both opposite colors at one prime is identically zero by the channel and the actual nonexception root geometry alike. For the union X_p, color1+color2, summing the corresponding joint moments gives

    E_dual prod_(p|d) X_p =
            g(d)(1+O(eta_L)),  d<=D,                 (5)

with the exact physical generic g(p)=2/(p-1). The same relative error assertion was just proved for the separated row-label moments, not only (5).

If both auxiliary copies have no observed prime dividing them, the channel introduces no color with probability prod_p(1-2a_p)=1-o(1). Exceptional primes may simply be unobserved, which can only increase the zero probability. Thus (4) gives for this positive dual

    Pr_dual(all observed high colors zero)
       >= (4-o(1))/(V(W)^2 log^2 Y)
       = (4-o(1))/((1+epsilon)^2 V(W)^2 log^2 D).    (6)

For dimension one use the single auxiliary copy and add a rare independent flip of an absent prime to adjust 1/p to 1/(p-1); its probability (g-1/p)/(1-1/p)=O(p^-2). The identical argument gives the corresponding coefficient 2/(1+epsilon).

## 3. Consequence for positive divisor polynomials, with an explicit coefficient budget

Let U be any pointwise nonnegative upper polynomial for the zero state on the full retained Boolean/colored CRT cube, with monomial products d<=D and ordinary conditional-moment main. In dimension two we allow separate row-labelled primes as in §2, not just their union. Assume its absolute harmonic coefficient norm

    sum_monoms |lambda_mon| g(mon) <= L^C

for a fixed C (more generally <=exp(o(sqrt L))). Here g(mon) is the exact reference moment, including zero for contradictory local color conditions. Standard bounded or fixed divisor-moment coefficients fit this budget (sum_{d<=D} tau(d)^C 2^omega(d)/d is a fixed power of L; summing the two labels can be absorbed in the corresponding fixed divisor weight). For all such polynomials, (5) implies the difference between their independent-reference expectation and their positive parity-dual expectation is negligible relative to 1/(V(W)^2 log^2 D). Since U>=1 on the zero state and is nonnegative elsewhere, (6) gives

    E_reference U >= (4-o(1))/((1+epsilon)^2 V(W)^2 log^2 D).

Let epsilon decrease AFTER the asymptotic, or choose a fixed sufficiently small epsilon for any proposed strict improvement below 4. Thus the dimension-two leading constant for this paid nonnegative full-cube moment method is at least 4/delta^2 in the conditional normalization M/(L V(W))^2. The conventional square gives 8/delta^2, and §1 shows the standard DHR cutoff selection also cannot improve that 8. The genuine remaining constant interval for arbitrary such positive polynomials is [4,8], not an established solution at either endpoint. In dimension one this argument gives 2/delta exactly at the supported-square leading bound, for the same moment/positivity scope.

This is an obstruction for the leading CONDITIONAL MOMENT MAIN. On the actual conditional prime base the available GRH progression data permit those moment bounds with errors controlled for the usual paid coefficients (R79/R80), but they do not force the positive dual distribution to be the actual distribution. In particular (6) is NOT an actual row-count lower, not even under GRH. A pointwise cut exploiting actual height/affine restrictions outside the full local cube, an enormous coefficient norm beyond the paid error, or an independent actual signed/analytic input is not covered by this dual. Neither does it decide whether a true nonsquare method can improve the constant 8 to some value between 4 and 8. The target small relative covariance excess of R77 is smaller still; reinterpreting 4 as a true prime lower would be incorrect.

## 4. Exact finite LP dual companion, with no approximate moments

There is also a simple exact positive dual for the finite local problem. It is weaker quantitatively but does not require Liouville or an error-compatible coefficient budget.

Let the finite set of retained primes be W<p<=D, and introduce variables pi_S>=0 for all their subsets S. Impose sum pi_S=1 and for every squarefree d<=D the exact inclusion constraint sum_{S containing all primes of d} pi_S=g(d). The primal minimum over all polynomial upper bounds of the zero state on this full finite cube is, by ordinary finite LP duality, the maximum pi_empty among these positive laws. This finite LP is feasible (the original independent Bernoulli model). Here is an explicit feasible law.

* At p<=D^(1/3), use independent Bernoulli g(p).
* On D^(1/3)<p<=sqrt D, let Lambda=sum g(p)=nu log(3/2)+o(1)<1 for nu=1,2. Choose ONLY configurations with at most two labels, giving pair {p,q} mass g(p)g(q), singleton {p} mass g(p)(1-Lambda+g(p)), and empty mass 1-Lambda+sum_{p<q}g(p)g(q). These are nonnegative, sum to one, and their first and second inclusion probabilities are EXACTLY g(p),g(p)g(q).
* At p>sqrt D, set X_p=1_(T<=g(p)) for one common uniform T. This gives exact individual probabilities g(p) and empty state mass 1-max g(p)=1-o(1).

Take these three laws independently. Every allowed squarefree d<=D contains at most two middle-band primes and at most one high-band prime, so every required mixed inclusion moment is exactly the correct product. For row labels choose a uniformly random color independently for every active p (at nu=2), matching all same-color and exclusive-color moments exactly. This extension is literal and preserves the empty state.

For nu=2 this exact dual has

    pi_empty =
        (1+o(1)) (log W/log(D^(1/3)))^2
                  * (1-Lambda+Lambda^2/2)
      = (1+o(1)) [9 e^(-2 gamma_E)(1-Lambda+Lambda^2/2)]
                                      /(V(W)^2 log^2 D),

with Lambda->2 log(3/2). Thus even exact moment constraints, without any coefficient restrictions, admit a nontrivial larger zero atom than the full independent product would suggest (high singletons can be perfectly correlated because no pair is tested). The numerical coefficient here is about 1.47, weaker than the approximate parity dual's limiting 4. This construction can be extended to even higher-order middle blocks D^(1/(j+1))<p<=D^(1/j) when their total harmonic mass is <=1: assign mass to sets of size <=j by alternating completion to the prescribed inclusion moments and use nonnegativity of decreasing elementary sums. We do not claim such blockwise extensions solve the global LP or reach coefficient 8; the explicit three-block feasible dual already suffices as an exact example.

The gap between the exact dual, the error-compatible parity dual, and the pure-square upper is explicitly identified. A globally improving admissible nonsquare support in the remaining range would be real new progress; a local block improvement (R80) or a choice of standard DHR cutoff is not such a construction. In the actual full A, a breakthrough may instead require the correlated true-prime comparison beyond these conditional local moments. No twin-prime lower or new full-A prime-atom comparison is obtained.

Sources and scope: primary DHR initial equations as invoked by Franze–Kao arXiv:1812.11280v1 §4; Porter, Some numerical results in the Selberg sieve method, Acta Arith. 20 (1972), initial Ankeny–Onishi differential equation; Iwaniec, Rosser's sieve, Acta Arith. 36 (1980), §2.3; Maynard ICM2022 Counting primes discussion of dimensional optimality. External ordinary RH specialization of #384 is used only for the one-variable Liouville bound in (2); no shifted Liouville correlation is needed. All dual constructions are ordinary arithmetic or finite probability, not assertions about the actual joint prime distribution. Paper-level result.
