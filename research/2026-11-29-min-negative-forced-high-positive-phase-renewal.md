# Phase-engineered positive renewal of the forced third HIGH

2026-11-29 JST, Issue #10. Continue 9629e7bd4b4a63f2e8042b4b99b8983980bc3590. Paper-level deduction, no independent review or Lean check. Modify the near-square phase alternative itself to guarantee a strictly positive net height increment at the next complete actual event in its moving branch. This is a new constructed cohort, not a proof that every member of the previous cohort has positive drift.

## 1. Select a fixed progression that makes all tested small competitors profitable

Use two tiny polynomial plus HIGH labels r,q, without the intervening compact word (g=0). For fixed small eta>0 let r be in [R^(eta/8),R^(eta/4)], q in [R^(eta/2),R^eta]. Let L=log R. Birth A, first landing X=A-r+1, second source X, second landing y=X-q+1. Require polynomial roughness of the four source forms A+-1,X+-1 except for the prescribed r,q divisions. As in 0204d84c, choose their rough cutoff 4R^eta, allowing repeated prescribed labels. This isolates the two actual plus HIGHs at landing heights r,q, provided X=2 mod4 and r=q=1 mod4.

Fix a large constant z, put z0=floor(sqrt(z)), and N=4 times the product of odd primes ell<=z. Choose a single even residue y0 modulo N by
    y0=2 mod4,
    y0=0 mod ell if ell=3 mod4,
    y0=-2 mod ell if ell=1 mod4.
Both y0+-1 are units at every odd ell|N, including ell=3. Impose y=y0 mod N, r=q=1 mod N. Then X and A are also y0 mod N, so ALL six source neighbor forms are units at N. At r require X=0 mod r and q!=2 mod r, ensuring y+-1 units (q!=0 mod r already). At q require X=-1 mod q; the birth forms r-1,r-3 are nonzero, y=0 mod q. These are the same two-pin conditions as in 0204d84c with g=0. The excluded q residue has negligible reciprocal mass for fixed N, by raw integer counting in polynomial q bands.

Suppose the next actual large HIGH at y has label p=1 mod4, p>z, and sign s (plus/minus). Its landing is x=y-p+1, height h=p+b, b=0 or3. Because x=2 mod4, for any odd ell<=z, the plus spatial condition is p=y0+2 mod ell and the minus condition is p=y0 mod ell. As p is prime larger than z:
* ell=3 mod4: only plus is possible, exactly when p=2 mod ell;
* ell=1 mod4: only minus is possible, exactly when p=-2 mod ell.

Let n=h-x/2. The next wait w for a spatial candidate ell is the unique integer in [1,2ell] with n+w=0 mod 2ell (plus), or n+w=ell+2 mod 2ell (minus). For ell=3 mod4 the wait is the positive lift of (3ell-5)/2-b modulo 2ell; for ell=1 mod4 it is (ell+9)/2-b. Thus w-(ell-1)/2>0 for either b. At ell=3 the waits are 2,5, giving increments 1,4; at ell>=7 with ell=3 mod4 the increment is ell-2-b; with ell=1 mod4 it is 5-b. This calculation does not require the candidate to be the actual winner. However, if an actual winner belongs to this tested set, it necessarily has positive net height increment.

Require that p has at least one spatial candidate ell<=z0, i.e. p is in the specified nonzero class for at least one of these primes. Among reduced residues modulo N with p=1 mod4, the fraction satisfying this condition is exactly
    1-e_z,   e_z=product_(3<=ell<=z0, ell prime)(1-1/(ell-1)).
Since e_z tends to zero, choose z sufficiently large that e_z<1/10000. This condition is the same for both possible third signs. The restricted next-event wait is at most 2z0, independent of R; every tested candidate up to z, not just those up to z0, is profitable. A winner above z is dealt with by an actualness deletion below. The modulus N may be enormous but is fixed before R tends to infinity.

## 2. Insert the profitable phase filter into the bilateral exchange

Set a=.18095, c=.189, d0=.49999. A terminal side n=y+-1 is accepted if it is prime, or is composite with least prime p>=4R^c, p=1 mod4 and satisfying the candidate condition of section 1. Also delete a fixed thin top strip p>R^(.5-rho) and same-side close-factor strips as in 9629e7bd, choosing rho>0 and the strip widths sufficiently small. Since y=2 mod4, p=1 mod4 is exactly the proper HIGH cofactor phase on BOTH sides (cofactor 3 mod4 on plus,1 mod4 on minus). Unlike the earlier near-square version we can accept only the prime row rather than the high-rough composite rows: their limiting bare mass at the near square is zero. In the composite case p is bounded above by R^(.5-rho), so an actual high lift, if it wins, is before floor(sqrt R/L^B) for every fixed B>0.

Before strip deletions the bare accepted mass in units R/L is
    J_z=1+(1-e_z)(M(c)-1)/2,
where M(t)=omega(1/t)/t. This factor is the same on either side and in the fixed reduced progression modulo N. For product rows with at least two distinct prime factors in fixed exponent boxes, restrict the least prime to each of the allowed classes modulo N; another prime factor is completely unrestricted. Apply the absolute product distribution at level R^(.5-eps) by taking that unrestricted prime as the SW factor and grouping the remaining bounded product into the other coefficient. In particular we do NOT assert SW for the sequence restricted to a single nontrivial class mod N. The coprimality of the row product with sifting moduli and the weighted error treatment are the same as in 0204d84c. Fixed row phase subsets are finite unions of classes, so all constants depending on N are allowed in the arbitrary-log-saving error (R tends to infinity after N fixed). The main reference is the product's total bare mass divided by phi of the combined modulus; PNT in fixed classes, or the distribution theorem, gives the 1-e_z factor in J_z independently of the product's prescribed reduced residue. The rejected rows have the complementary masses and the same distribution input. The prime row uses ordinary BV.

Primary reference reopened: Liu, Park, Song, Bounded gaps between products of distinct primes (2017), original HTML section 3, Lemma 3.1 and the dyadic reduction following Theorem 3.2, https://doi.org/10.1007/s40993-017-0089-3 . This is the classical absolute convolution distribution input used in earlier notes (not a new above-half theorem). Factor boxes and fixed N are kept fixed before the asymptotic; log-relative slab boxes permit the same absolute weighted error summation as before. Zheng arXiv:2512.22798v1 original HTML Thm1.2 and Condition3.1 were also reexamined; their two prescribed residues do not license an arbitrary relation of the moving label with all the presieve factors above the half-level. No such input used.

Use C_+(n)C_-(m)>=C_+(n)U_a(m)-U_a(n)(U_a(m)-C_-(m)). With the same common local factor for both orientations, the coefficient is at least
    F_z=(2/d0)[(1+log(d0/a-1)) J_z-M(a)].
The unfiltered coefficient at b=.5,c=.189 is >=.0334458113471 (cd4de5c3 interval audit). The decrement from e_z is <.00201: M(c)<=1/c<6 (omega<=1), 2/d0<4.01, 1+log(d0/a-1)<2 and e_z<10^-4. Thus F_z>.0314 before strips and model errors. Fix all analytic errors and thin strip widths sufficiently small to keep a positive uniform margin, then choose eta tiny relative to rho and distribution/sieve margins. The strip upper uses the same presieve factor and opposite U_a upper; its bare mass tends to zero uniformly in the filter (which is a subset of all rows). Square factors can be excluded as in the inherited row proof.

It is useful to retain the dependence on the fixed modulus. Put
    A_N = (N/phi(N))^6 / (N phi(N)^2).
For each r,q the common main factor in the exchange is at least a fixed constant times (N/phi(N))^6/(N r q L^6) in raw count units R, apart from the positive coefficient. To see this, the terminal row mass contributes R/L times 1/phi(Nrq); at unpinned primes in the small presieve at most four extra reduced residues from the birth and second-source pairs and one opposite neighbor residue are removed. For ell>z these local factors are bounded below by 1-5/(ell-1), with uniform Mertens comparison (the ratio to (1-1/ell)^5 has an absolutely convergent product for ell>z sufficiently large). The small block up to 4R^eta and the high block to R^a therefore supply a factor >> (log z)^5/L^5, with a fixed constant depending on eta,a and the sieve margins, not on z. The common local factor can only increase at collisions. Summing the r,q reciprocal masses in the fixed 1 mod N classes gives >>1/phi(N)^2, with q=2 mod r removal negligible. Mertens N/phi(N)~constant*log z yields the stated A_N. All estimates here mean first fix z, then take R sufficiently large depending on it; no uniform error threshold in growing N is claimed. Crucially the main lower constant may be chosen independently of large fixed z.

Hence there are >=c0 A_N R/L^6 actual two-HIGH histories with both sides accepted, with c0>0 independent of large fixed z. If both accepted sides are prime the center y is twin. Otherwise at least one composite least label p lies in [4R^.189,R^(.5-rho)]. Its first eligible occurrence from height q=o(p) is its high lift, and the next same-side factor is >4p by strip deletion. The first of the two eligible high lifts is the actual third HIGH. Prime sides cannot fire during these heights. Both divided source forms and the two earlier divided pairs are rough to a fixed positive polynomial cutoff, since the two source pins are polynomial and the fired side's cofactor has least factor >=p. This establishes the active branch without conditioning on a hypothetical distribution of actual paths.

## 3. Delete all preemptions by untested primes, at the correct conditioned density

For a third label p and its sign s, x=y-p+1, h=p+b_s. If the actual next event is not a tested small candidate, it must have a prime t>z and wait u<=2z0, because some tested candidate has wait <=2z0. A necessary clock pin is
    t | 2(p+b_s+u-1)+3e
and a spatial pin is t|x+e, e=+1 or -1. The clock integer is positive O(p) for all sufficiently large R.

For t distinct from r,q,p, the four pins together with N fix at most one y class mod Nrqpt. All six earlier neighbor forms are rough below a sufficiently small fixed R^eps (the prescribed r,q,p are themselves greater than the cutoff). Their shifts relative to y are
    -1,1,q-2,q,q+r-3,q+r-1
and are distinct. In particular the determinant product depends only on r,q, NOT p,t or the competitor wait. Apply the ordinary fixed-dimensional upper sieve along the progression with the primes dividing the pin modulus and the determinant omitted. For fixed r,q,p,t,e,u this gives
    << R/(N r q p t L^6) (N/phi(N))^6 S(r,q) + R^xi L^C,
where S is the product of factors 1+C'/ell over odd primes ell not dividing N that divide the nonzero pairwise differences. Omitting r,q,p,t costs a bounded additional factor, since all exceed z. Choose fixed xi>0 sufficiently small that the full pin product has exponent <1-xi (2(.5-rho)+eta+eta/4<1 with slack). The cutoff eps can be taken smaller than xi and all lower source exponents. Summing remainder errors is harmless: for each r,q,p,u the clock integer has O(L) prime divisors, there are only O(z0) waits, and the exponent of the number of r,q,p tuples is <1 with fixed slack. Constants depending on fixed N in errors are allowed.

The shifted-prime reciprocal average from the earlier displacement/correlation note has the following uniform-in-fixed-N version:
    sum_(r,q both 1 mod N) S(r,q)/(rq) << 1/phi(N)^2.
Proof: nonconstant differences are r+j,q+j,r+q+j with bounded offsets j. Separate these groups by Holder. For each group expand the singular product over squarefree d coprime N. For d<=R^(a_min/2), the bounded number of roots per prime and Brun-Titchmarsh in reduced classes mod Nd give reciprocal sum <<C^omega(d)/(phi(N)phi(d)) once R is sufficiently large depending on fixed N. Nonreduced classes contain no primes of the band's size when the modulus is smaller than the band. The Euler sum of the expanded coefficients converges uniformly. For the tail, primes >L^2 in the determinant make a uniformly bounded factor; the Rankin truncation on primes <=L^2 from the original proof has fixed exponential power saving in L and absorbs any fixed N. For mixed factors fix q then average over r with shift q+j; the bounds are uniform in these polynomial shifts. Finally sum q reciprocal mass in its fixed class. The constants in the main average are independent of large fixed N; R thresholds may depend on N.

For each fixed u,e,s put C=2(b_s+u-1)+3e. For t<=R^(.189/2), ordinary BT over the prime p band gives
    sum_(p: t|2p+C) 1/p << 1/(t-1)
when the class is reduced, otherwise zero for p!=t. For t above this threshold each p has only boundedly many such divisors, whose reciprocals are power-small. Thus
    sum_(p,t>z,t|2p+C) 1/(pt) << 1/z + o_R(1)
uniformly in u<=2z0 for fixed z. The sum over all waits and signs gives an O(z0/z) factor. The cases t=r,q have no extra spatial modulus, but the clock pin imposes the same p class mod r or q; since the old labels have tiny exponents, BT supplies the missing power-small reciprocal factor. The case t=p is spatially impossible because x=0 or2 mod p and p>3.

Therefore all untested first-event preemptions together account for at most
    C0 A_N (R/L^6)(z0/z+o_R(1)),
with main constant independent of large fixed z. Choose z large enough both for section2 and C0 z0/z<c0/10. This is why candidate wait is capped at 2sqrt(z) while ALL labels through z are phase-engineered: no uncontrolled dependence on the small progression density is hidden in the deletion.

After deleting these preemptions, every active history has an actual fourth event with label <=z and net height increment >=1 from its third landing. It occurs within 2z0 ticks of the third landing and adds at most z-1 horizontal gain. Distinct canonical roots remain distinct as counted histories; bounded multiplicity at fourth landings follows by reversing its bounded label and sign, then p from the third landing pin, q from y, r from X. All three polynomial labels have fixed positive lower exponents. Fixing one root per final state thus retains the same lower up to a constant (depending on z, allowed).

## 4. Result and limits

For a fixed sufficiently large z, every sufficiently large slab either contains a twin endpoint y of the constructed histories, or has >>_z R/L^6 actual distinct third-HIGH anchors with label [R^.189,R^(.5-rho)] whose NEXT complete actual event strictly increases height relative to the third landing. This is conditional on finite twins only in the sense that finite twins force the latter outcome on all sufficiently large slabs. The third label's lower exponent and the positive event property hold simultaneously; it is not an assertion of positive average drift or a polynomial-scale increment. The fourth label here is bounded by the chosen constant z. The previous two-pin phase alternative with growing compact prefix remains a separate result.

The later depth/entropy note applies to this cohort. No forced near-square idle mass, .35 density lower, M85, or twin infinitude follows yet. In particular this phase engineering cannot be iterated for free: after a small event both height and center residues change, and the profitable-class condition was established only at the first state after the third HIGH.

Finite arithmetic audit research/lean/negative_min_forced_branch_phase_depth_audit.mjs @68e7df43952d82b9ba472675f939b450ae25c73d blob23d10df7ffd3fbbcf7382fc075073ad2a76e42dc: 12052 phase checks, 106 actual candidate-class cases with positive increment, 318 calendar/landing checks. The residue representatives for the phase test are synthetic, not claimed prime. Additional literal full trajectory checks in the same audit are used by the companion depth note. Executed and exact pinned/live readback. The analytic lower and uniform-in-fixed-N averages above require independent review. No Lean build. Main/core/sibling branches unchanged.
