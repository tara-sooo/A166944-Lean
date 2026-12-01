# Birth intervals and the cost of cutting a fixed ancestry forest

2026-12-01 JST. Continues [the fixed-ancestry occupancy note](fixed-ancestry-occupancy-and-grh-kernel-transfer.md) at `9bdaa23e68938620299c3eb3e1b1f180be7a9f97`. Paper derivations. The target is twin infinitude, allowing Dirichlet GRH.

## A deterministic sample identity

Use the actual decreasing macro forest of lanes XV–XVII, with a root or a first exit below X as the global terminal. Let a grid of width H partition the line. Crop the grid to the birth slab I=[3X/2,2X] for counting tags; for following a path use its whole birth block, down to its grid boundary or the global stop, whichever comes first. Take H=o(X), so blocks meeting I lie above X. The positive root is a sink. At a first edge out of the birth block stop at a port labelled by **the block and the directed edge**. Thus one port cannot identify paths with different global terminals. This is fixed geometry for either prime or rough leaves, prior to sampling.

For any realized sample let M be its size, U_g its number of occupied distinct global terminals, U_b its number of occupied local roots and exit ports, and E_b the number of its occupied exit ports. The local terminal partition refines the global one, and different occupied local roots are different global terminals. Hence exactly

    0 <= (M-U_g) - (M-U_b) = U_b-U_g <= E_b.

The statement holds without randomness and with arbitrary ancestry masses. For independent sampling the expected losses on either forest are also computed by the fixed branch rectangles and F_t(n)=1-(1-t)^n of XVII. This is a comparison of **total loss**. It is not a termwise deletion in XVII's uniform-witness kernel: an ancestor entering from a different block can change later witness probabilities many times.

## Arithmetic cost of the ports

Use L=log X, z=exp(L^.05), u and macro low-repair span R<=L^.01 as in XVII. A non-twin source in [X,2X] has prime label q<=sqrt(2X+1) and macro edge length <=q+1+R. In a random translate of a grid of width H, its chance of leaving the source block is min(1,length/H). A long edge is charged once, irrespective of how many boundaries it passes. It suffices to include sources in [X,2X], since any path followed inside a birth block stays there above X. Write J_H for their number of boundary-crossing non-twin edges, so E_b<=J_H.

For each q, the count of sources is << X/[q(log q)^2]. On b=±1 mod q use the two-form upper sieve for b±1 through min(q/2,X^kappa) with small fixed kappa, omitting q, and the free AP length >>sqrt X. The cutoffs give comparable logarithms uniformly, apart from bounded primes absorbed in the constant. Consequently for H comparable on the log scale to sqrt X and H<=sqrt X,

    E_grid J_H << X/(log H)^3 + XR/H
                     + X/L^2 sum_{H<q<=sqrt(2X+1), q prime} 1/q.

In the last term log H must be bounded below by a fixed positive multiple of L; constants can be uniform for H>=X^.4. The first term uses sum_{q<=H, prime}1/(log q)^2 <<H/(log H)^3. The repair contribution uses at most O(X) sources. In particular for H=sqrt(X) exp(-L^(1-d)), 0<d<1 fixed, the last reciprocal sum is O(L^(-d)) by the quantitative Mertens estimate or PNT. Thus a fixed translate exists with

    J_H << X/L^3 + X/L^(2+d) + XR/H.

With the XVII sampling t=1/L, N=|C| asymp X/L^1.2, the scale tN is X/L^2.2. For d=.4 the port contribution is O(tN L^(-.2)), even though H/sqrt X=exp(-L^.6) tends to zero. With rough sampling s=t lambda, s|R| has the same order. These port estimates are geometry-only and use no finite-twin hypothesis. Each birth block is short enough that its local ancestral rectangles have origin separation <H and their two pre-meeting paths stay in that same block.

For either the global or the local forest, losses involving two large incoming branches are bounded by the same global arithmetic pair bound P_big from XVI. Medium losses with near witnesses are bounded by t² times the corresponding number of close unordered origins from XVI (s² for rough). In the local graph stop before crediting mixtures across boundary ports; a port has just its single incoming branch. All other local branch pairs are physical incoming pairs in the global graph. Subtracting these nonnegative errors, the absolute difference of the global and local **total far-medium witness losses** is at most

    E_grid-free E_sample E_b + 2 P_big + 2 t² P_close

where the first summand means the expected occupied ports for the chosen fixed grid, <=J_H. The factor two is harmless. Thus the global scalar in XVII can be evaluated to o(tN) by resampling or counting on independent birth blocks and their *recomputed* saturation factors. This does not prove a gap in that scalar.
