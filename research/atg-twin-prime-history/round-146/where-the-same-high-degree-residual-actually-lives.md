# Testing the joint strategy on the original, unchanged R143 high-degree sum

Use the once-counted odd slab \(x/2\le n\le x-2,\ N=n(n+2),\ L=\log x,\ M=\Pi_2 x/L^2\) and **exactly the degree-nine score** \(V_F\) of [R143](../round-143/combined-product-critical-half.md). Let \(E\) be the actual set of both endpoints \(>3\) of twin pairs, without any assumption about its finiteness. Let
\[
          {\cal R}_{\ge5}(x)=\sum_{\Omega(N)\ge5}V_F(n).
\]
Only squarefree \(N\) have nonzero score. This is the same quantity, with the same signs, population, normalization, and twin threshold \(1.9016M\) as [in R144](../round-144/README.md).

**Actual restriction at natural precision.** Define \(h=L^{-1/8},\ z_x=\exp(L^{7/8}),\
 K=\lfloor(\log L)/8\rfloor,\ s=\lfloor(\log_2 x)/4\rfloor\). On all but a total **absolute** contribution \(O(M L^{-1/100})\) inside the original sum, simultaneously:

1. \(P^-(N)>z_x\) and \(5\le\Omega(N)\le K\);
2. no member of the actual terminal set \(E\) divides **either** \(n\) or \(n+2\);
3. the two literal ordinary shortcut-Collatz paths have already coalesced by \(s\) steps with the same number of odd steps on both prefixes. In particular the two starting values have the **identical future record of visits to every integer \(\le x^{2/3}\), with raw times and odd-step counts attached**. This need not hold for a factor of either endpoint.

Thus merely restricting the fixed residual to this intersection changes it by \(O(M L^{-1/100})\), even if its contributions are tested against an additional arbitrary factor of modulus at most one. This is a support reduction at the genuine signed scale, not an independent upper on the surviving contribution. Part 3 uses the specified finite balanced binary coalescence bound (already sufficient with the fixed displacement \(+2\)); parts 1 and 2 do not use a Collatz conjecture, GRH, or finite \(E\).

## 1. Uniform absolute removal of small factors and large degree

For completeness transfer the argument to the *literal* pair. Extend \(b_+(w)=1_{w\le1/2}F(1-2w)\) from \([0,1]\) to a compactly supported function by a smooth left extension agreeing at zero. The fifth-order zero at \(1/2\) gives Fourier decay \(O_F((1+|u|)^{-6})\). Fourier inversion followed by squarefree divisor factorization, changing variables by \(\log N/(2L)\asymp1\), gives uniformly
\[
 |V_F(n)|\ll_F \mu^2(N)\int_{\mathbb R}(1+|u|)^{-6}
               \prod_{p\mid N}|1-\exp(iu\log p/(2L))|\,du .
\]
A choice of Fourier convention only rescales \(u\) by a fixed constant. Take \(Z=9/8,\ \delta=1/4\). In the nonnegative majorant use \(\psi_\delta(v)=2^\delta|1-\exp(iv)|^{1-\delta}\), which dominates the original local factor. If any \(p\mid N\) has height \(\log p/L\le r\), extract *once* the extra factor \(O((r|u|)^\delta)\) from that slot; no sum over possible small factors is introduced. The elementary prime reciprocal upper is
\[
 \sum_{p\ll x}\frac{\psi_\delta(u\log p/(2L))}{p}
                     \le 2\log(2+|u|)+O_\delta(1)
\]
uniformly, by splitting at \(\log p/(2L)=1/|u|\), partial summation of the positive prime-log upper below the split and Mertens above it. If the split lies below 2 or beyond the prime range the same inequality holds. [R141, §§1–2](../round-141/absolute-two-ended-compactification-of-the-half-weight.md) and [R142's two-ended estimate](../round-142/r142-two-ended-half-kernel-model-and-absolute-compactification.md) detail the corrected nonnegative [Henriot correlation upper theorem](https://doi.org/10.1017/S0305004114000280). Apply it on the actual forms \(n,n+2\), setting the prime weights to \(Z\psi_\delta(u\log p/(2L))\) at squarefree slots and zero on prime powers. Uniformity holds since prime weights are bounded by \(2Z\), the completely separate two multiplicative factors meet the fixed subpower growth condition, and the sole bad prime is fixed. Its Euler upper costs \(O((1+|u|)^{4Z})\) times the natural \(O(M)\). Now \(4Z+\delta=4.75<5\), so both frequency integrals converge. In particular
\[
 \sum_n Z^{\Omega(N)} |V_F(n)|\ll M,\qquad
 \sum_{P^-(N)\le x^r}|V_F(n)|\ll r^\delta M\quad(0<r\le1/2).       \tag{1}
\]
The constants are uniform in the moving \(r\). At our choices the two costs are \(O(M L^{-1/32})\) and \(O(M L^{-\log(9/8)/8})\). Both exponents exceed \(1/100\). On the retained rows \(|V_F|\le\|F\|_{\infty,[-1,1]}2^K\) and \(2^K\le L^{(\log2)/8}\).

## 2. The actual terminal-divisor condition

Both endpoints now avoid 3; hence \(n\equiv5\bmod6,\ n+2\equiv1\bmod6\). If an endpoint is *itself* a terminal prime, its twin mate is exactly the other endpoint (the other sign is divisible by 3). Its total degree is two, so such a point is absent from \({\cal R}_{\ge5}\). This exception is essential: one cannot delete the twin atom in the full comparison by the following bound.

If a **proper** terminal prime \(t\) divides one of the two retained endpoints, then \(z_x<t\ll x^{1-h}\), and writing that endpoint \(tv\), the other is \(tv+2\) or \(tv-2\). The variable \(v\) ranges over an interval of length \(O(x/t)\) on the dyad, with \(x/t\gg x^h\), and both \(v\) and the opposite form are \(z_x\)-rough. Sieve these two real forms to \(\exp(c h L)\) for a sufficiently small fixed absolute \(c>0\). The standard two-root Selberg upper gives
\[
               O\big(x/(t(hL)^2)\big)                              \tag{2}
\]
uniformly in \(t,h\) here. For details use the positive Euler product/radius argument [of R130 §1](../round-130/components-on-primes-with-a-rough-neighbor.md): outside 2 and the single prime \(t\) there are two forbidden classes. A radius \(R=\exp(h L/30)\) and sufficiently small \(c\) retain a fixed fraction of the Euler product by its log-divisor first moment. Its size is \(\gg(hL)^2\); deleting one large prime is harmless. The crude two-form rounding \(O(R^{6+o(1)})\) is absorbed in (2) because the free interval is \(\gg\exp(hL)\). The same argument works on a longer interval and after an additional fixed parity restriction.

The elementary twin upper and partial summation give \(\sum_{t\in E,\ t>z_x}1/t\ll1/\log z_x=1/(hL)\), including both orientations. Summing (2) and multiplying by the retained \(O_F(2^K)\) score upper bounds **all** such proper-divisor rows by \(O_F(M\,2^K/(h^3 L))\). Its power of \(L\) is at most \((\log2)/8+3/8-1<-0.53\). This does not presume either twin-prime alternative or count a thin exceptional family by a bulk heuristic.

## 3. Actual synchronization where the direct test survives

For the fixed displacement \(+2\), the [R130 finite class estimate](../round-130/components-on-primes-with-a-rough-neighbor.md) has at most \(O(2^s/\sqrt{L})\) binary classes modulo \(2^s\) that do not certify balanced coalescence through shortcut time \(s\). On **each** compatible class the genuine rough pairs have count \(O(x/(2^s(hL)^2))\). Indeed the free interval has length \(\asymp x/2^s\gg x^{3/4}\), and the same positive sieve as (2) applies after substituting \(n=n_0+2^sv\); at odd primes the two roots are distinct. Its rounding loss has ample power margin. Thus the missing absolute mass at this stage is \(O_F(M\,2^K/(h^2\sqrt L))\), with \(L\)-exponent \(< -0.16\). Each shortcut step is at least a halving, and the intermediate extra raw value at an odd step is larger, not smaller. All pre-merge values on either path therefore exceed \(x^{2/3}\) for large \(x\). The balanced merger equalizes raw times and numbers of odd steps; from there all subsequent records coincide. Combining the bounds proves the claim.

## 4. What this says about the proposed disjunction

[R145's positive theorem](../round-145/prime-scale-cross-edges-with-logarithmic-ordinary-hits.md) obtains \(\gg x/L\) certified cross-component edges on the full all-terminal progression *if ordinary Collatz fails*, using its separately stated analytic inputs. But each such root has the fixed internal prime \(23\mid p+2\), and if one omits that optional marker it still has a known fixed terminal such as \(5\mid p+2\). At either fixed prime \(t\), (1) with \(r=\log t/L\) shows that the entire absolute R143 score on these rows is \(O_t(M L^{-1/4})\). The substantial R145 edge supply therefore cannot be subtracted as a favorable signed term from this direct high-degree ledger. Conversely the direct ledger, up to the stated error, is already first-generation terminal-free even when \(E\) is infinite; and its two neighboring **integers** have identical ordinary low-orbit records. These facts do not imply that the ordinary colors of their **prime factors** are identified. A genuine interaction at a later arithmetic generation, or a directly signed estimate on the surviving same-shift population, is still needed. No alternative success metric is being substituted for the \(1.9016M\) bound.