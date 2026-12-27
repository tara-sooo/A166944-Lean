# Actual crossing boundary collars: the mass and remaining tail of disjoint merger combs

Paper reduction conditional on complete absorption. Uses branch-combs.md and its physically disjoint extraction, and the existing fixed-dimensional upper sieve and large-product pair bound in full-tree.md, §7-9 normal form. No new external analytic theorem is assumed. In this note L=log X, H=log L, I=(J,J+3w]∩6Z, N≥w/L^{2+o(1)} protected antichain starts, and B0 is precisely the set of original legal crossing sources at J. Let n=N. All starts are a macroscopic proportion of w above every B0 site (select the supply in the interior top strip, or use the untrimmed distinguished leaf). The same descending policy f is fixed throughout. We use its actual full stopped routes, assuming neither true endpoints nor any other premature full stopping rule.

## 1. Boundary-specific arithmetic count

Fix 0<a<1 and put Y=L^a, Q=w/L. Rounding to the lattice only changes absolute factors. Define rare boundary sites as:
- boundary sites admitting no crossing label q≥Q;
- boundary sites admitting such a label q that also fires legally at a different higher physical source somewhere in I (we conservatively include any such pair).
On a positive proportion of good cuts the count K_rare of these sites satisfies

    K_rare ≪ w L^{-4+o(1)}.                              (1)

For the first type, average the single-label cut-length budget over q<Q: their source count is at most the edge crossing count, whose mean is ≪Q/(log Q)^3 ≪w/L⁴. For the second type write the boundary source τ, the other source τ+t and the shared legal label q≥Q. The signed pins force t=kq+c, c∈{0,±2}, 0<t≤3w, so there are O(w/q) offsets. The source centers are distinct actual lattice sites; both are √q-rough by legality. Retain ONE pin modulo q and sieve the four neighbor forms at the two sources by a small fixed polynomial cutoff. The macroscopic count per fixed q,t is ≪X H^{O(1)}/(q L⁴). The weak uniform singular-factor bound follows by splitting the primes dividing t(t−2)(t+2) at L², and suffices. As Σ_{q≥Q}q^{-2}≪1/(Q log Q), the global count is ≪X w H^{O(1)}/(Q L⁵). Each configuration appears in O(w) cuts over the macroscopic cut range; averaging gives (1). This is a count of the actual complete legal graph, not selected path firings.

Thus at every nonrare boundary site there is an actual legal crossing label q≥w/L, p(τ)≥√q, and **no edge of label q anywhere above τ in the strip** is legal. In particular the boundary crossing prime is fresh with respect to every complete history ending there. This does not assert that a congruence modulo q is statistically independent of all previous move decisions; their composite conductor could be too large. Moreover the crossing primes named by different actual B0 sites are necessarily different, even without the rare-site screen: q-source lattice positions have residues ±d(q) modulo 6q, whose successive gaps exceed d(q); the crossing interval (J,J+d(q)] contains at most one such position. The independent auditor checked this observation and the arithmetic/proof of (1)–(4).

For each boundary site consider its *own* collar [τ,τ+Y]. Denote by G_Y the number of triples (nonrare τ, physical source x>τ+Y, legal label r at x) with landing t positions above τ, 0≤t≤Y, and x=τ+t+d(r). Count a triple once, not once per crossing q. All legal incoming routes, not just f, are counted. Let G_{Y,R} restrict these to r≥R=exp(L^β), for fixed 0<β<1. Simultaneously on a positive proportion of good cuts,

    G_Y ≪ w Y H/(L³(log Y)²),
    G_{Y,R} ≪ w Y H/(L³(log R)²).                        (2)

Indeed overcount by specifying a crossing label q≥Q at τ. Equal q=r is impossible: the repeated pin would force q to divide one of t−e(q),t−e(q)±2, all nonzero odd integers of magnitude <q. For different pins q,r with r≤X^{1/4}, their product ≤X^{3/4+o(1)}; use two-center upper sieve on the pin progression for the actual sources τ, x. Their distinctness is forced by crossing the collar's top. The cost per fixed t is

     ≪ X F(t+d(r))/(q r L²(log r)²),

using legality at τ and at x. The standard bounded dyadic prime mean for the singular factor F applies in r on bands r≥sqrt(Y)≥L^{a/2}; sum t over an interval of O(min(Y,r)+1) possible positions, independent of the prime within each dyadic box. For r<sqrt(Y) use the uniform H^{O(1)} singular upper bound; the total weighted sum is at most sqrt(Y)H^{O(1)}, absorbed by Y/(log Y)². Hence the summed r-weight is ≪Y/(log Y)²; when r≥R it is instead ≪Y/(log R)². The boundary q harmonic sum is only O(H/L), by its fixed top strip [w/L,w]. In the critical r>X^{1/4} subcase use the already proved large-product two-source bound **per dyadic box** from the pinned full-tree.md compression: its normal form has z=τ, a=t, b=0, j=0 (the second large edge is fired from the base, not landing there), no intervening pin K=1. This is exactly the nonzero-displacement through case, not an application of a same-landing estimate to a through pair. Each box costs O(X/L⁶), and there are O(H) boundary label boxes × O(L) other-label boxes × O(Y) offsets, costing O(X Y H/L⁵). That fits either desired upper bound. Average over cuts as in (1). Constants may depend on fixed a,β. No arbitrary selection of a sparse endpoint subset was used to infer a conditional sieve density.

## 2. Carry the actual discarded-root mass through the artificial comb stops

As in branch-combs.md cap the fan-in of the temporary forest by D=O(H), prepaying its actual exceptional source vertices. Let C'=O(w/L³) bound its temporary number of stopping classes under complete absorption. Apply the point-disjoint comb extraction for integer j. Each extracted physical comb C ends at a real last junction y_C and carries the packet of ALL descendant roots discarded at that extraction, of size

    j+1 ≤ m_C ≤ D^j,        Σ_C m_C ≥ N−C'D^{j−1}.       (3)

This is stronger than counting only the j+1 witness starts: these full packets are disjoint in root indices. The combs themselves, including every original uncompressed vertex on their chosen arms, are pairwise physically disjoint.

**Now forget the temporary artificial stops when continuing downstream of y_C.** Continue along the original common f until its original paid boundary stop τ_C, which exists under the full no-true-stop hypothesis. All m_C original roots then share this continuation. The combs need not remain physically disjoint after y_C; indeed such later sharing will be counted. This convention avoids any assertion that most mass has reached actual B0 rather than an artificial mask in the temporary capped forest.

If y_C−τ_C≤Y, then the physical comb contains, before or at y_C, an entry from above τ_C+Y into [τ_C,τ_C+Y], because its selected start is outside this collar. For a nonrare τ_C this is one of the actual triples counted by G_Y; distinct point-disjoint combs cannot use the same triple. For a rare τ_C simply charge the first physical vertex in the collar; again distinct combs never use the same vertex, and there are at most (1+Y) K_rare such tokens. Therefore

    Σ_{y_C−τ_C>Y} m_C ≥
    N−C'D^{j−1}−D^j(G_Y+(1+Y)K_rare).                    (4)

No averaging by endpoint distribution or independence after merging occurs. Formula (4) gives a weighted retained-root statement, not just a lower bound on comb count. It is a new boundary attachment of the existing point-disjoint combs: the terminal identities and crossing labels of actual B0, not just the arbitrary cardinality C', enter its right side.

Choose fixed 0<η<1, 0<a<1−η and j=floor(η H/log H). Then D^j=L^{η+o(1)}, G_Y≪w L^{a−3+o(1)}, (1+Y)K_rare≪w L^{a−4+o(1)}. Equations (3),(4) show that (1−o(1))N roots are carried by completed comb packets whose **remaining common true-boundary tail** has displacement >L^a. There are ≥(1−o(1))N/D^j pairwise point-disjoint such upstream combs. In particular the mass-weighted remaining displacement is at least (1−o(1))NY. A claim that the completed combs themselves cover these tail vertices disjointly would be false. They can share those tails.

## 3. How large are the shared tail gate loads? Separate by actual label size

Every packet in (4) now meets one entrance token on its remaining tail, after its last merger. For a nonrare τ, take the physical edge g=(x,r) with source x>τ+Y and landing in its collar. For a rare boundary, count simply its first landing coordinate inside the collar. The common f determines the eventual τ from any token actually used; no root-dependent duplication of a gate is admitted. The number of ordinary edge tokens is ≤G_Y, the number with r≥R is ≤G_{Y,R}, and the number of rare-site tokens is ≤(1+Y)K_rare. Write M_g for the total mass (distinct original roots) of the retained disjoint comb packets assigned to g. Then by elementary counting the total assigned mass in any token class with load <M is at most M times that class's cardinality. In particular, for fixed ε>0 sufficiently small, apart from o(N) of the total original roots, their associated packets satisfy all appropriate conditions:
* The shared residual tail after the completed j-comb has length >Y=L^a.
* A nonrare boundary carries a fresh crossing prime q≥w/L; at its ingress token M_g≥L^{1−a−ε}. If r≥exp(L^β), the actual ingress load is even ≥L^{1−a+2β−ε}.
* If the full end is rare instead, its first-collar-vertex token has load ≥L^{2−a−ε}.
* Each packet has ≤D^j=L^{η+o(1)} roots. Thus the number of DISTINCT pairwise point-disjoint upstream combs feeding such a token is at least its indicated mass divided by D^j. For η+a+ε<1 this grows by a positive power of L in every case, with the stronger exponents in the large-label and rare-boundary cases.

These assertions hold together by finitely many Markov selections on the good cut counts and the direct inequalities for low-load mass. They relate the actual boundary prime, its legal ingress label, a specified long suffix after genuine mergers, and the number of distinct original roots and completed physical upstream combs carried by that suffix. For a nonrare ingress with r≤Y/2, the remaining displacement BELOW its landing is itself ≥Y−d(r)≥Y/2−1, since the source lies above τ+Y. There all subsequent actual labels are ≤Y+1 on a path ending at τ. If those labels have a sharper cap S≤Y then there are at least (Y−d(r))/(S+1) further actual moves, sharing the same aggregate original-root load. Conversely an ingress label large enough to cut that short-tail property must explicitly be accounted for as a large entry event, not charged as multiple physical moves.

## 4. What this does and does not buy

The analysis targets the unresolved tail to the **real** cut source after the original upstream contact certificates. It discards the mistaken inference that artificial stop locations or the last vertices of point-disjoint combs themselves must provide distinct final slots. Its new arithmetic inputs (1),(2) permit a genuinely stronger lower bound on the root mass of actual bridge events than the unweighted number of paid ends: most of the disjoint-comb packets converge only after additional substantial shared transport; if this transport enters the boundary through a very large label or a rare repeated/low boundary prime, its multiplicity must be much larger still. Every ordinary crossing prime is fresh before the actual stop. These properties can be imposed on any attempt to upper-bound the corresponding deep contact cost.

No upper bound on the high loads M_g has yet been proved. The rare gate counts cannot merely be subtracted from total original root mass or from the number of disjoint combs, because a shared tail may carry many such combs. This is precisely why the estimate is weighted through (3),(4) and why it gives a necessary concentration alternative rather than a contradiction. The long upstream histories feeding each gate remain uncontrolled; no complete twin-prime proof or new Lean result is claimed.

## 5. The same boundary estimates force deeper subsequent packet contacts

There is a further weighted Kraft consequence that turns the very high type-specific loads into actual later events. For purposes of this additional counting only, keep the good packets of (4), and follow their distinct real birth sites y_C toward their ingress token. Stop also at the first high-fan-in source of the original route-independent mask from branch-combs.md; for any chosen fixed A>3 that mask contains O(w/L^A) source vertices with fan-in capped by D=O_A(H) on the remaining edges. As before all FULL routes still end at actual B0 under the hypothesis. This additional mask is merely a type of counted early exit on the residual tail.

These are now actual physical suffix paths from the completed-comb junctions, whose starting y_C need not be an antichain. At each physical site count at most ONE birth symbol (the packet completed at that real y_C) together with the distinct used incoming edges. At a site with at least two incoming options, counting a possible birth as one, count one packet meeting event. This introduces no additional physical capacity. Stop classes are static for this fixed common f (each site determines its full eventual τ); an ordinary collar entry stops before its chosen edge, a rare collar token stops at the first visited vertex inside its actual terminal's collar, and a mask stops before firing.

On the residual suffix forest the incoming-edge count plus possible birth is ≤D+1. If b(s) counts meeting events along the actual suffix of a packet born at s, the elementary Kraft identity gives, at each counted stop z,

    Σ_{s→z}(D+1)^{-b(s)} ≤ 1.

Indeed a sole birth contributes 1, unary nodes have no effect, and a node with two or more incoming options divides their combined sums (including 1 for a birth, if present) by D+1. Induct on the actual descending forest. In a class of at most b_t stopping sites, packets of event depth <k therefore carry combined original-root mass at most

    D^j b_t (D+1)^{k−1}.                                  (5)

The factor D^j is the true upper packet weight from the disjoint upstream extraction, not a fictitious common token capacity. For any fixed ε>0 with a+η+ε<1 the upper count (5) is o(N) for each of the following class-specific choices of k (floor the displayed numbers):

- ordinary nonrare boundary entry: k=(1−a−η−ε)H/log H;
- nonrare entry with actual label r≥exp(L^β): k=(1−a+2β−η−ε)H/log H;
- entry to a rare actual boundary's collar: k=(2−a−η−ε)H/log H;
- high-fan-in exceptional source reached earlier on this residual tail: k=(A−2−η−ε)H/log H.

Thus apart from o(N) total initial roots, their upstream completed j-comb packet has a corresponding additional real tail depth of at least k meeting events up to its assigned stop of that type, requiring at least k−1 further actual physical moves. At each such site choose a different incoming option from the one on the specified spine, and from it choose a packet start; in case that option is a birth at the site its connecting tooth has length zero. The chosen k other packet origins are distinct: their other-side subtrees in this suffix forest are disjoint. Every one of the k+1 involved packets contains a genuine upstream j-comb, and those original upstream combs are physically pairwise disjoint and supply at least (j+1)(k+1) distinct original roots. The connecting suffix teeth are also mutually physically disjoint until their individual spine meetings (with a length-zero tooth at a birth).

A packet birth on an existing physical suffix does NOT prove that the extended histories from all the original roots first meet at that birth. Nor are the upstream combs asserted disjoint from one another's later connecting tails. This distinction is necessary when the original cap is removed for the classification by actual boundary. Equation (5) uses only one birth symbol per actual completed junction and one physical vertex per suffix site. The type-specific extra depth follows from the arithmetic boundary upper counts; using the undifferentiated C' alone would lose the additional 2β or the improvement for rare boundary labels. It is a structural requirement on the actual long tails, not an exclusion of them. All type-specific counts and the weighted inequality are compatible with high downstream concentration, which is still the missing arithmetic upper bound.
