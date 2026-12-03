# G round five — forced points, actual crossing footprints and owner-residue capacity

2026-12-04 JST. Continue the same G branch from 66d19f0dc9f57a7e476e61f43a94ac9c8abf63a7. Inputs: [fifth-round instructions](https://github.com/tara-sooo/A166944-Lean/blob/2e4cf772b6374f38c686e184c6d18830b3ba826f/research/twin-prime-round-five/README.md), [derivations §3](https://github.com/tara-sooo/A166944-Lean/blob/2e4cf772b6374f38c686e184c6d18830b3ba826f/research/twin-prime-round-five/derivations.md), [U2-IV §§1–6](https://github.com/tara-sooo/A166944-Lean/blob/c1eb6e71e86fce7b6aa01eff119c67f093d0b96c/research/u2-mellin-weighted-overlap/round-four.md), [G-IV](round-four.md). Unconditional reductions, paper proofs and executed finite checks. No additional external distribution result, no new Lean formalization, no proof of twin infinitude.

## 1. All non-twin record scales: choose the swept interval and the actual cap before counting

Let x0=M_rec(w) be a first rough record, p=m(x0)>w, w=R the previous record prime label, as in G-III/IV. At the actual canonical first p firing, the distance becomes D=x0−p+1 and the height is H1. Continue at that exact time with cap w (this is the deliberately reduced-cap path, NOT the original fixed-p path). Every positive even a<x0 has an eligible prime ≤w: for 6|a by first-record minimality, otherwise by 3. Strict descent and finite waits therefore take this path to zero. Every event used below is its earliest eligible gate, with the least label at tied times.

If x0 is non-twin, p²≤x0+1 and w≤p−2. Hence
    w² ≤ (p−2)² ≤ D+1,   D∼x0,   x0≪_ε w^(16/5+ε).
In particular choose X=D/2 and I=(X,2X], or any log-short I=(J,J+H] within this dyad with H≥X/(log X)^K for fixed K. The entire I lies before x0 and is swept by the reduced-cap suffix; w≤sqrt(2X+1), and w is polynomial in X. This choice works even for hypothetical records arbitrarily close to the quadratic threshold, not just w≤X^.345. Write L=log X, S the integrated twin singular series. Under finite twins all sufficiently large records are of this non-twin type. A twin record has a very short suffix and is already a witness; the present dyadic construction is not asserted for its D=2.

Take the e=+1 orientation throughout. We use two disjoint physical populations in the SAME I:
- F1, the U2-IV §5 fallback: x+1=n is an actual prime, x−1=u v, u=P^-(x−1)>X^β for a sufficiently small fixed β>0, u≤w/L^C after deleting the upper u-band, C>0 fixed. Here v need not be prime; all its prime factors are ≥u. Full coverage makes u≤w and the chosen side is w-rough. U2-IV §5 gives #F1≥γ1 H/L² for a fixed γ1>0 (take a smaller constant after the o(H/L²) top deletion). This supply and its per-u upper sieve work throughout w≤sqrt(2X+1), as above.
- F2, when w≤X^b, b=.345, a=.251, c=.498: x+1=qr, x−1=uv, four distinct primes X^a<u≤w/L^C<q<r<v, X^(b+ρ)<q≤X^c, where ρ>0 is the sufficiently small fixed extra lower-q deletion of U2-IV §4. By U2-IV (R4.1–5),(R4.8–10), #F2≥γ2 H/L², e.g. γ2=S/100 after both deletions, with the strict margin >1/50 in the original supply and cost <1/200 for the q deletion. Use the exact physical difference qr−uv=2; no model factors.

Set F=F1∪F2 in the band where both apply and F=F1 otherwise, γ=γ1+γ2 or γ1 respectively. Then #F≥γ H/L². The union is disjoint because the selected plus side is prime in F1 and semiprime in F2. No addition of the overlapping V and U2 semiprime coefficients. For simplicity put α=min(β,a)>0; all x∈F are X^α-rough on BOTH sides. At any point in either population every allowed label ≤w divides x−1; in F2 the only such label is u. This is the link between the two U2 populations and the same reduced-cap clock.

## 2. Exact crossing ledger eliminates the visit term asymptotically

An actual jump with source A even, label ℓ odd prime, side σ=±1 (ℓ|A+σ), arrives at B=A−ℓ+1. Assign the half-open footprint (B,A] to the event. These intervals are disjoint and cover (0,D] because the path reaches zero. Intersect each footprint with I. For every mark x∈F there is a unique owner event. It is a visit if x=A, otherwise a strict skip B<x<A. Thus, with actual owner labels, sides and times,
    #F = V(F)+K(F).                                             (G5.1)
No terminal or endpoint is counted twice; a landing point belongs to the following outgoing jump, not the preceding one. All marked x are positive, so the terminal 0 contributes nothing.

At any visit the actual winning label is ≥u>X^α, since every eligible factor is at least the least one. In F2 the winner is exactly u independently of phase; in F1 it need NOT be u (other factors of v can compete). The actual total displacement of visits at sources in I is at most H+w, because all their disjoint footprints lie in (J−w,J+H]. Consequently
    V(F) ≤ (H+w)/(X^α−1) = o(H/L²).                             (G5.2)
The bound is uniform in the actual path; it uses no equidistribution at its visited points. It follows that all but o(H/L²) of the forced marks must be skipped. In particular K(F)≥(γ−o(1))H/L², with a positive lower bound on the separate skips of F1 and (when available) F2. This removes one entire term of the fifth-round residual. The displacement spent on visits itself need not be negligible: few visits can have large gains. Do not identify (G5.2) with a bound on that gain.

### Exact owner residue and a genuine clock exclusion

At a strict skip x=A−d, d even, 2≤d≤ℓ−3 (so ℓ≥5). Since A≡ℓ−σ mod 2ℓ, the residue of x mod 2ℓ is j=ℓ−σ−d, without wrap. If ℓ|x−1, then x≡ℓ+1 mod2ℓ, which is outside BOTH possible interiors. If ℓ|x+1, then x≡ℓ−1 mod2ℓ, possible only for σ=−1,d=2. For our e=+1 marks the plus side has no eligible factor ≤w. Thus EVERY skipped mark satisfies
    ℓ≥5, gcd(ℓ,x²−1)=1, ℓ≠u,
    j=x mod2ℓ ∈ {2,4,...,ℓ−3}.                                (G5.3)
In F2 also ℓ≠q. This extends the no-self-skip assertion from the unique-u semiprime family to the entire prime-side fallback, including a composite rough v. For e=−1 the possible self skip σ=−1,d=2 remains; we do not use the e=−1 supply in this inequality.

There are at most (ℓ−3)/2 distinct allowed even residues. For a fixed j, the signed skip offsets are d_+=ℓ−1−j and d_−=ℓ+1−j, the latter only if j≥4. Count the residue once, not twice for the two possible signed offsets. The exact same-side u-witness locations for e=+1 are a single class modulo 6u; within one footprint they have raw capacity ≤1+floor((ℓ−1)/(6u)), in particular ≤1 for ℓ−1<6u. For a fixed F2 pair q,u the period is 6qu>w, so its capacity per footprint is at most one.

The actual clock further imposes a condition not captured by the spatial residue alone. If d≡0 or −2 mod u, the owner source A=x+d has u eligible on the minus or plus side respectively. With its actual pre-arrival time t, let τ_u be the strictly next gate wait on that side (residue u+2 or 0 mod2u). Then the actual winner satisfies
    (τ_ℓ,ℓ) <_lex (τ_u,u)                                     (G5.4)
because ℓ≠u. In particular τ_ℓ≤2u; if ℓ−1≥8u, this is a FAST owner in the G-IV sense. This excludes those offsets from high slow carriers, even though the skipped x itself was not visited. It does not exclude the other offsets. The actual support and exact finite capacity below retain the actual owner side, actual offset and earliest/tie selection before any relaxation.

## 3. Joint owner-residue capacity, uniform over arbitrary ACTUAL supports

For a subset of e=+1 skips of F2 let E2 be its distinct (q,u,ℓ,j) types, j as in (G5.3). For F1 use E1 of (u,ℓ,j). Each type has a single spatial class, by CRT:
    x≡0 (mod6), x≡1 (mod u), x≡j (mod2ℓ),
    x≡−1 (mod q) for F2.
The exact raw periods are 6uℓ and 6quℓ respectively. In a given I the floor-difference of endpoints in that class gives its exact integer raw capacity. One may further intersect that class with the actual owner source sets A=x+d_±, restricted to actual jumps of the indicated side, valid d_± and times; in particular the number of actual possible x is bounded by the sum of these two actual-source incidences (there is at most one actual owner of any x). Apply (G5.4) if the u competitor exists. These restrictions are on the SAME path. For the following uniform upper bound we relax to the full spatial class, an enlargement only, NOT a claim that any hypothetical point of the class is actually skipped.

**Uniform sieve lemma.** For each fixed small ξ>0 with ξ<α, put T=floor(X^ξ). The actual number of marks of one type is
    ≤ C_ξ H/(uℓ L²)+O(X^(6ξ))                   (F1),
    ≤ C_ξ H/(quℓ L²)+O(X^(6ξ))                  (F2).            (G5.5)
All constants independent of the type, I, owner time and actual support. Proof for F2: along the unique class modulo 6quℓ the two cofactors r=(x+1)/q and v=(x−1)/u are affine integral forms with slopes 6uℓ and 6qℓ. For each sieve prime h≥5, h≤T, h≠ℓ, q,u>T so h is coprime to 6quℓ. The two forbidden roots are distinct, since x+1 and x−1 differ by2. Actual r,v exceed T. For F1 use n=x+1 and v=(x−1)/u, likewise both avoid all primes≤T and the roots are distinct. Omit ℓ entirely, whether or not ℓ≤T; no spurious root at a noninvertible slope. In fact (G5.3) already ensures that the skipped mark is coprime to ℓ on both sides.

Apply the self-contained Selberg upper weight proof in G-II §4 with the sieve prime set 5≤h≤T omitting at most ℓ. Its quadratic main term is the progression length divided by G=Σ_{d≤T}∏_{h|d}2/(h−2), and its total endpoint remainder is O(T^6) by |λ_d|≤d and at most T² pairs with at most T² roots. Uniformly G≫log²T: the proof using products of primes up to T^a0, expected log d and Markov works after deleting one prime, as the Euler product changes by a bounded factor (≤5/3 for ℓ≥5). The length of the progression is H/(6uℓ)+O(1) or H/(6quℓ)+O(1). This gives (G5.5) including arbitrarily short progression lengths; the O(1) is absorbed by the remainder. No growing-modulus prime distribution is invoked.

Define harmonic support masses
    M1(E1)=Σ_{(u,ℓ,j)∈E1} 1/(uℓ),
    M2(E2)=Σ_{(q,u,ℓ,j)∈E2} 1/(quℓ).
Summing (G5.5) bounds the actual skips with these types, uniformly for arbitrary E chosen AFTER observing the actual path:
    K(E1,E2) ≤ C_ξ (H/L²)(M1+M2)
                + O((|E1|+|E2|) X^(6ξ)).                       (G5.6)
Each actual point has its unique type and owner. The upper sum counts a spatial enlargement and need not itself be disjoint; duplicate hypothetical points do not invalidate the upper bound. Collapsing the two signed offsets into j avoids an unnecessary factor of two in the same CRT class. No product-period averaging on short physical windows.

**Power-sized owner threshold.** Let Q=ceil(X^η). For the low-owner skips ℓ<Q, the number of possible F1 types is O(X^(1/2+2η)), because u≤w≤sqrt(2X+1) and Σ_{ℓ<Q}ℓ=O(Q²). For F2 it is O(X^(b+c+2η))=O(X^(.843+2η)). Therefore in (G5.6) choose ξ>0 with ξ<α and 6ξ smaller than the fixed slack in these exponent inequalities. We obtain the genuine log-short bound
    K_low ≤ C_ξ (H/L²) M_low + o(H/L²),                         (G5.7)
    M_low=M1(E1,low)+M2(E2,low).
It holds for every fixed 0<η<(1−b−c)/2=.0785 in the combined band, and every fixed 0<η<1/4 for the prime-only fallback. For example η=1/20 works in all bands with a sufficiently small fixed ξ. The error is uniform over the actual owner/offset support and H≥X/L^K. This is stronger than an unconditioned bound on all q,u pairs: it exposes the actual skip-owner label and the admitted residue set at each witness pair.

Even WITHOUT restricting ℓ, (G5.6) is useful on a sparse actual type support: for any fixed ε>0, if |E1|+|E2|=O(X^(1−ε)), choose 6ξ<ε; then the remainder is o(H/L²). This does not assert that actual type supports are sparse. The reciprocal-mass sum can be large if every allowed residue is retained: (ℓ−3)/(2ℓ) per owner already shows why the bare residue restriction does not make (G5.7) a contradiction.

## 4. High-owner capacity uses actual swept length, including shallow skips and arbitrary selected jumps

For any real interval J0 of length t, the two forms x±1 on 6Z and the common roughness X^α give, by the same G-II upper weight proof, a uniform bound
    # (F∩J0) ≤ C_η (t+h)/L²,  h=X^(η/2),                        (G5.8)
for fixed η as above. Indeed choose a sieve cutoff X^κ with κ<min(α,η/12); its remainder O(X^(6κ))=o(h/L²), and the progression main bound O((t+1)/L²). This applies also to intervals shorter than h and to clipped intervals with arbitrary real endpoints. All marks are counted in the physical interval, not by a uniform phase law.

A high-owner jump has ℓ≥Q. Among the actual jumps meeting I there are at most (H+2w)/(Q−1) high ones; in fact all but at most two are entirely inside I, so the stronger H/(Q−1)+2 bound suffices. For any subset of these high jumps, even selected by its actual clock, the total number of marks assigned to it is at most
    C_η G_selected/L² + o(H/L²),                                (G5.9)
where G_selected is the sum of its clipped footprint lengths. Proof: sum (G5.8); footprints are disjoint, and h(H/(Q−1)+2)=o(H). The same assertion holds for a union of any subset of high footprints and any subset of maximal low blocks: consecutive low jumps coalesce into blocks, at most one more than the number of high jumps. Thus the bound uses their actual swept length, not a count of potentially overlapping candidate windows. The claim for arbitrary individual low jumps is NOT made, since there may be too many short intervals.

Within every high jump, the portion at distance ≤h of either of its actual endpoints has length ≤2h and consists of at most two intervals. Summing (G5.8) over these strips shows that
    K_high,shallow = o(H/L²).                                  (G5.10)
This means a large high-owner contribution must come from marks genuinely in the interiors, not from near-landing points. Define G_deep as the sum of CLIPPED lengths of the actual high footprints containing at least one deep skipped mark of F (distance >h from both endpoints). By (G5.9),
    K_high,deep ≤ C_η G_deep/L² + o(H/L²).                        (G5.11)
One can restrict the selection to actual fast or slow high winners and apply the same bound separately to the disjoint jump sets; no implication that a skip is slow is used. G-IV's necessary slow budget remains an independent constraint on the same reduced path, and (G5.4) rules out certain actual slow carriers.

### Combined new necessary condition, valid also for near-square records

Combining the physical supply, (G5.1–2),(G5.7),(G5.10–11) yields
    γ ≤ C_ξ M_low + C_η G_deep/H + o(1).                         (G5.12)
Here both populations are counted on the same swept I, one high-geometry upper bound for their disjoint union, actual clock owners only, no double charging of displacement. Use F1 alone and η<1/4 when w>X^.345; use the stronger combined supply and η<.0785 in the other band. Thus the fifth-round record path question reduces to either a positive harmonic mass of distinct low-owner residue types, or a positive fraction of actual swept displacement in deep-mark high carriers. For example, if one could show M_low=o(1) and G_deep=o(H) on an unbounded record subsequence (under the non-twin hypothesis), (G5.12) is impossible; this sufficient condition now applies to the full hypothetical non-twin record range, without requiring unbounded recurrence into w≤X^.345. It is not proved that either of the two terms is small on any such subsequence. The generic sieve constants in (G5.12) are upper-bound constants, not an optimized numerical saving; no comparison with the exact U2 coefficient is claimed beyond positivity.

One can formulate the low target via the actual collapsed residue sets Z_{q,u}(ℓ) or Z_u(ℓ), with mass Σ (1/(qu) or 1/u) Σ_{ℓ<Q}|Z(ℓ)|/ℓ. These sets include only actual skips, with d_±, actual pre-time and competing gates. A uniform o(1) bound on the inner mass is sufficient by the bounded prime harmonic mass of the q,u bands. A stronger record-specific restriction on the supports is also allowed; (G5.6) is uniform. The bare CRT condition leaves many residues; no unproved distribution or clock independence can be inserted here.

## 5. Retained U2 arithmetic dispersion belongs almost entirely to skipped points

Apply U2-IV (R4.8) to the actual pair support E_skip={(q,u) of skipped F2 marks}. Since visits are o(H/L²) and F2 has positive supply, Σ_{E_skip}1/(qu)≫1. With q>X^(b+ρ) already imposed, apply the U2-IV §4 per-residue harmonic prime bound: for each reduced residue mod u, Σ_{q in that residue}1/q=O_ρ(1/u). Thus
    Σ_{X^a<u≤w/L^C} |{q mod u:(q,u)∈E_skip}|/u² ≫ 1.           (G5.13)
This transfers the previously physical dispersion to actual skipped marks, not actual visited ones. It holds likewise for any skip subclass with positive H/L² contribution. For F1 the U2-IV §5 per-u upper capacity gives Σ_{u actual skipped}1/u≫1. These claims concern the true minimum u and actual q residues; they do not bound the harmonic mass of the firing labels ℓ. The joint owner support in §3 is needed to relate them. All of (G5.13) can hold on a path with numerous different skip owners, so no contradiction has been inferred.

## 6. Finite counterexamples in the POLYNOMIAL location range and executed audit

Run node round-five-audit.mjs. The SPF table covers 6,000,001; all event candidates are enumerated by actual prime divisibility, earliest strictly later gate and least label at ties. For each X=100000,1000000,3000000, fixed w=floor(X^.345) or floor(X^.4), scan all A∈6Z in [X,2X] with p=m(A)>w, p²≤A+1. Fire the actual canonical first p event, continue at its exact clock with reduced cap w until terminal. These are non-twin NONRECORD controls, not samples from a hypothetical non-twin first record. Finite mark thresholds are a=.251, b=.345, c=.498 for pairs, .13 for the prime-side diagnostic. Top-u deletion and extra ρ deletion are NOT imposed in this small-scale audit (at these scales the asymptotic band can be empty); the .13 is a finite test threshold, not a claimed asymptotic lower-sieve exponent. Exponents in the finite filter use JS numeric powers; all divisibility/clock/residue/endpoint tests are exact integers within safe range. Independently enumerate marks in the physically swept clipped interval, then compare with the union of half-open footprints.

- 302 primes 3≤ℓ≤2000: 276,142 signed strict-interior residue checks. No skip of a minus-side ℓ-factor point; exactly 301 plus-side ℓ-factor skips, all σ=−1,d=2; all other 275,841 checks in the strict lower-half even residue set.
- 67,564 canonical non-twin controls, 968,411 actual suffix events, zero positive starts reaching 0; 64,193 independent interval/footprint identity checks; 1,200 tick-by-tick independent suffix controls. 24,948 clipped swept intervals fully w-covered (terminal excluded by half-open convention), 14,398 with selected marks.
- Within these fully covered controls: 42,431 mark incidences, 17,339 visits, 25,092 skips (both orientations). F2 478 visits/1,284 skips; F1 16,861 visits/23,808 skips. e=+1 9,223 visits/12,163 skips; e=−1 8,116/12,929. No e=+1 self skips, 511 e=−1 self skips with the required side and offset. These are path incidences, not distinct population points or asymptotic fractions.
- 12,163 actual e=+1 skips verified against owner CRT type capacities and collapsed owner residues; all integer endpoint capacities respected. 248 of these have the true u as a competitor at the owner source; all live earliest/tie tests passed, including 26 with ℓ−1≥8u, which all are fast as required. 74,844 actual path/threshold tilings by high footprints and maximal low runs checked. 454 e=+1 skips with ℓ≤7 among covered controls, including 33 pair skips. 3,378 covered paths with marks have ALL selected marks skipped; 3,718 have all their nonempty e=+1 selected population skipped. No need to assume a visiting probability from these counts.

**Matched real point, different legal histories.** At X=100000, w=53,
    x=100872, x+1=149·677, x−1=19·5309.
Here u=19 and the selected side is w-rough. In the path from A=101052, p=139, after the actual first event and cap reduction, the actual plus-side ℓ=47 jump 100908→100862 skips x at d=36; its time is −50304→−50290. The whole clipped swept interval (100830,100914] is covered, terminal 100830. From A=101010,p=83, same cap53 and canonical initial clock, the actual path reaches x and its unique u=19 winner goes 100872→100854, time −50405→−50367; terminal also100830. This disproves a local implication of either obligatory visit or obligatory skip from the true semiprime factorization and cap alone. Both trajectories are legal canonical-first reduced-cap paths, both have polynomial locations; neither starts at a first rough record nor reaches zero.

**Short-owner all-skip control at polynomial position.** A=127332, p=223, w=53. After the first actual event, the path sweeps (127080,127110], all five lattice centers covered, terminal127080. The selected e=+1 pair center x=127092 has x+1=73·1741, x−1=19·6689. It is skipped by the actual plus-side label5 at A'=127094→127090, d=2, t=−63323→−63320. The other selected mark x=127104 is a prime-side e=−1 mark, also skipped by label17. There are no selected visits in that interval. A≤w^(16/5), p²≤A+1; this control DOES satisfy a polynomial position bound, actual legal path and local complete coverage. It does NOT satisfy first-record minimality or zero terminal. In particular it rules out a blanket claim that even a true forced semiprime pair with u>w-small-label must either be visited or skipped by a label comparable to u. At large scales the theorem has further top/bottom deletions, not tested here.

These finite controls supplement, not replace, G-IV's arbitrary finite all-slow CRT chains (which were exponentially positioned and stopped positive). The finite counterexamples do not imply that all forced marks of a log-short interval can be skipped on a hypothetical non-twin record path. The actual integer paths and times are in round-five-results.json. All assertions passed.

## 7. Restart point

Visits are asymptotically eliminated from the forced-population ledger by (G5.2); their total displacement has not been eliminated. The residual is now a same-path crossing capacity (G5.12): control either low-owner joint harmonic supports with the actual owner residue/offset and inherited phase, or high-owner deep-mark carrier length, in a way that the combined upper bound falls below γ. The prime-selected population makes the formulation available across the entire non-twin record band, including w>X^.345. Use U2's physical pair-residue capacity only for actual skipped supports as in (G5.13), and use G-IV's slow-key restriction in conjunction with the genuine competitor exclusion (G5.4). No smallness of these actual supports or deep-carrier displacement has been proved. Local mandatory-visit, mandatory-large-skip and bare phase-independent bounds fail on polynomial-position legal nonrecord controls, so record minimality and zero endpoint remain essential. A proof for a nonempty finite set of records, or a lower bound for marks in arbitrary physical short windows without this owner constraint, is not a proof of the needed unbounded sequence. Twin-prime infinitude and new Lean verification remain open. No external literature search in this round: the distribution/sieve supply is inherited explicitly from the pinned U2-IV results and the fifth-round synthesis; (G5.5),(G5.8) use the elementary G-II weight argument.
