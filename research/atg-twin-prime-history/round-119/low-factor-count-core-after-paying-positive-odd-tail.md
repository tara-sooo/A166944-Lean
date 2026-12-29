# The fixed signed score reduces to the actual prime, two-factor, and one-small-factor triple core

This is a refinement of the R118 sufficient comparison for its **unchanged** true-prime half-slab score. No new prime lower bound, no assumption of parity cancellation, and no new ordinary Collatz statement is made. We pay the complete positive high-factor-count complement by the same established genuine-prime-product switched upper sieve, and retain no signed comparison on that complement. In particular the remaining comparison needs no Möbius profile with four or more factors.

We use the independently audited R118 true lower for the full-price residual, its classical Wu product-distribution input, the independently computed ordinary positive integral from the tensor report, and the R117 ordinary model calculation. We do not claim to derive the modern Pascadi lower without its stated inputs.

## 1. The unchanged score and a literal low-count signed core

Use precisely R118's notation: (x/2\le p\le x-2), (p) a true prime, (N=p+2\le x), (L=\log x), (w_p=\log p/L), and (S_*=\Pi_2x/L^2). Here (\Pi_2=\prod_{l>2}(1-1/(l-1)^2)). Put (z=x^{1/8}), (y=x^{1/3}), and let (R(N)) select squarefree (z)-rough rows, (J(N)=\#\{r\mid N:r\le y,\ r\text{ prime}\}). Use literal (T_3) for the count with weight (w_p) of genuine sorted squarefree (N=r_1r_2r_3), (z\le r_1\le y<r_2<r_3).

Write, on these same true prime rows,

    A1=sum w_p R(N), A2=sum w_p R(N) J(N),
    H_T=sum w_p mu(N)R(N)(1-J(N)/2),
    K_T=A1-A2/2-T3.

R118 already shows that the actual weighted twin count is at least ((K_T-H_T)/2), paying the whole (T_3), and that (K_T>.291 S_*) for sufficiently large (x) with the ordinary BFI and modern Pascadi estimates stated there.

Define the low-count core by **removing**, not conditioning or rescaling, the rows with (J(N)\ge2):

    H_low,T=sum w_p mu(N)R(N)(1-J(N)/2) 1_{J(N)<=1}.      (1)

Every nonzero row of (1) is exactly one of four actual kinds:
* (N) itself prime: contribution (-w_p);
* (N=r s), (z\le r\le y<s): contribution (+w_p/2);
* (N=r s), (y<r<s): contribution (+w_p);
* (N=r s t), (z\le r\le y<s<t): contribution (-w_p/2).

Indeed (y^2<x/2) excludes two small factors in a semiprime row, three factors (>y) alone exceed (x), and a rough row with four or more factors and at most one small factor is impossible. The sorted one-small triple appears with its genuine NEGATIVE coefficient in the low core. In contrast the special triple was POSITIVE in the signed original Chen sum (D_T=H_T+T_3/2). These signs are not interchangeable.

## 2. All removed positive rows can be paid

On (J=2) the integrand of (H_T) is identically zero. On (J>2), all even-Omega terms are nonpositive and may be omitted in a true upper. The only odd-Omega possibilities are 3,5,7, since (z^8=x) leaves no squarefree eight-factor product. A removed three-factor row necessarily has all three factors in ([y/2,y]) by its product (≥x/2). Hence its total true count, even before testing (p), is (O((y/L)^3)=O(x/L^3)=o(S_*)).

For (k=5,7) the positive row coefficient is exactly (g_k=J/2-1). All such rows are outside (1). In fact (k=5) permits at most one factor (>y), since (2/3+3/8>1); (k=7) permits none, since (1/3+6/8>1). Thus (g_5\in\{1,3/2\}) and (g_7=5/2). These are precisely the actual tensor report's (D_5,D_7) for the full signed (W); the special triple correction cannot affect either. We have the true inequality

    H_T <= H_low,T + D5 + D7 + o(S_*).                  (2)

The tensor integral certificate in `s0-positive-odd-tail-and-actual-triple-switch.md` SHA 222e824653384870355f69a5343ef0106c6cbcf929f3d5a61fa6f5ade37719cc and `verify_s0_sign_integrals.py` SHA b1a69c4489e1d7b4c39567bd8eb7a128128af753f2220bec3243d8c98219e6b6 gives the exact rational inequality

    4(V5+V7) < .148277,

for its positive bare exponent integrals (V_k=(1/k!)\int g_k(\mathbf t)\prod_i t_i^{-1}\,dt_1\cdots dt_{k-1}), (t_i\ge1/8,\sum t_i=1). Its ordinary BV switched bound already gives (D_5+D_7\le (.148277+o(1))S_*). We need only the previously certified **bare** integral for the following broader classical upper, not the tensor report's GRH-dependent special sector.

## 3. Apply the approved classical product switch to all five/seven factors

This uses J. Wu, *Sur la suite des nombres premiers jumeaux*, Acta Arithmetica 55 (1990), pp.365--394, Lemme 7, p.370, https://matwbn.icm.edu.pl/ksiazki/aa/aa55/aa5546.pdf#page=4, exactly the ordinary true-prime-product extension of BFI already checked in R118 section 3 for (k=3). It is stated for a fixed product of (k) true primes in independent polynomial-height intervals with fixed residue, not just (k=3). Lichtman's primary arXiv:2109.02851v2, section 5.2, also explicitly refers to this extension of BFI; we do not need his stronger programmable variant.

Choose (B=5709/10000<4/7). For (k=5,7), work with the positive ordered ordinary prime products, divided by (k!). Every distinct unordered product has exactly that multiplicity, and dropping distinctness for an upper only enlarges these nonnegative counts. Split the labels into the finitely many patterns specifying which prime factors are (≤ y), and assign their actual constant (g_k) (positive on every possible region). Partition each actual factor range into bins of fixed ratio (1+\xi<2), truncated at (z,y) and any outer endpoint. Enlarge the slab to the positive union of boxes meeting its exact product range. There is no residual sorting constraint; for each full ordered box the Wu hypotheses are satisfied with ambient size the product of the left endpoints, comparable to (x), so the actual exponent parameters sum exactly one and each is uniformly at least a fixed positive constant. The level (x^B) leaves a strict uniform margin below the (4/7) theorem. The number of boxes is (O_\xi(L^k)); invoke arbitrary-log AP precision with a sufficiently large exponent before summing.

The ordinary upper linear-sieve coefficients (fixed accuracy, well-factorable level (x^B)) sieve the one residue (N=2\pmod d) for the tested odd moduli. Every genuine root (p=N-2) in the old real slab survives the new cutoff (Z=x^{B/2}) (no change to the original (N)-rough constraint). All factor primes of (N) exceed (z); the coprime-principal factor correction is (O(x^{7/8}L^C+x^{B+o(1)})=o(x/L^A)) for every fixed (A), just as in R118. In detail, for every large shared prime (r\ge z) the count of possible product multiples is (O_k(x/r+1)), and the sum of reciprocal totients of tested moduli containing (r) is at most (L^C/r); coefficients in the theorem are bounded (or divisor-bounded in a fixed convolution). The squarefree sieve-index restriction, if required by the choice of well-factorable convention, uses the exact valuation Fourier plus large-square-divisor removal already proved in R118 §2, now with the ordinary true product sequence of bounded representation count. Its raw AP discrepancy is (O_k(x/d+1)), so the same (e>L^{B_0}) tail bound works. The relevant local density is (1/(l-1)) for odd (l), and 2 is automatic since (N) is odd.

The overshoot of the boxes has ordinary bare weighted total (O(\xi)x/L+o(x/L)): the product slab is enlarged by at most ((1+\xi)^k), each fixed factor log height stays uniformly polynomial, and ordinary PNT for the last factor with the other (k-1) actual prime reciprocal sums gives the stated bound. The same argument pays repeated products, whose raw distinct product count is power-small and whose bounded representations do not change the main integral. Take ξ and the fixed sieve tolerance arbitrarily small before (x) tends to infinity. The ordinary main value is (V_k x/(2L)). The dimension-one sieve product times (F(2)=e^\gamma) gives (4\Pi_2/(B L)). Since the true weight (w_p\le1), this proves on the **whole** removed positive high tail

    D5+D7 <= ((2/B)(V5+V7)+epsilon+o(1)) S_* < .130 S_* . (3)

The last strict inequality follows from the exact rational certificate and
((.148277)/(2B)<.130). This is unconditional in itself, with no need to distribute a shifted-prime product sequence and no dependence on an extra predecessor mark. Equation (3) is a uniform fixed natural-scale upper, not a signed result.

## 4. Exact ordinary model of the low core and the remaining sufficient inequality

Use the same integer root model (b_w(m)=\mathbf1_{P^-(m)>w}/(L V_0(w))), (w=L^A) for any fixed (A>0), (V_0(w)=\prod_{l\le w}(1-1/l)), including the same log-root factor (\log m/L). Denote (1) on that model by (H_{\mathrm{low},M}). The R117 ordinary genuine-prime-product progression calculation applies directly to these four specific regions, with all factors (≥x^{1/8}). It gives the same local factor (2\Pi_2) in the half-slab, hence the coefficient

    H_low,M/S_* -> h_low = -1 + (log 14)/2 - I/2,          (4)

where (I=\int_{1/8}^{1/3}\log(2-3t)/(t(1-t))\,dt). Indeed the two semiprime contributions combine into
(\frac12\int_{1/8}^{1/3}dt/[t(1-t)]+\int_{1/3}^{1/2}dt/[t(1-t)]=\log14/2), while the genuine one-small triple retains its (-I/2); the twin-model coefficient is (-1). The R117 rational integral certificate gives (I>.360), and ​(​\log 14<2.64) follows, for example, from the same positive odd atanh series with geometric upper remainder. Thus the limiting coefficient (h_{low}<.140) strictly. There is no affirmative estimate for the corresponding actual signed sum. The root model is evaluated only on its own real integer sequence, not substituted for the true prime gate in (1).

Combining (2)--(4) with the independently established modern R118 (K_T>.291 S_*), the following *one* still unproved comparison would now suffice, on arbitrarily large slabs:

    H_low,T - H_low,M <= .015 S_* .                         (5)

For all sufficiently large such slabs, (H_T<(.140+.015+.130+o(1))S_*); hence ((K_T-H_T)/2\ge .0025 S_*\) after absorbing the vanishing triple boundary error. The same proof allows .020 instead of .015 with a correspondingly smaller positive margin (e.g. .0004 S_*). No signed comparison on factor counts (≥4) is required. Using only the ordinary BV high-tail bound instead of (3) is also possible but leaves a much smaller positive allowance.

The new input is strictly confined to the original actual lower-count prime/semiprime/triple cohort; it is *not* just the unconditioned shifted-Möbius theorem, which has a much larger scale and no polynomial rough/low-count conditional test. In particular Liu--Wang--Wu arXiv:2610.20242v2 Theorem 1 is an ordinary fixed-shift mean. Its auxiliary marks in §2.3 are taken on (N) in exp-subpower bands, disjoint from **every** row of (1). The predecessor marks on (p-1) from R118 do preserve (1) at the full natural scale, but do not factor \(\mu(N)\) in their Type II graph. The old transfer problem therefore remains on four genuine physical kinds; we have paid its higher-factor complement, not estimated this central sign or proved any new twin pair.
