# A further genuine prime-partner credit in the R124 signed balance

This note uses the unchanged R124 coefficients and physical slab, not the older balanced B_beta scheme or a substitute prime model. Refer to R124 pinned-signs.md, moments.md and ledger.md at the fixed R125 commit 1a61a5e4609dcaed0b8e5f607cd98b8a0ab695d4. Let L=log x, H=Pi_2 x/L, M=H/L. Keep both orientations (m,y)=(n,n+2),(n+2,n), x/2<=n<=x-2. The actual weights P,A,B,Z,Y,W,W' and the pinned family Pcal are exactly R124's. In particular W'=(B-Z_A-Y_A)A(y)+(-B-Z_P-Y_P)P(y). The optional W'' coincides with W' on Pcal. The R124 quantities K and C_5,C_6 remain unchanged.

Recall the genuine favorable but previously unquantified term in R124 ledger (15):

    I_0 = -sum_(Pcal, Omega(m)<=4, P(y)=1) W'
          -sum_(Pcal, Omega(m)>=5) min(0,W) >= 0.

The following is a new unconditional lower using the SAME actual prime partner:

    liminf I_0/H >= .051940605299.                            (1)

This is disjoint from the previous K, which uses only A(y)>0. Nothing about the frequency of adjacent pairs of primes is assumed.

## 1. Whole sifted prime-partner reference on a fixed pin interval

Keep the R124 pin table and retain t=log r/L in (.01,.039], r the smallest actual prime factor. The corresponding z is .190 for (.01,.02], then .185 for (.02,.039]. Thus r is unique and the other primes are all >=x^z. Subdivide into fixed strips l<t<=h of width 1/4000. There are 116 strips. The upper endpoint .039 leaves fixed slack in the R122 eligibility condition m/r>D^2, D=x^.48; the lower endpoint is open so r>x^v, v=.01.

Use the R123 credit.md §1 linear lower sieve with the actual nonnegative sequence P(rk±2), instead of A(rk±2). Its bare ordinary mass is (1+o(1))x/(2L), so the one-orientation lower coefficient for L times all survivors per H/(r-1), aggregated over r in a strip, is

    F_P(l,h,z) = 2/(.5-l) log((.5-h)/z - 1).                 (2)

Indeed the modulus is rd; the density is 1/r at r and 1/(p-1) at other odd primes; the full sum of absolute errors is negligible by the prime case of R121 short-divisors.md §3. The level is x^(.5-h-eps), and 2<s<4 with fixed slack. Take eps and the sieve-precision tolerance to zero after the asymptotic liminf, exactly as R123 and R124 do. This is a classical prime AP input, not an independent pair-law.

Multiply each sequence by the deterministic pin weight t in [0,1]. The summed distribution error does not increase. The same F_P lower therefore holds with the exact harmonic weight sum_r t/(r-1) instead of sum_r 1/(r-1). For the nonnegative upper estimates below the R123 response.md gives multiplier 4 (the single optimal Selberg square for P, not the 4.094 bound for P+A). Insert the bounded t weight into its ordinary prime-product source. The fixed-strip harmonic measure satisfies sum_r t/(r-1)->h-l by partial summation of the ordinary primes. For both orientations the normalization is consequently 2(h-l). Repeated prime survivors cost o(H) as in R124, since their least factor exceeds x^delta and on this support there are only finitely many factors.

## 2. Pointwise comparison to the correct reference

Give every squarefree survivor reference mass t L P(y). We retain the actual contribution to the first sum in I_0 (only degrees <=4), and account for the difference by the following nonnegative losses. The other term in I_0 is not used. Write sigma=log m/L=1+O(1/L) and a,b,c,... for the ordered log coordinates of the cofactor prime slots.

* One cofactor prime: B=0, Z_P=tL (the pin is eligible, m/r>D^2, and the larger factor cannot enter its short divisor sum), and all pair marks vanish. Thus -W'=tL when P(y)=1.
* Two cofactor primes a<=b: if t+a<=.46 then the mark Q consisting of r and the least cofactor prime has V_Q=1 and Y_P>=L, while W<=0 by R123; this pays the reference. If t+a>.48 and a<=.48<b then all pairs with the pin are long, B=bL by the genuine three-prime subset expansion, Z_P>=0, and Y_P=0. Here the gate P^+(m)<=x^.52 is open because b=sigma-t-a<.52. Thus again -W'>=tL. The alternative b<=.48 cannot occur since a+b=sigma-t>.96 throughout our interval for all sufficiently large x. The remaining possible losses are on .46<t+a<=.48 or on a,b>.48. Charge a full reference tL on these two regions, using the known nonpositive W' at degree three. The exact sigma inequalities are used first, and their limit is taken only in the positive upper integral.
* Three cofactor primes a<=b<=c: if t+a+b>.48, every triple exceeds the short cutoff, and the two pin pairs r,a and r,b both have log product <=.46 (the inequalities used in R123 credit.md §2 apply here). Both lower-range marks have V_Q=1 and Y_P>=2L. The only adverse prime-partner W before the pair correction at degree four is bounded by L, by R123 pair-signs.md §3. Thus -W'>=L>=tL. On the remaining region t+a+b<=.48 charge tL, since W'<=0 also there.
* Four and five cofactor primes: these rows are outside the first sum defining I_0, and are charged the whole reference tL. More slots are impossible in this family. This is a loss of reference mass, not an additional positive R124 C_5 or C_6 entry.

We did not claim that the first sum can be negative on other pinned regions: its actual entries are nonnegative by R123, so they may be dropped when proving this lower. Likewise the second sum defining I_0 is nonnegative throughout.

## 3. Positive upper integrals

All cofactor slot logs here are at least z>.18. Per unit pin harmonic mass and one orientation, an ordinary k-slot integral uses measure da_1...da_(k-1)/prod(a_i), sum a_i=1-t and ordered slots. This is exactly R124 moments.md §1 on the genuine product population. For each loss multiply its ordinary upper by the known shifted P multiplier 4. These are fixed compact regions, not fixed-prime pointwise asymptotics. The boundaries in sigma are handled by first thickening the regions, passing to the normalized limsup, and then decreasing the thickness; coordinate hyperplanes have zero projected measure. There is a free true prime slot in every loss region.

The two-slot loss just described lies in the union of two intervals for the smaller slot a. In the first, .46-t<a<=.48-t, its length is .02 and a*b >= (.46-t)*.52. In the second a,b>.48, its length is (.04-t)/2 and a*b>=.48^2. Hence a uniform strip upper is

    E2=.02/((.46-h)*.52)+(.04-l)/(2*.48^2).

The three-slot loss has ordered projected volume <=(.48-l-2z)_+^2/4, and the coordinate product is >=z^2(1-h-2z), so use

    E3=(.48-l-2z)_+^2/(4 z^2 (1-h-2z)).

For k=4,5 charge the full ordered simplex and use

    Ek=(1-l-kz)_+^(k-1)/(k! (k-1)! z^(k-1) (1-h-(k-1)z)).

The product minima and permutation factors are the elementary ones already verified in R123 credit.md; we use their coarser form, not the R124 sharpened reciprocal integrals. In particular the positive integral upper is simultaneous for both losses and the higher-degree reference mass, before applying any sign estimate.

The total lower in units H for the actual I_0 is thus at least

    sum_(116 strips) 2(h-l) [F_P(l,h,z) - 4(E2+E3+E4+E5)].    (3)

This uses only the fixed P partner, on the same family with the same physical weights. In particular it does not subtract positive contributions already charged in C_5 or C_6.

## 4. Certified numerical lower and consequence

prime-credit.py evaluates (3) with exact rational endpoints. For log u (u>1) it uses the first 16 terms of 2 sum_(j>=0) ((u-1)/(u+1))^(2j+1)/(2j+1), a positive lower. The minimum individual bracket exceeds .7730; the full two-orientation sum exceeds .05194. The outward results are

    strips = 116
    minimum net lower = 0.773047223007
    total lower = 0.051940605299

No numerical evidence on actual twin frequency or Lean verification of analytic inputs is claimed. The certificate is exact rational arithmetic; the sieve and limiting argument are paper proofs with the same classical external inputs as R123.

Consequently for all sufficiently large slabs I_0>=.051H. Keep the R124 net K-C_5-C_6>=5.147H with its original strict slack, so

                  I>=5.198H.

For example the original ledger's sufficient condition O_J(U)<=5.68H may now be replaced by O_J(U)<=5.731H on an unbounded sequence of slabs, with the same degree-tail allowance and the same consequences (.009M for W', J=38 or39, and W'', J=41). More explicitly O_J(U)-I<=.533H in that case. This is an **unconditional additional favorable mass**, not a new sufficient condition on an unrelated shifted cohort. However it is only part of the required global sign comparison: no such upper on O_J(U) has been proved. The two-small-factor outside family and the favorable part of W at degree >=5 remain available but unestimated here.
