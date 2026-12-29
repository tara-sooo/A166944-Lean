# Actual positive and negative mass in the reverse-prime sector of the same Vaughan residual

This gives a non-circular quantitative comparison inside the literal residual (E) of R119. The selected source is a **true prime (N=n+2)**, so the signed low-core test is exactly (-1). We prove a substantial negative aggregate on the complementary *non-rough first endpoint* (n), and a positive rough-endpoint estimate with the unknown true twin count isolated. When the two are compared, the unknown twin term cancels **exactly**. No twin lower, signed estimate of the full (E\), or ordinary Collatz assertion follows from this comparison.

We also show that the broader unconditional R113 two-pin true prime population (reflected shift) gives a uniformly negative literal contribution to this sector, even in its five-factor alternative. This is a sharp pointwise statement on real factorizations; the aggregate comparison below is much stronger than merely finding that marked subfamily.

## 1. Exact reverse-prime sector and one-row Vaughan sum

Keep the actual R119 (U=V=x^{1/5}), cutoff (D_0=x^{.49}), (L=\log x), and root slab (I=[x/2,x-2]). Let (S=\Pi_2x/L^2) as in R118. For every actual integer (n\in I), define its literal expanded remainder coefficient

    B_E(n)=sum_{d ell|n, d>U, ell>V, d ell>D0} mu(d)Lambda(ell).

No factorizations are inferred from a model when using this quantity. The true prime-source portion of the signed remainder is

    E_P = -sum_{n in I, n+2 prime} B_E(n).

In particular this is a portion of the original (E) with (F_x(n+2)=F_{low,x}(n+2)=-1). It does NOT mean (n) is prime. The Type I and subcritical-strip evaluations of R119 apply to the single ordinary genuine prime source, by their exact linearity (in this case only ordinary prime BV is even needed on the source). Let (T_w=\sum_{n,n+2\text{ prime},n\in I}\log n/L), and let (P_x\) be the true ordinary prime count on (I+2). Thus their exact identity gives

    E_P = 2Pi_2 P_x - L T_w + O_A(x/L^A)
        = (1+o(1)) S L - L T_w.                           (1)

Only the ordinary PNT is used in the second equality. No asymptotic twin count is inserted.

## 2. A broad genuine positive rough portion, with an exact loss identity

Fix (β=.201>1/5). Let (R_n) mean the actual integer (n) has no prime factor below (x^\beta), and take

    E_P^rough = -sum_{n in I, n+2 prime, R_n} B_E(n),
    E_P^nonrough = E_P-E_P^rough.

The adjective rough here applies to the FIRST endpoint (n), not the original hard cutoff on the prime-source endpoint (N=n+2). Every actual twin root is in this new rough portion for sufficiently large (x). A composite rough (n) has at most four prime factors including multiplicity, since (5\beta>1). Non-squarefree such (n) have positive count (O(x^{1-\beta}+\sqrt x)) before the test that (n+2) is prime. Their (B_E) magnitude is (O(L)) because (Ω(n)\le4); the squareful difference is therefore (o(S L)). We prove the following exact identity on the remaining squarefree rough composite rows:

    B_E(n) = -log n + 
         sum_{unordered distinct prime factors r,s|n, r s<=x^.49} log(r s).
                                                               (2)

In fact (ell) must be a true prime factor of (n), and every such (ell>V). The variable (d) may be any nonempty subset of the other distinct prime factors, so (d>U) is automatic. If (d) contains at least two primes then (d\ell\ge x^{3\beta}>x^{.49}). Only singletons (d=r) can fail the last cutoff, exactly when (r\ell\le x^{.49}). The sum of (mu(d)) over all nonempty subsets of the nonempty other set is -1. Each excluded singleton had coefficient -1, so deleting it adds 1. Weighting by (\Lambda(\ell)=\log\ell) and summing over all (ell) gives (2), with each failed unordered pair contributing its full two logs. For **prime** (n), the nonempty other set does not exist and (B_E(n)=0); we never apply (2) in that case.

Call the nonnegative second sum in (2) (\mathcal L(n)). Let (A_R) be the actual count of all (n\in I) with (n+2) prime and (R_n), before deleting squares. The preceding exact formula and twin exception imply

    E_P^rough >= (L-log 2) A_R - L T_w
                    - sum_{n+2 prime, R_n, squarefree composite n} Lcal(n)
                    - o(S L).                              (3)

Here, as throughout the note, replacing (n=x/2) by the actual half-slab endpoint has no fixed-scale effect; the bound (log n\ge L-\log2) holds pointwise. We will use only independent true-prime sieve estimates for (A_R) and the loss sum.

## 3. Positive lower by the genuine reverse BFI sieve

Apply the classical well-factorable lower linear sieve on the actual primes (N=n+2\in I+2), testing (n=N-2) for roughness at (x^\beta). The modulus residue is the fixed **+2**, not -2; the BFI theorem and ordinary twin local product apply identically to this reduced fixed residue on odd moduli. In particular this is a true prime AP lower with the physical prime (N), not a model for the true root (n). The lower level exponent (b=.5709<4/7) is the one already used in R118's independently approved ordinary BFI calculation. With (s=b/\beta\in(2,4)), the exact lower coefficient (f(s)=2e^\gamma\log(s-1)/s) gives

    A_R/S >= (2/b) log(b/beta-1) - eps - o(1) > 2.136-eps-o(1). (4)

The density product is exactly the usual local (1/(p-1)) on odd primes, and 2 is harmless. The sieve accuracy/endpoint slack (ε) can be arbitrarily small fixed before (x) grows, just as in R118. The actual prime population deliberately includes the unknown twin roots; their exact contribution was isolated in (3), not implicitly claimed composite.

## 4. Independently upper bound the failed-pair loss

For a semiprime rough (n), no pair fails because its one product is (n\ge x/2\gg x^{.49}). For a three-prime rough (n), at most one unordered pair can fail: if two pairs shared a prime factor (r\ge x^\beta), their two failed exponents would imply total exponent at most (.98-\beta\), contradicting (n\ge x/2). If a pair fails, each of its two exponents (t,u\) lies in ([\beta,.49-\beta]), and (t+u\le .49). The third prime has limiting log exponent (v=1-t-u\ge .51). The positive **log-loss divided by (L)** is (t+u\le .49). Fix the two low primes and integrate the ordinary exponent coefficient for the third; divide by two because either order of the failed pair gives the same literal product. The bare weighted coefficient (V_3), in units (x/(2L)), is bounded by the compact positive volume

    V3 <= .49 ( .49-2beta )² / (4 beta² .51).              (5)

Indeed the two free coordinates range over a triangle of area ((.49-2\beta)^2/2), the product of their reciprocal exponents is at most (1/(\beta^2 .51)), and the factor deletion multiplicity is exactly two. This is an ordinary count of actual true prime products, prior to the test that (n+2) is prime.

For a four-prime rough (n), partition its six unordered pairs into three complementary-pair partitions. At most one pair per partition can fail, because two complementary failed products would imply (n\le x^{.98}<x/2). Thus (\mathcal L(n)/L\le 3(.49)=1.47). For an upper use all ordinary squarefree rough four-prime products, irrespective of which pairs fail. Shifting each exponent by (β), their bare ordered-simplex volume is ((1-4\beta)^3/6), and sorting divides by (4!=24). Their reciprocal exponent integrand is at most (β^{-4}). Hence

    V4 <= 1.47 (1-4beta)^3 / (6 * 24 * beta^4).             (6)

These two bounds use the ordinary actual product count with log heights and the physical slab; the limiting hyperplane (sum t_i=1) only specifies the leading coefficient, just as in R118. Exact cut boundaries are handled by the ordinary positive interval-box argument on compact positive heights. All repeated-factor rows are power-small and may be added for these uppers if convenient.

Now switch each positive bare weighted product source to sieve the true shifted root (N=n+2). This is precisely the ordinary product BV upper used in R110/R118 and in the tensor high-odd-tail calculation: ordinary fixed (k=3,4) true prime products, one tested residue -2 for odd moduli; ordinary product AP distribution up to (x^{1/2-\epsilon}). Their exact positive weight is bounded and can be split into true exponent boxes; on the triple source we may simply use the positive coefficient .49 on the failed-pair region, and on the four-factor source 1.47 on the whole region. Use ordinary upper sieve cutoff (x^{(1/2-\epsilon)/2}); its true prime gate includes all (N) in the slab, and its factor (F(2)) gives (4+o_\epsilon(1)) times the preceding bare coefficients in the common (S) units. The unit correction for shared large true factors, square deletion, exact slab and sorted order are the same power-small and boundary arguments already checked in R118. Thus (5)--(6) yield the genuinely actual loss bound

    sum_{n+2 prime, R_n, squarefree composite n} Lcal(n)
          <= [4(V3+V4)+eps+o(1)] S L.                      (7)

This is not testing two simultaneous true primes using a product theorem; the root prime is imposed only through a legitimate upper sieve on the ordinary prime products. No new signed transfer is used.

For a simple exact rational numerical check put (b=5709/10000), (β=201/1000). The coefficient of (4) is bigger than 2.136 by the positive atanh series for (log(b/\beta-1)): with (u=(b/\beta-2)/(b/\beta)), the 12 positive terms (2\sum_{j=0}^{11}u^{2j+1}/(2j+1)) give a lower bound (equivalently (u=(v-1)/(v+1)), (v=b/\beta-1>1)). The rational right sides of (4(5)+4(6)) sum to less than .373. The accompanying certificate uses these exact fractions. Thus the strict coefficient margin exceeds 1.763. Choose all fixed analytic tolerances sufficiently small before (x) tends to infinity, and use (3):

    E_P^rough >= 1.76 S L - L T_w                         (8)

for all sufficiently large (x). This is a large positive true contribution on the very rough first endpoints if the true twin count is small, together with a precise twin term regardless of its size. Comparing (1) against (8) cancels the unknown twin term **in full** and proves a non-circular strict negative aggregate on the other actual first endpoints:

    E_P^nonrough <= -.75 S L                              (9)

for all sufficiently large (x), with a little margin to absorb the ordinary (P_x) asymptotic. Both (8),(9) are independent natural-scale signed bounds on real portions of (E_P). Neither assumes finite twins nor estimates their new positive supply.

## 5. Independently negative literal rows on the broader reverse R113 source

The same literal coefficient (B_E), with old thresholds (d,\ell>x^.2,d\ell>x^.49), has a positive sign on all the reversed two-pin 3--5-factor source of R113. Specifically let (n=q_1q_2a_1\cdots a_h) be squarefree in the slab with (1\le h\le3), the two actual least primes in R108's disjoint exponent intervals ((.125,.1251]), ((.1251,.1253]), and all residual primes (a_i\ge x^{.15}). That source has residual log mass (R=\sum\log a_i/L\ge.748) for sufficiently large (x), and both least primes have exponents below .2. For each actual ℓ with exponent (t>.2), its coefficient inside (B_E/L) is (t) times the alternating sum over eligible subsets of the other labels with sum (>.2) and total with (t> .49).

For (h=1) only the residual prime is eligible as ℓ; the two least factors together qualify, individually do not, giving (B_E/L=R). For (h=2) the greater residual exponent (s\ge R/2\ge.374) gives an alternating count at least 1: all its two-factor subsets and the three-factor subset qualify, at most one singleton qualifies. The smaller residual exponent (r>.2), if eligible, gives a nonnegative count: the singleton (s), its two pairs with the small factors, and the full triple give -1+2-1=0, and the remaining pair of small factors contributes either 0 or 1. Thus (B_E/L>.37) in these two cases.

For (h=3), write the sorted residual exponents (a\le b\le c), so (c\ge.748/3>.249). For any eligible exponent (t\ge.24), every pair of the remaining four labels has sufficient size (≥.25) and the larger subsets also qualify. Its alternating count is therefore (6-4+1-m_t=3-m_t\ge1), where (m_t\le2) counts eligible singletons of the other residual labels. For an eligible exponent (.2<t<.24), the alternating count is (P_t-3-m_t), (P_t\) the number of qualifying pairs of the other labels. If both of the other residual exponents form qualifying pairs with each small label, then (P_t\ge5), (m_t\le2) and this count is nonnegative. Otherwise one of those two residual exponents, say (a'\), has (a'\le .49-t-.125 <.165); the remaining exponent (b'\ge.748-.24-.165=.343). It is the only possible qualifying singleton; all three pairs containing it qualify, so the count is at least -1. There is at most one eligible (t) with such a negative count. The (b'ge.343) exponent contributes at least (2b') (the small (a') is not an eligible singleton), paying even a negative (t) with net at least (2(.343)-.24=.446).

If no negative count occurs and the highest exponent (c) has count at least two, its contribution alone is at least (2(.748/3)>.49). If (c) instead has count one, both other residual exponents qualify as its singletons and hence both exceed .2. When (b\ge.24), the two contributions (b+c\ge.24+.748/3>.48) suffice. When (a,b<.24), their sum is below .48; for each, the other small residual exponent cannot qualify as singleton, all its pairs with each genuine least label do qualify, and its alternating count is at least one. The combined mass is then at least (R). These exhaustive cases prove (B_E/L>.44) for the five-factor case, and thus the uniform bound

    B_E(n) >= .37 L                                      (10)

on every such genuine squarefree 3--5-factor row for sufficiently large (x).

R113's near-full actual two-prime-label lower (including arbitrary bounded joint pair weights and its ordinary switched four-prime residual subtraction) transfers to the reflected shift (N\) prime, (n=N-2): in the direct BFI step the fixed residue changes from -2 to +2, in the switched ordinary product upper the reduced affine forbidden residue changes sign, and the density (1/(p-1)), totient correction, exponent budgets and endpoint estimates are otherwise identical. This is justified by the actual fixed-residue theorems, not by assuming a symmetric unknown prime correlation. The resulting real cohort lies wholly outside (R_n) of (8), since it has the two actual (.125)-height factors. For each genuine good prime-label pair it has at least (c x/[\phi(q_1q_2)L^2]) distinct prime (N), with the same harmonic near-full exceptional bound. The labels are the unique two least factors, so distinct counted tuples do not overcount a row. Because (F_x(N)=F_{low,x}(N)=-1), (10) gives an individual contribution at most (-.37L\), yielding an additional explicit negative subpopulation in (E_P^{nonrough}). This broadens atomwise reverse supply to the five-factor alternative but is **not** being added a second time to the aggregate upper (9).

## Scope

The complementary signed mass in (9) is a genuine new natural-scale negative quantity on the original Vaughan remainder, independent of the existence of new twin endpoints. Its proof relies on two true arithmetic one-sided sieve estimates and the exact one-row formula (2), and the unknown twin term cancels under an actual disjoint partition. The isolated prime-source sector nevertheless contributes the known difference (1), so the new negative and positive masses cannot be treated as independent proof inputs **without retaining both**. The rest of the prime-source sector and the other actual (F_x) source types enter the complete signed residual with their original coefficients. In particular neither this comparison nor the broader negative source (10) alone establishes the one-sided full (H_T-H_M) or low-core remainder bound needed for genuine twin-prime infinitude.
