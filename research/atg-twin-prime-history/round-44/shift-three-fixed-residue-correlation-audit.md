# R44: the source shifted correlation for +3 and fixed residue masks

Audit of the fixed public OpenAI source, commit [0364b3e06d1c3b91010358658966a9ae79491f15](https://github.com/openai/math/tree/0364b3e06d1c3b91010358658966a9ae79491f15). This note concerns #011's **shifted-correlation and companion graph inputs**, with the interface to the determinant and residue restrictions in its Type II proof. The extraction and separate congruence theorem modifications are other parts of the R44 work. No positive prime atom is claimed solely from a shifted-correlation estimate.

The primary files inspected are:

* [#011, §03, actual shifted-correlation proof](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/03-shifted.tex), particularly the theorem at lines 77–103, graph inputs 112–240, endpoint stripping 242–386, comparisons 387–743 and order of choices 746–756.
* The companion *Weighted dilation graphs, smooth shifted primes and totient fibers*: [02-transference.tex](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/02-transference.tex), the Physical Operator definition, Local Transference theorem, memory compatibility argument and Endpoint Pairing corollary; and [03-ideal-kernels.tex](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/03-ideal-kernels.tex), the residual ideal operator theorem and integer bilinear estimate.
* The source ordinary/group support [#011 §04](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex), lines 20–80; and the exact off-diagonal interface of [§05](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex), lines 284–325, 332–359 and 401–464.

## 1. The graph theorem already permits the new actual displacement

In §03 the endpoint core consists of the factorization \(mpr=n_*\), with the same original rough sequence on m, an actual designated prime p of fixed positive-power height below \(x^{1/4}\), a bounded coefficient on r, and fixed logarithmic-power character and Mellin frequencies. The same sign choice is made at both endpoints:
\[
       \varepsilon(n)=1\quad\hbox{or}\quad
       (-1)^{\sum_{p\in\mathcal P}v_p(n)}.
\]
The theorem assumes one endpoint's prescribed character--Mellin discrepancy. Its displacement parameter is an **arbitrary** nonzero integer \(K\) satisfying \(|K|\le L^C\), \(L=\log x\); the raw harmonic sum is between \(z\) and \(z+K\), with positive positions and \(Z=xL^{O(1)}\). It is not specialized to \(K=1\) or to a shift prime to some fixed small modulus. The replacement \(K=3k\), \(k\ne0\), \(|k|\le L^{C'}\), simply enlarges a fixed exponent.

The companion's Physical Operator definition has the same general integer displacement \(N'=N+KD\) (02-transference lines 90–108); its ideal multiplier is uniform in the real translation frequency. Its only relevant small-prime divisibility check is that all group primes exceed \(|K|\) for large x (lines 347–355), so a label active at both endpoints divides D rather than K. This remains true for \(K=3k\), since every group prime is at least \(\exp(L^a)\) for fixed \(a>0\).

The operator, normalization and selected label sets need no change. The raw graph dilation is removed by writing \(D=D_RD_C,\ N=D_Rw,\ N'=D_Rw'\). The exact displacement after removing the shared part is \(w'-w=KD_C\); the raw pattern has \(D_C=1\). The shared group sign cancels in the two-endpoint product by complete multiplicativity, independently of the value of K. The absolute row bounds, endpoint norms, ideal contractions, overlap estimates and comparison weights are identical. The minor arc multiplier estimates explicitly approximate \(K\theta\); the extra factor 3 is absorbed in the same fixed log-power arc budget. All Mellin and prime-polynomial estimates in the major arc proof depend on the factor heights and log frequency bounds, not the arithmetic sign or parity of \(K\).

Thus the new displacement \(3k\) falls under the original shifted-correlation theorem, provided the Type II determinant and exact algebraic unit restrictions producing that shift are satisfied.

## 2. A general finite-residue strengthening, without changing the graph

A residue condition on the **stripped** positions \(w,w'\) is not automatically invariant under the shared dilation. In particular inserting \(\chi(N)\) alone would leave an unwanted factor \(\chi(D_R)\). The following elementary endpoint-gauge argument supplies the required strengthening, without any new ideal theorem.

Let \(Q\) be fixed, or more generally a fixed power of L. Let \(\rho\) be any bounded function on \((\mathbb Z/Q)^2\), with \(|\rho|\le1\). Under the exact §03 theorem hypotheses, its conclusion remains true with the extra factor \(\rho(z,z+K)\), after enlarging the fixed accuracy exponent B. This includes one or two unit/nonunit residue selectors and arbitrary fixed congruence relations between the endpoints.

To prove this, in the lifted physical pairing insert the bounded multiplier
\[
                 \rho(ND^{-1},N'D^{-1})\pmod Q.                          \tag{1}
\]
Every genuine D is a product of group primes, all exceeding Q for large x; thus D is a unit at Q even with repeated auxiliary labels. Define this bounded periodic function to be zero on the unused nonunit values of D. Its complete three-variable additive expansion on \((N,N',D)\bmod Q\) has at most \(Q^3\) terms, each coefficient bounded by one. For each term the factor on D is
\[
              e(jD/Q)=e(-jN/(KQ))\,e(jN'/(KQ)),                           \tag{2}
\]
since \(N'-N=KD\) as an integer identity. No inverse of K modulo Q is used; negative K causes no problem. The other two factors are already endpoint phases. Consequently each term is a pairing for the **unchanged** physical graph operator, with only bounded endpoint multipliers. No modification of its kernel \(K_\nu\), its shared labels, or the ideal family is needed.

This is a legitimate application of the companion Endpoint Pairing Corollary: the first endpoint must be independent of its mark list, with sup bound \(\exp(O(\sqrt L))\) and the stated \(X^{1/2}L^{C_3}\) norm bounds; the second has the norm bound. Our added endpoint multipliers depend only on the integer position, have modulus at most one, and preserve the same norm and support bounds. The possibly large *additive* frequencies in (2) need not be Mellin-separated: they are inserted directly as unit phases on position vectors, and the corollary imposes no smoothness or Mellin-frequency condition on these vectors. The ideal family from companion §4 is unchanged; its big prime groups remain full intervals. The \(Q^3\) coefficient cost is only a fixed logarithmic power, paid in the prescribed physical accuracy.

After stripping the same shared labels as in §03, (1) becomes
\[
                   \rho(wD_C^{-1},w'D_C^{-1})\pmod Q .                   \tag{3}
\]
This equality holds even with shared repeats, because all actual D factors are units at Q. The original overlap estimates continue to apply as absolute estimates with a bounded extra multiplier. In the raw pattern \(D_C=1\), (3) is exactly the desired \(\rho(w,w')\).

For a comparison pattern the two free products \(D_A,D_B\) satisfy \(D_C=D_AD_B\). Partition them into their residue classes modulo Q. On each pair of classes the inverse of \(D_C\) is a fixed unit. This introduces only bounded factors depending separately on \(D_A,D_B\), with at most \(Q^2\) choices, and leaves the original two independent product laws and their log-cell restrictions unchanged. Then expand the remaining bounded periodic function of \(w,w'\) in additive characters of the two endpoint residues, with at most \(Q^2\) terms. We obtain exactly the original comparison convolution and its free-product multiplier, with bounded extra weights on each free product and a periodic additive twist on each endpoint.

For the comparison Fourier estimate, the original minor arc bound still applies to those bounded free weights, since the integer bilinear estimate allows arbitrary missing coefficients. The endpoint periodic phases do not alter either L2 norm. On its major arcs, an endpoint twist \(e(jw/Q)\) simply translates the rational center \(h/r\) to \(h/r+j/Q\); in reduced form the denominator is at most \(Qr\). The same fixed logarithmic-power denominator bound and arc width apply, after enlarging the allowed fixed exponent. The number of terms is only logarithmic-power.

The original proof at this rational center removes one small prime mark \(p_s\) and writes \(w=mp_s p r'\). The three factors \(m,p_s,p\) are units on every new rational-center modulus: \(m\) is W-rough with \(W=\exp(\sqrt L)\), \(p_s\ge\exp(L^a)\), and \(p\ge x^\tau\) for fixed \(\tau>0\). No unit assumption is needed on \(r'\): as in the exact §03 argument, fix its gcd with the rational denominator and place the residual gcd restriction and induced character in its bounded coefficient. Hence the enlarged-center character expansion is valid for these periodic masks, including on originally nonunit endpoint classes. The character on m still has fixed logarithmic-power modulus. The Mellin energy conversion, product polynomial separation, sparse exceptional times from the small-prime factor, long prime polynomial bound, and last low-time discrepancy estimate then apply without any analytic modification. Choose B last after the enlarged finite modulus/exponent costs. All overlap and Fourier-tail bounds retain their original arbitrary-log accuracy.

This proves the claimed fixed-residue strengthening of the exact §03 theorem. It is a bounded periodic-mask extension on the real positions; it does **not** apply to an arbitrary positive-power modulus, a power number of residue classes, or a new group law.

For the specific case of a unit residue selector one can use a shorter equivalent argument. Expand the selector in multiplicative characters. To obtain a single factor \(\chi(w)\), insert \(\chi(N)\overline\chi(D)\) in the lifted pairing. Fourier-expand \(\overline\chi(D)\) additively and use (2); stripping produces \(\chi(w)\overline\chi(D_C)\). This is the same raw factor and the same bounded free-product weights. The two-variable periodic argument above additionally handles nonunit classes without requiring a multiplicative character there.

## 3. The prescribed cyclic class and source unit support

Use a sufficiently large **fixed** prime M and a primitive residue \(a\bmod M\) with \(a\ne2,3\bmod M\), as in the R43 full-candidate omission work. Put \(Q=6M\). The desired shifted prime variable is
\[
             N_+=2u+3,\qquad N_+\equiv1\pmod6,\quad N_+\equiv a\pmod M.
\]
Call its unique class modulo Q \(b_+\). It is a unit, since a is primitive and hence nonzero. The adjacent \(p=2u+1=N_+-2\) lies in the unit class \(5\bmod6,\ a-2\bmod M\). The source u is a unit modulo \(M\) because its class is \((a-3)2^{-1}\bmod M\), nonzero by the \(a\ne3\) hypothesis. The mod-3 condition is \(u\equiv2\bmod3\); the actual source also forces u odd, so \(u\equiv5\bmod6\) and \(N_+\equiv1\bmod12\). Equivalently the correct class of u is one reduced class modulo \(6M\). These facts are exact finite CRT conditions, not a claim of an asymptotic main in them.

Why this agrees with the actual source support: §04 has all ordinary and group primes at least \(L^{20}\) for sufficiently large x. Its support is exactly built from such slots and group factors, so u is odd and has no prime divisor of the fixed Q. The same is true of its actual e,h factors in every allocation branch. The original sign has only group-prime valuations. The constant change from \(2u+1\) to \(2u+3\) introduces no additional group prime or sign; 3 is a fixed small non-group prime and both the ordinary and group palettes are unchanged.

For a product \(mn=N_+\), the fixed **unit** class of \(N_+\) can in fact be imposed before Type II by the simpler exact character expansion
\[
 1_{mn\equiv b_+\ (Q)}
    =\frac{1}{\varphi(Q)}\sum_{\chi\bmod Q}
                         \overline{\chi(b_+)}\chi(m)\chi(n).               \tag{4}
\]
This also handles any nonunit factors correctly (all terms and the indicator then vanish). For each term the prescribed sequence becomes \(\alpha_m\chi(m)\), the arbitrary coefficient sequence becomes \(\beta_n\chi(n)\); magnitudes and rough support are unchanged. If a later discrepancy test is at a log-power modulus, the product character is at most Q times that modulus, so choose the original discrepancy exponent larger by the fixed modulus budget. The normalized coefficient mass in (4) is one. Thus no new residue mask on the stripped w variable is required for this specific *unit product class*. Section 2 supplies the more general option when such a mask is actually pulled back to the stripped endpoints.

The useful further consequence for a model weight at \(p=N_+-2\) is that any odd log-power divisor \(d\) coprime to Q in an allowed log-roughness pin \(d\mid p\) imposes \(N_+\equiv2\bmod d\), again a unit residue. The combined CRT class modulo \(Qd\) can be introduced by the same pre-Cauchy character expansion. Primes in Q are already excluded by the fixed unit classes. Fixed log-power sieve coefficient costs and character conductor exponents can thus be paid by the ordinary order of accuracy choices in a shifted Type II application. This does not establish a fixed-positive-power second mask, and the separate lower/extraction proof still has to be checked.

## 4. Exact +3 determinant interface to the shifted theorem

The elementary determinant check identifies what §05 must preserve. In the two Cauchy representations replace the two equations by
\[
                   mn=2eh+3,\qquad m'n=2eh'+3 .
\]
The source e is a product of allowed large ordinary primes, hence \(3\nmid e\). Any common divisor of \(n\) and \(2e\) divides 3; it is therefore one. Subtraction now gives a unique integer k,
\[
      m'-m=2ek,\qquad h'-h=kn,\qquad
      w=m'h,\qquad w'=mh',\qquad w'-w=3k.                                 \tag{5}
\]
The log-power allocation lower bound for e gives the same nonzero \(k=O(L^{K_0+C_s})\) range off the diagonal. For the reverse direction, from the positive endpoint factorizations and \(w'-w=3k\), first require \(m'\equiv m\bmod 2|k|\) and set \(e=(m'-m)/(2k)>0\). The exact identity is
\[
                     m(h'-h)=k(2eh+3).
\]
The rough support makes \(m\) a unit at k for large x, so \(n=(2eh+3)/m\) is integral, positive on the same support, and \(h'-h=kn\). Substitution recovers the second equation. To retain the actual condition \(3\nmid e\) after any Cauchy enlargement of the e sum, impose the exact difference
\[
         1_{m'\equiv m\ (2|k|)}-1_{m'\equiv m\ (6|k|)} .                  \tag{6}
\]
This is valid also when \(3\mid k\): the latter condition means precisely that \(3\mid (m'-m)/(2k)=e\). Both indicator terms are unit character expansions because the signed m and m' have no prime divisor \(\le W\); their moduli are fixed log powers. Their combined coefficient cost is at most two. The source's true h factors are also all prime-to-3, so on the reconstructed positive incidence n is automatically prime-to-3 once e is. If a Cauchy proof temporarily enlarges the n support, the e unit condition (or an equivalent explicit n unit condition) is essential to avoid the invalid unrestricted inference \((n,2e)=1\) from the +3 equation alone.

The smooth pullback of \(n/V\) changes only its last term from \(1/(mV)\) to \(3/(mV)\). Specifically
\[
 \frac nV=\frac1V\left(\frac{(m'-m)w}{kmm'}+\frac3m\right).
\]
Thus the same fixed-dimensional log-derivative bounds and Fourier separation have unchanged logarithmic costs. The character moduli in (6), the factor-characters in (4), and the existing ordinary-prime twist still lie in the §03 input range. The group identities \(w_*=m'h_*, w'_*=mh'_*\), and the exact marked weights and common parity signs are unchanged, because the rough m,m' have no group prime. The correlation entered by this interface is precisely the \(K=3k\) case already verified in §1. The remaining §05 Cauchy, cutoff, absolute-error and parameter choices are audited separately in the team.

## 5. Scope

The source shifted-correlation theorem and its companion graph contracts admit the +3 displacement; we have also given an exact bounded fixed/log-power-periodic endpoint extension that handles shared dilation correctly. The required unit and support conditions for the cyclic class and the determinant interface are explicit. The finite prime 3 does not alter the graph prime palettes or the common parity sign.

These statements use the published theorem's own character–Mellin discrepancy hypotheses and its stated long-prime analytic input, not a new general distribution theorem for polynomial masks. They do not independently establish the modified Type II theorem until all the §05 algebra, cutoff and coefficient details have been verified, nor the shifted prime extraction until the separate congruence, local model and sieve constants in §§06–07 are checked. In particular no positive model prime atom or twin-prime infinitude follows from this audit in isolation.
