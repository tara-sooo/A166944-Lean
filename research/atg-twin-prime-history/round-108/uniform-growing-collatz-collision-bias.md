# Uniform genuine Collatz collision-bias removal at a logarithmic horizon

This short extension of R108 (explicit-fixed-collatz-collision-energy-bias.md) uses external Dirichlet GRH to make its independent arithmetic bias correction uniform in a growing true unshifted horizon, including h=floor(c0 log X) for a sufficiently small fixed c0>0. It improves the *collision correction* relative to the R107 unshifted O(X/L^(11/5)) energy readout. The genuine short-repair exceptions on true twins are still paid with the existing R105 upper bound. The result supplies no independent lower on twin mass.

Retain R107/R108 notation, L=log X, prime root dyad P_X of size N, true children pi_p(q), actual unshifted C_h e_q=e_{T^h(q)}, and collision term K_{h,0}(p). Define the genuine ordered distinct prime-pair constant

    kappa_h = sum_{q!=r>3 prime, T^h(q)=T^h(r)}
                  [q log q/(q-1)^2] [r log r/(r-1)^2],

and the actual M_X=E_X[(log D(p))^-2]. There are absolute constants C,c0,c1>0 such that for all integers H0<=h<=c0 L (take h going to infinity for simplicity),

    kappa_h << (1+h)^2,

    E_X K_{h,0}(p) = kappa_h M_X
              + O(L^C exp(-c1 h) + X^-c1 L^C).                (1)

In particular this is power-small when h=floor(c0 L). All constants are independent of the endpoint population. One can make the logarithmic-horizon coefficient computable to arbitrary prescribed accuracy by its ordinary positive tail bound; its exact value may grow with h.

## Proof

Use exactly the true finite h-step affine relations of R107: there are <=4^h word pairs, and each yields a relation 3^a q−3^b r=B, 0<=a,b<=h, |B|<=3^h. Fix a sufficiently large absolute C0>log 36 (say C0=10) and take Y=exp(C0 h). For every linked pair with max(q,r)>Y, both lie above Y/(2·3^h) for h sufficiently large. In this range each free coordinate q determines the other uniquely for a specified word pair, and r>=q/(2·3^h), log r<=log q+O(h). Consequently the positive tail of kappa_h is bounded by

    << 36^h (log Y+h)^2/Y.                                   (2)

Indeed for each word pair sum 2·3^h (log q+O(h))²/q² over q>=Y/(2·3^h), then multiply by 4^h. For q,r<=Y the sum of their positive weights can be enlarged to all ordered pairs, giving O((sum_{q<=Y} log q/q)^2)=O((log Y)^2). This proves finiteness and kappa_h=O((1+h)^2), even with no endpoint or eventual Collatz assumption.

The true collision contribution with max(q,r)>Y is O(L 36^h/Y), by the same raw common-parent divisibility qr|D(p) and true prime-root normalization as R107. Higher prime-power events q<=Y, q^a>Y² have total probability O(L/Y); on them the total child collision energy is at most one. Thus we may truncate q,r to <=Y and both their power exponents to q^a,r^b<=Y² with this combined positive error.

For each actual linked q!=r in this truncated sum use m=q^a r^b<=Y^4. In each sign e mod6 the divisibility of D(p) by m specifies the unique reduced root class p=2e mod m, with that fixed sign. External GRH prime counting for modulus <=6Y^4 and real weighted partial summation with (log(p-2e))^-2, then comparison to the same exact sign-class total, gives

    E_X[1_{q^a r^b|D(p)} (log D(p))^-2]
           = M_X/phi(q^a r^b) + O(X^-1/2 L^C).               (3)

All moduli in the range below have log size O(L). There are <=4^h Y candidate linked ordered pairs in this finite truncation, and O(L) exponent choices per prime, with factors log q log r<=O(L²). Thus (3)'s total error is <= exp((C0+log4)h) X^-1/2 L^C, which is X^-c1 L^C when c0 is a sufficiently small absolute constant, e.g. c0<1/[4(C0+log4)]. The actual root and factor variables are not replaced by an arbitrary ideal tuple model. They are averaged over the genuine dyad exactly as the fixed-time proof, now with a uniform GRH absolute error rather than its fixed-log SW version.

Complete the reciprocal power sums, using sum_a 1/phi(q^a)=q/(q-1)^2. The discarded tail after q^a>Y² is O(Y^-2), and the total error of this completion over the finite linked pairs is <<4^h (log Y)^2/Y. Completing the prime-pair tail costs (2) times M_X. Together with the raw large-collision and higher-power losses above these are bounded by poly(L) exp(-c1 h). This proves (1), with constants after C0,c0 are fixed. We may further shrink c0 to satisfy the R105 no-proper-child height condition and its actual two-form repair upper-sieve margin.

## Result at the true logarithmic horizon

Take h=floor(c0 L). Let D_{h,0}(X)=E_X[1+||P e_p||²-||C_h(P-I)e_p||²] be the actual unshifted energy deficit of R107. The exact column identity says D_{h,0}=2 times the actual fast-meeting terminal fraction minus E_X K_{h,0}. R105 excludes every proper child at this horizon. Its actual exceptional-cylinder twin upper bound, using R86–R87 repair, gives at most O(X/L^(5/2)) missing true twin pairs in the dyad (both endpoint orientations have the same bound). Combining with (1) yields

    T_2(X) = (N/4)[D_{h,0}(X)+kappa_h M_X]
                                         + O(X/L^(5/2)).      (4)

This is a **single unshifted logarithmic-horizon** energy readout, with its actual collision bias removed; the short-time optimum of R107 had to keep the unknown collision energy negligible instead. The remaining error in (4) is the genuine fast-meeting exceptional twin upper, not a collision error or an assumed positive twin fraction. For the exact fixed sixteen-translation channels one may instead use R108's arbitrary fixed inverse-log error, with no omitted fast-meeting exception. Neither formula improves the independent R55 variance-transfer error or supplies a positive corrected energy at a new height. The external GRH is used here only for (3), not to assume any twin distribution.

