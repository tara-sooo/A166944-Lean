# Phase-selected .35 pilot and improved HIGH starting range

2026-11-29 JST, Issue #10. Base 84da685825792f140de4a75819bd935fdcb379b7. This is an intermediate checkpoint within the requested continued multi-stage research, not a proof of transport from the earlier .2855 HIGH cohort. Reuse the reverse Buchstab upper savings and phase-selected bilateral identity to obtain a stronger alternative at target exponent .35, and insert its moving branch into the existing actual stopped-connector and factorial-moment theorems.

## 1. Certified source alternative at .35

Write L=log R, Pi_R=2 C_2 R/L^2, n=A-1, m=A+1, U_a={P^->=R^a}. For each side use its own correct first HIGH cofactor phase (plus v=3 mod4, minus u=1 mod4). Accept either P^->=4R^b or P^->=4R^c with correct phase; c<b. For c>.3 and b>=.35, the accepted numbers consist of prime rows, unconditionally accepted P2 rows with least exponent >=b, and half the intermediate P2 and P3 rows in the phase-selected range. The long cofactor is restricted modulo4, not the short SW variable. This is exactly the phase acceptance and bilateral inequality of 2026-11-29-min-negative-product-variable-buchstab-and-direct-high.md and 2026-11-29-min-negative-reverse-buchstab-and-double-composite-terminal.md, with a different target b.

Use a=.215, dU=.5999, cap=3a-.0001, and the same ordinary lower weights, three independent pinned placements, variable Buchstab lower, reverse Buchstab upper, prime-source subtraction, and P2/P3/P4 upper savings. In the notation of the executable certificate the lower is

    P = primeLower(a) + semiImp(b,.5,a,false)
        + (semiImp(c,b,a,true)+triImp(c,a,true))/2,
    J = (M3(c)+M2(b))/2,
    C >= P - 2*(M(a)-J)/dU + triNew(a,c,cap)
         + semiNew(a,c,cap)+semiNew(c,b,cap)/2+quadNew(a,cap).

The last half-saving is only for rejected P2 phase rows. No extra saving is claimed for half-rejected P3 rows. M2(t)=1+log((1-t)/t), M3 includes the ordered P3 factor simplex, and M(a) is the Buchstab bare density. All preceding analytic hypotheses and review obligations are inherited. Neither an unproved independence of the two sides nor a phase restriction of the short Siegel-Walfisz sequence is used.

The exact integer/outward-log certificate gives:

| b | c | pre-error lower/Pi_R | usable |
|---|---|---|---|
| .35 | .300 | .3786820569 | .37 |
| .35 | .310 | .2265077867 | .22 |
| .35 | .320 | .0863164829 | .085 |
| .35 | .325 | .0205987480 | .020 |
| .35 | .326 | .0078062893 | .0075 |
| .35 | .3265 | .0014540377 | .0014 |
| .36 | .310 | .1113832142 | .110 |
| .36 | .315 | .0398284580 | .039 |
| .38 | .300 | .0375158879 | .037 |

The .35/.3265 certificate gives, after deleting the negligible near-tie exceptions as in the earlier phase-selected argument, at least .0013 Pi_R canonical roots whose first H=floor(R^.35) is stationary OR whose first actual moving event before H is HIGH with label p>=4R^.3265. Indeed the least factors of both neighbors have the accepted phase unless already above the harmless cutoff 4R^.35. Delete cases of two same-side least competitors within a fixed constant ratio, using the thin factor-exponent strip bound of the earlier proof. The actual earliest eligible label, if any before H, then has the proper HIGH phase. This is an actual dichotomy, not a lower on the number of moving roots alone. On the moving branch the label p is at most 2H/3+O(1), and h0=p or p+3. A sufficiently narrow top exponent strip can also be deleted with loss at most .0001 Pi_R, by the ordinary rough-opposite upper sieve on P2 source rows near .35. Therefore at least .0006 Pi_R stationary roots, or at least .0006 Pi_R actual HIGH roots with p between R^.3265 and R^(.35-eta) for some fixed eta>0, occurs in each sufficiently large slab (thresholds with strict slack can be reduced arbitrarily). On the moving branch select one sign at cost at most a factor 2.

The highest independently supplied stationary cutoff in the preceding notes remains .3381. The new alternative substantially reduces the fixed exponent gap on its moving branch, but does not by itself reach .35. In particular it is not a proof of transport from the pre-existing .2855 cohort.

## 2. Actual continuation of the new starting population

On the moving branch, u and ru-2s are R^.3265-rough and all conditions of the earlier polynomial stopped HIGH connector theorem (2026-11-28, base 3d2b22d8) hold. Here r=p, A=ru-s, x0=A-r+1=r(u-1)+c_s, h0=r+b_s. Choose fixed t=.105, delta=.110. Then delta+2t=.320<.3265, and 0<t<delta. With T=floor(R^t), D=floor(R^delta), delete only o(R/L^2) anchors for shell overflow and physical near pairs. The true remaining connectors either survive T elapsed ticks at height (1+o(1))r, or attain suffix gain >=D first, while still at that relative height scale. All retained physical states are disjoint across roots. In the gain branch the large-label horizontal cut-clock flux is Omega(R D/L^2). A second choice t=.080, delta=.150 supplies a larger gain scale if needed. Neither alternative guarantees a positive fraction of time stops or a new height record. The previous common quadratic-log actual prefix can be retained inside both variants. The fixed-parameter second factorial moment theorem of 84da6858 is also valid, since 2c<1 for the new upper anchor exponent c=.35-eta; k=3 is not uniformly available for this wider band. Thus a first-.35 root lower in a displacement alphabet of O(L^2) with rough endpoints would transfer to distinct first-.35 sites. This supplies the exact next transport setup without assuming independence of the outgoing states.

## 3. Static correction at the pilot exponent

For C_b={P^->=4R^b}, E=U_a-C_b, the earlier exact correction identity is C_b(n)C_b(m)=C_b(n)U_a(m)-E(m)U_a(n)+E(n)E(m). Recompute the upper-minus-lower gap using the reverse Buchstab savings at b=.35. With a=.215 the gap is <=.2778753039 Pi_R before arbitrarily small fixed errors; with a=.22 the gap is <=.2767231465 Pi_R. Hence an actual bilateral rejected-square lower >=.278 Pi_R in the latter range R^.22<=P^-(n),P^-(m)<4R^.35 would suffice to prove a stationary first-.35 density lower. The earlier .4 requirement was about 1.455 Pi_R for a=.208; these are different squares and thresholds, not an inference that one lower implies the other. No such .22 rejected-square lower is proved here.

## 4. Certificate and external-source scope

Executable research/lean/negative_min_phase_selected_035_audit.mjs at fd7f20a6f7b42078bc62bd7ba8b11584993acbce, blob fba397462dfaaaf8b296fab232f4a7ff7894d138, exact branch and pinned readback verified. Executed final assertions: 2911 upper row evaluations, 153 strict wins, 1521 lower row calls, 904220 positive lower-pin cells, 2961271 strict capacity checks, 23574 quad cells, 273568 log arguments. Inherits the 1/2100000 grid, 10^25 integer fixed point, outward atanh tail, and Buchstab enclosure. Numerical assertions certify arithmetic coefficients, not the independent validity of the source distribution estimates.

Rechecked Lichtman arXiv:2109.02851v2 §§2–5 and Wu 2004, Chen's double sieve, pp224–225,252,254 in the original sources. No transfer of modified/triply well-factorable upper weights to ordinary lower weights. Wu's Goldbach H,h functions and the twin upper argument are not taken as a shifted arbitrary-product lower sieve. No new analytic distribution theorem invoked in this checkpoint. No Lean compile or independent specialist verification; main, core and sibling branches unchanged. Continue toward the actual root lower or a stronger joint lower rather than treating this checkpoint as completion.
