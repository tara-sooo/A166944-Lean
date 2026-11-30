# Reverse certificates and repeated-label CRT obstruction

2026-11-30 JST. Independent direct-zero lane. Paper proofs and C++ finite checks, no Lean verification or proof of twin infinitude.

## Arithmetic coordinates

At a firing q, write y=x-q+1 for the landing and epsilon=0 for even arrival t, 2 for odd arrival. Then (y,t)=(0,0) mod 2q in the even case and (2,q+2) mod 2q in the odd case. Thus C=t-y is 0 mod 2q or q mod 2q respectively; it strictly increases by tau+q-1 between firings, where tau is the waiting time. Repeated q landings differ spatially by 0 or +/-2 mod 2q, and q divides spatial displacement plus elapsed time.

For canonical birth at A and cutoff p=p(A)>=11, the first firing is uniquely p. Write A+1=kp (even gate) or A-1=kp (odd gate), k odd. With H=t+y/2 after firing, H is the least available value > (7-p)/2. In the even case H belongs to p*((k-1)/2+2Z) and hence is 0 or p; in the odd case H belongs to 3+p*((k+1)/2+2Z) and hence is 3 or p+3. If A+1>=p^2, first landing y>=p^2-p. Thus the remaining task can start from these four birth heights and the corresponding spatial residues, without admitting arbitrary initial heights.

Exact backwards event condition: from a landing (y,t), a candidate q<=p must divide gcd(y,t) for even t or gcd(y-2,t-2) for odd t. Set x=y+q-1. At t there must be no smaller eligible prime. If u is the latest eligible gate at x strictly before t (over all labels <=p), the preceding clock s must lie in [u,t-1]. Conversely these conditions give the actual next event q at t from (x,s). The interval length is at most 2 times the least eligible prime at x. This is a local conductor condition, not a freely chosen reverse path.

## Repeated-pair CRT lemma (paper proof)

Let 3<=w<Q<=p, P_w=2 product of odd primes <=w, B=P_w-2. Partition a trajectory into low labels q<=w, middle w<q<Q, and high Q<=q<=p. Each uninterrupted low-only block has displacement at most B: it cannot cross below a multiple of P_w, and cannot move at that multiple with a low label. For each high event i in a middle-free segment, let q_i be its label, e_i in {0,2} its landing residue mod 2q_i, y_i its landing, and L_i the low displacement between high events i and i+1. Then 0<=L_i<=B is even and y_i-y_(i+1)=q_(i+1)-1+L_i.

Assume B<Q-1. Consecutive high labels cannot agree: for q>=5 distinct q landings differ by at least 2q-2 if their displacement exceeds 2; a repeated consecutive high q would therefore require L_i>=q-1>B.

Define a pair descriptor (q_i,e_i,q_(i+1),e_(i+1),L_i). If it repeats at index j>i, the spatial shift y_i-y_j is a positive multiple of both 2q_i and 2q_(i+1), hence >=2q_i q_(i+1). In a segment of maximum high label r, a repeated descriptor starting with r must be separated by more than Q high indices, since y_i-y_j <=(j-i)(r-1+B)<2r(j-i).

Let N_1=1, D_k=4(k-1)(B/2+1), N_k+1=(D_k+2)(N_(k-1)+1) for k>=2. If Q>=N_k+1 and B<Q-1, every middle-free segment with at most k distinct high labels has at most N_k high events. Induction: for the maximum label r, gaps between its occurrences contain <=N_(k-1) high events. If r occurs >=D_k+2 times, its first D_k+1 occurrences all have a following high event. There are only D_k descriptors starting with r, so two repeat within D_k(N_(k-1)+1)<Q high indices, impossible. Thus r occurs <=D_k+1 times; its prefix, suffix and internal gaps each have <=N_(k-1) high events. Total <=(D_k+2)(N_(k-1)+1)-1=N_k. The base follows from no consecutive equal high labels.

If m middle events occur and there are at most k distinct high labels globally, split at those m events to obtain n_high<=N_k(m+1). For a direct zero,
A <= (p-1+B)N_k(m+1)+(Q-1+B)m+B.
For fixed w,k and Q=sqrt(p), this excludes all sufficiently large non-twin direct zeros with m=o(p), and in the no-middle case gives A=O(p). With fixed w, log(N_k+1)=k log k+O_w(k), so if m=0, any non-twin direct zero for large p needs k>=(1/2-o(1))log p/log log p at Q=sqrt(p). More generally m<=p^alpha and k<=c log p/log log p for fixed c<min(1/2,1-alpha) is excluded asymptotically. This is a necessary diversity/middle-event condition, not a uniform bound on arbitrary MIN histories.

## Exhaustive spatial reverse closure

Ignore the clock and start with reachable set {0}. For every reached even y, add y+q-1 for every odd prime q<=P satisfying q|y or (y>=2 and q|y-2). These are exactly spatial predecessors, including special y=0 or2. The set is finite, since no allowed jump can cross below the primorial barrier P_P. The recurrence increases y, so an ascending scan which extends its vector to each newly marked position and stops at the vector end computes the full closure, not a truncated search.

At P=101 the independently implemented reverse expansion and forward Boolean recurrence agree on max=26168866 and count=12231279 including 0. Every direct-zero root with p(A)<=101 belongs to that set (using a larger spatial cutoff is safe). reverse_certificate.cpp enumerates all its positive 6Z members with p(A)<=101 and A+1>=p(A)^2, then runs actual tick MIN via gcd and trial division, independently of the event calendar/SPF checker. Exactly 3732975 candidate roots; zero counterexamples; maximum displacement 1302 among them. Thus all non-twin direct-zero roots with p(A)<=101 are excluded, for every A, by finite computation. At P=103 the spatial closure exceeds 30 million; no full bound computed there.

Reproduce:
    g++ -O3 -std=c++17 -Wall -Wextra -Werror reverse_certificate.cpp -o /tmp/reverse_certificate
    /tmp/reverse_certificate
Expected: P 101 B 26168866 reachable 12231279 candidate roots 3732975 non-twin zeros 0 max gain 1302

Separately, an event-calendar SPF checker run at R=30000000 found 5000000 roots, 152891 direct zeros and twins each, no mismatches. Maximum moves over non-twins 409. This extends the prior 6M experiment, but only the reverse closure establishes the all-A bounded-retirement statement.

Spatial-only exclusion at p^2 is false: A=390, p=17 (389 prime, 391=17*23) and a valid arbitrary spatial sequence to zero has labels:
17,3,7,5,11,13,11,7,17,3,5,3,13,17,13,7,17,3,5,11,17,5,7,3,5,3,3,17,3,13,5,17,5,7,5,3,17,5,11,7,17,3,13,5,17,3,11,7,17.
Actual canonical trajectory instead is 390->374->372->366->362->360, terminal p(360)=19>17. At x=362, t=-153, the next 3 gate is -150 and the next 11 gate is -132; the spatial path's choice 11 is forbidden.

## Exact and projected phase recurrence

For fixed p, M_p=2 product of odd primes <=p. Let R_p(x) be the clock classes t mod M_p from which actual MIN with cutoff p reaches zero. R_p(0) is all classes, R_p(x)=empty at positive terminals. Otherwise compute for each eligible q its next gate distance d_q in [1,2q], then the winner q* minimizes (d_q,q). The recurrence is t in R_p(x) iff t+d_q* in R_p(x-q*+1) mod M_p. Spatial decrease makes this triangular. If a full p-1 width of even positions above the last reachable position is empty, all higher positions are empty by induction.

For tracked primes q<=W use M=2 product of q<=min(W,p). At each x,t allow the first tracked event (ignoring high competition), and for each untracked eligible q allow any parity-compatible arrival in [1,2q] strictly before the first tracked event (or any such arrival if no tracked event). Ignore consistency and competition among untracked primes. This is an outer approximation to true projected reachability by induction on x, exact if W>=p. phase_projection.cpp tracks W=19. Output columns p,M,max,number of positions with a nonempty phase set:
3 6 4 3
5 30 14 7
7 210 20 8
11 2310 40 19
13 30030 58 23
17 510510 104 46
19 9699690 106 47
23 9699690 166 70
29 9699690 674 261

Reproduce:
    g++ -O3 -std=c++17 -Wall -Wextra -Werror phase_projection.cpp -o /tmp/phase_projection
    /tmp/phase_projection

For p<=19 these are exact all-clock maxima; for 23 and 29 they are certified upper bounds. Each is <p^2-1, so no non-twin root with p(A)<=29 can reach zero even with arbitrary starting clock. This is stronger than the canonical-clock statement in this range. Note the projected phase method tracks all possible births, not only H=3.

## Open

Uniform asymptotic bound on canonical direct-zero roots remains open. Need to constrain histories with many distinct high labels and/or many middle events, or find a phase-sensitive barrier with polynomial maximum for general p. The phase projection currently has exponential conductor growth; the CRT lemma constrains recurrence of fixed label pairs without claiming independence of primes. No claim that arbitrary spatial paths obey the desired p^2 bound. This lane is separate from mass concentration.
