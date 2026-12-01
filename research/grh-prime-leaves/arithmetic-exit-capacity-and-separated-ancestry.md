# How many actual edges can carry origins past a cut?

2026-12-01 JST. Continues [integrated fixed-ancestry entropy](integrated-fixed-ancestry-entropy.md). We count actual directed crossings, so the bound applies to any number of origins using each crossing. It sharpens the exit cardinalities used in XVII and in the entropy inequalities.

## A uniform cut, and a cheaper cut in every fixed-ratio interval

Use the positive raw graph on multiples of six. At a non-root source b its label q=min(spf(b-1),spf(b+1)) is prime, q<=sqrt(b+1), its downward displacement is q-1 or q+1, and both b-1 and b+1 have no prime factor below q. For a real cut y define J(y) as the number of non-root edges with target <y<=source, counting edges (thus also bounding the number of distinct exit sinks). Then, uniformly as y grows,

    J(y) << sqrt(y)/(log y)^2.                                         (1)

Indeed all crossing sources lie in [y,y+C sqrt(y)] by the displacement inequality. With Q=sqrt(y)/(log y)^2, those of label <=Q lie within Q+1 of y. There are O(Q+1) such integers. For q>Q use the ordinary two-form upper sieve on the entire interval of length C sqrt(y), for b-1 and b+1 through y^kappa with small fixed kappa>0. Its main product is O(1/(log y)^2) and the sieve level is a fixed power of the interval length; the elementary residue-count remainder is absorbed by choosing kappa small. The prime 2 is a fixed local factor and 3 can also be pinned. This proves (1) at every cut, including the lower cut y=floor(sqrt(2X+1))+2. This rounding guarantees that the smaller prime at any root >=y is strictly greater than sqrt(2X+1).

For any fixed 1<c<=2, there is a cut y in [Y,cY] with

    J(y) <<_c sqrt(Y)/(log Y)^3.                                       (2)

The dyadic averaged estimate and its square-root-height application already appear in [the earlier terminal-cut paper](square-root-tail-cut.md). We restate the argument for the variable cut used here. In fact this is an upper bound on the mean. Integrating J counts each source for at most q+1 units of cut height. For b in [Y,3Y] and a specified prime q<=C sqrt(Y), the number of sources with this label is <<Y/[q(log(2q))^2]. Pin b to either +/-1 mod q. In the free progression variable of length comparable to Y/q, sieve the two distinct forms modulo primes below min(q/2,Y^kappa), omitting 2 and q; all local factors away from 2,q are exactly those of two roots. Because q<=C sqrt Y the logarithmic cutoff is comparable to log(2q) and the progression is long enough for the upper sieve uniformly. For bounded q the trivial bound suffices. Integrating and dividing by (c-1)Y now costs at most a constant times sum_{q<=C sqrt Y, prime}1/(log(2q))^2, which is O(sqrt(Y)/(log Y)^3) by partial summation and the prime counting upper bound. The same continuous average can select an integer stopping level (the crossing count is constant on each open unit interval and equals its value at the right endpoint). Counting endpoints only decreases the bounds.

In the [X,2X] macro graph one may increase the displacement by the lane XVI low-repair bound Rlow, throughout a slab where that bound is justified. For (1) replace Q+1 by Q+1+Rlow in the short part and enlarge the long source interval by Rlow. For (2), summing the extra displacement per source costs O(Rlow) after averaging. The raw argument is sufficient even when stopping far below X.

## Forcing separated ancestry at and beyond the spatial square-root scale

Retain every other full birth interval of width H=sqrt(X)(log X)^beta, fixed real beta. Take origins in [3X/2,2X]; let L=log X and B_* be the number of retained intervals, comparable to X/H. Each block has prime mass <=C N/B_* and rough mass <=C R/B_*. The caps follow from the upper sieve on H consecutive integers: all five forms are sieved through z, and for prime-sided origins the one prime form is sieved further to a small fixed power of H. The product is O(1/(log z)^5) for the rough cap and O(1/[(log z)^4 log H]) for the prime cap. Use the total mass estimates for the alternating blocks, as in [the GRH mesh](short-segment-grh-ancestry-mesh.md). This applies before and after full-leaf removal. Adjacent retained blocks have an H-wide guard between them.

Choose a raw cut in [X,5X/4] by (2), below all origins. If twins are finite, for sufficiently large X only exits occur, and Ent(j|T)>=Ent(j)-Ent(T)>=log(B_*/J)-O(1). Thus the actual prime mixing entropy at separated birth blocks obeys

    sum_v M_v / N >= (3-beta) log L - O(1).                            (3)

At the specified cut X without choosing its location, replace 3 by 2. At a chosen cut in [Y,5Y/4], Y=floor(sqrt(2X+1))+2, replace the RHS of (3) by L/4+(3-beta)log L-O(1). The counts, the cut choice and all ancestor sets can be formed without reading prime-origin marks. The conclusion uses Dirichlet GRH for the prime starting population. For the rough population alone the same implication uses ordinary sieves.

In particular H=sqrt(X)L^2 gives at the chosen macroscopic cut a compulsory N(log L-O(1)) mixing entropy across origins separated by at least this H. The [uniform KL error](integrated-fixed-ancestry-entropy.md) in replacing that entropy by the one-prime rough score has size at most N log(R/N)=(.95+o(1))N log L. Hence even the fixed one-origin score there must have mean >=(.05-o(1))log L under finite twins. No comparison between the spatial separation H and an individual prime label is used: the record conclusion concerns the root label at the end of a trajectory.

## Literature and verification scope

Only ordinary upper sieves of fixed dimension, partial summation, and counts along the actual edges enter (1) and (2). For sieve normalization see [Ford, Sieve Methods, Chapters 2 and 4](https://ford126.web.illinois.edu/sieve2023.pdf). The block counts use the previously indicated Dirichlet GRH short-segment estimate. The estimates are upper capacities of exits; many origins can still share a single exit.
