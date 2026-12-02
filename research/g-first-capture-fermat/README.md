# G: physical first capture, exact late-factor obstruction, and Fermat deadlines

2026-12-02 JST. Independent research from the pinned redesign commit 6e108eb75966d99fed1cb3fdb35b0db1675f64a6. Only unconditional inputs: CRT, elementary arithmetic, PNT (prime supply), and the classical dimension-two lower beta sieve for the separate benchmark in §4. No GRH, EH, Chowla, Elliott, Dickman joint law, or conjectural distribution is used. Results are paper proofs plus executed finite audits, not a Lean formalization, literature priority search, or proof of twin infinitude.

Sources (fixed): [assets, physical conservation](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/assets.md); [assignment G](https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/assignments.md); [full-stop overlap and original artificial tree, §§4–7](https://github.com/tara-sooo/A166944-Lean/blob/863a8cf4dc3103f47ea0a8003d040317875272bf/research/reusable-branching-endpoint-overlap/README.md); [adaptive Fermat cutoff, §§3–4](https://github.com/tara-sooo/A166944-Lean/blob/37487c84df60b0d1835828c4f7c252cbf6c79a6d/research/near-square-single-witness/README.md); [strategy audit](https://github.com/tara-sooo/ChatGPT-Context/blob/main/context/projects/ai-math-lean--proof-strategy-audit.md) (retrieved 2026-12-02).

## 1. Exact first-capture and late-death accounts

Fix J in 6Z, positive window V=(J,J+h]∩6Z, h∈6Z, and S⊆V. Put m(x)=min(lpf(x−1),lpf(x+1)), d(q)=q−1 for q=1 mod6 and q+1 otherwise. Add all internal edges x→x−d(q) when q|x²−1, for primes q in ascending order. Keep all old edges. This section does not use a moving trap, forced least-label clock, or a tagged ancestor multiplicity. Let R_i, E_i, U_i, C_i have exactly the definitions of assets.md, with length-zero paths allowed.

U_(i−1) = U_i ⊔ C_i ⊔ (U_(i−1)\R_i).

Indeed, a previously rough and unreached coordinate either loses roughness or stays rough; in the latter case it either becomes reached or remains unreached. Reachability is monotone and roughness nested. Each coordinate of U_0 occurs in at most one capture or unreached loss. Once captured at τ(x), x stays in E at every later cutoff below m(x), then is deleted from E at q=m(x) if that stage is used. A deletion from E is not a second unreached loss. Starting at q=3, U_0=V\S (J>0).

Let b=h+1, D=Reach_b(S), A=(D\S)∩{x:m(x)>b}. For q>b all edges have length >h, so D is fixed for all later stages. Consequently the exact set of newly captured coordinates surviving any cutoff z≥b is
    A_z = A \ ⋃_{b<q≤z}{x∈A:x≡±1 mod q}.
The final new true endpoints for z≥sqrt(J+h+1) are A_z. Each coordinate in A has exactly one possible first late deletion at m(x). Capture before b but deletion at or below b is separately accounted for. For S=V all C and unreached losses vanish.

**Injection at late stages.** For q>b, at most one x in V can satisfy q|x²−1: distinct x,y would have x−y≡0 or ±2 mod q, but 0<|x−y|≤h−6<q−2 and x−y∈6Z. Thus the map x→m(x) is injective on A\A_z. This gives the unconditional deterministic lower bound
    |A_z| ≥ |A| − (π(z)−π(b)).
An improvement is to count only primes in that interval hitting A, or use exact first-factor deletions. The bound does not require independence or counting the same coordinate again. In polynomially short windows b≪sqrt J/log J it is generally vacuous at the square-root threshold. §5 replaces a common cutoff by individual deadlines.

## 2. Whole-prefix cloning obstruction (including all starts)

The following statement strengthens a finite selected-tree CRT completion: the ENTIRE low-label graph, every first capture/loss at every prime q≤h+1, for every translated S⊆V simultaneously, can be preserved while all candidates are forced composite.

**Theorem.** There are absolute constants c>0 and K>2 such that for every sufficiently large h∈6Z, h≤c log X, and every realizable low-label residue pattern of J modulo P=6∏_{5≤p≤h+1}p, there is a progression of cuts J in [X,2X] with at least X^(3/4)−1 terms, preserving that pattern, for which every x∈(J,J+h]∩6Z has a proper neighbor factor ≤Kh. All low-rough coordinates receive distinct late prime marks in (2h,Kh]. In particular every captured coordinate dies by Kh, and the window contains no twin center. The conclusion holds also if one prespecifies the entire admissible edge/roughness pattern through 2h instead of h+1 (with P enlarged accordingly). All estimates below uniform in the phase, with sufficiently small absolute c.

**Elementary uniform capacity for selecting marks.** For any interval I of length h, the number of integers n∈I having no prime factor ≤h is O(h/log h). Here is a self-contained upper-sieve proof sufficient for the construction. Choose D=floor(h^(1/10)), G=Σ_{k≤D} μ(k)^2/φ(k)≫log D, y_k=μ(k)/(φ(k)G), and λ_d/d=Σ_{d|k≤D} μ(k/d)y_k. Inversion gives y_k=Σ_{k|d≤D}λ_d/d, λ_1=1, and |λ_d|≤D/G≤D. A rough n has Σ_{d|n,d≤D}λ_d=1. Expanding its square over all n∈I, using #{n∈I:[d,e]|n}=h/[d,e]+O(1), yields
    #rough ≤ h Σ_{d,e≤D} λ_d λ_e/[d,e] + O(D^4)
           = h Σ_{k≤D} φ(k)y_k² + O(D^4)
           = h/G + O(D^4) = O(h/log h).
The identity uses gcd(d,e)=Σ_{k|d,e}φ(k). Also G≥Σ μ(k)^2/k≫log D by partial summation and the elementary positive lower density of squarefree integers (union bound by Σ_{n≥2}1/n²<1). This one-form upper bound suffices: for low-rough x both x±1 are rough, so their number is at most this bound applied to x−1.

Fix the specified phase modulo P, and enumerate low-rough offsets a=6,12,...,h by testing all p≤h+1 (or ≤2h). At most C h/log h survive. By PNT, choose K large enough that (2h,Kh] contains at least C h/log h distinct primes. For each surviving a assign a different prime r_a in that interval and impose
    J ≡ 1−a mod r_a.
All constraints are coprime to P and to each other. CRT produces a single class mod M=P∏r_a. Its log is O(h)+O((h/log h)log(Kh))=O(h), by PNT/Chebyshev. Choose c to make M≤X^(1/4). Thus there are ≥floor(X/M)≥X^(3/4)−1 cuts in [X,2X]. For these cuts all low-prime divisibility predicates at all coordinates are identical. This preserves every early graph, all rough sets, every reachable set for any translated S, and hence every early capture and loss. Every low-rough coordinate has its proper marked factor r_a, and every other coordinate has a low proper factor (X≫Kh). Since Kh=o(sqrt X), all are deleted before the terminal cutoff. The marks cannot introduce internal edges. QED.

This is an actual family of integer counterexamples to uniform inference from early patterns/counts to late survival. It does NOT refute existence of good cuts, nor does it cover h=X^κ. A theorem asserting that some cuts or a chosen unbounded sequence survive could still hold. It explains why enlarging a low-label tree, even with exact full capture ranks, is not enough.

**Finite exact clone.** The original J=102468,h=60, S={102528} has two first captures: x=102522 at q=7 and x=102498 at q=17. Only offsets 30,54 are rough at b=61. The CRT cut
    J'=1951328305720963380158914647423108
with conductor M=1951326800676453776248662990 preserves all small prime tests through 61 and hence the entire early ledger. Add marks 127 at offset30 and 131 at offset54. Direct BigInt arithmetic verifies the low predicates and proper factors at every one of the ten positions. Both early captured candidates die, whereas in the original window 102498 is a true twin center.

## 3. Full artificial tree, strengthened to zero true stops anywhere in the window

First, independently recompute the original real 172-stop example w=8009, J=2122908, h=32034, H=24, B=17, source s=2150328, q=653, v=2149674, a=2149668, b=2149662. Use the fixed peeled graph of the previous note, not §1's trap-free replay. A_J consists of positions within H of J and forced crossing sources (least q≤w exits V); the second peeling removes the specified old 0/1 short-exit vertices. Exact full-stop unions computed recursively in the descending DAG:
    Y(a)={2149656,2149650,2149596,2149590,2149530};
    Y(b)={2149626};
    T(a)=T(b), |T|=172, true=169, artificial=3.
The two immediate sets are disjoint. All 172 identical stop coordinates and classifications are recorded in results.json.

Second, reproduce the eight-leaf depth-three exact conductor from the old §5/§7.2: h=247368,H=82456,B=61842, height=185526. Edge labels in heap order:
    21991,157,22447,17383,9901,15331,12757,5827,
    22441,6271,10177,7867,127,23227.
All 41,130 primes ≤2h and 329,040 leaf/prime tests checked. The leaves have only 5,11 as factors at ≤2h, and their two seed neighbors are 2h-rough. Their sixteen distinct marked seed factors >2h make both exits cross. At an internal vertex the marked short edge leads to a safe child, hence the second trap cannot remove that vertex; induction from leaves to root proves that every designated leaf is a genuine full artificial stop. Depth-one and depth-two subtrees are inherited.

**New stronger completion:** retain the entire phase modulo primes≤2h and the 16 seed marks. Mark ALL remaining low-rough coordinates of the physical window, using fresh primes >2h as in §2. For sufficiently large h the one-form uniform bound and PNT allow O(h/log h) marks in (2h,Kh], with total conductor log O(h). Every position is now non-twin, with at least one factor ≤w, taking w≫Kh. All rough seeds are forced crossing, designated leaves are still retained artificial stops, and every chosen internal edge remains legal. The extra marks cannot add internal edges or change the least label of any nonrough vertex. They can remove other formerly possible true stops; the proof does not require preserving arbitrary outside-tree paths. Thus any selected tree produced by the old §5 can be completed on logarithmic strips at unbounded scales so that *all reachable full stops*, not merely the prescribed leaves, are artificial. All true stops in V are eliminated. This upgrades the selected-leaf construction and is not a bound on good cuts or a twin proof.

**Executed materialization** (strengthened.mjs): 41,228 physical centers, of which just 63 are low-rough; use distinct marks for all 63, largest 495527. Solve CRT using all 41,193 prime moduli, obtaining R∈[0,M). Materialize s=M²+R, w=5M, X=6 floor(w²/48), J=s−185526. All macroscopic inequalities X/4≤J≤X/3 and J+h<X are checked with BigInt. M has 713,835 bits, s has 1,427,670 bits. Every residue is checked directly on s, every proper marked factor checked on its physical coordinate. The low-label list suffices to compute the exact full peeled graph: all primes >2h exit the window, every vertex with no low label has a marked crossing source, and min/short-edge tests at the other vertices depend only on the low list. The root reaches 16,807 safe vertices and exactly 45 full stops, including all 8 designated leaves. True stops=0, artificial=45. All 45 cut offsets are saved; the deterministic recipe regenerates the actual large integer without storing its full digits. No assertion about prime factorization of all giant neighbors is required, because their proper factors are explicit.

This is a stronger negative test for full-stop multiplicity. The 45 artificial stops are part of that same cut's actual artificial capacity, so they cannot exceed it. The calculation does not prove the required asymptotic positive surplus.

## 4. Exact transfer theorem and a limited unconditional capture lower bound

A fixed translated window with fixed relative starting offsets and labels≤q is periodic in J modulo P_q=6∏_{5≤p≤q}p. This is because all edge predicates and roughness tests depend only on the corresponding divisibility residues. Any statistic f of that fixed finite replay is equally periodic. For a fixed old phase J=J0+tP_<q, the q lifts correspond to t mod q since gcd(P_<q,q)=1.

**Physical transfer theorem (finite conductors).** If N consecutive integers t are sampled from one old phase in a physical interval, write N=kq+r, 0≤r<q. For any fixed bounded q-periodic f, with full-period mean μ,
    |(1/N)Σ f(t)−μ| ≤ r osc(f)/N.
Indeed the k full cycles have zero discrepancy and the remainder's mean differs by at most osc(f). For nonnegative f a stronger relative estimate is
    |Σ f(t)−N μ| ≤ q μ,
because the remainder sum lies between 0 and the full-period sum qμ, while rμ≤qμ. For μ>0, relative error≤q/N. A physical interval of length Y has N=Y/P_<q+O(1) cuts in that phase. Therefore transfer is uniform with small relative error if Y/(q P_<q)→∞. For all lattice cuts together the same theorem holds with period P_q/6 in units J/6. For h=O(log X) with a sufficiently small coefficient this applies to low stages, since P_(h+1)≤X^(1/4). It does NOT apply to adaptive phase weights or absolute Fermat deadlines, which need not be periodic, nor to late stages in polynomial slabs with P_<q≫Y. There is no unconditional uniform transfer for a single truncated period: for a fixed coordinate in a fixed old phase, its bad indicator has full-lift mean 2/q but equals 1 at a bad lift and 0 at most other lifts. CRT realizes the bad lift even if the physical sample contains only that one cut. No late averages from an incomplete period are used here.

A simple real-capture benchmark (not just intermediate multiplicity): take y∈[X,2X] with y=0 mod30 and m(y)>z, z≥5. In V=(y−6,y+6] and S={y+6}, the q=5 edge y+6→y captures y for the first time. The captured coordinate survives all later primes through z. For z≤c log X, exact CRT gives
    #{such y} = (X/30) ∏_{7≤p≤z}(1−2/p) (1+O(P_z/X)) ≫ X/(log z)^2.
This is the physical transfer just proved, not the assumption of independent lifts. More generally the standard two-dimensional lower beta sieve (the lower-sieve range noted in the prior near-square source, §4) gives ≫_δ X/log²X when z=X^δ for any fixed 0<δ<1/4.27. Indeed the fixed progression y=0 mod30 has, for squarefree d coprime to30, exact local density 2^ω(d)/d with remainder O(2^ω(d)); the summed remainder for d≤D=X^(1−ε) is O(D log D)=o(X/log²X). Take ε>0 small so log D/log z>β_2≈4.266. The usual lower beta-sieve weight has positive lower main factor for s>β_2. Thus one has a polynomially rough *actual first-capture* supply, independent of macro branching. This does not extend to z≈sqrt X: the sieve parameter then approaches 2, below the lower threshold. Neither benchmark supplies surviving twins at unbounded scale. §5 addresses one endpoint instead of extending branching.

## 5. Congruence-adapted Fermat deadline and a late-factor capacity witness

For odd n>1 coprime to3, let W be a finite set of primes≥5. Let M_W(n) be the least integer M≥sqrt n satisfying:
    M≡(n+1)/2 mod2,
    (3|M) iff (n≡2 mod3),
    M²−n is a quadratic residue including 0 mod every p∈W.
It exists: the trivial odd factorization 1·n gives M=(n+1)/2. Set
    F_W(n)=M_W(n)−ceil(sqrt(M_W(n)²−n)),
    V_W(x)=max(F_W(x−1),F_W(x+1)).
This is a finite arithmetic condition; W can depend on x. If n is composite, a=lpf(n), b=n/a, M=(a+b)/2, A=(b−a)/2 satisfy every listed condition. Since M−sqrt(M²−n) is decreasing for M≥sqrt n,
    a=M−sqrt(M²−n)≤F_W(n).
For prime n, lpf(n)=n>F_W(n). Thus exactly
    m(x)>V_W(x) iff x is a twin center.
The empty W recovers the old modulo-2/3 Fermat cutoff. Enlarging W decreases (weakly) F_W. No bound on the effort of finding M_W is assumed. The computation can become a long Fermat factor search.

**Deadline injection lemma (same cut, no new gate count).** With A defined in §1, for v≥b let A(v)={x∈A:V_W(x)≤v}. A non-twin x in A(v) must have a least factor q=m(x) with b<q≤V_W(x)≤v. Such q cannot serve two distinct coordinates of the window by §1. Hence
    #twin centers in A(v) ≥ |A(v)| − (π(v)−π(b)).
It is enough that this integer lower bound is positive for just one v and cut; no positive proportion, numerous endpoints, or fixed displacement improvement is required. In particular V_W(x)≤b makes a single x a certificate without any later-stage primality test. One may optimize over v, or use known additional restrictions on which primes can hit which coordinates, but no asymptotic positive bound is assumed.

**Finite positive strict-capacity example** (strengthened.mjs): J=46344,h=108,b=109; S={46356,46446}. Both x=46350 and 46440 are initially outside S and directly captured at q=5 (their sources are 1 mod5). Direct division only through 109 shows m(x)>109 at both. For W={5,7,11,13,17,19,23}, the values are:
    x=46350: (M_W(x−1),F_W(x−1))=(717,33),
             (M_W(x+1),F_W(x+1))=(254,119), deadline119.
    x=46440: (780,30), (259,115), deadline115.
Neither passes the individual deadline at b=109. Yet for v=119 only prime113 is in (109,119], so the two captured rough points cannot both die. The lemma proves at least one genuine twin center in this actual window without determining which one by further division. The search for this finite illustration was guided by known finite twin centers; the certification itself uses only the low tests and explicit Fermat bounds. No independent asymptotic sample claim is made.

Pointwise example from §2: x=102498, first captured at q=17. Original F values for x−1 and x+1 are 297,287 (M=321,322). W as above gives 51,70 (M=1029,760). Checking primes through 70 certifies this reached point; the old cutoff was 297. Across all 739 captured incidences F_W≤F_empty and the equivalence is checked against independent smallest-prime factors. Of 163 captured twin incidences, 162 permit a cutoff max(b,V_W) strictly below the original V_empty. All finite M and square-root calculations here are exact integers within safe floating point range; large-integer arithmetic is confined to the CRT materializations.

**Scale obstruction to a fixed wheel.** Let P_W=6∏_{p∈W}p. At least one residue class of M mod P_W is admissible (the trivial factorization); hence M_W(n)≤sqrt n+P_W. For fixed W this gives F_W(n)≥sqrt n−O_W(n^(1/4)), uniformly for n~X, and V_W≤sqrt(X+O(h)). If h=X^κ, fixed κ<1/2, then min deadlines ≍sqrt X, while |A|≤h/6=o(sqrt X/log X). PNT implies for every v reaching any deadline, π(v)−π(b)≫sqrt X/log X. Therefore this fixed-wheel capacity criterion cannot be positive at sufficiently large such scales. This is a rigorous limitation of the stated sufficient test, not an impossibility theorem for adaptively selected W or for twins.

More quantitatively, suppose h→∞ and h log h=o(sqrt X), x~X. PNT gives π(C h log h)−π(h+1)>h/6 for a fixed sufficiently large C and all large h. Positive deadline surplus requires v<C h log h and hence some F_W(n)≤C h log h on each side. Since
    F_W(n)+1 > M_W−sqrt(M_W²−n) ≥ n/(2M_W),
a successful deadline needs M_W(n)≫X/(h log h), and consequently P_W≫X/(h log h) for that side. This necessary scale follows from the explicit period bound, not from an assumption of random quadratic residues. Merely keeping W fixed or of very slowly growing conductor cannot bridge the short-window gap. A one-point certificate at b itself needs an even larger M_W≫X/h. A growing wheel could create those gaps, but forcing an actual reached rough point with such a gap is not established. Likewise a first rough record M(z) could be tested by the same certificate; no new upper bound on that record is proved.

## 6. Executed results and disposition

Run Node.js (standard language features, no packages):
    node audit.mjs
    node strengthened.mjs
The JSON outputs are [results.json](results.json) and [strengthened-results.json](strengthened-results.json). Both scripts executed; all asserted checks passed. audit.mjs uses exact SPF for finite windows; four sets of 36 deterministic windows, J=base+822k, k=0..35, singleton top start; also the all-start control on every window. Counts are incidences per window, not a density estimate or a collection of independent samples.

|base|h|windows|new captures|unreached loss|final unreached|captured early death|captured late death|captured true survival|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|100002|60|36|58|260|6|40|11|7|
|500004|120|36|119|551|14|70|25|24|
|1200000|240|36|201|1185|18|126|29|46|
|2400000|480|36|361|2467|16|217|58|86|
|total|||739|4463|54|453|123|163|

Initial unreached=5256=739+4463+54. All stages q>h+1 have capture=0; all-start controls capture=0, unreached loss=0. Final new true survivors are a subset of first captures, not additional supply. The 172-stop overlap was reproduced exactly. The strengthened whole-window artificial tree is fully materialized, and all 45 stops are artificial. The finite deadline certificate is a genuine same-window positive lower bound, but no lower bound at nonbounded scales has been proved.

Decision for G: do not invest further in intermediate rank, selected artificial tree size, or immediate overlap. The whole-prefix clone and full-artificial completion show concrete failure modes. Use the pointwise congruence-adapted Fermat deadline or the first rough center, and seek actual arithmetic input for nonbounded successful points. The most relevant next quantitative question for a short window is whether a reachable low-rough coordinate can be forced to have an unusually late first permissible Fermat center, or whether a different primality certificate avoids the required large conductor; the fixed-wheel obstruction quantifies why the naive approach is insufficient. The first rough record route, direct-zero landing and stopping-prefix waiting remain independent alternatives. No transfer of clocks, global asymptotic proof, formal Lean validation, or literature novelty is claimed.
