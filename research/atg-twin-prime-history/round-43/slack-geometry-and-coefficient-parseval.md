# R43: allocation-height optimization and a full factor S saving in relative-character blocks

This note optimizes the earlier real allocation and records a sharper genuine relative-conductor estimate. It uses the same actual fixed-power rough proxy, Dirichlet GRH, and Vaughan prime-sum input of R41. It distinguishes the weighted physical comparison from the standard #011 frequency-separated proof, the trace-range restrictions, and the unresolved full Type II extraction.

Throughout write
\[
 U=x^{u+o(1)},\quad V=x^{v+o(1)},\quad u=1-v,\quad
 S=x^s,\quad D=x^{\theta+o(1)},\quad
 E=U/(DS).
\]
Here the physically large factor \(m\asymp U\) carries the true signed rough difference, the small \(n\asymp V\) are actual primes, and the compatible lower-middle proxy has fixed \(0<\sigma<\gamma\), \(\gamma\le1/3\), \(v=\gamma+o(1)\) or in its fixed fine dyad mesh, and \(u\ge2/3\). The fixed cutoffs keep all actual ordinary/group factors and d below \(R=x^\sigma\). In particular \(c_{e,d}\equiv1\bmod2e,\ -2\bmod d\) is the actual two-mask congruence constant. The source's unseparated allocation allows an \(e\) with
\[
 e\asymp E L^{O(1)},\qquad
 h=(mn-1)/(2e)\asymp VDS L^{O(1)},\qquad
 q=2ed\asymp U/S\,L^{O(1)}.
\]
All constants in the log factors are fixed before x increases. The actual same branch partition, designated ordinary slot withheld in h, group part and parity weight are unchanged. We use the natural weighted normalization of R36–42,
\(T_*=UVH_QH_P^2/L^{2k}\), \(k=2,3\), with implicit fixed log factors as there.

## 1. Optimize the true additive saving used in R41

Let \(a=I_\gamma-r I_\sigma\) be the true continuous-density-ratio difference of R41. Its uniform partial sum is \(O(Ux^{-\sigma/2}L^C)\), and its nonprincipal multiplicative character sums on all subintervals are \(O(\sqrt U L^C)\). The proof in R41 allows a stronger fixed additive Fourier exponent than the conservative \(\sigma/64\) written there. Choose its Dirichlet major denominator threshold \(x^\eta\) with
\(\eta=\sigma/3\). On major denominators the two relative costs are
\[
            x^{-\sigma/2+\eta},\qquad
                    x^{-u/2+3\eta/2}.
\]
On the minor denominators Vaughan's bound for the one-prime term, and the genuine bounded ordered-factor Type II estimate for all multi-prime terms, save at least \(x^{-\eta/2}\) up to logs (the \(U^{4/5}\) prime term gives an additional fixed margin). Here \(\eta<\sigma\) and \(u\ge2/3\) imply \(u/2-3\eta/2\ge1/3-\sigma/2> \sigma/6\). The continuous ratio remains removable by ordinary product-variable partial summation, as already proved. Thus for every fixed
\[
 0<c<\sigma/6,\qquad
  \sup_{\alpha}\sup_{J\subset I}
           \left|\sum_{m\in J}a(m)e(\alpha m)\right|\ll Ux^{-c}.          \tag{1}
\]
No stronger prime exponential-sum theorem is required. We keep strict margins for subsequent divisor factors.

## 2. Use the actual DFT twice, and save a factor S in R42

Keep the exact weighted DFT of each real column \(c_0=(d,e,n)\):
\[
 g_{c_0}(m)=\sum_{\ell<N}b_\ell e(\ell m/(qN)),
 \qquad N=U/q+O(1),\qquad
       \sum_\ell |b_\ell|^2\ll (U/S)L^C.                                 \tag{2}
\]
This is the actual full grid DFT, including zeros, and not an independent phase profile. Recall the full relative-character subgroup \(H_{c_0}(r)\ge0\) in R42 (2), its exact primitive relative block \(K_{c_0}(f)=\sum_{r\mid f}\mu(f/r)H_{c_0}(r)\), with all characters induced on the common unit group of q. These are relative conductors, not the individual primitive column conductors.

Expanding the two interpolants in the subgroup expression, and denoting \(j=\ell-\ell'\), define their **actual lag coefficient**
\[
 C_{c_0,j}(k')=\sum_{\ell'}b_{\ell'+j}\overline b_{\ell'}
                            e(-\ell' k'/N)
\]
(with zero b outside the finite grid). Then its nonzero physical-shift part is precisely
\[
  \frac{\varphi(r)}{\varphi(q)}
     \sum_{k'\ne0}\sum_j C_{c_0,j}(k')
          F_{k'q;r,\nu_n(r)}\big(j/(qN)\big),                            \tag{3}
\]
where \(F_{h;r,a_0}(\alpha)=\sum_{m\equiv a_0\ (r)}
               \overline{a(m)}a(m+h)e(\alpha m)\), and
\(\nu_n(r)=c_s n^{-1}\bmod r,\ s=(r,d)\) is the original restricted unit class (the use of s in this local type label is not the slack exponent). This exact contraction is the key: R42 took an absolute coefficient sum at every k', but the k' phases are themselves a DFT of the true coefficients.

Indeed for the full period of integer k' modulo N, ordinary discrete Parseval gives
\[
 \sum_{j}\sum_{k'=0}^{N-1}|C_{c_0,j}(k')|^2
      =N\sum_{j,\ell'} |b_{\ell'+j}|^2|b_{\ell'}|^2
      =N\left(\sum_\ell |b_\ell|^2\right)^2 .
\]
The physical shifts in (3) have \(|k'|\le U/q+O(1)=N+O(1)\), within a bounded number of periods. Thus their squared coefficient sum is \(O(U^2 L^C/S)\) by (2). Since \(\varphi(r)/\varphi(q)\ll rS L^C/U\), Cauchy in \((k',j)\) bounds (3) at one column by
\[
 r\sqrt S L^C
   \left(\sum_{k'\ne0,j}
     |F_{k'q;r,\nu_n(r)}(j/(qN))|^2\right)^{1/2}.                       \tag{4}
\]
The factor is \(r\sqrt S\), rather than \(rS\) times an absolute single-shift Fourier contraction.

We must sum (4) with the actual different q,N grids, without treating them as independent. For a fixed class \(a_0\bmod r\), Plancherel in h using the unchanged factor's bound (1), exactly as in R42, gives
\[
 \sum_h |F_{h;r,a_0}(\alpha)|^2\ll U^3x^{-2c}/r,\qquad
 \sum_h |F'_{h;r,a_0}(\alpha)|^2\ll U^5x^{-2c}/r
\]
uniformly in \(\alpha\). The second estimate differentiates the restricted factor and still uses the unchanged one's Fourier supremum; \(r\le q\ll U\) absorbs the +1 in its support count.

Put \(M_0=S L^{C_0}\) to cover all actual \(|j/(qN)|\le1/q\). On a single grid the frequencies are \(1/(qN)\asymp U^{-1}\)-separated. In intervals of radius a sufficiently small fixed multiple of \(1/U\) around them the one-dimensional local Sobolev estimate is
\[
 |F(\alpha_j)|^2
 \ll U\int_{J_j}|F|^2+U^{-1}\int_{J_j}|F'|^2.
\]
The intervals are disjoint on this grid. Summing j costs only the integral over the enlarged common band \(|\alpha|\le (M_0+O(1))/U\).

Fix \(f\) an actual exact relative conductor, and \(r\mid f\), then restrict to columns with \(f\mid q\). The nonzero h in their shifts is a multiple of q and hence of f. For fixed h, there are at most \(\tau(|h|)\) possible such q; for each q there are log many actual \(d,e\) choices and two possible grid lengths. At fixed r there are log many types \((r,d)\), and for each type and n the actual class \(c_s n^{-1}\bmod r\) is independent of q. Thus for each fixed type,n the preceding common band integral bound applies after paying the number of grids for a given h. We may pay \(\tau(|h|)=x^{o(1)}\) uniformly (since \(0<|h|\ll U\)); it will be absorbed by decreasing the strict power margin. Summing h over the entire range and then over the at most \(O(V)\) true n labels proves
\[
 \sum_{c_0:\,f\mid q}\sum_{k'\ne0,j}
     |F_{k'q;r,\nu_n(r)}(j/(qN))|^2
       \ll x^{o(1)}\frac{V S U^3}{r}x^{-2c}.                             \tag{5}
\]
We used separation *within* each one actual grid, with its divisor multiplicity; there is no assumption of separation between different q grids or relative equidistribution of their inverse classes.

The number of actual columns with \(f\mid q\) is \(O(UV/(Sf))\) up to log factors. Cauchy over those columns in (4), together with (5), therefore gives the improved aggregate nonzero-shift bound
\[
 \ll U^2V\,x^{o(1)} S^{1/2}x^{-c}\sqrt{r/f}.
\]
Adding the unchanged physical \(h=0\) bound \(O(U^2V L^C/(Sf))\) from R42's exact r-lattice period, and applying its Möbius inversion, yields
\[
 \boxed{\quad
 \sum_{c_0:\,f\mid q}|K_{c_0}(f)|
       \ll U^2V\, x^{o(1)}
             \left(\frac1{Sf}+S^{1/2}x^{-c}\right).
       \quad}                                                            \tag{6}
\]
The first term separately has just a log cost. This saves a **full factor S in the nonzero-shift term** of R42 (10). As before the alternative positive-subgroup Cauchy bound \(O(U^2V L^C/f)\) is available, so for selected exact relative-conductor families one may take the smaller of the two bounds.

In particular the complete actual contracted character diagonal (\(f=1\)) is bounded by \(U^2V x^{o(1)}(S^{-1}+S^{1/2}x^{-c})\). This permits \(0<s<2c\) rather than the former \(s<2c/3\). Summing (6) over all relative primitive \(f\le T=x^t\) gives the harmonic physical diagonal plus the nonzero-shift term:
\[
                  \ll U^2V x^{o(1)}
                         (x^{-s}+x^{t+s/2-c}).                           \tag{7}
\]
Thus **all** relative conductors \(f\le x^{c-s/2-\delta}\) can be paid with a fixed power margin \(\delta>0\) and \(s>0\). Every selected set of large exact conductor groups satisfying the corresponding sum of the bounds in (6) is also paid; the complete high family is not inferred.

The proof applies unchanged to any actual pointwise bounded mask inserted in \(W_{m,c_0}\) **before** recalculating its exact grid DFT, with the same AP support and column sieve normalization (and sufficient harmless log trims). Such a mask cannot increase the physical squared-weight bound in (2). It is not an arbitrary mask on the already expanded off-diagonal Gram entries or on a subset of relative character pairs. In particular if an actual fragment's linear comparison scale is additionally \(x^{-2\rho}\) times the natural one, its Cauchy energy must be paid at \(x^{-4\rho}\) times the natural scale. The diagonal and the \(f\le x^t\) family in (7) genuinely meet that smaller budget when
\[
                         4\rho<\min(s,c-s/2-t)                           \tag{8}
\]
with strict margins. Absent other constraints, the optimal slack for this exponent budget is \(s=2(c-t)/3\) with margin \(2(c-t)/3\); the earlier trace constraints may restrict that choice.

For a polynomial fragment one must be precise about the rough proxy itself. R41's replacement of the original fixed-log-cell \(\alpha\) by \(a\) is arbitrary-log small, not automatically power-small. One may use the continuous ratio from the outset, or refine the exact cells to \(\Delta=x^{-\lambda}\) with fixed \(0<\lambda<\sigma/4\). R31's uniform density error gives the exact refined ratio discrepancy
\[
 O(x^{-\lambda}/L+x^{-\sigma/2+\lambda}L^C)
\]
from the continuous ratio, and the total variation of the errors across the \(O(x^\lambda)\) cells is \(O(x^{-\sigma/2+2\lambda}L^C)=o(1)\). Thus the same bounded-variation/GRH calculation and reference model are valid, while the true refined-cell-minus-continuous vector's squared norm is \(O((U/L)x^{-2\min(\lambda,\sigma/2-\lambda)}L^C)\). The weighted true operator pays its pairing on the smaller fragment scale provided \(4\rho<2\min(\lambda,\sigma/2-\lambda)\), separately from (8). This is a refinement of the actual proxy definition or its use from the outset, not a claim of polynomial closeness to an already fixed coarse log-cell vector.

## 3. The height inequalities: no whole-character range from changing only the slack

The source allocation invariant is valid when \(E=U/(DS)\) is polynomially large, i.e. \(0<s<u-\theta\) with a margin. Decreasing E does not remove actual available slot mass: the source withholds the entire group part and one designated ordinary prime, and the inequality for the available ordinary product already held for the larger E. Thus no triangle hypothesis is needed for the *existence* of this unseparated larger-slack allocation. The real R36 column sieve needs \(S/P\) power-large for its fixed low pin budget P, and the row sieve needs \(V/(Pd)\) power-large; these can be maintained for a large s and sufficiently small fixed low-band cutoff. The R32 weighted trace proof, by contrast, requires its specific strict height constraints, including
\[
             u>3v/2+9(\theta+s)/2,\qquad
                  \theta+s<b_*/300 ,
\]
with its fixed additional margins. In particular
\(s<(2-5v)/9-\theta\).

Here are the relevant maximum-conductor conditions, up to log margins:

* The actual modulus size has exponent \(a_q=u-s\).
* The R36–38 intermediate primitive-conductor operator cutoff is
  \(F_0=x^{(1-s)/2}L^{-B}\), for \(V<f\le F_0\). The inequality \(q\le F_0\) would require \(s\ge u-v=1-2v\), exactly the regime \(q\le V\). Thus it does not close the missing high range while the actual \(f>V\) interval is present. For \(q>V\) its upper exponent gap is \((u-v-s)/2>0\).
* The improved relative cutoff (7) could reach every actual relative conductor only if \(u-s\le c-s/2\), or \(u-s/2\le c\). But \(s<u-\theta\) gives \(u-s/2>u/2\ge 1/3\), whereas \(c<\sigma/6<1/18\). This is impossible. Even the maximal admissible saving exponent in (1) does not suffice.
* The direct individual relative GRH AP range \(q<\sqrt U x^{-\delta}\) requires \(s>u/2+\delta\). It is admissible as an allocation choice outside the trace proof, but cannot coexist with the triangle condition \(s<(2-5v)/9-\theta\) for the indicated v-range. Nor is it compatible with the full short-grid Fourier gain range \(s<2c\), since \(u/2\ge1/3>2c\).

Thus no admissible positive slack with the existing whole-grid estimates reaches all exact relative conductors. This is a precise limitation of these proved exponents, not a general impossibility for arbitrary number-theoretic methods or all dyads. In particular one should not simply apply the R37/38 low-conductor complete-residue estimate at \(q\le V\): its unweighted complete-class Gram bound \(\varphi(q)\) assumed \(V<q\). The inverse class now occurs up to \(O(1+V/q)\) times, so that estimate at full \(T=q\) acquires a factor of this size and loses the proposed saving.

## 4. A genuine large-slack all-character **low-phase** range

There is nevertheless a positive partial comparison in this other geometry. Keep the full actual DFT coefficients but truncate their phase index to \(\ell<M\), \(1\le M\le N\), before forming the tested values, with \(M\) independent of the column up to fixed log bounds. Do not approximate or drop the higher phase portion. For fixed q,d,e and a possible N, put
\[
 A_{\chi,\ell}=\sum_m\overline{a(m)}\chi(m)e(\ell m/(qN)).
\]
The R31/R33 nonprincipal Mellin–Bessel estimate applies to this separated initial phase grid of length M (the log-sharp GRH character bound is valid to polynomial heights):
\(\sum_{\ell<M}|A_{\chi,\ell}|^2\ll UM L^C\). For the principal character the R33 damping and low-height cancellation give \(O(UM L^C+U^2L^{-A})\) for any fixed A. The same proof applies to the continuous ratio a using its bounded variation and (stronger) partial mean (2 of R41).

Use complete character orthogonality to obtain the AP phase sums on the actual class \(c_{e,d} n^{-1}\bmod q\). Across the genuine n dyad its multiplicity is \(O(1+V/q)\), so the nonprincipal squared sum over n and \(\ell<M\) is at most \(O((1+V/q)UM L^C)\). The single principal part instead costs \(O(V)(UM L^C+U^2L^{-A})/\varphi(q)^2\). Cauchy with the *actual truncated coefficient vector*, whose norm is at most (2), and the \(O(U/S)\) true d,e count give
\[
 \boxed{\quad
 \sum_{c_0}\left|\sum_m\overline{a(m)}\,1_{m\equiv\nu_n(q)}
            \sum_{\ell<M}b_{c_0,\ell}e(\ell m/(qN_{c_0}))\right|^2
 \ll U^2V L^C\left(\frac{UM}{VS^2}+\frac MS+\frac MU\right)
                       +U^2V L^{-A}.\quad}                              \tag{9}
\]
The same bound works if the truncation includes the initial grid up to each actual M, with a common log-bounded upper size. No change to the actual n-dependent DFT coefficients is made. This is control of **all characters** in that low-phase part, not a claim that a whole column consists of it.

In particular if \(s>(u-v)/2\), a positive power of low phases is available: any
\[
                  M\le \min(S, VS^2/U)L^{-B}
\]
with fixed sufficient B gives arbitrarily log-small tested energy, using \(S<U\) also for the principal term. If \(s\ge u-v\) (\(q\le V\) up to the margin), this is the entire initial band \(M\le S L^{-B}\). In this larger allocation the **full** grid nevertheless has length \(\asymp S\) up to log factors. Setting \(M\asymp S\) in (9) leaves \(M/S\asymp1\), so the full all-character conclusion is not proved. No true concentration of the complete physical coefficient vectors in this initial low-phase band is known. The high phases of the actual factor-slot and parity conditions cannot be discarded merely because the AP modulus has entered an individual GRH range.

Selberg/BT upper bounds or ordinary prime AP distribution beyond square root do not directly provide such phase localization. They estimate counts without these original dependent column weights; those weights still change on the now polynomially long progression.

## 5. Orientation and a positive one-sided pin regime

The two genuine orientations have complementary physical modulus heights:
\[
 q_e=2ed\asymp x^{u-s},\qquad
 q_h=2hd\asymp x^{v+s+2\theta},\qquad
                   q_e q_h\asymp xD^2
\]
(up to fixed log factors). Fixing e,n leaves the original h condition varying over the m progression; fixing h,n leaves the original e condition varying. The small modulus condition in one orientation never simultaneously holds in the other, since two moduli \(\le\sqrt U\) would have product at most U, while \(xD^2/U\) is power-large. This is about genuine complementary factors, not formal dual coordinates.

One can extend the R31 switched local-pin comparison to either orientation by choosing the slack appropriately. For example fix actual e,n and represent the retained h coefficient by a conditional divisor-pin expansion of the form
\[
 \sum_{\substack{P\mid h\\P\le x^\pi}}\lambda_{e,n,P}\,
                          f_{e,n,P}(h/H_0)
\]
where \(H_0\asymp VDS\), the P are R-smooth, the real functions have sup norm and total variation bounded by a fixed log power, and the reciprocal mass of the coefficients together with the retained full e weight is log-bounded:
\(\sum_e |a_e(e)|e^{-1}\sum_P|\lambda_{e,n,P}|/P\ll L^C\) uniformly on the real n dyad (or the corresponding summed version). This is an explicit admissible class of conditional coefficients, not an assumption about the full original h condition. Any bounded variation endpoint restrictions may be retained.

On a nonempty pin incidence,
\(mn\equiv1\bmod 2eP,\ mn\equiv-2\bmod d\).
The actual small-factor coprimality and \(n>R\) guarantee a unique unit class of m modulo \(2ePd\); otherwise that incidence is empty. On that class the reconstructed \(h=(mn-1)/(2e)\) is an integer divisible by P and its actual allowed interval translates to an interval in m. The extra function of h has the same bounded variation as a function of m. If
\[
                              \pi<s-u/2-\delta,
\]
the combined modulus lies below \(\sqrt U x^{-\delta+o(1)}\). The actual relative GRH AP discrepancy and partial summation then bound each pin's tested m sum by \(O_A(U/(ePd)L^{-A})\). Sum the reciprocal coefficients, the actual n (bounded by O(V)), and the d dyad using \(\sum1/d\ll1\). This proves the desired arbitrarily-log-small signed comparison for this genuine conditional local-pin class, keeping the original full e weight. In a larger allocation \(s>u/2\) it permits a polynomial pin budget, including sufficiently small whole low ordinary products (and chosen subpower group pins). It does not prove that the remaining high ordinary conditions of h admit such an expansion.

In the other orientation fix actual h,n and keep its entire weight. The R31 proof, now with \(h\asymp VDS\), permits e pins of exponent
\[
                  \pi<(1-3v)/2-s-2\theta-\delta
                             =u/2-v-s-2\theta-\delta .
\]
This is a nonempty complementary regime when v and s are sufficiently small; it generalizes the earlier \(S=L^{O(1)}\) formula exactly. One can use that direction to retain original group and long-slot history in h while paying prescribed e pins. The two positive pin budgets cannot be simultaneously available, and taking P to be the whole opposite factor in either direction gives combined modulus \(2ehd\asymp xD>U\), entirely outside individual GRH relative AP estimates. Thus a change of orientation does not by itself cover the full unknown factor-slot weight.

Finally exchanging the names m,n in the original product does not move the genuine signed proxy to a small variable: it is attached to the large rough factor whose lower-prime condition is being tested, whereas the smaller factor is a known true prime in this reference calculation. An actual second comparison or different extraction would be required to move that test. The present arguments concern the stated lower-middle geometry, not the independently unresolved high semiprime or balanced bands.

In summary: (6)–(7) improve the real contracted diagonal and all small relative-conductor range by a full power of S in the error, and (9) and the two pin inequalities give concrete larger-slack or complementary partial comparisons. The exponent and product-height checks show why none of these already proved ranges covers the complete original mixed energy on these dyads. The remaining high-phase/large-relative-conductor comparison, and hence the full masked Type II and twin-prime infinitude, are still unproved.
