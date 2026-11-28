# Relative forced escape and a next-label alternative for the new .1898 long bridges

2026-11-29 JST. Issue #10. Continue 28e158b8346b8f4df80bf7656d6d39e8e546050a and 60acbba0a41e8e30f05f9e8e9224d4f69db697f7. This applies the relative terminal capacity to the ACTUAL high-source long-bridge population, not to an assumed independent population at its endpoint. Paper-level deduction; independent specialist review and Lean verification outstanding.

## 1. Population and buffer escape

Fix J>=1 and the constants of the split DHR construction. Write L=log R, M_lambda for its exact CRT modulus, V_lambda for its full source local product, S_R=R sum_lambda V_lambda/M_lambda. The selected actual root count is between positive constant multiples of S_R. All first three labels, the deterministic compact word and the J prescribed polynomial relays are actual. Write x0 for the last t_J landing center. The canonical birth is in [R,2R], and x0= A-o(R); all pre-continuation heights are O(R^.1898).

First use the version WITHOUT the optional final pair. Let Q=floor(sqrt R/L^B), with B>0 fixed. For a common even displacement d>=0 of polylogarithmic size, count roots admitting a Q-rough pair at x0-d, regardless of actual reachability. If it is not twin, a composite-side least prime l is in [Q,sqrt(2R+1)]. This is a new pin, distinct from every earlier label. The two new forms are distinct from all earlier source forms: the last prelanding source is separated from x0 by t_J-1, which grows polynomially, and all still earlier source centers are larger. Retain the same compact sieve, truncate the fixed polynomial cutoffs to a fixed small positive exponent below all earlier cutoffs and polynomial label bands, and include the two new forms. The relative local ratio is bounded by C_J (log L)^2/L^2 as in 60acbba0: for all primes outside the product of nonzero differences and old pin modulus, two new forbidden classes give ratio <=(1-1/l)^2. The product of omitted factors is R^O(k+J); splitting its prime divisors at L^4 gives the stated log-log loss. The uniform relative Selberg upper and the least-factor reciprocal sum O_B(log L/L) therefore give

    # non-twin Q-rough target roots at fixed d
        <= C_{J,B} S_R (log L)^3/L^3 + E_R,

where E_R/S_R has fixed power saving, uniformly for d in a fixed polylogarithmic range. This is a count of canonical roots, not merely distinct target centers.

Assume finite twins. For large R no target center in this buffer is twin. For any fixed 0<eps<1, choose D=floor(L^(3-eps)). Summing the preceding bound over even 0<=d<=D yields o(S_R). Thus all but o(S_R) of the constructed roots have NO Q-rough pair at any such offset. On each of these actual trajectories, before exceeding D every visited center has a neighbor with a prime factor <=Q. Its next event must occur within 2Q ticks by the exact calendar. Every completed event moves the center by at least 2. It follows that the first crossing of displacement D exists; before the crossing, the sum of complete waits W obeys the inherited mod2310 inequality W<=17G/8+395/12 with G<=D (the inequality applies to any consecutive complete-event block). Hence the elapsed time to the crossing is at most

    17D/8 + 395/12 + 2Q.

No bound on the crossing label is needed. The lower on the roots exhibiting this escape is still a positive constant times S_R, and after reversing the fixed polynomial pins and guessing the compact gain there are R^(1-o(1)) distinct starting states. No claim that all their swept intervals are disjoint. This is the relative analogue of the earlier forced escape result, but now after k comparable to sqrt(L/log L) actual compact events and J actual positive polynomial increments at the .1898 scale.

## 2. Optional quiet ending gives an actual next polynomial label

Use instead the version WITH the optional final pair sifted through Z_s=4R^eta and actual subsequent idle duration floor(R^(eta/2)). Denote the new baseline by S_R^+, as V_lambda now includes this final pair. Under finite twins the next actual firing exists on every selected trajectory for sufficiently large R. Its label u>Z_s, since the source neighbors are Z_s-rough and all old pin conflicts were excluded. At least one neighbor is composite and has a factor at most sqrt(2R+1), so the full wait is at most 2sqrt(2R+1). Its phase need not be HIGH. The prior record has exponent at most .1898.

Separate the histories by the actual label u:

* Large: u>=4R^.309. At its actual firing the necessary congruence and nonnegative height imply h_pre>=(u-3)/2. The idle ticks before the firing pass through first H0=floor(R^.309) at the very same center, with additional gain from the last prescribed landing zero. All previous centers had height O(R^.1898), so this is a genuine new first-height record. If a fixed positive fraction of the selected roots is in this case along unbounded R, there are R^(1-o(1)) distinct actual first-H0 centers. The distinctness uses the original last-landing reverse count (guess compact gain and reverse fixed polynomial pins), not the potentially much larger new firing label. This is a conditional branch, not an unconditional lower at .309.

* Medium: Z_s<u<4R^.309. This is a new actual polynomial label, and it is not any old pin because the final source was explicitly required to be a unit at the old pins. After firing, its displacement u-1 can be accounted for by adding u and its sign to the label tuple rather than charging it to the unknown extra displacement. The exact spatial pin on the original center is one class modulo u. No particular phase or postheight is required in this case.

At least one case has a fixed positive fraction of S_R^+ roots along an unbounded sequence, under finite twins. A medium label can be smaller than the old high p, so it does not guarantee a new macroscopic record. It is a strictly larger label than all of the prescribed t_i.

## 3. Relative terminal comparison after the medium label

Let H=floor(sqrt R/L^B). On a genuine first-H continuation after the medium firing, suppose total gain G from the third landing is at most .6(H-p). The completed-event bound gives final idle at least (H-p)/40-O(1) and therefore both terminal neighbors are H/100-rough. All pre-medium heights and the medium preheight are O(R^.309): full wait at most 2u, starting height O(R^.1898). Hence first-H, if any, is later. Write terminal center as x0-(u-1)-d with d>=0; d may depend arbitrarily on the actual path.

For each lambda, u, firing sign and fixed d, count roots with that terminal pair non-twin. Add the pin u and a composite least-factor pin l in [H/100,sqrt(2R+1)]. The latter is distinct from u and from all earlier pins. The two terminal forms are distinct from the optional quiet source pair x0+-1 as u>Z_s tends to infinity, and from every earlier source form. The same relative local ratio gives O((log L)^2/L^2) times V_lambda^+. The combined pin exponent has upper bound

    .18985+.309+.5=.99885<1.

The constants 4 and subpolynomial compact modulus are absorbed in the strict slack. Use a small fixed upper Selberg root exponent v with 2v<.00115, then a sufficiently small fixed truncation cutoff and sufficiently small c_* in the construction. The summed remainder per original tuple over the u,l pins and polylogarithmically many d has fixed power saving relative to R V_lambda^+/M_lambda. The upper main term per tuple is bounded by its original baseline factor times 1/(ul) times O((log L)^2/L^2). Summing reciprocal primes u in [Z_s,4R^.309] gives a constant depending on eta, since eta>0 is fixed. Summing l gives O_B(log L/L).

Consequently, for arbitrary per-(lambda,u,sign) lists of K<=L^(3-eps) further displacements d, the total non-twin cheap first-H successes from the medium branch are

    O_{J,B,eta}(S_R^+ K (log L)^3/L^3)+o(S_R^+) = o(S_R^+).

This is uniform even when the lists depend on observed trajectories. In particular a fixed positive fraction of the optional quiet population reaching H cheaply through the medium branch with these lists would imply infinitely many twins. No density loss from the compact word is charged twice, and the unknown medium firing gain is indexed by its actual label. The missing result is still a positive cheap continuation and alphabet/concentration bound (or a further contradiction from the large-record branch). The escape in section 1 is not such a result; a high-gain crossing can prevent cheap survival.

## Status

This note uses the verified arithmetic and calendar identities in the earlier three audits and the relative upper in 60acbba0. Exponent and escape constants are elementary substitutions, not a new empirical experiment. No new external theorem is assumed beyond the preceding paper-level results. No independent specialist review, new Lean build, unconditional .309 or .35 first-height lower, M85, or twin proof. Main/core/sibling branches unchanged.
