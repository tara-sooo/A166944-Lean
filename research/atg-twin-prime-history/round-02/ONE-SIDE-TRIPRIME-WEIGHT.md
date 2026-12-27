# Conditional GRH switch with three factors, and real crossing-length weighting

These are two extensions of the same-input conditional Dirichlet-GRH comparison in one-sided-prime-switch.md. They do NOT establish the external GRH hypothesis, a lower bound for the opposite neighbor's roughness, or a twin-prime proof. The actual marked birth population and charged histories are those used there and in adaptive-late-readout.md; the final sign and nonnegative bounded weight are fixed by the cheap leaf. No conditioning on unknown primality, on a high roughness test, or on a selected late prime is inserted into the birth model. Write W for exactly the positive unit-conditioned main weight defined there. Use a small enough fixed budget for all absolute errors below.

## 1. Three-prime products on the same side

Fix 1/4<a<1/3. For n=b+σ at a cheap output site b=x+d, let N_3(a) be the count of n=p q r with p≤q≤r primes, all greater than n^a, using the same selection weights as the prime count N_1. Repeated primes can be included in the species. Then conditional on Dirichlet GRH,

    N_3(a) = (C_3(a)+o(1)) (X/log X) W + O(X^(1−η)),
    C_3(a) = (1/6) ∫_{t,u≥a, t+u≤1−a} dt du/[t u (1−t−u)],

for fixed η>0 after decreasing the common charge budget. The comparison for N_2(a) in one-sided-prime-switch.md has C_2(a)=log((1−a)/a) and this SAME W.

Proof: for an expanded cheap record with a unit residue n=c mod m, fix p,q with pq≤(3X)^{2/3}; the latter bound follows from r≥q≥sqrt(pq). The last prime r ranges over one true reduced residue class modulo m, since p,q exceed the entire low-prime cutoff B, and an interval with lower bound q and conditions n in the chosen I, p>n^a. Dirichlet GRH costs O(sqrt(X/(pq)) L²) in the last-prime count with main integral divided by φ(m), exactly as in the two-prime comparison. Sum the absolute errors over p,q even using all integer products:
    sqrt(X) L² Σ_{m0≤(3X)^(2/3)} τ(m0)/sqrt(m0)
       ≪ X^(5/6) L³ .
The expanded total record cost X^δ with δ<1/6 therefore leaves a fixed power saving. A nonunit residue counts neither species nor prime n. Because every species' factors exceed B, the unit-conditioned leaf measure is exactly the same positive W. Keep the n-interval-dependent integral fixed in the signed polynomial expansion as in the parent, using its vector upper/lower bounds before substituting the asymptotic.

For the main integral put t=log p/L,u=log q/L. Away from strips of width O(1/L) around the boundaries in exponent space the last-factor interval has length X/(pq) up to uniform harmless endpoint changes, and log r/L=1−t−u+O(1/L). The fixed a>1/4 keeps all denominators bounded from zero; prime reciprocal sums by partial summation turn the p,q sums into dt/t du/u. The discarded boundary strips contribute o(X/L) by the same harmonic upper bound (equal factors do not create multiple ordered factorizations). The ordered exponent region t≤u≤1−t−u occupies one sixth of the symmetric simplex, giving C_3. This uses GRH only for the single prime r in true arithmetic progressions; it is not a three-prime correlation theorem.

Since a>1/4, every composite integer with all prime factors greater than n^a has two or three prime factors counting multiplicity. With the same weights on the two signs, under finite twins the sum of real prime incidences whose opposite neighbor is rougher than n^a is at most the total of these two composite species. Consequently if P is the total true prime-side incidence mass (dominating the absolute error), a fraction at least

    1−C_2(a)−C_3(a)−o(1)

of those incidences must have an opposite neighbor with least prime ≤its own a-th power. The counterpart for twins themselves includes their two incidences, as in the parent's inequality.

A strictly positive coefficient already occurs for a=281/1000, a substantial weakening from cube roughness, not a proof of that roughness. Indeed integrating out u gives

    C_3(a)=(1/3)∫_a^(1−2a)
             log((1−a−t)/a)/[t(1−t)] dt.

The integrand decreases throughout this interval. A rational 128-cell left Riemann upper sum, with logarithms bounded by the exact positive series in check_one_side_triprime.py, gives C_2+C_3<0.996427<1. For an easier larger margin choose a=0.29: C_3≤(1−3a)^2/(12a³), giving C_2+C_3<0.954. Neither result imposes the opposite-neighbor roughness on the selected sites. The elementary prime-progression GRH remainder does not permit this to be imposed by a standard dimension-one lower sieve to X^a: its available level is below X^(1/2), while a positive fundamental-lemma lower product requires s>2. For a>.28 this would demand level beyond X^.56. This is an explanation of the limitation of this particular transfer, not a universal parity obstruction.

## 2. Crossing-length weighting even after a genuine prime-side incidence

Still under Dirichlet GRH and the finite-twin hypothesis, suppose a cheap leaf outputs b in the macro slab. Let P be its weighted total real prime-side incidences over BOTH signs with the same weights. Condition only in the final count; the list/leaf itself has not inspected primality. Any actual least crossing at b lies in a cut interval of length d(q) with q=p(b). In the macro slab a genuine prime neighbor is >w. If q≤X^{1/3} then its possible crossing interval has length ≤O(X^{1/3}) each, no matter what its other neighbor is. Otherwise under finite twins the opposite neighbor is a semiprime sr with s=q≤sqrt(3X), r≥s, both larger than the cube threshold relative to X.

On that same leaf use the two-prime comparison of the parent, but give the smaller prime s weight d(s). Its main count is at most O(X/L) times
    Σ_{s≤sqrt(3X)} d(s)/s = O(w/L),
with the same W on that sign, since log r≍L. Its GRH error per term is
    sqrt(X) L² Σ_{s≤sqrt(3X)} sqrt(s) ≪ X^(5/4) L² .
With the earlier δ<1/4 expansion budget, this is o(wP) whenever the common prime-incidence main term dominates the original switch's absolute error (at the corresponding fixed power-saving margin). Sum over opposite signs with their own W as in the parent. Each true one-prime incidence has at most one such composite opposite, and we only overcount it by all semiprime readouts. The contribution from ≤X^{1/3} labels is bounded by O(X^{1/3}P), which is o(wP). Thus

    Σ_(actual selected true prime incidences at b)
           length of actual least crossing interval at b
       ≪ P w/L + o(wP).

The o-term includes the smaller-label contribution and the explicit errors just given. In particular even the legitimate **post-observation weighting by actual prime-side incidence** does not make ordinary width-w random-cut coverage by that cheap selected physical site large. This is a sharpened conditioned form of CHEAP-CUT-COVERAGE.md, not a statement about a highly concentrated cut choice or about a different site chosen after observing primality. The argument never required estimating a prime-pair correlation; it exploits the same positive unit weight and actual weighted crossing length. No connection forcing the same cheap output to be cube-rough (or .281-rough) while carrying substantial true-boundary mass has been proved.

## 3. A limitation of the pure species-counting switch

At a=7/25=0.28 the corresponding exact rational right Riemann lower certificate (same 128 cells and positive logarithm series) gives C_2(a)+C_3(a)>1.002684. Both constants increase as the roughness cutoff decreases. Thus for every a≤0.28 the count of just the two- and three-prime rough composite species in the one-side marginals is already larger than the count of primes. Adding every other possible composite species cannot restore a strict deficit. This is a statement about the precise marginal counting method used for the switch; it does not rule out using extra genuine two-side correlation or a dynamical constraint. In particular a straightforward dimension-one GRH/AP lower sieve with a<1/4 cannot be combined with this species deficit simply by lowering its roughness cutoff. More information than increasing the number of separately compared composite species is needed at that intersection of the two available ranges.
