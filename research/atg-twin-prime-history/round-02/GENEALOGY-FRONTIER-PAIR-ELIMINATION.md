# Exact adjacent-frontier elimination and a common parent spectral contact

A single concrete attempt on the actual ancestor-closed frontier array. The result below uses the numerical identity D(v)−v=−2e(v) to perform exact common differences; it does not produce the requested accumulated non-flattening gain.

## One actual adjacent pair and its two replacements

Stop expansion at the chosen high-label/depth horizon in the real genealogy. For each ancestor-closed set I of expanded internal occurrences let

    a_I=p prod_{v∈I} D(v)/v ,     D(v)=v−2e(v).

It is the actual product of the unexpanded frontier labels, hence a positive integer. As in the supplied high-label setting all such a_I are p(1+O(B_j/Y)); no independent residue assignment is made. Let v be a current frontier node eligible for expansion, and q an actual child eligible for the next expansion. Define

    a00=a_I,  a10=a_(I∪{v}),  a11=a_(I∪{v,q}).

The bit pattern 01 is not an allowed ancestor-closed history. The two genuine adjacent differences are

    ∆1=a10−a00=−2e(v)a00/v,
    ∆2=a11−a10=−2e(q)a10/q.

Thus the exact inexpensive relation is

    ∆2=κ_(v,q)∆1,       κ_(v,q)=e(q)e(v) D(v)/q,
    a11−(1+κ_(v,q))a10+κ_(v,q)a00=0.                  (1)

The integer κ is minus the product of the signed values z_w=e(w)w of the other actual children of v. At a selected distinct high q (q appears only once in this truncated tree), a00,a11,∆1,∆2,κ are all units at q, whereas a10 has valuation one. In particular a11≡−κ a00 mod q. This is an exact relation between the two adjacent replacements in the *same* input, not an identification of all sibling products with a global scalar. The condition q unique is relevant to these unit statements, not to the rational identity (1).

There is a genuinely common **parent spectral parameter** after the first exact elimination:

    Z_v=a10/∆1=−D(v)/(2e(v))=1−v/(2e(v)).             (2)

It is independent both of the entire other expanded history I and of which child q is selected. At every actual child q of v, Z_v≡0 mod q; at v, Z_v≡1 mod v. In fact gcd(a00,a10)=a00/v, since gcd(v,D(v))=1, and dividing by this genuine shared factor leaves the primitive pair (v,D(v)). Thus one fixed two-pairing spectral pencil can see all the actual children of one parent at its zero contact and the actual parent at its one contact. For example for fixed integral EPR diagrams A (short) and B (long) one may use `v A+D(v) B`: at children the second coefficient vanishes, at v the first vanishes. Thus the long diagram occurs at the v-contact and the short diagram at all children, giving the familiar genuine per-parent local contact, with arch logarithmic height O(log v). This is a positive fixed comparison for a parent, not a procedure choosing independent flags at each child. The exact common divisor a00/v used in deriving it depends on I,v; it cannot be silently divided out of every entry of the full common tensor as one scalar.

## A common integer Möbius elimination on all ideal coefficients

There is a genuinely simultaneous use of every adjacent difference, rather than normalizing each adjacent pair individually. Write M_I for the maximal expanded occurrences in I, and J=I\M_I. The latter is still ancestor closed, and every v∈M_I is a genuine frontier occurrence of J. Use the single unitriangular integer transformation on ideal-labelled coefficients

    b_I=Σ_{U⊂M_I} (−1)^|U| a_(I\U).

Since every summand is one of the actual adjacent replacements of these independent maximal occurrences, this factors exactly:

    b_I=a_J prod_{v∈M_I}(D(v)/v−1)
       =±2^|M_I| prod_{w∈frontier(J)\M_I} w.          (3)

All removed factors have been cancelled through the actual equality D(v)−v=±2, not by ignoring any prime. The transform has diagonal entries 1 and only lower-ideal off-diagonal entries, hence an integer inverse. If the ideal label itself is a single common physical leg, this is one globally integral change of basis on that leg at every place. If the bits are at different physical positions, we do not assert that this full transform is a zero-cost local map.

Even allowing (3) for free does not produce cumulative-generation contacts. The remaining prime factors in each b_I are a **pruned true frontier**, an antichain of the original genealogy. For any antichain of labels ≥Y its product is at most p exp(O(B_j/Y)): expand only the connecting ancestors and telescope the true ratios D(v)/v; every such expanded ancestor is ≥Y, and there are at most B_j expanded occurrences. Thus the sum of selected distinct q log valuations of any single b_I is at most log p+O(B_j/Y). The exact common finite-difference elimination has removed factors, not transported the same large descendant mass through all levels simultaneously. Intermediate cases with an empty remaining frontier are just signed powers of 2. This result is independent of the choice of spatial geometry.

## Where the fixed-diagram comparison gets stuck

One possible attempt is to take one common ideal tensor `Σ_I a_I T_I`, where the fixed diagram T_I uses the two wiring choices at each expanded bit. At a selected q the surviving incident parent/child bit configurations have 00 or 11; 10 is suppressed by exactly the q-contact and 01 was never in the ideal support. In an alternating placement one might arrange that parent=0 and child=1 are the locally short choices. Then indeed the suppressed 10 would have been the two-long choice, a positive local candidate. But to use the two short choices together would require the illegal configuration 01; the surviving two branches each retain one long choice. If the short choices instead have the same bit, the opposite two-long branch survives. Cancellation of that branch by (1) requires the actual sibling coefficient κ and the two comparable configurations. For an ideal in which other siblings or lower descendants are already expanded, toggling the parent and its child to 00 is not allowed while keeping those other bits fixed: those configurations have no paired partner for that difference. A chain-wise local cancellation does not automatically extend across the actual tree.

There is a precise ceiling for an argument that uses only the maximum of the fixed wiring-diagram values. Let M=max_I H(T_I), and fix **one** maximizing ideal I*. At each selected q the purely coefficient-adjusted diagram maximum is

    M_q=max_I [H(T_I)−λ v_q(a_I) log q].

Since I* is among the allowed summands, `0≤M−M_q≤λ v_q(a_(I*)) log q`. The same I* works at every place. Its nonzero selected q valuations are a single frontier antichain. Consequently

    Σ_q (M−M_q) ≤ λ(log p+O(B_j/Y)).                 (4)

This observation says exactly why a soft sum upper estimate based on independent surviving diagrams or alternating long/short placements cannot certify the desired j-times gain; it does not assert that the H of a genuinely interfering tensor equals that diagram maximum. Additional interference could in principle change the comparison, but I obtained no such lower/upper pair on this fixed input. Likewise treating all the positive parent pencils (2) as separate tensor factors charges the height `Σ_v log v`, the very generation mass one is trying to amplify. Their primitive gcd elimination is not a shared scalar normalization of that product.

**Outcome.** The new exact adjacent-replacement identity (1), the common parent spectral contact (2), and the actual integer Möbius elimination (3) are valid on the genuine frontier array. They exhibit both a positive fixed parent contact and a concrete failure of the simplest common higher comparison. I have not found a noncommuting or non-recoverable fixed spectral geometry that realizes a j-fold gain after the real ±2 eliminations. No conclusion about finiteness of the terminal set is implied.
