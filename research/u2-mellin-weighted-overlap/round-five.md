# U2 round five — actual-clock skip reduction, source-witness exclusion and joint residue capacity

2026-12-04 JST. Continue U2 branch research/u2-mellin-weighted-overlap-2026-12-03 from verified round-four HEAD c1eb6e71e86fce7b6aa01eff119c67f093d0b96c. Follow [fifth-round synthesis](https://github.com/tara-sooo/A166944-Lean/blob/2e4cf772b6374f38c686e184c6d18830b3ba826f/research/twin-prime-round-five/README.md), [derivations §3](https://github.com/tara-sooo/A166944-Lean/blob/2e4cf772b6374f38c686e184c6d18830b3ba826f/research/twin-prime-round-five/derivations.md), and G's [round four actual-clock packing](https://github.com/tara-sooo/A166944-Lean/blob/66d19f0dc9f57a7e476e61f43a94ac9c8abf63a7/research/g-cofactor-hall/round-four.md). Only unconditional inputs. No new outside distribution theorem, no new Lean formalization, no proof of twin infinitude. Inherit fourth-round supply and fifth-round short-cell lemma; no independent external PDF re-audit this round. New results reduce the unknown visit/skip split to almost entirely unaligned skips and give a uniform capacity bound on actual source-induced residue masks.

## 1. Actual lower-cap path and same physical cells

M=M_rec(w) is an actual first rough record, w=previous record label (initial convention w>=3), p=m(M)>w. Take the hypothetical non-twin alternative p²<=M+1. Start the canonical clock at (M,3-M/2), cap p, first actual firing p. From then on use the fixed cap w, not p: the suffix is a different path from the original p-cap suffix. G3 §4 proves it reaches zero because every smaller positive even coordinate has an eligible prime <=w (on 6Z by record minimality, off 6Z by 3). Its actual state is (A,t), with even A>0, actual winner ell and side sigma in {+1,-1}, ell|(A+sigma), next source B=A-ell+1. At the strictly later eligible time the gate is 0 mod 2ell on the plus side, ell+2 mod 2ell on the minus side; choose earliest time and smallest label at ties. Keep inherited t throughout. Jumps are strictly descending, disjoint half-open intervals (B,A], partitioning (0,M-p+1]. Any forced point in that interval belongs to exactly one jump: if x=A it is visited; otherwise it is skipped. The endpoint B belongs to the next jump if positive, not this one.

Choose e.g. X=floor(M/3), I=(X,2X] or any specified I contained in [X,2X] with H=|I|>=X/log^K X for fixed K. For large M the entire I is crossed because p<=sqrt(M+1); w=O(sqrt X). The inherited M<<_eps w^(16/5+eps) gives w>X^.31 eventually (fix small eps). In the band w<=X^b, b=.345, U2-IV supplies >S H/(50 L²) actual centers in each orientation after deleting the top-u polylog band, where S is twin singular series and L=log X. We use ONLY e=+1, with
$$
x+1=qr,\ x-1=uv,\quad X^a<u\le w/L^C,\quad X^b<q\le X^c,\quad u<q<r<v,
\qquad (a,b,c)=(.251,.345,.498).
\tag{R5.1}
$$
The lower >1/50 survives the negligible deletion because R4.4's rational margin is positive. All these factors are actual primes. The alternative V4 larger supply on w<=X^(1/3) overlaps and is not added. For w>X^.345 use the separate e=+1 prime-selected cohort of U2-IV §5: x+1 is prime>w, x-1=uv, u=P^-(x-1)>X^beta, u<=w/L^C, v>=u, P^-(v)>=u, beta>0 fixed sufficiently small. Supply >>H/L², by ordinary BV and lower fundamental lemma, with endpoint w=O(sqrt X) sufficient. v need not be prime and additional eligible factors may exist. Under full coverage the other side cannot be w-rough. Write a0=a for the semiprime cohort, a0=beta for the prime cohort.

Fix h=X^lambda with lambda>b in the semiprime band and lambda>1/2 for prime fallback. Divide the already-crossed macroscopic interval into consecutive physical cells of lengths between h and 2h (up to O(h) omitted at ends). This can be done with actual path boundary sources, using first landings below regular cuts spaced 3h/2: the displacement <=w-1=o(h) moves each cut by <=w. No new start from a different path is used. Alternatively fixed regular cells intersecting the same path work, allowing two boundary jump pieces. Fifth synthesis §3 gives a positive constant f0 such that >>H/h cells contain >=f0 h/L² of the selected cohort. Proof by total lower supply and uniform upper on every cell from two-form rough sieve (cutoff h^nu, nu<min(a0/lambda,1/100); level h^1/2; end error O(h^1/2 log h)), including omitted O(h) lengths. No assertion for each preselected polynomial-short cell or both orientations in one cell. All new inequalities below refer to this single actual path and cells with known supply.

## 2. Remove visits and aligned source witnesses with a power saving

A visit x=A to (R5.1) has only one eligible label u, hence displacement u-1. For the prime-selected cohort, only the minus side is eligible but several factors of x-1 may be <=w; actual winner ell>=u, not necessarily u. In both cases each such visit has displacement >=X^a0-1. The sum of lengths of all jumps meeting a cell of length H0 is <=H0+2w. Disjointness gives
$$
V(J)\ll (H0+w)/X^{a0}.
\tag{R5.2}
$$
For a crossed heavy cell H0 in [h,2h], this is o(h/L²). Visits cannot account for its positive lower supply. No information on the distribution of actual phases is required.

For a skipped point write d=A-x, a positive even integer, 2<=d<=ell-3. Because x-1=uv and no other neighbor factor <=w in the semi case, its actual min is u. Even in the prime fallback, ell=u cannot skip x: if ell=u, the source divisibility would require d=0 mod u or d+2=0 mod u, impossible in this range. Also d+sigma=1 is impossible for any ell<=w, since then A+sigma=x+1 is w-rough. Thus
$$
\ell\ne u,\qquad x\equiv1\pmod u,\qquad
x\equiv-d-\sigma\pmod\ell,\quad
-d-\sigma\bmod\ell\in\{2,4,\ldots,\ell-3\}.
\tag{R5.3}
$$
For semiprimes add x=-1 mod q, with ell distinct from q>w. This includes both signs of the jump, not both signs of the forced population. It excludes ell=3, and at d=2 permits only sigma=+1. Derivation of residue mask: d+sigma is odd in [1,ell-2], 1 excluded, so ell-(d+sigma) is even in [2,ell-3]. Physical even source has A=ell-sigma mod 2ell. Mod 6 can be retained by x in 6Z, not by imposing A in 6Z (actual path may leave it).

Define an aligned skip to mean that its own u is eligible at its actual preceding source A, even if another label won. Exactly
$$
u\mid A-1\ \text{or}\ u\mid A+1
\iff d\equiv0,-2\pmod u .
$$
As d even, the least possible positive offsets in these two congruences are 2u and 2u-2; thus aligned skip needs ell>=2u+1. If the actual jump is slow, 4(wait)>ell-1, then additionally ell-1<8u by G4's actual earliest-winner wait <=2u. No reset of time is used.

A stronger count follows from real factorization of A±1. In the physical range A<=2X+w<=3X, the total number of prime divisors u>X^a0 across the two neighbors is O(1/a0). For each such eligible u, there are O(ell/u+1) possible even offsets (the actual x=6Z and prime cofactor conditions only reduce this). Hence per jump at most O_a0(ell/X^a0+1) aligned points; only ell>=2X^a0-O(1) jumps can contribute, so summing disjoint lengths yields
$$
Z_{\rm aligned}(J)\ll_{a0}(H0+w)/X^{a0}
=o(h/L²).
\tag{R5.4}
$$
This is a power saving on the actual path, not a comparison with all candidate source positions. It removes even cases where u is a possible competitor but loses. Similarly skipped points with B=x-2 and next actual winner u have at most one per such next jump and disjoint length >=X^a0-1, so their count is also O((H0+2w)/X^a0). More generally within even source distance strictly less than 2u-2 of x, u can be eligible only at x itself or x-2 (because u divides x-1 and parity); this does NOT exclude a potential competitor at x-2 if a different label wins there.

Conclusion: on each heavy cell, after excluding visits, aligned skips, and (if desired) immediate next actual u-winners, there remain >>h/L² genuine skipped points whose OWN min u is absent from the jumping source's eligibility set. In particular applying G4's wait comparison tau<=2u merely because x has factor u is invalid for almost all of these points. The real clock phase at source is still necessary for its actual ell, not determined by x's factors. This removes a former potential direct use of u on the clock and identifies the remaining skip population.

## 3. Smaller cells: pair uniqueness across the actual path

In the semiprime band choose lambda=1/2, within (b,a+b)=(.345,.596). On a physical cell H0<=2 X^.5, each fixed (q,u) has at most one actual forced point because its congruence x=0 mod6, x=-1 mod q, x=1 mod u is unique mod 6qu>6 X^.596. Therefore every heavy cell contains >>h/L² DISTINCT (q,u) pairs in the remaining unaligned skip population, not just that many incidences of a few pairs. If a pair occurs in separate cells, the corresponding x's differ by >=6qu; their actual source positions differ by at least 6qu-w, since source offsets are in [0,w). Within a single jump, q can occur at most once, since jump length<=w<q and equal q requires x spacing 6q. All these statements retain actual source positions and avoid duplication across jumps. No fixed polynomial-short cell supply assumed: use the heavy cells from §1. These separation constraints do not imply a global deficit without an upper on the actual pair support. For prime fallback there is no q, so do not transfer the pair uniqueness result.

## 4. Joint residue-mask upper for the small-label skips

Now choose a different (larger) cell size lambda=19/20=.95; let eta=3/100=.03, small jumps ell<=X^eta, D=X^(1/50)=X^.02. Choose fixed tau>0 sufficiently small that the fundamental lemma upper at z=X^tau and level D holds with bounded relative constant, and tau<min(a0,eta)/2. We use actual heavy cells J=(J0,J0+H0], h<=H0<=2h with h=X^.95. If a boundary jump crosses J, it contributes at most O(w)=o(h/L²) points; one may discard both before forming masks. (If endpoints are actual landings there is no error.) Fix this single path and cell.

For semiprimes define, for each actual (q,u,ell),
$$
\mathcal R_J(q,u,\ell)
=\{(-d-\sigma)\bmod\ell:\text{a remaining skipped point }x
\text{ of (R5.1) in }J,\ 
d=A-x,\ \ell,\sigma\text{ its actual winner/side}\}.
$$
Use only ell<=X^eta and distinct q,u,ell, with the actual min band. This set is formed from the actual starting positions, not from all possible offsets. It deduplicates offsets with the same residue. Each element lies in {2,4,...,ell-3}. For one fixed residue r0 in it, pin
$$
x=0\bmod6,\quad x=-1\bmod q,\quad x=1\bmod u,\quad x=r0\bmod\ell.
\tag{R5.5}
$$
This is one class mod 6quell. Along it the cofactor forms (x+1)/q and (x-1)/u have slopes 6u ell and 6q ell. For each sieve prime l>=5 distinct from ell, q,u and larger-factor primes, the two forbidden residues are distinct: coefficients are units and the exact relation q r-u v=2 prevents a common root. q,u>z. If ell<=z omit it from the sieve; the removed local factor costs at most 5/3, and if the pin would make a cofactor divisible by ell it cannot be an actual point. Both cofactors are prime >z. The classical upper fundamental lemma, dimension 2, thus gives
$$
N_J(q,u,\ell,r0)\ll H0/(qu\ell L²)+D\log(2D).
\tag{R5.6}
$$
Here N is an upper of the actual points (not all counted by the sieve are legal clock points); absolute error comes from O(2^omega(d_s)) per squarefree sieve modulus d_s<=D. This bound is uniform in arbitrary path-dependent masks, since it is applied separately to each residue. Summing the error over q<=X^c, u<=X^b, ell<=X^eta and at most ell residues gives
$$
O(X^{b+c+2eta+.02}L)=O(X^{.923}L)=o(h/L²).
$$
In particular no short-interval prime distribution with growing quell is invoked. If the progression length is less than 1 the additive error still holds; the summation of all such errors is explicit.

Put
$$
W_J=\sum_{q,u,\ell\le X^\eta}\frac{|\mathcal R_J(q,u,\ell)|}{qu\ell},
$$
where only ell is bounded by X^eta in the displayed sum; q,u have the preceding bands. Then the actual number of remaining skipped centers in J assigned to small jumps obeys
$$
N_{\rm small}(J)\ll W_J\,h/L²+o(h/L²).
\tag{R5.7}
$$
The same proof for prime fallback omits q and x=-1 mod q; use affine forms (x-1)/u and x+1, both z-rough (the first need NOT be prime). The distinct roots follow from u times the first form plus 2 equal to the second. Modulus 6u ell, error summed over all u<=O(X^.5), ell<=X^eta, residues is O(X^.58 L)=o(h/L²). Define W_J'=sum_{u,ell} |R_J(u,ell)|/(u ell) for this actual cohort. The bound applies also when u<ell, since same u excluded by (R5.3). No assumption of a unique eligible label at a visited prime-selected point.

For a sharper finite certificate use exact progression floors for each pin class, intersect with the ACTUAL source jump footprints and retain only actual eligible (A,t,ell,sigma). These sets are smaller than (R5.6). The inequality deliberately relaxes the phase to obtain an analytic upper; a further phase-based restriction on the masks is allowed but has to be proved for the same inherited path. In particular no summation over all hypothetical start states is called an actual path count.

## 5. Capacity of remaining long-jump skips and new necessary alternative

For ell>X^eta, in its actual footprint (B,A] of length ell-1, the remaining forced points are z_ell-rough on both neighbors with z_ell=(ell-1)^nu, choose fixed nu>0 so nu small and z_ell<X^a0 for all ell<=w=O(X^.5). The two forbidden classes per prime and level (ell-1)^1/2 give an upper O(ell/log²ell)=O_eta(ell/L²), uniform over positions of A. The dimension-2 remainder O(sqrt(ell) log ell) is absorbed uniformly because ell>X^eta. Apply to full jumps wholly inside J; boundary pieces contribute o(h/L²) as above. Let D_long(J) be the total *actual* displacement of long jumps wholly inside J, whether slow or fast. The footprints are disjoint. Then
$$
N_{\rm long}(J)\ll D_{\rm long}(J)/L²+o(h/L²).
\tag{R5.8}
$$
This costs no artificial repeated count of a skipped point. One may split this sum into fast and slow parts using actual waiting times as in G4, but no bound on their relative contributions is inferred from the supply.

Combine the heavy-cell lower, (R5.2),(R5.4),(R5.7),(R5.8):
$$
\boxed{\quad W_J+D_{\rm long}(J)/h\gg1\quad}
\tag{R5.9}
$$
for each heavy semiprime cell of scale X^.95, and the same with W_J' for prime fallback. Implicit constants fixed, independent of X and actual path. In particular on >>H/h actual crossed cells, either the true skip-residue masks have reciprocal mass bounded below or long jumps carry a positive fraction of cell length. In the first alternative for semiprimes, each mask element weighs <=1/(5 X^(a+b)), hence >>X^.596 distinct realized (q,u,ell,residue) keys are required; if ell also exceeds a fixed power, the bound strengthens by that power. This is new joint source/forced-point support, not the previous (q,u) marginal residue condition. The lambda=.5 separation lemma and lambda=.95 analytic capacity are separate applications, not simultaneous lower bounds on the same partition.

An explicit sufficient exclusion criterion on an unbounded sequence of non-twin record candidates in this band is that, on every heavy actual cell (or on all but o(H/h) actual crossed cells), both W_J=o(1) and D_long(J)=o(h), uniformly. More generally any two upper estimates in (R5.7),(R5.8) whose sum falls below that cell's actual remaining supply suffice. G4.6 and the zero-ending slow displacement budget do NOT themselves imply either upper; indeed a large long displacement is consistent with the budget. The unrestricted masks have a much larger allowed mass than required. Therefore (R5.9) is a necessary alternative, not a contradiction. It remains to show a genuine restriction from the real record and inherited gate phases, not just a count of hypothetical labels. For a useful complement, G4's low block packing can be applied to the actual jumps inside these cells, but any estimate using global slow gain must not be transferred proportionally to a heavy cell without proof.

## 6. Executed finite controls and an actual obstruction

Run node round-five-audit.js (standard JS); identical audit function executed in V8. Three scales X=10^4,10^5,10^6, semiprime cap floor X^.345 and prime fallback cap floor X^.4. Threshold exponents use BigInt exact comparisons. Scan all 6-grid sources M in (X,2X] with p=m(M)>w, p²<=M+1. Take canonical first p-event, then lower cap w on the SAME inherited time. These are non-twin nonrecord controls (w is not necessarily previous record); all scanned suffixes end positive. No claim of a hypothetical full-covered record dyad or asymptotic heavy-cell tests. Small/large diagnostic cutoff max(7,floor X^.17) differs from the asymptotic .03. Top-u polylog exclusion is not tested here (small-scale populations differ). Enumerate actual half-open footprints, independently enumerate entire traversed interval within dyad, compare exact selected point sets per path. Verify actual eligible labels, phase/tie by independent ticks on up to 3000 events per row; check source CRT, same-u exclusion, offset masks, spacing, aligned and visit packing. Prime fallback permits multiple eligible factors at visited points. Counts are path incidences, not globally distinct centers.

| X | mode | lowered-cap starts | visits | skips | aligned skips | small-label skips |
|---:|---|---:|---:|---:|---:|---:|
|10000|semi|221|12|6|0|1|
|10000|prime|162|151|122|3|4|
|100000|semi|1550|132|72|1|4|
|100000|prime|1013|1302|2094|62|40|
|1000000|semi|10932|1010|1404|2|26|
|1000000|prime|6704|8248|20285|377|244|

Actual counterexample to local exclusion of small-label bypass: X=10^6, M=1027968, p=367, cap w=117 after first, positive terminal 1027332. Forced point x=1027338 has x+1=193*5323, x-1=41*25057, u=41. Actual source A=1027340, t=-513130; eligible plus-side labels 3,7,23; actual winner ell=7 at -513128, B=1027334, d=2. Thus a real slow small-label jump skips the forced point, own u absent; meets exact phase, earliest gate and tie rules. At X=100000, M=101052,p=139,w=53, x=100872, q=149,r=677,u=19,v=5309, actual A=100908, ell=47 on plus side, d=36=2u-2, eligible 19 and47. The actual skip is aligned and slow, respecting ell-1<8u. This refutes any blanket impossibility of aligned skips; (R5.4) is an aggregate bound. Both examples lack first-record minimality and zero endpoint. No counterexample to a non-twin record exclusion is claimed.

Separate genuine first-record control scans up to 2,000,000, previous R initialized to 3 as G3 §4 requires. 14,870 records, all reduced-cap suffixes reach zero, all true twins (nonTwinRecords=0), largest record 1,999,890. Cannot test hypothetical non-twin records by these examples. An initial development assertion failed because it erroneously required unique eligible u also for the prime fallback; corrected to ell>=u. Initial record-control assertion used R=1 rather than G3's 3; corrected before final executed audit. Both corrections are reflected in this final code and output.

## 7. Next resume

Prioritize (R5.9) actual path residue masks rather than marginal pair counts. On heavy X^.5 cells use distinct forced-pair sources with spacing >=6qu-w; on X^.95 cells use (R5.7) and actual long-jump displacements. Most forced points cannot be visits or share their own min with preceding source; thus do not infer a winning gate comparison at source from that skipped point's u. Seek an actual record-driven restriction on these joint masks, or a source/relay bound giving a strict skip-capacity deficit in at least one heavy cell; G4 actual low-block and transition packing may contribute only on the same path and interval. For the large-w band use prime fallback without semiprime assumptions. To reach infinitude need exclude all eventual non-twin records or obtain unbounded successful record scales. No such exclusion yet. No repeated local controls without record/position/zero relevance as asymptotic evidence; no density assumption on twins, no all-basin bound, no clock transport between p- and w-cap. Mellin remains parked.

Fixed dependencies: [U2-IV §§1–6](https://github.com/tara-sooo/A166944-Lean/blob/c1eb6e71e86fce7b6aa01eff119c67f093d0b96c/research/u2-mellin-weighted-overlap/round-four.md) supplies real prime/semiprime lower and pair upper; [G3 §4](https://github.com/tara-sooo/A166944-Lean/blob/28925a237067ee0f5df52623386b930659100631/research/g-cofactor-hall/round-three.md) supplies actual reduced-cap zero and initial cap convention; [G4 §§1–3](https://github.com/tara-sooo/A166944-Lean/blob/66d19f0dc9f57a7e476e61f43a94ac9c8abf63a7/research/g-cofactor-hall/round-four.md) supplies actual slow budget and long-run local obstruction; [fifth synthesis §3](https://github.com/tara-sooo/A166944-Lean/blob/2e4cf772b6374f38c686e184c6d18830b3ba826f/research/twin-prime-round-five/derivations.md) supplies heavy-cell averaging. Fundamental lemma as previously audited Ford Sieve Methods Spring 2023 Thm3.6 p38 (https://ford126.web.illinois.edu/sieve2023.pdf), with explicit levels and all rounding errors above. No new external search or conjecture.
