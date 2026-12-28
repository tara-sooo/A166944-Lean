# R48: a full BV-range model divisor-tag law and a parity-only half-divisor comparison

We retain R46's exact model prime atom, R47's original full carrier, and the actual positive lattice bounds of the earlier sieve rounds. The new analytic result is a **summed L1 model law over actual rough divisor products up to any fixed power below 1/2**, with the complementary true factor count specified. On the true preceding-prime population we prove matching-scale positive upper bounds for compact product-tag windows, as well as a uniform small-cofactor prime upper. Together with an exact half-divisor identity this removes near-balanced tags in a parity-only sufficient comparison. It does not prove the remaining signed true-prime-side law. In contrast to R47's logarithmic phase count at an arbitrarily small power *divisor-polynomial* support, the parity-only variant uses tags with product almost x^(1/2).

## 1. Definitions, same normalization and input

Use the same full #011 parity carrier \(a_x(u)=A(u)\Psi(u/x)\), \(X_A=\sum a_x(u)\gg xL^{-C_A}\), \(L=\log x\), \(N=2u+3\), \(p=N-2\). Fix the admissible class C: \(N\equiv1\ (6),\ N\equiv a\ (M)\) where M>3 is a fixed prime and \(a\not\equiv0,2,3\ (M)\). Write \(Q=6M,Q'=3M\). Keep the actual/model weights
\[
 W_A(p)=(\log p)\mathbf1_{p\ \mathrm{prime}},\qquad W_B(p)=\Lambda_w(p)=V(w)^{-1}\mathbf1_{P^-(p)>w},\quad w=L^{c_w}.
\]
Thus \(T_0=X_A/(\varphi(Q)L)\) is the normalized prime-atom scale of R47. Put \(H_x=S_Q K_Q(w)T_0/V(w)\), where S_Q and K_Q(w) are the exact R44 local products as in R46. We have \(H_x\asymp T_0\) uniformly after the fixed geometry, and R46 establishes the exact actual model prime-N count \(T_B=H_x(1+o(1))\) with one true prime N. Let \(T_A\) denote the same prime-N count with W_A in place of W_B; it is zero eventually under finite twins. This model is the same original physical u population, not an independent product of sampled primes. For fixed rho>0 write \(I_\rho(v)=\mathbf1_{P^-(v)>x^\rho}\) and \(I_{\rho,j}(v)=I_\rho(v)\mathbf1_{\Omega(v)=j}\) for the ordinary exact factor-count test. We fix \(0<\rho<1/4\). The ordinary D_{rho,j} densities are defined in R46 as the j-fold convolution of \(\mathbf1_{t\ge\rho}/t\), divided by j!.

The input for §2 is precisely R46's fixed-Ω ordinary cell proxy under Dirichlet GRH, the R44 adapted shift +3 Type II arbitrary fixed log precision, and the R44 unit-class distribution with the \(\tau(q)\) multiplicity remainder. We use Type II for arbitrary bounded companion coefficients on actual factor dyads, just as in the source theorem. The positive bounds of §3 need instead only the R44/R45 weight identities and elementary actual upper box/slot sieves.

## 2. All product tags below the BV threshold, with the actual complement count

Fix \(0<\kappa<1/2-\rho\). Let
\[
 \mathcal D=\{D>1:\ D\le x^{1/2-\kappa},\ \mu^2(D)=1,\ P^-(D)>x^\rho\}.
\]
Here every D is a genuine positive integer product; in particular no assumption of independent factor sampling or of a particular prescribed prime residue class is made. In this set the fixed class primes are absent for large x. For fixed j≥1 define the actual model pin/complement count
\[
 M_D^{(j)}=\sum_{u\in C,\ D\mid N}a_x(u)W_B(p) I_{\rho,j}(N/D).
\]
The hard rough condition on N itself is automatic on these rows. The following strengthens R46's integrated count law to a sum over individual actual tags:
\[
 \boxed{\sum_{D\in\mathcal D}\left|M_D^{(j)}-\frac{H_x}{\varphi(D)} D_{\rho,j}(1-\log D/L)\right|=o_{\rho,j,\kappa,M}(T_0).}       \tag{1}
\]
This is an additive summed statement, not a relative estimate on each pin. It includes arbitrary bounded selections of actual tag identities at any height in this range. The normalization of the complement factor's density is the one from R46, not a further normalization by its primality probability. In particular if j=1 the coefficient is \(1/(1-\log D/L)\) here.

**Proof.** It suffices to evaluate the signed sum with an arbitrary actual coefficient \(b(D)\in[-1,1]\), with remainder uniform in b; we first take b nonnegative and later split general signs. Decompose D,m=N/D into O(L²) dyadic factor rectangles, with D restricted as above. Both factors are in fixed positive-power ranges, the smaller D at least \(x^\rho\) and m at least \(x^{1/2+\kappa+o(1)}\). Apply the R46 exact fixed-Ω cell proxy replacement on m with b(D) as bounded companion. Its actual restricted discrepancy is precisely the R44 Type II input; choose the arbitrary log precision after the required log-power p-neighbor polynomial pins.

For the hard p log-rough gate use the same pointwise upper/lower sandwich \(P^\pm_p\) as R46 §2. It is legitimate before substitution since b≥0 and I_{rho,j}≥0. Each p pin is a true reduced product class \(Dm\equiv2\) modulo an odd polylogarithmic modulus; insert its finite character expansion and the fixed C twist in the adapted Type II. The total signed replacement errors are o(T_0), including division by V(w), since the number of polynomial pins is only a fixed log power. No such Type II replacement is assumed under a hard fixed-power p mask.

After substitution, the ordinary proxy is
\[
 B_I(m)=\frac{D_{\rho,j}(\log m/L)+o(1)}{L V(W)}\,\mathbf1_{P^-(m)>W},\quad W=\exp(\sqrt L).
\]
Here the error is uniform on the factor ranges; the height of m is separated from rho and the exact count threshold continuity of R46 applies. Since \(N\asymp x\) and every factor of D exceeds W, the m W-rough indicator is exactly N W-rough, and its bounded slowly changing multiplier can be replaced by \(D_{\rho,j}(1-\log D/L)\) with a uniform o(1) coefficient error. For the signed lower p-polynomial the latter error is paid by the nonnegative envelope E_p of R46 §2; its conditional main expectation is \(O(K_Q(w))\). No sign-changing pointwise lower multiplier is frozen without this envelope.

For completeness, the unit sieve in this actual D-pinned sum has base modulus Q'D. Every D pin is a reduced u-class (\(u=-3/2\pmod D\)), so its base mass is \(X_A/(\varphi(Q)\varphi(D))\). It does not intersect any sieve prime at most W or any p-polynomial pin. Add the growing-depth W sieve for N W-rough, and the p upper/lower polynomial. Each complete modulus is Q'D d_low, with \(d_\mathrm{low}\le W^{O((\log L)^2)} L^{O(1)}=x^{o(1)}\), and hence lies below \(x^{1/2-\kappa/2}\). Its variable **part consisting of primes greater than W is exactly D**, unique even though D may be composite. Overlapping N and p low bad pins are incompatible. The ambiguity of the two low bad root allocations is at most \(\tau(d_\mathrm{low})\). Thus the R44 weighted unit-class error handles the total summed error over D in one application, with no extra factor counting the possible decompositions of D. The same holds when an optional envelope \((U_W-L_W)E_p\) pays the signed W-polynomial insertion error, as in R46. The low block expectation with W enforced is the genuine conditional p bad law \(1/(\ell-2)\), whose survival is K_Q(w); its arbitrary fixed relative approximation by \(P_p^\pm\) has error O(eta). In particular the resulting main mass per D prior to its proxy coefficient is
\[
  \frac{X_A}{\varphi(Q)\varphi(D)} V_{1,Q}(W) K_Q(w)(1+O(\eta)),
\]
with summed negligible remainders, including the W-gap envelope. Here \(V_{1,Q}(W)/V(W)\to S_Q\). Multiplying the proxy and W_B normalizer gives the main of (1).

All the relative errors just used are summable uniformly in b since
\[
   \sum_{D\in\mathcal D}\frac1{\varphi(D)}\le\prod_{x^\rho<q\le x^{1/2}}(1+1/(q-1))\ll_\rho1.
\]
All absolute unit-law remainders are summed as above, then multiplied by the bounded proxy (up to its known normalizers). The \(X_A L^{-17}\) remainder is thus negligible at T_0, not multiplied by the cardinality of the D set. Take x to infinity for each fixed eta and then eta to zero, on the same carrier. The result is uniform in all nonnegative bounded b. Splitting b into positive and negative parts gives the same for signed b, and choosing the signs of the pin errors proves (1).

In particular we can multiply by the literal tag sign μ(D), by a bounded function of its exact prime factors, or by \(\lambda(D)(-1)^j\), where \(\lambda(v)=(-1)^{\Omega(v)}\). The last is exactly λ(N) on the j-complement stratum. The finite sum over all j (for fixed rho) gives the entire hard-rough, phase-weighted model pin law. For example the model contribution with \(\Omega(D)=a\), \(\Omega(N/D)=j\), \(\log D/L\in[\alpha,\beta]\subset[\rho,1/2-\kappa]\), is
\[
           H_x\left\{ \int_\alpha^\beta D_{\rho,a}(t)D_{\rho,j}(1-t)\,dt+o(1)\right\}.       \tag{2}
\]
Indeed the same ordinary fixed-count product argument of R46 gives the reciprocal D measure on these exponent windows, with density D_{rho,a}(t). Replacing 1/D by 1/φ(D) incurs a uniform o(1) relative correction since the actual D has at most 1/rho factors, all >x^rho. Equation (2) is a tagged product law, distinct from the untagged complete factorial convolution. It can also weight the integral by a bounded continuous function of t. No independent equidistribution of high factors in the true p-prime cohort is deduced from this law.

## 3. Actual positive tag control at compact exponents, including the balanced strip

There is a useful two-sided-population upper at the correct prime-atom scale for actual counts of arbitrary **product tags**, not just prime labels. Fix \(0<\alpha<1/2\), and consider a union of J fixed exponent intervals contained in [alpha,1/2+o(1)] with total length v. For the terminal upper endpoint sqrtN rather than x^(1/2), the O(1/L) endpoint change is harmless. On either i=A,B the true ordered-factor sum satisfies
\[
 \boxed{\sum_{u\in C}a_x(u)W_i(p)I_\rho(N)
     \sum_{D\mid N}\mathbf1_{\log D/L\text{ in those intervals},\ D\le\sqrt N}
   \ll_{\alpha,\rho} (v+J/L)T_0+o(T_0).}                      \tag{3}
\]
Here no squarefree or count restriction on D is needed. The constants are fixed uniformly in the endpoints once alpha and rho are fixed; the box argument below even allows a fixed number of varying endpoints. This is an upper for actual multiplicities: if a row has many such divisor tags, it is counted many times.

Use the positive assignment and random-mask majorant of original #011 §07, as audited for actual semiprime boxes in R28 `PARITY_POWER_ROUGH_BALANCED_DIRECT.md` and R44 §4. Take its fixed micro-band gap sufficiently far down so D_1≤x^a and its micro cutoff x^theta satisfies a+10theta<alpha/2; both a,theta may be arbitrarily small fixed positive constants chosen in that order by the original geometric band split (group marks remain subpower). Thus \(\sum\lambda_a/D_1\ll H_Q\), \(\sum\lambda_a\ll x^a H_Q\), \(\sum\lambda_a D_1\ll x^{2a}H_Q\). Choose a further fixed cutoff \(z=x^\nu\) with \(0<\nu<\min(\rho,\theta,\alpha)/2\). On a genuine box D,m at complementary factor scales (Dm=N), with both side heights at least x^(alpha+o(1)), the hard roughness forces both factors to pass z-roughness. In the true i=A case also upper-sieve the actual prime p=Dm−2 to z; in the i=B case require its actual w-roughness. For each fixed assignment the base product congruences are
\[
                      Dm=3\ (D_1),\qquad Dm=c\ (Q'),
\]
with c the fixed unit N class. At primes outside D_1Q', ell≥5, the product-0 bad condition for the two factors has 2ell−1 residue pairs, product-3 at a banned u prime has ell−1 pairs, and product-2 at a p-bad prime has ell−1 pairs. They are disjoint. Exactly as in R28 (now with the shift-3 and class modifications already checked in R44), the base pair-residue count is \(\varphi(D_1Q')\), and at every active sieve divisor q the total allowed bad-residue count is \(O(\varphi(D_1Q')q\tau(q)^C)\) with fixed C. The extra product-2 root keeps the same dimension and block bounds (at ell=5 their joint density is at most 17/25; smaller primes are fixed). The remainder per q is consequently \(O(\tau(q)^C(M_1+M_2+D_1Q'q))\) for the real box lengths M_1,M_2. At fixed upper block depth with level \(x^{10\theta}\), their total after assignment summation is
\[
 \ll L^C H_Q\{x^{a+10\theta}(M_1+M_2)+Q'x^{2a+20\theta}\}.
\]
Since \(M_1+M_2\ll x^{1-\alpha}\) on these boxes, this is power-small even after the log normalizers W_A or W_B and all O(L) boxes. The hard rho is used only via the small fixed cutoff nu; no large residue level is required to upper-bound it.

The two-factor and u-mask main product is at most a constant times \(V(z)^2 V(x^\theta)H_P\) after the random-mask expectation, exactly as in the elementary R28 box proof. Pin corrections from D_1 and the fixed class are bounded, and the base residue density is at most \(1/(D_1\varphi(Q))\). The p bad root at primes ≤z for i=A, or ≤w for i=B, adds the uniform factor \(O(1/L)\) or \(O(1/\log w)\): conditioned on both factors being nonzero and any u ban, its local probability is 1/(ell−2) or 1/(ell−1), a convergent-product difference. These factors are then cancelled by the respective W_i normalizer. The resulting weighted main per dyadic box is
\[
  \ll \frac{x H_QH_P}{\varphi(Q)} V(z)^2 V(x^\theta)
       \ll_{\alpha,\rho} \frac{X_A}{\varphi(Q)L^2}=O_{\alpha,\rho}(T_0/L).
\]
Here we use the actual original source mass formula, not an enlarged model count ratio as an equality. The number of actual dyadic boxes at the designated D-exponent windows is O(vL+J), with O(1) viable m dyads per D dyad. This proves (3). In particular even when D has many composite factors, the balanced strip \(x^{1/2-\kappa}<D\le\sqrt N\) has total weighted divisor multiplicity \(O_\rho((\kappa+1/L)T_0)+o(T_0)\), uniformly in small fixed kappa (take alpha=1/3). This applies to both true and model populations. It does not use a signed Type II estimate or a near-exact sieve coefficient.

There is also a sharper simple pin upper at small D when its complement **is a true prime**. For D≤x^delta0, squarefree and P^-(D)>x^rho, with the fixed small slot budget of R47, both populations satisfy
\[
 \sum_{u\in C,D\mid N}a_x(u)W_i(p)\mathbf1_{N/D\ \mathrm{prime}}
                       \ll T_0/D.                              \tag{4}
\]
The constant does not have the rho^(-1) loss of the all-hard-rough R47 pin upper. Fix the genuine remaining slot product V_0 and pin D|N in the actual reduced free-slot progression. In addition to the true slot and actual/model p tests, sieve the actual complementary affine quotient \((2V_0r+3)/D\) for true primality to a small fixed power of its true height, which is at least x^(1−delta0+o(1)). Its local roots are distinct outside Q'DV_0 by their offsets; use the same free-slot three-form upper as in the near-size-label proof of R45. Its third root costs 1/L rather than 1/(rho L); the W_i normalizers cancel the p factor as before. The remaining harmonic V_0 sum gives (4). The model main for this same pin class is (1) for j=1, so it has an actual upper at a constant multiple of that natural pinned model scale, but no matching lower or near-exact constant is proved. This gain is limited to a truly prime complement, not a composite m with bounded Ω by itself.

## 4. Low-count factorial tests, and a half-divisor parity identity that removes all but one unit phase

On squarefree N with k true factors, the exact **log-weighted factorial tag identity** is
\[
 \binom{k-1}{j}=\sum_{\substack{D\mid N\\\omega(D)=j+1}}\frac{\log D}{\log N}\qquad(j\ge0).
\]
Each prime's log-weight occurs in exactly binom(k−1,j) of those product tags, and the total log-weight is 1. In particular the alternating sum over j gives the prime indicator for squarefree N. If one simply truncates those factorial moments at small j, high-k polynomial weights have to be paid, not merely the unweighted R47 tail: (3) of R47 with K′ varying and its exponential-in-K′log(K′/log(1/rho)) tail can do this at a sufficiently large fixed logarithmic K′, but that does not itself shorten the product height of the tags. There is an exact pairing that does, while requiring just the single parity phase.

Indeed summing \(\mu(D)\log D\) over all divisors gives \(-\log N\) for prime N and zero for squarefree composite N (separate the log contribution of each actual prime). For squarefree N>1 there is no D=√N. Pair each D<√N with its complementary divisor N/D; their signs satisfy \(\mu(N/D)=\lambda(N)\mu(D)\). Therefore pointwise
\[
 \boxed{\mathbf1_{N\ \mathrm{prime}}=-\lambda(N)-
 \sum_{\substack{1<D<\sqrt N\\ D\mid N}}
   \mu(D)\big[t_D+\lambda(N)(1-t_D)\big],\qquad t_D=\frac{\log D}{\log N}.}       \tag{5}
\]
The d=1 term is the scalar phase \(-\lambda(N)\). This identity uses exactly one unit-valued completely multiplicative phase of N, but its product tags can reach almost sqrtN. All coefficients inside the sum have modulus at most one. For a general N the squarefree restriction is essential; we use the actual hard rough gate and discard repeated primes rather than applying (5) incorrectly.

In the same full carrier and normalization the total weighted repeated-prime error, **even after summing all divisor tags**, is o(T_0) for fixed rho: there are O(x^(1−rho)) such values, the original weights are fixed-log-power bounded, and on this hard gate the total number of divisors is at most \(2^{\Omega(N)}\) with \(\Omega(N)\le2/\rho\) eventually. All prime atoms automatically pass the hard gate. Apply the balanced strip estimate (3) with alpha=1/3 and sufficiently small fixed kappa; dropping all tags at D>x^(1/2−kappa) below sqrtN costs \(O_\rho(\kappa)T_0+o(T_0)\) in either population, regardless of parity or the count stratum. Hence define
\[
 \begin{split}
 E_i&=\sum_{u\in C}a_x(u)W_i(p) I_\rho(N)\lambda(N),\\
 F_i&=\sum_{u\in C}a_x(u)W_i(p) I_\rho(N)
      \sum_{\substack{1<D\le x^{1/2-\kappa}\\D\mid N}}
      \mu(D)\big[t_D+\lambda(N)(1-t_D)\big].
 \end{split}
\]
The exact consequence of (3),(5) is
\[
                 \boxed{T_i=-E_i-F_i+O_\rho(\kappa)T_0+o(T_0).}       \tag{6}
\]
For each fixed rho choose kappa small **after** the positive box constant, so this error is a small fraction of the model atom. The remaining signed tag range lies strictly below the fixed 1/2 congruence threshold. It is not arbitrarily small support: the tradeoff against R47's logarithmic-phase low-support comparison is explicit.

For model i=B, R46 already determines E_B by its full factor-count law. The new (1) determines F_B in summed L1 pin/complement form, with the known model coefficients; replace t_D by \(\log D/L\) with error O(1/L) times the absolute model tag upper, since \(\log N/L=1+O(1/L)\). For example, in units H_x its coefficient is the sum over the actual D in mathcal D of
\[
       \frac{\mu(D)}{\varphi(D)}\sum_{j\ge1}
               [D_{\rho,j}(1-t)t+\lambda(D)(-1)^j D_{\rho,j}(1-t)(1-t)],\quad t=\log D/L,
\]
up to o(1). The sum in j is finite. Formula (2) replaces it by finite ordinary integrals if desired, retaining each of the product-tag/count strata. The actual upper (3) means that either sign of the compact tag discrepancy may also discard any sufficiently small union of fixed exponent windows at a charged error \(O_{\alpha,\rho}(v)T_0\), with all real divisor multiplicities accounted for. Formula (4) controls the genuinely prime complement part of the small product pin range. None assumes a multiplicative main on the true P-prime population.

In particular a parity-only sufficient comparator to produce twin primes on arbitrarily large x would be
\[
                 (E_A-E_B)+(F_A-F_B)<T_B-\eta T_0
\]
with fixed positive margin eta exceeding both balanced strip errors in (6). This comparison is unproved. The strongest current **model** pin L1 law (1) uses the N factorization in the +3 Type II, with p only log-rough; it cannot be applied with p already prime, as that would simultaneously require an actual prime of Dm−2 in a coupled coefficient. The original Type I/BV is on the full u carrier before this restriction; it does not give this conditioning. The true-side compact-window and prime-complement upper estimates have the correct scale but no near-exact signed coefficient. We therefore do not assert that merely moving the tag range below 1/2 solves the high-modulus Type II issue.

**Status:** new quantitative model divisor-tag law (1) at the full fixed BV product range, actual upper deletion (3) of balanced and other narrow compact product-tag windows, and (4) for small pins with truly prime complement, all on the original physical carrier. The parity/log-weighted factor-tag residual (6) uses this stronger model law. It retains a genuine unexplained true-prime signed correlation; no new endpoints or twin-prime infinitude are claimed.
