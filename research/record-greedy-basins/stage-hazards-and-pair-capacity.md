# Stage hazards and short-repair pair capacity (2026-12-02)

Continuation of record-greedy-basins, using the independent comprehensive audit at 9d073f9c31366e20f9bb45efd2b8efa35596a1e8, local-cut certificates at 08b14642dca5af514152f357e3f3bab1cd27782a, and the adjacent-label CRT energy in the affine-thread scope audit. Paper proofs, no Lean verification or twin infinitude proof.

## 1. Exact independent stage indicators

On 6Z let p(x)=min(lpf(x-1),lpf(x+1)) for positive x, d(q)=q-1 for q=1 mod6 and q+1 for q=5 mod6. T_w is the reset least-prime cutoff terminal map, with zero stopped; extend periodically by T_w(x+P_w)=T_w(x)+P_w, P_w=6 prod_{5<=q<=w}q. Let M(w) be the first positive w-rough center. All positive x<M(w) have T_w(x)=0. M(w)+1<q_next(w)^2 on an unbounded sequence suffices for twins. Under finite twins, any critical slab X=6 floor(w^2/48) eventually has no positive w-rough endpoint, hence every valid unrestricted cutoff choice descends to zero.

At stage p, I_p(x)=1 iff s=T_{p^-}(x) is p-bad (s=+-1 mod p). Given a residue modulo P_{p^-}, the p lifts have identical old displacement and their old endpoints traverse every residue modulo p. Exactly two update. All earlier indicators are functions of that old phase. Consequently, under uniform lattice phase of P_w, the indicators are mutually independent Bernoulli(2/p), not just marginally 2/p. E K_w=2 log log w+O(1), Var K_w=2 log log w+O(1), K_w=sum I_p. Stage indicators are not physical event counts. No physical short-interval independence asserted.

## 2. First-repair hazard certificate

For I_p=1 put l_p=s-d(p)-T_{p^-}(s-d(p)). Consecutive distinct p-bad centers on 6Z are separated by at least 2p-2 (difference 0 or +-2 mod p). A repeat immediately after the first p edge and old repair requires l_p>=p-3. Thus if l_p<p-3 the update costs <2p and cannot repeat. Define D_p={I_p=1,l_p>=p-3}. This includes some nonrepeating events. Let theta_p be the proportion of uniform OLD start phases where the hypothetical shift of the old sink by d(p) has old repair >=p-3, equivalently the old-sink-type weighted proportion. Repair is periodic in old phase even if hypothetical shifted sink is negative. Exact Pr(D_p)=2 theta_p/p; for any condition on earlier phase the conditional formula still holds with conditional theta. The hazards themselves need not be independent.

Take X=6 floor(w^2/48), S_U={x in 6Z intersect [X/2,X]:p(x)>U}. If S_U is not covered by union_{U<p<=w} D_p, that survivor has T_U(x)=x, each subsequent stage displacement <2p, hence T_w(x)>=x-2 sum_{p<=w}p>0 for all sufficiently large w. Its endpoint is a twin center since X+1<q_next^2. Noncoverage on an unbounded sequence suffices. Same proof with sum of actual displacement on exceptional stages <x-2 sum p; no need to exclude every exceptional stage. For U=X^delta, fixed 0<delta<1/4.27, the previous dimension-2 lower sieve gives |S_U| >> X/log^2 X. The physical first-hazard coverage is the missing estimate. Complete-period law alone cannot transfer to X~w^2. In particular, even independent I_p do not make long-repair magnitudes independent.

## 3. Macroscopic pair capacity with local choice

Let X~w^2, critical X as above, slab I=(J,J+H] subset (0,X] with H~X, lattice 6Z. Allowed edges x->x-d(q), q prime <=w, q|(x-1)(x+1), p(x)>=q^a for fixed 0<a<=1. Restrict the path alphabet to q<=U or q>=T=X^beta, fixed 0<beta<1/2; choose U so h=P_U-6 <= log^kappa X, 0<kappa<2, h<T-3. No assumption on all real trajectories. Each uninterrupted low block has displacement <=h because multiples of P_U cannot be crossed by low edges (the first positive 6Z offset congruent +-1 mod q is d(q)). This holds under arbitrary eligible choices. High sources with a successor high source after a low block have y=x-d(q)-e, 0<=e<=h, e=0 mod6. Both source and target have least prime >=T^a. The same high label cannot be adjacent: that would require e>=q-3.

Define W as the sum of d(q) over distinct pairs (x,q) in I with an allowed high edge and with some y in I of the above form at which a high edge is allowed; no relay legality required in this upper bound. A vertex-disjoint family of f crossing paths, starts in (J+H/2,J+H], ends at/below J, satisfies
f (H/2-w-1-2h) <= (1+h/(T-1)) W.
Indeed initial low block <=h, last high and final low block <=w+1+h, and every other high event has a following high event in I with relay <=h. Charge d(q)+h <= (1+h/(T-1))d(q), without duplication across disjoint paths. No-high crossings impossible when H/2>h.

### Unconditional sieve estimate

For fixed q,e and pin x=+-1 mod q, impose x=0 mod6. In the AP of length O(X/q) (q~at most sqrt X), sieve the four forms x+-1,y+-1 to z=X^delta0 for sufficiently small fixed delta0<a beta. They are distinct because d(q)+e>=6. At primes outside 2,3,q and divisors of (d(q)+e)((d(q)+e)^2-4), four distinct residues are excluded. The product of local degeneracy corrections is O((log log X)^C) for an absolute C, since the nonzero difference product has polynomial size; split divisors at log X and use the prime harmonic bound. If a small prime rules out the whole AP, the count is zero. The usual fixed-dimensional upper sieve at level X^eta with small fixed eta has errors O(sum_{d<=X^eta}4^omega(d)), absorbed in X/(q log^4 X); use z sufficiently small relative to level. Thus each q,e has O(X(log log X)^C/(q log^4 X)) sources. This is the same four-form source protection method as local-cut certificates, applied to consecutive high-event sources rather than just the final cut source. Summing q<=w with d(q)=O(q) and e<=h yields
W <<_{a,beta} (h+1) X w (log log X)^C / log^5 X.
Consequently crossing packing capacity is O((h+1) w (log log X)^C/log^5 X)=o(w/log^3 X). This is a smaller capacity than the prior generic cut upper bound, but only for this low/high alphabet.

### Adjacent pair CRT extension across a packing

For distinct high labels q,r and fixed relay e, the two pins x=+-1 mod q, x-d(q)-e=+-1 mod r and x=0 mod6 allow at most A_qr=4(1+floor(H/(6qr))) distinct sources. Hence W for actual used adjacent-pair support can alternatively be bounded by sum_{(q,r) in support} d(q) A_qr (1+floor(h/6)); take the smaller of this and the sieve bound when the support is known. With variable relay lengths and no uniform relay cap, for any vertex-disjoint family let m_qr count its unequal adjacent high-pair transitions, E the total intervening displacement. Ordering relay values gives sum of relay costs for that pair >=3(m_qr^2/A_qr-m_qr). Cauchy yields m_ne^2 <= (sum A_qr)(m_ne+E/3) over the used support. Equal adjacent labels consume >=T-3 each, so m_eq<=E/(T-3). For f crossings with all high events q>=T and arbitrary remaining labels, f H/2 <= (w+1)(f+m_ne+E_total/(T-3))+E_total, where E_total includes initial/final low displacement; combine with the CRT inequality using E<=E_total. This generalizes the single-path adjacent-pair bound to a disjoint family, not a uniform statement about support or relay budget.

### Sufficient condition for finite-root noncoverage

Restrict allowed graph as above. A maximal path started in the upper half either crosses the bottom, stops at a true w-rough center, or stops at an artificial terminal (p(x)<=w but no permitted edge). For any vertex-disjoint packing of F such paths, let B be an upper bound on the number ending at artificial terminals. If F-B exceeds the crossing packing bound, a positive true rough terminal exists, hence a twin in the critical slab. Under finite twins, taking J above the greatest twin center also gives a finite-root cover obstruction: all true-cutoff paths must eventually cross J, but a restricted packing can additionally stop artificially. The new estimate does not control B or prove such a packing lower bound. In particular simply omitting medium labels may create many false terminals. Neither exact finite basin samples nor periodic capacities justify asymptotic coverage.

## 4. Finite audit (executed Python, standard library only)

Reproduce the exact independent-stage calculation:
```python
from collections import Counter
from math import prod
ps=[5,7,11,13,17]; P=6*prod(ps); n=P//6
T=list(range(0,P,6)); masks=[0]*n; danger=[False]*n; stats=[]
for i,p in enumerate(ps):
    d=p-1 if p%6==1 else p+1
    old=T; T=[]; hit=bad=rep=0
    for j,s in enumerate(old):
        if s and s%p in (1,p-1):
            hit+=1; masks[j]|=1<<i
            t=old[(s-d)//6]; L=s-d-t
            if L>=p-3: bad+=1; danger[j]=True
            if t and t%p in (1,p-1): rep+=1
            T.append(T[(s-d)//6])
        else: T.append(s)
    assert hit*p==2*n
    stats.append((p,hit,bad,rep))
counts=Counter(masks)
assert all(counts[m]==prod(2 if m>>i&1 else p-2 for i,p in enumerate(ps)) for m in range(1<<len(ps)))
assert all(j*6-T[j]<=sum(2*p for p in ps) for j in range(n) if not danger[j])
print(P,n,len(counts),stats,sum(not v for v in danger),max(j*6-T[j] for j in range(n) if not danger[j]))
```
Result: 510510, 85085, 32; (p,hit,bad,repeat)=(5,34034,0,0),(7,24310,14586,7293),(11,15470,3536,0),(13,13090,4828,170),(17,10010,3614,498); 62689 safe, maximum safe displacement 66. This tests exact stage accounting, not asymptotic estimates. Section 3 is a paper derivation, not independently implemented in this audit.

## 5. Next

Focus on physical first-hazard coverage of a lower-sieved initial rough cohort, or the difference F-B for a local-choice packing with short repairs, not all basins or all maximum repair widths. Try charging only actual medium relays via the aggregate adjacent-pair inequality rather than requiring the entire path to use a separated alphabet. Need a genuine lower bound on F-B, or a localized hazard noncoverage estimate; neither is established. Existing chronological MIN research untouched.
