# A small-row upper-linear-sieve support obstruction at the proposed semiprime subtraction level

This note checks the proposed use of Pascadi's enhanced well-factorable distribution in the actual q~x^(1/8) semiprime switch. It neither disproves an enhanced distribution theorem nor claims that another weighted sieve cannot work. There is, however, a concrete support factorization which fails at the required exponent, even before all exact predecessor/pad conditions are added.

Primary source: Alexandru Pascadi, *On the exponents of distribution of primes and smooth numbers*, arXiv:2505.00653v2, https://arxiv.org/html/2505.00653v2, Theorem 1.3, Proposition 4.4, equations (4.15)--(4.16), Definitions (5.1)--(5.2), Theorem 5.4, Proposition 5.5. The original paper was directly checked. See also James Maynard, *Primes in arithmetic progressions to large moduli II: Well-factorable estimates*, arXiv:2006.07088v1, pp.2--3, for the distinction between triply-well-factorable higher-beta sieve variants and the ordinary linear (beta=1) sieve.

## 1. The scope of the published theorem and actual needed switch

In the proposed genuine Pprime cohort, q~x^(1/8) is the designated real smaller factor of a possibly semiprime N. To upper-bound the contribution with n=N/q prime, the switched input is on the genuine two-prime product q n, not on a prime alone. To use the linear-sieve upper coefficient at the hoped-for level B, it is necessary to justify the corresponding weighted product AP remainder for the actual upper linear-sieve coefficients, along with any predecessor and pad masks. The separate arithmetic q n model and a theorem for the sequence of ordinary primes do not by themselves give this statement.

Pascadi Theorem 1.3(i) provides x^(5/8-epsilon) for triply-well-factorable weights; (ii) provides x^(3/5-epsilon) for the general upper-bound well-factorable linear-sieve weights. Theorem 5.4 gives a variable improved level when specified modulus factors satisfy its stated support inequalities; the maximal value is not valid on the whole ordinary linear sieve support. There are actual bilinear estimates in the proof: Proposition 4.4 permits 1-bounded divisor coefficient sequences with a genuine SW small row and separate weight factors in three modulus variables. Thus for the unweighted actual prime smaller factor q~x^(1/8) the small-row type is admissible. The bottleneck identified here is the modulus coefficient decomposition.

The proof of Proposition 4.4 requires the sufficient exponent inequalities (4.15), and in the proof even the slightly weaker inequalities (4.16) suffice. Write u=log N_row/log x=1/8, and a,b,c for the log exponents of its three modulus factor groups (not prime labels or predecessor pads). Ignoring the strict positive slack can only enlarge the permitted region. Equation (4.16) then entails

    a <= 1/8,
    2u+b+2c <= 1,
    [(2+theta)/(2-2theta)]u + [(4-5theta)/(2-2theta)]b + c <= 1,
    [(1+theta)/(1-theta)]u + [(1-3theta)/(1-theta)]a
                                                + 5b + 2c <= 2,
    theta=7/32.

In particular the following three necessary conditions of this particular factorization are

    a <= .125,
    b+2c <= .75,
    .195 + .44 a + 5b + 2c <= 2.                            (1)

The exact coefficients in the last line are (1+theta)/(1-theta)=39/25 and (1-3theta)/(1-theta)=11/25, with (39/25)(1/8)=.195.

## 2. Explicit genuine upper-sieve support tuple with no such factorization

Take any four distinct genuine primes in sufficiently narrow log-height intervals around the decreasing exponents

    t1=.20600,     t2=.20590,     t3=.06860,     t4=.06850.

The interval widths can be fixed arbitrarily small, for example smaller than 10^-6 in exponent, and genuine primes exist for large x by the prime number theorem. Their squarefree product belongs to the ordinary upper linear sieve support D^+(x^B) from Pascadi (5.1) for B=.61830 and every slightly larger B: the only odd-position inequalities of this four-factor product are

    3t1=.61800 < .61830,
    t1+t2+3t3=.61770 < .61830.

Both margins are strict; the total exponent .549 is also below B. After small interval perturbations the same inequalities hold. The Iwaniec upper-weight vector support (5.2), defined with D^(1/(1+eta)), retains such strict-margin vectors when the discretization eta is sufficiently small. One can take actual intervals centered at nearby allowed grid values; the assignment of four ordered prime factors to that component then has the nonzero even sign. This is a support example, not a claim about the resultant signed contribution's size.

We now show this product has NO three-factor grouping meeting even (1). Each of the two large factors exceeds .125 so neither fits the first group a. They cannot both go to b, for already 5b>2, or both to c, for already 2c>.75. Thus one large factor must be allocated to each of b,c. Both small factors cannot go to a, since their total .13710>.125. If either small factor is allocated to c, then

    b+2c >= .2059+2(.2059+.0685)=.7547 > .75.

Therefore c contains no small factor and at least one of the small factors must go to b. If both small factors go to b, the final inequality in (1) fails by an even larger margin. In the only other possibility one goes to b and one to a, giving

    .195+.44 a+5b+2c
      >= .195+.44*.0685+5(.2059+.0685)+2*.2059
       = 2.00894 > 2.

This completes the finite contradiction. All inequalities are robust in the stated sufficiently narrow genuine prime intervals, and also for a small exponent perturbation u near 1/8. The argument proves failure of a support factorization even with the weakened (4.16) and zero epsilon slack. A fortiori it cannot be remedied by demanding the original stronger (4.15) or the strict margin.

## 3. Consequence for the desired subtraction and for citing the literature

On the genuine q~x^1/8 pinned cohort considered by the lead, the proposed upper-linear-sieve switched semiprime coefficient would have to exploit a level B>3/(7 log 2)=.61829... to beat the stated direct rough lower. The example is already in the upper-sieve support at that putative threshold (choose B strictly above it if desired). Thus:

* the general linear weight level 3/5 of Pascadi is numerically insufficient;
* the triply-well-factorable level 5/8 is for a different coefficient class, not the ordinary linear upper sieve;
* the special-factor improved support results cannot be applied to this entire ordinary switched linear upper sum simply by quoting their maximal level, even before exact predecessor/pad constraints. There is a genuine missing component for the actual small-row exponent, exhibited above.

This does not prohibit a redesigned upper-bound weight with a controlled main constant, a separate treatment of the missing support components, or a new arithmetic Type II estimate. In particular the support tuple does not imply a positive lower for its signed discrepancy, and does not prove an impossibility for any such other method. Exact predecessor/pad CRT masks introduce further coefficient/residue constraints; removing them altogether does not repair this direct citation in the displayed full support.

Maynard's primary discussion (pp.2--3 cited above) distinguishes the higher-beta factorable variants from beta=1 linear weights. Their main coefficient cannot be taken to be the beta=1 constant merely because their weights may be triply well-factorable. The selective Chen level in Li's reported improved ordinary theorem also depends on particular largest modulus factors and its specified switched product ranges, rather than a full upper-linear-sieve arbitrary-support level. Thus the favorable numerical threshold remains a useful target, but the actual available theorem does not by itself provide the required entire switched scalar.

## 4. Even lowering the sieve cutoff slightly cannot remove all such support obstructions while preserving the desired linear-sieve margin

The preceding four-factor example is present whenever the upper linear-sieve cutoff exponent is at least .20600. The coefficient 2 exp(gamma_E)/s is the exact ordinary linear upper function F(s) in the range s<=3 (where w has exponent B/s). One might lower w slightly, making s>3, to avoid that particular example while retaining nearly the same upper main. The following stronger example rules out this shortcut for the same direct support-factorization method throughout the NUMERICALLY viable linear-sieve range.

Put B0=3/(7 log2), the threshold from the proposed true q~x^1/8 rough-parent subtraction with the ideal upper linear coefficient 2 exp(gamma_E)/s. Even granting any B<=5/8, retaining that strict numerical margin with the actual linear-sieve upper F(s) requires

    s F(s)/(2 exp(gamma_E)) < B/B0.

For 3<=s<=4 the linear-sieve differential equation gives exactly

    s F(s)/(2 exp(gamma_E))
           = 1 + integral_0^(s-3) log(1+v)/(2+v) dv.

For larger s the left side is nondecreasing. At s=3.25 the integral is at least

    integral_0^.25 v/(1.25*2.25) dv = 1/90,

using log(1+v)>=v/(1+v). This exceeds (5/8)/B0-1=(35/24)log2-1. Thus any such viable s must be <3.25, and its actual upper-sieve cutoff exponent is

    B/s > B0/3.25 = 12/(91 log2) > .1899.

This uses only the ordinary scalar coefficient comparison, not an assumed distribution improvement. Every numerically viable linear cutoff in this proposed approach therefore includes true primes at all of the following six decreasing exponents:

    (.1899,.1894,.0792,.0779,.0264,.0261).                     (2)

Their genuine narrow-band squarefree products are in D^+(x^B) for every B>B0: the three odd-position support left sides are .5697, .6169, .6156, all strictly below B0. The true interval grid and perturbations can be chosen narrow compared with these margins.

Again (2) cannot be assigned to three factors satisfying even (1). The two large factors must go one each to b,c: neither fits a; both b would give .195+5(.1899+.1894)>2, both c would give 2(.1899+.1894)>.75. Call .0792,.0779 the middle pair and .0264,.0261 the small pair.

If one middle factor is in c, the other cannot be in b or in c by b+2c<=.75, and thus must be in a. No small factor then fits c; both small factors cannot fit a together with that middle factor because .0779+.0264+.0261>.125. Therefore at least one small factor must go to b. Taking the most favorable orientation of the large factors, this implies

    b+2c >= .1899 + 2*.1894 + .0261 + 2*.0779
          = .7506 > .75.

So no middle factor can be in c. Both middle factors cannot fit a, and both in b violate the last inequality of (1). They must therefore be split one each between a and b. A small factor in b violates the last inequality already by

    .195 + 5(.1894+.0779+.0261) + 2*.1894 > 2,

even ignoring the nonnegative a term. Both small factors cannot fit a alongside its middle factor. If both go to c, then

    b+2c >= (.1894+.0779) + 2(.1894+.0264+.0261)
         = .7511 > .75.

The only remaining allocation splits the two small factors one each between a and c; its final inequality gives

    .195 + .44(.0779+.0261)
           + 5(.1894+.0779) + 2(.1894+.0261)
        = 2.00826 > 2.

This exhausts all assignments, with strict robust margins. Thus, even after changing w to any value for which the ordinary linear upper function would still beat the proposed scalar target at a hypothetical full level B<=5/8, there are actual upper-sieve support components not factorable by the stated Pascadi small-row conditions. This rules out rescuing the direct citation merely by a slight scalar-cutoff change. It does not rule out a new majorant of a different support with an adequately small main, or an independent bound for these specific missing components. It also does not assert a lower bound for their actual signed discrepancy.
