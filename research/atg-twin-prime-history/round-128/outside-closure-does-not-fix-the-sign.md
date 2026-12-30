# The outer two-small-factor sector: exact closure does not fix the sign

This is a pointwise obstruction inside the actual fixed R124 dyad, not a probabilistic countermodel and not an assertion of an asymptotic density. Use the R128 closure test on an outside parent m with smallest two actual prime factors r,b and genuine A partner y=q s, q<s. Require r/q>x^.001 and both cross relations r|y-2, s|m+2; their product r s>x implies exact shift +2. Here we ask whether this condition, even with the two low parent pins and the opposite least prime fixed, decides the sign of W' or of the optional W''. It does not.

Take x=2^44, r=5, b=7, q=3, and the following two actual rows:

| m | parent factors | y=m+2 | partner factors |
|---|---|---|---|
| 17592185945845 | 5,7,47,499,2417,8867 | 17592185945847 | 3,5864061981949 |
| 17592185969995 | 5,7,13,269,1471,97711 | 17592185969997 | 3,5864061989999 |

All listed factors are distinct true primes within each coordinate. The integer products, primality of these fixed known factors, membership in the dyad (in fact m>x^.99), the fixed-power rough support, and the A partner condition are checked in the accompanying script (no search for unknown factors is needed). The two rows have the same parent degree six, the same smallest two parent primes, the same genuine smaller partner prime, and the same shift direction. Both satisfy the high-label closure, since r/q>x^.001 and r s>x. The first pin has exponent .05277..., within the (.05,.06] table interval of R124, whose cofactor threshold is .175. The second parent prime 7 is below that threshold, so both are in the genuine outside two-small-factor region, not in the credited Pcal.

The direct original subset formulas, without any incidence approximation, give:

| m | raw B log-slot coefficients | singleton Z_A slot sums | 2Y_A/L | X_A/L | W' sign | W'' sign |
|---|---|---|---:|---:|---:|---:|
| 17592185945845 | (-2,-1,-1,1,0,0) | (2,1,1,-1,0,0) | -49 | 126 | + | - |
| 17592185969995 | (-2,-1,-1,-2,-2,0) | (0,-1,-1,0,0,0) | 2 | -30 | - | + |

Here the raw term is B=sum raw_i log p_i; Z_A=L sum singleton_i; 2Y_A computed with twice the actual pair weights; X_A is the A-side triple correction coefficient in units L. To obtain either sign use exactly

    W'/(L A) = B/L - sum singleton_i - Y_A/L,
    W''/(L A) = W'/(L A) - X_A/L.

The script compares the corresponding integer powers after doubling the coefficients, so it does not rely on rounded logarithms. In particular both summands W',W'' attain both signs even when these low pins and the direction are fixed. Their other high factors differ, as they must, despite the actual cross closure.

There is also a limiting-log-coordinate confirmation which does not depend on finite x near any threshold. Take the two sorted six-slot vectors (in units 1/10^6)

    (52771,63804,126241,203702,255432,298050),
    (52771,63804,84101,183442,239150,376732),

and take the smaller partner height .036, the larger height .964. Each parent sum and the partner sum equal one, all parent slots exceed the fixed R124 delta, and the least two slots coincide. The parent least slot is greater than .036+.001, so the closure product has exponent >1. Both profiles are outside the original pin family with strict margin. Direct rational subset arithmetic gives respectively

    2W'/(L A)=4281623/100000,    2W''/(L A)=-20918377/100000;
    2W'/(L A)=-98631/500000,    2W''/(L A)=29901369/500000.

The script checks that every subset cutoff used in the coefficient is strict, as are the pin table tests. Therefore there are relatively open log-coordinate regions of both signs in the degree-six outside simplex, still with the same first two log slots and same smaller partner log slot, and still meeting the high-closure product condition. This is merely an algebraic open-region statement; we do not assert that either such region has asymptotically positive mass of simultaneous actual prime products.

The conclusion is exact: the two cross-factor tests certify the additive relation but they do not certify a favorable sign of the R124 outer contribution. An upper estimate for the remaining positive mass (or a compensating true negative mass) must use more about the higher-factor joint distribution. It cannot follow from the two low pins and the closure implication alone. This is compatible with the genuine negative credit on the distinct Pcal subset in the R128 note, and gives no additional numerical lower on twin pairs or on the outside sum.

Replay: python outside-closure-signs.py. Integer primality verification here is by elementary trial divisibility of the stated fixed prime candidates solely to certify these finite arithmetic examples. The mathematical issue is the signed count, not factorization of arbitrary inputs. No Lean verification of the analytic claims or asymptotic pair supply is asserted.
