# R73: relative Type I for a mixed rare/ordinary rough source

This note studies the actual rare tags from R67–R72, not a random replacement for them. It proves a relative congruence theorem on a specified mixed source, and separates it from the still missing relative prime Type II comparison. Dirichlet GRH is used as the published external specialization of OpenAI/math #384, not a local Lean replay.

## 1. Source and congruence problem

Write L=log X, H=log L. Choose fixed positive alpha,gamma,eta with alpha+gamma<=1 and eta<(alpha+gamma)/2; all inequalities used below have fixed margins. Let Y=exp(H^3), and let T be a set of actual rare prime labels in [exp(u),exp(2u)] below Y, u>>log H. Let 0<=f(q)<=1 be weights on T, M=sum_T f(q)/q, K such that K exp(-u/2)=o(1). Define
\[
lambda_d=f^{*K}(d)/K!,\quad A(d)=lambda_d/d,\quad W_d=\sum_d A(d)=M^K/K!,
\]
where f is extended by zero away from prime labels. The product can have repeated labels. Its coefficient is at most 1, exactly by grouping the ordered factors as a multiset. Assume its support has d=X^{alpha+o(1)} and W_d=X^{-o(1)}. These hold for the aligned subpower-band rare products of interest if the total log-band width is o(L) and the normalized rarity cost is exp(-o(L)); the conclusions below are for precisely these hypotheses, not all possible rare products. One may instead restrict d to an interval or another subset of positive relative mass X^{-o(1)}: the pin probability bounds below acquire at most an X^{o(1)} loss. The untrimmed multiset version is simplest.

Let B=X^gamma; U_Y(b)=1_{P^-(b)>Y}, C(b)=U_Y(b)/b on B<b<=2B, W_b=sum C(b). Since Y=X^{o(1)}, standard one-dimensional lower and upper sieves with fixed-power level give W_b asymp 1/log Y. One may take fixed subintervals of comparable length. **Do not impose G(b) small before this estimate.** Because d is Y-smooth and b Y-rough, h=db determines its two factors uniquely. For a fixed auxiliary marker a and unit residue nu_y mod y, test h≡nu_y (mod y) (e.g. nu_y= -nu/a with (a,y)=1). For y<=X^eta define the exact principal contribution
\[
 E_y={1\over\phi(y)}\sum_{d,b:(db,y)=1} A(d) C(b).
\]
We prove that the nonprincipal discrepancy has a power saving relative to W_d W_b even after taking absolute values and summing all y:
\[
 \sum_{y\le X^\eta} \tau(y)^C
 \left|\sum_{db\equiv\nu_y\bmod y}A(d)C(b) - E_y\right|
 \ll X^{-c} W_dW_b.                                      (1)
\]
Here C fixed denotes a divisor-weight exponent (unrelated to C(b)); c>0 depends on the exponent margins. No independent model is used for the principal term. The same estimate holds with an additional Mellin factor (db)^{it}, |t|<=X^{C_0}, in both terms, or with a fixed smooth window psi(db/J) on a selected product dyad J=X^{alpha+gamma+o(1)}. Signed weights of modulus at most tau(y)^C are also allowed. This is a Type-I congruence result for the source h; in particular the h-coefficient is **not** an arbitrary coefficient after an adversarial trim.

## 2. All polynomial-height nonprincipal twists of the ordinary rough block

For primitive nonprincipal chi of conductor r|y, y<=X^C0, put
\[
 F_{Y,y}(s,\chi)=\prod_{p>Y,p\nmid y}(1-\chi(p)p^{-s})^{-1}.
\]
Fix eps>0. GRH gives, uniformly for T>=Y and polynomial-height t,
\[
 \sum_{n\le T}\Lambda(n)\chi(n)n^{-it}
 \ll_\epsilon T^{1/2+\epsilon/4}\log^{C_1}(r(2+|t|+T)).
\]
For completeness, the standard shifted Perron proof uses -L'/L(s+it,chi), bounded by a power of log(r(2+|t|+|Im s|)) on Re s>=1/2+eps/4 by GRH and the local zero count; move the truncated contour to that line with height T^C (and half-integer endpoint), with no pole for the nonprincipal character. Prime powers cost O(sqrt T log^2 T). **The twist is installed before moving the contour:** partial summation of the untwisted error against n^{-it} would incur a forbidden |t| loss.

Partial summation of the resulting prime sum against the real power p^{-sigma} yields
\[
 \sum_{p>Y}\chi(p)p^{-\sigma-it}
 \ll Y^{-\epsilon/2}(L+\log Y)^{C_2}=o(1)
 \qquad (\sigma\ge1/2+\epsilon).
\]
Prime powers in the logarithm of F are absolutely summable, O_eps(Y^{-2eps}); deleting p|y costs O(LY^{-1/2-eps}/log Y). The logarithmic series converges locally uniformly in this half-plane; its exponential is the analytic continuation of the rough Dirichlet series from Re s>1. Consequently F=1+o(1) uniformly on the strip up to any prescribed polynomial height. A second truncated Perron contour (coefficients bounded by 1, no pole, half-integer endpoints) gives
\[
 \sup_{I\subset[B,2B]}\left|\sum_{b\in I} U_Y(b)1_{(b,y)=1}\chi(b)b^{it}\right|
 \ll_{\epsilon,C_0}B^{1/2+\epsilon}L^{C_3}.             (2)
\]
The same bound after division by B applies to the harmonic sums, by ordinary real partial summation. This is the rough-integer analogue of the prime-slot GRH bound from earlier rounds. There is no factor 1/W_d in it.

Induced characters of modulus y have chi(db) times the exact coprime restrictions on d,b. For all nonprincipal primitive r<=R0=X^delta0, 0<delta0<gamma/2, bound the d sum by W_d and the b sum by (2). Since
\[
 \sum_{y\le X^\eta:r|y}{\tau(y)^C\over\phi(y)}\ll X^{o(1)}/\phi(r),
\]
and there are at most phi(r) primitive characters, their entire normalized contribution is
\[
 \ll X^{o(1)}R_0 B^{-1/2+\epsilon}/W_b=X^{-c_0}.       (3)
\]
This includes the subpower-conductor interval with no rare-density penalty. The divisor-weight estimate follows from tau(y)^C<=X^{o(1)}, phi(rk)>=phi(r)phi(k) and sum_{k<=X}1/phi(k)<<log X.

## 3. Polynomial conductor annuli, retaining imprimitive exclusions

Let R0<=R<=X^eta, and group primitive r in (R,2R]. Expand the imprimitive coprimality masks by Mobius:
\[
 1_{(d,y)=1}1_{(b,y)=1}
 =\sum_{e_1|d,e_1|y}\mu(e_1)\sum_{e_2|b,e_2|y}\mu(e_2).
\]
The e_i are squarefree, supported respectively on T and primes >Y, and hence coprime. If one is not coprime to r its character sum is already zero. Summing the original y weights over multiples of r e_1 e_2 is bounded by X^{o(1)}/[phi(r)phi(e_1)phi(e_2)]. Absolute values allow all these reorganizations. In a restricted array pin e_i we keep the coefficients at the true original integer (or equivalently divide the support integer by e_i and multiply by chi(e_i)); no factor search or independence assumption is implicit.

Set
\[
 R_d(e_1)=W_d^{-1}\sum_{e_1|d}A(d),\qquad
 R_b(e_2)=W_b^{-1}\sum_{e_2|b}C(b).
\]
With mu_T(q)=f(q)/(qM), the independent ordered K-sample identity and a union bound over injective positions give R_d(e_1)<= (K)_j prod_{q|e_1}mu_T(q), j=omega(e_1). For rough b the trivial count gives R_b(e_2)<<min(1,log Y/e_2): only e_2<=2B can occur, so the integer rounding is absorbed in B/e_2. Hence
\[
 \sum_{e_1}{\sqrt{R_d(e_1)}\over\phi(e_1)}
 \le\prod_{q\in T}(1+\sqrt{K\mu_T(q)}/(q-1))=1+o(1),
\]
using Cauchy and sum_{q>=exp(u)}1/(q-1)^2<<exp(-u), and
\[
 \sum_{e_2}{\sqrt{R_b(e_2)}\over\phi(e_2)}
 \le1+O(\sqrt{\log Y})\{\prod_{p>Y}(1+1/(\sqrt p(p-1)))-1\}=1+o(1).
\]
These bounds are the reason the exact imprimitive masks cost no rare-density loss beyond the one already in the two-block large sieve.

For primitive r~R the multiplicative large sieve, separately for the two arrays and then Cauchy in (r,chi), gives the following upper bound for the normalized pinned contribution (prior to the phi(e_i) sums):
\[
 \ll {\sqrt{(D_++R^2)(2B+R^2)}
 \over R\sqrt{D_- B W_dW_b}}\sqrt{R_d(e_1)R_b(e_2)},      (4)
\]
where D_-,D_+ are the min/max true d support. Indeed a coefficient is at most 1/D_- or 1/B, so its squared norm is at most its pinned mass times this maximum; the usual primitive large sieve with coefficient weight r/phi(r) then supplies the two factors D_++R^2 and 2B+R^2. Using the integer quotient supports would only improve these. Twisting by n^{it} changes no squared norm. Since D_+,D_-=X^{alpha+o(1)}, W_dW_b=X^{-o(1)}, (4) after summing the pins is bounded by
\[
 X^{o(1)}(R^{-1}+X^{-alpha/2}+X^{-gamma/2}
                   +R X^{-(alpha+gamma)/2})=X^{-c_1}.
\]
There are O(L) annuli and fixed margins, so (3)+(4) proves (1). This proof also works for two rare product blocks without the ordinary rough block, on the **polynomial conductor annuli only**. If a prime can pin both blocks, replace the disjoint phi(e_i) factors by phi(lcm(e_1,e_2)); each prime contributes at most 1+(sqrt(K1 mu)+sqrt(K2 mu)+sqrt(K1 K2)mu)/(q-1), whose product is 1+o(1). There is then no general substitute for (3) in the subpower interval; this is the genuine extra content of an ordinary rough block.

## 4. Geometry and transfer scope

The smooth selected dyad assertion follows from Mellin inversion of psi on a compact positive interval. Truncate Mellin height at X^C0: the tail is arbitrarily power-small by smoothness, even after the trivial y sum. Multiplying (1) by J and using t-Mellin inversion on v psi(v) yields the ordinary count version for h-weight lambda_d U_Y(b). Choose one of O(L) smooth dyad windows covering the total h support with nonnegative weights; at least one has harmonic mass >=W_dW_b/O(L). All constants in (1) are then relative to this selected mass up to a logarithmic factor. The marker a can be outside the h-sum and keep its exact residue coprimality; a sum with nonnegative or signed outer coefficients costs its actual absolute harmonic mass, not a new distribution assertion.

The root G constraint must be imposed after a true prime extraction. For example ordinary even moment estimates from R55/R70 give #{B<b<=2B: |G(b)|>L^{3/4}} <<_m B L^{-m/4} for any fixed even m (gamma fixed). In an *already established* relative actual parent extraction for p=adb+nu, per (a,d) this exception has at most that many integer b, with the corresponding relative factor O_m(L^{1-m/4}log Y) against a genuine prime count of order B/(L log Y), provided the extraction has this calibrated total scale. Taking m sufficiently large makes the deletion negligible. This is a deletion after the positive count, not a new proof of that count. Caution: for an adaptive restriction of b before extraction, (2) is no longer automatic.

The mixed source above uses generic ordinary b in a polynomial-height box and low rare d labels below Y. The R73 routing exact near-full complement on an already positive true-prime cohort has its own adaptive smooth/rough split; it does not supply the assumptions of this theorem for the adaptively selected h coefficients. Conversely (1) does not justify identifying the two source constructions. It gives uniform, relative congruence information for the prescribed mixed h family.

## 5. What the original Hughes quantitative proof does and does not deliver

Primary reference: Hughes, *Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1, https://arxiv.org/html/2612.15815v1 . In its §2–3 construction the band parameters satisfy w_{i+1}=8c w_i, the smallest w_1 is at least C_flat H, and cw_N is bounded by L^theta (theta<1/2), so N=O(H). Remark 39 chooses the accuracy parameter A first, then D_*, E_*, K_0, C_flat and the start threshold, with K_0 growing at least linearly in A. In Corollary 37 the logarithm of Y_0 is proportional to C_flat H sum_{i<=K_0}(8c)^{i-1}. Thus even an otherwise uniform use of this architecture requires A=O(H) if the band system and low start are to fit. A fixed-iterated-log rare fraction exp(-c L/log^(j)L) would require A of order L/(H log^(j)L), much larger. Also the Type-I truncation needs R_0<=mathfrak f^{1/10}, with log R_0 of order AH and the available band cutoff log mathfrak f below the specified subpower L^kappa scale. Merely raising A cannot justify a theorem with relative errors on such a rare source. The printed constants are chosen in a fixed-parameter order, not uniformly for changing A.

There is nevertheless a diagonal, non-effective strengthening of the fixed inverse-log transfer of R72: for each integer b>=1 choose fixed A=b+5 (or larger to pay the specified model normalization), fix all downstream constants, then choose X_b large enough that the relative error for any source of density >=L^{-b} is o(1), and log Y_0 <= L^{1/b}. Choose X_b strictly increasing. On X_b<=X<X_{b+1}, use exactly that stage's data. This proves some unbounded slowly increasing b(X) for this source-level comparison, with marker logheight o(L); no prescribed rate, effective threshold, or fixed-fraction deficit follows. The R72 fixed-parameter moderate construction is recovered by this observation where its source and cofactor conditions hold. A deep exp(-cL/log^(j)L) source does not fit this diagonalization without further estimates.

The main missing term is Type II, not now the mixed-source nonprincipal Type-I congruence. In Hughes §8 equation (8.1) and the preceding Cauchy step (lines 810–827 of the HTML), the h coefficient is removed; for a dyadic marker window A0 the square has prefactor X/A0 and a quadratic energy over all h. On an h-source of fraction rho, its L2 norm can improve the prefactor by rho, whereas a desired **relative** bound needs rho^2. This leaves rho^{-1/2}, unbounded by fixed log powers for the deep rare source. The quadratic is over a pair of marker products, not over a split of h into rare and ordinary factors. In particular (1) cannot be applied to that quadratic as though its b'=h/d variable were an independent one-dimensional congruence sum. No twin lower bound is asserted.

## 6. A direct Type-II box with small rare modulus (and a simpler prime theorem)

The following positive statement is about a *structured* h= db, not arbitrary h coefficients. Use the admissible alpha of Hughes Theorem 28:
\[
 m=s(m)r(m),\quad\alpha_m=m^{iv}g_0(s(m))\mu(r(m))1_{r(m)>U},
\]
where s is the Z-smooth part, Z=exp(L^{1-kappa}), g_0 bounded by 1, |v|<=X, and alpha is restricted to an interval (M,2M]. The coefficient beta_k is supported on Z-rough k in (N,2N], bounded by L^C. Assume MN asymp X, M,N>=X^{m0} (m0=1/6 in the theorem). Fix an original marker a=X^{o(1)}, all its prime factors <=Z, and an actual rare d<=X^delta with prime factors <=Y and delta<m0/2. On b in any interval in (B,2B] consider the exact sum
\[
 S_{a,d}=\sum_{mk+\nu=adb}\alpha_m\beta_k U_Y(b),
\]
where nu is fixed nonzero and Y=exp(H^3). We claim, conditionally on Dirichlet GRH,
\[
 |S_{a,d}|\ll {X\over ad}L^{C'}\exp(-c L^\kappa).         (5)
\]
The constants depend on fixed margins; a may be any of the original subpower markers, uniformly under a fixed o(1) envelope. This bound includes the rough-density scale 1/log Y at negligible cost. An interval in h or a fixed smooth profile of bounded variation inside its dyad can be included. Arbitrary rare-dependent b trimming is not allowed.

Take integer j= floor(L^b0/H^3) for a fixed kappa<b0<1. Replace U_Y(b) by the Bonferroni polynomial of order j for the small prime divisors of b. Pointwise absolute error is at most the sum of 1_{e|b} over squarefree e, all primes <=Y, omega(e)=j+1. All moduli q=ade are at most X^{delta+o(1)}. For fixed m, the congruence mk=-nu (mod q) gives either no k or a single class modulo q/gcd(m,q), with gcd(m,q)|nu, so there are O_nu(N/q) k. Consequently the total absolute omitted mass, using |alpha|<=1 and |beta|<=L^C, is at most
\[
 \ll {X L^C\over ad}
 {\bigl(\sum_{p\le Y}1/p\bigr)^{j+1}\over(j+1)!}
 \ll {X\over ad}\exp(-L^{b0+o(1)}).
\]
Here e|b is **exactly** ade|mk+nu, regardless of repeated factors among a,d,e; replacing ade by their lcm would be wrong.

For each retained e, expand the admissible m coefficient by fixing a Z-smooth s and using the exact Dirichlet convolution
\[
 \mu(r)1_{P^-(r)>Z}=\sum_{t|r,\ P^+(t)\le Z}\mu(r/t).
\]
Now m=st l, with the constraints r=t l>U and m in its original interval. For fixed s,t,k the l restrictions from b's window and r's threshold are just an interval; m^{iv} contains the harmless phase l^{iv}. Split s,t at X^zeta, for a fixed sufficiently small zeta>0.

For the large-s or large-t sector use the same absolute k congruence count N/q after fixing m=st l, even though the mu convolution has introduced additional multiplicities. The Rankin estimate is
\[
 \sum_{u>X^\zeta,\ P^+(u)\le Z}{1\over u}
 \le \exp(-\zeta L/\log Z)\prod_{p\le Z}(1-p^{-1+1/\log Z})^{-1}
 \ll L^{O(1)}e^{-\zeta L^\kappa}.
\]
The inverse Euler product is O(log Z) times an absolute constant, by partial summation of the prime reciprocal sum, and the unrestricted smooth harmonic total is O(log Z). The sum over l<=2M/(st) is O(M/(st)). Thus both large sectors cost (X/q)L^{O(1)}e^{-c L^kappa}. It is essential to count k before taking absolute values in this tail: a bound for each character separately at stretched-exponential accuracy would not pay q.

For the small s,t sector, k is a unit mod q, since all prime factors of a,d,e are <=Z. The congruence fixes st l= -nu bar k (mod q); dividing out gcd(st,q)|nu fixes one l class at a reduced modulus. If that class is nonunit, its fixed gcd is a divisor of nu; set l=g l' and use mu(gl')=mu(g)mu(l')1_{(l',g)=1} (zero when mu(g)=0). The residual unit classes may be split further by the fixed primes of g. All new moduli are <=|nu|^{O(1)}q. This is an exact finite decomposition, including the primes dividing nu.

Under GRH the usual Perron bound for mu in any such reduced progression, at polynomial twist height, is
\[
 \left|\sum_{l'\in I,\,l'\equiv c\bmod Q}\mu(l')l'^{iv}\right|
       \ll_\epsilon (M/(st))^{1/2+\epsilon}X^{o(1)}.
\]
Indeed on Re s>=1/2+epsilon the standard GRH inverse-L estimate is 1/L(s,chi)<<_epsilon (Q(2+|Im s|))^{o(1)}, uniformly for primitive characters, including principal (the pole gives a zero of the reciprocal); imprimitive Euler factors cost X^{o(1)}. This follows e.g. from the usual GRH truncated log L estimate on that fixed strip; truncation at a fixed power of log analytic conductor yields log |1/L|=o(log analytic conductor). Truncated Perron with the twist installed in the Dirichlet series then gives the displayed bound after averaging the characters of Q. M/(st) has a fixed positive polynomial exponent; endpoints may be replaced by half-integers. No factor Q is used in the character average. Fixed extra coprimality classes at primes of nu cost only O_nu(1). Summing over s,t<=X^zeta and k yields O(N sqrt M X^{zeta+O(epsilon)+o(1)}L^C). Compared with X/q the ratio is at most q X^{zeta+O(epsilon)+o(1)}/sqrt M, power-small by delta<m0/2 and the choice of zeta,epsilon.

Finally sum over retained e: the relative large-s,t tail and the relative power error are multiplied by sum_{e squarefree, p|e=>p<=Y}1/e<<log Y. The omitted Bonferroni error is already relative. This proves (5). Multiplying by lambda_d and summing actual rare d or outer marker weights costs precisely sum lambda_d/d and sum |xi(a)|/a. There is no inverse rarity factor. No correlation of alpha with an arbitrary rare support was invoked.

**Important simpler comparison and limitation.** This small-d structural Type-II result does not by itself extend the range of true prime extraction. For the same completely untrimmed b-box and *any* d<=X^{1/2-epsilon0} with a subpower marker, Dirichlet GRH for primes in the exact progression p=-nu (mod ade), the same Bonferroni expansion, and the corresponding interval count yield the full weighted prime comparison directly. For (ad,nu)=1, a dyad interval I_p of length comparable to X, and compatible parity, the log-prime main term is |I_p|/phi(ad) times the explicit product over primes ell<=Y, ell not dividing nu, of (1-c_ell), where c_ell=1/ell if ell divides ad and c_ell=1/(ell-1) otherwise. This product is asymp_nu 1/log Y whenever the ell=2 factor is nonzero (as in the actual nu=2, odd ad case). For ordinary prime counts divide by log X up to dyadic constants; in the original marker and tag family ad/phi(ad)=1+o(1), or keep this factor exactly. If ell divides nu it cannot divide b at a large prime root, and the corresponding omitted progression is empty. The congruence pin e can contain an allowed prime dividing ad; then the denominator is phi(ade), not phi(ad)phi(e). Incompatible parity has zero main and is not a positive cohort. For p in a long interval of length comparable to X with ad~X/B, PNT in AP has error O(sqrt X L^C) per e; the number of retained/omitted e is X^{o(1)}, so that error is power-small against X/(ad log Y). Positive Bonferroni bounds and sum_{omega(e)=j+1}1/phi(e) justify the same relative control. Hence this direct method already reaches the half boundary with a fixed margin. Equation (5) separately identifies a region in which the actual original bilinear component enjoys relative stretched-exponential control and remains valid for arbitrary beta/admissible alpha, but it is not a new beyond-half prime theorem. Near/above half, the GRH AP error relative to the desired main can be >=1; the fixed-d argument for (5) breaks much earlier on the short congruence in the m/k variables. The Type-I result (1) still covers polynomial large d for suitable gamma and eta, but does not provide this remaining genuine Type-II comparison. A relative beyond-half theorem for a nontrivial b constraint remains unproved.
