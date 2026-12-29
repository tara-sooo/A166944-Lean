# Balanced two-type protocol: a positive genuine source and exact cancellation between orientations

This is a separate benchmark, not another expression for R117's Chen minorant or its remaining \(E_{\le1}\). Only the exponents and the parent Vaughan operator of R119 are shared. No comparison between signed sums on different populations is assumed.

**Set-up.** Let \(I=[x/2,x-2]\), \(n\in I,\ N=n+2,\ L=\log x,\ M=\Pi_2 x/L^2\), and \(P(m)=1_{\mathbb P}(m)\). For fixed \(\beta\) write \(B(m)=1\) precisely when \(m\) is the product of two distinct primes both \(>x^\beta\). The two types \(P,B\) are disjoint. Let \(F_\beta=B-P\). The actual signed and unsigned forward scores are
\[
 D_\beta=\sum_{p\in I}(\log p/L)F_\beta(p+2),\qquad
 C_\beta=\sum_{p\in I}(\log p/L)(P+B)(p+2)
\]
where \(p\) runs over primes. Their difference is exactly twice the weighted twin count. No triple was silently subtracted from either score.

**A classical positive source.** [Green–Tao, *Restriction theory of the Selberg sieve*, Theorem 6.1](https://doi.org/10.5802/jtnb.538) gives a positive \(x/(\log x)^2\) number of primes in every large half-slab for which \(p+2\) is prime or a product of two primes each \(>p^{3/11}\). Their footnote distinguishes earlier cumulative wording from their half-slab formulation. Thus for \(\beta<3/11\) fixed, \(C_\beta\gg_\beta M\) on exactly the displayed slab; deleting a square \(r^2\) or a bounded endpoint costs \(O(\sqrt{x})\). [Garcia–Luca–Shi–Udell, Theorem 6](https://arxiv.org/html/1906.05927v2) records a related cumulative two-linear-form version from Friedlander–Iwaniec, *Opera de Cribro*, Theorem 25.11. We do not rely on any recent unverified sharper roughness claim.

For clarity the following direct check supplies actual numerical positive margins in this paper's units, without relying upon a numerical constant in the quoted Chen theorem. Let \(b=.5709<4/7\) and \(1/4\le\beta\le3/11\). The ordinary lower linear sieve with well-factorable remainders and the fixed-residue BFI prime estimate, exactly as in R118, lower bounds the true \(x^\beta\)-rough \(p+2\) count by \([2b^{-1}\log(b/\beta-1)-o(1)]M\). Here the density for an odd prime is \(1/(r-1)\), the root slab is of length \(x/2\), \(2<s=b/\beta<3\), and the stated coefficient follows from \(f(s)=2e^\gamma\log(s-1)/s\). Strict inequalities may equivalently be obtained by choosing the Iwaniec linear-sieve accuracy sufficiently small but fixed first. Squareful rough neighbors cost \(O(x^{1-\beta}+\sqrt{x})\); after their deletion there are at most three prime factors since four distinct \(>x^{1/4}\) already exceed \(x\).

To remove the *whole* three-prime set in this unsigned lower bound, its bare genuine product count in the slab is \((x/(2L))(I_3(\beta)+o(1))\), with
\[
 I_3(\beta)=\tfrac13\int_\beta^{1-2\beta}
       \frac{\log((1-\beta-t)/\beta)}{t(1-t)}\,dt .
\]
This is the unordered simplex integral divided by \(3!\), integrated in the second factor. Wu's [Lemme 7, *Sur la suite des nombres premiers jumeaux*](https://doi.org/10.4064/aa-55-4-365-394), followed by the ordinary upper linear sieve at level \(x^b\), gives the true shifted-prime triple upper \([(2/b)I_3(\beta)+o(1)]M\). This is the same positive-box argument and unit-overlap correction as R118/R119, with all three true factors at polynomial height. A factor shared with the odd modulus is \(>x^\beta\) and costs a second reciprocal on summing. Fixed multiplicity, positive envelopes at sorting/slab boundaries, and the squarefree modulus convention are as in the R119 five/seven-factor version. The normalized logarithmic root weight differs from 1 by \(O(1/L)\) on the whole slab; there are \(O(M)\) prime-root rough candidates by the ordinary upper sieve, so this does not affect fixed margins.

Consequently
\[
  C_\beta/M\ \ge\ (2/b)\{\log(b/\beta-1)-I_3(\beta)\}-o(1).
\]
For an ordinary integer neighbor the signed bare coefficient is \(h_\beta=-1+\log((1-\beta)/\beta)\), from the prime count and the unordered semiprime integral \(\int_\beta^{1/2}dt/[t(1-t)]\). Precisely,
\[
 \frac{2\Pi_2}{LM}\sum_{m\in I}F_\beta(m)\longrightarrow h_\beta .
\]
No substitution of this number for \(D_\beta/M\) on true prime roots is made. The companion rational certificate (positive decreasing integrand so left rectangles are upper bounds) gives:
|cutoff|lower for \(C_\beta/M\)|upper for \(h_\beta\)|lower for the difference of those two quantities|
|---|---:|---:|---:|
|\(1/4\)|.3587|.09862|.2601|
|.27|.0873|−.00537|.0927|
|\(3/11\)|.0454|−.01917|.0646|

Thus at \(1/4\), for example, a one-sided true signed deviation at most \(.25M\) from the ordinary main would suffice. This one-sided deviation is not known.

**Bilateral identity with no unpaid mixed pairs.** Set \(O=1-P-B\). For an arbitrary physical integer \(m\) define the *unpresieved* coefficient, including genuine prime powers in \(\Lambda\),
\[
 U(m)=\sum_{\substack{d\ell k=m,\ d,\ell>x^{1/5}\\ d\ell>x^{49/100}}}\mu(d)\Lambda(\ell).
\]
The same sectorwise R119 proof by ordinary prime/product BV and Vaughan applies to \(F_\beta\) in both orientations of the fixed shift. Its two bare sums are \(S_1=\sum_{n\in I}F_\beta(n)\) and \(S_2=\sum_{n\in I}F_\beta(n+2)\). In particular in this statement the cutoff always uses the same \(x\), not a new dyad chosen separately by direction. Reversing the fixed residue \(2\) to \(-2\) changes none of the Type-I, coprime-main, or small-product cancellation; the absolute errors after multiplying by \(L\) still have arbitrary fixed logarithmic precision.

For \(m\in P\), \(U(m)=0\). For \(m\in B\), since both prime factors exceed \(x^{1/5}\), its only allowed representations have \(k=1\) and interchange the two primes between \(d\) and \(\ell\). Hence \(U(m)=-\log m\) exactly. Define
\[
 R_{\rm other}=\sum_{n\in I}
 \{O(n)U(n)F_\beta(N)+O(N)U(N)F_\beta(n)\},
 \qquad
 Q_{XX}=\sum_{\substack{n\in I\\n,N\in X}}(\log n+\log N),\quad X=P,B .
\]
Adding the two exact decompositions and sorting the physical pairs yields for every fixed \(A>0\)
\[
              Q_{PP}=-2\Pi_2(S_1+S_2)+Q_{BB}-R_{\rm other}
                         +O_A(x/L^A).
\]
Indeed the true-root sides contribute \(-Q_{PP}\) plus \(\log n\) on \(PB\) and \(\log N\) on \(BP\). The summed \(U\)-sides contribute \(\log N\) on \(PB\), \(\log n\) on \(BP\), \(-Q_{BB}\) on \(BB\) and nothing on \(PP\), in addition to \(R_{\rm other}\). The exchanged mixed weights differ by at most \(O(1/x)\) per pair, \(O(1)\) in all. Thus **neither** a lower nor an upper for the actual mixed \(PB/BP\) populations is used. The \(BB\) term is favorable and may be retained or dropped for a lower bound.

At \(\beta=109/400\), the companion script verifies \(h_\beta<-.018\), so a concrete sufficient target is
\[
                    R_{\rm other}\le .030\,\Pi_2 x/L
\quad\hbox{on arbitrarily large slabs}.
\]
It would imply \(Q_{PP}/(2L)\ge .0025M\) there. The known positive \(C_\beta\) is a genuine benchmark but is not needed for this last implication. The unpaid terms have their expanding parent *neither prime nor a balanced semiprime* and the opposite endpoint either prime or a balanced semiprime. On the reversed three-to-five-factor genuine source of the companion paper one term is strictly negative on the correct \(\Pi_2x/L\) scale; this does not place an upper bound on its complement. Conversely, if one merely assumes finitely many twins, these exact calibrations force a compensating positive remainder; the identities alone do not rule it out. No double-counted conditional model saving, unspecified parity independence, or positive lower for infinitely many twins is asserted.
