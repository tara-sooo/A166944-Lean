# A new necessary configuration for a positive six-factor outside entry

Keep the fixed W''=W'-X of R124 transfer.md and the unchanged physical partner P or A. Work on the squarefree fixed-power rough set Dcal outside the original pinned family Pcal, in either actual orientation of the original dyad. At degree six let the normalized prime-slot logarithms be a<b<c<d<e<f, with sum sigma in (.99,1]. We consider the whole region

                       a+b+c<=.46,    a+b+c+d>.49.          (1)

For any such row, if W''>0 then both of the following are necessary:

    (i) at least one of the true short triples (sum<=.48)
        is omitted by the original R124 pin-table condition;
    (ii) at most one of the six slots is below .03.

Thus in this entire four-long-factor domain the existing correction has no adverse entries whenever all short triples remain active, even though the least three factors may have very small product. Also the domain containing two tiny slots is nonadverse irrespective of the omission pattern. These are pointwise statements about the fixed correction, not estimates asserting a small total positive mass of all other degrees.

## 1. Geometry and exact subset expression

From the second constraint of (1) we have d>.49/4, f<.51-e<.3875, and d,e<.255. In particular no slot is large (>.48), the B gate is open, the first five slots are eligible Z_A marks, and every four-slot product exceeds .49. Any upper-range pair (> .46) has both endpoints above .04. Three slots below .03 would force the first four sum below .345, so there are at most two tiny slots. Similarly there are at most two eligible prime-side Z marks, which require a slot <=.04. Here and below lambda_i=t_i 1_(t_i>.01), Lambda_*=sum lambda_i, for the original normalized Mangoldt slot weights.

Let T be the family of true short triples, n its cardinality, E the short pairs, e_2=|E|, and E_T the union of the three edges of every short triple, U=|E_T|. Write n_i for the triple incidence at slot i, d_i for its short-pair degree, D_i for its degree in E_T and h_Q for the number of short triples containing Q. The complementary subset formulas are

    B/L=sum_i lambda_i (4-e_2+d_i+n-n_i),
    Z_i=1-d_i+n_i  (eligible marked slots).

Indeed the short complementary subsets of the other five slots run through size three, with Mobius signs +1,-1,+1,-1; complementary sizes four and five are long. For a lower-range pair V_Q=1-h_Q, and for an upper-range pair V_Q=1-h'_Q where h'_Q counts triples containing Q with sum<=.49. For a triple mark (upper or lower) V_T=1, because all four-slot products exceed .49. Thus X is always nonnegative here, and every active short triple contributes its original positive coefficient (30 or 6 on A, 6 or 1.5 on P).

The family T is a downward-closed family of triples in the ordered six slots: replacing any slot by a smaller one preserves shortness. It contains abc, and contains at most one of each complementary pair of triples, since sigma>.99>2*.48. Consequently n<=10. There are exactly 35 nonempty such families satisfying these combinatorial necessary conditions. We enumerate them without any feasibility approximation in the companion certificate. In every family U>=n. The finite calculation only needs to cover a superset of the geometrically feasible families, so no claim of real prime-product attainability of every family is made.

## 2. Two tiny slots: all-active status is immaterial

Suppose a,b<.03. Then c+d>.43, d>.215, e>=d and f<.51-e<.295. All four triples ab+i for a remaining slot i lie below .06+.295<.46. Since the parent is outside Pcal and b<z(a), none of these four is omitted. Thus X_A/L>=120 and X_P/L>=24.

All upper-range pairs avoid the two tiny vertices. An upper-range negative pair must have at least two complementary slots below .03, and then h'_Q<=2 in this geometry, giving V_Q>=-1. There are at most six such pairs among the four other vertices. Since sum_(Q with h_Q>=1)(h_Q-1)=3n-U<=2n, the total possible adverse pair-mark charges are

    -Y_A/L<=4(3n-U)+6<=86,
    -Y_P/L<=3n-U<=20.

For each complementary graph on five vertices, its number of triangles is at most its number of edges (each edge belongs to at most three triangles). In particular its number of short triples is at most its number of short pairs. The raw coefficients are therefore <=4, and B/L<=4. The singleton A charge is at most 24, since every eligible Z_i>=-4. Thus W'_A/L<=114<120, paid by the four fixed active lower triples alone.

For the prime partner, at either tiny vertex the complementary raw coefficient is >=-6 (at most ten complementary short pairs). At any other vertex its complementary five slots include the two tiny slots and three other factors: there are seven compulsory short pairs (the tiny pair and six mixed pairs) and three compulsory short triples (both tiny and one other). There are at most ten pairs altogether, so its raw coefficient is >=4-10+3=-3. Consequently -B/L<=3 sigma+3(a+b)<3.18. There are at most two prime-side eligible Z marks, each with lambda_i<=.04 and Z_i>=-4, so -Z_P/L<=.32. Therefore

    W'_P/L<=3.18+.32+20=23.5<24.

This proves W''<=0 on the entire two-tiny-slot domain of (1), with no assumption about other omitted triples.

## 3. At most one tiny slot, all short triples active: A coefficient

Now suppose at most one coordinate is below .03, and all n true short triples are active. The upper pair V_Q cannot be negative (at most one complementary singleton lies below .03). The smallest triple is lower-range by (1). Consequently

                 X_A/L>=6n+24,   X_P/L>=1.5n+4.5.         (2)

Only the largest slot f can fail the A eligibility cap 1/3, since e<.255. Moreover if f>1/3, any short triple involving f must be exactly abf. Indeed the restriction on the first four slots and the sum gives d<=e<.51-f<.176667. A short triple involving c or a later slot would imply a+c<=.48-f<.146667 and hence a+b+c+d<.146667+.146667+.176667<.49, impossible. Thus the number of triple incidences at eligible A slots is at least 3n-1.

For each short edge ij define

    c^A_ij=1_(i eligible A)+1_(j eligible A)
                            -sum_(k not in {i,j})lambda_k.

Expanding B-Z_A in the exact formulas above gives its initial term

    (4+n)Lambda_* -sum_(T short)sum_(i in T)lambda_i
                       -#A-marks -sum_(A marks)n_i,

plus sum over short edges of c^A_ij. The initial term is <=-2.205 n: Lambda_*<=1, there are at least five A marks, their triple incidences >=3n-1, and each short triple has sum above .49-d>.235, hence its lambda-sum exceeds .205. Each c^A_ij<=1.54, because the other four slots sum to more than .51 and omitting their small lambda weights loses at most .04.

For a lower union edge Q, its pair payment gives c^A_Q+4(h_Q-1) as an upper bound; for an upper union edge there is no adverse pair payment, so the same bound applies. The sum over all U union edges is at most 12n-2.46U. Extra lower edges (h_Q=0) are more than paid by their original mark weights at least 2.5. The possible remaining extra upper edges are bounded by 1.54 each, with no negative upper pair payment. Thus after (2),

    W''_A/L <= -2.205n+12n-2.46U+1.54(15-U)-6n-24
             =3.795n-4U-.9 <0,

by U>=n. This holds globally throughout the stated case, not only for a specific factor-height box.

## 4. Same case: P coefficient and the exact finite family comparison

For the prime partner use

    c^P_ij=sum_(k not in {i,j})lambda_k
                         +sum_(k in {i,j} eligible P)lambda_k <=Lambda_*.

Extra lower edges are paid by their weight 1. Upper edges have neither endpoint P-eligible, so an extra upper edge costs at most .54. For union edges their exact adverse lower-pair payment is at most h_Q-1, and again upper edges can be included in this bound. Summing the union c^P terms and adding the initial -B-Z_P expression yields

    W'_P/L <= (U-4-n)Lambda_* +3n-U
          +sum_(i not P-eligible)(n_i-D_i)lambda_i
          -sum_(i P-eligible)lambda_i +.54(15-U).

It is important here that D_i>=n_i need not hold at degree six; the excess is retained. Put

    b_i=(n_i-D_i)_+,   B_T=max_(0<=j<=5) (sum_(i>=j) b_i)/(6-j),

with indices 0..5 in this formula. For sorted slots, sum_i b_i t_i<=sigma B_T<=B_T: write t_i as the sum of successive nonnegative increments. This gives the exact order-dependent excess bound without an independent-factor hypothesis. Since at most one slot can be <=.01, Lambda_*>.98. With C_T=U-4-n, subtract (2) to obtain the purely rational bound

    W''_P/L <= C_T*(.98 if C_T<0 else 1)
            +1.5 n-U-4.5+B_T+.54(15-U).                  (3)

The companion six-factor-family-certificate.py exhausts the 2^20 subsets of the twenty labeled 3-subsets, retaining the required nonempty ordered downsets with no complementary pair. It computes their union graph and the above rational maximum suffix mean. There are 35 families; the largest bound in (3) apart from one case is -11/150. The sole exception is n=U=10, consisting of all ten triples on the first five slots, with bound 71/75. This is a certificate for a finite necessary combinatorial class, not a numerical grid. The enumeration explicitly checks every candidate and uses exact rational arithmetic only.

In that exceptional family if at least two triples are lower range, the second active lower triple pays a further 4.5, making (3) negative. Otherwise abc is the only lower triple, so abd>.46. Since c+d+e<=.48, d<=.24, and a,b<=c, the inequality a+b+d>.46 implies c>.11. Thus the total of the first four exceeds .46+c>.57 and the largest pair e+f<.43. There can be no extra upper pair at all. Removing the term .54(15-U)=2.7 in (3) makes the exceptional bound -263/150, also negative.

This proves W''<=0 on the entire all-active, at-most-one-tiny case of (1). Together with section 2 this proves the claimed necessary configuration.

## 5. Exact scope and use in the fixed ledger

Sections 2--4 are pointwise comparisons on the actual rows; no signed prime-pair distribution has been asserted. The finite certificate is an exact exhaustion of the 35 abstract short-triple families, coupled with the explicit geometric resolution of the only exceptional bound. The arithmetic proof does not replace a family of actual prime products by a model, and does not assume that every abstract family occurs in an actual pair. No Lean verification is claimed.

R129 paid all outside degree five and bounded the adverse mass on the other degree-six domain a+b+c>.46. In the remaining degree-six domain of this note one can drop all rows with two tiny slots, and all rows for which all true short triples are active and a+b+c+d>.49. Thus any still adverse six-slot row with the smallest four factors long must have an actual omitted short triple generated by the original pin-table exclusion. The complementary region with a short four-slot product <=x^.49 remains, as does the omission region and all higher adverse degrees. No numerical upper of the whole outside sum or lower of true twins follows yet. In particular already credited Pcal mass must not be added again.
