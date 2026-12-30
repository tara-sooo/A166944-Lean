# The fixed R124 triple correction pays the whole five-factor outside sector

We use exactly the existing W''=W'-X of R124 transfer.md, with the same two partner functions P,A, the unchanged U,B,Z,Y and triple cutoff/omission table. No correction coefficient is changed. Work on the genuine squarefree rough parent set Dcal of R124, with its same smallest-prime pinned family Pcal, and the actual two orientations of the original half-dyad. The following is a pointwise theorem:

    m in Dcal minus Pcal, Omega(m)=5  ==>  W''(m,y)<=0.     (1)

It holds for either partner (and trivially off their supports) whenever the original slab has sigma=log(m)/L>.99. This strengthens R124 transfer.md (10), which proved only W''<=W at degree five outside the family. In particular the entire outside five-factor sector is now nonadverse in the W'' version of the fixed signed ledger. Degree six and above are not covered.

## 1. Subset identities and common support

Write the ordered log coordinates a<b<c<d<e in units L, sigma=a+b+c+d+e in (.99,1], and write t_i for an arbitrary slot. Strict ordering holds on the squarefree support. Let lambda_i=t_i 1_(t_i>.01), Lambda_* = sum_i lambda_i, so .94<Lambda_*<=1. Here lambda_i are normalized von Mangoldt slot weights, not Liouville. A pair or triple is short if its log sum is <=.48.

The R123 common support (at most one large prime >x^.48, and m/P^+(m)>x^.48) may be assumed, since outside it W=Y=0 and the five-factor triple correction X is nonnegative by R124 transfer.md. On this common support every four-slot product is long, and the B gate is open. If there is no short triple, R123 pair-signs.md §4 gives W'<=0, and again X>=0. Thus suppose there are n>=1 short triples. Their complements are pairwise intersecting edges on five vertices: the union of any two short triples cannot cover all five since 2(.48)<sigma. Consequently 1<=n<=4, as in R124.

Let E be the set of short pairs, e_2=|E|, d_i their incidences, n_i the incidences of short triples, and l_i the number (zero or one) of large primes among the other slots. The complementary short-subset expansion for B gives

    B/L=sum_i lambda_i (3-l_i-e_2+d_i+n-n_i),
    Z_i=1-d_i+n_i  (for an eligible marked slot).           (2)

Indeed in the other four slots, the short-subset signs are +1 for the empty set, minus the 4-l_i short singletons, plus the e_2-d_i short pairs and minus the n-n_i short triples. Since all subsets on those four slots sum to zero in Mobius sign, the high sum is the negative of this. The Z expression follows by retaining precisely the short subsets after tagging slot i; all four-slot products are long.

For a lower-range pair Q (log Q<=.46, cutoff .48), its V_Q is 1-h_Q, where h_Q is the number of short triples containing it. For an upper-range pair (.46,.48], a negative V_Q requires at least two complementary singleton coordinates below .03, and V_Q>=-1 on this five-factor common support, by R124 transfer.md §2. In that range the P weight is zero. The total adverse marked-pair charge obeys the already proved R124 bound

    -Y_A/L <= 4 binom(n,2)+6,    -Y_P/L <= binom(n,2).       (3)

The optional X is nonnegative at degree five, also already proved there. Every active lower-range short triple has V_T=1 because all four-slot products exceed .48. On this outside set the smallest short triple abc is active: if a<=.08 then b<z(a) (otherwise the parent would be in Pcal), and if a>.08 the omission cannot apply.

The following elementary numerical bounds from (2) will be useful. For a slot i with k=n-n_i short triples avoiding it, these triples lie in the other four vertices. If k=1, their union contains three short pairs; if k=2 it contains at least five; if k=3 or4 it contains six. Therefore every raw coefficient in (2) is <=3 and >=-4. Hence

    -4 <= B/L <=3,    W_A/L=(B-Z_A)/L <=18,
    W_P/L=(-B-Z_P)/L <=4.6.                               (4)

For the A bound each of the at most five eligible Z_i is >=-3. For the P bound an eligible slot has lambda_i<=.04, and Z_i>=-3; hence the possible adverse total from Z_P is <=.6 L. We write W_A,W_P for the two coefficients before multiplication by their respective nonnegative, disjoint partners.

## 2. The case a+b+c<=.46

Here the active smallest triple pays at least 30 on A and 6 on P, in units L, and other X terms are nonnegative.

If n=1 or2, (3)--(4) give at most 24 or28 for W'_A/L and at most 4.6 or5.6 for W'_P/L. Thus the single lower-range triple pays them.

If n=3, the three intersecting complementary edges are either a triangle or a star. In primal triple language, either the triples share a common pair (a book), or they are three triples on the first four slots, sharing one vertex. Ordering makes the book's common pair the first two slots, and in the other case the common vertex the first slot: the three shortest possible triples are abc,abd and one of abe,acd. In the book the triple incidence counts are (3,3,1,1,1), and in the four-slot case they are (3,2,2,2,0), up to the indicated order. Since d_i<=4, these counts imply sum_i(d_i-1-n_i)_+<=6. From (2), W_A/L<=9. With (3), W'_A/L<=9+18=27<30.

For P, first suppose there is a large prime e>.48. In each of the four nonlarge slots the raw coefficient in (2) is >=-1 because their remaining small pair count is at most three and l_i=1. At e the coefficient is nonnegative since n=3 and e_2<=6. Thus -B/L<=1. If no prime is large, use the two triple families. In the book the raw coefficient is >=-3 on the common pair and >=-1 on the other slots, by n-n_i=0 or2 in (2). The common-pair height a+b is <.225: its sum with each of the other three is <=.48, whence 2(a+b)+sigma<=1.44. Therefore -B/L<=sigma+2(a+b)<1.45. In the four-slot case the raw coefficients are >=-3 on the common first slot, >=-2 on the other three participating slots, and >=0 on the excluded slot. The weight bound is -B/L<=2(sigma-e)+a<=1.8, because e>=sigma/5 and a<=sigma/5. In all cases W_P/L<=1.8+.6=2.4. Adding at most 3 from (3) gives <=5.4<6.

If n=4, the four short triples are all four triples on the first four slots. In particular b+c+d<=.48. The pair e+b cannot be short, since otherwise

    sigma=a+(b+c+d)+e <= .96+a-b <= .96,

a contradiction. Thus the largest slot has at most the one incident short pair with a. If e is large, the first four raw coefficients in (2) are all zero and the coefficient at e is 1. If e is not large, let j be its short-pair degree (0 or1); at a first-four slot the coefficient is 1-j+1_(incident to e), and at e it is 1. In either case B>=0. The first four Z_i are nonnegative because n_i=3 and d_i<=4; e is ineligible for Z_A and Z_P as e>=sigma-(.48+a)>.35. Hence W_A/L<=3 and W_P<=0.

At n=4 we improve (3) directly to -Y_A/L<=24. The only lower-range negative pairs are among the first four, with V_Q=-1, and their weights are <=4. If an upper-range negative pair occurs, one of the smallest slots is <.03 by the R124 property above, so e>=sigma-(.48+a)>.48. In that case no pair involving e is selected at all, and every negative selected pair still belongs to the same six pairs on the first four, with magnitude <=4 (upper weight only one and V_Q>=-1). If no upper negative occurs there is nothing to add. Also -Y_P/L<=6. Thus W'_A/L<=27<30 and W'_P/L<=6. This proves (1) for all n in this case.

## 3. The case .46<a+b+c<=.48: structural facts

Now c>.46/3, d+e<.54, d<.27, and e<.54-.46/3<.387. Thus no slot is large and the first four are eligible A marks. Every vertex in a short triple is A-eligible: indeed if e>1/3, then a+b>.46-c>.19 and a+b+e>.48, so e cannot lie in any short triple. The P eligibility test requires a coordinate <=.04. Every upper-range pair (> .46) has both endpoints above .04, since the other endpoint is <.387. Upper-range pairs have no negative V_Q in this case by R124 transfer.md: otherwise two complementary slots below .03 and the smaller marked slot <=.24 yield a triple with sum below .30, contradicting the shortest triple.

All n short triples are active upper-range X marks with V_T=1 and weights 6,3/2. Here is the verification of the omission and middle-slot tests. Since b>.095 (otherwise c>.27 and d+e>.54), the middle-slot condition holds for all triples. Every four-slot product has log sum >.46+c>.49, giving V_T=1. For n=1,2, or for the n=3 book, all short triples contain the first two slots, so the original outside family condition makes them active. For the n=3 four-slot family or n=4, acd is short. If a<=.08 and b<z(a), then d-b<.02, by subtracting abc>.46 from acd<=.48. But then

    a+b+c < a+2 z(a)+.02 <= .44,

where the last inequality is the eight-entry original pin table. This is a contradiction. Hence in these two cases a>.08 (the outside condition rules out the remaining Pcal possibility), and every triple is active. Thus

                       X_A/L=6n,   X_P/L=1.5 n.           (5)

Let E_T be the union of the edges of the n short triples and U=|E_T|. Call other short pairs extra edges. The possible families and bounds on the number of extra short **upper-range** edges are

    n=1:                     U=3,  extras_upper<=4;
    n=2 (abc,abd):           U=5,  extras_upper<=3;
    n=3 book (abc,abd,abe):  U=7,  extras_upper=0;
    n=3 first four:          U=6,  extras_upper<=1;
    n=4 first four:          U=6,  extras_upper<=1.

For n=1, de cannot be short as its complementary abc is short. Other extra pairs connect a,b,c to d,e. No disjoint upper-range pair involving a and another upper cross pair is possible: their two sums exceed .92 and would leave b or c below .08. If b or c is below .08 then a+b+c<=.43, using c<.27, a contradiction. Hence if a has an upper cross edge, there can be at most three such extra edges; if it has none there are only four possibilities. Further, if any upper extra has V_Q=0 then at least one complementary singleton is below .03 (otherwise no nonempty subset could enter the .49 cutoff). Thus a<.03 and upper edges cannot contain a. Two disjoint short pairs on the other four would give sigma<=.96+a<.99. Therefore the upper extras in that situation are pairwise intersecting and there are at most three. For n=2, c e and d e are excluded because their complementary triples are respectively abd and abc. The only possible extras are a e,b e,c d. For the book, the three nonunion pairs between c,d,e are each complementary to another short triple and impossible. For the three/four-triple family on the first four, every pair involving e except possibly a e is complementary to a short triple (or larger than such a pair). Finally at n=4, if the upper extra a e exists then its V_Q is 1: otherwise some slot <.03 forces e>.48 as proved in section 2, impossible in this case.

All these arguments use the strict sigma>.99 and the original fixed cutoffs.

## 4. A coefficient, with explicit numerical slack

Let N_A be the number of eligible A marks (>=4), and define for a short edge ij

    c_ij^A=1_(i eligible)+1_(j eligible)
                       -sum_(k not in {i,j}) lambda_k.

From (2), with l_i=0 and all vertices of short triples eligible,

    W_A/L=(3+n)Lambda_* -sum_(T short)sum_(i in T)lambda_i
                    -N_A-3n +sum_(ij in E)c_ij^A.

The part before the edge sum is <=-1-2.43 n: Lambda_*<=1 and each short triple's sum of lambda_i is >.46-.03=.43. For every short edge c_ij^A<=1.54 since the other three log coordinates sum to >.99-.48=.51 and omitting their small lambda weights loses at most .03 (we deliberately use the weaker upper 1.54 here).

For a union edge Q in E_T let h_Q count its short triples; sum h_Q=3n. Its contribution including the negative pair payment is at most 1.54+4(h_Q-1) for the lower range; the same upper applies on the upper range since h_Q>=1 and its payment is nonnegative. Summing union edges therefore costs at most 12 n-2.46 U. Extra lower-range pairs have h_Q=0, hence V_Q=1, and their A weights >=2.5 exceed their raw 1.54 bound. Drop them. An extra upper-range pair contributes at most 1.54 if V_Q=0, and at most .54 if V_Q>=1.

Consequently the A coefficient W'_A/L has the following complete upper bounds:

    n=1: -3.43+4.62 + max(3*1.54,4*.54) = 5.81 <6;
    n=2: -5.86+11.7+3*1.54 = 10.46 <12;
    n=3 book: -8.29+18.78 = 10.49 <18;
    n=3 first four: -8.29+21.24+1.54 = 14.49 <18;
    n=4: -10.72+33.24+.54 = 23.06 <24.

The special n=1 and n=4 extra-edge facts are exactly those in section 3. By (5) all cases are paid.

## 5. P coefficient, retaining its actual sign

Let J_P be the eligible prime-partner marks (including their lambda weights). Its edge addition in the expansion of -B-Z_P is

    c_ij^P=sum_(k not in {i,j})lambda_k
                         +sum_(k in {i,j} intersect J_P)lambda_k
           <= Lambda_* <=1.

Write D_i for the degree of vertex i in the union graph E_T. At this small degree D_i>=n_i for every slot, by the listed triple families (this includes the four-triple K4 case). On an extra lower pair the coefficient V_Q=1 and its P payment 1 cancels the edge upper. On an extra upper pair neither endpoint is P-eligible (section 3), so c_ij^P<=.54. On a union lower pair the negative P payment contributes h_Q-1; on a union upper pair it is zero, which is no larger. Consequently union edge sums including their adverse payments are at most

    U Lambda_* -sum_(i not in J_P)lambda_i D_i +3n-U.

Adding the initial -B-Z_P term from (2),

    -(3+n)Lambda_* +sum_i lambda_i n_i
                              -sum_(i in J_P)lambda_i(1+n_i),

cancels the incidence expression up to a nonpositive term, since D_i>=n_i. This proves

    W'_P/L <= (U-3-n)Lambda_* +3n-U +.54 extras_upper.

Now .94<Lambda_*<=1 and the table in section 3 give, respectively,

    n=1: -.94+4*.54 =1.22 <1.5;
    n=2: 1+3*.54 =2.62 <3;
    n=3 book: 1+2=3 <4.5;
    n=3 first four: 3+.54=3.54 <4.5;
    n=4: -.94+6+.54=5.60 <6.

All are paid by (5). This completes the proof of (1) on the exact physical outside set, both partners and both signs of the shift. No distribution theorem, finite experimental extrapolation or new weight has entered this proof.

## 6. Consequence and what remains

In the R124/R126 ledger with U=W'' and J=41, the full outside signed sum O_J remains unestimated, but an upper may now discard *every* degree-five row outside Pcal, as well as the already nonpositive degrees <=4. Thus only degrees 6..41 can contain positive contributions, plus the separate previously certified degree tail. The exact ledger still retains all negative outside rows and Q_AA; discarding them only gives a sufficient upper. The pinned family and its credited net are unchanged and are not counted twice.

This is a new global pointwise deletion of an entire adverse-degree candidate, not another selected prime cofactor strip. It is stronger than W''<=W on degree five. It says nothing analogous at degree six: the actual R128 two-small-factor closure witnesses show both W'' signs there. In particular the remaining six-or-more true fixed-shift comparison and the desired strict upper on R-Q_AA are still open. The argument is a paper proof using the previous exact finite subset identities; the small finite arithmetic bounds above are rational and require no analytic conjecture. No new Lean verification is claimed.
