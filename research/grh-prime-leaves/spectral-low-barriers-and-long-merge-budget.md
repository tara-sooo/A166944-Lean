# GRH lane VII — CRT spectral low barriers and a long-range first-merger budget
2026-12-01 JST. Paper derivations, not Lean-checked, no literature novelty claim or proof of twin infinitude. Independent conditional branch. Continues lane V (284e7f253552850aec784234e4f22ba8f6c2f5bb) and lane VI (8f55d5ad44780a3033df671f308df760f1ff0d68). The main structural argument below is deterministic plus elementary sieve/Fourier estimates; GRH is used freely to transfer it to the actual prime-tag population and invoke the previous forced merger lower bound.

## 1. Many simultaneous low-label barriers
Clock reset on positive multiples B of 6: q=p(B)=min(lpf(B-1),lpf(B+1)), d(q)=q-1 if q=1 mod6 and q+1 if q=5 mod6. F(B)=B-d(q). For cut t in 6Z an edge crosses iff F(B)<t<=B. A cut divisible by 6q cannot be crossed by a label-q edge: write B=t+s, s a multiple of 6, 0<=s<d(q); q|B±1 would force s=±1 mod q, impossible in this range by q mod6. This includes low twin-to-zero edges when q is small, though the main argument uses only the positive forest.
Let U tend to infinity, Y=sqrt(U), A=prod_{p<=Y}p, P=prod_{p<=U}p, T=P/A. At a cut t=A n, labels q<=Y cannot cross. For each prime Y<q<=U, define bad residues n mod q: there is a multiple of 6, 0<=s<d(q), with (s-1,A)=(s+1,A)=1 and A n+s=±1 mod q. All possible crossings by q are included, because q is the least label and t is divisible by A. The number of such s is O(q/log^2 Y), uniformly q>=Y: apply a fixed dimension-two upper fundamental lemma on the multiple-of-six lattice interval with sieve cutoff Y^c, level q^a for sufficiently small fixed a,c, using q>=Y; error O(q^a log q) is absorbed. Each s creates at most two bad residues. Denote their fraction by eps_q<=C/log^2 Y, so eps_q<1/2 for large U. Let g_q be the indicator of the complement. The CRT product
    G(n)=prod_{Y<q<=U} g_q(n mod q)
is periodic modulo T and G(n)=1 certifies that NO edge with label <=U crosses t=A n. It is sufficient, not claimed necessary. Each factor has mean 1-eps_q and t=0 mod q is always safe. Its density on Z/TZ is mu=prod(1-eps_q)>0.

## 2. Spectral concentration of the barrier count
Normalize f=G/mu. With the normalized additive Fourier transform on Z/TZ and exact character conductor d|T, CRT factorization and Parseval give
    sum_{chi: cond(chi)=d} |fhat(chi)|^2
       = prod_{q|d} eps_q/(1-eps_q).
Indeed at each q the local normalized indicator has mean 1 and mean square 1/(1-eps_q), so the sum over nontrivial local characters is eps_q/(1-eps_q). The trivial component is 1.
Put tau=1/log U. Thus the conductor-weighted spectral moment is
    sum_chi cond(chi)^tau |fhat(chi)|^2
       = prod_q (1+q^tau eps_q/(1-eps_q))
       <= exp(C1 U/log^3 U),
using q^tau<=e, pi(U)<<U/log U and log Y=(log U)/2. This inequality also bounds the unweighted spectral energy.
For integer M>=1 define window average W_M(n)=M^-1 sum_{j=0}^{M-1}f(n+j). Its uniform mean is 1. A character of exact conductor d>1 has frequency a/d with (a,d)=1. The normalized geometric sum over M consecutive n has magnitude <=min(1,d/(2M)) by the sine bound (a looser d/M suffices). Split variance by d<=sqrt M and d>sqrt M:
    E_n |W_M(n)-1|^2
       <= (M^-1 + M^(-tau/2)) exp(C1 U/log^3 U).
Choose M=ceil exp(C2 U/log^2 U) for sufficiently large fixed C2>2C1. Then
    Pr_n(window of M consecutive n has no barrier) <= Var(W_M)
        <= exp(-c1 U/log^3 U)=:delta_U
for some fixed c1>0. This proves short-window barrier existence for almost all starts in the full CRT period, not a claim for every start.
Set R=A M (in physical B units). Since log A=O(sqrt U),
    R=exp(O(U/log^2 U)).
When U=rho log X, P=X^(rho+o(1)) but R=X^o(1). The spectral argument compresses the relevant typical low-run displacement far below the full period P.

## 3. Uniform deterministic bound for all actual long paths
Declare an integer x bad if there is no certified barrier t in (x-R,x]. This bad set is P-periodic. Its fraction in a period is at most delta_U: for each x the A-multiples in that window correspond to exactly M consecutive n, and as x runs modulo P the starting n is uniformly repeated A times. For ANY integer interval of length D the number of bad points is <=delta_U D+P (full periods plus one remainder; endpoint conventions can harmlessly add O(1)).
Take a finite actual decreasing path from B to S>0 with D=B-S, h events with q>U, and sum D_hi of their physical step lengths. Its maximal low-label runs number <=h+1. A low run of span [v,u] from u down to v cannot cross a certified barrier in (v,u]. Every integer x in (v+R,u] is therefore bad. Distinct low runs have disjoint interiors. Consequently, summing low displacement gives
    D-D_hi <= (h+1)R + delta_U D + P,
or
    sum_{high events}(d(q)+R) >= (1-delta_U)D - R-P.       (1)
This is an exact uniform path inequality given the certified periodic bad-set density. No probabilistic reset after merges. If every high label <=V, then
    h >= ((1-delta_U)D-R-P)/(V+1+R).
This is useful even for polynomial path lengths; it does not bound high-label occurrence.

## 4. GRH transfer to arbitrary-length low runs along real prime tags
Use lane V prescribed population C_q with subexponential z=exp(log^theta X), 1/2<theta<1, first prime q in [z^a,z^b], 0<a<b<=1, all five initial forms rough except q in B+1, B-1 prime. Set U=rho log X, any fixed 0<rho<1. Admissible phase set A_ph modulo P has density as order 1/(log U)^5 (do not confuse A_ph with the small primorial A). Lane V Fourier sieve yields uniformly for arbitrary phase indicators f in [0,1] the weighted count = (1+o(1)) phase Euler main + additive O(X^(1/2+rho/2+eta+o(1))) with eta<(1-rho)/2. After normalization the additive error is X^(-c2+o(1)) for a fixed c2>0. Main mass of bad phases, even after any fixed translation, is at most O(delta_U (log U)^5) fraction of the admissible phases. Thus the actual tag starting point after its first q firing has probability <=O(delta_U log^5 U)+X^(-c2+o(1)) of having no barrier in the preceding R interval. Its subsequent entire maximal <=U run has displacement <=R except for this fraction, not merely for a bounded number of low events.
For a stronger simultaneous statement, choose K0=floor exp(c1 U/(2 log^3 U)). For initial B, ask for one certified barrier in each of K0 adjacent grid windows (B-jR,B-(j-1)R], j=1..K0. Each condition is a phase translate of the same bad set. By the union bound and the previous GRH estimate (uniform in translation), the failure fraction is <=K0*(O(delta_U log^5 U)+X^(-c2+o(1)))=o(1), uniformly q. On the surviving 1-o(1) of real tags, EVERY low run wholly in the covered spatial corridor of length K0 R has span at most 2R (two adjacent grid windows contain barriers). This is simultaneous over all possible later histories, no counting of them. For a path still in that corridor, each macro step with high q<=R and its low repair has length <=3R; inductively the first floor(K0/4) such macro steps fit the corridor, or an actual high label >R occurs earlier. There is no proof that this latter event is rare over K0 stages. The point is to remove low-run drift as the obstruction to arbitrary history length.

## 5. Apply (1) to the previously forced first mergers
Assume finitely many twins and use the genuine subexponential-q population from lane V in [3X/2,2X], retaining full leaves and the corridor-good tags. Its size N as order X/(log X (log z)^4) remains unchanged up to 1-o(1). At a positive fraction of cuts t in [X,5X/4], lane V forces >>N^2 log^3 X/sqrt X ordered distinct pairs whose first merge is >=t and whose initial separation is >=D0=c sqrt X (log X)^(2+theta). (The local rough upper O(R'/log^5 z) yields this separation after deleting near pairs.) The higher seed has premerge displacement at least D0.
Choose now fixed rho<1/2 so P=o(D0). Then (1) forces its high-event budget sum(d(q)+R) >=(1-o(1))D0, or more precisely >=(1-o(1)) times its entire premerge displacement. For any fixed 0<kappa<1/2, either that higher path has >=X^kappa high events before the first merge, or some high label >=c' X^(1/2-kappa)(log X)^(2+theta) occurs before that merge (for sufficiently large X; R=X^o(1), and the sum bound divided by h gives the assertion). The latter label is necessarily a RENEWED one, since prescribed first q<=z=X^o(1). This is stronger than the earlier >=log^3 X individual-event consequence: it explicitly removes long low runs from the explanation and requires either polynomially many high firings or a polynomially large renewal.
There is also a distinct-prime-support constraint. If the high labels on a path all belong to a finite set S, no edge of that path crosses any multiple of P prod_{q in S}q: every used label divides the modulus, and it is divisible by 6. Hence any such path has displacement strictly less than this period (for positive integral endpoints). On the higher premerge path,
    prod_{q in S}q > D0/P = X^(1/2-rho+o(1)).
If all high q<=exp((log X)^xi) with fixed xi<1, the number of DISTINCT high primes must be at least (1/2-rho+o(1)) (log X)^(1-xi). Repetition alone cannot produce the required long merger. This is a genuine restriction on the conductor of the first-merger history.
These facts are fed into the restricted bilinear merger problem in the companion lane VIII note. They do not provide its required upper bound. In particular the high renewal law of lane V controls fixed-depth, not the polynomially many events now required by the finite-twin alternative.

## 6. Verification
[low-barrier-spectral-audit.mjs](low-barrier-spectral-audit.mjs), commit 16007c16e6b1e0a978bf3c8a651a906c7b4d040c, blob e5c34bd123bee6439caf43cbc34551d724c7877f, exact remote readback. Run node research/grh-prime-leaves/low-barrier-spectral-audit.mjs. Executed in chat ECMAScript runtime, not Node/Lean. Tests U=13,17,19,23,29 with Y=5,7,7,11,13 respectively, all CRT phases, exact crossing-pin checks, independent actual SPF forest on 6Z up to 1M, numerical Parseval/conductor variance agreement to stated tolerance. All passed. Observed window-empty fractions zero for chosen finite M=20,50,100,150,300; this is not an asymptotic verification. Largest CRT quotient tested 215441. The finite parameters are for identities, not the asymptotic Y=sqrt U or the large constants in R. Source inputs: fixed-dimensional fundamental lemma and GRH Fourier transfer as in lane I and lane V, especially Kevin Ford, Sieve Methods (Spring 2023), Thm 3.6, https://ford126.web.illinois.edu/sieve2023.pdf (previously inspected); no new literature-priority claim. All unconditional lanes unchanged.
