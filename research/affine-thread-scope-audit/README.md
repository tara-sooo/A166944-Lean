# Independent affine-thread scope, transition CRT, and relaxation audit

2026-12-02 JST. Independent branch based on 9c7b5525c3ef0690ed4dc310c673c77841c62b96. Prior branches untouched. Results below are paper proofs and separately identified finite experiments, not Lean-certified theorems or literature-priority claims. The twin-prime conjecture remains open. All new mathematical deductions below are unconditional; the finite-twin hypothesis is used only to turn a local exclusion into a twin certificate and to describe inherited prime-cofactor spacing. None of the five authorized assumptions is needed for the deductions.

## 0. Pinned sources, model, and audit policy

- [Affine threads, intersection energy, wraps, batches](https://github.com/tara-sooo/A166944-Lean/blob/9c7b5525c3ef0690ed4dc310c673c77841c62b96/research/refiring-affine-thread-energy/README.md), especially (2)–(13), finite-twin refinement; existing audit.mjs.
- [Local cuts and protection](https://github.com/tara-sooo/A166944-Lean/blob/08b14642dca5af514152f357e3f3bab1cd27782a/research/local-cut-certificates/README.md), §§3,4,5,6,8,10.
- [Critical transport recurrence](https://github.com/tara-sooo/A166944-Lean/blob/bcc656c95c51cfaa0b720931d65350363e876e4f/research/critical-displacement-current/transport-recurrence.md), actual current, disjoint returns, distance transfer.
- [Independent shortening](https://github.com/tara-sooo/A166944-Lean/blob/30100960f2072618db11099e8567a8cc40277dd8/research/independent-route-shortening/README.md).
- [Five-assumption transfer](https://github.com/tara-sooo/A166944-Lean/blob/d38d9dcc455625346888802db675024616bdf0ec/research/five-assumptions-unconditional-routes/README.md), §§0–9.
- [Proof strategy audit](https://github.com/tara-sooo/ChatGPT-Context/blob/main/context/projects/ai-math-lean--proof-strategy-audit.md) and the three requested active lane files, fetched 2026-12-02. No comparison of lemma counts or finite pass rates to proof completion.

Notation: greedy x in 6Z, p(x)=min(lpf(x−1),lpf(x+1)), d(p)=p−eps(p), eps=1 for p=1 mod 6 and −1 for p=5 mod 6; positive terminal when p(x)>w. Chronological MIN x in 2Z, own cutoff w=p(A), n0=3−A/2, first eligible integer t>n, smallest prime tie; q|x+1 and t even, q|t, or q|x−1 and t odd, q|t−2; d(q)=q−1. Slow tau>(q−1)/4 gives p(x)>(q−1)/8. No identification of the two trajectories. Selected events p_i≥Y>3, e_i=x_i−x_(i+1)−d(p_i)≥0. b=6 for greedy, b=2 for chronological; x and e on that lattice, d determined by p. Sign s_i in {−1,+1} with x_i=s_i mod p_i. m=n−1, E=sum e_i, B=E/m if m>0, H=x_0−x_(n−1), Z=max p, k distinct labels. For the earlier general spatial model with variable eps at fixed label, the CRT multiplicity below must include an extra factor 2 or separate eps signature; the two actual models have fixed d(p).

## 1. A new disjoint CRT transition energy and self-closing broad-support bound [unconditional]

Consider an ordered adjacent label pair p != q at source x. From the next source y=x−d(p)−e, x=s mod p and x=t+d(p)+e mod q, where s,t are two independent choices of signs. For fixed p,q,e,s,t, CRT on b,p,q gives a single residue modulo bpq (all labels here coprime to b). Thus in the whole selected span H, for each e in bZ there are at most
    M_pq = 4(1+floor(H/(bpq)))
occurrences. This uses distinct actual positions, not thread intersection, and remains true on any word with arbitrary omitted spatial relays, including relaxed words. For chronological p=3 could also be used with b=2 but we retain p≥5 to use the inherited same-label bound.

Let N_pq and E_pq be the count and sum of relays for that ordered pair. Among N occurrences, with at most M at each e=0,b,2b,..., the least possible E/b is the sum_{j=0}^{N−1} floor(j/M). Writing N=aM+r (0≤r<M) proves that this sum is ≥ N(N−M)/(2M) (difference r(M−r)/(2M)). Therefore
    N_pq^2 <= M_pq (N_pq+2E_pq/b).                                  (A)
If A= sum_{observed ordered p!=q} M_pq and m_ne=sum N_pq, Cauchy gives
    m_ne^2 <= A (m_ne+2E/b).                                       (B)
Every e is charged at most once. Same-label transitions satisfy e≥p−3 (even source gap divisible by p up to sign difference, min gap 2p−2), so m_same<=E/(Y−3). For B<= (Y−3)/2, m_ne>=m/2 and
    m<=4 A(1+2B/b).                                                (C)
For E=0, exact m<=A. No wrap count, affine lines, thread overlap, bandwidth or finite twins required.

### 1.1 Stronger self-closing form, no span hypothesis

Let P be the number of distinct allowed ordered different-label pairs (can use k(k−1)), R=sum 1/(pq) over those pairs. A<=4(P+HR/b), H<= (Z+1+B)m. Then
    m <= 16(1+2B/b) P + alpha m,
    alpha=16(1+2B/b)(Z+1+B)R/b.
If alpha<1, m<=16(1+2B/b)P/(1−alpha). In particular with
    K=16 k(k−1)(1+2B/b),
    K(Z+1+B)/(bY^2)<=1/2,
we have m<=2K. If k=1 and B<Y−3, m=0. This strengthens the fixed-span H=O(Y²) version: for Z=O(Y) and k²(B+1)=o(Y), the entire selected word has m=O(k²(B+1)) and displacement including internal relays O(Y(k²(B+1)+1))=o(Y²), with NO assumed bound on H or absolute coordinate. Broad support of sparse labels or sparse transition graph is sufficient. In the two-tier support situation (all remaining labels <=u), each low relay and outside low tail is bounded by the inherited primorial P_u. Use B<=P_u; for Z=O(Y) and k²(P_u+1)=o(Y) the full displacement is o(Y²). This gives an actual restricted greedy/chrono exclusion even when the retirement p is much smaller than sqrt(A), provided all high labels are at scale Y, all others low, and the stated sparsity holds. Not a bound on k for actual general trajectories.

### 1.2 Weighted direct displacement and cross-band ledger

From (A), N<=M+sqrt(2ME_pq/b). For any category of different-label pairs C, count and actual source-label displacement satisfy
    m_C <= A_C + sqrt(2 A_C E_C/b),
    D_C=sum d(p)N_pq <= F_C + sqrt(2 G_C E_C/b),
    A_C=sum M_pq, F_C=sum d(p)M_pq, G_C=sum d(p)^2 M_pq.
Same-label transition displacement <= [(Y+1)/(Y−3)] E_same, plus final event d(p_last) for full selected D. Categories form a partition of transitions in ONE global retained word, so sum E_C+E_same=E exactly. Can group within-bin pairs, cross-bin pairs, or high-to-low and low-to-high; no repeated charge of intervening events across return intervals. This does NOT say that separate per-band subsequences have small E: when a middle band is removed its entire displacement is a relay of the new subsequence.

For labels in [Y,C0 Y], H=O(Y²), an elementary bound using prime counts gives A_close=O(Y(W+1)/log Y) for pairs 0<|p−q|<=W. The standard two-dimensional upper-bound sieve for pairs p,p+h (used here only as a paper-level standard estimate) improves it to O(Y(W+1)/log²Y): for even h≠0, count <<Y/log²Y times product_{r|h,r>2}(1+1/(r−2)), odd h impossible, and the mean of this product over h<=W is O(1) by squarefree expansion and sum 1/d times product_{r|d}1/(r−2)<infinity. Uniform h<=C0Y via fixed two-form upper sieve. Consequently, if E=O(BY), close transitions count
    O(Y[(W+1)/log²Y + sqrt(B(W+1)/log²Y)]).
When (W+1)(B+1)=o(log²Y) this is o(Y), hence o(Y²) displacement. A broad high-label macroscopic word with small E must have many large label changes, or a substantial same-label/large-relay contribution. This is a necessary obstruction, not a bound on actual large label changes. The elementary prime-count version needs only (W+1)(B+1)=o(log Y). No literature novelty assertion.

## 2. Strength of the original support gate and finite applicability

A NEW necessary gate: if a qualifying word of (10) contains at least one wrap, k>=2 (k=1 forces every consecutive transition to use e>=Y−3, contradicting B<=(Y−3)/4). A label change implies c>=1, hence C=c+4(B+3)H_c>=13+4B. Any one wrap costs at least Y−2, bounded by (W+1)m+E. Combining with (10) gives
    m>=4 C h>=52 h>=52,
    W+1+B <= (Y−2)/(4 C h) <= (Y−2)/52.                         (D)
Thus at least 53 selected occurrences, ALL in an interval of relative width <1/52 (about 1.923%), with even narrower gate for h>1, B>0. The gate implies Y>=158 when k>=2, W>=2. At W small, B is at most O(sqrt(Y)) if any wrap, stronger than the separate B<=Y/4 test. This is an exact property of the previously stated sufficient condition, not a counterexample to its theorem.

Four reproducible scripts and JSON outputs accompany this note. V8 executed the real recurrence and checked the old line and wrap inequalities and new CRT bounds. In audit.mjs finite critical-like scales X=12,000,120,000,1,200,000,6,000,000; w=floor(sqrt(8X)), origins [X/4,X] in 6Z; all positive greedy terminals in these slabs are twins, cutoff larger than sqrt(X+1). This uses X itself rather than rounding to 6 floor(w²/48); the distinction is harmless for terminal logic. Greedy exhaustive dynamic program finds actual longest displacement and event count over all origins; regular evenly spaced scan up to 3,072 origins per scale. Chronological own-cutoff simulation uses the same scan, exact earliest eligible prime/time, and separates actual twin starts (154,202,138,118 in scans); primary chronology numbers are composite starts only. Uniform cohort 192 evenly spaced from scan (not a random sample or independence claim); stress cohort union of top 16 by D, number of events, repeated displacement, full-word support failure severity, plus exact longest greedy D and count starts. These cohorts overlap, no statistical population extrapolation. Entire actual paths may descend below X/4; relaxed packing is confined to [X/4,X].

Candidate words include all contiguous windows of up to 24 retained events in the full p>=5 word, threshold selections, dyadic bands, fixed cube-root-width subbands; also whole selected lists of all lengths. Deduplicate by original event index within each path/variant. Slow-only chronological words select actual slow events; all skipped physical displacement enters E. Denominator D is full physical path displacement even for slow variant. Mark union of eligible events ONCE per path; also mark eligible windows with internal repeat, and separately only those repeated occurrences which have an earlier occurrence of their label in that SAME eligible window. This avoids falsely counting all the first uses in such a window as controlled repeats. Coverage is a measure of finite candidate support, not a global upper bound by summing overlapping windows. Ratios with zero repeated displacement undefined. No singleton windows; no claim of complete enumeration of all coherent subwords.

Largest scale X=6,000,000:
| cohort | roots | full events | D | union any eligible (% events / % D) | repeat-bearing union (% events / % D) | internally repeated D / all D | internally repeated D / retained repeated D |
|---|---:|---:|---:|---|---|---:|---:|
| greedy uniform |192|4541|295296|99.87 / 99.88|50.39 / 47.21|1.46%|16.01%|
| greedy stress |36|3978|344232|100 / 100|51.43 / 47.85|0.96%|8.59%|
| chrono uniform |192|741|9768|35.36 / 75.43|3.91 / 4.26|0.47%|6.93%|
| chrono stress |31|1779|91656|58.57 / 96.65|9.95 / 8.33|0.53%|6.42%|
| slow uniform |192|741|9768|26.86 / 42.16|1.08 / 0.76|0.14%|2.72%|
| slow stress |31|1779|91656|38.79 / 74.18|2.14 / 1.30|0.22%|4.41%|

For greedy stress, internal repeat D coverage decreases from 21.21% at X=12,000 to 9.64%,10.91%,8.59%; full D fractions 5.96%,2.17%,1.77%,0.96%. Across four scales actual max greedy D=732,3384,8526,14694; exact max event count 36,66,116,170. Largest chronological sampled stress D=8886, n=157; largest repeat displacement candidate 1138. No macroscopic actual transport exemplars at tested scales (precisely why this is not asymptotic evidence for a contradiction). Stress full base words with repeats: none passed (10) in any of the four scales for greedy or chrono. Greedy uniform at largest scale 9/164 passed, chrono 0/36. At largest scale greedy stress high q>=306 repeated D=3078, internal qualifying high repeat D=0; chrono stress high repeated D=754, slow high repeated D=366, both zero covered. Greedy uniform high repeat denominator only 924 and 576 covered, not evidence of large asymptotic high coverage.

At X=6,000,000 greedy stress repeated candidate incidences 129311, eligible 3092 (2.39%), fail B 58094, fail product 122342, both 54217. Chrono stress 23762, eligible 97 (0.41%), fail B 23017, product 22328, both 21680. Slow stress 14647, eligible 15 (0.10%), fail B 14552, product 14004, both 13924. Counts overlap across candidate words, not disjoint event weights. Counterfactual B=0 while other observed stats fixed rescues 3877,1337,628 respectively; h lowered to 1, c lowered to 1, or W=0 individually rescues none. These parameter substitutions are diagnostic arithmetic, not necessarily realizable words. Product failure combines width, relay and depth and is not causal attribution of a single independent variable. No eligible wrapped word in any candidate list. Short-window cap 24 alone makes wrap success impossible by (D), so a separate exhaustive occupancy audit was required:

wrap-gate.mjs checks (D) for EVERY possible retained subsequence (not just enumerated windows) via the maximum number of occurrences of labels in [Y,Y+(Y−2)/52−1]. For paths with total n<53 immediately rule out; otherwise sort labels, sliding count. ALL 1501,15001,150001,750001 greedy origins in the four slabs are excluded from having a wrapped qualifying subword; among n>=53 paths (0,149,6661,64992), maximum narrow occupancy is respectively not applicable,3,3,4. All 1347,2870,2934,2954 sampled composite own-cutoff chronological origins excluded as well (max narrow occupancy among long paths: n/a,3,2,3; slow-only n/a,2,1,2). Thus finite zero is not due only to the cap of 24. This establishes no nontrivial wrapped use of (10) on these full scanned trajectories, not impossibility at larger scales.

### 2.1 Unbounded support existence versus sufficient transport fraction

For any fixed actual finite greedy segment with labels<=w, translation of all sources by a multiple of P=6 prod_{5<=r<=w}r preserves every actual least label and greedy displacement. For chronology use a translation multiple of 4 prod_{r<=w}r (also divisible by 6); start clock shifts by −P/2, a multiple of 2r for every eligible prime; divisibility, clock races, waits, slow markers and own cutoff at the translated origin are preserved. If a segment starts inside a path, translate entire preceding prefix. Example from gate audit: greedy sources 3030,3024,3018, labels 7,5,7, d=6,6,6, coherent return (s at 3030=-1, at 3018=+1, D=12=2*7-2), E=0, h=0. Chronological prefix segment in JSON contains 11,13,11 coherent repeat and slow waits; translation applies to its original own-cutoff path. Unbounded absolute origins, fixed motifs only.

Unbounded high label scales for two-step narrow support (no repeats): PNT supplies infinitely many pairs p<q with q−p=O(log p), both arbitrarily large, e.g. by average prime spacing in [T,2T]. Set x=0 mod6, x=s mod p, x=d(p)+t mod q, s,t signs; for other r<q choose x mod r avoiding ±1 at x and at x−d(p) (at most 4 residues, r>=5). At next source x−d(p)=s+eps(p) mod p in {−2,0,2}, so p does not fire there; q is first eligible label at second source. CRT yields positive x arbitrarily large with actual two consecutive greedy labels p,q, E=h=0, width O(log p). D=Theta(p), not Theta(p²); x may far exceed p². This is an actual unbounded-scale qualifying class but provides no macroscopic fraction in critical slabs. Neither translation nor PNT gives unbounded critical fresh-path support.

## 3. Asymptotic counterexample at critical-size coordinate to numerical congruence/energy/batch constraints (no least-label condition)

Y→infinity, choose disjoint prime pools in [Y,5Y/4] and [7Y/4,2Y], each Theta(Y/log Y) by PNT. Optionally remove primes with adjacent gap 2 greedily; still constant fraction and all distinct selected labels differ >=4. Let L=ceil(log²Y). For each q choose the progression of x in 6Z, x=1 mod q; write it x=a_q+6q v. Independently restrict v modulo L to a random class. This is a construction of admissible source positions, not greedy dynamics.

In a macroscopic interval [20Y²,32Y²] (round boundaries harmlessly) use floor(Y/2)-O(1) blocks of pitch 24Y, each with an interior candidate window of length 12Y+O(1) lattice-adjusted, at least 6q for every q. Choose alternating pools by block. Each q has at least one candidate in each window and independent chance >=1/L of satisfying its chosen class. Probability a given block has none <=exp(−cY/(L logY)); union over O(Y) blocks tends to 0. Thus a deterministic choice exists with a selected source in each block. Read in descending order. Adjacent source distances are between constants times Y, minimum >2Y+1, so e≥0 and all same-label returns wrap (gap D>N*2Y+2), each thread singleton. Pair-intersection energy zero, even the finite-twin enhanced thread inequality trivial; wrap cost (7) automatically. D_selected=Theta(Y²), E=Theta(Y²), span Theta(Y²), n=Theta(Y), k=O(Y/logY); many repeats. q-source gap >=6qL, distinct cofactors difference >=6L, and every K-gap batch G>=6qLK >= c q K log²K for K<=n. Thus even the NUMERICAL batched-cofactor lower bound and >=4q−2 separation do not exclude quadratic transport. Actual cofactor primality, q/8 roughness and least label are not enforced here; this is not a finite-twin arithmetic counterexample. Chronological d=q−1 also works as abstract word; one can assign first eligible clock of q after previous time plus fictional relay e/2, satisfying q's own clock congruence, not necessarily winning against other factors.

Moreover every return spans N>=c L selected indices (gap >=6qL, each consecutive source gap O(Y)), and its interval contains opposite-pool events at least floor(N/2), each label difference >=Y/2. Normalized wrap cost >=cN, and there are n−k=Theta(Y) wraps. Hence V>=c Y log²Y while m+E/Y=O(Y). A universal V=O(m+E/Y) for even this macro abstract class is FALSE. E is disjoint, V inherently overlaps. This is not a claim about actual critical greedy V.

## 4. Stronger asymptotic relaxation: TRUE least labels, true roughness, low relay, and actual local clock races (absolute coordinate unrestricted)

The following construction is unconditional. It demonstrates exactly which distinction is not captured by least-label and clock-at-selected-source conditions: legality of the intervening relay. It is NOT a critical-coordinate or actual complete trajectory counterexample.

Use x=6z. For prime r<Y, r>=5, require x not congruent ±1 mod r. For Y<=r<=2Y require EXACTLY ONE distinct prime divisor of (x−1)(x+1) among these primes, with that prime in a fixed subpool I of positive fractional length inside [Y,2Y]. Call such source good for I. Then its actual p(x) is that q, both forms have least factors >=q, and q is the ONLY eligible prime <=2Y. This is a genuinely arithmetic condition on integers. Over uniform z modulo the squarefree period Q=prod_{5<=r<=2Y}r, CRT gives good density rho eta where
    rho=prod_{5<=r<Y}(1−2/r) asymp 1/log²Y,
    lambda_I=sum_{q in I} 2/q asymp 1/logY,
    eta=sum_{q in I}(2/q) prod_{Y<=r<=2Y,r!=q}(1−2/r)
        = (1+o(1))lambda_I.
Here use standard PNT and Mertens prime product (elementary from prime harmonic estimate up to constants for rho). No prime pair lower bound.

### 4.1 Short-block occupancy tends to one over the exact period

Let R=floor(Y^{1/2}), Z_R number of good sources in any R consecutive z positions. Mean mu=R rho eta→infinity. For two different positions distance j<R (x shift 6j), the same high q>=Y cannot pin both, since it would divide 6j or 6j±2, nonzero of magnitude <Y. Distinct high pins independent mod distinct primes. Joint high probability <=lambda_I², irrespective additional exact-one exclusions. Low joint probability =rho² F_Y(j), with
    F_Y(j)=prod_{5<=r<Y} f_r(j),
    f_r(j)=(1−nu_r(j)/r)/(1−2/r)^2,
where nu_r(j) is number of distinct residues among ±1, ±1−6j. Every f_r is nonnegative and has exact average 1 over j mod r (two uniform independent residues when averaged). Except when r divides (6j)(6j−2)(6j+2), f_r<=1; in exceptional case f_r<=1+4/r.

We need the triangular average sum_{j=1}^{R−1} 2(R−j)/R² F_Y(j) <=1+o(1). Fix a prime cutoff Z first. F_Z is periodic with mean one by CRT, bounded by O((log(2Z))^4); its triangular average tends to one as R→infinity. Bound remaining factors by product_{Z<r<Y,r|6j(6j−2)(6j+2)}(1+4/r). Expand product minus one over squarefree d with primes>Z. The congruence d|6j(6j−2)(6j+2) has at most 3^omega(d) roots mod d (r>=5). Its triangular probability <=2*3^omega(d)(1/d+1/R). Therefore the average tail minus one <=
    2 sum_{d>1,p|d=>p>Z} 12^omega(d)/d²
       + (2/R) prod_{5<=r<Y}(1+12/r)
    = O(1/Z)+O((log Y)^12/R).
Multiplying by sup F_Z, then taking limsup Y→infinity and Z→infinity yields the claimed upper bound. Consequently
    E[Z_R²]/mu² <= 1/mu + (lambda_I/eta)²(1+o(1)) = 1+o(1).
Nonnegative variance gives relative variance o(1), so probability Z_R=0 is o(1) by Chebyshev. This is an exact phase-period assertion, NOT a law on macroscopic integers x~Y² or adaptive weights. Proof uses no unproved distribution assumptions.

### 4.2 Packing by fictitious relays: near-full quadratic displacement with actual p(x)

Take a segment of z of length floor(Y²/6), hence spatial length S~Y². Call a lattice position bad for I if the next R downward positions contain no good source. By expectation over exact phase, some translate has o(S) bad spatial positions (or o(S/6) lattice count); choose representative arbitrarily positive, adding period. This holds simultaneously for any fixed finite number of pools by union bound/Markov, and for existence of a good source in a specified R-window at top (probability 1−o(1)).

Scan downward: at good source take the actual d_G(q), otherwise move fictitiously down 6 to search next good source. Keep only high events; stop before lower boundary. Each high event has d>=Y−1, so number O(S/Y). Every relay run of length g lattice steps contributes at most R uncharged steps before reaching a good source (up to boundary); all other positions in run are bad for the required pool. Thus total skipped displacement <=6[R(O(S/Y)+1)+#bad]+O(Y)=o(S). The last overshoot/tail is O(Y)+o(S). It follows
    D_selected=(1−o(1))S, n=Theta(Y), E=o(Y²), B=o(Y).
All selected sources satisfy actual least-prime, both cofactor roughness conditions, distinct cofactors per q (source spacing >=q−1), and the inherited uniform dimension-two cofactor batch inequality (13) applies verbatim: its proof only needs these arithmetic conditions and disjoint same-q intervals, not actual legality of skipped steps. q>=K for K<=n after decreasing K if necessary. Affine-thread/CRT inequalities hold automatically. Not a genuine greedy path: fake 6-relays need not be p(x)=5 or any legitimate transition. Absolute coordinate potentially of order exp(O(Y)) or higher; no critical-coordinate control.

### 4.3 Broad support and V divergence even with true least labels and B=o(Y)

Alternate the two pools I_low=[Y,5Y/4], I_high=[7Y/4,2Y] at every high event; occupancy proof holds for both simultaneously, relay cost still o(S). Every consecutive same LOW label return contains an even number N of selected steps with half from opposite pool; average selected p >=(Y+7Y/4)/2=11Y/8>5Y/4. Hence D−Np−(s_i−s_j)>0 for large Y, every low return is a wrap. Its normalized absolute variation is >=c(N+E_I/Y)>=c times actual spatial gap/Y. There are Theta(Y) low events, k_low=O(Y/logY). Choose K=floor(log^{1/2}Y). First/incomplete batches lose at most K*k_low=o(Y) low occurrences. On each full K-gap batch, inherited cofactor sieve gives G>=c q K log²K, so sum of wrap costs over its K returns >=cK log²K. Therefore
    V >= c Y (log log Y)^2,
    V/m→infinity despite E=o(Y²), B=o(Y), actual least labels and roughness.
This disproves a translation-invariant O(m) or O(m+E/Y) normalized-wrap bound under these relaxed hypotheses. No conclusion about full critical genuine trajectories. Note the batch proof here uses true least roughness; unlike §3, not merely imposing a numerical proxy.

### 4.4 Actual chronological race at each retained source, still fictional relay

Use even sources in 6Z, d=q−1, align landing downward to 6Z at extra fictional cost <=4 per event. Search as above, e even. At each retained source q is the only eligible prime <=2Y, hence for ANY incoming integer clock it wins exactly at its first congruent eligible time (including correct parity). Give each fictitious relay time e/2, an integer, then take actual first q wait <=2q; global elapsed time <=3 full displacement. Start an own-cutoff model by picking an actual good source from upper pool in top R-window, with q0>7Y/4; initial t=3−A/2, cutoff q0. All later retained sources use lower pool <=5Y/4, unique eligible q<=q0; occupancy for this pool still yields (1−o(1))S retained displacement and B=o(Y). Actual least labels, actual own cutoff, actual earliest race at each retained source, correct clock pins and necessary overall time budget hold. However e/2 time at an omitted relay is fictional; it need not correspond to actual available q=3 moves or any lawful clocked subpath. Not a direct-zero trajectory, absolute coordinate >>Y² possible, no claim every retained wait is slow. Full MIN cannot be obtained by concatenating legal local races across fictitious relays. This distinguishes true source arithmetic/clock pins/races from reachability.


### 4.5 Macroscopic absolute coordinate with logarithmic labels: exact separation from real low-only paths

Put Y=floor(c log X), 0<c<1/4, and use a strip of width h=X/log^theta X (0<=theta<1) at x~X. The spatial period P=6 prod_{5<=r<=2Y}r has log P=(2+o(1))Y, so P=o(h). Every such strip has o(h) bad lattice positions from §4.1: count complete periods and at most two partial periods, of total size O(P). The scan of §4.2 thus gives D_selected=(1−o(1))h, E=o(h), B=o(Y), n=Theta(h/Y), actual least labels in [Y,2Y]. Alternating pools still give V/m→infinity by K=log^{1/2}Y batching; first/incomplete events negligible since K*k=o(n). First uses cost O(Y²/log Y)=o(h), so almost all selected transport is repeated-label displacement. A top source in the upper pool for §4.4's own-cutoff exact-local-clock construction exists within one period of the top; same macro conclusion for fictional relays and genuine selected races. Actual x~X, but q~log X, NOT q~sqrt X. Near-square-root macro occupancy remains unproved.

Real consecutive edges ALL with labels <=2Y cannot cross primorial multiples P, so real low-only D<=P=o(h). Relaxed near-full transport crosses those barriers using fictional relays. Small E alone does not ensure legality. If actual omitted high events >2Y are allowed, at least D/P−O(1) primorial multiples must be crossed/departed, each such high edge of length d accounts for at most d/P+1, and each high d>=2Y−1. Hence E>= (2Y−1)/(P+2Y−1)*(D−O(P)). This weak exact bound does not force a fixed positive relay fraction for growing P or exclude actual mixed paths. For chronology use its even primorial (same order), with the same low-only barrier regardless of time.

## 5. Finite optimal relaxation at actual macroscopic coordinates, including additional arithmetic and clock checks

For a slab [X/4,X] with x in 6Z, set Y=floor(sqrt(X)/8) and allow actual greedy sources with q=p(x) in [Y,4Y] only, both endpoints inside strip. Maximize sum of d over any disjoint collection of these physical edge intervals, allowing arbitrary downwards relays. This is EXACT weighted interval scheduling:
    F(x)=max(F(x−6), d(p(x))+F(x−d(p(x)))) if eligible, else F(x−6),
with F(left)=0 and omit outside edges. Reconstruction picks actual source and edge, not fictitious labels; selected intervals disjoint. All actual high-edge displacements in a path confined to strip <=F(right). Any interval scheduling maximum is an upper bound on actual transport, not actual realizability.

| X | slab length | optimum high D | percent | n | k | wraps | E/n−1 | V |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|12000|9000|5040|56.00|210|10|184|18.75|2490.71|
|120000|90000|58002|64.45|625|26|569|50.98|16089.17|
|1200000|900000|691134|76.79|2263|68|2122|92.22|117013.45|
|6000000|4500000|3837942|85.29|5458|138|5193|121.28|476478.77|

At largest X, exact p(x), cofactor primality at all 5458 selected events (smallest q=307), both roughness checks, 19 completed K=50 batches, minimum G/(q K log²K) for these 50-gap batches 8.709. The q-source gap minimum normalized by q is 1.994, not the hypothetical finite-twin >=4−2/q; finite experiments naturally include extant twin cofactors and do not satisfy the asymptotic no-twin condition. Greedy energy/wrap/CRT all checked. This is a finite counterexample to a severe uniform *numerical* contraction of high displacement using only actual least-source condition at these scales, not an asymptotic macro counterexample and not a real greedy path. The true largest D at X=6,000,000 is 14694, a different object.

clock-packing.mjs reconstructs this optimum, verifies cofactor roughness/primality and K=2,5,10,20,50 batch data, then independently replays two stronger finite relaxations. Choose first source near upper cutoff (q>=3.8Y if available), own cutoff w=p(A), canonical initial clock. At each lower candidate x set incoming clock to previous actual retained winner time plus e/2; compute actual earliest race among ALL eligible primes <=w. Skip if q>w or actual winner differs from proposed q. A second replay additionally skips nonslow winners (first event kept; in all four outputs it is slow). Thus all retained events have genuine local winner and wait, actual p(x)=q, own cutoff, exact pin/time; necessary total time bound checked. Omitted paths are still fake spatial/time relays, not true trajectories.
| X | relaxed clock exact-local D / span | slow-only exact-local D / span |
|---:|---:|---:|
|12000|3958/7924 =49.95%|3436/7924 =43.36%|
|120000|52144/85320 =61.12%|47826/85320 =56.05%|
|1200000|654950/893802 =73.28%|570194/893802 =63.79%|
|6000000|3449506/4494208 =76.75%|3015714/4494208 =67.10%|
Largest slow replay 4379 retained, all slow, 230 skipped wrong winners, 633 skipped fast winners (also skip over-cutoff). These experiments do NOT show unbounded supply of macro high source intervals or that actual legal relay paths connect them. They isolate reachability as a concrete remaining restriction.


### 5.1 Enforce the local numerical consequences of finite twins on finite macro packing

spacing-packing.mjs thins the above optimum: keep true prime cofactors; for twin label pairs keep the label with larger initial packed displacement (all q>=13, so no chain of consecutive gap-2 pairs); in descending order discard any occurrence whose cofactor is less than four below the previous retained cofactor for the same q. Check actual prime cofactors, distinct labels spaced >=4, and same-label source gaps >=4q−2. This is an explicit LOCAL spacing restriction, not an assumption that actual tested integers have finitely many twins. Then replay exact-local own-cutoff clock and slow-only race filters, preserving these restrictions.
| X | thinned greedy selected D / slab | exact-local clock D / replay span | slow exact-local D / replay span |
|---:|---:|---:|---:|
|12000|3210/9000=35.67%|2592/7888=32.86%|2244/7888=28.45%|
|120000|45084/90000=50.09%|40618/85320=47.61%|35702/85320=41.84%|
|1200000|552924/900000=61.44%|524140/893802=58.64%|462162/893802=51.71%|
|6000000|3261588/4500000=72.48%|2905770/4494208=64.66%|2527100/4494208=56.23%|

Largest scale: 4634 genuine prime-cofactor sources, 116 labels, 18 completed K=50 batches (minimum normalized G/(q K log² K)=8.826), minimum same-label source gap/q=3.9943, satisfying each q-specific >=4−2/q. Largest slow replay retains 3693 events, all actual local slow winners. Source-side roughness, numerical finite-twin spacing and clock race alone are still compatible with considerable finite macro selected transport. Relays fictional; no asymptotic inference. Thinned subset not claimed optimal under extra spacing constraints.

## 6. Route audit: which obligations are actually removed?

- Full V over every label, trajectory and slab is NOT logically needed for a twin proof. The prior single fresh path certificate: choose any macroscopic strip width h=X/log^theta X, 0<theta<1, start actual greedy at its top. Crossing forces internal displacement >=h−(w+1). For one actual path at unbounded scales, any independently verified strict deficit rules out crossing and yields positive terminal >w, hence a twin. Under finite twins all such sufficiently high paths must cross. No ancestor distribution, no mass transport at other roots, no V. A sufficient *new* localized two-tier test is high label scale Y~w, only k sparse high labels and other labels <=u, B<=P_u and k²(P_u+1)=o(h/Y), outer tails bounded by P_u. §1 gives D=o(h). This changes sufficient certificate, not proof of its occurrence.
- Weighted interval packing offers another finite local certificate. On strip width h, let F be maximum packed high displacement among true eligible edges within strip. If actual prefix uses only high p>=Y and low p<=u (Y>u), at most F/(Y−1) internal high events; low consecutive spans <=P_u. Thus internal displacement <=F+P_u(1+F/(Y−1)) (adjust O(w+P_u) for boundary conventions). If <h−(w+1) with exact endpoint convention, crossing impossible. This uses actual source arithmetic and ignores affine V; still needs support/no-middle or separate bound on remaining displacement. A trivial bound for omitted displacement is useless; finite relaxed packing suggests large capacity at tested scales. Can use weighted CRT graph with disjoint E classes instead of packing for sparse graphs.
- Existing local cut certificate can also bypass whole-path V: K actual crossing edges, 2K+1 selected tags with <=K lost rank suffice, or a deficit between distinct locally-high-entered stopped types and exceptional crossing capacity as in local-cut §10. Periodic protection supplies short strips or true source exceptional estimates, not global absence of adaptive relay. Current proof does not bound far merges or show a supply of those types. Critical displacement current/shortening similarly reduces global collapse to heavy physical repeats but does not imply small single-orbit wrap.
- Counting V for separately retained bands multiplies omitted displacement by the number of active broken-return intervals; §3/§4 prove that normalized multiplicity need not be bounded even when ordinary total E is controlled. The transition CRT ledger partitions actual adjacent retained steps once. It replaces V by transition diversity / sparse graph capacity and actual omitted total, not by a proven contraction on all broad paths. No claim these residuals are equivalent in difficulty to twins or that a universal actual-path V bound is false. Uniform proof for all abstract source-compatible paths is genuinely impossible in the unrestricted setting, including with true least labels; macro-critical relaxation without least condition also fails. At critical macroscopic coordinates with actual least labels, asymptotic packing lower bound and legal relay compatibility are open.
- Authorized G (Dirichlet GRH), C (ordinary fixed-shift two-point Chowla), E (corrected two-point Elliott under strong nonpretentiousness), D (Erdos–Pomerance fixed-exponent joint Dickman), J (Jacobsthal h(k)<<k²/(log log(3k))²) were examined via pinned transfer results. G gives periodic one-sided prime law/protection under stated modulus range, but §4 period exp(O(Y)) cannot be transferred to x~Y². C/E fixed-shift averages, D fixed-exponent factor law, J local isolation do not presently give actual relay reachability or near-square-root pair-pinned/cofactor law on adaptive selected states. No stronger hypothesis imported; no formal nonimplication proved. The counterexamples in §§3–4 and CRT bounds are unconditional, so strengthening these five assumptions cannot rescue a false abstract uniform statement. The finite-twin interpretation only converts hypothetical global collapse or direct-zero false positives to target-scale exclusions; no conditional twin proof.

## 7. Status, correctness boundaries, next steps

Mathematical contributions: (A)–(C) with self-closing sparse broad-support bound, weighted disjoint pair ledger and close-transition exclusion; necessary original wrap gate (D); unbounded translated motifs/two-step actual supports; macro abstract quadratic family with numerical batching and V divergence; true least-label periodic quadratic family with low E and divergent V, exact local clock-race own-cutoff variant; optimal finite relaxed packing and local certificate.

Eliminated classes: sparse broad high support with low average relay (no wrap/width assumption), sparse transition graphs under alpha<1, close-transition dominated high words at stated E/W scales; every wrapped qualifying subsequence in all tested greedy roots and sampled chronology. The last is a finite gate result, not an asymptotic theorem.

Existing correctness: independently rederived the key affine congruence, pair-intersection and wrap cost and checked them in new real/relaxed samples; no counterexample or specific algebraic error found in (2)–(10). The required m>=52h was not stated in the original paper and substantially restricts its practical use; original assertions were already conditional on support, so no existing theorem is retracted. The existing cofactor-sieve asymptotics and local-cut mixed sieve were used as inherited paper-level results, not re-formalized or exhaustively independently audited. Strong-slow clock-height conclusion is still restricted. Finite-twin prime spacing applies only at sufficiently large coordinates under finite twins, not the experimental real prime set.

Next research targets: (i) analyze actual relay connectivity of the macro optimal packed high intervals (e.g. admissible low first-hit map rather than density of potential sources), (ii) bound sparse adjacency graph/large changes on one genuinely fresh path or combine cut exceptional-type certificate with this graph, (iii) seek unbounded actual support fraction, especially at q~sqrt X; exact periodic packing does not transfer to critical position. Unproved residuals: no general actual E, k, pair-diversity or V upper bound; no quantitative lower bound of critical relaxed high-source supply; no general exclusion of composite direct zero; no twin proof. In particular no claim of proof distance or that failure to find a real counterexample indicates progress.

## Reproduction

Node >=18 (standard JS, no packages):
    node audit.mjs
    node clock-packing.mjs
    node wrap-gate.mjs
    node spacing-packing.mjs
Outputs match respective JSON files. Source and result files were executed in V8 and committed; remote readback and rerun are checked separately. Floating summaries use standard JS numbers; exact congruences and integer ledgers use exact representable integers in tested range. Asymptotic constructions are proofs, not finite experiments. No Lean kernel run or external literature-wide priority search.
