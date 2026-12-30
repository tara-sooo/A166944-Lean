# The physical combined score at every individual polynomial prime pin

Fix **the same** once-counted R143 pair and polynomial: \(x/2\le n\le x-2\) odd, \(y=n+2,N=ny,L=\log x,M=\Pi_2x/L^2,\ F(z)=(61z^5-101z^7+42z^9)/2\), and
\[
 V_F(n)=\mu^2(N)\sum_{k\mid N,\ k\le n}\mu(k)F(1-2\log k/\log N).
\]
Here is a genuine signed conditional estimate, not an inference from an ordinary factor-profile integral. Assume Dirichlet GRH in the very unbalanced short-slot step below. If
\[
 x^{1/2000}<r\le x^{1/500},\qquad r\text{ prime},\qquad u_r=\log r/L,
\]
then **uniformly for every individual \(r\)**,
\[
 \sum_{r\mid n} V_F(n)
   ={M\over r}\big\{1-F''(1-u_r)+o(1)\big\}.                       \tag{1}
\]
Consequently the **same** physical residual used since R143 satisfies
\[
 \sum_{\substack{r\mid n\\\Omega(ny)\ge5}} V_F(n)
       \ \ge\ {M\over r}\,(1640+o(1))u_r.                           \tag{2}
\]
Every selected \(r\) in this band has a positive signed high-degree incidence, even when chosen by its complete ordinary orbit, ATG history or actual prime factors of \(r+2\). A row with several selected pins contributes several incidences. This is not a bound, above or below, of that size for the **unmarked** residual.

## Squarefree truncation relative to a single pin

For \(r\mid n\) prime, \(r\nmid y\). Apart from \(r^2\mid n\), split the R143 divisor uniquely into \(k=d e\) or \(r d e\), \(d\mid n/r,e\mid y,(de,r)=1\), with opposite signs \(\mu(d)\mu(e)\), \(-\mu(d)\mu(e)\). Both branches keep their own cutoff \(k\le n\). We may ignore the square condition at \(r\) only, keep the unit restrictions in these two branches, and reintroduce \(r^2\mid n\) for counting; the error is power-small relative to \(M/r\). All other squarefree conditions are the usual two masks, expanded by \(\sum_{a^2\mid n,(a,r)=1}\mu(a)\), \(\sum_{b^2\mid y,(b,r)=1}\mu(b)\), truncated at \(a,b\le L^C\).

Here are uniform tail details. On \(r\mid n\), \(\sum\tau(n)^8\ll(x/r)L^{O(1)}\) by \(n=r m\). Also \(\sum_{r\mid n}\tau(y)^8\ll(x/r)L^{255}\): use \(\tau^8\le\tau_{256}\), keep a largest slot for last (at most 256 choices) and sum the others' product \(v\ll x^{255/256}\) with coefficient \(\tau_{255}(v)\). The class of the last slot modulo \(r\) is a unit, and \(r\le x^{.002}<x^{1/256}\), so its count is \(O(x/(rv))\), uniformly. Cauchy therefore gives the same conditional log-moment control on \(\tau(n)^4\tau(y)^4\). Among the pinned integers, those with \(r^2\mid n\) or a square \(a^2\) or \(b^2\) beyond \(L^C\) in either coordinate have count \(\ll x/r^2+x/(rL^C)+\sqrt{x}\), by the elementary square congruences. The score times the absolute truncated masks costs at most a constant times \(\tau(n)^2\tau(y)^2\). Another Cauchy, with \(C\) sufficiently large for any fixed log target, pays all these errors on the scale \(x/r\), not merely on the unconditioned slab.

## Uniform root discrepancies up to lifted size \(x^{1.002}\)

As in [R144, §§1–2](../round-144/unsmoothed-critical-roots-and-twin-detector.md), fix masks and their overlaps with \(d,e\). The CRT slots in the **original** \(n\)-variable are
\[
             A=r[d,a^2]=r c_1 d,\qquad B=[e,b^2]=c_2 e ,
\]
with \(c_1,c_2\le L^{2C}\), \(A,B\) odd and coprime. Each overlap restriction is on its own slot. We use (2) of R144 for \(A\mid n,\ B\mid n+2\); no fixed-\(r\) estimate about simultaneous primes of two linear forms is assumed. In particular the root error between two endpoints \(X\) uses the sawtooth at \(X/(2AB)+1/2+\bar A/B\).

For \(AB\le x/L^{B_0}\) with \(B_0\) large, elementary rounding costs \(O_P(x/(r L^P))\) in total: the \(A\) slot is a multiple of \(r\), for fixed mask parameters and the count of \((A,B)\) is \(O((x/r)L^{1-B_0})\). On critical dyadic boxes let \(U\ge V\) denote the longer and shorter **size**, not the identity, of the two slots. Then
\[
            x/L^{B_0+O(1)}\ll UV\ll x^{1.002} L^{4C}.
\]
The following bounds allow arbitrary-log saving on \(x/r\), uniformly in \(r\). Constants may depend on the requested log power.

* In either branch the packed-divisor upper limits and piecewise lower-endpoint indicators are sharp integer product cutoffs. As in R144, a truncated Perron integral at the adjacent half-integer (height \(x^{10}\)) costs \(O(L)\) weight and a negligible truncation. At fixed \(r,c_1,c_2\), all twists are separate in \(A,B\). Powers of \(\log k\) separate also. At ordinary endpoints \(X\asymp x\), the smooth phase after reciprocity is \(e(h(X/2+O(1))/(AB))\). At \(X=k-1/2\), the portion \(k/(2AB)\) is the constant \(1/(2r c_1c_2)\) or \(1/(2c_1c_2)\), depending on the branch. The same R144 partial integration is legitimate with the true \(\log(n(n+2))\); no absolute short-divisor sum is estimated by just replacing this denominator with \(2L\).
* If \(V\ge x^{.03}\) use the [Vaaler majorant (Theorem 18)](https://doi.org/10.1090/S0273-0979-1985-15349-2) at **box-dependent** order \(H=\lceil L^J\max(1,UV/x)\rceil\). Its zero-frequency positive error is \(O(UV/(rH))=O(x/(rL^J))\): the number of \(A\)'s in a nonempty dyad which are multiples of \(r\) is \(O(\operatorname{size}(A)/r)\). For the other Fejér modes use absolute separate coefficients, not Möbius cancellation. Their coefficient sum and that of the signed sawtooth polynomial cost \(O(L)\). Across the box \(|h|x/(AB)\le L^{O(1)}\), so ordinary partial summation of every smooth phase costs fixed log powers, including for \(UV\) above \(x\). Merely taking polylog \(H\) on all boxes would **not** pay the zero mode.
* For \(V\ge x^{.24}\), apply [Duke–Friedlander–Iwaniec, Theorem 3](https://www.math.ucla.edu/~wdduke/preprints/bilinear.pdf) with the separated coefficients and coprimality. For each \(|h|\le H\), \(|h|\ll UV\), the bound divided by \(UV\) is \(O_\eta(V^{-1/58}x^{2\eta})\); support sparsity in its nonzero modes is not even needed. There is a strict margin \(2(.002)<.24/58\), so this is \(O_P(x/(rL^P))\) after multiplying by \(UV\), choosing fixed \(\eta\) sufficiently small first and taking \(x\) large for every fixed log loss.
* For \(x^{.03}\le V<x^{.24}\), the [R144 complete-period Cauchy bound](../round-144/unsmoothed-critical-roots-and-twin-detector.md) with the short denominator is \(UV\cdot O(\sqrt{(1+|h|)/V+V^2/U})\), after dropping bounded coefficient sparsity in the opened square. Here \(H\le x^{.002}L^{O(1)}\) and \(U\gg x^{.76}/L^{O(1)}\). Both exponents save strictly more than \(2(.002)\), as needed.
* If \(V<x^{.03}\), use the **exact** sawtooth. Fix the shorter variable and, by reciprocity if necessary, split the longer variable on reduced classes modulo the shorter. The oscillation depending only on the residue is constant on a class; the remaining rational phase is monotone with total variation \(O(1+L^{B_0+O(1)})\), including the sawtooth jumps. Strip the fixed factors \(r\), mask lifts and their prescribed overlap from the long slot: the long coefficient is a true Möbius variable on an interval, with additional unit or residue conditions modulo at most \(x^{.032}L^{O(1)}\). For example a long \(A=r c_1 d\) uses \(\mu(d)\) with \((d,r)=1\), not \(\mu(A)\). Splitting all these conditions into residue classes, even crudely, costs at most \(x^{.032}L^{O(1)}\) per short slot. The number of short slots is \(O(x^{.03})\). [Ye, *Bounding sums of the Möbius function over arithmetic progressions*, Thm. 1.1](https://arxiv.org/pdf/1406.7326) under Dirichlet GRH gives \(O(X^{1/2+o(1)})\) for a long Möbius prefix up to \(X\), uniformly in the modulus in question (the theorem even permits nonunit residues). Here \(X\ll x^{1.002}L^{O(1)}\); partial summation and all displayed multiplicities remain power-small versus \(x/r\). This very unbalanced case is where the present proof uses GRH.

These steps apply at each common integration endpoint; the same power/log savings absorb the finitely many polynomial derivatives and all mask partitions. Replacing root counts with their actual CRT principal is now justified on the conditional scale \(x/r\) uniformly, not just after summing an unweighted choice of \(r\).

## The pinned principal

Restore the small-mask principal Euler series as in [R143](../round-143/combined-product-critical-half.md) and [R142](../round-142/README.md). The square-tail extension on the *density* side has a factor \(1/r\): at all the other coprime primes the identical bound \(\sum_{d\le x}1/[a^2,d]\ll L\tau(a)/a^2\) applies. At \(r\) the original local factor is
\[
 L_r(s,t)=1-2/r^2-(1-1/r)(r^{-1-s}+r^{-1-t}),\qquad L_r(0,0)=1-2/r.
\]
With the unit restrictions on \(d,e\), the condition \(r\mid n\) and the ignored \(r^2\)-exception, its new local factor is \(1/r\). Keeping \(v_r(n)=1\) exactly in the density instead gives \((r-1)/r^2\); the difference affects the final coefficient by \(O(1/r^2)\). All remaining factors are those of R143. The normalized Euler quotient with \(L_r\) removed still has an absolutely summable coefficient moment in a fixed power strip, uniformly in these \(r\): locally \(1/L_r=1+O(r^{-1+\theta})\) with the same uniform absolute-series bound, including any fixed number of log moments after narrowing the strip. The packed one-variable cutoff for \(de\) ends at \(n\) or \(n/r\), both a fixed power of \(x\), so the R143 Möbius hyperbola argument still applies uniformly.

At a common physical ordinate \(v\) the two polynomials of the residual subset height \(w=\log(de)/\log(v(v+2))\) are \(F(1-2w)\) and \(F(1-2w-2\log r/\log(v(v+2)))\). Apply the same double-zero derivative and take their difference. The once-counted main multiplier is therefore
\[
 {1\over r}\big(1+O(1/r)\big)
       \left[F''(1)-F''\left(1-\frac{2\log r}{\log(v(v+2))}\right)\right].
\]
This comes after taking the density derivatives and has the same normalization \(M\) as before. Terms involving third and higher reciprocal log derivatives have size \(O_F(M/(rL))\) uniformly (fixed degree and the uniform Euler moments). Averaging over \(v\) replaces the argument by \(1-u_r+O(1/L)\). This proves (1).

## Passing to the actual high-degree part

No PP row is possible on \(r\mid n\). The mixed coefficient is nonpositive apart from the already paid \(O_F(1/(xL))\) row error. On the entire positive AA corner, \(n=r p,\ y=s q\), \(s\le x^{.002}\) is the other small prime. On the positive \(P\times E_3\) corner, \(n=r s p,\ y\) is prime, \(s\le x^{.002}\) is the other small prime; if \(r\) were the large factor there would not be a valid product of size \(x/2\). Both signs and coefficient bounds are the same [R143 exact AA](../round-143/r143-combined-low-atoms.md) and [R144 exact \(P\times E_3\)](../round-144/r143-combined-prime-three.md) results. With the side and \(r\) now fixed, \(s\ne r\) and the positive weight is bounded by \((1+o(1))u_r\log s/L\), uniformly. In both cases fixing \(r,s\) leaves two genuine linear prime forms. In the AA case the free parameter runs through the one required residue modulo \(s\); in the triple case the two forms are \(p, r s p+2\). In either case the R143 positive sieve gives at most \(10000x/(2rsL^2)+O(x^{.6}+1)\) possibilities with these actual factors. No independence of primes was assumed. Summing over \(s\), \(\sum_{s\le x^{.002}}\log s/s=(.002+o(1))L\). Each of the two corner costs is at most \((10+o(1))u_r x/(rL^2)\). The proof of \(\Pi_2>7/12\) in the R143 certificate gives the combined cost at most \((240/7+o(1))u_r M/r\). Rounding summed over all \(s\) is power-small even relative to a single pinned source. All finite-degree unequal-log errors here sum to \(o(M/r)\).

On \(.998\le z\le1\),
\[
 F'''(z)=1830z^2-10605z^4+10584z^6
     \ge1830(.996)-10605+10584(.988)=1674.672.
\]
As \(u_r\ge1/2000\), the uniform \(o(1)\) in (1) is also \(o(u_r)\). Subtracting the possible positive low terms proves (2). In particular summing **one-sided incidences** for the entire band gives a lower bound \(2.46M+o(M)\), since \(\sum_{x^{1/2000}<r\le x^{1/500}}u_r/r=.0015+o(1)\). The number \(2.46\) is **not comparable as an unmarked total** to the sufficient upper \(1.9016\): rows can recur, and unmarked rows of either sign are not included. We do not insert a positive incidence lower as if it were a favorable negative correction.

The same pure nonliteral \(C^*\) has the response (1). In the R143 ordinary product-simplex calculation fix \(r\) on the first coordinate: the remaining first-coordinate log sum is \(1-u_r+O(1/L)\), and its prime-density normalization contributes \((1-u_r)^{-1}\). Its only surviving full monomial derivative is again the linear one, whose factor \(1-u_r\) cancels that normalization. Splitting inclusion of \(r\) in the subset then gives \(F''(1)-F''(1-u_r)\). The coprime/squarefree Euler correction is \(1+o(1)\), and the polynomially long remaining block intervals allow the same ordinary finite-profile PNT. For absolute removal of shallow exceptional factors on this conditional model, write the pinned coordinate as \(r m\). Its residual block interval has length \(\ell/r\asymp (x/r)\exp(-L^{1/4})\), so the R143 one-variable Shiu bound applies on it uniformly in \(r\); the single pinned Fourier factor costs at most two. Unit and gcd constraints can be dropped in this positive upper. The corresponding base normalization is then \(M/r\). This is an indication of scope, not a replacement for the physical proof above. The literal physical result is positive at **every** one-pin fiber in this band. It identifies a genuine direction of the unpaid signed comparison, but does not supply the required strict upper on the unmarked sum.