# A166944: quiet intervals, sparse events and recurring prime pairs

2026-12-08 JST. Independent paper-research checkpoint, based on main
bd180e3de0fe6e12cc3c3ea25d65a985445344eb. Parent tracker: #1.
Goal: prove twin-prime infinitude (preferably infinitely many actual
twin-prime difference records) without requiring every strict record to
be a twin prime. The original formal Target is unchanged. No Lean proof
of the estimates below or of twin infinitude is claimed.

## 1. Exact dynamics and a quiet-window certificate

Let a(1)=2 and for n>=2 let d(n)=gcd(n,a(n-1)) for even n,
gcd(n-2,a(n-1)) for odd n; a(n)=a(n-1)+d(n).
Write D(n)=a(n)-n. For n>=2, D is even and nondecreasing,
n-2<=D(n)<=2n, and D(n)-D(n-1)=d(n)-1.
These bounds and the moving-horizon machinery are in the existing Lean
sources (CanonicalRecord.lean, Lemmas.lean, RecordBarrier.lean,
CanonicalTravel.lean, QuietReturn.lean).

At a state (s,C=D(s)), the first nonunit event after s is the first
tick in the union of the following arithmetic progressions:
* n=0 mod 2p for each prime p|C-1;
* n=p+2 mod 2p for each prime p|C+1.

At that tick use the FULL gcd d, not the smallest eligible prime.
If either C-1 or C+1 is composite and C>=6, a prime divisor
p<=sqrt(C+1) ensures an event in at most 2p ticks. Hence a run
of 2 floor(sqrt(C+1)) consecutive unit increments certifies both
neighbors prime. This is a general plateau version of the quiet-return
idea, without needing to know the location of any preceding record.
The inequality is inclusive because a complete period of length 2p is
covered. In contrast, the existing quiet_return_no_proper_factors
lemma uses a strict inequality on a particular horizon-ending interval.

For a twin plateau C>=6, s<=C+2 by the lower bound on D.
The first future event is at C+3: the first positive even multiple of
C-1 is 2(C-1)>C+3 (for C>=6 even; C=6 also satisfies 10>9),
and the first relevant odd tick is C+3. Then d(C+3)=C+1.
Every prior nonunit d with post-event D<=C has d<=C-1, since
its pre-event D>=2 and D increases by d-1. Thus C+1 is a
strict record. Distinct unbounded twin plateaus imply unbounded actual
twin records even if other records fail Shevelev's conjecture.

For the rest of the contradiction argument assume finitely many twin
primes. Since D(s)>=s-2, all sufficiently late states have at least
one composite neighbor. Every full waiting interval starting at s then
has length w<=2 sqrt(2s+1).

## 2. Weighted dyadic interval and divisor blocks

Let N tend to infinity, I=(N,2N], E=# nonunit events in I. The sum
of d-1 over I is D(2N)-D(N)<=3N+2, and sum of nonunit d is O(N).
On I use f(x)=1/(2 sqrt(2x+1)). Its integral is
(sqrt(4N+1)-sqrt(2N+1))/2 = (c+o(1))sqrt(N),
where c=1-1/sqrt(2)=0.2928932188...
Each full waiting interval contributes at most 1 by monotonicity of f.
The left and right clipped intervals cost O(1) in total: the waiting
bound applies to the most recent event before N for large N, and a
remaining wait from 2N is likewise bounded (or use the plateau at N).
Consequently finite twins imply liminf E/sqrt(N)>=c. The earlier
unweighted pigeonhole criterion liminf E/sqrt(N)<1/4 is weaker.

Let P=P(N) be a positive even integer, P=o(sqrt(N)).
Write K=# events in I whose full d does not divide P.
Between exceptions, D cannot cross its next multiple of P.
Indeed if H is an even multiple of d, a step with current even C<=H
has C'=C+d-1<=H: a crossing would require C congruent to +/-1
mod d within d-2 of H, and the parity excludes it. This is the
existing D_growth_lt_of_common_even_multiple barrier (including the
case starting exactly at a multiple, where it cannot leave via
d|P). Thus the growth within a P-divisor block is <P.
Every complete waiting time ending in a nonunit d satisfies
w<=2d<=3(d-1) (use a prime factor of d in the clock formula).
Such blocks contribute at most 3(P-1)(K+1) ticks in total,
plus harmless clipped boundary terms. Finite twins imply
  (c+o(1))*sqrt(N) <= K + 3P(K+1)/(2 sqrt(2N+1)) + O(1).
In particular liminf K/sqrt(N)<c suffices for infinitude.

## 3. Remove first appearances and composites

Within I classify a d as first or repeat by equality of its full value.
Let R_P be the number of repeated exceptions, counting occurrences
after the first one in I. There are O(sqrt(N)) distinct d values by
the total growth bound, so K<=R_P+O(sqrt(N)). On any subsequence
where R_P=O(sqrt(N)), the low-divisor block contribution is o(sqrt(N))
in the weighted time integral.

For Z=sqrt(N)(log N)^alpha, fixed 0<alpha<1, the number of distinct
prime d<=Z is O(Z/log Z), and the number of ALL events d>Z is
O(N/Z). Both are o(sqrt(N)), so their weighted time is o(sqrt(N)).
For first composite d<=N^(1/3), sum of waiting times is
O(sum_{j<=N^(1/3)} j)=O(N^(2/3)); for larger composite d,
w<=2 sqrt(d) and sum d=O(N) yield O(N^(5/6)).
Therefore liminf R_P/sqrt(N)<c is also sufficient.

More generally, take P divisible by every odd positive integer <=y
where y tends to infinity. Such P may grow as slowly as required:
use twice their LCM, stopping at a prescribed bound. Any composite
exception has d>y, so the TOTAL time of all composite exceptions is
O(N/sqrt(y))=o(N), even for repeated values.

## 4. Short recurrence p,e,p

Put L=log N, Y=sqrt(N)/L^alpha, Z=sqrt(N)*L^alpha, P=O(L^beta).
Consider the sequence of exceptions after deleting P-divisor events.
A prime p in [Y,Z] cannot appear consecutively in this sequence:
the intervening D displacement is p-1+l, 0<=l<P; displacement
must equal u*p+delta, delta in {-2,0,2}, and u is even by parity,
so this is impossible for p>2P+4.

For p,e,p (one intervening exception, e not necessarily prime),
let l1,l2 be the even growth in the two omitted blocks, each <P.
Write sigma=+1 for even firing and -1 for odd firing, so pre-D
is sigma mod the full increment. If delta=sigma_last-sigma_first,
  e = 2+delta-l1-l2 mod p.
The displacement p+e-2+l1+l2 is positive and even, so its
representation u*p+delta has u>=2 even. Hence e>=p-2P.
Also p does not divide e: pre-D of e is sigma_first-1+l1 mod p;
this even integer cannot equal sigma_e=+/-1 modulo p when p>P+4.
For fixed p,e,l1 and two firing signs, CRT places the first pre-D
in one residue class modulo p*e. Pre-D is strictly increasing at
successive events, and on I it is in [N-2,4N].
If e<=Z, the number of p candidates is O(sqrt(N)*L^(alpha-1)).
For each p, possible e are O(P*L^(2alpha)) by the congruence and
range; l1 has O(P) choices; each CRT progression has
O(1+N/Y^2)=O(L^(2alpha)) representatives since e>=Y/2 eventually.
A given first occurrence determines the actual next two exceptions.
The count is O(sqrt(N)*L^(5alpha+2beta-1)).
If e>Z, charge to that middle event (one triple per middle event),
giving O(N/Z). At alpha=beta=1/8 both bounds are
O(sqrt(N)/L^(1/8)). These are paper-level unconditional estimates.

Let R count repeat prime exceptions in [Y,Z] with >=2 intervening
exceptions since their preceding same-value occurrence in I. Let S
be the sum of repeated prime exception values below Y, with
multiplicity. The first prime occurrences, composites, large prime
events and short repeats have negligible time by the above estimates.
Every remaining small prime wait is <=2p. Thus finite twins imply
  c <= R/sqrt(N) + S/(sqrt(2)*N)
       + 3P(K+1)/(2 sqrt(2)*N) + o(1)
for alpha=beta=1/8 and P including all odds up to y->infinity.
A strict liminf below c is sufficient for infinitely many actual
twin-prime records. This is still OPEN as an estimate on the orbit.

## 5. Recurring ordered pairs

Now take alpha=beta=1/64, gamma=3/8,
H=sqrt(N)*L^gamma (general exponents in the argument below).
Count pairs (p,q) of distinct prime exceptions, both in [Y,Z],
ADJACENT in the full exception sequence, with the same ordered pair
appearing again at pre-D displacement 0<Delta<=H. The interior
between the two pairs can be arbitrary. Count all ordered choices of
earlier and later pair occurrence within this displacement, not just
consecutive pair returns.

If l1,l2<P are the low-block growths between p and q in each pair,
and eps1,eps2 in {-2,0,2} are the firing sign differences,
  Delta = u*p+eps1,
  Delta+l2-l1 = v*q+eps2,
  |u*p-v*q| <= P+4.
Both u,v are positive even integers, since displacement is positive
and the intervening p and q events force displacement >2 (for q
use the displacement between the q occurrences).
They are O(L^(alpha+gamma)). For fixed p,u,v, the inequality
allows O(P+1) integer q. For each p,q,l1, and two first firing
signs, first pre-D is fixed modulo p*q by CRT (p and q distinct).
There are O(L^(2alpha)) positions in the dyadic D range.
For fixed earlier occurrence, u and eps1 specify at most one later
pre-D, and hence at most one later occurrence. Counting the bounded
sign options and l1<P gives the bound on all such pair returns:
  J_H = O(sqrt(N)*L^(5alpha+2beta+2gamma-1)).
At the displayed exponents this is O(sqrt(N)/L^(9/64)).
No use of the finite-twins assumption is made.

Partition the pre-D range into bins of width H. Let B_j count
distinct band primes present as exception labels in bin j.
Count only adjacent band-prime pairs with both events in the same
bin. If m_{j,p,q} such pairs occur, m-1<=choose(m,2) and every
pair of occurrences contributes to J_H. Therefore
  A_within <= sum_j B_j^2 + J_H.
There are O(N/H+1) bins; at most one adjacent pair crosses each
boundary, contributing O(N/H+1)=o(sqrt(N)). Hence the total
number A of adjacent band-prime pairs is o(sqrt(N)) if
max_j B_j=o(L^(3/16)); the weaker sum_j B_j^2=o(sqrt(N)) suffices.
This does NOT bound all band repeats: small/composite exceptions may
separate them, and adjacent band labels may keep changing partners.
There is no established implication from A=o(sqrt(N)) to the
sufficient condition in section 4. In particular the isolated
p,q,r,p pattern remains open. The local diversity estimate is itself
open; no claim that few labels must occur in each bin.

## 6. Reproducibility and remaining tasks

Run: node audit.mjs
No package dependencies. The script uses exact BigInt arithmetic,
deterministic Miller-Rabin bases for <2^64, Pollard rho and verified
factor reconstruction, computes the first eligible tick and full gcd.
The literal recurrence is independently evaluated for n<=100000.
The committed results.json is the exact output of the same function
executed in the ChatGPT ECMAScript runtime on 2026-12-08.
Canonical events through 2*10^15 (excluding n=2): 3248.
Literal comparison: 102 matching events. Seven dyadic count rows
match the earlier conversation. The separate deterministic stress
test uses 2000 arbitrary (s,C) initial states with C even and
100 events each. These are NOT canonical A166944 histories.
It checks low-block growth, short recurrence conditions, and
all nearby repeated pair congruences in the indicated bands.
The earlier chat's arbitrary-state samples did not have recoverable
source or random seeds. The new fixed-seed sample replaces them as
reproducible evidence, not as a claim to reproduce their exact counts.

Next mathematical steps:
1. Control the time contribution of small repeated prime exceptions
   and the population of intervening exceptions, without assuming
   an unproved uniform label distribution.
2. Bound isolated longer returns with changing ordered pairs (p,q,r,p
   and beyond) using the actual index clocks and pre-D conditions.
3. Alternatively establish the weighted liminf criterion in section 4
   or the simpler one in sections 2–3 on the original recurrence.
4. Formalize verified reductions in Lean without weakening the
   existing original Target; twin infinitude is a separate target.

Status: paper derivations and reproducible finite arithmetic checks,
not Lean-checked new theorems. No proof of twin-prime infinitude or
the original record conjecture. No literature-priority claim.
