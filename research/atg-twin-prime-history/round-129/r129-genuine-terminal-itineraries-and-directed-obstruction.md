# Genuine Collatz itineraries through every fixed terminal pattern, and the limit of directed shift-2 transport

This tests the mixed formula of R128 mixed-predicate-periods.md on the actual positive Collatz map and true ATG labels. It uses the same \(B(n)\), \(\mathcal L\), \(V\) and
\[
                 S(n)=B(n)\land\exists t\,V(n+1,t).
\]
No claim of a new implication between the two conjectures is made. The test below succeeds in producing arbitrarily prescribed finite histories of divisibility by **already genuine** labels, with true convergence of the entire trajectory; it fails to rule out a numerical period containing those same labels. We then give a separate exact obstruction to uniform directed affine transport of a padded prime to its shift-2 neighbor or fixed child. This is not an obstruction to individual long paths or common eventual futures.

## 1. The actual shifted Collatz dynamics

Set \(x=n+1\ge2\) and use the positive shortcut \(T\). Its conjugate on \(x\) is exactly
\[
 F(x)=\begin{cases}
 3x/2, &x\text{ even},\\
 (x+1)/2,&x\text{ odd}.
 \end{cases}                                               \tag{1}
\]
In particular \(F^i(x)-1=T^i(n)\) at every date, and eventual arrival at \(x=2\) is equivalent to actual ordinary convergence of \(n\). Positivity \(x\ge2\) is preserved. The prime 2 and 3 factors in this formula have no effect on divisibility by a genuine terminal label.

Fix any finite nonempty set \(\mathcal T\subset\mathcal L\) of given true lower twin labels, and let \(Q=\prod_{t\in\mathcal T}t\). It is coprime to 6. Both residue maps associated to (1), regarded provisionally as algebraic maps on all \(r\in\mathbb Z/Q\mathbb Z\), are permutations:
\[
                 g_0(r)=3r/2,\qquad g_1(r)=(r+1)/2 .
\]
Here inverses of 2 are taken modulo odd \(Q\), and the subscript indicates the desired parity in the actual lift. Both permutation orders divide \(\varphi(Q)\): \(g_0\) is multiplication by the unit \(3/2\), and \(g_1\) is multiplication by \(1/2\) after shifting the fixed point to 1. Moreover
\[
 g_0g_1(r)=3r/4+3/4,\qquad g_1g_0(r)=3r/4+1/2 .
\]
Thus \(g_0g_1(g_1g_0)^{-1}\) is translation by \(1/4\), a unit translation. Each inverse permutation can be replaced by a nonnegative power of the corresponding generator, so this translation has a positive-word representative using at most \(2\varphi(Q)\) symbols (zero repetitions are allowed for an inverse which is the identity). Repeating it at most \(Q\) times takes any residue to any other residue; for the same residue one can use a full \(Q\) translations if a strictly later time is required.

Consequently for any finite list of desired residues \(r_0,\ldots,r_k\) there is one finite even/odd word, of length at most \(2kQ\varphi(Q)\), and selected increasing dates starting at 0, whose algebraic residue itinerary starts at \(r_0\) and visits \(r_i\) at its specified date. This bound concerns the finite word, not the size of a true convergent representative.

## 2. Lift the same word to actual integer orbits

Every finite prescribed parity word of length \(d\) in (1) is attained exactly on one input residue modulo \(2^d\). To verify this, on a fixed prefix of length \(i\) the expression has integer outputs of the form
\[
        F^i(x)=(3^{a_i}x+c_i)/2^i,
\]
where \(a_i\) counts the even branches. Changing the unread high input by \(2^i\) preserves the prefix and changes that output by the odd integer \(3^{a_i}\). Hence the next bit specifies either parity uniquely. This proves the inductive assertion, including the initial bit. Restrict to sufficiently large \(x\) so that all inputs are positive in the required domain; in fact \(x\ge2\) already suffices. By the CRT, we can intersect its one \(2^d\)-class with the chosen \(r_0\bmod Q\).

Use the precisely cited [Monks arithmetic-progression sufficiency theorem, Theorem 1.1](https://monks.scranton.edu/content/pubs/SufficiencyRev4.pdf#page=2), as checked in R128: every infinite arithmetic progression of positive starts has a member merging with any specified positive orbit under the shortcut map. Apply it to \(n=x-1\) on the resulting progression. Every tail is again such a progression. Hence:

* There are arbitrarily large actual convergent starts whose \(x\)-trajectory follows the whole prescribed word and visits every target residue at those dates.
* More generally, for **any already specified positive start** \(z\), there are arbitrarily large actual starts with the identical word and residue itinerary whose trajectory eventually merges with that of \(z\). In particular if an actual nonconvergent \(z\) exists, the very same entire finite itinerary is available on actual nonconvergent trajectories as well. This is conditional on existence of such a \(z\), not a claim that it exists.

The theorem is not a statement about arbitrary primes in an orbit and supplies no bound on the first representative merging with \(z\). The use of Monks is an external paper theorem; the finite residue and parity lifts above are direct paper arguments.

For every subset \(U\subset\mathcal T\) prescribe a residue by requiring \(r=0\bmod t\) for \(t\in U\), \(r=1\bmod t\) for the others. All such classes exist by the CRT. Thus **on one and the same actual convergent trajectory**, the intersection of the terminal-divisor set with \(\mathcal T\) can visit any prescribed finite string of these subsets, in any order and including repetitions.

The conclusion is about the known-label intersection. At a date where that intersection is nonempty the actual \(S(F^i(x)-1)\) is one, because the orbit is genuinely convergent. An empty intersection does not, in the absence of a finite-palette assumption or another actual certificate, imply that no other genuine label divides the number. If \(\mathcal T=\mathcal L\) happens to be finite, then the intersection is the exact full set and the actual \(S\)-itinerary is precisely the corresponding pattern of emptiness/nonemptiness. For a nonconvergent member of the same drive, under the stipulated existence alternative, \(B=0\) at every date and hence actual \(S=0\), even at the same nonempty known-label divisibilities.

**A real short example.** The actual shortcut orbit from \(n=54\), in \(x=n+1\) coordinates, visits the following values:
\[
 \begin{array}{c|rrrrr}
 i&0&1&19&26&48\\ \hline
 x_i&55&28&176&335&1155\\
 \{p\in\{5,11\}:p\mid x_i\}&\{5,11\}&\varnothing&\{11\}&\{5\}&\{5,11\}
 \end{array}
\]
It reaches \(x=3\) at step 70 and \(x=2\) at step 71. Both 5 and 11 are genuine lower twin labels. At the empty entry \(28=4\cdot7\) there is no actual terminal lower label (7 has the wrong class), so even the full actual \(S\) at that position is zero. A finite replay script verifies this given trajectory. It does not certify an asymptotic implication.

## 3. Why the numerical candidate period survives this test

If ordinary Collatz is true and \(\mathcal L\) is finite, take \(Q\) to be its actual complete product. Then \(S(n)\) is exactly the periodic arithmetic union \(\bigvee_{t\in\mathcal L} t\mid n+1\), already with period \(Q\) as in R128. The arbitrary true convergent itineraries just constructed through **all** these subsets are perfectly consistent with that period. They prove rich temporal patterns along a trajectory and do not produce unequal values of \(S\) at two inputs congruent modulo \(Q\).

This remains true if many more genuine starts or longer finite itineraries are used: if both inputs have \(B=1\) and their known terminal-mask residues agree modulo \(Q\), no known label in that product can distinguish them. To make a cofinal period counterexample using a label at the positive witness while certifying the other input has no exact terminal divisor, R128 already showed that an actual label outside \(Q\) is required. The dynamic itinerary test has generated no such label.

There is a separate genuine-prime variant but with an important hypothesis boundary. If the initial residue \(r_0\bmod Q\) is a unit, prescribe also an odd initial parity (then plan the rest of the residue word after its \(g_1\)-step). The actual initial class modulo \(Q2^d\) is reduced. Dirichlet's theorem, rather than Monks, gives arbitrarily large true primes \(x\) in it, all with the prescribed finite itinerary. For example prescribe \(x\equiv-2\bmod5\) and choose \(x\equiv5\bmod6\) as well: then \(x+2\) is composite and the true prime \(x\) is not a lower terminal label, so \(S(x-1)=0\) regardless of its eventual orbit. The later nonempty label intersections do not certify \(B=1\) on these prime starts. Monks's genuine convergent representatives and Dirichlet's prime representatives cannot be identified. Under the assumption of \({\sf C}\) the latter are convergent too, but in the finite-palette alternative their temporal patterns are still fully compatible with the same numerical period. This is the remaining actual arithmetic/dynamical joint-supply cost, not a proof that it cannot be met by some different method.

## 4. Direct affine transport to a physical shift-2 neighbor fails as an identity

There is another precise limit to this natural shifted-coordinate bridge. Let \(p\) vary over odd positive integers (in particular true primes) and start \(x=b p\) with any fixed positive integer padding \(b\). After stripping the initial powers of 2 by the even branch of (1), the state is \(b'p\) with \(b'\) odd. A word entirely before this first odd state gives only a scalar multiple of \(p\); it cannot be identically a nonzero scalar multiple of \(p+2\) or \(p-2\).

Every nonempty actual word from the first odd state has numerator
\[
                       (3^a b'p+c)/2^k                       \tag{2}
\]
with \(k\ge1\) and **odd** integer offset \(c\). Indeed its first branch must be odd, giving offset one. On each later branch the offset is either multiplied by 3 or has \(2^k\) added at the then current \(k\ge1\), preserving oddness. This is an affine formula on the relevant parity cylinder. If (2) were identically equal to \(\lambda(p\pm2)\) for any fixed nonzero rational \(\lambda\), comparing slopes would force \(2^k\lambda=3^a b'\). Comparing intercepts would force \(c=\pm2\cdot3^a b'\), an even integer, impossible. In particular a literal shift-2 prime mate, or a fixed physical child \((p\pm2)/e\) with given cofactor \(e\), cannot arise by such a common directed affine identity even after an arbitrary fixed rational scaling. No assumed primality or recovery procedure enters this obstruction.

For fixed finite menus of input paddings and output rational scalars, each specified parity word therefore gives at most one exceptional input \(p\) satisfying the equality; distinct affine functions have at most one common value in their parameter. If all words of length at most \(K\) are allowed, the number of exceptional inputs is at most the product of the two menu sizes times \(2(2^{K+1}-1)\), the factor 2 counting signs. For \(K\le\eta\log_2 X\) with fixed \(\eta<1\) and menus of fixed finite size, this is \(O(X^\eta)\); by the ordinary PNT the fraction of genuine primes of height \(X\) so covered is \(o(1)\). This count allows varying the word with the input, not merely one fixed clock.

The statement excludes a uniform directed affine identity or a short-word finite-menu covering by these multiplicatively padded coordinates. It does not exclude actual isolated prime paths, variable cofactor/scalar menus of growing cardinality, longer trajectories, or two-ended eventual merger. In particular it is not a claim about the existence of arbitrary time-unbounded Collatz paths between specified starts. Those are precisely where new information, rather than the fixed-label residue control above, would be needed.

## 5. Outcome for the proposed implication

The dynamic test yields true one-orbit source richness with explicit finite residue-word costs and an exact first step parity obstruction to the direct padded transport. Neither is a new proof of \( {\sf C}\Rightarrow{\sf I}\). A putative proof of nonperiodicity of \(S\) must still produce a real terminal beyond a candidate complete palette or an actual countercomponent, or invoke an independent principle not captured by these finite residue itineraries. In particular using the true common finite drive to assert that the prime witnesses are also convergent, or to infer new prime-pair terminals, would be an unsupported joint-selection step.

This is a paper proof with the stated Monks and Dirichlet external inputs, plus the finite replay only. No new Lean formalization or signed Chen-residual estimate is claimed.
