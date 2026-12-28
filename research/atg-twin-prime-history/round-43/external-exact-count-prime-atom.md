# External exact-count groups on the cyclic-class true-prime atom

R43 refinement of R42's external-marker theorem, using the single-prime exact-count carrier of R40. We allow a fixed number of polylogarithmic groups with growing **exact** squarefree counts on the actual external predecessor, together with prescribed finite ordinary prime marks. The model true-prime atom has its correct rare-event normalization. Importantly, the positive omission bound of R26 is also stable relative to this tiny group mass, by pinning the actual selected external group primes in the original omission sieve. A further limited variant imposes exact counts in all of finitely many sufficiently low ordinary bands. Full prime-factor exhaustion of the predecessor and parity of its unrestricted cofactor are not established. No twin infinitude is proved.

## 1. Data and exact marked atom

Retain the R26 cyclic class: \(p\in(X,2X]\), \(n=p+2\), \(n\equiv1\pmod6,\ n\equiv a\pmod M\), with M a large fixed prime and a a primitive residue different from 2. Put \(Q=6M,\ m=M-1,\ L=\log X,\ H=\log L\). The exact C-class rough predicate \(F_C(n)I(n)\) is precisely the true prime atom in this class; \(P_X(n)\le I(n)\) is the R26 near-unit signed lower polynomial with its uniform positive omission bounds. The first integer p has model weight \(\Lambda_w(p)=c_w{\bf1}_{P^-(p)>w}\), with a fixed log-power \(w=L^{c_w'}\).

All new markers belong to the actual external integer
\[
                              u=(n-3)/2=(p-1)/2 .
\]
Fix a finite number g of disjoint group prime sets \(\mathcal G_i\subset[L^{A_g},L^{B_g}]\) with fixed \(B_g>A_g>c_w'\), and harmonic sums \(V_i=\sum_{q\in\mathcal G_i}1/q\) bounded between fixed positive constants. These sets may vary with X within those bounds. Require exactly \(J_i\) distinct primes from group i in u, each to valuation one, where \(J_i\) may grow as any fixed power of H. The groups are disjoint from Q and w for large X. Write \(E_G(u)\) for this actual event. In addition take fixed ordinary marker bands and counts of R42, where \(b_i,a_i\) are now ordinary positive-power endpoints,
\[
       \mathcal P_i=\{X^{a_i}<q\le X^{b_i}:q\text{ prime}\},
       \qquad \omega_i(u)\ge k_i,\qquad
                    2\sum_i k_i b_i<1/2 .
\]
The ordinary bands are disjoint from one another and the group primes for large X. Denote their event by \(A_{\rm ord}(u)\).

For a particular group tuple of selected sets \(S_i\subset\mathcal G_i,\ |S_i|=J_i\), let \(S=\bigcup S_i,\ D=\prod_{q\in S}q\). Thus \(D=X^{o(1)}\) uniformly. Its literal exact predicate requires \(v_q(u)=1\) for q in S and \(v_q(u)=0\) for every unselected group prime. Write \(\mathcal G=\bigcup_i\mathcal G_i\) and
\[
 \begin{split}
 G_X
   &=\sum_{\text{all selected lists }S}
       \frac1D\prod_{q\in\mathcal G\setminus S}(1-1/(q-1))\\
   &=(1+o(1))\prod_{q\in\mathcal G}(1-1/(q-1))
                              \prod_i\frac{V_i^{J_i}}{J_i!}.
 \end{split}                                                   \tag{1}
\]
The second calculation follows by comparing weights
\(q^{-1}(1-1/(q-1))^{-1}=q^{-1}(1+O(1/q))\)
uniformly over all lists, and by the \(O(J_i^2/L^{A_g})=o(1)\) collision probability when drawing J_i independent reciprocal samples. The displayed first line is the exact model group survival probability on reduced prime classes; its outside product is between positive fixed constants. Rare mass \(G_X\) can be smaller than every fixed inverse log power.

Under **Dirichlet GRH**, as in R40's genuine one-prime carrier, we prove
\[
 \boxed{\quad
 \sum_{\substack{X<p\le2X,\ n=p+2\ {\rm prime}\\{\rm class}}}
                  \Lambda_w(p) E_G(u)A_{\rm ord}(u)
                 \gg_{\rm fixed\ geometry}
                             G_X\,\frac{X}{\varphi(Q)L}.
 \quad}                                                        \tag{2}
\]
The lower coefficient is independent of sufficiently large fixed cyclic M. The same data also admit a relative upper for the two moment quantities used to prove (2). In particular this is not an absolute approximation of an unconditioned model followed by division by a tiny exact-count probability.

## 2. Per-pin relative single-prime count

Fix one true selected group list S, and one ordinary squarefree product b occurring in either of the R42 moment expansions
\[
                         R(u)=\prod_i{\omega_i(u)\choose k_i}
\]
or \(R(u)^2\). It consists of at most \(2k_i\) primes per band. Put \(B_{\rm ord}=2\sum_i k_i b_i<1/2\), so \(b\le X^{B_{\rm ord}}\). Fixing the ordinary marks means \(n\equiv3\bmod b\). On the fixed actual n-prime class we shall count \(b\mid u\), the exact selected group predicate \(E_S(u)\), and \(p=n-2\) w-rough, simultaneously.

All these congruences are on unit classes: every prime in b,D is greater than 3, and the two affine roots \(n=0,\ u=0\) are distinct there. Small p-rough exclusions have \(n\equiv2\pmod\ell\) at primes \(\ell\le w,\ell\nmid Q\), likewise reduced. All pins b, selected group primes and these small primes are mutually disjoint.

First impose \(D\mid u\). To retain valuation one at each selected group prime, use exact inclusion-exclusion over \(j\mid D\), forcing \(Dj\mid u\) with coefficient \(\mu(j)\). The ordinary selected pins b here require mere divisibility (the ordinary exact variant is given in §4). Absence of every unselected group prime and of every small bad p-prime can be combined in one ordinary even/odd Bonferroni truncation of order \(K\asymp\kappa L/H\), for a sufficiently small fixed \(\kappa>0\). Write \(B_*=\max(B_g,c_w')\); its moduli e lie below \(L^{B_*K}=X^{B_*\kappa+o(1)}\). The small prime plus group total bad unit-density sum is only \(O(\log H+1)\); the model factorial remainder is therefore \(X^{-\kappa+o(1)}\), negligible relatively even after the p-rough survival factor of order \(1/\log w\). These approximants are multiplied by the nonnegative exact positive-pin valuation indicator, whose expansion over j is used only to evaluate moments. Thus upper/lower bracketing is legitimate pointwise.

For every term of the expansion the actual prime n runs in one reduced class modulo \(Q b D j e\), with primes distinct across the appropriate lists. Dirichlet GRH in individual progressions gives the usual \(O(\sqrt X L^C)\) log-weighted prime error here uniformly over these polynomial-size moduli. Removing actual prime powers costs at most the same size. The number of terms for fixed b,S is at most
\[
        2^{\sum_i J_i} X^{B_*\kappa+o(1)}
                          =X^{B_*\kappa+o(1)}.
\]
The predicted log-weighted prime mass before rough normalization is of size at least a constant times \(X/(\varphi(Q)\varphi(b)D\log w)\), since the unselected group product is bounded below. As \(D=X^{o(1)}\), choose \(\kappa\) with \(B_{\rm ord}+B_*\kappa<1/2\). Then the accumulated errors for this fixed b,S are power-small relative to its own predicted mass, uniformly over all choices. This is the actual long single-prime carrier argument: there is no assertion of uniformity for two unseparated true linear prime forms.

The CRT model is especially simple. At a selected group q, exact valuation one has unit-class density
\(1/\varphi(q)-1/\varphi(q^2)=1/q\). At an unselected group q the survival is \(1-1/(q-1)\); outside these groups the ordinary b contributes \(1/\varphi(b)\). The p-rough product over primes not dividing Q is \(V_{Q,w}=\prod_{\ell\le w,\ell\nmid Q}(1-1/(\ell-1))\). Its normalization \(c_w V_{Q,w}\asymp1\) is uniform in large fixed M, as in R42. The Bonferroni model error is relative power-small by the above factorial estimate. We have thus proved for some fixed positive \(\delta\),
\[
 \begin{split}
 &\sum_{\substack{X<p\le2X,\ n=p+2\ {\rm prime}\\{\rm class}}}
       \log n\,\Lambda_w(p)\,{\bf1}_{b\mid u}\,E_S(u)\\
 &\qquad=
 (1+O(X^{-\delta}))\frac{X c_w V_{Q,w}}
       {\varphi(Q)\varphi(b)}\frac1D
                         \prod_{q\in\mathcal G\setminus S}
                                         (1-1/(q-1)).
 \end{split}                                                     \tag{3}
\]
The constants can depend on fixed M in the relative error; its uniformity over the actual choices of b,S is the important point. The exact selected label law in (3), after normalization for fixed b, is also the harmonic law of (1), up to relative \(1+o(1)\) and the collision loss already bounded there.

Now sum (3) over the disjoint exact selected group events, and then over ordinary b for the R and \(R^2\) moments. The latter coefficients are fixed nonnegative bounded combinatorial multiplicities. Their harmonic sums have the same R42 positive lower and bounded upper, independent of M. As the per-pin error is relative, both model moments on the actual exact group event have their natural scales \(G_X X/(\varphi(Q)L)\) after removing \(\log n\); the first has a positive lower, the second a bounded upper. Cauchy in that true nonnegative prime-n model measure proves (2). In particular all comparison of the groups is done on actual n prime, not on resampled or proxy prime labels.

## 3. Relative omission of the original R26 polynomial on the rare group event

The tiny mass \(G_X\) would make the unconditioned R26 omission bound too large if it were simply divided by that mass. Instead we retain the exact positive group pins in its nonnegative omission decomposition. This part uses the original classical upper sieve and does **not** need GRH.

In the positive gap-set expansion of \(I-P_X\) in R26, fix its actual squarefree C-prime pin product e dividing n, and its residual low-C exclusion endpoint r (the lower endpoint of the last relevant block). As in R26, write the true integer \(n=e v\). The original pin estimate is of shape
\[
   \ll \frac{X}{e\varphi(Q)L}
        (L/\log r)^{1/m}
            \prod_{\ell\mid e}(1+C_0/\ell).                   \tag{4}
\]
This holds for both positive model omission and actual prime omission using the respective model-rough or true-prime upper sieve. All such e are at a sufficiently small fixed power level once M is large, and the constants in (4) are absolute for sufficiently large X depending on fixed M.

For each possible selected group list S, its exact predicate implies \(D\mid u\). If gcd(e,D)>1 the event is empty: a common prime would divide n and n-3, impossible for the group primes greater than 3. Otherwise the additional pin \(n\equiv3\pmod D\) fixes
\[
                       v\equiv3e^{-1}\pmod D .
\]
Both v and \(p=e v-2\) are units at every selected group prime; these same primes are larger than w. The free parameter is now an actual progression interval of length comparable to \(X/(e D Q)\), still a fixed positive power of X. Apply the original upper sieve proof of (4) on that progression parameter: zero roots for b's forbidden prime classes (here v), and the other nonzero root for the true/log-rough p, have exactly the same counts outside the pin moduli. The cutoff, a sufficiently small absolute fixed power of the free length, is still larger than R26's own \(z\) when M is sufficiently large. At primes dividing D the two forms are already units; deleting the local restrictions there increases the estimated product by at most \(\prod_{q\mid D}(1-1/q)^{-2}=1+o(1)\), by the bound \(O(H^a/L^{A_g})\) for their total reciprocal mass. The relative C-class Mertens product ratio in the original estimate stays uniform because the free logarithmic length is comparable to L. All ordinary fixed wheel choices and exceptional factors at the original e can only be paid as in (4).

Consequently the upper pin bound with this additional positive mark condition is
\[
     \ll \frac{X}{e D\varphi(Q)L}
        (L/\log r)^{1/m}
            \prod_{\ell\mid e}(1+C_0/\ell),                   \tag{5}
\]
uniformly in all selected group lists. There is no need to impose their omitted-group or squarefree conditions in this **upper**. For a root satisfying \(E_G(u)\) its one actual selected list is among these positive pins. Summing (5) over all prescribed lists multiplies the original pin bound by \(\sum_S 1/D\), comparable to \(G_X\) by (1). Then perform the identical nonnegative R26 gap-set harmonic sum over e and r. It gives, for both model and actual omissions with the exact group event inserted,
\[
 \boxed{\quad
     \sum_{\rm omission}\text{positive weight}\ E_G(u)
                       \ll m^{-1/2}G_X X/(\varphi(Q)L).
 \quad}                                                        \tag{6}
\]
The implicit factor depends at most on the fixed group geometry, not on M or the rare \(G_X\). The ordinary event \(A_{\rm ord}\le1\) and an additional genuine rough gate \(J_\tau(n)\le1\) can only decrease this bound.

Consequently multiplying the R26 original signed comparator by these actual external group/ordinary predicates and the optional genuine fixed-power rough gate still has a positive model main \(\gg G_X X/(\varphi(Q)L)\). Choose the fixed marking geometry first, then M large enough that the \(m^{-1/2}\) factor in (6) is smaller than half of the lower coefficient of (2), then take X sufficiently large with all these choices fixed. Multiplying by the rare-event normalizer does not create a lost error term. The prime atom of interest still consists of the original actual \(n=p+2\) prime (which passes the optional \(J_\tau\)). The real comparator is at most the correspondingly marked true twin count by pointwise \(P_X\le I\), so under finite twins it is nonpositive. The difficult actual-minus-model signed comparison at this same now precisely normalized scale remains unproved.

## 4. Exact ordinary counts in finitely many sufficiently low bands

The above ordinary requirement was at least the specified finite counts. A stronger local profile can also be enforced, without asserting complete factorization of u.

For any fixed finite list of desired ordinary band ratios \(b_i/a_i\) and counts \(k_i\), choose the absolute positive-power band exponents sufficiently small, preserving those ratios (and their disjoint order). Require now **exactly** \(k_i\) distinct prime divisors of u in each such band and valuation one for every selected ordinary prime. Let \(E_{\rm ord}\) be this exact profile. The remaining unmarked cofactor of u is unrestricted outside these specified bands and groups.

For a specific selected ordinary list with product b and a selected group list with product D, impose exact valuation one at both b and D by inclusion-exclusion over their selected-prime divisors. Conditional prime density is now \(1/b\) for the ordinary selected pins, rather than \(1/\varphi(b)\). In the unselected ordinary bands the forbidden root is \(n\equiv3\bmod q\); their sum of unit-class densities is bounded above by a fixed constant determined by the fixed ratios. Their survival product has a fixed positive lower. Thus fixed ordinary Bonferroni order \(K_o\) large enough gives any desired small **fixed** relative model error for this absence condition. Choose \(K_o\) first, before the common shrinking of the band exponents. The group and log-rough absence polynomial can still use order \(K\asymp\kappa L/H\) with power-small model error.

For clarity, there is no multiplication of two possibly negative lower polynomials. Use the two nonnegative upper polynomials \(U_o,U_g\) and nonnegative gap bounds \(\Delta_o,\Delta_g\), with \(0\le U_i-I_i\le\Delta_i\). The true joint indicator lies between \(U_oU_g-\Delta_o U_g-\Delta_g U_o\) and \(U_oU_g\). The ordinary and polylog prime sets are disjoint in the model, so the relative model gap is the sum of their appropriately normalized gaps. As before multiply by the exact positive selected valuation predicate before expanding its finite Möbius factors.

For fixed b,D the ordinary absence-polynomial term count is at most \(X^{(K_o+1)\max b_i+o(1)}\), and the selected ordinary b has exponent at most \(\sum k_i b_i\). The latter's valuation correction has only \(2^{\sum k_i}\) terms; the growing group corrections have \(X^{o(1)}\) terms. Choose the ordinary exponents sufficiently small that
\[
        \sum_i k_i b_i+(K_o+1)\max_i b_i+B_*\kappa<1/2 .
\]
Then the same GRH per-pin error summation as in (3) is power-small relative to its own main for each selected list b,D. The ordinary model Bonferroni gap is at most the prescribed small fixed fraction. We obtain a relative lower and upper, within that fixed chosen accuracy, for the actual one-prime atom with this full **finite band** exact profile. Summing disjoint selections of b,D gives a positive main proportional to
\[
 G_X\,O_X\,\frac{X}{\varphi(Q)L},\qquad
 O_X=\sum_{\rm ordinary\ b}
              \frac1b\prod_{q\in\bigcup\mathcal P_i,\ q\nmid b}
                                      (1-1/(q-1))\asymp1.
\]
The constant implicit in \(\asymp\) depends only on the fixed ordinary ratios and counts, not M. In particular specifying exact squarefreeness and exact counts in these bands does not delete the true-prime n atom.

One may either ignore \(E_{\rm ord}\) in the upper (6) and use its bounded-below constant \(O_X\) in choosing M, or likewise pin its selected ordinary product b in (5). In the latter case any common prime of e and b is impossible, and the free length becomes \(X/(e D b Q)\), still a fixed positive power for the above small ordinary bands and large M. At primes of b the same two forms are automatic units and their reciprocal correction tends to one. This gives the additional factor \(1/b\) in (5); summation over the ordinary lists is comparable to \(O_X\) since their survival product is bounded below. Thus this stronger exact-profile comparator also has its relative actual and model omission bounds and retains a positive model prime atom. It is not an assertion for arbitrary already prescribed wide ordinary bands without the strict cutoff budget just stated.

### A limited unconditional alternative to GRH

For the preceding exact group results one can use classical BV instead of the per-pin GRH estimate when the growth of group counts is sufficiently slow that
\[
                      \left(\sum_i J_i\right)\log H=O(H).
\]
This includes fixed counts and \(J_i=H^a\) for fixed \(a<1\). Indeed now \(G_X\ge L^{-C}\) for a fixed C. Use Bonferroni order \(K=O(H^2)\) for the group and log-rough exclusions (factorial error smaller than every fixed inverse log power). In the **aggregate** expanded modulus, even after summing the selected group lists and their valuation terms, a given modulus comes from at most \(\exp(O((\sum_i J_i)\log H))=L^{O(1)}\) such decompositions: the exponent-two primes are necessarily selected, and there are at most \(O(H^2+\sum J_i)\) remaining group labels in that modulus from which to choose the selected ones. The ordinary moment or finite exact-band multiplicities are bounded by fixed constants, and ordinary/group/log-rough palettes are disjoint. All moduli lie in a fixed sub-half range by the same ordinary margins and the \(X^{o(1)}\) group/log-rough products (for exact ordinary profiles shrink their bands as just done). Thus BV with a sufficiently large fixed saving absorbs both the aggregate multiplicity and the group rare mass. This proves the same summed positive atom for those slower counts, without GRH. It is not a per-pin relative theorem and does not reach the general \(J_i=H^a,\ a>1\) used in the long-cylinder graph geometry. The omission calculation (6) is classical in either case.

## 5. The remaining complete-factorization and parity boundary

The above is a true **external partial factorization profile**. It does not silently require that all remaining factors of u vanish, or that a final unspecified ordinary slot is itself prime. Suppose a desired complete profile fixes all but the last slot, with their product b (including group factors) fixed. Requiring the last slot to be a true prime r and the model atom n prime now asks for
\[
                            r\ {\rm prime},\qquad
                       n=2br+3\ {\rm prime}.
\]
One must keep both of these actual forms. On our unit class \(3\nmid b\) is necessary; for odd b coprime to 3 the two forms are admissible (at primes at least 5 the two bad roots do not exhaust the residues; at 2 and 3 the unit restrictions are consistent). But admissibility is not a classical two-prime lower even for fixed b. The per-pin proof (3) uses a genuinely free integer cofactor and **one** true prime form, not two.

For comparison the primary source [Maynard, *Dense clusters of primes in subsets*, arXiv:1405.2593](https://arxiv.org/abs/1405.2593), Theorem 3.4, treats sufficiently large admissible collections of linear forms and gives many simultaneous primes among that collection under its stated interval and coefficient bounds. This does not specify the two forms r and \(2br+3\) as the prime ones. Adding alternative products \(b_i\) with forms \(2b_i r+3\) to a large tuple could select primes entirely among those alternatives while leaving r composite. Adding many candidate pairs does not force a complete particular pair from a lower on only a comparatively small number of primes in the entire tuple. Even the hypotheses on coefficients and prime progression distribution would have to be checked anew for growing fixed products b of positive power size; Theorem 3.4's polylogarithmic leading-coefficient range should not be presumed there. The general sieve theorem's distribution assumptions on its input set cannot be supplied by one-prime BV/GRH relative estimates after restricting that input to an already prime r and demanding another particular form. This is the actual remaining two-prime requirement, not resolved by admissibility or a bounded-gap statement.

Similarly the exact marked group and finite ordinary counts specify the contribution of those primes to \(\Omega(u)\), not the parity of its unrestricted remaining cofactor. A condition on the parity of that cofactor is an additional multiplicative test of the real shifted prime variable; it has not been estimated relatively on this rare exact-group atom. Even an absolute shifted-function comparison with a fixed inverse-log error cannot automatically pay the arbitrary \(H^a\)-group mass. The original #011 parity-selecting complete candidate therefore is not obtained from these fixed or exact marker conditions alone.

What is established is an exact-count external group carrier at the genuine n-prime atom, compatible with fixed ordinary marks or a sufficiently low exact ordinary band profile, and a relative R26 signed omission estimate even at its small rare-count mass. This gives a physically meaningful positive model target closer to the #011 support without forcing a prime atom to have factors. A full transfer to its actual p-prime population, complete-factorization/parity extraction, and twin-prime infinitude all remain unproved.
