# A fixed finite family of imaginary quadratic fields on the *actual* Chen population

**Positive distribution statement, not a twin-prime theorem.** There is a fixed imaginary quadratic field K and arbitrarily large X for which at least cX/(log X)^2 distinct actual primes p in [X,2X] satisfy: m=p+2 is squarefree, has at most two prime factors, every one of them exceeds X^eta, and every one splits in this same K. Here c>0 and any fixed 0<eta<3/11 can be used (c depends on eta). At every sufficiently large X one can choose K from a single finite list fixed in advance. This assertion does not prescribe K, does not say one K works at every X, and does not claim m itself is prime. All counts below are of ordinary integers, not random factorizations or prime-model simulations.

## 1. Genuine starting population

Write L=log X. The rough Chen-prime lower bound in Green and Tao, [Restriction theory of the Selberg sieve, with applications, Theorem 6.1 and the immediately preceding definition](https://www.numdam.org/article/JTNB_2006__18_1_147_0.pdf#page=20), supplies at least c0 X/L^2 primes p in [X,2X] for which p+2 is prime or a product of two primes, each greater than p^(3/11). The O(sqrt X) squares may be discarded. We do not need to force p+2=1 mod 3 in this lemma.

Choose R large but fixed. Choose distinct, sufficiently large primes ell_i=3 mod 4, put M=product ell_i, and G=F2^R. For a unit v modulo M write g(v)_i=0 or 1 according as (v/ell_i)=+1 or -1. The vector c=(1,...,1)=g(-1) is complex conjugation on the multiquadratic compositum. For all sufficiently large X none of the factors considered below divides M.

We discard rows in which g(v) is 0 or c for any of v=m and, for m=qr, v=q,r. The cost is at most C_eta 2^(-R) X/L^2 for all sufficiently large X, with C_eta independent of the number of large ell_i if sum 1/ell_i is kept bounded by a fixed small constant. Here are the two estimates; distribution of the unknown shifted primes is *not* being postulated.

* For either prescribed sign vector of m, there are phi(M)/2^R possible coprime residues. In each, apply the elementary two-linear-form upper-bound sieve to m,m-2, both X^eta-rough. One can sift to X^epsilon with epsilon fixed small in terms of eta; the progression has length comparable to X/M. Outside M, the forbidden densities are exactly those of the usual pair of translates; primes of M omitted cost at most product_(ell | M)(1-2/ell)^(-1). Ignoring residues in which m-2 is nonunit is a valid upper bound. The upper-bound sieve constant is uniform in these omitted large primes; rounding is harmless with M fixed before X. Summing the phi(M)/2^R classes gives the required bound.
* For an actual factor t=q or r with either prescribed sign vector, sum over primes X^eta < t < 3 X^(1-eta). In each case the other factor u and tu-2 have to be prime. The length X/t is at least a fixed multiple of X^eta. The two-linear-form Brun/Selberg upper bound is O_eta(X/(t L^2)); the exceptional odd prime of the coefficient is just t, with a bounded factor. For fixed M the prime number theorem in arithmetic progressions and partial summation give the sum of 1/t on the prescribed sign class as 2^(-R)(log((1-eta)/eta)+o(1)), with the immaterial fixed endpoint factor contributing o(1). This counts both factor orders if necessary, which is harmless for an upper bound.

These calculations are made on a superset at each step; they do not multiply two conjectural lower densities. Take R large enough compared with C_eta/c0, then choose the ell_i large enough for the finite omission product. At least c0 X/(2 L^2) rows remain, adjusting the initial absolute constant for the squares.

## 2. A shared imaginary field, not a field chosen from the factors separately

The 2^(R-1) characters xi in G* with xi(c)=1 define a fixed finite family F of nontrivial *odd* quadratic Dirichlet characters, or equivalently imaginary quadratic fields. They may be imprimitive modulo M: use the primitive inducing character to name the field. No primes in our rows are ramified.

For a remaining prime row let V=span(g(m)); for a composite row m=qr let V=span(g(q),g(r)). All three nontrivial possible elements in the composite case, g(q),g(r),g(m), avoid 0,c by construction. Consequently dim(V) is exactly 1 or 2 respectively and c is outside V. Among this one common family of odd characters, the exact fraction annihilating V is 2^(-dim V). This follows by extending a basis of V together with c to a basis of G. Such a character is precisely one under which every actual prime factor of m splits.

The averaged incidence is therefore at least one quarter of the retained rows. Pigeonhole gives one field at each X, and passage to infinitely many dyadic intervals the asserted *same* field. In a complex quadratic field the number b_K(m) of integral ideals of norm m is 2 on a split prime, 4 on a product of two distinct split primes; if any prime of a squarefree m is inert the value is zero. This counts ideals across all classes (not principal representations in an arbitrary fixed class).

Let N be the number of retained rows, N_K the number represented by an ideal of norm m in field K, and T the number of true prime p+2 among those rows. We have the **exact** identity

    (1/|F|) sum_K N_K = (N+T)/4.

It uses the actual p in every summand and just one common ensemble F for all p. Thus a strict excess over N/4 suffices for a twin, but the lower bound N/4 alone is saturated by a population of only semiprimes. A positive lower bound for some individual N_K, even on the exact Chen cohort, does not prove a strict averaged excess.

## 3. Relation to the other positive input and the cube

The [independent fixed Eisenstein-field result](../audit-eisenstein-rough-shift.md) instead predetermines K=Q(sqrt(-3)) and supplies genuinely polynomial roughness, but does not force at most two factors. The present result fixes that latter restriction at the cost of allowing the field to be any member of a finite family. One may apply the [real prime-bearing common-cube argument](chen-hilbert-cube-prime-projector.md) *after* field selection: its short-box density and collision removals only need a positive multiple of X/L^2 among the actual rough Chen rows. Thus the signed prime/semiprime trace can be tested where all entries are represented in one fixed field, simultaneously on actual additive cubes. This transfer does not establish its positivity. These are paper arguments, not declarations in Lean.
