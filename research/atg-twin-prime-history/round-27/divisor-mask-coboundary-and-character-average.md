# The divisor-mask inverse phase is a multiplicative coboundary

R27 paper calculation and analytic audit. The baseline is the original Type II argument in [OpenAI #011, §5](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex), and the endpoint correlation machinery in its [§3](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/03-shifted.tex). We analyze only the masked off-diagonal in that construction. No new weighted prime comparison or Lean theorem is claimed. The coboundary identity in §1 is from the research lead; the character and phase calculations below check its exact scope and costs.

## 1. Exact ratio congruence and its coboundary

Write the two off-diagonal rows as
\[
 mn=2eh+1,\qquad m'n=2eh'+1,
 \qquad d\mid mn+2,\quad d\mid m'n+2,
\]
where \(d>1\) is squarefree and coprime to 6. These are the **same original rows**; no replacement of the shifted integer is made. As in the source, \(m'-m=2ek,\ h'-h=kn,\ z=m'h,\ z+k=mh'\) with integer \(k\ne0\). The two extra divisibilities imply \((n,d)=1,\ d\mid m'-m\); and \(2eh+3\equiv0\bmod d\) implies \((eh,d)=1\). Thus \(d\mid k\) and \(m,m',h,h',z,z+k\) are all units at d. Write \(k=dr\), allowing either sign of the nonzero integer r.

Put \(Q=2|k|d\). In the intended rough-factor ranges m and m' are also units modulo \(2r\), as their small prime factors are excluded and \(|r|\le L^{O(1)}\), where \(L=\log x\). The extra congruence is exactly
\[
 m'-m\equiv -3km' z^{-1}\pmod{kd},
 \qquad R_{k,d}(z):=m'/m\equiv 1+k y(z)\pmod Q,              \tag{1}
\]
where \(y(z)\) is the even class modulo \(2d\) satisfying \(y(z)\equiv -3z^{-1}\bmod d\). For example, (1) follows by substituting \(e=(m'-m)/(2k)\) and \(h=z/m'\) into \(2eh+3\equiv0\bmod d\). The linearized inversion is valid since \(k^2\) is divisible by \(kd\); use the even lift to impose the original condition \(m'-m\equiv0\bmod2k\) as well. Conversely (1), together with the original determinant identities, gives the two extra divisibilities.

Separate \(Q=Q_dQ'\), where \(Q_d=\prod_{\ell\mid d}\ell^{v_\ell(Q)}\) and \((Q',d)=1\). On integers v coprime to d define the completely multiplicative CRT phase
\[
  \Phi(v)\equiv v^{-3}\pmod{Q_d},\qquad \Phi(v)\equiv1\pmod{Q'} .
\]
For each \(\ell\mid d\), \(v_\ell(Q_d)=v_\ell(k)+1\le2v_\ell(k)\), so \(k^2\equiv0\bmod Q_d\). Thus
\[
 \frac{\Phi(z+k)}{\Phi(z)}
 = (1+k/z)^{-3}\equiv 1-3k/z\pmod{Q_d}.
\]
On \(Q'\) the quotient is 1; this matches \(1+k y(z)\) since \(Q'\mid2|k|\) and y is even. Therefore (1) is exactly
\[
 \boxed{\quad m'\Phi(z)\equiv m\Phi(z+k)\pmod Q.\quad}       \tag{2}
\]
This verifies the composite r, negative k, and parity cases. In particular the normalized character expansion of (2) supplies
\[
 \frac1{\varphi(Q)}\sum_{\chi\bmod Q}
       \chi(m')\overline{\chi(m)}
       \chi(\Phi(z))\overline{\chi(\Phi(z+k))}.               \tag{3}
\]
Write \(\chi=\chi_d\chi_{Q'}\) by CRT. Since \(\chi(\Phi(z))=\chi_d(z)^{-3}\), the extra two endpoint phases are an identical multiplicative phase \(\chi_d^3\) in the conjugate-paired endpoint cores. They cancel **exactly** under any shared dilation prime to d, just as a common unit sign does in the original §3. Zero-extension of the Dirichlet character keeps the unit requirement. Group primes dividing d can be removed from the marking prime sets at negligible reciprocal mass \(O(L e^{-L^a})\) when the groups start at \(\exp(L^a)\), as in the source; the remaining phase calculation is exact.

No additive Fourier completion of the inverse z is required by (3). The extension of the full analytic graph estimates, particularly their required relative modulus saving, is a separate issue.

## 2. A genuine obstruction to naive inverse-phase completion, and an alternative lift identity

For reference, the prior inverse form in (1) is still informative. The kernel of \(U_Q\to U_{2|k|}\) is \(\{1+2kj:j\bmod d\}\), with its multiplication corresponding to addition of j, since \(d\mid k\). Restrictions of the normalized characters in (3) are uniform over its d characters. Before using (2), their coefficient phase is of the form
\[
 f_c(z)=1_{(z,d)=1}\,e_d(cz^{-1}),\qquad c\bmod d,
\]
where a fixed unit multiple of the label c absorbs the factor \(3/2\). The additive Fourier expansion on \(\mathbb Z/d\) has coefficients
\[
 \widehat f_c(t)=\frac1d\sum_{v\bmod d}^{*}e_d(cv^{-1}-tv)
              =\frac{S(c,-t;d)}d .
\]
For each prime \(\ell\mid d\) and \((c,\ell)=1\), [Weil's bound for prime Kloosterman sums](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) gives \(\max_t|\widehat f_c(t)|\le 2/\sqrt{\ell}\) at the local prime \(\ell\) (the t=0 Ramanujan sum also satisfies this). Parseval gives \(\sum_t|\widehat f_c(t)|^2=(\ell-1)/\ell\), so
\[
 \frac{(1-1/\ell)\sqrt\ell}{2}
       \le \sum_{t\bmod\ell}|\widehat f_c(t)|\le\sqrt{\ell}.
\]
CRT multiplies these norms, with unit rescalings of c and t. Therefore for squarefree d and primitive c
\[
 \frac{\varphi(d)}d\frac{\sqrt d}{2^{\omega(d)}}
      \le \|\widehat f_c\|_1\le\sqrt d.                       \tag{4}
\]
Primitive c have proportion \(\varphi(d)/d=d^{-o(1)}\); even their normalized contribution to the absolute Fourier coefficient mass is \(d^{1/2-o(1)}\). This shows why pointwise Kloosterman cancellation plus separate log-saving shifted correlations would not justify the desired power-level mask. It does not disprove a correlated average over d and frequencies.

There is also an exact graph-lift identity avoiding this absolute completion: lifting a raw endpoint \(z\) to \(N=\mathcal D z\) with a common marked-prime dilation \(\mathcal D\) gives
\[
                   e_d(c/z)=e_d(c\mathcal D/N).
\]
The physical edge is \(N'=N+k\mathcal D\); \(k\in d\mathbb Z\), so in the residue sector \(N\equiv v\bmod d\) the row's new multiplier is \(e_d(c\bar v\mathcal D)\), i.e. \(\Theta\) translated by \(c\bar v/d\). For a comparison dilation \(\mathcal D=D_RD_C\), stripping the shared part \(N=D_R w\) instead gives \(e_d(cD_C/w)\). This follows exactly from inverses of units; a graph transfer based on it would need appropriate sector-uniform analytic bounds. The coboundary (2) avoids even that residue-dependent multiplier.

## 3. Normalized character averages and large-conductor discrepancy

Let \(\alpha_m\) be bounded by \(L^C\) on \([U,2U]\), and let \(\chi_0\) be any fixed small twist. For an interval I and a real t, the usual orthogonality and Cauchy--Schwarz give
\[
 \frac1{\varphi(Q)}\sum_{\chi\bmod Q}
 \left|\sum_{m\in I}\alpha_m\chi(m)\chi_0(m)m^{-1+it}\right|^2
 \ll L^{2C}(1/Q+1/U).                                       \tag{5}
\]
Indeed there are at most \(1+U/Q\) integers in any one residue class. This estimate is uniform in t. To pass from a single test to all tests in source (ti:actual-discrepancy), use a mesh in m of width \(U/L^{A}\) for the interval endpoints, A sufficiently large. Use also a mesh of width \(L^{-B-C-2}\) (or smaller) for t in \([-L^B,L^B]\): the derivative in t is \(O(L^{C+1})\). The total number of tests, including all characters of modulus \(\le L^B\), is a fixed power of L, and these nets give errors much smaller than \(L^{-B}\). Markov and a union bound give an exceptional fraction \(\ll_{B,C}L^{C'(B,C)}(1/Q+1/U)\). For sufficiently large polynomial Q almost all normalized terms thus meet the old small-conductor discrepancy condition after absorbing their large twist into \(\alpha\). For Q bounded by a fixed log power one instead increases the original discrepancy exponent.

There is a necessary correction when using the new coboundary: the effective character on m, after the common endpoint phase is included, is
\[
                  \widetilde\chi=\chi_d^2\overline{\chi_{Q'}}.
\]
Indeed at \(z+k=mh'\) the factor is \(\overline\chi(m)\chi_d(mh')^3\), and the analogous first endpoint is its conjugate. The map \(\chi\mapsto\widetilde\chi\) has multiplicity \(2^{\omega(d)}\), not one: it squares the characters of each odd prime-power component of \(Q_d\). Equivalently its orthogonality is the pair of conditions \(m\equiv m'\bmod Q'\) and \(m^2\equiv(m')^2\bmod Q_d\) on units. Thus the analogue of (5) has the factor \(2^{\omega(d)}\). This is pointwise \(d^{o(1)}\), not necessarily polylogarithmic; in an average over \(d\asymp D\), \(\sum 2^{\omega(d)}/d\ll\log D\) by the elementary divisor bound in mean. It can therefore enter a polylogarithmic aggregate budget. Typical good characters still meet the original discrepancy target.

Crucially, (5) with or without this correction does not by itself give a *relative* arbitrarily large log saving on the set of bad characters, and the graph theorem for good characters only gives its ordinary endpoint log saving. At the rescaled allocation \(E=U/(DL^K)\), one has \(Z\asymp xD L^{O(1)}\) and about D admissible divisor moduli. Merely obtaining \(ZL^{-A}\) per modulus, or merely splitting the cores into residue classes b modulo Q with individual norm of order \(\sqrt{Z/Q}\) and summing over b, does not give the further factor \(Q^{-1}\asymp D^{-2}L^{O(1)}\) needed in the comparison. A relative cancellation estimate is still required. In particular the sum of norm *products* over the matched b's can be of order Z, not \(Z/Q\).

## 4. Conditional major-arc observation, and its remaining limitation

In a major-arc expansion from the source's §3, a rational-center character \(\eta\) acts on all factors of an endpoint. With the common phase from (3), the long designated prime slot is twisted by \(\eta\chi_d^{\pm3}\) (the signs depend on which endpoint has been conjugated). If this product is principal, its principal-cancellation condition restores the original character \(\chi\) (or its conjugate) on the \(\alpha_m\) factor, with no extra square-map multiplicity. Moreover, without an inverse frequency, the original large-shift multiplier has small rational approximations to \(k\theta\); their rational centers have denominators dividing \(|k|s\) with s of fixed logarithmic size. For \(\ell\mid d,\ \ell\nmid rs\), these moduli have at most one power of \(\ell\), whereas \(Q_d\) has at least two. Since \(\ell\ne3\), the long-slot principal condition forces the original \(\chi_d\) to be trivial on the wild \(\ell\)-part. This gives a fraction at most \(L^{O(1)}/d\) of characters for each such center. The exact rational additive character coefficients also have squared sum \(s/\varphi(s)\) over centers modulo s for a fixed induced character, by Parseval. These identities are helpful to a relative principal-arc estimate.

There is a conditional additional input for the **prime proxy** in §7 of #011. Under Dirichlet GRH and its standard uniform twisted explicit-formula estimate on prime sums (polynomial modulus and height), the low-height version of (5) for \(\alpha=I_{\rm pr}-B_{\rm pr}\) can be sharpened to \(O_A(L^{-A}/Q)\) for arbitrary fixed A when \(Q^{3/2}U^\epsilon\le U^{1-c}\) for fixed \(\epsilon,c>0\). To see this, approximate the \(W\)-rough indicator in \(B_{\rm pr}\) by its ordinary upper sieve of level \(U^\epsilon\). The nonnegative difference from the lower sieve has total mass \(O_A(UL^{-A})\) by the fundamental lemma since \(\log W\asymp\sqrt L\). The difference is bounded by \(O(\tau(m))\); interpolation with the fixed fourth divisor moment makes its squared norm \(O_A(UL^{-A})\) as well. Hence its normalized character mean square obeys the improved relative estimate directly by the proof of (5). For the main sieve polynomial, any nonprincipal character modulo \(Q L^{O(1)}\) has complete-period cancellation, so each divisor term in the reciprocal polynomial is \(O(Q L^{O(1)}/U)\) at fixed logarithmic heights; summing at most \(U^\epsilon\) terms and a fixed log-power number of proxy cells still gives a power saving. The true prime portion is \(O(U^{-1/2}L^{O(1)})\) in reciprocal normalization by the assumed explicit-formula estimate. At most one original character can become principal after a fixed supplementary small twist. Its discrepancy is the original prime-proxy discrepancy; deleting nonunits costs only \(O(L^{O(1)}/W)\), because the support is already W-rough. This proves the asserted conditional low-height estimate. It does **not** establish the same result for the polynomially rough proxy \(I_\gamma-B_\gamma\), for which a short sieve has no such tiny remainder.

One must also not turn a GRH *pointwise* long-prime-slot bound into the full high-time major-arc result without paying the time integration. In §3 the comparison time interval has length roughly \(Y/H\) with \(H=x^{o(1)}\); deleting a prime-slot polynomial of length P leaves a polynomial of length \(Y/P\), whose generic mean square loses a factor \(1+P/H\). Even a squared pointwise GRH error of order \(P^{-1}L^{O(1)}\) can then leave only \(H^{-1}=x^{-o(1)}\), not the required \(D^{-2}\). The original sparse-exceptional-time argument and an additional relative normalization are still needed. No extension of the generic residual graph pairing with relative \(1/Q\) error is proved here either.

The exact coboundary (2) removes the standalone inverse-phase problem. The remaining substantive issue is relative modulus-conditioned cancellation on the same actual shifted inputs; the partial large-character and major-arc observations above are not a proof of that comparison or of infinitely many twin primes.
