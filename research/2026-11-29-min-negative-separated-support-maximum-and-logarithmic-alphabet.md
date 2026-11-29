# Separate support product and maximum label: longer cap survival and sparse terminal tests

2026-11-29 JST, Issue #10. Continue e0c29fa5, e077f73d, and Astra round 5 ce356a7e. The exponent beta<1/2 in the first rank-free support test resulted from choosing ONE cutoff for both product and maximum prime. Here the two are separated. This extends the actual early-time lower and gives a range of sparser direct tests; it does not give the required late-time lower.

## 1. General support and cutoff budgets

Let B>=1 be the upper bound on the distinct fresh macro product P and z be an upper cutoff on all actual suffix labels (apart from the original HIGH r, which is excluded by the small-product wall). In the following growing support estimates assume

    log(Bz)=o(L),
    (log(Bz)+l^2) log z=o(L),

where L=log R and l=log L. Assume z contains the small cutoff and log z>=fixed positive multiple of l, and B,z tend to infinity in the applications. No relation B<=z is needed.

In the bivariate stopped transfer of e0c29fa5, the crossing label at first P>B gives support <=Bz. Raw descriptions O(Q^2(Bz)^3) are R^o(1), reciprocal-square pin sum O(Bz), and the upper Bonferroni order O(log(Bz)+l^2) costs exp(O((log(Bz)+l^2)log z))=R^o(1). The exact stopped histories in the small-prime r,v residue model remain disjoint. No exponent in the source upper sieve changes: e.g. d=.02 and outsider cutoff delta0=.02 give 1-.2855+4d+delta0=.8145<1. For z<q<=R^delta0 the independent r/v pin for the first outsider at a specified tick costs 1/q^2. For q>R^delta0 the raw fixed-r clock/spatial estimate uses g<=QBz=R^o(1), elapsed <=T, and q=O(r). The total outsider deletion is
    O((R/L²) T/z) + power-small + superlogarithmically small errors.
The small-model joint first-use moment in e0c29fa5 is independent of z. Thus for T=floor(c (log B)^2), with sufficiently small absolute c>0 and T growing faster than the square of the small cutoff, the violation probability in the small model is <=exp(-c' log B/log log B). These are the same disjoint stopped codes, not codes of the possibly enormous unrestricted history after the stop.

Consequently for any fixed 0<beta<1 take B=exp(L^beta) and z=exp(L^alpha), with 0<alpha<1-beta (if necessary decrease alpha so alpha<1/2). Except for O_A(R/L^A) roots for each fixed A, all actual suffix labels through T=floor(c L^(2beta)) are <=z and P<=B. For beta=.7, alpha=.25 the time exponent is 1.4, and for beta=.9, alpha=.05 it is 1.8. This extends the early cap lower past beta=.5. The constants need not be numerical or effective.

A still larger budget is log B=L/l^(1+eps), eps>0 fixed. Take z=L^m, m a sufficiently large fixed number. Then (log(Bz)+l²)log z=O_m(L/l^eps)=o(L). The moment bound and the transfer give, for every fixed A>0, after choosing m sufficiently large in terms of A,
    T=floor(c L²/l^(2+2eps)),  P(t)<=exp(L/l^(1+eps)) for all t<=T
on all but O_A(R/L^A) actual old HIGH roots. Indeed T/z<<L^(2-m), and the model tail is smaller than every log power. The product claim is independent of the auxiliary choice of m; the associated maximum label bound does depend on m. Gain<QB and all heights r+R^o(1) on these prefixes. The same proof of noncontact from e0c29fa5 applies. These are lower bounds on elapsed time before cap violation, not height ascent.

## 2. Separated sparse terminal test

For the TERMINAL count use the fixed-r unordered support transfer of Round 5 instead of the bivariate integer upper. Let H_xi=floor(sqrt(R) exp(-L^(1-xi))), 0<xi<1 fixed, and require actual first-H_xi with P<=B and every suffix label<=z (apart from r, which cannot recur while QP<r-3). Assume the budgets of section 1 and B=R^o(1). The wall gives g<QB and hence the final idle is (1-o(1))H_xi. In particular both terminal neighbors are H_xi/5-rough and the true history coincides with the complete <=z restricted history up to its first trap. Guess exact support S<=B and v mod 4QS; stop at absorption and impose exact exclusion of all earlier or tie-winning competitors and of all spatial candidates at the terminal. Disjointness is the Round 5 exact partition. The raw inverse pin sum <=B+1 and expansion costs R^o(1) by section 1. The old two-form small mass <=C/(log z)^2. The four old/new high-range forms give a factor O((log z/L)^4): at primes outside determinants they are distinct; all nonzero differences have total log size O(L). The omitted collision primes above z cost a uniformly bounded factor even when z=L^m rather than stretched exponential. Indeed split at L², use Mertens between z>=L^m and L² (ratio of logarithms bounded for fixed m), and above L² use O(L) logarithmic determinant size. The exact original support pins are <=z. Taking fixed small high sieve level gives power-saving integer errors. Consequently
    all terminal roots << R (log z)^2/L^4 + power-small.
For non-twin terminal roots add the least composite factor t in [H_xi/5,sqrt(2R+1)] and its sign. Since t exceeds z and r, its CRT pin is independent and costs 1/t. The reciprocal sum is O(L^-xi) as in Round 5. The error sum has exponent c+.5+2d+o(1)<1. Hence
    non-twin terminal roots << R (log z)^2/L^(4+xi) + power-small.
The root counts are absolute uppers; no injection of terminal centers is used. A lower omega of the second main scale on unbounded slabs would imply infinitely many twins (terminal centers comparable to R).

Examples at xi=.6 (the Round 5 H*):

| log B | log z | all-terminal upper | non-twin upper |
|---|---|---|---|
| L^.4 | L^.4 | R/L^3.2 | R/L^3.8 |
| L^.7 | L^.25 | R/L^3.5 | R/L^4.1 |
| L^.9 | L^.05 | R/L^3.9 | R/L^4.5 |
| L/l^1.1 | m l (m fixed positive) | R l²/L^4 | R l²/L^4.6 |

The larger product budgets in rows 2--4 come with smaller MAXIMUM-label budgets. They are not monotone relaxations of the old criterion in every coordinate. The new early-time theorem guarantees these cap and maximum conditions at a polylogarithmic time (choose m large enough in the last row), not at H*. No positive near-square lower in any row is claimed.

For a closer observation H=floor(sqrt(R)/L^C0), C0>0 fixed, replace L^-xi by O(l/L) in the non-twin upper, as the reciprocal prime interval is then of logarithmic width O(l). For z=L^m and B=e^(L/l^1.1) this yields the sufficient lower omega(R l³/L^5). This does not give such a lower.

## 3. Product-free terminal test for a logarithmic maximum label

There is a simpler full-modulus count when the maximum actual suffix label z is no larger than eta L, with sufficiently small fixed eta>0. No separate B is needed. Put M=4 prod_(3<=q<=z) q, an even full CRT modulus with log M<=C eta L by Chebyshev (one may take C=4 for large z). For fixed r the entire <=z restricted calendar is determined by v mod M; it halts at a unique trap after total gain <M and completed waits <=3M. This follows from the floor wall for M, which excludes r while M<r-3, and the strict even displacement. Thus any actual first-H_xi attained using only labels<=z must have this restricted trap as its terminal. It also has final idle (1-o(1))H_xi provided C eta<a. The old small-source mass over v classes is <=C'/(log z)^2 since v=0 and rv-2=0 are distinct at each q<=z. No support enumeration, rank bound, or tiny Bonferroni is used at all.

For each of the at most M residue classes use the same four-form high sieve; its mean bound is O((log z/L)^4) uniformly (z comparable to L, determinant factor bounded). For non-twin terminal add t with its sign and v pin as in section 2. The CRT errors sum over r, the M residue classes, t and high sieve modulus, giving at most R^(c+C eta+.5+2d+o(1)). For example eta=.005, C=4, d=.02 satisfy .2856+.02+.5+.04=.8456<1, and C eta<a. Thus at z=.005 L we obtain exactly the last-row order of section 2, without a separately stated product cap:
    all-terminal upper O(R l²/L^4),
    non-twin upper O(R l²/L^(4+xi)).
At H=sqrt R/L^C0 the non-twin upper is O(R l³/L^5). The new sufficient lower can therefore be phrased only in terms of an actual maximum label and terminal height, with unlimited repeated and distinct firings within that alphabet. This is an alternate sparse target, not an assertion that this small alphabet persists typically or that its rare late occupation has a positive lower.

## 4. Composition and status

For every sparse subfamily of size R L^(-2-o(1)) from e077f73d, the extended early-time exceptional bounds in section 1 are negligible. Thus its actual two waits and following growing movement can be followed by a common cap-preserving interval as long as c L²/l^(2+2eps), with the larger cap and max cutoff of section 1. The old .4 product EXIT still happens on those roots by O(exp(L^.45)), not inconsistent with this larger cap. No ordering of that exit relative to the later distinct-label stop is added. There is no established upper on the product after the longer polylogarithmic prefix, and neither terminal test in sections 2--3 has a positive lower.

These extensions use the exact same finite clock, support replays, and joint first-use proof of e0c29fa5; the changed inequalities are explicit. Finite tests do not verify the analytic source or sieve. Paper-level, no independent review or new Lean build. No .35/M85 or twin proof; main/core/siblings unchanged.
