# R75: fixed-power rough composite extraction beyond half log-height

This strengthens R74's stretched-exponential rough condition to a small fixed polynomial power, on a positive composite residual cohort. It specifies an actual bounded number of additional large prime children of the same true parent. It does not claim full rough-population second moments at this cutoff. The source still has fixed inverse-logarithmic rarity, so this is not a resolution of the super-log relative discrepancy problem or a new twin lower.

## 1. Genuine lower with a fixed-power cofactor constraint

Use the notation and genuine sources of R72 and R74. Thus 1/2<beta<5/8 is fixed, K is fixed and sufficiently large, P=X^(beta/K), and actual rare tags q in (P,2P] have the two-sided R72 negative moderate bracket for the fixed compensated observable G. For both the indicator and the bounded true tilt f, define lambda_d=f^{*K}(d)/K!, and
\[
 D_\lambda=\sum_d\lambda_d/\phi(d)\asymp\sum_d\lambda_d/d
                         \gg L^{-C_0},\quad d\asymp X^\beta .
\]
The padded level for the true tag sequence is Q_0=(2P)^(K+2). The actual R55 fixed compensated moments and R72 rare-tag source are inputs as before. We use Pascadi [Definition 1.1 and Theorem 1.3(i), arXiv:2505.00653v2](https://arxiv.org/html/2505.00653v2) for 1-bounded triply well-factorable modulus weights, with arbitrary separately fixed logarithmic accuracy, supported below X^{5/8} by a fixed margin.

Fix small positive eta,nu with
\[
 \beta+2\beta/K+\eta+2\nu<5/8,\qquad \nu<\beta/K,
\]
with strict margins. Let a_0 be any specified fixed six-unit positive integer, including 1. Take a sufficiently small positive fixed delta<min(nu,eta), to be chosen below, and put Y=X^delta, D=X^eta. On the actual true prime sign incidences
\[
                   p=da_0 b+2\varepsilon,\quad X<p\le2X,
                   \quad p=\varepsilon\pmod6,\quad\varepsilon=\pm1
\]
we ask for P^-(b)>Y. Use only the primes 5<=ell<=Y in the sieve: b is already a six-unit on these sign incidences. The local model density on those primes is
\[
 g(\ell)=\phi(a_0)/\phi(a_0\ell)
       =\begin{cases}1/\ell,&\ell|a_0,\\1/(\ell-1),&\ell\nmid a_0.\end{cases}
\]
Extend g multiplicatively over squarefree sieve moduli. Its dimension-one condition follows from Mertens and the bounded product adjustment at primes dividing the fixed a_0. Let
\[
 V_{a_0}(Y)=\prod_{5\le\ell\le Y}(1-g(\ell))\asymp_{a_0}1/\log Y .
\]
Take the ordinary Rosser-Iwaniec dimension-one fundamental-lemma weights rho_e^-,rho_e^+ with squarefree support e<=D on these sieve primes, |rho_e^±|<=1, such that pointwise
\[
 S^-(b):=\sum_{e|b}\rho^-_e\le1_{P^-(b)>Y}
                  \le S^+(b):=\sum_{e|b}\rho^+_e,
 \qquad  S^+(b)\ge0 .
\]
For eta/delta sufficiently large fixed, the fundamental lemma gives
\[
       c_0 V_{a_0}(Y)\le \sum_e\rho^-_e g(e)
         \le \sum_e\rho^+_e g(e)\le C_0' V_{a_0}(Y).
\]
We may take c_0=1/2, C_0'=2 by choosing eta/delta sufficiently large in the usual fixed dimension lemma. Only constant-factor bounds, not a 1+o model approximation for fixed delta, are needed. These are standard sieve weights and their pointwise divisor-polynomial inequalities; boundedness is not assumed for general sieve-polynomial products.

### Exact triple factorability with all the extra pins

Let h_l be a sequence on six-unit l<=X^{2nu}, with prime factors in (Y,X^nu] and |h_l|<=L^J for fixed J. For a constant extra a_0, and for the sign correction also 3a_0, allocate a_0 D X^{2nu} (or 3a_0 D X^{2nu}) to the largest factorability capacity at the padded total level a_0 D X^{2nu} Q_0. There is room: the largest capacity is at least the cubic root of this level, while eta+2nu may be chosen sufficiently small that the reserved exponent is less than that cubic-root exponent. Equivalently require 2(eta+2nu)<beta+2beta/K; we choose this additional strict margin. Split the remaining capacities into the original K tag slots, as in R72. In the reserved capacity the coefficients come from convolution of its tag factor, rho_e, h_l/L^J, and the constant point mass a_0. The disjoint prime ranges of e (<=Y), l (>Y and <=X^nu), and all tags (>P>X^nu) uniquely determine their split of any fixed integer before the constant multiplication. The fixed point mass is injective and hence preserves 1-boundedness. This is true even when e shares a prime with a_0. Thus both signs and both sieve weights are genuinely triply-factorable sequences of permitted level. No analogous assertion is needed for a pointwise product of unrelated weights.

For each p, e|b and l|b in these disjoint ranges are precisely the modulus condition p=2eps (mod da_0el). The sign selector p=eps mod6 is, for odd six-unit da_0el, the exact difference between counts at modulus da_0el and modulus 3da_0el, both with fixed residue 2eps. (The second count selects the other mod-three class; p is an odd prime >3.) The denominator for e is phi(a_0e), not phi(a_0)phi(e) when e and a_0 share a prime. The d and l ranges are coprime to a_0 and the e range disjoint from l. Therefore Pascadi gives, for either sieve polynomial and every such l-sequence,
\[
 \begin{split}
 &\sum_d \lambda_d\sum_{p\ \text{on its genuine sign incidence}}
                         S^\pm(b)\sum_{l|b}h_l \\
 &\qquad ={ |P_X|D_\lambda\over2\phi(a_0)}
             \bigl(\sum_e\rho_e^\pm g(e)\bigr)
             \sum_l\frac{h_l}{\phi(l)}+O_A(XL^{-A}).          (1)
 \end{split}
\]
The normalizer L^J is paid by increasing the fixed accuracy parameter. This is one weighted prime discrepancy, not adding separate errors for all sieve moduli.

By applying (1) with h_1=1 and the pointwise inequalities, the true rough incident weight N_Y satisfies
\[
     c\frac{X D_\lambda}{L\phi(a_0)\log Y}
           \le N_Y\le C\frac{X D_\lambda}{L\phi(a_0)\log Y}. (2)
\]
Constants may depend on fixed beta,K,a_0,eta, but the lower can be chosen independent of sufficiently small delta (the fixed density comparability uses only a_0 and the fundamental-lemma constant c_0). The inverse-logarithmic source lower and log Y=delta L pay the absolute discrepancy error by choosing a fixed A large.

## 2. Removal of actual prime residuals, and moment on composites

For fixed d, the b itself prime sector consists of the genuine two forms b,da_0 b+2eps, on a polynomial interval of scale A_d=X/(da_0). The standard fixed-dimensional upper sieve gives O(A_d/L^2), uniformly d, since every tagged prime is polynomially large and the fixed a_0 contributes only a constant singular factor. This bound is independent of delta. Weighting d and comparing with the lower (2), the prime residual sector occupies at most C_{a_0,beta,K} delta of the rough mass. Choose delta even smaller if necessary so that this proportion is <1/4. The integer b=1 is physically impossible at fixed beta<1 for large X. Hence the rough **composite** cohort C_Y has weighted mass
\[
             \mathcal N_C\asymp_{a_0,beta,K}
                 X D_\lambda/(L\log Y).                       (3)
\]
We do not claim the relative proportion of prime residuals is o(1) at this fixed polynomial cutoff.

We claim the actual composite population satisfies
\[
        \sum_{(d,p)\in C_Y}\lambda_d |G(b)|^2
                                      \ll L\mathcal N_C.     (4)
\]
For the square of the first-copy sum at Y<q<=X^nu and the squares of repeated copies with q^j<=X^nu use S^+(b) times the nonnegative whole square to upper the rough composite contribution. This is pointwise valid before expanding the square, even for signed G. Group terms by their two-pin lcm l, as in R74 §2. Its prime factors all lie in (Y,X^nu]; its coefficient has fixed log bounds. The Euler main in (1) for the first-copy signed square is O(L) by the fixed compensated harmonic moment (second and signed first), and the extra powers use the convergent lcm series. Thus these upper numerators are O(L N_C) by (3). High repeated powers q^j>X^nu are power-sparse even by ordinary residual integer counting within A_d and the pointwise G bound, as in R74; weight and divide by (3).

For a remaining large q>X^nu dividing genuinely composite b write b=cq. Now c>1 on every such incidence, and P^-(c)>Y forces c>Y. Hence the separate short-cofactor sector c=1 of R74 §3 is **entirely absent**, rather than estimated by a fixed high moment. All dyads C<c<=2C satisfy C>=Y/2. Put Q=A_d/C; the relevant q interval has fixed polynomial height since q>X^nu. The same weighted pair count of R74, equation (4), holds at polynomial Y: use the small sieve cutoff Y^{1/1000} in every dyad C>=Y/2 and in progressions modulo l<=sqrt C. An explicit repeat of the argument: choose c rough in O(C/log Y) ways; count c' in its class modulo l and Y-rough by upper sieve, O(C/(phi(l)log Y)), since each small p|l is already excluded by c's roughness and the progression has length >=sqrt C; expand the inflation factor J(|c-c'|) over squarefree l with C_*^{omega(l)}/l. Its l<=sqrt C contribution has convergent sum over l after the phi(l) denominator. For l>sqrt C, disregard roughness and bound the number of pairs with nonzero difference divisible by l by O(C^2/l), producing O(C^{2-1/4}). This is negligible here. Thus
\[
 \sum_{c\ne c',\ c,c'\sim C,\ P^-(cc')>Y}J(|c-c'|)
                                             \ll C^2/(\log Y)^2 .
\]
The genuine q,da_0 c q+2eps,da_0 c' q+2eps prime forms have distinct rational roots for c!=c'. The two-/three-form upper sieve with those exact integer coefficients therefore bounds their absolute count by
\[
 \sum_{q\sim Q,\ q\text{ prime}}F_d(q)^2
         \ll Q\left(\frac{C}{L^2\log Y}
                       +\frac{C^2}{L^3(\log Y)^2}\right),
\]
where F_d(q) counts the actual admissible rough multiplier c. The factors J(d a_0) are uniformly bounded and J(c),J(c')=1+o(1) as in R74. Cauchy with the actual compensated fourth prime moment sum_{q~Q}|G(q)|^4<<QL now gives
\[
   \sum_q |G(q)|^2 F_d(q)
       \ll {A_d\over L\log Y}
                      \left(1+\sqrt{L\log Y/C}\right).
\]
The factor in parentheses is bounded uniformly since C>=Y/2. Sum O(L) dyads, giving O(A_d/log Y) as raw per-d numerator. After weighting d, (3) gives the O(L) conditional square bound. The number of large factors is O_nu(1), so this bounds the squared sum and proves (4) upon restoring the small factors and copies. In particular we used no fixed-order moments to pay b prime at polynomial roughness: we deleted that population by a positive genuine count fraction.

## 3. Squarefree and genuinely disjoint additional labels

We may enforce the following further restrictions at negligible cost.

* b is squarefree: any repeated prime q>Y has q^2|b. The actual residual interval has O(A_d/q^2) possibilities whenever the event occurs. Summing q>Y yields O(A_d/Y); relative to (3) this is a power saving after the L log Y factor.
* d is squarefree: in the exact K ordered-draw law with probabilities mu(q)=f(q)/(qM), M=sum f(q)/q>>L^{-C_1}, collision probability is at most binom(K,2)/(P M)=X^{-beta/K+o(1)}. Because d/phi(d)=1+o(1) uniformly, this translates to the same small weighted harmonic fraction. The raw prime upper for fixed d is O(X/(L phi(d))) by Brun--Titchmarsh (d has fixed exponent <1). After normalization by (3) the repeated-tag incidence fraction remains power-small. We are deleting from the already extracted population, not asserting the squarefree-tag restriction is itself well-factorable.
* gcd(b,d)=1: for any genuine tag q|d with q|b the actual modulus is d a_0 q, at most X^(beta+beta/K+o(1)), below X by a fixed margin by choice of K. Brun--Titchmarsh gives O(X/(L phi(d a_0 q))) = O_{a_0}(X/(dLq)). Sum over the at most K genuine tags. The resulting relative cost O_{a_0}(K log Y/P) is again power-small.
* gcd(a_0,b d)=1 already holds for sufficiently large X, by the tag heights and b roughness. Thus all exponents of primes of a_0 in the actual step D(p) are exactly the prescribed exponents.

After these deletions (4) still upper-bounds the second moment on the remaining positive population. Markov at sqrt L (H/log H)^{1/4} discards o(1) of its weight. On every kept actual parent,
\[
 D(p)=p-2\varepsilon=a_0 d b,\qquad
 G(p)=G(a_0)+G(d)+G(b)+O(1),
\]
and hence G(p) retains the true negative moderate bracket of R72, between fixed negative multiples of sqrt(LH/log H). The d part contains exactly K distinct selected genuine tags of log-height beta L+O(1); b contains between two and a fixed number <=(1-beta)/delta+O(1) of additional distinct genuine primes, all >X^delta and disjoint from the tags and fixed a_0. If desired one fixed b factor-count class can retain a fixed fraction, by finite pigeonhole. No uniformity over growing delta or K is needed. The original constant multiplicity bound of R72 converts the weighted lower into >=X/L^{C'} distinct actual parents and, for its optional genuine tilt, the same exponential-in-sqrt(LH/log H) positive weighted surplus. This is a fixed-power, genuinely composite residual with the *actual* low centered history value, not a Cramer model surrogate.

The positive count rests on the printed triply well-factorable theorem at every separately fixed accuracy, and the raw moment inputs are those of R55 for a fixed compensated observable. The argument neither controls the unrestricted prime-residual conditional square at fixed delta nor extends to the super-logarithmically rare products, for which the Pascadi error might outweigh (2). It produces many true composite-neighbor roots, not new twin endpoints.

## 4. Arbitrarily many fixed new macro labels and literal charge control

In fact prescribe any fixed integer j>=2. The residual b can be required to have at least j prime factors, not just be composite. For k<j and k>=1 let q be the largest prime factor of an actual b having Omega(b)=k, and c=b/q. Since b~A_d, q is at least a constant times A_d^{1/k}, uniformly a polynomial height in X for fixed j. For fixed c, the two true forms q and da_0 c q+2eps, in the relevant containing interval of length O(A_d/c), therefore give
\[
        O_{j,a_0,beta,K}(A_d/(cL^2))
\]
by the two-form upper sieve. Its singular inflation is uniformly bounded: c is Y-rough so J(c)=1+o(1), and J(da_0) bounded as above. This bound is independent of how small the fixed delta is, once X is large enough (the *variable* q interval is polynomial because q is the largest). For c, an upper by all ordered products of k-1 primes in [Y,2X] gives
\[
       \sum_c\frac1c \le
           \left(\sum_{Y<r\le2X,\ r\text{ prime}}\frac1r\right)^{k-1}
                      \ll_j(1+\log(1/\delta))^{k-1}.
\]
This includes any repeated factors and harmless overcounting of choices of the largest q. Consequently the entire sector Omega(b)<j has weighted mass relative to the lower (2) at most
\[
               O_{j,a_0,beta,K}\bigl(\delta
                             (1+\log(1/\delta))^{j-2}\bigr).
\]
Choose delta sufficiently small **after** fixing j and the sieve margins: this quantity is <1/4. Delete this sector instead of only b prime, and then perform the same negligible repeated/cross-label deletions and conditional-moment estimate on the remainder. This proves that at least j, and at most a fixed O(1/delta), distinct additional large genuine prime factors can coexist with the original K selected rare tags and the same true parent moderate bracket. It does not prescribe their individual actual values or infer new twin endpoints.

One may also strengthen (4) to the absolute literal charge
\[
                      A(b)=\sum_{q|b}v_q(b)|G(q)|
\]
at every separately fixed even order m:
\[
        \sum_{(d,p)\in C_Y}\lambda_d A(b)^m
                                      \ll_m L^{m/2}\mathcal N_C.
\]
Here choose nu before delta with m nu instead of 2nu in the padded sieve margins of §1, and all other parameters fixed. For low prime powers q^k<=X^nu, the positive mth-power polynomial is grouped by its lcm l<=X^{mnu}, with fixed polylog coefficient bounds (m fixed) and disjoint prime ranges from e and the tags. Its model moment is O_m(L^{m/2}): for r occurrences of one label q the repeated-power sum of reciprocal maximum powers is O_r(1/q), while the actual compensated prime moment and dyadic summation give sum_{q<=X^nu}|G(q)|^r/q<<_r L^{r/2}. Sum over the finitely many equal-label partitions. The upper sieve weight multiplies this nonnegative polynomial pointwise as before. Omitted high repeated powers are power-small with |A(b)|<=O(L). For distinct large q, the same rough-multiplier pair bound coupled to the R55 actual 2mth prime moment sum_{q~Q}|G(q)|^{2m}<<Q L^{m-1} gives per dyad
\[
      \sum_q |G(q)|^m F_d(q)
       \ll_m{A_d L^{(m-4)/2}\over\log Y}
                          \bigl(1+\sqrt{L\log Y/C}\bigr).
\]
All contributing C>=Y/2 because the residual is composite. Summing O(L) dyads and weighting, then dividing by (3), gives O_m(L^{m/2}); the bounded number of large factors and the finite-sum moment inequality finish. This stronger bound is for the **composite** cohort with fixed polynomial roughness; the analogous all-rough stretched-exponential cutoff is separate R74 work.

In particular Markov at a sufficiently large constant times sqrt L retains a fixed positive fraction on which A(b)<=C sqrt L. On the same rows every additional label q>X^delta obeys |G(q)|<=C delta^{-1/2} sqrt(log q), and the total complementary absolute charge is O(sqrt L), negligible relative to the R72 moderate deficit. These are simultaneous individual-width upper bounds, not a distribution assertion or an assumption of Gaussian independence or specified signs of the new labels.
