# Round 83: an arithmetic obstruction to finite-state affine simulation of the two dynamics

The common boundary framework does not by itself give a relation between the actual Collatz and twin-prime conjectures. This note isolates a narrower, concrete class of possible direct reductions and proves their obstruction. It concerns formal affine simulation even before requiring true intermediate primes. It does not rule out nonlinear, branching, analytic or nonlocal logical reductions.

## 1. Slopes of literal selected ATG paths

For every true six-unit prime p set U(p)=epsilon(p)p, so U(p)=1 modulo 6. At a nonterminal prime, write its literal signed child factors U(q_i). Since D(p)=p-2 epsilon(p) and the product of their signs is -epsilon(p),

    U(p)=2-product_i U(q_i).

In a selected parent-child path fix the product C of the signed siblings at a given edge. The actual path relation is the affine equation

    x=2-C y,                                               (1)

where x is the signed parent value, y the signed child value, and C is a nonzero signed six-unit integer. For a terminal-pair edge the same formula holds with C=1. Solving in the other direction gives y=(2-x)/C. Thus every actual-edge forward or reverse affine slope, with the sibling coefficient fixed, belongs to

    H={s in Q^*: v_2(s)=v_3(s)=0}.

Every finite word of such affine moves, through arbitrary fixed six-unit sibling cofactors and either orientation, also has slope in H. This is a statement about a word on its given arithmetic parameters; it does not assert that a formal word stays prime. Branching operations with several simultaneously free child variables are deliberately outside this single-variable assertion.

A usual or relaxed Collatz word has affine slope 3^a/2^b, where a and b count its U:x->3x+1 and D:x->x/2 steps. Every nonempty forward word has valuation pair

    (v_2,v_3)=(-b,a) != (0,0).

Fixed rational affine conjugacy leaves the slope of an affine map unchanged. Therefore no nonempty Collatz word is an exact affine conjugate of a finite fixed-cofactor ATG path word. The same argument applies to the accelerated odd move (3x+1)/2 and even halving.

This simple distinction shows that the two primitive arithmetic words use opposite local structures: Collatz's slopes carry an intrinsic budget at the places 2 and 3; the signed prime path slopes are units there. The distinction survives exact integer endpoint checks.

## 2. Finite-state affine charts cannot fix the valuation mismatch

Here is a stronger finite-chart statement. Suppose a candidate simulation uses a finite set of charts

    phi_i(n)=A_i n+B_i,   A_i in Q^*, B_i in Q.

A simulated transition is a nonempty forward Collatz word w, from chart i to chart j, together with a finite ATG selected-path word F whose fixed signed sibling cofactors are six-units. Require an exact identity on the associated arithmetic-cylinder domain:

    phi_j(w(n))=F(phi_i(n)).                               (2)

It suffices that the equality holds for two distinct values of n in the same chart/word/fixed-cofactor transition, since then the affine maps agree identically. This is the natural type of identity checked by finite residue-class affine certificates. If a simulation instead chooses a different sibling cofactor for each individual n, with no such affine word identity, the following theorem is not a statement about that simulation.

Let w have counts a,b. Comparing slopes in (2) gives

    (A_j/A_i) 3^a/2^b = slope(F) in H,
    v_2(A_j)-v_2(A_i) = b,
    v_3(A_j)-v_3(A_i) = -a.                               (3)

**Theorem.** Any concatenation of transitions satisfying (2) and using this finite set of charts consumes boundedly many Collatz operations. In particular no such finite-chart exact simulation can encode all finite pieces of genuine forward Collatz trajectories, or all words of the relaxed process.

Indeed sum (3) along the concatenation. The total number of halvings is a telescoping difference of v_2(A_i), bounded by the diameter of this finite set of valuations; the total number of multiplications is bounded by the diameter of the v_3(A_i) values. Since every transition is nonempty, the length is bounded by the sum of these two diameters. For an actual positive-integer deterministic trajectory the failure is already witnessed by the arbitrary-length pure-even tower n=2^k m, m>4 fixed odd. Its k successive halvings are legal ordinary Collatz steps and avoid the known small target before the end. Any simulation whose transitions cover that finite piece would consume k halvings, contrary to the uniform chart bound for sufficiently large k.

The argument does not depend on the number of affine word choices per transition, the residue precision, or primality of any intermediate value. It applies even if every allowed arithmetic domain has been verified by a complete finite strip covering. The obstruction is at the exact affine slope identities, prior to all questions about positive density or true-prime lifting.

### Rational-chart and reverse-direction strengthening

The independent audit extends this obstruction to a finite family of arbitrary nonconstant rational-function charts phi_i in Q(n), provided each simulated transition is an exact rational identity (equality on an infinite arithmetic cylinder suffices). Write the first nonconstant term in the Laurent expansion at infinity of phi_i as A_i n^{d_i}: d_i>0 for a pole (leading power), and d_i<0 after subtracting the finite limit if the chart has a finite limit at infinity. In either case A_i is nonzero rational and d_i is a nonzero integer. Composition with a nonconstant affine word preserves this order d_i; a nonconstant affine postcomposition preserves it too. Identity (2) therefore forces d_j=d_i=d, and matching the first nonconstant coefficient gives

    (A_j/A_i) (3^a/2^b)^d = slope(F) in H.

The valuation differences in (3) are now multiplied by d. Along a concatenation d stays fixed and nonzero, so the finite chart valuations bound the nonnegative total counts b,a just as before. A rational identity on an infinite set away from the finite poles follows from the elementary polynomial zero principle; equality on only two points was used solely for affine charts. Thus exact finite rational-chart simulation, not just affine charts, is excluded.

There is also a reverse-direction obstruction of the same type. If a genuine selected ATG affine word F is encoded by a nonempty forward Collatz word w with phi_j(F(x))=w(phi_i(x)) as an exact chart identity, the first nonconstant Laurent coefficients give

    v_2(A_j)-v_2(A_i) = -b,
    v_3(A_j)-v_3(A_i) = a,

with a fixed common nonzero Laurent order d dividing the corresponding coefficient identity as appropriate (equivalently the ATG slope to its d-th power is still in H). More explicitly the right-hand Collatz slope is 3^a/2^b and the left-hand factor slope(F)^d is a unit at 2,3, so these displayed differences are exactly as written. Again the finite valuation range bounds the total lengths. Actual ATG selected-child chains have arbitrarily large finite length, unconditionally: start with any true prime q>3 and choose a larger true prime p in the reduced CRT class p=2 mod q and p=1 mod 6, with p>5q+2 by Dirichlet. Then p-2 has q as a literal child and a cofactor greater than one, so p is genuinely nonterminal. Repeat to produce arbitrary length, and read the resulting chain downwards. Therefore a finite family of exact rational charts that assigns at least one forward Collatz operation to every such actual selected step cannot cover all these chains either. Zero-length simulations, coefficients chosen separately for individual points, or transitions without exact identities remain outside the claim.

## 3. Consequence and limitations

The obstruction is a valuation-cocycle test: a finite change of chart supplies only a bounded potential v_p(A_i), whereas a forward Collatz word consumes an unbounded nonnegative vector of valuation increments. In the ATG single-path arithmetic that vector is zero at the two special places. To match them by this sort of exact simulation, one must introduce an unbounded valuation budget (as in the variable step counts and real ratio of the Price proof), change the set of allowed arithmetic operations, or abandon fixed-cofactor single-variable exact affine/rational-chart simulation. In particular relaxing the prime predicate alone does not resolve the fixed-chart slope obstruction.

This is a real non-embedding theorem for a precise class of proposed finite-state logical reductions, not an independence theorem for the actual arithmetic conjectures. It does not rule out variable or nonlinear encodings, genuinely variable multi-child geometry, countable charts with unbounded valuation potential, nonlocal spectral/entropy principles, or a direct logical implication unrelated to affine-word simulation. Those remain meaningful common-theory territory.

It complements the endpoint-legality theorem: integer denominator defects are absorbing under the relaxed Collatz affine multiplication/division grammar, whereas primality of intermediate ATG vertices is not. These are distinct obstructions. A common proof method would need to accommodate both the unbounded valuation budget and the actual prime-lifting/boundary-flux issue, rather than treating a finite congruence state as a complete encoding of both dynamics.
