# One flat arithmetic connection: noncommuting, cofactor-sensitive jets on every genuine prime edge

This gives explicit, data-independent polynomials for the whole original graph. No terminal certificate follows just by multiplying prime-specific local residues; the last section identifies the precise obstruction. There is no conjectural assumption on the primes in this result.

## Three polynomials that work at once for every prime, edge and cut

Let R=Z[1/6], D={−2,−1,0,1,2}, G(T)=∏_{j∈D}(T−j). For an integer a≥1 let J_a and U_a be the unique polynomials of degree <5a over R satisfying at every j∈D
  J_a(T) ≡ j,  U_a(T) ≡ u(j)  mod (T−j)^a,
where u(±1)=0 and u(0)=u(±2)=1. Put P_a(T)=T−J_a(T). The five ideals are pairwise comaximal over R since all nonzero differences divide 12. The Chinese remainder theorem for polynomials or ordinary Hermite interpolation constructs the unique representatives without any integer-graph input.

Uniform height, including when a grows: for Q_j=∏_{t≠j}(T−t), the j-idempotent is Q_j(T)^a times the Taylor polynomial of Q_j(j+s)^(−a) of degree a−1 evaluated at s=T−j. Here the absolute product ∏_{t≠j}|j−t| is one of 4,6,24 and divides 24; each individual nonzero difference |j−t| divides 12. A common coefficient denominator of all three polynomials divides 24^a·12^(a−1). The absolute values of the Taylor coefficients at order m<a are bounded by binom(4a+m−1,m)≤2^(5a): use the four binomial power series and |j−t|≥1. Also ||Q_j||₁≤36 and ||(T−j)^m||₁≤3^m. Summation gives coefficient one-norm exp(O(a)); at |v|≤2X all rational entries have logarithmic height O(a log(2X)) with an absolute constant. There is no separate contribution for every prime incidence or edge length.

An original edge of prime p≥5 has x=pk+σ, y=p(k−1)+τ with σ∈{±1}, e=p−d(p)∈{±1}, τ=σ+e. In Z_(p) modulo p^a the exact evaluations reduce to
  (U,J,P)(x)=(0, σ, pk),     (U,J,P)(y)=(1,σ+e,p(k−1)).
In particular P_a(x)−P_a(y)≡p mod p^a simultaneously on *all* options, including those of opposed residue classes. This is an inhomogeneous prime-label cocycle, not the homogeneous congruence classified in [§4 of the signal audit](tensor-history.md). By subtracting P_a and applying that classification, the set of rational polynomial solutions valid for all but finitely many prime labels is precisely P_a+c+G^a S. For example
  P₂(T)=G(T)(35T⁴−155T²+72)/288.
At the two ends of a p-edge the *integral local* linear forms J−eU, P+pU give the same pair (σ,pk). Thus the physical source sign and its true cofactor mod p^(a−1) can be recovered. Division by p is only on such incident data; it is not an uncharged integral change on the entire ambient space.

## A noncommuting simultaneous transport, not a product of scalar signatures

Write g(A,B,C) for the upper triangular 4×4 unipotent block matrix with diagonal (1,1,I₂), entries (1,2)=A, row-block (2,3:4)=B∈R², and row-block (1,3:4)=C∈R². Its product is
  g(A,B,C)g(A',B',C')=g(A+A',B+B',C+C'+A B').
One global gauge is V(v)=g(U(v),(J(v),P(v)),(0,0)). For an actual oriented edge e:x→y let M_e=V(x)V(y)^(−1). Modulo its own p^a, this *same matrix* has the explicit representative
  Λ_e=g(−1,(−e,p),(σ+e, p(k−1))).
Here e in the numerical formula denotes the residue sign ±1. In particular this includes where in the p-branch it fired, not only the name of p. Reversed edge orientations use inverse matrices. The ideal tokens for two differently labelled fires have commutator (g h g^−1 h^−1)
  g(0,(0,0),(e_r−e_p,p−r)).
Thus the nodes' ordering cannot be discarded in this representation. This is a calculation for two nominal tokens; it is **not** a claim that an r-edge may freely be replaced by its r-adic token inside a computation modulo p.

A useful simultaneous statement with the right quantifiers is stronger than checking one edge at a time. For any finite oriented walk, at each fixed place p *replace every occurrence of every p-edge in its correct order* by its actual token Λ (and every inverse by the inverse); leave other matrices unchanged. The ordered product then equals V(start)V(end)^−1 modulo p^a. This holds simultaneously for every p, with one shared rational pair of boundary gauges. No factor equal to the length of the walk enters the global product's logarithmic height, which remains O(a log(2X)) even for arbitrarily long or backtracking walks inside the strip. At an unlabelled exceptional site the endpoints, not a free variable per intermediate step, still control the exact product.

A genuine four-edge diamond previously exhibited on this branch has a +,+ arm with labels 1021,1291 and a −,− arm with labels 1049,1259, all from the same physical root to the same physical landing. The two global matrix products agree identically. The products of the four “own-prime” tokens do not agree rationally (their B-blocks already record sign and prime-sum differences); at each **single** place the order-respecting substitution above does agree to all requested digits. This demonstrates the exact logical difference between local transport and global assembly, on the true arithmetic graph rather than a formal word.

## The actual residual after all history is propagated

With any common descending policy f, let ν(v) be the sum of its prime labels to its actual stopping site, ν=0 at stops, |ν(v)|≤(7/6)|v−stop|. Then ν−P_a is a nontrivial history-dependent scalar invariant mod p^a on each of its own p-edges; the same holds after adding G^a S for any fixed polynomial S. For an alternative edge x→y not selected by f, the exact local error of ν−P_a modulo p^a is ν(x)−ν(y)−p. It is not free to equate two policies at a shared source. The real twisted sign-period of the diamond above persists despite the simultaneous polynomial jet existing at every precision.

For one route per start, transporting unconstrained 4-vectors from the C physically distinct stops has matrix
  diag(V(s)) · (endpoint incidence ⊗ I₄) · diag(V(τ)^−1).
All changes of basis are unimodular over R, so this raw map has rank 4C at every p≥5 as well as over Q, and no p-torsion. Its largest absolute height (entry height) remains O(a log(2X)). The formal noncommutativity, nonconstant cofactor recovery and exceptionally low global endpoint height therefore *coexist* with the full ordinary saturation of this raw boundary map. To gain a contradiction requires a real projection/difference or genuinely interacting constraints which survive this cancellation and satisfy a strict arithmetic height or capacity inequality. [The signed-boundary examples](shared-boundary.md) and [the Green residual](green-boundary.md) quantify this issue on actual multi-arm paths. No proof of twin-prime infinitude is claimed.

**Check:** python3 -B check_jet_connection.py. Exact rational interpolation at a=1,…,5, all edges of a finite real cut, two coherent transports through the original twisted diamond, substitutions at each prime separately, and the noncommuting nominal token products. This computational check is separate from the universal paper proof.

The denominator-cleared second-order assertion has also been checked in [TwoDigitJet.lean](TwoDigitJet.lean), Lean 4.33.1, with `-DwarningAsError=true -E hasSorry`: exit 0; `edge_prime_jet` uses only propext, Classical.choice, Quot.sound. It proves the integer divisibility for every p,k and all four sign pairs. It does not formalize the arbitrary-precision transport, the sieve construction, external ATG, or twin-prime infinitude. The independent [finite tree check](check_exact_trees.py) confirms both signs, exact legal options and reverse uniqueness through cutoff 129600 at two concrete roots with 14 different physical vertices; it does not test the extra high anchor.
