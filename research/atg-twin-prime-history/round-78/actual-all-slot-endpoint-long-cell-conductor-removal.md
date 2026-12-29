# R78: genuine separated all-slot endpoint conductor bounds and long-cell opposite-mask averages

This note uses the exact original #011 separated branches, not the larger class of arbitrary bounded residual coefficients permitted by its graph theorem. It strengthens the R77 all-slot nonprincipal estimate to those actual h/e coefficients and combines it with the genuine prime/rough proxy discrepancy. The new point is a joint CRT/Fourier Cauchy estimate **on a linear long-cell endpoint**, including the literal raw opposite-mask ratio Fourier weights. It gives real conductor savings even when their separated L1 coefficient budget is exponentially large. The simultaneous physical shifted product of two endpoints, short cells, and full true-Q-prime cold comparison are not established.

Inputs: original #011 fixed source 0364b3e06d1c3b91010358658966a9ae79491f15, §04 weight definitions, §05 separated-bilinear, slot-frequencies, coefficient-bounds, endpoint-cores and group-identities equations; R44 exact +3 change of variables; the published Dirichlet GRH specialization of OpenAI/math #384; R77 all-slot pattern proof and R73 shifted GRH rough-integer estimates. The only finite-field estimate used later is the standard Weil multiplicative character sum bound for a rational function with finitely many distinct zeros/poles. We do not give a new proof of the original physical graph contraction or the external GRH.

## 1. The actual separated e and h coefficients

Retain a single actual branch and one Fourier term after the smooth allocation in original §05. The ordinary labelled slots are partitioned between e and h, the entire group-prime part and a designated ordinary slot go to h. The coefficient of each assigned ordinary prime slot is its true phase p^{i sigma_t} with a fixed logarithmic-power frequency, exactly as in slot-frequencies. The original factorial normalization is distributed into the two coefficients; its remaining branch constants are bounded by L^{O(1)}. In particular, e is an actual sum of ordered products of its chosen prime slots, and h has the form
\[
 a_h(h)=h^{i\varrho}\varepsilon(h)W_1(h)H(h_*),\qquad
 H(t)=\sum_{pr=t}1_{p\in Q_{j_{**}}}p^{i\sigma}c_r,
\]
where c_r, **for these actual branches**, is the sum over the remaining specified ordinary slots with their separate phases and factorials. This is stronger structure than the abstract theorem's permission to choose any bounded c_r. The sign epsilon is either 1 or the original group exponent parity. No extra graph projection or arbitrary test has been put into these coefficients. The physical e interval [E L^{-C_s},E] and any dyadic h interval may be imposed.

Let H_0 and E_0 denote respective positive dyadic scales in the physical branch ranges (H_0 approximately V times log powers in original allocation). For every polynomial-height nonprincipal Dirichlet character eta, every polynomial-height Mellin twist t and every interval I inside such a dyad, we have
\[
 \boxed{\qquad
 \left|\sum_{s\in I}a_e(s)\eta(s)s^{it}\right|
       \ll_\epsilon E_0^{1/2}x^{\epsilon+o(1)},\qquad
 \left|\sum_{s\in I}a_h(s)\eta(s)s^{it}\right|
       \ll_\epsilon H_0^{1/2}x^{\epsilon+o(1)} .
 \qquad}                                                     (1)
\]
Constants are uniform in actual branches and retained Fourier frequencies of fixed log-power bounds. Conjugates, changes of sign of slot phases, and removal or insertion of any other fixed polynomial-height Mellin frequency on the entire product do not alter (1).

Proof: redo the exact R77 distinct-group exponent expansion for h and just the ordinary-slot expansion for e. In h, W_1 for one group's fixed number k of distinct primes equals q_0^{k-1}k/V_g; the group parity becomes a constant of the exponent pattern. The number of all group exponent occurrences is O(L^{9/10}) since each group log prime is at least L^{1/10} in the original geometry and the h support has polynomial height. Consequently the counts of exponent patterns, their dyadic boxes and the absolute sum of their within-group partition-lattice Mobius coefficients are all exp(O(L^{9/10} log L))=x^{o(1)}, exactly as in R77. Distinctness is required only within each group; groups and ordinary bands are disjoint, and repetitions of ordinary slots are allowed in the actual coefficient. Merging any equality block among the group primes adds their exponents and Mellin phases. Every merged prime exponent a>=2 is bounded trivially by O(P)<=O(P^{a/2}), including the case eta^a principal. For every exponent-one variable the actual shifted GRH prime sum, with its slot phase installed before Perron, is O_epsilon(P^{1/2+epsilon} L^C), uniformly even at the polylogarithmic lower ordinary bands. An induced character excludes at most O(L) extra primes, harmless since all palette primes are >=L^{20}. The same argument on the conjugate coefficients changes none of these bounds.

On any retained product box the product of its scales with exponents is the target scale H_0 or E_0 times x^{o(1)}: within the box its possible ratio is at most 2 to the power of the total exponent count. Restricting to boxes potentially meeting the product interval is an exact truncation; keep the true interval cutoff inside the resulting sum. Its Mellin separation costs only O(log x) total variation, even for a sharp interval. For clarity, replace interval endpoints by appropriate half-integers, then smoothly transition across a log width c/H_0 (or c/E_0) about each endpoint, preserving every integer value. Add fixed smooth buffers in the containing dyad. The resulting compact log-cutoff has Fourier transform O(1), O(1/|xi|) for 1<|xi|<=H_0, and O(H_0/xi^2) beyond, by its bounded total variation and derivative L1 bounds. Thus its Fourier L1 norm is O(log x). Higher derivatives permit truncation at a sufficiently large fixed power of x with arbitrarily power-small tail. The endpoint coefficient trivial absolute envelopes and all pattern costs are x^{o(1)} times the polynomial support size, so the truncation is valid even after summing the patterns. This proves (1) at every fixed epsilon, absorbing all logs and the phase twists. The same reasoning gives the trivial principal bounds O(E_0 x^{o(1)}) and O(H_0 x^{o(1)}), with no assertion of principal square-root cancellation.

Importantly, (1) would be false to infer from a generic bounded c_r: its proof uses the actual separate all-prime slot product.

## 2. The genuine prime/rough proxy factor

Let U be the original polynomial m dyad, and preserve its actual interval restriction. For the actual comparison sequences
\[
            \alpha_m=1_K(m)(I(m)-B_I(m))
\]
of #011 §07, I is prime or fixed-power roughness (least prime>x^gamma), and B_I(m)=c_I(m)1_{P^-(m)>W} with W=exp(sqrt L). Full-cell coefficients c_I(m) lie in [0,1] and the log cells have the original fixed width L^{-S_1}. We also allow the fixed-power rough-proxy variants when their ordinary ratios have the same bounded coefficient and full-cell interval structure. Then for all nonprincipal polynomial-height eta and polynomial-height Mellin frequencies,
\[
       \left|\sum_{m\in J}\alpha_m\eta(m)m^{it}\right|
                          \ll_\epsilon U^{1/2}x^{\epsilon+o(1)}
                                                               (2)
\]
on every subinterval J of this dyad. This is not asserted for arbitrary alpha satisfying only the original low-character discrepancy.

For I the prime indicator, (2) follows from shifted GRH prime sums. For true rough indicators or their W-rough base, use the R73 nonprincipal rough Dirichlet series
\[
                 \prod_{p>Y_0,\ p\nmid q}(1-\eta(p)p^{-s})^{-1},
\]
where the rough threshold Y_0=W or x^gamma (or the specified fixed-power proxy cutoff), and q is a modulus of eta. On Re s>=1/2+epsilon the tail logarithm is o(1) uniformly at polynomial heights by the shifted GRH prime-sum estimate and real partial summation, since Y_0 grows faster than any fixed log power, and higher powers converge absolutely. Deleted Euler factors at p|q cost o(1). The analytic continuation is pole-free there. Truncated Perron with the twist installed in the series gives O_epsilon(U^{1/2+epsilon}L^C) for an interval. The bounded c_I coefficient changes only on O(L^{S_1}) full-cell pieces of a dyad; sum their individual interval estimates. This gives (2). If eta is principal, use only the trivial O(U) bound here: original low-log time cell discrepancy does not automatically give arbitrary polynomial-time cancellation in the principal sector.

## 3. Actual full endpoint and long-cell primitive average

Let Z=U H_0, with U,H_0 of fixed positive polynomial heights in x. Let a_h^ee denote any of the actual h coefficients, possibly conjugated and with its slot phases changed as appropriate. Define the actual full endpoint
\[
      F_\chi(z)=\sum_{mh=z}\alpha_m\chi(m)m^{i\omega}a_h^\vee(h).
\]
Here chi can be any polynomial-height character and omega a polynomial-height frequency. For the specific original §05 endpoint F_0 or G_0, multiplying its invariant core by W_1(z)epsilon(z) gives exactly this form: m is W-rough, all group primes are <W, so z_*=mh_* and W_1(z)=W_1(h), epsilon(z)=epsilon(h). The remaining actual phases h^{i\varrho} and m phases can equivalently be put into the slot coefficient or the whole-z Mellin twist. Thus the following is an estimate for the **genuine full endpoint**, not an abstract ideal-core test.

For any other Dirichlet character eta and interval I in the containing product dyad, smooth Mellin separation of the interval as in §1 gives a product of the two genuine sums at each frequency:
\[
            A_{\chi\eta}(t)\ H_\eta(t).
\]
There is no separation of h by additional fictitious prime variables; these are exactly the factors from (1),(2), with their phases. Consequently, uniformly in polynomial heights and an extra z^{it} twist,
\[
 \left|\sum_{z\in I}F_\chi(z)\eta(z)z^{it}\right|
 \ll_\epsilon x^{\epsilon+o(1)}
 \begin{cases}
  \sqrt{U H_0},&\eta\text{ and }\chi\eta\text{ nonprincipal},\\
  H_0\sqrt U,&\eta\text{ principal},\ \chi\text{ nonprincipal},\\
  U\sqrt {H_0},&\chi\eta\text{ principal},\ \eta\text{ nonprincipal},\\
  U H_0,&\eta,\chi\eta\text{ both principal}.
 \end{cases}                                                  (3)
\]
Characters of different moduli are pulled back to their common lcm; induced conductors and missing unit factors are retained. For fixed nonprincipal chi and variable eta modulo r, among these characters at most two are exceptional: eta principal or its pullback equal to chi^{-1} (if such an eta exists at all). In the latter case the conductor of the inverse must divide r. This is why a raw bound using only the worst of the two partial principal cases in every character is unnecessary.

Let S_a=sum_{z in I, z=a mod r}F_chi(z)z^{it} for unit a mod r, chi nonprincipal. Orthogonality in eta gives the individual actual reduced-class estimate
\[
          |S_a|\ll_\epsilon x^{\epsilon+o(1)}
                \left(\sqrt Z+
                      \frac{H_0\sqrt U+U\sqrt {H_0}}{\phi(r)}\right).
                                                               (4)
\]
On an interval of length >=Z x^{-o(1)}, this is a power saving relative to its nominal class scale |I|/phi(r) for r<=Z^{1/2-c}, c>0 fixed, since the two partial-principal heights U,H_0 are fixed polynomial. The statement is a small signed linear residue sum at the indicated absolute scale, not an exact relative asymptotic for a positive population.

### Cauchy before an absolute residue sum

There is a stronger **aggregate** result. By Parseval in eta and (3),
\[
    \sum_{a\in U_r}|S_a|^2
       \ll_\epsilon x^{2\epsilon+o(1)}\left(
                   Z+\frac{H_0^2 U+U^2 H_0}{\phi(r)}\right).
                                                               (5)
\]
For any bounded periodic residue coefficient c(a), its weighted actual endpoint sum is at most
\[
 x^{\epsilon+o(1)}\left(\sqrt{\phi(r)Z}
                              +H_0\sqrt U+U\sqrt {H_0}\right),
                                                               (6)
\]
by Cauchy and sum_a |c(a)|²<=phi(r). Keeping the latter true squared norm gives the corresponding sparse-weight version of this inequality. Thus for a dense arbitrary mask on unit classes and a long product interval, the relative linear cancellation extends all the way to **r<=Z^{1-c}**, with fixed margin. This uses actual primitive-conductor exceptional structure and an L2 average, not an l1 decomposition of the residue mask.

For simultaneous variable chi mod r, define S_{chi,a} as above. Sum the Parseval square from (5) over chi nonprincipal. There are at most phi(r)^2 ordinary (chi,eta) pairs and at most phi(r) occurrences of each exceptional case. Therefore
\[
      \sum_{\chi\ne1,a}|S_{\chi,a}|^2
            \ll_\epsilon x^{2\epsilon+o(1)}
                   (\phi(r)Z+H_0^2 U+U^2H_0).
\]
If periodic functions c_chi(a) obey sum_chi |c_chi(a)|²<=1 at each unit a, Cauchy *before* the absolute chi or a sum gives
\[
       \left|\sum_{\chi\ne1,a}c_\chi(a)S_{\chi,a}\right|
        \ll_\epsilon x^{\epsilon+o(1)}
               \left(\phi(r)\sqrt Z
                       +\sqrt{\phi(r)}(H_0\sqrt U+U\sqrt {H_0})\right).
                                                               (7)
\]
For example c_chi(a) can be the normalized multiplicative Fourier coefficients in a ratio variable of any bounded actual mask W_a(rho) (Parseval in rho proves the hypothesis exactly). This avoids the possibly exponential separated L1 budget on a genuine endpoint. It is a relative power saving on long intervals for subpower r, or with fixed margins r<sqrt Z and r<min(U,H_0). The result is about linear residue functionals of one endpoint, not a product of two displaced actual endpoint cores.

## 4. Actual raw opposite-mask exceptional-sector cancellation

The two exceptional character types in (3) can be paid substantially better for the **literal raw opposite mask** by examining its actual rational residue map. This permits r up to any fixed margin below sqrt Z in the aggregated *one-endpoint linear* expression, without the additional r<min(U,H_0) restriction of (7).

Use the exact +3 raw offdiagonal identities of R44:
\[
  mn=2eh+3,\quad m'n=2eh'+3,\quad
  m'-m=2ek,\quad h'-h=kn,\quad z=m'h,\quad z+3k=mh'.
\]
For a prime p>3 with p not dividing k, retain unit row factors m,m' and a unit z. Write rho=m'/m mod p. The opposite values are P=mn-2=2eh+1 and P'=m'n-2. The identities imply
\[
      P=1+(1-1/\rho)z/k,\qquad
      P'=1+(\rho-1)(z+3k)/k.
\]
Thus the forbidden unit ratios for the two opposite divisibility tests are
\[
              R_1(z)=\frac z{z+k},\qquad
              R_2(z)=\frac{z+2k}{z+3k}.                       (8)
\]
A pole or nonunit ratio is simply omitted from the forbidden *unit* set. The two ratios, when both defined and units, are distinct because their equality would give 2k²=0 mod p. This is a literal integer-derived relation for the raw edge; it is not the R48 homogeneous replacement on nonraw comparison branches. We have not inserted these literal values into the latter.

On units z and rho mod p let W_z(rho) be 1 if rho avoids both ratios and 0 otherwise, and define
\[
       c_\chi(z)=E_{\rho\in U_p}W_z(\rho)\overline{\chi(\rho)},
       \qquad \widehat c_\chi(\eta)=
                    E_{z\in U_p}c_\chi(z)\overline{\eta(z)} .
\]
For nonprincipal chi the coefficient is exactly minus the sum of the barred-character values at the existing forbidden ratios, divided by p-1. Both ratios (8) are rational Mobius bijections of the projective line, restricted by a bounded number of excluded arguments and values. Thus their full nonprincipal character sums on the permitted unit z are O(1), giving
\[
                         |\widehat c_\chi(1)|\ll p^{-2}.
\]
For the second exceptional eta=chi^{-1}, in the first ratio the character factor simplifies exactly to chi(z+k), whose sum is again O(1) after the finite exclusions. The second factor equals
\[
             \chi\left(\frac{z(z+3k)}{z+2k}\right).
\]
It has three distinct simple affine zeros/pole at 0,-3k,-2k; it is not a power of the order of any nonprincipal chi. Weil therefore bounds its complete sum by O(sqrt p), with the finite deleted residues costing O(1). Consequently
\[
                         |\widehat c_\chi(\chi^{-1})|
                                                   \ll p^{-3/2}.  (9)
\]
The same order bound for the conjugate orientation follows from the rational functions in (8) with one additional simple z power; at least one distinct zero/pole has exponent +/-1. We use the displayed convention below. For principal chi and eta principal the coefficient is at most one in magnitude, since W_z takes values in [0,1]. All estimates are uniform in nonzero k mod p.

Now take any squarefree r<=x^C whose prime factors exceed three and are coprime to k. Retain the unit z and rho sector at every such prime. By CRT this literal raw mask is a product of the local W's, and its double Fourier coefficients factor into their local ones. Their whole squared norm is at most one, by two-dimensional Parseval with the normalized unit product group. Summing the exceptional coefficients in absolute value and using (9) yields
\[
       \sum_\chi |\widehat c_\chi(1)|
              \le\prod_{p|r}(1+C/p)=x^{o(1)},\qquad
       \sum_\chi |\widehat c_\chi(\chi^{-1})|
              \le\prod_{p|r}(1+C/\sqrt p)=x^{o(1)}.        (10)
\]
For the last estimate, sum_{p|r}1/sqrt p <=sqrt(omega(r) sum_{p|r}1/p)=O_C(sqrt(L log L))=o(L); this is uniform for polynomial r and does not require r prime. Fixed small exceptional primes outside the unit sector were never included. Prime divisors of k are also excluded from r in this result.

Apply the exact double Fourier coefficients to the actual full first endpoint, in the convention above:
\[
   \mathcal T_I=\sum_{\chi\ne1}
       \sum_{z\in I,\ (z,r)=1} c_\chi(z)F_\chi(z)z^{it}.
\]
Here c_chi(z) is the physical raw mask coefficient in (8) extended periodically to integers, with no dependence on the other endpoint weight. Expand it in eta; its coefficient at the exceptional eta settings is exactly (10). Unit restrictions are supplied by the eta characters extended by zero, not by ignoring nonunit z. For the ordinary (chi,eta) sectors, Cauchy with the squared double Fourier norm <=1 and at most phi(r)^2 coefficients, together with the sqrt Z bound of (3), gives O(x^{epsilon+o(1)} phi(r) sqrt Z). The first and second exceptional partial-principal sectors separately cost only x^{o(1)} times H_0 sqrt U and U sqrt H_0, by (10). Therefore
\[
        |\mathcal T_I|\ll_\epsilon x^{\epsilon+o(1)}
                   (\phi(r)\sqrt Z+H_0\sqrt U+U\sqrt {H_0}).
                                                               (11)
\]
The same bound holds with any scalar coefficients of absolute value <=1 depending on chi alone. This is a relative power saving on a long interval of size >=Z x^{-o(1)} for r<=Z^{1/2-c}, c fixed, with no additional r<min(U,H_0) restriction. For a subpower primorial formed from selected actual mask primes it in particular avoids the generic separated L1 cost computed in R77. The actual primitive Fourier phases and both literal raw-root exclusions, not just their principal frequencies, entered this estimate. By comparison, when a periodic family is arbitrary with no distinguished exceptional coefficients, the weaker grouped (7) is the unconditional bound from the two factor transforms.

## 5. The principal sector on genuine logarithmic long cells

The complete raw-mask **linear** endpoint, including the previously omitted principal chi, can be bounded if one stays on the original log-frequency range of the genuine proxy discrepancy. Assume the interval I has length >= Z/L^C for a fixed C, the outer Mellin twist t_0 and branch endpoint shifts have fixed logarithmic-power bounds, and the actual prime/rough proxy has the original discrepancy (ti:actual-discrepancy) at a sufficiently large fixed exponent B. Its cell precision is chosen after B as in the original parameter order.

At a prime p of the raw mask, c_1(z)=1-j(z)/(p-1), with j(z)=2 except at a bounded number of unit z where one of (8) has a pole or a nonunit value. Thus for eta nonprincipal its z Fourier coefficient is O(p^-2). After CRT,
\[
          \sum_\eta|\widehat c_1(\eta)|
                    \le\prod_{p|r}(1+C/p)=x^{o(1)} .
\]
In the sectors chi principal and eta nonprincipal both actual product components have nonprincipal characters, so (3) bounds their complete aggregate by sqrt Z x^{epsilon+o(1)}. Only the pair chi=eta=1 remains.

For this pair the unit restriction on m arising from the principal character modulo polynomial r does not destroy the original low-frequency proxy discrepancy. Every m in its support is W-rough, so primes of r at most W are already passed. The discarded m multiples at larger primes of r have total (absolute) weight at most
\[
                 O(U\log x/W+\log x),
\]
using |alpha|<=1 and the elementary count per prime p|r of O(U/p+1). Since U is polynomial and W=exp(sqrt L), this is smaller than U L^{-D} for every fixed D. Original discrepancy at the principal character of modulus one and real partial summation in m therefore give ordinary, unit-restricted alpha sums O(U L^{-B'}) at all needed logarithmic-power frequencies; one may choose B' arbitrarily large by choosing the original B sufficiently large. This is not an assertion of principal cancellation at arbitrary polynomial frequencies.

To separate the product interval here use a different cutoff from §1: smooth its endpoints in log windows of width L^{-A_1}, with A_1 a sufficiently large fixed number (A_1>C). The difference from the original interval is supported in boundary strips of O(Z L^{-A_1}+1) integers. The actual full core pointwise envelope from §05 is
\[
     |F_\chi(z)|\ll L^{C_1}\tau(z)^2.
\]
Indeed |a_h(h)|<=L^{C_h}tau(h_*) and summing over m|z gives this bound, since |alpha|<=1. Fixed divisor moments on the containing dyad therefore give the absolute sum over the boundary strips at most O(Z L^{-A_1/2+C_2}) by Cauchy. This applies with the unit restriction and harmless twist as well. The smoothing may be Mellin-separated and truncated at a sufficiently large fixed **logarithmic-power** height: its derivatives have fixed log powers depending on A_1, and higher derivatives give an arbitrarily small inverse-log Fourier tail with a larger fixed truncation exponent. Absolute errors in the tail are paid by the actual coefficient L1 norm O(Z L^{C_3}). Then on the retained frequencies the alpha principal sum is O(U L^{-B'}) as just proved, while h's actual interval principal sum has trivial upper O(H_0 L^{C_h'}) by its divisor envelope. Including the bounded-power Mellin L1 loss, we obtain
\[
   \left|\sum_{z\in I,(z,r)=1} F_{\chi_0}(z)z^{it_0}\right|
                                    \ll_D Z L^{-D}
\]
for any prescribed fixed D, by first choosing A_1 and the Fourier truncation, then the original discrepancy exponent B and its required proxy precision. There is no dependence of the divisor and physical coefficient exponents on that proxy precision. Here chi_0 denotes the principal character modulo r; the product unit restriction is part of the displayed sum.

Together with (11) and the chi principal/eta nonprincipal estimate, the exact full raw-mask linear expression on such cells satisfies
\[
 \left|\sum_{\chi\bmod r}
       \sum_{z\in I,(z,r)=1}c_\chi(z)F_\chi(z)z^{it_0}\right|
 \ll_{D,\epsilon} Z L^{-D}
        +x^{\epsilon+o(1)}
          \bigl(\phi(r)\sqrt Z+H_0\sqrt U+U\sqrt {H_0}\bigr). \tag{12}
\]
For r coprime to k, squarefree and below sqrt Z by a fixed margin, this pays arbitrary fixed logarithmic accuracy on original log-width cells, with the actual raw opposite ratio mask and **without** its exponential generic separation coefficient budget. This remains a one-endpoint linear estimate. The far physical graph product does not follow by applying this bound twice.

## 6. Precise analytical limitation

Equations (4)–(11) are estimates for the linear averages of actual full endpoints over a long product cell or a residue union thereof. They are not assertions of relative cancellation in every individual short physical block, whose length may be far below the nominal square-root error. In particular the original masked Type-II quadratic contains
\[
              \sum_z \overline{F_\chi(z)}G_\chi(z+3k)
                                  \times\text{physical mask/graph weights},
\]
not a single F_chi times a prescribed periodic residue test. The other genuine endpoint is in general neither constant on a long cell nor periodic in the mask modulus. It cannot be treated as a c_chi(z) of the kind bounded in (7) or (11). The exact raw ratio (8) must also not be assigned to abstract nonraw comparison patterns without their correct determinant reconstruction. We have retained the actual shifted graph residual as a separate unproved comparison throughout. These results strengthen the real one-endpoint/long-cell conductor input, not the conjectured simultaneous covariance, and do not provide a positive twin-prime lower.
