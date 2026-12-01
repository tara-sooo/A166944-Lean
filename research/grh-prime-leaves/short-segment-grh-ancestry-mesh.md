# GRH counts on a fine mesh for fixed ancestor observables

2026-12-01 JST. Companion to [birth-block localization](birth-block-ancestry-localization.md). The prime inputs are the actual primes B-1 on the lane XVII seed slab. The time at which a transferred observable is evaluated can be arbitrarily late; its resolution as a function of the *origin* is what matters.

## A short-segment estimate using only Dirichlet GRH

Write L=log X, z=exp(L^.05), and I=[3X/2,2X]. Fix .05<eta<1 (e.g. .12), h=exp(L^eta) rounded to an integer, v=(log h)/4, and P=prod_{p<=v}p=h^(1/4+o(1)). Use the admissible phases a of XVII: B=12 mod30 and no roots of the five forms B+j at 7<=p<=v. In each interval of width h, keep the phase a mod P as a separate cell. Let r_c^0,n_c^0 denote the undeleted rough and prime-sided counts. For a full interval with representative y at its left end put

    lambda_y = (P/phi(P)) / [log(y-1) product_{v<p<=z}(1-1/p)].

For **every translate of the grid**, uniformly, and any fixed A>0,

    sum_c |n_c^0-lambda_y r_c^0| <<_A N L^(-A),                 (1)

where N is of order X/L^1.2. The two clipped end intervals can be discarded at cost O(h). For full leaves replace the right side by O_A(N L^-A)+N L^(-.1+o(1)) using the separate deletion estimates for both populations. Replacing log(y-1) by L adds O(N/L). This is an aggregate absolute error. Individual tiny phase cells need not have relative accuracy.

Here the new analytic input is Prachar's mean-square upper bound under Dirichlet GRH. In the notation of Goldston–Yildirim (1998), (1.1)–(1.4), for 1<=m,h<=x,

    sum_{a mod m reduced} integral_x^{2x}
       |psi(y+h;m,a)-psi(y;m,a)-h/phi(m)|² dy << x h log²(mx).

There is no divisor-modulus average or twin-prime assumption in this upper bound. Goldston–Yildirim's variance asymptotics elsewhere in the paper have different hypotheses and are not used. See [the published statement, p. 563](https://doi.org/10.4153/CJM-1998-031-9). The shift from B to B-1 changes the endpoints by one and is harmless; use a bounded number of comparable dyadic intervals when integrating near an endpoint.

For the rough test in the reduced prime variable, a prime r in (v,z] forbids four nonzero classes. Bound its indicator above and below by adjacent Bonferroni polynomials of degrees J,J+1 with J even and comparable to C_A log L. The sum of the single-prime densities is O(log L); the next elementary symmetric sum is <=(e O(log L)/(J+1))^(J+1). Choose C_A large to make this error <=L^(-A-10) times the Euler product (or smaller for the smoothing argument below). Ordinary rough counts use the same construction with five forbidden classes. No independence of actual primes is used: the polynomial main terms use the CRT and the errors below.

All squarefree divisors used lie below D=z^(J+1)=h^o(1). For each d the requisite reduced residues modulo Pd are disjoint across the old phases a and number at most 4^omega(d) per a. Cauchy over those residues and y, followed by Prachar's bound, gives
    integral sum_a |error for this d and a in a moving interval|
           << X L sqrt(h P 4^omega(d)).
The sum of sqrt(4^omega(d)) over d<=D is D^(1+o(1)). It suffices to use the two sieve polynomials separately and the difference of their main terms to bound absolute deviations. Passing from psi to prime-only log weights costs at most O(h sqrt X L^2 D^(1+o(1))) in the integrated L1 sum: for each d a prime power in the relevant slab can appear in at most one phase/class at a given y, and for a set of y of measure <=h. This is negligible here. Unweight true primes by log(y-1); its variation over one interval is O(h/X), which gives a negligible error even by a trivial count. Dividing the integrated error by h yields the mean over grid translates. In particular the AP contribution to the mean absolute error in unweighted counts is << X sqrt(P/h) D^(1+o(1)) times a harmless fixed log power. The elementary progression remainder for rough integers is O(D^(1+o(1))) per interval/phase. The main terms are h/P product(1-5/r) and h/[phi(P)log(y-1)] product(1-4/(r-1)). Their ratio is exactly lambda_y.

For completeness the estimate is uniform for a grid chosen without reading any prime tags. From any fixed grid shift, average over its further shifts s in [0,h L^-B] with B>A+5. The above integrated absolute-error estimate for this subset of starts costs at most an extra L^B, absorbed by h^(-3/8+o(1)) and a sufficiently high Bonferroni degree for the Euler errors. Returning the grid to its original shift changes the sum of discrepancies by O(X L^-B+X/h), because at most this many integers cross a cell boundary in each population, across *all* phases together; the smooth change in lambda_y is negligible. This proves (1). It also applies when full cells are grouped and a subcollection of them is selected. For any bounded cell-constant one-origin test f the linear error is bounded by ||f||_infty times the displayed L1 error.

## Use in the birth intervals

Choose the large block width H=sqrt X exp(-L^.6) rounded down to a multiple of h. This does not affect the port estimate. Use a translate minimizing its geometry-only count of crossing edges; it exists by the grid average. The fine-mesh estimate applies to this particular grid, without letting the choice depend on prime status. The ordinary sieve counts per full h-interval summed over admissible phases are a common density times h, up to arbitrary fixed log savings before full-leaf deletion. Thus prime and rough populations both have, in total variation, asymptotically uniform mass over the complete H-blocks, with error O(L^(-.1+o(1))) for leaves. The same holds for alternating blocks, conditional on retaining one parity of blocks; their total prime and rough masses are each (1/2+o(1)) of the respective totals. For the uniformity at this precision, log(y-1)=L+O(1) suffices. One may discard the incomplete H-blocks at total cost O(H).

Write N_J for true leaves born in an H-block J, M_J for the expected local saturated far-medium loss of its own tags at t=1/L, computed on its stopped forest. Then t N_J-M_J>=0. If there are no twin roots in the slab of blocks (in particular under finite twins for large X), the sum of these deficits is at most J_H+P_big+t²P_close=o(tN). At the numerical choices above it is O(tN L^(-.05+o(1))). From (1) and Markov, all but o(1) of the full blocks by **number and origin mass** have N_J=(1+o(1))N H/|I| and M_J=(1-o(1))t N_J. For instance an L^(-.02) threshold on the relative deficit gives o(1) exceptions. No equidistribution of a prime indicator inside an arbitrary fixed ancestral color follows from this estimate.

The same approach works with a fixed power-width H=X^(1/2-eps) (0<eps<.1) if one uses critical sampling t=tau L^(-.8), fixed tau>0. Then tN has order tau X/L², the clipped port cost is O((eps+1/L)X/L²+XR/H), and its relative size is O(eps/tau)+o(1). To bound close witnesses at this larger t, use D0=L^(2-delta), fixed delta>0, instead of L^2.15. The ten-form upper bound gives t² P_close/(tN)<<_tau L^(-delta+o(1)); big collisions remain o(tN). Thus by choosing eps small relative to a desired fixed accuracy times tau one gets birth windows a fixed power below sqrt X at that accuracy. This second regime does not give a vanishing port cost for fixed eps and tau by the displayed bound.
