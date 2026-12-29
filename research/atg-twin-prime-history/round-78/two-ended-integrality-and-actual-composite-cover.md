# R78: exact two-ended integrality reduction and real composite survivors of low covers

Motivated by Price's relaxed Collatz reduction (paper.tex, §2, "Removing short words", https://github.com/Leeham06972452/relaxed-collatz-conjecture/blob/main/paper.tex): its legality comes from an exact integrality propagation through the two shortened words. We test the corresponding reversible reduction on the actual #011 common column, not a claim of a Collatz equivalence. The determinant can be arithmetically reduced, but the physical integrality condition restores the entire apparent modulus gain. Moreover low rough covers have genuine doubly composite survivors, even in a specified actual full-slot subcylinder with one free ordinary true prime. These results distinguish integer reduction from a reversible prime test.

## 1. Two-ended determinant shortening: the exact integrality restoration

As in R75–R77 take actual positive variables

    P=mn=2eh+1, P'=m'n=2eh'+1,
    N=P+2, N'=P'+2,
    m'-m=2ek, h'-h=kn,
    h'm-hm'=k,    k!=0.

Fix a nonempty actual column n,h,h',k. It necessarily satisfies (n,2h)= (n,2h')=1, and n odd. Write g=(h,h') (so g|k), h=g a, h'=g b with (a,b)=1. Reducing BOTH ends of the determinant gives

    b m - a m' = k/g.

Take a particular actual solution (m_0,m'_0,e_0). ALL integer solutions of the reduced determinant are

    m=m_0+a s, m'=m'_0+b s, s integer.

This is a literal reversible reduction of the determinant, and a progression of smaller step a rather than h appears. But the same original column requires

    e = (n m -1)/(2h) = e_0 + n s/(2g).

Since (n,2g)=1, integrality of e is equivalent to s=0 mod 2g. This condition is also sufficient for both original equations: using the reduced determinant (or h'-h=kn), substitution gives the same e for both. Thus the exact physically admissible parametrization is

    s=2g t,    e=e_0+n t,    m=m_0+2h t,    m'=m'_0+2h' t.

There is NO saving of modulus in the actual first prime progression. The same holds starting from the second endpoint, whose step is exactly 2h'. In particular dividing the common slope g at both ends cannot improve the GRH progression budget of R77. Any proper smaller step containing all integer solutions of the reduced determinant also contains solutions that are not eligible actual common-column rows. This is independent of the size of g, including a power-size g in a power-slack version. With fixed logarithmic shifts g itself is at most logarithmic anyway.

The two primitive integer linear coordinates of the reduced relation can be completed to a unimodular change of basis: choose a Bezout combination of a,b so that one coordinate is b m-a m' and the other varies in unit steps with s. Such a change does reduce the determinant to a constant coordinate and one translation coordinate. It does not send "m and m' are true primes" to primality of the new coordinate: the actual tests remain the two nonconstant affine forms m_0+2h t and m'_0+2h' t after integrality restoration. In particular no application of the one-prime progression theorem to the shortened coordinate evaluates the two original primality flags. This is a limitation on an exact reversible substitution, not an impossibility result for analytic averages on the physical rows.

Allowing n to vary while h,h' remain fixed does not free an interval of n: it is a divisor of h'-h with k=(h'-h)/n. There are only x^o(1) literal possibilities, and only O(1) true prime n in a fixed polynomial-height band. Their relative conditions may be averaged, but they are not an independent second progression of power length.

There is an additional quantitative reciprocity of the two previous determinant reductions. For the original rectangle of m,m'~U, n~V, UV~x, e~E, z=m'h~Z~Ux/E, the common-column free-e height is T_e~E/V, whereas the fixed-(m,m') free-z CRT cylinder has T_z~Z/(mm')~V/E. Thus

    T_e T_z asy 1.

The two free lengths are reciprocal, up to the exact dyadic constants. A strict power-long margin on one implies a power-short range on the other. Adding genuine fixed pins only shortens the respective cylinders. They are not two independent coordinates on which one may apply relative GRH in succession: holding the first pair of endpoint labels fixed and then the other pair removes the free degree of freedom. The reciprocal budget explains the complementary scopes of R75 and R76.

## 2. Ordinary free-column obstruction to a reversible low-rough cover

The following is an arithmetic positive lower, not merely the observation that composites can be rough in isolation. Fix one compatible *actual* h,h',n,k column as above, with the full actual h/h' ordinary/group weights; these are constants on its free integer t. Keep any fixed exact prior residue class t mod Q (including the fixed class of the source and any actual low pins). Assume that after imposing it the free length T_Q is at least x^nu for a fixed nu>0. We can allow Q of polynomial height as long as this strict margin and compatibility hold. Keep the legitimate e rough enlargement (excluded e-zero roots), and any prescribed low affine exclusions for m,m',N,N' as in R76. Their cutoff z_0 can be any subpower between exp(H^3) and W=exp(sqrt L), or one may take a sufficiently small fixed-power cutoff as below. At primes that divide the fixed modulus or affine slopes evaluate the exact conditions; a class forcing a required zero is empty. The finitely many small-root compatibility conditions are assumed nonempty. The old local survival product F is then of at most fixed log-power loss.

Choose disjoint new prime bands

    B_1=(z_0^a,z_0^b], B_2=(z_0^c,z_0^d],
    1<a<b<c<d fixed.

Choose all endpoints so these bands lie beyond every low affine tested cutoff (if an old e exclusion extends further, its zero root can be included separately; the pins below avoid it automatically). Remove from the bands prime divisors of Q and the finitely many slope/collision quantities

    2 n h h' k (3h-h')(h-3h').

These are nonzero products of polynomial height, and the reciprocal mass removed is o(1) uniformly, since the band minimum is at least exp(H^3). Usual prime harmonic sums give constant positive masses for both remaining bands. For p in B_1, impose the ACTUAL pin p|m. Its affine slope in the t variable is a unit, and the existing fixed modulus is coprime to p, so it imposes one class on the free variable. On this class e is not zero (the defining equation gives 2eh=-1), and the other row m' is nonzero since h'm-hm'=k. The two opposite forms are also nonzero at p: N=2 and N'=2-kn/h, whose possible zero is excluded by p not dividing 3h-h' (as h'-h=kn). Similarly a pin q|m' with q in B_2 avoids the old e root and both opposite roots. Thus the new pins are genuinely compatible beyond local cutoff; for disjoint bands they impose exactly one CRT class modulo pq on the same interval.

All subpower low masks are counted with their exact CRT product, using degree O(H^2) block/Bonferroni approximation as in R75, with x^o support and relative negligible error on the power-long interval. This holds uniformly with up to four extra prime pins from the new bands (the product of those pins remains x^o). For a fixed pin tuple, its extra local factor is exactly 1/p (and the product of such factors) when the old e cutoff does not reach that prime. If an old e-zero exclusion reaches it, the factor conditional on that old exclusion is 1/(p-1), since our pin is not the e-zero root; this is uniformly (1+o(1))/p for the selected primes. These are the precise conditional factors, not independently redrawn low residues. The base count is T_Q F(1+o(1)). If the old e rough enlargement is to a sufficiently small fixed power, use the fixed-level upper/lower fundamental lemma instead inside the fixed free margin; the two resulting constants are uniformly bounded above and below, sufficient for what follows. The e-root is automatically avoided by each actual row pin even when its prime is in the old e sieve.

In this same actual base, denote by X_1 and X_2 the respective counts of distinct actual prime divisors of m from B_1 and m' from B_2. Normalizing by its positive count, the above joint CRT count gives

    E(X_1 X_2) >> 1.

Furthermore E[(X_1 X_2)^2] << 1 by expanding into at most four actual pins, grouping repeated choices of the same prime only once, and summing their harmonic masses. The two bands are disjoint and all same-endpoint repeated-prime terms have exactly the appropriate single pin, not a fictitious second independent occurrence. Every absolute error is summed over only x^o pin tuples/low sieve terms and remains negligible in the subpower case. Cauchy (or Paley-Zygmund) now gives

    #{base rows with X_1>=1 and X_2>=1} >> T_Q F.       (1)

Both m,m' are polynomial-height, whereas each selected prime is subpower, so these are genuine composite-composite rows. They pass every one of the same prescribed exact low residue classes and roughness tests and keep the full fixed h/h' data. Moreover the proof extends to any fixed number of disjoint new reciprocal-mass bands at either endpoint, by the same fixed moment expansion: one can force at least that many actual extra prime divisors at both ends. It is not a statement that an adaptive unbounded factor-count condition is independent of low masks.

A fixed-power version of (1) holds if z_0=x^gamma is chosen sufficiently small after the free-length margin: take the four band exponents a gamma,...,d gamma small enough that even four pinned labels and a fixed-power fundamental-lemma level fit that margin. For p in the new bands the polynomial-height exceptional divisor reciprocal sum is still negligible. Use positive upper/lower sieve estimates; no asymptotic exact relative factor for a fixed-cutoff finite level is asserted.

This is a genuine absence of reversible primality from a low cover: any nonempty compatible power-long fixed low cylinder of this form already has doubly composite survivors, with positive relative count. It does not show true prime-pair rows in that cylinder (if there are any, they cannot be recognized by these low conditions alone). In particular a finite cover of these congruence/roughness states cannot simply be declared a cover by true prime states. It does not deny a covering theorem involving an additional nonlocal true-primality test. The full h/h' ordinary coefficient is retained, but the free e side here is the legal rough enlargement of Cauchy, not its entire actual slot product. The next section imposes that slot product in a narrower real subcylinder.

## 3. Real full-slot version with a free actual ordinary prime

There is also a useful genuine positive refinement of (1) that does not relax all the original e ordinary slots. In #011 write tau_0=c_1 s' for the smallest logarithmic exponent of the fixed largest ordinary band Q_0, as in wt:geometry. In the sector

    1-u+eps < tau_0/2 - fixed positive margin

(the original log slack has eps=0), the actual h and h' heights are x^(1-u+eps+o(1)), strictly below the smallest prime in Q_0. Therefore in any eligible FULL-profile split in this sector, every Q_0 slot is on the e-side. This is a consequence of the actual heights, not a randomized reallocation. The designated h-band in the original proof may of course be smaller than Q_0.

Fix all the genuine h/h' ordinary and group factor lists (including any parity and shared class restrictions), a compatible actual TRUE PRIME n and k with h'-h=kn, a branch and all actual e ordinary slots EXCEPT one labelled Q_0 prime r. Write e=D_e r with that fixed ordinary multiplier. Retain a prescribed interval J of the Q_0 slot, height R>=x^tau_0, where the original e,m,m',u,u' size restrictions hold. Require the explicit fixed AP margin |J|/(n sqrt R)>=x^nu_3 and a nonvanishing natural mass; for instance an interval of length comparable to R inside an eligible branch/physical cutoff is sufficient. Smooth actual branch weights and physical cutoff weights can be included by partial summation when they have the original log-power bounded variation and their effective integral also meets that margin. No assertion is made that EVERY branch retains such an interval. All other ordinary slots are kept literally, not replaced by an ordinary rough integer. The exact source A weights for u=e h and u'=e h' retain their prescribed group marks and parity (if desired, take actual odd-parity profiles on both). Avoid the O(H) already present slot prime values for r; this keeps the original ordinary factorial weights constant on the chosen interval and is negligible for the true r count below.

The integrality pin now has the exact form

    2D_e h r = -1 mod n.

An incompatible D_e,n has no rows; otherwise it fixes a single reduced class r mod n. The other row has h'=h mod n, so the congruence is the same at BOTH ends, not an independent pin mod n^2. On that class the reconstructed m,m' and N,N' are the literal affine forms of r from the original determinant. For any additional prime p<n not dividing their slopes, each low exclusion is one affine zero root in the free r variable; the exact root counts cover degeneracies as before. At p>3 none of the usual four m,m',N,N' zeros is r=0: at r=0 their numerators are 1 or 3. Hence for p not dividing n, conditioning on r prime means that their survival factor is 1-b_p/(p-1) with b_p the number of distinct forbidden UNIT roots. Here n is a genuine prime of fixed polynomial height and the low sieving primes are all smaller than n. We make no claim for a composite enlarged n in this free-slot theorem; its p|n lifts would require exact additional conditional p-denominators modulo p^(v_p(n)+1), not the unit p-1 density. All finitely many exceptionally small roots/classes are evaluated exactly, and an incompatible low-root pattern is empty. In a compatible pattern the product F_pr has only fixed log-power loss. One can retain any of the preceding compatible exact low congruence classes whose added modulus is subpower, by the same exact progression and margin.

Under the external Dirichlet GRH specialization #384, r is now a genuine prime in that progression. For every compatible additional low pin modulus d, its count in the actual interval is the corresponding logarithmic-integral main in the reduced modulus n d (with any already resolved extra prime powers interpreted literally), plus O(sqrt R L^C). The positive power margin

    tau_0/2 - (1-u+eps) > fixed positive constant

pays the sum of these AP errors for all subpower low-sieve terms and each fixed number of extra subpower pins. In particular the prescribed compatible r-base mass is

    asy (|J|/(phi(n) log R)) F_pr                     (2)

for a comparable interval (with the stated interval/weight margin in the general case). The total extra modulus/count support must fit this AP margin, which is automatic for a comparable interval and the subpower tests. In the subpower case the exact local product is obtained to relative o(1) by the growing-order Bonferroni calculation; for finite fixed extra pins use the same expansion. The prime r slot weight, all other e/h/h' slot weights, and the two group signs then have their genuine stated meanings. There is no unknown distribution of a whole product of ordinary primes in this relative AP step.

Choose p,q in the two new bands of §2, further excluding all primes dividing D_e or the other fixed moduli/quantities; again the removed harmonic mass is o(1). Since p|m forces the genuine r residue nonzero (its numerator constant is 1), and similarly q|m', these are reduced AP pins for r itself. At the other endpoint the same determinant checks as §2 establish compatibility. The local conditional probabilities of a single pin are now exactly 1/(p-1), not 1/p, because r is genuinely prime and the pin is a single nonzero residue on its unit distribution. This is true also for repeated-prime choices in the moment expansion; distinct p,q use CRT. All these counts are on the SAME actual r-prime rows, with the actual reconstruction of m,m'. The first moment of X_1 X_2 is bounded below on the actual base (2), and its second moment bounded above, by the same finite harmonic sums and now the summed GRH AP estimates. Therefore a positive relative fraction of (2) has BOTH m,m' composite (and every old low mask) while retaining the actual full ordinary slot product e and both fixed h/h' profiles. This supplies real prime-slot rows, not a conditional-independent virtual e. Their m,m' primeness is deliberately false.

For a fixed-power low cutoff x^gamma choose gamma sufficiently small after the positive GRH margin in §3 and strictly below the fixed n-height exponent (so none of these low sieving primes is n), and take both added bands with upper exponent b_max small enough that the absolute cost of up to four pinned labels, plus the fixed sieve level and the fixed class, fits the margin strictly:

    4 b_max + level_exponent < tau_0/2 - (1-u+eps)

for a comparable J (for a narrower J use the available exponent of |J|/(n sqrt R) instead).

Any finite extra root multiplicities cost only x^o by fixed sieve divisor moments; the subset of incompatible pins has zero contribution. The upper/lower fundamental lemma for the low masks gives fixed positive relative constants (not an o(1) asymptotic at fixed level), and the same first/second moment argument proves the positive doubly composite fraction. It is even possible to keep the two original x^gamma-rough row flags on this sufficiently small fixed-power strip. This is a proof of a FRACTION of a specified genuine full-slot subcylinder. It does not provide a lower bound for the mass of all eligible h,h',n,branch cylinders of this kind relative to X_A, nor infer new true-neighbor primes.

## 4. What can and cannot be shortened

The prime slot in §3 is a legitimate two-ended shared residue contraction: the same actual r class handles both n-integrality tests because h'-h=kn, and the GRH budget can pay extra low pin classes on that r without freezing e itself. It keeps more of the actual ordinary support than the R76 free-e rough enlargement. But asking now that m or m' is also a true prime on these r-prime rows is a further affine prime condition. The GRH one-prime AP theorem on r and low-root counts do not evaluate that two- or three-prime event. Conversely applying R76's one-corner GRH theorem to the free e interval does not preserve r true prime in the chosen e slot. These are two demonstrably distinct one-prime extractions, not reversible exchanges of primality.

Thus Price-style reversible integrality is present in §1, but the apparent reduced step is exactly restored by physical e-integrality. The old short/long two-sided CRT height product is invariant. The same low-prime cover has true doubly composite survivors even with a full ordinary slot prime on the specified subcylinder, so it cannot be replaced by a true-primality cover. The full weighted two-corner comparison of R77 is not closed. No global positive opposite-Wrough supply or twin-prime lower is claimed.

Primary #011: openai/math commit 0364b3e06d1c3b91010358658966a9ae79491f15, 04-weights.tex blob b65802358dc1d5fe9fe32e240f9ee19990b0b670 (wt:geometry/definition), 05-type-ii.tex blob 49ee57b34c5a9e6c03f5d0b5675554d2e1bb58dd (ti:E, ti:allocation-invariant, ti:determinant-forward and reverse). The Price formula is used only as motivation for the reversible-integrality check, not as a theorem about prime forms. External Dirichlet GRH specialization #384 used for the positive true r extraction. Paper-level argument.
