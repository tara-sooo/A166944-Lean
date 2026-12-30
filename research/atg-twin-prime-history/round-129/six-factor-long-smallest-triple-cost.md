# The actual six-factor cost when the three least slots exceed .46

Keep exactly the R124/R129 W'' coefficient and both physical orientations. This evaluates the whole degree-six sector on Dcal with smallest three log coordinates summing above .46, not just a narrow prime pin cell. It is automatically outside Pcal (the smallest coordinate will exceed .10). We prove

    limsup (sum_(this sector, either partner and orientation)
                      max(0,W''(m,y)))/H < .0000074.           (1)

No assertion about the other six-factor sector or higher degrees is made.

## 1. Exact signs

Write a<b<c<d<e<f for the normalized log coordinates, sigma=sum t_i in (.99,1]. Assume a+b+c>.46. Then d+e+f<.54, so c<=d<.18, f<.54-2c<.234, and a>.46-2(.18)=.10. In particular there are no large primes, the gate B is open, all slots are Z_A-eligible, none is Z_P-eligible (that eligibility requires t<sigma-.96<=.04), and every pair lies strictly in (.20,.46): its minimum exceeds .20 and its maximum e+f<.54-d<.387 since d>=c>.46/3. Every four-slot product exceeds .49.

Let n be the number of short triples and n_i their incidences. Opposite triples cannot both be short, since sigma>.99>2(.48), so n<=10. All short triples are in the upper X range (.46,.48], and every one is active since the first coordinate exceeds .10 and the second exceeds .095. All pair marks use the weights (4,1); each V_Q=1-h_Q, where h_Q counts the short triples containing that pair. Each triple V_T=1, since every four-slot product is long. Exactly as in R124's subset expansions, the slot's raw coefficient is n-n_i-6 (the short empty set, five singletons, ten pairs and n-n_i triples on its complementary five slots). Write S=sum_(short triples) t_T. Then the exact normalized coefficients are

    B/L=(n-6)sigma-S,       Z_A/L=3n-24,       Z_P=0,
    Y_A/L=60-12n,           Y_P/L=15-3n,
    X_A/L=6n,               X_P/L=1.5n.

Consequently

    W''_A/L=(n-6)sigma-S-36+3n,
    W''_P/L=(6-n)sigma+S-15+1.5n,                           (2)

where W'' is the A coefficient times the true A partner, or the P coefficient times the true prime partner. Since .46n<S<=.48n for n>0 (and S=0 for n=0), the A coefficient is nonpositive for every n<=10. The P coefficient is nonpositive for n<=9: for n<=6 use sigma<=1 and for 7<=n<=9 use sigma>.99, giving respectively -9+.98n and -9.06+.99n as upper bounds. Only n=10 can be adverse, and it has uniform positive upper .84.

## 2. Gap-volume restriction when n=10

Let g_i=t_(i+1)-t_i>=0, i=1..5. In the limiting simplex sigma=1,

    g1+2g2+3g3+2g4+g5 = d+e+f-a-b-c < .08.

When n=10, exactly one triple in each complementary pair is short. Thus every triple sum is either <=.48 or >=sigma-.48. Consider the connected graph of the 3-subsets of the six ordered slots, with moves replacing one index by an adjacent currently unused index. It is connected by the elementary process of moving indices successively toward the first three positions. On a path from the smallest triple to its complement, some edge must cross from short to long, so g_i>=sigma-.96 for some i. At sigma=1 the preceding weighted gap budget then implies g1>=.04 or g5>=.04. The only possible extra cases for g2 or g4 are boundary vertices with weighted budget .08, of zero projected volume; g3 cannot do so. For actual sigma=1+O(1/L), enlarge each limiting region by any fixed width before taking the normalized limsup and then decrease the width to zero. Thus the two gap caps give a valid positive upper integral, including the physical sigma boundary. Every coordinate is bounded away from zero, so the projected measure argument has no singular boundary.

In the interior of the first cap g1>=.04, apart from zero-volume faces, all other adjacent gaps are <.04. The graph of triples containing the first slot is connected by adjacent swaps among the remaining five slots, and so is its complementary class. No such swap crosses the forbidden interval (.48,.52). The class containing the first slot is short (it contains abc), and the class omitting it is long. Hence S=4+6a and W''_P/L=6a on this limiting cap. In the last cap g5>=.04 the short class consists of the triples omitting the last slot, giving S=6(1-f) and W''_P/L=2-6f. The caps overlap only on a zero-volume face. These conclusions follow from the actual n=10 geometry and do not assume an independent factor distribution.

The map from g1,...,g5 to t1,...,t5 with sum t_i fixed has Jacobian 1/6, since the change from (t1,gaps) to all six slots has determinant one and sum t_i has derivative 6 in t1. Each enlarged cap thus has projected volume

                  .04^5/(6 * 5! * 12).

On the first cap the positive weight 6a is 1-5g1-4g2-3g3-2g4-g5. Shift g1 by .04. The remaining uniform weighted simplex has budget .04, and the mean of the ith remaining gap is .04/(6 w_i) with w=(1,2,3,2,1). The projected mean of 6a is therefore

                1-.20 - (.04/6)(5+2+1+1+1)=11/15.

The last cap gives exactly the same mean for 2-6f by symmetry. These affine weights stay nonnegative over their whole enlarged caps. In particular it is legitimate to integrate them on the enlarged caps, rather than need an exact description of the true n=10 subset.

For the denominator in the ordinary prime-product integral, the product of the six logs on the full gap simplex is bounded below by .1(.18)^5. Indeed sum_i log t_i is concave in the gaps, so its minimum over the compact simplex lies at a vertex. At zero gap all t_i=1/6. At its ith remaining vertex g_i=.08/w_i, with w as above, the first i slots have value (1-(6-i)g_i)/6 and the others that value plus g_i. The six products have minimum at i=1, namely .1(.18)^5; the finite rational comparisons are given below. Thus the ordinary upper integral of the positive P coefficient is at most

       2 * .04^5/(6 * 5! * 12) * (11/15)/(.1*.18^5).       (3)

No unproved prime-pair main has been used: this is an ordinary upper on the true six-prime product weight, with its usual density dt1...dt5 / prod t_i.

## 3. Translation to actual shifted prime upper

Use the genuine shifted P multiplier 4 of R123 response.md, on the nonnegative bounded parent product weight in (3), before taking the ordinary integral limit. Every factor above .10 gives its fixed compact range, the number of slots is six, and the same fixed-product BV plus positive upper-sieve argument applies. One orientation's unit is H for the parent log-weighted sum times this ordinary integral; two orientations therefore give multiplier 8 in all. The normalized upper in (1) is at most

       8 * 2 * .04^5/(6 * 5! * 12) * (11/15)/(.1*.18^5)
                              = .000007359445566... .

It is strictly below .0000074. Repeated-prime cases are already excluded by Dcal, and would cost power-small error if added for the positive upper. All conversion of boundary boxes to ordinary integrals uses the same fixed-prime-product proof as R124 moments.md; the cap boundaries are finite affine hyperplanes of zero measure.

The accompanying exact rational script checks the simplex vertex product comparison, both means and the displayed constant. This evaluates an actual nonnegative adverse contribution on the full specified degree-six region. In the ledger with W'', it can be charged as less than .0000074H instead of leaving that entire region in the unknown positive outside sum. Previously obtained negative terms are not credited again. The complementary six-factor domain a+b+c<=.46 and degrees seven and above remain unestimated here. The result is not a complete upper on R-Q_AA or a twin-prime lower.
