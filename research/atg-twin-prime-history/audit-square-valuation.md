# Independent audit: the finite-prime limit of the premeeting-history square

**Scope.** These are paper proofs and exact finite checks, not Lean proofs of
twin-prime infinitude. They use the finite-place functional axioms in
[T. Eto, arXiv:2612.39031v1](https://arxiv.org/html/2612.39031v1),
Definition 5.12 and Lemma 5.14. Eto's Theorem 7.8 concerns **trivially
valued** functionals. It cannot simply be quoted at a finite prime. Below
we adapt its *construction*, with attention to its Vandermonde denominator.
The result bounds every permitted local price, not just a conveniently
chosen one.

## 1. A finite-prime coordinatewise comparison

Let Q have d members and put four sites at the left, right, bottom, and top of
the radius-one coordinate cross. Write
`T(C)=sum_ij c_ij e_i⊗e_i⊗e_j⊗e_j`. The first two sites are opposite,
as are the last two. Write X_d for the matrix of all-one coefficients in this
construction (two independent opposite wires, not the all-ones four-tensor).
Let P be any functional over the rationals at a finite prime p and scale
λ>0. The scalar p has price −λ log p and two sites at distance ℓ give a
wire of price ℓ log d. Write v=v_p and v(0)=infinity.

**Integral square copying.** If v(d_ij)≥v(c_ij) for all entries of two
rational coefficient matrices, then P(T(D))≤P(T(C)). In particular units may
be changed entry by entry without affecting the price, and entries can be
set to zero. This is special to the copying square placement; it is *not*
a statement about entrywise comparison of ordinary matrix rank or of general
tensors. In fact a two-site matrix can detect cancellations between units.

Here are details of the adaptation, including p=2. Put R=Z_(p), n=d−1,
L=4n+1. Enlarge R to a finite free ring A with at least L distinct residue
classes modulo p forming a field. For example, lift a monic irreducible over
F_p of sufficiently large degree f to h and take A=R[z]/(h). Any element
whose reduction is nonzero is a unit: the determinant of its multiplication
matrix is a unit of R. Choose L nodes in A with distinct reductions. Their
Vandermonde matrix is invertible over A, so the integral interpolation weights
extract the coefficient of degree 2n from degrees 0 through 4n. One cannot
assume the equally spaced *integer* nodes of the rational proof have this
property.

Apply the two-diagonal copying construction in §7.3, proof of Theorem 7.8,
with these nodes and weights. The source adds four dimension-L wires from
the centre, costing at most 4 log L, and matches opposite wire labels at the
centre by 0/1 point maps. In the polynomial centre map replace the reciprocal
of c_gh by d_gh/c_gh whenever c_gh≠0, and by 0 otherwise. All the point maps
now have coefficients in A. The same moment constraints force the two
centre-label differences to equal the differences of the two respective
output auxiliary labels. Relative to the leading degree the surviving terms
have excess (g−i)^2+(h−j)^2. At that degree the extra opposite labels agree
and the coefficient is exactly d_ij, including the case of zero. Thus the
leading output is T(D)⊗X_d with a trivial centre leg. When D is zero the
desired inequality is automatic.

For clarity, no extension of the **functional** to A is assumed. For any
fixed integral polynomial degeneration of a rational X with leading
coefficient rational Y in degree k, take t tensor copies. The coefficient in
degree tk is Y^⊗t. Expand each of the fixed number of point maps of this
t-fold product by polynomial degree and in the free R-basis of A containing
1. Each local coefficient is an integral rational matrix. Project the
coefficient of the resulting tensor onto the coordinate of 1 in A (extend
R-linearly to the fraction field for rational inputs): this fixes Y^⊗t.
The coefficients of products of basis elements under this projection lie
in R. Consequently Y^⊗t is a sum of at most [f(tD_0+1)]^s integral
restrictions of X^⊗t, where D_0 is a per-site degree bound for the original
maps and s is the fixed number of sites. Folding the sum using Lemma 5.14(b)
and dividing by t shows P(Y)≤P(X); there is only O(log t)/t loss. This
proof uses neither a local functional over the enlarged ring nor an integral
specialization of the degeneration parameter.

We obtain P(T(D))+4 log d ≤ P(T(C))+4 log(4d−3). Apply this to C^⊗r,D^⊗r
with alphabet of size d^r. Divide by r and let r increase; the excess from
the added wires is at most 4 log(4)/r. This proves integral square copying.
d=1 is just the scalar rule. The order in this argument is deliberate: for
each fixed r first take t to infinity.

## 2. An obstruction for arbitrary dense integer weights, not just separated weights

If every c_ij is a nonzero integer, let μ_p=d^(−2)Σ_ij v_p(c_ij).
For *every* such finite-place P,

```
        0 ≤ 4 log d − P(T(C)) ≤ λ log(p) μ_p.                  (A)
```

For the first inequality compare to X_d. For the second identify Q with
Z/dZ and use r tensor copies. Given words u,v of length r, the average, over
all d² pairs of shifts (a,b), of the following *integer* is exactly r μ_p:

```
                 Σ_k v_p(c[u_k+a,v_k+b]).
```

Indeed each digit ranges over Q² exactly once; repeated digits do not change
this. Assign (u,v) to the first shift for which the sum is at most
M=floor(r μ_p). For each shift take the permuted r-th tensor power, retain
only its assigned pairs, and put coefficient p^M on these pairs.
By section 1 its price is at most r P(T(C)): the ratio on each retained
pair is p-integral and erasure is allowed. These d² resulting square arrays
sum **exactly** to p^M X_(d^r). The four-site width is w=2 sqrt(2).
The fold bound gives
`4r log d − λ M log p ≤ r P(T(C)) + w log(d²)`.
Let r tend to infinity. This argument needs no assumption of independence
of edge choices or of exit labels.

Now suppose different deterministic stops are direct-sum blocks g, of
sizes m_g, with all within-block pair coefficients nonzero integers. Put
α=4/w=sqrt(2), Z=Σ_g m_g^α, π_g=m_g^α/Z. Every geometric H has value
w log Z by Eto Theorem 7.8 in each block and the direct-sum rule.
The soft sum of the *lower* bounds (A) and the weighted arithmetic/geometric
mean inequality give

```
  H(T)−P_p(T) ≤ λ log(p) Σ_g π_g m_g^(−2) Σ_(i,j in g) v_p(c_ij).
```

All but finitely many right sides vanish. The same bound holds for the
deficit H−B_p with the supremum B_p of Theorem 5.15. Summing over p yields

```
  Σ_p (H(T)−B_p(T))/λ
    ≤ Σ_g π_g m_g^(−2) Σ_(i,j in g) log|c_ij|
    ≤ log max_ij |c_ij| ≤ log ||T||_2.                        (B)
```

Thus the archimedean allowance in (5.15)(9) for this **single tensor in
this layout** is already covered by a scalar coefficient bound for *every*
choice of the dense integer weights, including the nonseparable radical of
the two arms meeting for the first time. This rules out obtaining a
contradiction merely by changing these weights, aggregating more primes, or
assuming complete absorption while making no extra arithmetic comparison.
It does not rule out other placements or supports, non-coordinate
contractions that create cancellations, or an independently stronger
arithmetic link to the boundary. The proof does not assume that the
unrefereed source establishes the twin-prime conjecture.

**Which changes of geometry or field escape?** Merely changing the square
to two segments with a common point O does not escape (B). Each auxiliary
wire costs its distance to O times log L. Their total length is exactly the
sum of the two original segment lengths, so the recovered copy of both
original wires cancels the asymptotic auxiliary cost just as above. Replace
4 by this total length and w by the width of the new sites. The argument also
works for any fixed number k of equal-label wires whose segments contain a
common point: run one copy gadget per wire, let the single centre coefficient
depend on all k labels, sum the k excess squares, and take d^k common shifts.
A configuration with no common intersection is **not** excluded by this
argument. All placements here have positive width. Unequal finite label
alphabets can be padded with unused coordinates when applying the entry
comparison; the wire values of the actual full rectangular block then are
the sum of the individual length times log of that wire's alphabet size.

Nor is passing to algebraic coefficients alone sufficient. For a nonzero
dense block over a number field, carry out the same argument over the
valuation ring at each finite place (a DVR), choosing a uniformizer instead
of p. Using integer-normalized valuations to choose M and then the given
absolute-value normalization to price that scalar gives
`H−P_v ≤ −λ Σπ_g average_ij log|c_ij|_v` (a signed bound if there are
denominators). At each place unit-removal for trivial valuations uses the
same centre copying with field coefficients. The ordinary number-field
product formula with its local degree weights exchanges the finite sum of
the right hand sides for the archimedean sum of the average logs. Each is
at most the log of the maximum coefficient absolute value at that embedding.
The same single-tensor obstruction to (9) follows. This does not address
changing the tensor *before* comparison by a map that genuinely mixes or
cancels entries.

## 3. What the first-meeting radical actually records at p

Assume one strictly descending successor per routed vertex, and distinct
starts. In each stop's undirected tree, let c_ij be the product of the
*distinct* labels on the path from one start to the other (both arms, not
the common tail). Delete every edge labelled p. The path is unique, so
v_p(c_ij)=0 exactly when i and j remain in the same component, and it is
1 otherwise. A shared tail, a start at a stop, a start above another
start, and repeated labels on a path all obey the same rule. It is not the
rule for two arbitrary paths in a nondeterministic DAG.

By integral square copying the finite price is *exactly unchanged* if we
replace within-basin coefficients by 1 on the component blocks and p
outside them. Outside the original basin blocks coefficients remain zero.
In a basin of size m, write m_1,...,m_b for the start counts of the
nonempty components, z=m^α, u=Σ_j m_j^α and q=p^(−λ/w). Uniformly in P
one has

```
       max(u,qz) ≤ exp(P(T(C_basin))/w) ≤ min(z,u+qz).         (C)
```

For the lower bounds erase the cross-component entries, or compare to p
times the all-one square block. For the upper bounds compare to the
all-one block, or split the array into the unit component blocks and p
times a 0/1 cross-component array (whose price is at most 4 log m) and
apply the fold bound. The sum over basins of both sides bounds
exp(P(T)/w). For fixed finite forest, p and λ→∞ the price therefore tends
to w log(Σ_basin u), uniformly over the (potentially varying) choice of
functionals. This formula is **not** the finite-λ price or a saving equal
to a count of removed edges. A routed prime that does not separate any two
starts in the same basin contributes exactly zero for all λ.

## Replay and scope

Run `python3 -B audit_partition.py` from this directory. On the four pinned
Round-3 marked cuts with both deterministic policies the script checks
51,002 ordered-pair/prime incidences by two distinct constructions: assembly
of the prime set on the first-meeting arms versus undirected component
search after deletion. It also tests roots as starts and repeated labels.
The assertions about partitions and the cyclic covering argument are exact;
rounded intervals are evaluations of (C), **not** numerical evaluations
of the unknown functional. On cut 7 with 40 starts there are 19 basins and
77 separating primes with least-label routing; for greatest-label routing
there are 26 basins and 73 separating primes. On cut 3 both routings have
six singleton basins, hence zero deficit despite 41 and 115 distinct
routed primes, respectively. No asymptotic absorption assertion follows.
