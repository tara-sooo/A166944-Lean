# A surviving positive-envelope cost after all three R133 changes

Keep the R133 W^natural of neutralizing-the-two-large-factor-crossing.md: it modifies Y,X marks with two slots in the original J=(.001,.01], small-Z_A divisors, and adds the H_theta short score using that same J. On the wider profile below J is empty, so **all three modifications vanish pointwise**. The profile is in D_.001 outside Pcal and outside the deleted multi-tag family. This is an ordinary geometric lower for the fixed 4.094 positive-response upper calculation, not a lower for actual shifted prime/semiprime mass.

Take exactly four small slots a_i in (.01,.035], write s=sum a_i<=.14, and take two other slots

    .48-s < e <= .49-s,       f=1-s-e.

Here e>.34>1/3, e<.45, f in [.51,.52), so the B gate is open. On the limiting total-height-one simplex, every proper small subset added to e is short at the .48 cutoff because each omitted small slot exceeds .01. The full small block plus e is not short there, but enters at .49. No short divisor contains f. On actual dyads replace the dependent f by sigma-s-e; the fixed hyperplane boundaries have zero ordinary limiting measure, and every eligibility inequality used below has the required strict margins. The actual R133 corrections vanish for any such physical profile since J=empty.

## Exact coefficient bound

All four moderate slots now contribute their true Lambda height to B (unlike the former <=v crossing family). For subsets avoiding e, the whole alternating short sum of complementary Lambda mass vanishes, including the linear contributions from the small slots. For the e-containing subsets the only omitted term is the full small block plus e; its complementary Lambda mass is f. The sign gives B/L=-f. The singleton marks on the four moderate slots have Z_q=-1, and neither e nor f is A-eligible. Thus Z_A/L=-4 and Z_P/L=-s: all four smaller slots exceed .01 and lie below .035<.04.

All six small pairs are lower-range marks with V_Q=1, weight 2.5 on A and 1 on P. Also all four e+small pairs are lower range: their sum is <=.49 minus the other three small heights, hence strictly <.46. Each has V_Q=1 and weight 4 on A, 1 on P. None of the f pairs is selected. Consequently Y_A/L=31, Y_P/L=10.

All four small triples are active lower marks with V_T=-1, weight 30 on A, 6 on P. Write n for the number of complementary pairs of small slots with sum >=.03 (there are at most six). For each such pair, the triple consisting of e and the OTHER two small slots is a lower mark, since its height is <=.49-.03=.46. The pin-table omission does not apply since its middle small slot is <=.035<.17. Each contributes V_T=-1 on the same missing-full-extension geometry. Other lower e-triples can only increase this favorable contribution to -X; upper e-triples are inactive because their middle <=.035<.095. All f triples are outside the range. Hence

    W^natural_A/L >= 93-f+30n >= 92.48+30n,
    W^natural_P/L >= f+s+14+6n.

The subscript here denotes the literal normalized coefficient of A(y) or P(y), respectively. This is not a claim that both partners are simultaneously realized.

## A conservative explicit integral

Write M=log(3.5) and m_0=log 2. The e interval has length exactly .01 and ef<=.25. Therefore integration in e contributes at least .04 to the ordinary product simplex measure after removing the factor ef from the denominator. The four small prime heights have independent reciprocal integrals M each on the labeled box; divide by 4! for their ordering. For the n term use labeled pair symmetry: each complementary pair having at least ONE endpoint >=.02 automatically has sum >=.03. Its two-slot reciprocal mass is M^2-m_0^2, and the other two slots contribute M^2. The integral of the A coefficient is thus at least

    .04 [ 92.48 M^4/24
                 +30*(6/24) M^2 (M^2-m_0^2) ].

The existing positive-only calculation uses max(0,w_A,w_P) and the common 4.094 multiplier in both orientations. Its ordinary assigned cap contribution on this single degree-six family is bounded below by

    8.188*.04 [92.48 M^4/24
                 +30*(6/24) M^2 (M^2-m_0^2)] > 7.3065.

For a rational certificate, the elementary identity
log x=2 sum_{j>=0} ((x-1)/(x+1))^(2j+1)/(2j+1), with its geometric upper tail, gives
M>1.25276296 and m_0<.69314719. Substituting these endpoints decreases the expression, and still gives >7.3065; the accompanying script verifies the exact rational inequality. There is no numerical sampling assumption.

Thus all three R133 changes do not make that particular full positive-only envelope <4.33 H, even after the genuine R132 population deletion and shortening to degree 37. This does not rule out a stronger actual partner-dependent upper, retaining the true negative terms or Q_AA, or a new global signed comparison. In particular the width and volume are **not actual positive supply** and cannot be subtracted as a new credit. The obstruction is separate from the previously neutralized at-most-.01 even/odd family and uses none of the old two-tag negative core.

If the small-mark threshold for Y/X is increased beyond .035, this profile calculation changes (some previously positive terms can become negative, and vice versa); the document does not extend the same lower to such a modification. That would require a new full-sum signed cost and separate pointwise comparison of all retained sectors.
