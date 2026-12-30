# R131: the complete long-four six-factor sector, with the original middle cutoff

This note corrects the interpretation of “active” in the R130 degree-six outside proof and replaces the preliminary R131 long-four bounds. Keep exactly the original R124 W''=W'-X, actual P/A partner, squarefree fixed-power rough support Dcal outside Pcal, both original orientations, and H=Pi_2 x/log x. The original upper-range triple marks (.46,.48] require the middle slot to be strictly greater than .095, in addition to the pin-table omission rule. The lower range <=.46 does not require this extra inequality.

For degree six write a<b<c<d<e<f for the six log heights divided by L=log x, and sigma for their sum. Our corrected result is

    sum_(actual Omega(m)=6, a+b+c<=.46, a+b+c+d>.49)
                 max(0,W''(m,y)) = o(H).                  (1)

All sums in this note retain the genuine same-shift partners. We do NOT assert pointwise nonpositivity throughout sigma in (.99,1]. Combined with the independent R129 upper <.0000074 H on the complementary a+b+c>.46 sector, the entire degree-six long-four positive contribution has limsup/H below .0000074. No previous negative terms are credited again.

## 1. What changes, and what survives

Let T be the true family of triples with height <=.48, T0 its lower subfamily <=.46, n=|T|, U the number of edges in its union, and n_i,D_i its vertex incidence and graph-degree counts, indexed 0..5. Section 1 of the R130 necessary-configuration proof gives 35 possible nonempty ordered complement-free families, U>=n, and the exact B,Z,Y coefficient expansion because every four-slot product exceeds .49. The same proof's two-tiny-slot branch a,b<.03 uses the four actual lower triples ab+i, all active, so it is unaffected. Thus at most one tiny slot need be considered below.

Call O the triples omitted by the original table, and put

    M = {t in T minus T0: middle(t)<=.095}.

The true X mark is inactive on O union M, not merely O. In this geometry f<.3875 and e<.255. An M triple must be of form ijf with two early slots i,j<=.095: if its largest coordinate were <=e, its sum would be <=.445. There are at most three coordinates <=.095, by the first-four condition. For each such triple, the two distinct triples ijd and ije are actual LOWER triples (sum<.445), not table-omitted since their middle <=.095< the least table cutoff .17. These two lower triples are distinct across different pairs ij. In particular each element of M guarantees two active lower triples.

If O is empty and M has u>=1 elements, then the true X lower coefficients are at least

    X_A/L >= 6(n-u)+24*2u >= 6n+42,
    X_P/L >= 1.5(n-u)+4.5*2u >= 1.5n+7.5.

These are stronger than 6n+24 and 1.5n+4.5 used in the old all-active comparison. The sole exceptional family in the old P bound is the ten triples on the FIRST FIVE slots, so cannot occur when M is nonempty; even without this exclusion the stronger payment covers it. If O=M=empty the earlier all-active proof applies literally. Thus the R130 necessary conclusion “W''>0 implies a table omission” is restored, not just the weaker “some mark inactive”. Its independent two-tiny conclusion is also preserved.

With O nonempty at least one coordinate is <=.08; three such coordinates would force d,e,f>.25, making any table omission (two subsequent slots >=.17, hence among d,e,f) impossible. Consequently one or two low slots <=.08 remain.

## 2. One low slot: a complete pointwise repair

Suppose a<=.08<b. Since the row is outside Pcal, b<z(a). Every omitted triple has indices (0,i,j) with i>=k, where k is the first rank reaching the original table threshold z(a). For b<=z(a)-.02 (the far branch), replacement of either higher slot by b gives an active lower triple. For z(a)-.02<b<z(a) (the near branch), replacing the larger slot by b still gives the active lower triple with the smaller remaining endpoint, as shown by the original table inequality a+2z(a)+.02<=.44. In both cases abc is lower and active. Thus all the forced lower triples used in the old finite tests remain valid.

In the near branch, b>z(a)-.02>=.15, so M is empty. The independent exact geometric test of the 5160 near cells is unaffected. Here for clarity is its complete coefficient object. Let o=|O|, ell=|T0 minus O|,

    beta(c)=max_(0<=j<=5) sum_(i>=j)c_i/(6-j),
    S(c)=beta(c)*(1 if beta(c)>=0 else .99)+.01 max(0,-c_0),
    c_i^A=4+n-U+D_i-n_i,
    m_A=sum_(i=0..4)(D_i-n_i-1)+max(0,D_5-n_5-1),
    c_i^P=U-4-n+n_i-D_i,
    c_0^P=U-4-n+max(n_0-D_0,-1).

For a<.03 use EA=1.54 min(4,15-U), EP=.54 min(4,15-U); otherwise EA=EP=.54(15-U). The exact first-five eligibility and pair-mark expansion in the R130/R131 one-low coefficient proof bounds the two W'' entries by

    S(c^A)+m_A+4(3n-U)+EA-X_A/L,
    S(c^P)+3n-U+EP-X_P/L.

The suffix formula uses sorted t_i, .99<sigma<=1, with only the first lambda_i possibly suppressed at <=.01. Among the 5160 near cases, 5070 have both uppers nonpositive with XA/L=6(n-o)+24ell and XP/L=1.5(n-o)+4.5ell. The remaining 90 geometrically impossible cells are excluded by exact nonnegative rational multipliers for the original linear height constraints (closed supersets including all cut endpoints). For A t<=b, 0<=t_i<=1, the supplied certificate proves

    sum_i min(0,(lambda A)_i) > lambda b

for each cell. The default verifier (no LP library) regenerates the 35 families, the entire candidate list and the constraint matrices; checks every multiplier and complete key equality. The 93 positive coefficient labels are all in those 90 impossible cells. The least strict rational separation is 90909091/25000000000.

For the far branch with M empty, the old exact 94 comparisons remain valid, max=-3.59. If M is nonempty, add its literal missing weights rather than treating its slots active. Enumerate T,T0 from the same 35 families, k in {2,3,4,5}, and the number m in {2,3} of slots <=.095. Set

    O={(0,i,j) in T: i>=k},
    M={t in T minus T0: second index of t <m}.

Require M nonempty, every member has last index 5, and for each (i,j,5) in M both (i,j,3),(i,j,4) are in T0. Also require abc and both ab+i,ab+j for each omitted aij in T0. These are only necessary conditions; enumerating a superset is safe. The exact active lower count ell=|T0 minus O| and active total n'=n-|O union M| give

    XA/L=6 n' + 24 ell, XP/L=1.5 n' + 4.5 ell.

Insert them into the two displayed upper formulas, with the same eight table intervals. The companion exact Fraction verifier covers 4112 cases, with respective maximum rational uppers -2019/50 and -387/100. Thus all one-low rows with O nonempty are nonpositive, both far and near, now including the actual extra middle-cutoff losses.

## 3. Two low slots: the only possible exceptional geometry

Let a,b<=.08, c>.08, and O nonempty. An omitted triple uses one low slot and two high endpoints each >=.17. Write v for the number of distinct high endpoints and o=|O|. Each such endpoint i gives a distinct active lower triple abi by replacing the other omitted endpoint by the other low slot, lowering the height by at least .09. Hence at least v lower triples are active, and o<=min(2 binom(v,2),10-v). If M empty the original R131 two-low argument applies literally:
the old A upper is 3.795n-4U+23.1+6o-24v, negative for v=2,3,4;
the old all-active P upper increases by at most 1.5o-4.5(v-1). The sole 71/75 exception is all ten triples on the first five slots; it cannot contain any omitted triple when v=3, since c+d+e<=.48 together with first4>.49 gives a+b-e>.01 and e<.15. For v=2 or 4 the decrease already pays it.

If c<=.095 then a+b+c<=.255, d>.235, f<.275, and the two early slots of any potential M triple have sum <=.175. Thus M empty. Otherwise only a,b can be the two early slots, and M nonempty means M={abf}, where s=a+b<=.16 and .46<s+f<=.48. In particular f cannot occur in any table omission: adding f and either a or b and another high endpoint yields height >.46-.08+.17=.55. Consequently v<=3.

The true A upper with one extra missing payment is now

    3.795n-4U+23.1+6o-24v+6
       <= -.205n+29.1+6o-24v <0,

for either v=2 (o<=2) or v=3 (o<=6). On P, the extra missing payment increases the previous upper by 1.5. The exceptional family of ten triples on the first five is excluded by abf in T. All other P bounds in the exact R130 family certificate are <=-11/150 before the change. For v=2,o<=2 the total change 1.5o-4.5(v-1)+1.5 is <=0. For v=3,o<=5 it is also <=0. Thus the only remaining case is

    M={abf}, v=3, o=6.

All the six a/b plus pairs from c,d,e must then belong to O. Together with the three compulsory active lower triples ab+c,d,e and abf this exhausts n=10. The union graph has U=12, missing precisely cf,df,ef. Its n_i-D_i vector is (2,2,1,1,1,-1). The exact P expansion from R130, BEFORE the extra-edge cost, gives the upper

    (U-4-n) Lambda_*+(3n-U)
           +sum_(i noneligible P)(n_i-D_i)lambda_i
           -sum_(i eligible P)lambda_i
      <= 18 - sigma + s - 2f.

Indeed c,d,e,f are all >.095 and their lambda weights are their actual heights; any small lambda suppression of a,b cancels from this upper (eligible substitutions only decrease it). Every additional short edge from cf,df,ef contributes at most sigma-f-i, by its actual P raw edge charge; payment of lower edges can only reduce it. The X_P/L payment is at least 18 (the three compulsory active lower marks). Hence

    W''_P/L <= -sigma+s-2f+
         sum_(i in {c,d,e}, f+i<=.48) (sigma-f-i).          (2)

If at most two of these extra edges are short, using i>=.17 and sigma<=1 gives

    W''_P/L <= sigma+s-4f-.34 < -1.18+5s <= -.38.

The same inequality covers zero or one such edge since all allowed extra costs are nonnegative. If all three edges are short, then

    sigma=s+c+d+e+f <= s+1.44-2f < .52+3s <=1.

As sigma=1+O(1/L) throughout the true dyad, this forces s->.16, a,b->.08, f->.30, and c,d,e->.18. Indeed the lower bound f>.46-s tends to .30, the upper bound f<=(s+1.44-sigma)/2 also tends to .30; each of c,d,e is <=.48-f and their total tends to .54.

There really is a pointwise obstruction if sigma is merely in (.99,1]. For example the following strict finite log profile, supplied by the independent auditor, lies in this exceptional case:

    (.079980,.080000,.179962,.179963,.179965,.300030),
    sigma=.999900, first4=.519905.
    B/L=-.119740, ZA/L=6, YA/L=-64.5, YP/L=-18,
    XA/L=90, XP/L=18, hence W''_P/L=+.119740.

The original middle cutoff suppresses abf=.460010, while the pin-table omits the other six triples. This is a profile counterexample, not an assertion that a true partner prime occurs there. Thus the stronger pointwise universal assertion is withdrawn, rather than extrapolating from the near-branch calculation.

## 4. Genuine actual bound

For every fixed epsilon>0 the possible positive rows remaining in (2) lie, for all sufficiently large x, in the epsilon-neighborhood of the single profile (.08,.08,.18,.18,.18,.30). There is a bounded coefficient cap |W''|<=C L on degree six (finite subset sums and fixed table coefficients). Use the same actual nonnegative shifted response of R123/R124, fixed factor-coordinate boxes with R121 product distribution, and the prime-product simplex density da db dc dd de/(abcdef). On the fixed rough support all six heights are bounded below by the original delta, so this density is bounded. A fixed epsilon-neighborhood therefore has limiting ordinary product mass O_delta(epsilon^5) (an O(epsilon) slab would suffice). Apply the genuine shifted P+A upper 4.094 before the limit, retaining both orientations. This gives

    limsup (1/H) sum max(0,W'') <= C'epsilon^5.

Let epsilon decrease to zero. This proves (1) at the actual dyad scale. No density of true partner primes inside the shrinking box is assumed; only the established positive upper is used. The classical analytic summation input is unchanged from R129/R130; the new finite comparisons are exact rational Python, not Lean formalization of that analytic input.

The final corrected statement is thus aggregate o(H) for the domain first-three<=.46 and first-four>.49; specifically the near branch is pointwise nonpositive, as is the far one-low branch, and the R130 two-tiny and no-table-omission conclusions are restored. The complete long-four sector including the R129 other domain has limsup positive/H <.0000074, not globally pointwise nonpositive. The short-four sector and all higher degrees remain unpaid in the global signed ledger.

## Replay

With the three companion files in this directory:

    python six-factor-near-farkas.py
    python six-factor-middle-cutoff-certificate.py

Expected exact output:

    families 35 cells 5160 coarse nonpositive 5070 remaining labels 93 exact infeasible cells 90
    minimum rational strict separation 90909091/25000000000
    far without extra-inactive cases 94 max -359/100
    far extra-inactive cases 4112 maxA -2019/50 maxP -387/100

The first verifier needs only the supplied rational certificate JSON. The second imports its finite family list and suffix formula, reconstructs the original 94 far cases and all 4112 additional cases, and needs no optimization solver.
