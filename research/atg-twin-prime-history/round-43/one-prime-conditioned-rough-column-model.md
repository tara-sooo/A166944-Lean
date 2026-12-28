# A true one-prime endpoint has the same conditional rough-column Euler ratio

R43. This is a relative calculation on the same genuine fixed-column arithmetic of R42, under Dirichlet GRH and a stronger free-interval margin. It evaluates one true prime endpoint together with the other rough endpoint and the enlarged rough e condition. It identifies exactly the residual two-prime term for a prime-versus-rough discrepancy. The actual I_gamma-versus-rough discrepancy used in the lower compact middle contains composite terms as well; no prime-pair theorem or complete signed Type II estimate follows.

## 1. Actual common affine forms and GRH margin

Use the same actual positive column enlargement of R42, retaining the divisor mask d squarefree coprime 6. Fix compatible h,h',n,k,d satisfying

    h' - h = k n,     d|k,    (n,2hh'd)=1,    (d,h)=1.

Here n~V can be a true prime or the legitimately enlarged small-power rough n. Reconstructed e, m, m' have the exact common parameter

    e=e_0+nd t,       m=m_0+2hd t,       m'=m'_0+2h'd t,

where the starting constants satisfy mn=2eh+1, m'n=2eh'+1 and both d masks identically. All arithmetic conditions are retained on this same t. Let A=2hd, A'=2h'd. Then gcd(m_0,A)=1 and gcd(m'_0,A')=1: the original equations give unit residues at 2h and 2h', and the d masks give unit residues at every prime dividing d. The pairwise affine determinants are respectively d,d,2kd up to sign. Both m,m' lie in the original row dyad of size U, since h,h'~x/E' in the actual column dyad.

The nominal free t length T is comparable to E'/(Vd), also to U/A and U/A' up to fixed constants. Assume

    T >= U^(1/2) x^c                                             (1)

for fixed c>0. For example this is a narrowed unbalanced range with sufficiently small polynomial allocation slack and divisor level. It is not implied by an arbitrary unbalanced dyad or the full original Type II range. Choose a fixed desired relative accuracy eta>0, then the fixed fundamental-lemma sieve ratio s sufficiently large for that accuracy, and then a sufficiently small fixed exponent b>0 for y=x^b such that

    y^s U^(1/2) <= T x^(-c/2).                                  (2)

Take y below the actual n roughness cutoff (if n is rough), the actual e prime-factor cutoff and the h ordinary height cutoff when appropriate. The three actual necessary roughness conditions on e,m,m' are replaced here by the positive model with this one common y. This is a positive model supported on the same affine forms, not an identity for the actual signed alpha or its original larger rough cutoff.

For the GRH input we use the standard Dirichlet-GRH prime progression estimate, obtained by character decomposition of the explicit formula:

    psi(X;q,a) = X/phi(q) + O(X^(1/2) log^2(2Xq)),   (a,q)=1.

Only polynomial q are needed below. The prime power terms of exponent >=2 cost O(U^(1/2) L^C) in any of our progressions, since their total contribution up to O(U) has that bound even without any congruence restriction. Thus the same estimate for theta (prime log weights) follows with a fixed log power. Partial summation on subintervals of the row dyad m~U gives the unweighted prime count with main integral dm/log m and error O(U^(1/2) L^C), uniformly in the progression. The factor 1/log m is 1/log U times 1+O(1/L) on the entire dyad. This is the same prime input at both endpoints. No GRH estimate for simultaneous primes has been assumed.

## 2. The exact conditional Euler identity

For a prime ell<=y let R_m,R_m',R_e be the forbidden sets of t residues for divisibility of the three actual affine integer forms. They are empty or singleton unless a form vanishes identically modulo ell; any such impossible rough condition gives a zero model and is treated as zero. Here the primitive m,m' and e congruences ensure the usual empty/singleton behavior in compatible columns.

Put r_m=|R_m|=1 if ell does not divide A, and 0 otherwise. Let

    nu_ell = |(R_e union R_m') \ R_m|,
    r_ell  = r_m + nu_ell.

For the all-rough model on the three forms the exact local density is 1-r_ell/ell. For the prime m model, m cannot be divisible by ell since m~U>y. On the prime progression m=m_0+A t:

* If ell does not divide A, the ell-1 unit extensions of the base m progression are equidistributed in the prime main, and nu_ell of their t residues are forbidden by rough e or rough m'.
* If ell divides A, m is already a unit on the base progression, and its ell extensions modulo A ell are all units; nu_ell of their t residues are forbidden.

Thus the conditional local density for the two remaining rough tests is exactly

    1 - nu_ell/(ell-r_m).

This includes *all* root overlaps, including ell|k where the m and m' roots coincide, ell|d where all forms are fixed units, and ell dividing h or h' where a slope can vanish harmlessly. At 2 the m and m' forms are odd, and the e parity condition is an ordinary local test. At 3, with h,h',n units and (d,3)=1, if 3 does not divide k then the three distinct roots exhaust the field; both the all-rough and one-prime models are zero. If k is divisible by 3 the coincident m,m' root is charged once. Any other small-prime zero local product likewise gives zero for both models, not a ratio between two zeros.

For a positive compatible local product one has the exact identity, prime by prime,

    1-r_ell/ell = (1-r_m/ell) (1-nu_ell/(ell-r_m)).

Define

    V_m(y)=prod_(ell<=y, ell not dividing A) (1-1/ell),
    V_cond(y)=prod_(ell<=y) (1-nu_ell/(ell-r_m)),
    V_all(y)=prod_(ell<=y) (1-r_ell/ell).

Then V_all=V_m V_cond **exactly**, with the very same actual h,h',n,d,k and all their exceptional roots. On compatible columns the products V_cond and V_all are bounded below by constant multiples of L^-2 and L^-3 respectively, since the maximum root counts are two extra and three total and all small-prime zero cases were separated. The corresponding fundamental-lemma upper dimension bounds are uniform: omission or merger of roots can only decrease the reciprocal local product, and the standard prime reciprocal sum bounds the worst case. There is no need to average a singular series over the actual row labels for this identity.

## 3. Relative counts on the same free t interval

Let I be the actual interval of t imposed by the size windows on e,m,m' (their affine inequalities intersect in an interval), with length T_I<=C T. One may also use fixed smooth bounded cutoffs by partial summation. Use the standard elementary fundamental lemma at level y^s for the integer t variable. It gives

    C_RR(I):=# {t in I: e,m,m' all y-rough}
             = T_I V_all(y) (1+O(eta)) + O(T x^(-c_1))           (3)

for some c_1>0 under (1),(2), after decreasing the margin if necessary. The last term is an *absolute* uniform error; for a very short I no relative approximation is claimed. Indeed for squarefree sieve moduli a<=y^s there are at most 3^omega(a) root classes, each integer rounding error O(1). Their aggregate is O(y^s L^C), power-small against the nominal T.

For C_PR(I), the count with m true prime, e and m' y-rough, use the same fundamental lemma on primes in the actual progression m_0 mod A. Each squarefree sieve choice a<=y^s of extra root conditions produces <=2^omega(a) compatible t classes mod a. Each such t class corresponds to one reduced residue class of m mod A a. If ell|A its conditional main fraction is phi(A)/phi(A ell)=1/ell; otherwise a remaining unit class has conditional fraction 1/(ell-1). CRT multiplies precisely these local ratios. This proves the exact local model V_cond in section 2, with no assumption of independence between the actual affine forms.

Apply the GRH prime progression estimate from section 1 in each class. The total remainder over the bounded upper/lower fundamental-lemma coefficients is O(y^s U^(1/2)L^C), power-small against T by (2). The prime powers have already been removed and the log weights partially summed, so this is a count of actual primes. Consequently

    C_PR(I) = [ integral_(m(I)) du/log u / phi(A) ]
                       V_cond(y) (1+O(eta))
                       + O(T x^(-c_2)),                        (4)

with c_2>0. The integral has length A T_I (up to harmless endpoint conventions), giving

    C_PR(I) = T_I A/(phi(A) log U) V_cond(y)
                       (1+O(eta)+o(1)) + O(T x^(-c_2)).

The main relative error is uniform, and the same additive error convention handles short intervals. Smooth cutoffs on the nominal scale can be included by bounded-variation partial summation with (3),(4); for an arbitrary high-frequency or sharply concentrating additional weight no such bound has been claimed.

The ratio of the leading parts of (4) and (3) is

    [ A/phi(A) ] / [ log U V_m(y) ]
      = c_y(U) * prod_(ell|A, ell>y) (1-1/ell)^(-1),
    c_y(U) := 1/[log U prod_(ell<=y)(1-1/ell)].

The extra factor is 1+o(1) uniformly: A is polynomial in x and every prime in that product exceeds the fixed power y. The exact conditional Euler cancellation therefore removes every dependence on h,h',n,d,k from this ratio, up to the stated errors. In particular

    C_PR(I) = c_y(U) C_RR(I) (1+O(eta)+o(1))
                                     + O(T x^(-c_3)).           (5)

The symmetric count C_RP(I) (m rough, m' true prime) has exactly the same ratio, with A' in place of A and the same common all-rough product. Since both rows are in one U dyad their log U agrees to relative o(1). Zero-product columns were already separated and obey (5) trivially. No quotient by a vanishing actual count is needed.

By Mertens c_y(U) is asymptotic to exp(gamma_E) log y/log U, a fixed positive coefficient that can be made small by choosing b small. The usual exact prime-versus-rough cell mean coefficient on a full short multiplicative cell in this dyad can also be compared to c_y(U) with arbitrarily small fixed error by the same one-form fundamental lemma and ordinary prime count, provided y is chosen as above. The present argument does not replace the actual I_gamma cell mean by that different prime-only mean.

## 4. What the identity removes, and what remains

For the auxiliary genuine prime-versus-rough test

    a(m) = 1_(m true prime) - c_y(U) 1_(P^-(m)>y),

expand the product at the two actual endpoints, retaining the rough e test and exact same free t conditions. Equations (3)--(5) give

    sum_(t in I, e y-rough) a(m) a(m')
       = C_PP(I) - c_y(U)^2 C_RR(I)
             + O((eta+o(1)) c_y(U)^2 C_RR(I))
             + O(T x^(-c_3)).

Here C_PP is the true two-prime count on the same simultaneous column, still entirely unknown at the required relative accuracy. The rough-rough and both one-prime-rough terms are now one common explicit positive model; their contribution is not guessed from independent prime events. The displayed residual still includes the known negative model main, not just C_PP without it.

The absolute errors can be summed over the original fixed-parameter dyads in the power-margin range using the actual h,h',n relation count of R42: the power-small factor absorbs any fixed log powers, and the relative eta error is charged to the same unsigned natural positive count. This use of (5) is for the fixed interval or bounded-variation smooth factor and the actual common column conditions. It does not claim cancellation after introducing an arbitrary new unbounded Fourier multiplier, or that the comparison graph patterns automatically have identical mains.

The true discrepancy in the R30 compact middle is I_gamma(m)-c_K I_sigma(m), with I_gamma testing roughness at a much larger fixed exponent, not primality. Unless the row height satisfies m<x^(2 gamma), I_gamma can include genuine composite numbers with all factors exceeding x^gamma. In particular the strict lower compact range of the twin-extraction problem cannot silently be replaced by the prime-only discrepancy (the equality case at the threshold needs its own treatment). The positive model here also uses the chosen small y, whose free-interval sieve margin must be checked. Thus (5) is a precise one-prime ingredient, not a solution of the original signed proxy comparison.

## 5. Optional one-endpoint extension with a genuinely large final prime

The same mechanism treats some, but not all, composite I_gamma terms. Fix an integer a with every prime factor >x^gamma, and a true largest prime p with p>max prime factor of a, m=a p~U. The strict largest condition makes the representation unique. Require gcd(a,A)=1 and y<x^gamma. Then p lies in one unit progression p=m_0 a^(-1) mod A, and t in an arithmetic progression of step a. In its free coordinate the extra small-prime conditions on e,m' have exactly the same local root counts as in section 2: multiplication by a is a unit at every sieving prime, so p=0 is equivalent to m=0 modulo those primes.

If p~P with P>=A^2 x^c and y^s sufficiently small relative to P^(1/2)/A, the GRH fundamental-lemma calculation applies in the p variable, with nominal free length T/a~P/A and error O(y^s P^(1/2)L^C). The main relative to the same all-rough t model on the subinterval allowed by the largest-prime condition is

    (1+O(eta)+o(1)) / [a log(U/a) prod_(ell<=y)(1-1/ell)].

This evaluates actual such one-endpoint factorizations with a truly large terminal prime, after retaining any original size intervals. The remaining I_gamma terms whose largest prime is not above the square-progression threshold are not covered by this argument. No unconditional aggregate over all those exceptional factorizations, nor a full two-prime correlation, is asserted.

**Status.** Under the explicit additional GRH and power-length hypotheses there is one exact shared local Euler ratio for the all-rough and true one-prime-rough column counts. It removes those two types of model error together on the actual arithmetic conditions. The simultaneous two-prime term and the composite part of the real rough proxy remain open.
