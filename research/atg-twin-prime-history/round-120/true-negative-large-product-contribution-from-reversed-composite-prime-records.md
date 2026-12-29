# A strictly negative natural-size part of the actual large-product residual

The result is a signed estimate, not a vanishing model comparison. On the **same four-type score** as R119 we exhibit a family of actual rows whose entire (summed before taking absolute values) Vaughan large-product coefficient has a fixed favorable sign. Their shifted integer is genuinely prime. The product on the Vaughan side is composite. No twin-prime hypothesis enters. This does not bound the complementary signed sum.

Write \(n\in[x/2,x-2]\), \(N=n+2\), \(L=\log x\). Define on genuine squarefree products \(n\) the literal coefficient
\[
 U(n)=\sum_{\substack{\ell\mid n,\ \ell>x^{.2}\\ \ell\ {\rm prime}}}
      (\log\ell)\sum_{\substack{d\mid n/\ell\\d>x^{.2},\,d\ell>x^{.49}}}\mu(d).
\]
This includes **every** allowed \(d,\ell,k\) representation in R119 for fixed \(n\), not just terms of a selected sign. It agrees with the actual coefficient using \(\Lambda(\ell)\) since \(n\) is squarefree. At a prime \(n\) it vanishes. The R119 residual is \(\sum_n U(n)F_{\le1}(N)\), up to using the full von Mangoldt coefficient on nonsquarefree \(n\) elsewhere.

**True source in the opposite orientation.** The squarefree three-to-five-factor theorem of R113 also supplies \(\gg x/L^2\) rows
\[
 N=n+2\text{ prime},\quad n=q_1q_2r_1\cdots r_j,\quad 1\le j\le3,\quad
 r_i\ge x^{.15},\quad
 x^{.125}<q_1\le x^{.1251}<q_2\le x^{.1253}.
\]
In fact the near-full pair assertion of R113 persists. This is an application in the **reversed orientation**, not a claim that a given old prime also has a rough opposite neighbor. To check it, change each direct fixed-residue prime distribution for \(p\equiv-2\bmod q_1q_2 d\) to \(p\equiv+2\bmod q_1q_2 d\). The Bombieri–Friedlander–Iwaniec theorem applies to either fixed nonzero residue. In the switched upper for ordinary quadruples before testing \(q_1q_2m\mp2\), the bad unit residue \(2/(q_1q_2)\) is replaced by its negative; all local factors, the ordinary product distribution to reduced residues, and the strict scalar margin stay the same. Parity, unit overlaps and square deletion are identical. The shift of at most a bounded number of integers in the half-slab costs \(O(1)\) records, by uniqueness of the two least tags. Thus the R108/R113 proof goes through with all constants in its actual natural normalization. No Collatz result or signed conjecture is used.

**Sign of the entire coefficient on every such record.** For \(t=\log\ell/L>.2\) put \(v=\max(.2,.49-t)\). Since \(n/\ell>1\), its full Möbius divisor sum is zero. Its contribution to \(U(n)/L\) is \(t\) times
\[
 B_\ell=-\sum_{d\mid n/\ell,\ d\le x^v}\mu(d).
\]
Both tags have exponent \(<.2\), and all pairs of distinct factors have exponent \(>.25\). The sum of macro exponents is at least \(.7496-o(1)\). If \(j\le2\), the largest macro exponent \(t_*\) is at least \(.3748-o(1)\), so \(v=.2\), no pair is counted, and \(B_*\ge1\). For any other participating macro the residual includes the largest factor \(>.29\) and both tags; the only possible counted pair is \(q_1q_2\). Hence \(B_\ell\ge0\).

If \(j=3\), then \(t_*\ge .7496/3-o(1)>.249\), and \(v_*<.242\); no pairs are counted and \(B_*\ge1\). Since every \(v<.29\) for a contributing label, a negative bracket for another \(\ell\) requires a counted pair in addition to the possible two-tag pair: the two tags already supply two singletons and, when present, an additional small macro counts as a singleton as well. Thus a tag plus some other macro must have exponent at most \(v\); two macros already exceed .29. This forces \(t\le.215\) and that other macro to have exponent \(<.165\). There can be at most one such adverse \(\ell\), because the third (largest) macro has exponent at least \(.7496-.215-.165-o(1)>.369\). Its own cutoff is .2, where two tags and the small macro are all singletons, so \(B_*\ge2\). For the adverse \(\ell\), after removing the largest nonparticipating-in-the-divisor-sum macro, the only possible divisor primes below the cutoff are the two tags and the small macro. The full alternating partial sum with those three singletons and at most three pairs is at most 1. Thus \(B_\ell\ge-1\). The total is at least \(2(.369)-.215>.52\) in that case. With no adverse label, \(t_*B_*>.249\) suffices. We conclude uniformly for all three degrees that \(U(n)\ge .249 L\) for large \(x\).

On every row in the source, \(F_{\le1}(N)=-1\) because \(N\) is prime. Consequently
\[
 \sum_{\text{these actual rows}}U(n)F_{\le1}(n+2)
 \ \le\ - .249L\,\#\{\text{these rows}\}
 \ \le\ -c\,x/L
\]
for some fixed \(c>0\), at all sufficiently large \(x\). This is at the same order as the **whole desired signed remainder**, albeit with a small constant and restricted support determined by the two fixed bands. For context their limiting reciprocal pair mass is
\(\log(.1251/.125)\log(.1253/.1251)\); a positive fraction of that mass is not a claim about all unmarked rows. The coefficient remains unchanged if a parent presieve \(P^-(n)>x^a\) with fixed \(a<1/8\) is inserted. It likewise applies to the separate balanced two-type test if and only if that test gives weight \(-1\) to genuine prime \(N\).

This result can be subtracted **only from an upper estimate for the complementary rows** (or from a common positive majorant that had paid this same subset). It cannot be subtracted twice from an existing upper that already included its genuine sign. On the composite \(n\) support, the other Vaughan terms reconstruct zero parent von Mangoldt weight; retaining their own costs is essential. No upper bound for the entire \(E_{\le1}\) or new twin-prime lower follows.
