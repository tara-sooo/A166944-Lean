# R59: simultaneous two-place saturation from known terminal residues

This extends R58's single-prime-power residue closure to a *common word* at any two distinct odd prime powers with both moduli at least 11. It is an exact finite-group statement, not a prime-distribution theorem. In particular it applies to any two missing-prime moduli for the actual 23-zero history (5 and 7 are not missing).

Let p,q>=11 be distinct primes, a,b positive integers, and let H be a subgroup of

    (Z/p^a Z)^* × (Z/q^b Z)^*

containing the diagonal residue pairs of both signed terminal seeds -5 and 7. Suppose H is closed under componentwise reflection (x,y) -> (2-x,2-y) whenever both reflected coordinates are units. Then H is the full product.

## 1. Two facts about finite-field multiplicative cosets

If K is a nontrivial subgroup of F_l^*, then the sum over any coset C of K is zero. If 2 is not in C, reflection cannot map all of C into one coset of K: the cardinalities make the image another full coset, whereas its sum is 2|K|, nonzero modulo l.

The following almost-reflection fact will also be used. Suppose A<=F_l^* has m elements, m>=6, and reflection permutes A minus an exceptional set D with r=|D|<=2. Then A must be full.

Indeed, for 1<=j<m the sum of x^j over A is zero. Therefore

    sum_(d in D) ((2-d)^j - d^j) - m*2^j = 0 in F_l,  1<=j<m.       (1)

The left sides are the power sums of a signed list of at most 2r+1 distinct **nonzero** bases, with repetitions combined. Zero bases, if present, vanish for j>=1. For any list of h distinct nonzero bases u_i, the matrix (u_i^j)_(1<=j<=h) has nonzero determinant: it is a Vandermonde matrix times the nonzero column factors u_i. Here h<=5 and m-1>=5, so (1) forces every combined coefficient to vanish. The coefficient of the base 2 is exactly -m - 1_(2 in D), since 2-d=2 would require d=0, not a unit. If A is a proper subgroup with m>=6, then m<= (l-1)/2, so this coefficient cannot vanish modulo l. This is the contradiction.

## 2. The squarefree two-place assertion

First reduce to p and q. Denote the projections of H by A<=F_p^*, B<=F_q^*, and their individual kernels by

    K_A = {x:(x,1) in H},  K_B = {y:(1,y) in H}.

The standard elementary subdirect-product correspondence says that H defines an isomorphism A/K_A -> B/K_B: for each x choose a compatible y; its coset is independent of the choice, gives a surjective homomorphism, and has kernel K_A. Write d for the common quotient size.

If both kernels have size at least two, every x in A with x!=2 has a compatible y!=2, and conversely. Hence each projection is reflection-stable and, by R58 section 1, full. If d>1, choose a K_B-coset not containing 2 (there is at most one coset containing 2). In its paired K_A-coset choose x!=2, possible because |K_A|>=2. All y in that B-coset reflect with this x, so the reflected y all lie in the same K_B-coset, contradicting section 1. Thus d=1, giving the full product.

If exactly one kernel is trivial, by exchanging coordinates take K_A trivial and |K_B|>=2. The same freedom in B makes A reflection-stable and full, so d=|A|=p-1>=10. Choose a quotient label x in A other than 2 whose paired K_B-coset does not contain 2; at most two labels have been excluded. Reflection with x sends that entire coset into one K_B-coset, again impossible.

Finally, if both kernels are trivial then H is the graph of an isomorphism A -> B and m=|A|=|B|. Both elements -5,7 belong to A and B. For m=1,2,3,4,5 the respective gcds of ((-5)^m-1) and (7^m-1) are 6,24,18,48,6. No prime >=11 divides any of them, so m>=6. The subset of H with neither coordinate 2 is permuted by reflection; in either projection it removes at most two elements since the correspondence is bijective. The almost-reflection fact proves A and B are both full. This would give the same sizes p-1 and q-1, impossible for distinct primes.

The only remaining case is the full product at p,q.

## 3. Lifting to independent prime powers

Now let H be as in the statement at p^a,q^b. Its projection H_0 modulo p,q satisfies the squarefree hypotheses (unit reflection is detected modulo p and q), hence is full.

Keep A,B,K_A,K_B as the projections and kernels in the full unit groups. Bars denote reduction modulo the corresponding prime. The image of K_B modulo q has at least two elements. To see this, let A_1 be the elements of A reducing to 1 modulo p. This is a subgroup of the principal p-units, hence a p-group. For x in A_1 choose a y with (x,y) in H; its class in F_q^*/bar K_B is independent of the choice and defines a homomorphism from A_1. Full H_0 makes this homomorphism onto: every y residue can be paired with x congruent to 1 modulo p. Thus the index of bar K_B is a p-power, which is odd. Since q-1 is even, |bar K_B| is even and at least two. Symmetrically |bar K_A|>=2.

This shows that for **each** x in A with 2-x a p-unit, a compatible y can be chosen with residue different from 2 modulo q, by varying its K_B-coset. Hence A is individually reflection-stable, and B is too. Each contains the required nontrivial seed reduction. R58 now implies both full prime-power unit groups.

If the common quotient H defines between A and B has size d>1, consider the following possibilities. If bar K_B is proper in F_q^*, some coset in B/K_B has residue set avoiding 2. In its compatible K_A-coset one can choose x with reduction not 2, since |bar K_A|>=2. Reflection maps the entire chosen B-coset into one K_B-coset. The sum of either coset is 0 modulo q^b: multiplication by an element of K_B whose reduction is not 1 leaves the coset invariant, and its difference from 1 is a q-unit. Reflection equality would then force q^b to divide 2|K_B|, impossible because |K_B| divides phi(q^b) and q is odd. Similarly bar K_A cannot be proper. But if both kernel projections to the base fields are full, d is simultaneously a power of p and a power of q (the quotient of each full group is then an image of its principal-unit group). Thus d=1. This contradiction establishes the full product.

## 4. Application to the formal signed genealogy

Use the same grammar as R58, now with paired residues and a common product of earlier formal tree values in the two coordinates. The multiplicative subgroup generated by all reachable unit pairs is reflection-stable: any group element can be expressed as a positive product of reached pairs, with at least two factors by appending a seed order. The argument above makes that subgroup full. For any pair (c,d) with neither coordinate 0 or 2 modulo its base prime, the paired residue (2-c,2-d) is a unit pair, so a single formal product and one reflection reach (c,d).

Moreover the logarithmic-depth argument of R58 applies verbatim to the full product, using strict subgroup growth by at least a factor of two until stable. The leaves remain among the two known endpoints 5 and 7. All products and reflections use the same word in both places.

This is stronger than independent local reachability at each place, which alone would not prove any simultaneous statement. It does not assert the primeness of the internal numeric reconstruction, and does not cover three or an arbitrary number of prime-power places. The common-word local obstruction and the signed Ford weighted trace contraction from R58 are compatible: accessible residue states can all occur in a formal grammar, yet the weight of closed histories may be exponentially small.
