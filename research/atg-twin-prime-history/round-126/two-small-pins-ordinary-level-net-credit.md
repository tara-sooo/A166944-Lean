# Two small pins: an ordinary-level net credit for the existing triple correction

R124, fixed commit 1a61a5e4609dcaed0b8e5f607cd98b8a0ab695d4, definitions in
[pin table](https://github.com/tara-sooo/A166944-Lean/blob/1a61a5e4609dcaed0b8e5f607cd98b8a0ab695d4/research/atg-twin-prime-history/round-124/pinned-signs.md),
[triple correction](https://github.com/tara-sooo/A166944-Lean/blob/1a61a5e4609dcaed0b8e5f607cd98b8a0ab695d4/research/atg-twin-prime-history/round-124/transfer.md), and
[ledger](https://github.com/tara-sooo/A166944-Lean/blob/1a61a5e4609dcaed0b8e5f607cd98b8a0ab695d4/research/atg-twin-prime-history/round-124/ledger.md).
This paper argument uses the already paid **ordinary** level below 1/2, not GRH, BFI, Wu, or an assumed distribution of prime pairs. It does not modify any coefficient.

Put L=log x, H=Pi_2 x/L, delta=1/3650, h=.0004, b=2h=.0008, z=.215. On the same two physical orientations, consider the family C on which the squarefree m has exactly two primes r<s with delta<log r/L,log s/L<=h, and each remaining prime has log coordinate at least z. Both partner types are unchanged. C is disjoint from R124's one-small-pin family P. The new local claim is

    liminf [-sum_C W''/H] > .053.                         (1)

This is an alternative ordinary-level calibration of a two-pin family, not automatically additive to a later estimate on a different, overlapping two-pin family. In particular (1) is not a lower for its shell z<=P^-(m/(rs))<.246. The same method gives a positive upper on absolute *adverse* expenditure within that shell, but no lower on its reference mass.

## 1. Exact two-pin cancellation

Write the pin coordinates as t,u; s0=t+u<=b. The other coordinates are a_i>=z, 1<=i<=j, where 1<=j<=4, and sigma=log m/L=1+O(1/L). Define

    n = #{i:a_i+s0<=.48}, n'=#{i:a_i+s0<=.46},
    F = {ik:a_i+a_k+s0<=.48}, f=|F|.

A boundary singleton is a_i in (.48-s0,.48]; a boundary pair is a_i+a_k in that interval. Write B_1,B_2 for their respective counts. All literal conditions are on sigma before passing to limiting integrals.

Use W''=W'-X of R124; write its coefficient of A(y) and P(y), in units L, respectively as w_A,w_P. Then

    w_A <= -(5/2)(1-n+f)-30(n'-2f)+3B_1+19B_2,
    w_P <= -(1-n+f)-6(n'-2f)+B_1+5B_2.                  (2)

Proof. For a cofactor-subset of coordinate sum v let

    D(v)=1_{v<=.48}-1_{v+t<=.48}-1_{v+u<=.48}
               +1_{v+s0<=.48}.

It has absolute value at most one and vanishes outside the boundary interval. Empty and all subsets of three cofactor primes contribute zero, since 3z>.48. Pairing the two pin bits in the complementary divisor sum for B from R124 gives |B|/L<=B_1+B_2; the pins are below x^.01, so cannot supply its Lambda slot. For each other slot use the negative of its short sum since the complete sum is zero, then sum its logarithmic weight. The original gate on B, including P^+(m)<=x^.52, can only lower this absolute bound.

For Z_A at one tiny pin the remaining tiny pin gives a first difference. The singleton cofactor terms contribute at most one positively to -Z_A/L per boundary singleton per pin; the two-cofactor terms have the opposite sign and can be dropped. At an eligible other vertex a_i<=1/3, the no-other-cofactor term D(a_i)=0. The only possible remaining terms involve a second vertex, and contribute at most one per boundary pair per endpoint to -Z_A/L. Thus -Z_A/L<=2B_1+2B_2. Z_P=0 since the pins are below .01, and the other coordinates above .215 make m/q<=x^.785<D^2.

For the pair correction Y, the pair of pins has exactly V=1-n+f, with (lambda_A,lambda_P)=(5/2,1). A mixed pair consisting of one pin and one other vertex can have a negative V only at a boundary pair of cofactor vertices, and magnitude at most one for each such cofactor pair involving that vertex. Indeed the remaining small pin cancels the empty test, while a second cofactor vertex is counted with minus sign if its product fits without the remaining pin but not with it. In the upper range of the pair correction (.46,.48] with cutoff .49 the remaining tiny pin fits automatically and no additional other vertex can fit. The lower range mixed pairs have weights (4,1) since their product coordinate exceeds .20. Hence -Y beyond the pin pair costs at most (16,4) per boundary pair (two choices of tiny pin and two endpoints). A pair of two cofactor vertices has V=0: both pin bits fit or are absent in the same full sum, since in the lower range its coordinate is <=.46, and in the upper range cutoff .49 leaves room for both pins; no third cofactor vertex fits.

For the existing X correction, two-pin triple r,s,a_i qualifies in the lower range exactly if a_i+s0<=.46, and its value is 1 minus its incidence count in F. Every vertex incident to F is below .48-z<.46-s0, and the complementary sum cannot admit two cofactor vertices. The upper range of X does not admit such a triple since its middle coordinate is tiny. All triples having only one tiny pin and two cofactor vertices are omitted by the original R124 exclusion (i<=.08 and j>=z(i)=.195). A triple of three other vertices exceeds .48. Therefore X/L is exactly (30,6)(n'-2f). This proves (2), including the signs on literal boundary rows.

## 2. Reference credit and debit on the cofactor simplex

Use reference weight (5/2)L A(y)+L P(y), retaining only the A part for the lower mass. From (2), after adding this reference to W'', the regular debit, in units L(A+P), is bounded by the following nonnegative function:

* j=1: zero.
* j=2: (5/2)1_{.46-s0<a_min<=.48-s0}. The other two-slot configurations have n=0 or n'=1, and f=0.
* j=3: (5/2)1_{f=1}. Indeed f<=1 (two incident short pairs would force the total of the three slots <=.96-2s0-z), n' >=2, and when f=1 its two vertices have n'=n=2 as the third lies above .46. Otherwise the negative triple correction covers the reference.
* j=4: 5 binom(f,2)+47.5 1_{f=3}. Here every vertex is below .46-s0, and f<=3 by disjoint opposite-pair obstruction, so n=n'=4. At f=2 the regular debit is <=5 and at f=3 it is <=62.5. At f<=1 the regular debit is nonpositive.

Add 3B_1+19B_2 on every case. This upper is valid independent of whether the partner actually is prime or semiprime; it uses one common positive envelope, never adds two copies of that envelope.

We use the R123 response (5) with multiplier 4.094 on the true shifted partner P+A for each bounded nonnegative log-coordinate weight on a product of primes. In one orientation, per unit H/phi(rs), the cofactor integrals are with density da_1...da_{j-1}/prod a_i, ordered. This assertion is after summing the actual pin primes, not a pointwise equidistribution theorem at a fixed rs. It follows directly from the nonnegative g(m) weighted ordinary distribution in R121/R123; uniqueness of the pin pair and all slots on these ranges ensures no uncharged representation count. Approximation by fixed narrow rectangles and shrinking them after the limsup is valid; all coordinates are bounded away from zero and all the boundaries below are projected-measure zero.

For uniform upper integrals put C0=.48-2z=.05, U=1-b-4z, D_3=z^2(1-b-2z), D_4=z^3(1-b-3z). Lower bound the product of the j coordinates by z^(j-1)(1-s0-(j-1)z), hence by D_j (j=3,4).

The regular integrals are bounded by

    E_2 = .02/((.46-b)*.52),
    E_3 = C0^2/(4 D_3),
    E_F = C0^3/(6 D_4),
    E_T = [C0^3/24 + (3C0-U)_+^3/72]/D_4.

Here E_2 is the two-slot interval (the other slot >=.52 in the limit), E_3 the ordered triangle of short two-cofactor sum at j=3. For j=4 use the cofactor excess coordinates u_i=a_i-z, with sum at least U>2C0. A short edge has u_i+u_k<=C0. Two edges must be incident; each of the twelve choices has projected volume <=C0^3/3. Divide by 4! to obtain E_F for binom(f,2). At f=3 the graph is triangle or star: each of four triangles has volume <=C0^3/4; each of four stars volume <=(3C0-U)_+^3/12, by the simplex calculation of R124 moments §3. This gives E_T.

The boundary integrals for B_1 and B_2 are bounded by

    B12 = b/((.48-b)*(.52-b)),
    B13 = b*(.52+b-2z)/(2 D_3),
    B23 = b*C0/(2 D_3),
    B24 = b*C0*(.52-2z)/(4 D_4).

There are no remaining boundary cases. For B12 a single smaller coordinate can lie in the boundary; for B13 the boundary vertex is unique and the other two coordinates have free interval length at most .52+b-2z, divided by 2 for their order. At j=4 each singleton coordinate is <=1-3z=.355. For B23 the boundary pair must be the two least slots and has projected strip width b and length at most C0/2. For B24 the labelled pair sum ranges over a width b, with the two split lengths at most C0 and .52-2z; sum over six possible pairs, divide by 4!. The use of multiplicities is upper counting; there is no assumed disjointness of boundary pair events.

Consequently the adverse mass relative to the reference per H/phi(rs), in the summed-pin normalization, is at most

    4.094 * [(5/2)(E_2+E_3)+5 E_F+47.5 E_T
                        +3(B12+B13)+19(B23+B24)] < 1.646.     (3)

This budget pays all the signs on 5/6-factor parents in this new family, including the triple correction's negative marks. It also pays any actual positive contribution after replacing them by the reference; the nonnegative majorant simultaneously covers reference shortfall and positivity, so does not double count.

## 3. Ordinary-level lower on the same physical rows

As in R123 credit (7), now sieve k=m/(rs) in the actual sequence A(rs k +/-2). For d odd squarefree the modulus is rs d and the residue of y is +/-2. The densities are 1/p at p=r or s and 1/(p-1) at other odd primes, 0 at 2. The prime r,s themselves are below the cofactor cutoff, so the surviving cofactor contains neither. Use level x^(.5-b-epsilon). The summed distribution error over rs,d is arbitrary-log by R121 short-divisors (multiplicity divisor bounded, level strictly below .5); the linear sieve parameters are uniform. Remove repeated primes in the cofactor at cost O(x L^C / x^z)=o(H), using even the trivial count after the fixed bounded weights. Sifted rows are exactly our family; cofactor j<=4 automatically.

The limiting reference coefficient for L A(y), in one orientation per H/phi(rs), is at least

    F0 = 4*.72391*log((.5-b)/z - 1) > .80799 .

Use a_*=log(33/16)>.72391, and the linear sieve lower f(s)=2e^gamma log(s-1)/s (2<s<4), with the prefactor denominator lowered to .5. This is the same one-dimensional sieve on the semiprime sequence as R123, not a lower on the true prime pair sequence. External elementary sieve theorem: https://terrytao.wordpress.com/2015/01/29/254a-supplement-5-the-linear-sieve-and-chens-theorem-optional/ . Take the liminf first, and then let the fixed sieve slack epsilon decrease to zero.

Reference lower (5/2)F0 minus (3) > .3739. Finally the sum of 1/phi(rs) over the distinct unordered pins tends to (log(h/delta))^2/2, since repeated pins have vanishing reciprocal-square mass. Both physical orientations contribute independently, making a factor 2. In particular log(h/delta)=log(1.46)>.378, and .3739*.378^2>.053. This proves (1). Each displayed estimate has strict slack; the numeric checks can be made by the rational series log a=2 sum_{k>=0} ((a-1)/(a+1))^(2k+1)/(2k+1).

## 4. Accounting and limitation

Let O_J(W'') of R124 be split into C and its complement C^c within D\P. C contains all its degrees (3 through 6), so for any J>=6 we may replace the outside sum by the exact complementary sum minus the new credit .053H. This is a real additional payment on the R124 ledger, conditional only on the same already adopted ordinary distribution and sieve estimates. It is independent of any other two-pin-family estimate only if the two families are disjoint. The independent ordinary-level calculation is not to be added to a larger two-pin rough family containing these pins, without subtraction for their overlap. In particular restricting this proof to the shell z<=min a_i<.246 loses the lower sieve main: a lower for the entire family does not lower-bound a difference of two nested families. Bound (3) is an upper for the adverse expenditure on any subset of these rows; it supplies no such missing shell lower. No bound on the full complement or on the actual signed twin-prime target is claimed.
