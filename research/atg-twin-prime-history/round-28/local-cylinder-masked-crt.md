# Relative masked correlation by direct conditional CRT on a local residual

R28 lead calculation. This is a positive masked-correlation estimate for the genuine factor labels in Round 27, in a restricted but nonempty coefficient class. It retains both designated long prime slots, all the small mark groups, damping and the common parity twist. It uses no graph-norm estimate. The residual coefficient is restricted to a local divisibility cylinder; the actual macroscopic ordinary-band residual in official #011 has not been brought into that class.

The external reference is the fixed *Prime Predecessors with an Even Number of Prime Factors* source [§3, definitions of marked weights and core](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/03-shifted.tex). For the second-mask identity use [Round 27](../round-27/divisor-mask-coboundary-and-character-average.md). The following argument is elementary conditional on the explicit relative AP discrepancy stated below.

## 1. A precise relative statement

Use L=log x, H=log L, W=exp(sqrt L), the R27 actual mask with a squarefree d coprime to 6, k=dr≠0, |r|≪L^C and Q=2|k|d. In the application Z is of order x|d| times fixed logarithmic powers. Let m,m' lie in positive-power dyads [U_i,2U_i], with both W-rough and units modulo Q. Let p,p' be actual primes in fixed positive-power dyads [P_i,2P_i], with arbitrary bounded (fixed log-power) complex coefficients on those primes. Restrict p,p' to Q-units. All four factors thus avoid the primes in the designated subpower groups, whose upper endpoint is below W. Prime slots may be repeated within an endpoint. For some fixed c>0 require
\[
 Q\le \min(U_0,U_1)x^{-c},\qquad
 d\,U_0U_1P_0P_1\le Z x^{-c}.
\tag{1}
\]
These conditions allow positive-power d, for example with both U_i and P_i sufficiently small positive powers and d very small. Let B_0=x^{o(1)} be a positive integer supported outside the small groups, on primes less than W. For simplicity assume (B_0,d)=1. Let
\[
 c_0(v)=C_0(\gcd(v,B_0)),\qquad
 c_1(v)=C_1(\gcd(v,B_0)),
\]
with arbitrary C_i bounded by L^C. The gcd including the powers in B_0 is intentional: these residuals can impose any joint divisibility test on the selected finite valuation cylinder. They need not factor across its primes.

Write
\[
 F(z)=\sum_{m'p'v=z_*} a_{m'}b_{p'}c_0(v),\qquad
 G(z+k)=\sum_{mpu=(z+k)_*} a'_m b'_p c_1(u).
\]
The factor with cancellation is a_{m'} (the opposite orientation follows by exchanging labels). Absorb any fixed log-power Mellin phases in the coefficients. In addition to |a|,|a'|,|b|,|b'|≤L^C, assume for every unit b modulo Q
\[
 \left|\sum_{m'\equiv b\bmod Q}a_{m'}/m'\right|
       \ll_{A} Q^{-1}L^{-A},
\tag{2}
\]
for a prescribed arbitrarily large fixed A. The sum is over the selected dyad or its subinterval, with the other prescribed support conditions already in a_{m'}. One can increase the precision in (2) by any fixed log power. A fixed auxiliary character can likewise be included in a_{m'}.

Let S be the actual correlation of the two cores at z,z+k, imposing on each pair of summands the extra mask of R27, i.e. (z,d)=1 and
\[
 m'/m=R_{k,d}(z)=\Phi(z+k)/\Phi(z)\pmod Q.
\]
Include the original marked weights W_\ell(z) W_\ell(z+k) and either the common parity product ε(z)ε(z+k) or 1, and a smooth scalar factor w(z) on z≈Z with sup norm and total variation at most L^C. Then, under (1), (2),
\[
 \boxed{\ |S|\ll_A (Z/Q)L^{-A}.\ }\tag{3}
\]
If the correlation instead has the original extra reciprocal factor 1/z, (3) is divided by Z. This obtains precisely the relative power normalization for this restricted actual core; increasing A does not consume another power of d.

## 2. Local conditional averaging preserves the two factor labels

Fix m,m',p,p' and a unit residue v modulo d meeting the ratio law m'/m=R(v). On the actual support z=m'p' times the remaining factors, z+k=mp times the remaining factors. Consequently \(\gcd(m'p',mp)=1\), since a common prime would divide k, while all four factors are units modulo Q and k divides Q. Conversely if this gcd is one, their divisibilities and z=v mod d prescribe precisely one class modulo
\[
 M_0=d\,m m' p p'.
\]
Repeated primes inside m'p' or mp simply impose the corresponding powers; no squarefree assumption on them is needed. By (1), M_0≤Zx^{-c} up to a fixed dyadic constant. Since the residual gcd tests concern primes <W outside the groups, they agree exactly with the gcd tests on z,z+k rather than on the residual integers. Their conditional local mean, after CRT with B_0, is
\[
 C_{\rm loc}(k)=B_0^{-1}\sum_{b\bmod B_0}
                 C_0(\gcd(b,B_0)) C_1(\gcd(b+k,B_0)).
\]
This number is independent of v and all four factor labels, and bounded by L^{2C}.

Delete from the available marked prime sets any prime dividing d. Those primes cannot divide the endpoints in the chosen unit class; keep the original normalizers V_g unchanged. All remaining marked primes are coprime to k (every prime factor of r is polylogarithmic), B_0, and m m' p p'. In particular no such prime can be present at both endpoints. For each fixed m,m',p,p',v, the rows with a squared group prime at either endpoint have total contribution
\[
 \ll (Z/M_0)L^{O(1)}\sum_{\ell\in\mathcal P}\ell^{-2}
 \ll_A (Z/M_0)L^{-A}.
\]
Indeed the congruence defining each square is coprime to M_0 and has modulus ℓ²=x^{o(1)}. The weighted interval CRT rounding is smaller than its main bound by x^{-c+o(1)}, uniformly. The pointwise bound on the original marked products is L^{O(1)}; the reciprocal-square sum is O(H exp(-L^{a})) with a>0 fixed. This argument loses no power of d.

Expand the ordered designated marks in W_\ell at each endpoint. They impose O(H) actual group-prime divisibilities and have reciprocal-mass sum after division by all V_g^{2ℓ} at most L^{O(1)}. At every squarefree-in-groups row, the remaining damping and parity are a^{N} with a=q_0 or -q_0, where N is the number of extra group-prime hits at either endpoint. The marked factors contribute 1, including in the parity case because their total number is even. For |a|≤1 and any N≥0, Taylor's formula on the real interval between 0 and a−1 gives the pointwise bound
\[
 \left|a^N-\sum_{j=0}^{J}(a-1)^j\binom Nj\right|
 \le 2^{J+1}\binom N{J+1}.
\tag{4}
\]
(The derivative bound uses |1+t|≤1 on that segment.) Take J=ceil(H²), so the product of all imposed prime powers in each term of (4), including the chosen marks and B_0, is x^{o(1)}. All corresponding conditional CRT counts therefore have relative rounding O(x^{-c+o(1)}) at the natural modulus M_0 times those pins. Each unchosen prime has two possible hit residues; the total reciprocal intensity is O(H). Thus the summed main mass of the error in (4) is bounded by
\[
 (Z/M_0)L^{O(1)}\,\frac{(O(H))^{J+1}}{(J+1)!}
       \ll_A (Z/M_0)L^{-A}.
\]
All summands are nonnegative in this error bound. The absolute sum of the truncated polynomial's main coefficients, including the designated marks and cylinder, is L^{O(1)} from the exponential series for the same intensity O(H). Each term's rounding costs at most its absolute main-count bound times x^{-c+o(1)}; this pays the rounding of the entire family, not just a fixed number of tests. The discarded square rows can also be removed from the truncated sum: add a square condition to each term, with ℓ already marked giving an extra probability 1/ℓ (not 1/ℓ²). Uniformly all these losses are exp(-L^a) L^{O(1)} times the full absolute main mass. All auxiliary products remain subpower.

It follows that for each fixed compatible factor pair and v the weighted sum over z is
\[
 \frac{\int w(t)\,dt}{M_0}\,\mathfrak C(k,d)
      +O_A\!\left(\frac{Z L^{-A}}{M_0}\right),
\tag{5}
\]
where the local scalar \(\mathfrak C(k,d)\) depends on the fixed local weights and k,d, but not on the factor labels or the chosen unit v. It is bounded by L^{O(1)}. For example take the independent CRT mean of the truncated product above, times C_loc(k); its dependence on the truncation level is harmless. The integral main is understood with the usual O(sup norm + total variation) error for a progression; if it vanishes or is complex the rounding estimate still uses the unsigned length Z. This proves (5) as a signed estimate. No long residual factor is yet evaluated by a distribution conjecture.

## 3. Summing the real label pairs

For each fixed v, and fixed m, the ratio equation restricts m' to exactly one unit class modulo Q. There are φ(d) possible v. The sum of the absolute reciprocal coefficients in these m'-classes is O(L^C/Q) by (1). The other three reciprocal sums have fixed log-power bounds. Hence the total error in (5) is O_A(ZQ^{-1}L^{-A}) after increasing its precision, since φ(d)/d≤1.

In the main term, extend the four factor sums by dropping \(\gcd(m'p',mp)=1\). This does not drop that constraint in the real rows; it only simplifies the explicit product main and costs a negligible signed error. To check this, for any prime q|m p in the other endpoint, q≥W and q∤Q. The m'-progression terms hit q with reciprocal mass
\[
 \ll L^C(1/(Qq)+1/U_0).
\]
There are O(L) such prime divisors, so this is Q^{-1} times an arbitrarily small log power by (1), W≫L^A. If p' divides mp instead, its reciprocal mass is at most O(L/x^\tau), since the long slots are in fixed positive-power ranges, and the m'-progression has always the same bound L^C/Q. This also covers p=p'. Thus every incompatibility in the product main costs O_A(ZQ^{-1}L^{-A}). Units and the prescribed ratio class remain imposed.

The unrestricted product main now contains exactly the AP sum in (2), for every fixed m and v. It costs at most O_A((Z/d)φ(d)Q^{-1}L^{-A}) after all remaining log powers are paid. This is (3). In particular the generic endpoint obstruction of R27 does not obstruct this specific true small-label estimate.

The partial-paper conditional input (2) is compatible with the actual prime/rough proxies under Dirichlet GRH when Q is smaller than \(U_0^{1/2}\) by a fixed power margin: for a sum in a unit class, character orthogonality, the nonprincipal twisted estimates on the individual true proxies described in the R28 arithmetic note, and the original log-precision principal discrepancy give (2). In this use the W-rough support makes the loss of primes dividing Q smaller than every fixed log power for the principal reciprocal sum. One must retain the uniformity on the chosen m interval and any proxy cells; this conditional application is separate from the elementary implication (1),(2)⇒(3).

## 4. What the cylinder condition does not supply

The remaining coefficient in the actual §6 allocation of #011 is not just a low valuation cylinder: it carries the prescribed ordinary prime slots in macroscopic bands and the accompanying factor decomposition of the remaining part. A simple rigorous distinction is the function \(c(v)=1\) if a prime in \([x^\eta,x^{\eta'}]\) divides v, otherwise zero, with \(0<\eta<\eta'\) fixed, and the residual interval of length R satisfying \(x^{2\eta'}B_0\le R x^{-c}\). Choose \(\eta'/\eta\) so that the prime harmonic mass ν tends to a fixed number in (0,1/3). In every unit residue class modulo any subpower B_0 disjoint from that band, the first two inclusion-exclusion sums for this hit are respectively ν+o(1) and at most ν²/2+o(1), by the exact CRT with one or two band primes and the stated length margin. The total rounding after both sums is power-small. Thus its conditional expectation stays in a fixed interval \([c_1,c_2]\subset(0,1)\), uniformly in the low residue. In the same residue the conditional squared error of approximating this indicator by any scalar is at least \(c_1(1-c_2)>0\). This is already a macroscopic prime-slot test with no relative approximation by low congruences, even when all their residues are known exactly.

This last control is not a lower bound on the actual proxy discrepancy or the full #011 residual. It distinguishes a concrete tractable restricted core with both real prime slots and mark parity from the still unproved comparison with the actual remaining macroscopic factor constraints. The positive relative estimate (3) does not by itself prove any new twin supply. No formal Lean claim is made.
