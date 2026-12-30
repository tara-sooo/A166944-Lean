# A genuine higher rough threshold for the original global signed sum

Use the same R124 R, W'', P/A partner weights, both orientations, H=Pi_2 x/L and the original Dcal of squarefree x^delta-rough parents, delta=1/3650. Set h=.001 and let D_h be the squarefree parent set with P^->x^h. The directly sifted comparison in two-tag-union-signed-deletion.md also implies

    limsup_x |sum_(Dcal minus D_h) W''|/H < .001725.        (1)

Indeed every parent in this difference contains at least one prime r<=x^h<x^v. If a squarefree parent has degree two with such an r, the high Vaughan term is exactly zero by R121 §2, including its largest-prime case. If a parent of larger degree fails the largest-prime gate, its complement of the largest prime is squarefree composite and its Lambda vanishes. The same observation for a degree-two parent with one small prime gives a complement <=x^v, so that complement's high Lambda also vanishes. An actual parent prime in the dyad cannot lie in the difference. Hence on the difference B=-T1+T2 exactly, as used in the two-tag union comparison. The full auxiliary short score Phi equals W'' there. The indicator is just S_delta-S_h after the same squareful deletion, with **no singleton subtraction**. The two no-pin principal T1 constants cancel; the two independent actual comparison allowances from the companion budget are <1e-40 and .001724358783. This proves (1).

The same no-pin proof can take another fixed h'>delta with h'<v; its explicit allowance is the displayed no-pin expression in the companion §5 with z=h'. As the level ratio .0099/h' decreases, the high-range linear-sieve error rises. For example, with the same worst-modulus caps and no further optimization, the allowances at h'=.0011 and .0012 are below .035 and .387 H respectively, and at .0013 exceed 2.7 H. These are limitations of this numerical cap, not obstructions to a stronger actual estimate. We retain h=.001 and do not make the rough threshold vary with x.

## 1. The new shorter absolute-degree tail

On D_h all the original subset expansions and absolute-value Fourier estimates of R122/R123/R124 remain valid with the prime-slot lower limit increased from delta to h. No weights or correction definitions on individual parents change. Keep the partner multiplier 4.11 and the original eta=1/1540000000, w0=.01 for the smoothed subset test. Set

    nu_h(dt)=1_(t>=h) e^(-5t) dt/t,
    h_nu=4.728.

The mass of nu_h is less than h_nu. In fact after the substitution s=5t its integral is E1(.005)<=log 200-gamma+.005, by the usual alternating expansion at .005. The finite bound H_1000-log1001<gamma gives gamma>.576, and log 200-.576+.005<4.728. The script verifies these rational inequalities.

For zeta=h|xi|, the R122 §3 Fourier bounds on B0(zeta)=int |1-exp(i xi t)| dnu_h(t) give

    B0(zeta)<=min(zeta/(5h), 4(h_nu+1/2)/3.14).

Use the first for zeta<=.01, where its endpoint is 2. For all remaining frequencies the second constant B_* suffices. The smoothed Fourier integral's weight has total

    int_.01^infty min(1, 2h/(eta zeta)) dzeta/zeta
       = log(2h/(eta*.01))+1 <21.

Use the original boundary strip error eta n(2h_nu)^(n-1)/w0, since the sharp cutoff comparison requires only t dnu<=dt and the mass bound. The same e^5<149 factor is paid once over the whole reciprocal integral. A conservative absolute integrated factor is thus

    D_n = 2*4.11*149/n! *
          [ (2^n/n+21 B_*^n)/3.14
                         + eta n(2h_nu)^(n-1)/w0 ].

Let T(j)=sum_(n>=j) D_n. The identical combinatorial distinction of unmarked/one-, pair- and triple-mark slots relative to the log-weighted distinguishing prime in R122/R123/R124 gives the tail for degree >J of W'' on D_h:

    2 T(J)+2 h_nu T(J-1)
     +5(h_nu T(J-1)+h_nu^2 T(J-2))
     +36(h_nu^2 T(J-2)/2+h_nu^3 T(J-3)/3).

All threshold comparisons and factorials are the old ones; only the mass of an unspecified prime slot and its Fourier integral differ. The ratio D_(n+1)/D_n<=2h_nu/n allows an outward geometric remainder after index 59. This calculation deliberately replaces the old many frequency bins by a single conservative cap.

The exact rational outcomes in units H are

    J=35  .012021896674
    J=36  .002406459718
    J=37  .000468082405
    J=38  .000088566896
    J=39  .000016320138.

In particular combining (1), the original R124 small-factor/repeated-prime signed comparison (cost <2e-17 H plus o(H)), and the J=37 tail gives the genuine all-domain comparison

    limsup_x | R - sum_(D_h, Omega<=37) W'' |/H
                       <= .002193082405 < .002194.          (2)

This is a reduction of the total rough score from degree 41 to 37, with a small explicit allowance; it does not assume extra sign cancellation at the newly omitted degrees.

## 2. Preserve the correctly restricted pinned contribution

The new rough cutoff deletes the original Pcal rows with smallest prime <=x^h as well as all other rows with such primes. Their old favorable I cannot be added again. Let Pcal_h consist of Pcal rows with smallest prime >x^h. They lie in D_h. The exact same per-strip positive lower and adverse upper calculation of R124 moments.md, §1-5 applies when restricting the selected pin primes to this range. There is no change of geometry or density: R124 §5 explicitly proves uniformity after selection of any subset of the pins.

We replay its original rational strip formula (cutoffs and weights unchanged), starting at .001 instead of 1/3650. The companion script first replays the original 319 strips, confirming the lower 5.147008648520 H, then evaluates the 316 retained strips. The net K-C5-C6 lower on Pcal_h is

    liminf (K_h - C5_h - C6_h)/H >= 3.784859056717.

In particular the restricted favorable contribution I_h=-sum_(Pcal_h) W'' is >=3.78485H in the liminf, without adding any part of the earlier separate I0 term. The original formula's negative P-only and higher-degree contributions may only improve this; none is used here. The retained pin lower is not inferred by scaling the old mass in proportion to logarithmic length.

Therefore with

    O_{h,37} = sum_(D_h outside Pcal_h, Omega<=37) W'' - Q_AA

the same exact identity of R124 gives

    Q_PP/H = beta - O_{h,37}/H + I_h/H - error_h/H + o(1),
    beta=2(1-log(33/16)), limsup |error_h|/H<.002194.

For instance, an independently established upper
O_{h,37}/H<=4.33 on an unbounded sequence would suffice for a positive twin lower, with strict slack .552162+3.78485-.002194-4.33>.0048. **We have not proved that upper.** The present result instead transfers the original full arithmetic comparison to a genuinely smaller rough population and shorter degree tail. It is a distinct option from deleting only the two-tag union, which preserves all Pcal but keeps the smaller original threshold for surviving parents. One must not add the improvements of both options to the same unchanged outside score.

Replay:

    python higher-rough-threshold-tail-budget.py

The analytic input is the same actual P/A short-divisor distribution, R124 pin-strip estimates and R122/R123/R124 Fourier/sieve bounds. The new finite arithmetic bounds are checked by rational Python, not an independent Lean formalization of these analytic inputs.
