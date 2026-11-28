# Unconditional growing macro depth after the reverse second HIGH or its medium successor

2026-11-29 JST. Issue #10. Continue a36ef051. The first-use entropy upper also works WITHOUT the terminal composite pin, at a stretched-exponential roughness scale. Combine it with actual clock/spatial pin deletion to turn an upper into a lower on the number of subsequent ACTUAL macro events, with subpower gain. This is not a fixed-exponent height ascent and does not prove the large-label .367 branch. Paper-level deduction, dependent on the inherited source lower of 8da7d458, not independently reviewed or Lean-verified.

## 1. Two actual starting populations

Use the adaptive reverse macro source of 8da7d458/a36ef051. The two variants are:

(a) Omit the optional final rough pair at z=n-q; keep the original q supply (including its old-pin units) and all preceding source conditions. The lower proof remains positive when the optional tiny restrictions are omitted. Let S_R^0 be the unpadded baseline without that pair. At least c S_R^0 actual roots are supplied; S_R^0>=R exp(-O(sqrt L)). Start at their second HIGH, h_0=q.

(b) Keep the optional pair, with baseline S_R^+. Index the actual next prime u and sign e, restricted to the medium band 4R^eta<u<4R^Theta, Theta=.5-A-B-.001. Here A,B are the exponents of the first and second HIGH r,q in the twelve rows of 8ea7828a; the optional cutoff eta is a fixed positive constant chosen in 8da7d458. The medium label is distinct from all old source pins and from q, and its landing is x_0=z-u+1. The starting height h_0 is determined by q,u,e and z mod4=2, because the spatial pin fixes z mod u and the first eligible clock for u is a unique positive lift mod 2u. In detail, the postclock is the first positive lift of 0 mod 2u for plus, or u+2 mod 2u for minus, from q-z/2; z/2 mod2u is fixed by z mod4 and the spatial pin. The actual next winner must fire at its first eligibility. Hence h_0=q+w_0-(u-1)/2 with 1<=w_0<=2u, independent of v within this pin class. It may be a RESET height. We count exceptional roots over the entire medium branch relative to S_R^+, with no lower assumed for that branch alone. The initial u wait is NOT included in subsequent time bounds.

Variant (a) does not assert fast evolution from the optional pair in variant (b), which is already polynomially rough and has a prescribed polynomial idle interval.

## 2. A new rough-pair exclusion at a stretched-exponential scale

Fix 1/2<gamma<1, Y=exp(L^gamma), P0=exp(2 L^gamma). Use the small-alphabet cutoff s and wall modulus Q_s<=(log L)^a0 of a36ef051. Set

    J=floor(kappa log L/log log L),  kappa(1+a0)<2 gamma.

Consider all words of at most J macro events, each label <=P0, including their small block gains and signs, after either starting point. All new-prime products for these words are <=P0^J=R^o(1). For (b) also include the initial medium pin u. The word displacement is R^o(1); in (b) the total displacement from z is u-1+R^o(1). All old r,q and the separate u are polynomially larger than P0; compact/base pins are smaller than P0 since their logarithms are O(k+log L), k<=c_* L^(1/4). The largest exceptional prime, if omitted, is also smaller than P0.

Both neighbor forms at each hypothetical word endpoint are genuinely NEW relative to the old source forms. In (a) the old pair at z was never imposed; all preceding centers exceed z by at least q-1. In (b) the medium event has moved u-1, a positive polynomial amount, beyond the optional pair at z. This avoids the initial overlap obstruction. The old-to-new local factor bound in a36ef051 gives (log L)^C/L^(2 gamma), since log Y=L^gamma and Y<R^zeta for any fixed positive zeta. No non-twin hypothesis or composite least-factor pin is needed. The old q-marginal bound and first-use weights of that note apply with no changes. The extra u harmonic sum in (b) is O(1). The error has fixed power saving: the word labels and offsets cost R^o(1), the r,q choices cost R^(A+B), and a separate u costs at most R^Theta, with A+B+Theta<1.

Consequently the number of actual roots admitting ANY Y-rough pair at such a hypothetical endpoint is

    << S_R L^(-2 gamma+kappa(1+a0)+o(1)) + o(S_R)
     = o(S_R),                                            (1)

where S_R is S_R^0 or S_R^+ respectively. The conclusion holds even if an endpoint were twin. No assumption about which hypothetical words are dynamically feasible enters the upper.

On a retained actual path, until J macro events have occurred or the first larger-than-P0 macro label fires, every center has some neighbor prime factor <Y. Its next event therefore occurs within 2Y ticks. Each small block has at most Q_s/2 actual small firings by the exact wall, so the first one of those stopping alternatives occurs by elapsed time

    T=2 ceil(Y)[(J+1)(ceil(Q_s/2)+1)+1]
       =exp(L^gamma+o(L^gamma)).                          (2)

All earlier gains from the new starting point are <=J P0+(J+1)Q_s=R^o(1). No indefinite small-only continuation is possible because each small block remains in its one finite spatial cell.

## 3. Delete the larger-label alternative, using actual clock factors

Before that first stop, any hypothetical prior word of length <=J has labels <=P0 and hence fixes the gain g=R^o(1), given the listed small block gains. At elapsed tick 1<=w<=T, an eligible label p in sign e obeys

    p | F = 2 h_0 + 2 w - g + 1 - 2 b_e,
    p | x_0 - g + e,
    b_+=0, b_-=3.                                        (3)

The first factor is an odd nonzero integer, of size at most O(R^(max(B,Theta))+T+g) in (b) and O(R^B+T+g) in (a). Its prime divisors above P0 have reciprocal sum <=O(L/P0), uniformly in w. The h_0 of (b) is fixed by q,u,e as explained in Section 1. This is important: we do not sum over all possible heights independently of w,g.

First consider a candidate p>P0 distinct from all the previous source pins, q and the optional initial u. It is also distinct from all previous word labels. Add its new spatial pin on v together with the first-use spatial pins of the prior word. For fixed r,q,u,word,w and p the raw CRT count is bounded by

    O(R/(q r u P_word p)+1),

with the u factor omitted in (a). Here P_word is the product of the distinct new primes of the prior word, not including u. We have dropped the compact/base factor N' for this raw upper, but kept all the new spatial pins to preserve the reciprocal word weights. Each such pin is invertible in the v variable. The residue conditions at the old compact pins may be ignored. The total weighted number of prior words for fixed r,q,u is at most exp(O(J(log(2+k)+log log L+log Q_s)))=exp(o(L^gamma)): just use the cruder recursion that counts all O(k) old compact/base labels as free choices at each step. Thus summing (3) over w<=T and over the reciprocal r,q,u bands costs

    R T (L/P0) exp(o(L^gamma))
       =R exp(-L^gamma+o(L^gamma))=o(S_R).

The number of prior word descriptions without weights is R^o(1), since all its label values are <=P0 and J=O(log L/log log L). The additive CRT errors sum to at most R^(A+B+Theta+o(1)) in (b), and R^(A+B+o(1)) in (a): p is already one of O(L) factors of F and is not freely enumerated in the error count. These are power-small. The raw estimates are enough even for the long adaptive source because S_R>=R exp(-O(sqrt L)) and gamma>1/2.

There are three possible large OLD labels, which must not be passed through a fictitious extra v pin.

* The first label r: for fixed r,box and prior word, the old n residue modulo r is fixed. The spatial condition at the candidate source now forces q into one class modulo r. All previous word labels are <=P0, so none of them is the q symbol, and the gain g is independent of q for the fixed description. In (b) keep the separately indexed u fixed in this calculation. Summing q in its short box with reciprocal weight gives O(1/r+1/P_q)=O(1/r), since .99B>A. This can be proved even by a raw integer AP count. The v progression count retains the old r pin, the optional u pin and P_word. Summing over r, with r>=R^(.99A), makes this total R^(1-.99A+o(1)), plus a power-small raw additive error. No uniform distribution of the actual q conditional on the word is needed.

* The second label q: in (a) x_0=z=0 mod q, and g even with 0<=g<q-3, so q cannot divide x_0-g+-1. In (b), z=0 mod q and x_0=z-u+1. A possible q repeat forces u=1-g+e mod q. For fixed r,q,word and gains the total raw reciprocal weight of u in its positive polynomial band in this one class is O(L/q+R^(-eta)), which is power-small. The v progression still has the independent u pin because the initial u differs from q. Sum this bound with the reciprocal r,q and word weights; the result is power-small relative to S_R. The additive errors are as before.

* The medium label u itself: its landing x_0=c_e mod u, c_+=0,c_-=2. Since the subsequent g is even and <u-3, neither x_0-g+1 nor x_0-g-1 is divisible by u. No such repeat can occur before the present stop.

All other old compact/base pins are smaller than P0. This deletes every large-label stop outside o(S_R) roots. The resulting lower is about actual chronological prefixes, not a count of possible eligible keys.

## 4. Unconditional actual macro depth, and a simultaneous displacement lower

From Sections 2--3, all but o(S_R) of the relevant constructed roots have at least J ACTUAL macro events of labels in (s,P0], within elapsed time T from their starting point. The entire prefix through the Jth macro event has gain <=J P0+(J+1)Q_s=R^o(1). Its height throughout is h_0+R^o(1) in the sense of an absolute error bound, by the signed clock identity. In (a), h_0=q is polynomial and therefore the height stays q(1+o(1)); in (b) a RESET h_0 is possible, so no such relative high-strip claim is made for every root. The number J counts events, including repeats, not necessarily distinct primes.

Any fixed kappa<2 can be obtained by choosing gamma sufficiently close to one and a0 small. An explicit example is gamma=.9, a0=.05, kappa=1.6. This is an unconditional paper-level lower on growing actual depth (conditional only on the inherited source construction, not on finite twins). It does not assert a larger fixed height exponent.

One can also obtain an actual displacement lower on the same roots, without relying on the gain of the J events. For fixed 0<eps1<2 gamma put D=floor(L^(2 gamma-eps1)). For the same starting point and any even offset 0<=d<=D both neighbor forms are new relative to the original source, for the reasons in Section 2. Apply the fixed-displacement upper in a36ef051 with empty word and no new macro pin (but include u if separately indexed). Summing over D+1 offsets gives O(S_R D(log L)^C/L^(2 gamma))+o(S_R)=o(S_R). Outside this exception, no Y-rough pair occurs in the entire spatial buffer. Thus the actual path crosses gain D by elapsed time

    T_D<=17D/8+395/12+2 ceil(Y),

by the complete-event wait inequality. Before that crossing the source gain g<=D, and the same raw fast-label deletion of Section 3, now simply enumerating g<=D instead of words, excludes any crossing label >P0 outside o(S_R) roots. Its raw count for a new prime is O(R D T_D L/P0) plus power-small errors, and the old r,q,u cases use the same q/u residue bounds (at fixed g). Hence the gain up to and including the crossing is <=D+P0=R^o(1).

On the intersection of the two retained sets, stop at the later of the Jth macro event and first crossing of D. Both are prefixes of the same actual trajectory, so there is no independence assumption. By time exp(L^gamma+o(L^gamma)) the path has >=J macro events AND gain>D; its entire prefix still has subpower gain and absolute height change. For (a) this supplies >=c S_R^0 actual roots and R^(1-o(1)) distinct final centers: guess the subpower suffix displacement, recover q as a polynomial-size prime divisor of z, guess the earlier adaptive compact gain g0=R^o(1), and recover r as a divisor of the first landing. For (b) a positive proportion of the optional source in the medium branch gives the same distinct lower after also reversing u via its polynomial-size landing divisor and sign. These reverse counts do not assert disjoint full histories.

## 5. Compose with the large-label record and the finite-twin terminal alternative

For the OPTIONAL source, regardless of finite twins, the next event exists (the neighbors have finite prime factors and the exact calendar is periodic at a fixed center). If it has label >=4R^Theta, its preheight is >=(u-3)/2, so the path first reaches floor(R^Theta) before that event, at z. All earlier heights are O(R^B), and Theta>B. Otherwise it belongs to the medium band of (b). Since the two exceptional counts above are o(S_R^+), for each sufficiently large R at least one of these holds for a fixed positive proportion of the optional source:

    actual new first-height record at Theta;
    actual medium landing followed by the growing macro-depth
        and displacement prefix of Section 4.

This is a strengthening of the previous large/medium disjunction by an unconditional actual continuation in the medium branch. It does not furnish a positive proportion in the large branch alone. For the .06->.072 row Theta=.367; the first branch would yield R^(1-o(1)) distinct actual first-.367 centers, not density R/L^2. The second branch need not increase the old high scale.

Under finite twins one can further compose the medium continuation with the previous forced complexity exit at near-square H in a36ef051: its initial u<4R^Theta and its later subpower labels through the Jth macro event have distinct new-prime product <=R^(Theta+o(1))<R^rho for rho=Theta+.0005. The actual count J of Section 4 is below the finite-twin complexity threshold. At the later-of-two stop, if the macro count has already exceeded that threshold then that alternative has already occurred; otherwise the same product estimate applies there too, since there are only O(log L/log log L) macro labels, all <=P0 after u. The subsequent near-square continuation must eventually exceed the larger macro-depth threshold or the product budget. In particular the initial subpower prefix does not itself consume the fixed exponent slack between Theta and rho. This is an actual multi-stage composition, not a proof that one of the exits reaches a new polynomial height or survives cheaply. No .4/M85 or twin proof.

## 6. Verification

The symbolic clock, old repeat pins and actual word encoding were tested in the companion audit @3cc6d76c (see a36ef051 for exact blob and counts). These are finite algebra/trajectory checks, not verification of asymptotic populations. The new time and raw power estimates above are paper deductions; independent specialist review and Lean verification remain outstanding. Main/core/siblings unchanged.
