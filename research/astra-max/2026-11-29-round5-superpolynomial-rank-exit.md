# Growth of the actual first-use rank through separated prime ranges

2026-11-29 JST, Issue #10. Continue ac3d21233d289d4a53da3b9db2cc5186f4c2f0ee. Paper deduction on the original plus HIGH roots. All logarithms are natural.

## 1. A lower on actual roots

Let L=log R, l=log L, K=ceil((log l)^2). Fix 0<a<b<b'<b''<1. Put Delta=sqrt(log K), n=floor((b-a)l/Delta), and
    D0=K^floor(n/2),     T0=ceil(exp(L^b')).
Then, except for o(R/L²) roots, the same original HIGH trajectory actually first exceeds D0 by T0 suffix ticks. At this exit its gain and its distinct prime product remain R^o(1), and all heights in this prefix are r+R^o(1). In particular log D0/l tends to infinity. This excludes every fixed power L^sigma at any first height polynomially above the source. It does not depend on the Round 4 two-large-visit reduction or on a non-twin assumption. For example take (a,b,b',b'')=(.10,.20,.25,.30).

Define cutoffs by log log z_i = a l+i Delta for i=0,...,n, with inequalities on primes interpreted at real cutoffs. Write z=z_i, b1=z_(i+1), y=exp(sqrt(log z * log b1)). Thus (log z/log y)^2=exp(-Delta). All raw relative errors below are uniform in i. For lower statements the inherited source density is used only after exceptional roots have been counted absolutely.

Suppose a trajectory has not exceeded D0 by T0. It has at most floor(n/2) distinct new macro primes, since each costs a factor at least K. At least half of the n disjoint prime intervals (z_i,z_(i+1)] are empty on that trajectory up to the indicated time. We bound for each i the number of roots in this event that omit the interval. A prime r was present at the anchor, but is spatially ineligible before the first crossing: while all actual new labels are <=z, QP<=Q z^n=exp(O(l L^b))=o(r). Repeated labels do not circumvent the wall.

If a prime p>b1 actually fires by T0, consider its FIRST such firing. Prior to it every label is <=z, and the last precenter has a charged original rank because the new p fires while D<=D0. If its full wait is <=2y, use the clock-divisor deletion. Per r, for each previous code and extra site index the arrival height and gain are known. There are O(y L) possible (wait, divisor) incidences, with reciprocal prime sum O(y L/b1); odd clock integers never vanish. Real heights here are polynomial and infeasible descriptions can be discarded. Each candidate imposes one new spatial residue on v. The raw previous code and extra-index harmonic weight is exp(O(l^3)): lengths <=n, rank lists via exponent 2 with log D0=O(l²), and each previous fresh-prime reciprocal factor O(l), as in Round 4. Counting +1's separately uses at most z^n exp(O(l^3)) raw prior descriptions per r and O(y L) possibilities each. All sums of CRT errors are R^(.2856+o(1)). The main term is at most R exp(O(l^3)) y L/b1=o(R/L^A) for each fixed A, uniformly. This rules out a *fast* crossing. If its wait is >2y, the precenter is y-rough on both sides. It is the first terminal trap of the restricted <=z evolution, since an eligible restricted prime would fire within 2z. All earlier moves are exactly those of this restricted dynamics.

If no prime >b1 fires by T0, all completed gains are <Qz^n. Total completed waits are <=3Qz^n. The remaining idle has duration at least T0-3Qz^n>2y, so the same uniquely determined restricted trap and rough pair occur. In both cases apply the disjoint-cylinder estimate of the preceding note to descriptions up to that trap. Old forms rough polynomially, new forms rough to y. The per-interval bound is
    O((R/L²) exp(-Delta)) + o(R/L^3).
No lower is inferred from independence along an orbit. On summing over the intervals, each nonexiting root was counted at least n/2 times. Divide by n/2, rather than taking a union bound over gaps. This proves an exceptional proportion tending to zero.

## 2. Control of the crossing jump and composition

Before the D0 exit and up to T0, delete the first paid fresh label >V1=exp(2L^b'). For any such firing the full wait is <=T0 and all prior labels <=V1. The preceding clock argument now gives a factor T0 L/V1 on the raw reciprocal mass exp(O(l^3)). The +1 cost is R^(.2856+o(1)) since V1^n=R^o(1). The original r is excluded by the wall. The pre-exit displacement is therefore <U=Q V1^n, the elapsed time <=T0, and all these quantities are subpower. The rank of the actual violating firing might be beyond budget. Sum directly over integers g<=U and positive elapsed w<=T0 at the firing tick, without encoding that rank. A putative p>V2=exp(L^b'') divides 2r+2w-g+1 or 2r+2w-g-5. Its independent spatial pin gives O(R/(rp)+1) per (r,g,w,p); p=O(r) and r*p=o(R), so +1 is absorbed. The total is O(R U T0 L/V2)=o(R/L²). Thus the crossing landing has gain at most U+V2, product at most V1^n V2 and height r+R^o(1).

The Round 4 real macro-depth stop and the polynomial time/gain stop of the earlier transport note can be applied on the same roots by a union of their exceptional sets. This rank exit occurs before the polynomial stop. It is a lower for actual first-use rank on a density-scale source, not a lower for the highest height. Subsequent notes pursue real idle intervals and a single-root alternative without a rank cutoff.

## 3. Scope of the obstruction

A fixed sigma in the interval [2,2+xi) no longer offers a density-scale escape for any fixed xi in (0,1). At the above subpower exit the entire HIGH suffix has stayed within r+R^o(1). All pilot and near-square heights in the brief are larger than the original pre-HIGH maximum and this prefix. This eliminates the proposed rank-bounded density route; it does not bound high-rank first-height paths or rule out isolated low-complexity witnesses. No new formal verification or expert review.
