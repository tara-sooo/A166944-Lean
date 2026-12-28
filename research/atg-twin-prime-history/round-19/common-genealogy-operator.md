# One weighted prime-incidence operator: positive transport, and an actual nilpotent control

This note uses true primes and supplied prime-history incidences. The operator and its Euclidean geometry are fixed for a whole family of rows. There is no optimization of the configuration at different primes. This is a real singular-value theorem for an integer incidence operator in a weighted norm, **not** an estimate for a local SAC price or a solution of the twin prime conjecture.

## 1. The matrix and its cycles

For an odd prime q>3, let e(q)=1 or -1 according to q mod 6, and D(q)=q-2e(q). An actual terminal is an endpoint of a twin pair in this direction, i.e. D(q) is prime; for q>5 this includes every twin endpoint. Work in a finite window of primes z<q≤Xtop, with z>5. Define
```
 M[r,q] = v_r(D(q)),             T[r,q] = M[r,q] sqrt(log r/log q).
 v(m)[r] = sqrt(log r) v_r(m).
```
The second matrix is one diagonal similarity of the first. For a nonterminal q, every child r is at most (q+2)/5<q. A terminal has its partner as its only child. Thus the only directed cycles in M are the actual two-cycles with both endpoints in the window. Discarding **all** terminals gives a strictly triangular matrix T0 in prime order. On the full window,
```
 det(I-wT)=(1-w^2)^b,    tr(T^(2m))=2b (m≥1),    tr(T^(2m+1))=0,
```
where b counts the actual pairs with both endpoints in the window. This follows either by block triangular ordering or by closed walks; unpaired terminal endpoints cut by a window edge create no spurious cycles. In particular det(I-wT0)=1. These identities identify what an eventual *return* estimate would have to see; they do not show that b is positive in large windows.

## 2. A common two-step isometry estimate on actual thermal rows

Use [the two-step cohort](two-step-private-places.md). Fix an R18 positive shell exponent 0<s<1/2 and a balanced tuple A~B^s. All selected roots have the form p_i=A u_i-2 in (B/2,B], and all prime factors of u_i exceed B^ξ. Fix ε>0 and take z=B^γ as there with γ<ξ. Let F be the completely multiplicative extension of D on units of 6. Select globally disjoint blocks as in §4 there: there are at least a constant times B^γ/(log B)^3 of them per A. In particular there are J at least this large actual roots for which all supports of
```
                    v(p_i), v(u_i), v(F(u_i))
```
are pairwise disjoint over all indices and levels. The last support is the part above z. The roots are larger than every cofactor place for large B, the u_i are squarefree, and the counted large factors of F(u_i) are all to exponent one. All these primes (including roots and high second-generation places) are actual nonterminals. The cohort incorporates its external analytic hypotheses, including published Dedekind ERH/Dirichlet GRH #384 and, for the simultaneous AP version, the paper bound #159. The global thinning is not the full thermal-shell count.

Take Xtop=2B. Then **the same equalities hold for T and for T0**:
```
 Tv(p_i)=v(u_i),       Tv(u_i)=v(F(u_i)).
```
Indeed the omitted A primes are fixed and below z. The squared norms of these three vectors are respectively log p_i, log u_i, and log([F(u_i)]_{>z}). The last is at least (1-ε)log u_i and at most log u_i+o(1) uniformly, since each factor changes by ±2 and Ω(u_i) is bounded. In the last inequality, [n]_{>z} means the product of the prime-power factors above z.

For e_i=v(p_i)/sqrt(log p_i), all complex c0,c1,c2 and all b_i, an exact equality is
```
 ||(c0 I+c1 T+c2 T²) Σ b_i e_i||²
   = Σ |b_i|²( |c0|² + |c1|² log u_i/log p_i
                       + |c2|² log([F(u_i)]_{>z})/log p_i ).
```
It holds unchanged for the genuine nonterminal submatrix. In descending singular-value order, both operators have s_J≥sqrt(1-ε) and s_(2J)≥min(sqrt(1-s-o(1)),sqrt(1-ε)); their squares have s_J≥sqrt((1-s-o(1))(1-ε)). To see the 2J bound, use the direct sum of the normalized root and normalized first-cofactor spans: their images have mutually orthogonal supports. The J bound for T itself uses the first cofactor span. These are lower bounds on an actual common operator, not sums of prime-specific cut calculations. They survive deletion of all genuine cycles.

## 3. Arbitrarily long almost-isometric towers in an actual cycle-free operator

This part is independent of #384, #159, and the thermal-shell construction. Write L=log X, H=log L, Z=exp(L^(1/4)) and k=floor(c H/log H) for an appropriate small absolute c. Use the branch paper proof [unconditional high generations, §§1–4](../round-02/UNCONDITIONAL-HIGH-GENERATIONS.md) and the cutoff bookkeeping of [small late prime places, §4](../round-02/SMALL-LATE-PRIME-PLACES.md). The needed conclusion, for all except o(X/L) prime roots p in [X,2X], is as follows: through depth k there are ≤sqrt L total occurrences, no terminal above Z, and all occurrences above Z are distinct; the sum of log q over labels above Z at each depth is (1+o(1))log p uniformly in the depth. The cited proof first establishes distinctness above a smaller cutoff. Discarding all labels ≤Z loses at most sqrt(L) log Z=o(L), so the higher cutoff is legitimate. No hypothesis of finitely many twins is made.

In the true nonterminal window (Z,2X] set v_h=T0^h e_p, e_p now the standard coordinate of the root. The coordinates at level h are sqrt(log q/log p) on its above-Z occurrences and zero elsewhere: a decreasing nonterminal path ending above Z cannot have dipped below Z. Thus v_0,...,v_k are mutually orthogonal, and ||v_h||²=1+o(1) uniformly. The full window matrix has the same first k actions starting at each of these particular roots, as no high terminal is encountered. In this section no identification with the fixed A,u_i of §2 is required.

There exist at least Z^(1-o(1)) pairwise support-disjoint such towers (including depth k). In fact, a fixed high ℓ can occur in at most
```
             (k+1)(2X/ℓ)(C L)^k
```
root histories through depth k. For one backwards step, the harmonic sum of all possible larger parents ≤2X congruent to ±2 modulo q is ≤CL/q by the sum over ordinary progressions (the first positive eligible term is comparable to q). Induct this bound over the layers, then multiply the final reciprocal sum by 2X to bound the number of roots; allowing all paths only increases the count. Each good tree has ≤sqrt L occurrences, so greedy selection from ≫X/L good roots gives ≫Z/[(k+1)L^(3/2)(CL)^k]. The logarithm of the denominator is O(kH+H)=o(log Z).

In particular, a strictly triangular true-prime incidence matrix with **no nonzero eigenvalues at all** has, simultaneously for every |ζ|=1, a subspace of dimension J≥Z^(1-o(1)) on which
```
            ||(T0-ζ I) w|| ≤ (1+o(1)) 2 sin(π/(2(k+1))) ||w||.
```
For each root take w=Σ_(h=0)^(k-1) ζ^(-h) sin(π(h+1)/(k+1)) v_h. The coefficients of the residual, up to a unit phase, are consecutive differences of the sine sequence with zero boundary values. The sum of squared differences is 4 sin²(π/(2(k+1))) times the sum of squares. Orthogonality and the uniform tower norms give the claimed bound, and disjoint towers give it on their whole span. The subspace may depend on ζ; the operator, the geometry, and the selected towers do not. This says that at least J singular values of T0-ζI are that small. For example its inverse norm is ≫k. At fixed real 0<a<1 even ||(aI-T0)^(-1)||≥(1-o(1))a^(-k-1): the finite Neumann series has nonnegative entries, so retaining the term a^(-k-1)T0^k on one positive root coordinate proves this inequality.

There is an exact compensation invisible to the small-singular-value sector. Since |det(ζI-T0)|=1 at |ζ|=1, the sum of the logs of all its singular values is zero. The large singular values must therefore supply at least J(log k-O(1)) total positive log, on this very same prime matrix. A lower bound for the near-unit pseudospectrum, even of the size proved here, cannot by itself replace a positive return trace or a net uncompensated determinant inequality under the finite-twin hypothesis. This is an actual arithmetic control, not a freely chosen model shift.

## 4. An explicit test of a signed exterior-power theorem

The published [Scored exterior powers, Dec. 11 ATG](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex#L7399-L7524) retains determinant signs, but takes a limiting maximum over all column bases. Apply its real one-dimensional-flat formula to the columns of [I | T0]. If there is one genuine nonterminal descending edge q to r, exchanging the identity column e_r for T0 e_q gives a basis with determinant ±T0[r,q]≠0. Put all points at 0 except that of T0 e_q at 1; put all scores at 0. The all-identity basis and this exchanged basis give the lower bound E max(0,Z)=log 2 for the source's standard logistic projection Z. This is a positive reading on the actual strictly triangular matrix, not a claim that a fake model matches some formal axioms.

The basis just used chooses both columns labelled q and neither column labelled r. If instead exactly one column from each pair (I_i,T_i) must be chosen **in each colour**, the determinant is, up to sign, the principal minor on the indices switched to T_i. All such nonempty principal minors vanish for T0. An aggregate degree constraint across tensor copies is not the per-colour constraint. The published theorem does not give a new positive lower bound for that restricted class. Positive readings of all column bases thus do not establish any nonzero return for this application.
