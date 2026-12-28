# Collatz transfer operators and actual prime-genealogy return: two sharply different norms

Pure mathematical comparison with the actual Round-19 weighted incidence operator. The Collatz and twin-prime conjectures are not assumed and no equivalence between them is claimed.

## 1. Primary Collatz literature and the transferable point

For the reduced Collatz map c(n)=n/2 on even n and (3n+1)/2 on odd n, the forward operator on a sequence space sends the coordinate vector e_n to e_{c(n)}, and its adjoint is composition by c. See J. Leventides and C. Poulios, [Koopman operators and the 3x+1-dynamical system, arXiv:2010.12987v1](https://arxiv.org/pdf/2010.12987v1), particularly Theorem 5.4 (iterate norms from maximal inverse fibre size) and Theorems 6.2 and 6.5 (ordinary and signed Cesaro projections on ell^1, under their hypothesis of no divergent trajectories). We use those statements only within their stated hypotheses. They motivate using a norm of finite transported mass and distinguishing actual periodic projections from growth or norm of open paths.

A caution in another natural space appears in M. Neklyudov, [Functional analysis approach to the Collatz conjecture, arXiv:2106.11859v9](https://arxiv.org/pdf/2106.11859v9). His Theorem 2.3 gives eigenvalues of infinite multiplicity in the disk |z|<sqrt(2) for the forward composition-by-monomials operator on the Bergman quotient, independently of existence of new cycles: the construction uses the doubling inverse branch and cancellation of two monomials with the same image. Thus even exact eigenvalues in a sufficiently weak or differently weighted space need not be independent return witnesses. The same manuscript's §4, Theorem 4.4, relates its Hardy-space fixed-point dimensions/index to the number of cycles; its proof uses a property of the adjoint specific to that space. There is no general license to identify such an index with a cycle bound in a different Banach space, or to assume a Fredholm property without proof.

## 2. A true mass-contracting forward genealogy space

Let A[r,q]=v_r(D(q)) on all primes q,r>3, with D(q)=q-2e(q), including the genuine terminal pairs. Its restriction A0 to all nonterminal vertices deletes the terminal rows and columns. The finite Round-19 matrix T is one diagonal similarity of this integer incidence, with diagonal sqrt(log q). In contrast to Collatz, A sends one prime to a *multiset* of its actual children. Every nonterminal child r satisfies r<q/2; the terminal components are exactly the true two-cycles.

Use the independently proved Round-16 function b(q)=q-1 on nonterminal primes and b(q)=l-1 on both endpoints of a genuine pair (l,l+2). It gives
```
prod_{r child of q} b(r) <= b(q),
```
with multiplicities, with strict inequality at every nonterminal and equality at terminals. For the logarithmic weight m(q)=log b(q), define X_m=ell^1(m) with norm sum_q m(q)|x_q|. The column calculation then proves **without any finite-terminal hypothesis**
```
||A||_{X_m -> X_m} <= 1,
sum_r m(r) A[r,q] < m(q) for nonterminal q.
```
Equality of the full norm holds on every genuine terminal column. The nonterminal subspace has contraction A0.

For every finitely supported x, a sufficiently large even power A^(2k)x stabilizes, since the true descent is finite and the remaining terminal columns swap in pairs. By density and the common norm bound, A^(2k) converges strongly on all X_m to a contractive projection P onto the terminal-supported subspace. It commutes with A. This is a direct, rigorous counterpart of the Collatz Cesaro projection under no divergent trajectories, but here no trajectory-descent assumption is needed. In particular the two strong Cesaro limits are
```
lim_N (1/N) sum_{h<N} A^h = (P+AP)/2,
lim_N (1/N) sum_{h<N} (-1)^h A^h = (P-AP)/2.
```
The ranges consist respectively of the symmetric and antisymmetric genuine terminal pair lines. Equivalently an exact eigenspace test is available: if Ax=z x with |z|=1, the triangle inequality followed by the weighted column inequality must be an equality. Since every nonterminal column has strictly smaller weighted mass, x has zero coordinates at all nonterminals. On terminals A is the swap. Thus the only unit-modulus point eigenvalues are +1 and -1, and the dimension of each eigenspace is exactly the number of genuine twin pairs (finite or infinite). The suboperator A0 has no unit-modulus point eigenvalue at all and A0^h ->0 strongly.

## 3. The actual Round-19 long towers still fill the *essential* spectral boundary

The preceding exact eigenspaces do not imply a spectral gap in X_m. Use the unconditional large-root tower conclusion of [Round 19, common-genealogy-operator.md, §3]: for arbitrarily large X, with high cutoff Z=exp((log X)^(1/4)) and k tending to infinity, there are J>=Z^(1-o(1)) disjoint actual high nonterminal towers through depth k. Their raw incidence vectors
```
u_{i,h}=(A^{win}_0)^h e_{p_i}/m(p_i),  0<=h<=k
```
are nonnegative, all their supports disjoint over different i and h, and have X_m norm 1+o(1) uniformly. Here A0^win uses only nonterminal primes in (Z,2X]. To pass from the cited sum of log q at these levels to m(q), observe that for every relevant nonterminal q>Z, m(q)=log(q-1)=log q+O(1/q), and the cited occurrence bound is at most sqrt(log X); the change divided by m(p_i) is o(1).

There is no uncontrolled leakage when passing to the full A0 or A. For either choice L=A0 or A, write
```
L u_{i,h} = u_{i,h+1}+l_{i,h},     l_{i,h}>=0    (0<=h<k).
```
The difference is the genuinely omitted part of the next generation. No high nonterminal child is omitted; no child is larger than the upper window edge. As the full operator is a mass contraction,
```
sum_{h<k} ||l_{i,h}||_m
 <= sum_{h<k}( ||u_{i,h}||_m-||u_{i,h+1}||_m )
 = 1-||u_{i,k}||_m = o(1).
```
For any |z|=1 take w_i=sum_{h<k} z^(-h) u_{i,h}. Its norm is k(1+o(1)) by disjoint supports. The residual has only the two tower endpoint terms plus leaked terms:
```
(L-zI)w_i = z^(-(k-1))u_{i,k} - z u_{i,0}
                    + sum_{h<k} z^(-h) l_{i,h}.
```
Hence its norm is <=2+o(1). The supports of the w_i are disjoint, and the residual triangle bound suffices even if the small leakage terms overlap. This proves on their **whole J-dimensional actual subspace** the bound
```
||(L-zI)w||_m <= (2+o(1))/k * ||w||_m.
```
Unlike the earlier finite Euclidean statement this is on one genuine infinite Banach-space operator, with the low-place leakage paid. In particular every |z|=1 belongs to the approximate spectrum of A0, although none is a point eigenvalue.

More strongly all these z are in the Fredholm essential spectrum of both A0 and A. Choose X increasing so fast that the high supports (Z,2X] of successive normalized witnesses are disjoint. Their pairwise distance in X_m is 2 and their residuals tend to zero. If L-zI had closed range and finite-dimensional kernel, the bounded inverse on the quotient by its kernel would force the distance of each witness to that kernel to tend to zero; a bounded sequence in a finite-dimensional kernel has a convergent subsequence, contradicting disjointness. Thus no such Fredholm property holds. Since the operators are contractions, their essential spectral radii are exactly 1. Also for each fixed h>=1, ||A0^h||_m=1: use arbitrarily long such actual towers and their near-unit mass at depth h. There is no conflict with strong convergence to zero. The even-power convergence of A to P cannot be uniform in this norm (for any fixed 2h, use a high almost-unit nonterminal component, whereas P is terminal-supported).

Consequently even if the number of genuine twins is finite, the logarithmic genealogy norm has no isolated essential spectral gap, and I-A is not Fredholm. A Hardy-space index argument from Collatz cannot be imported into this norm. The exact return eigenspaces from §2 remain valid, but the genuine arithmetic pseudospectrum continues to have a large transient part.

## 4. A heavier norm really does separate return from transient spectrum

There is a sharp change of space, directly available for the genuine prime genealogy but not supplied for Collatz. Take s>1/2 and use the weight m_s(q)=b(q)^s (not log b). At a nonterminal q, list its k>=2 children with multiplicity. Every b(r)>=4 and their product <=b(q), so
```
sum_{r child of q} b(r)^s / b(q)^s
 <= sum_{i=1}^k 1 / prod_{j!=i} b(r_j)^s
 <= k/4^(s(k-1)) <= 2*4^(-s) = theta_s < 1.
```
The last sequence in k is decreasing for k>=2 since 4^s>2. Terminal swaps preserve this weight exactly. Thus on X_s=ell^1(b^s), **all nonterminal columns contract by a common factor theta_s**. A0 has norm <=theta_s. The same true stabilized projection P is defined by the actual even limit on finitely supported vectors. Here convergence is in operator norm:
```
||A^(2h)-P||_{X_s->X_s} <= 2 theta_s^(2h).
```
For instance the nonterminal part c of A^(2h)x has norm <=theta_s^(2h)||x||, and A^(2h)x-Px=c-Pc, since P acts identically on terminal vectors and PA^(2h)=P. The contraction of P gives the bound.

If the terminal set is finite then the terminal block and all maps into it have finite rank; modulo compacts A is the contracting transient block. Thus the essential spectral radius is <=theta_s<1. Moreover I-A and I+A are Fredholm of index zero, since on the nonterminal block I±A0 is invertible and the remaining block is finite dimensional; the kernel dimensions are the cycle counts, not an index lower bound. If the terminal set is infinite, both exact eigenspaces at +1,-1 are infinite dimensional, so the essential spectral radius is 1. Hence for every s>1/2 the actual prime incidence has
```
r_ess(A on ell^1(b^s))=1  <=>  infinitely many twin pairs.
```
In this norm the transient long towers cannot yield approximate edge mass: the uniform column contraction proves the loss, even though their logarithmic mass was almost preserved.

In fact arbitrarily small positive power growth can be used, with a fixed extra logarithmic factor. For any s>0 start with b(q)^s. Let N=D(q) and R be its largest prime factor at a nonterminal. If R<=sqrt(N), the column sum of child b^s is O(log N * N^(s/2))=o(q^s). Otherwise there is only one factor >sqrt(N), it is at most N/5, and all others are <=sqrt(N); the limsup of the column ratio is at most 5^(-s)<1. Thus all sufficiently large nonterminal columns have a uniform contraction already. For the finitely many remaining q the child b(r)<b(q); multiplying the weight by (log b(q))^C for a large enough fixed C>=0 reduces each of these finitely many ratios below a common constant <1, and cannot worsen the large-q bound. Terminal equality is unchanged. Hence the same operator-norm convergence and essential spectral separation hold in ell^1(b^s (log b)^C) for some C at every s>0.

This is a meaningful common-theory distinction: the logarithmic mass is appropriate for the real near-isometric arithmetic towers, but its essential spectral edge cannot see new cycles; a positive-power weighted space has an actual transient gap and leaves only genuine terminal multiplicities at the peripheral edge. An independent lower bound r_ess=1 in the latter space would therefore be a legitimate new target, whereas the Round-19 logarithmic towers cannot prove it.

## 4a. An exact arithmetic formula for the heavy transient essential norms

The general inverse-fibre norm idea in Leventides--Poulios Theorem 5.4 has a particularly concrete counterpart for the prime branching operator. It also shows that compactness of the transient part is a *different* arithmetic question from the terminal cycle count.

Fix s>0, a fixed C>=0, and weight w(q)=b(q)^s(log b(q))^C, taking C if necessary as in §4 for the uniform full norm contraction. For each fixed h>=1 define a_*(h) as follows. Among tuples of integers a_0,...,a_{h-1}>=5 and signs e_i in {+1,-1}, retain those admitting infinitely many true chains of **nonterminal primes**
```
q_i-2 e(q_i) = a_i q_{i+1},     e(q_i)=e_i,      0<=i<h.
```
Let a_*(h) be the minimum product of their a_i, or +infinity if there is no such tuple. Then the exact essential norm is
```
||A0^h||_ess = a_*(h)^(-s)       (infinity^(-s)=0).             (4)
```

To prove this, take the retained descendant multiset from a nonterminal root q under A0^h. It satisfies prod b(r)<=b(q) even after omitting terminal branches, so its total number of occurrences is O(log q). At most one occurrence has b(r)>sqrt(b(q)); all the remaining normalized weight contributions are bounded by O(log q * b(q)^(-s/2)) and tend to zero. The largest remaining normalized contribution, if there is one, is asymptotically (r/q)^s: if r/q stays bounded away from zero, log b(r)/log b(q) tends to 1, and if r/q tends to zero the ratio of weights tends to zero as well. The conclusion for an empty or uniformly small multiset is zero. Thus the limsup of the normalized column mass equals the limsup of the largest descendant ratio raised to s.

For completeness this limsup is the essential norm on weighted ell^1. Truncating the output to finitely many primes is a finite-rank operator. Conversely the output tails of any compact operator tend uniformly to zero on the unit ball, so the limit of the output tail norms is exactly the distance to the compacts. For the positive incidence matrix the tail norm is the supremum of the normalized tail column masses. All descendants of a nonterminal root are smaller than it, and the contribution of any fixed finite set of output rows to columns q tending to infinity is O(log q/w(q))=o(1). It follows that the limit of the tail norms is the stated high-root column limsup.

If a depth-h descendant r satisfies r/q>=delta>0 along infinitely many roots, then every intervening prime is between r and q and every cofactor a_i is bounded by (q+2)/r. Pass to a subsequence with fixed integer cofactors and signs. The chain identities imply r/q tends to 1/(prod a_i). Conversely an infinitely occurring fixed tuple provides that descendant with precisely this asymptotic ratio. Taking the largest ratio (equivalently smallest product) proves (4).

In particular
```
r_ess(A0) = lim_{h->infinity} a_*(h)^(-s/h) <= 5^(-s).
```
The limit is the ordinary essential spectral-radius formula (equivalently the chain minima are supermultiplicative whenever finite). The transient operator is compact exactly when no fixed cofactor and sign admit infinitely many designated nonterminal prime parents and nonterminal prime children. Under finite twins the child restriction holds automatically for sufficiently large primes. This criterion does not assert any such infinite prime-chain supply. It identifies the heavy transient essential spectrum with persistent affine prime chains of bounded fixed cofactor, not with returns. This strengthens the uniform qualitative gap of §4 and keeps the open arithmetic input explicit.

## 5. Relation back to Collatz, without a claimed implication between conjectures

For a deterministic map sending each state to one next state, a weight bounded away from zero with w(c(n))<=theta w(n), theta<1, at every state outside a specified terminal set would force every orbit eventually to reach that set. Otherwise iterating the inequality contradicts the positive lower bound. Conversely if every orbit reaches the specified cycle, a weight defined by an exponential of its stopping time has this property. Thus producing such a global uniform Lyapunov weight for Collatz would itself encode its missing descent assertion; it does not follow from its known transfer/Koopman formulas. In particular the elementary polynomial weight n^s is expanded on large odd reduced-Collatz steps. For the prime genealogy the branching descent and the actual b inequality made the corresponding power-weight contraction unconditional. This explains both the genuine shared transfer structure and the asymmetry in the two open problems.

## Appendix: the reverse direction, an exact long-chain control from the Syracuse map

Here is a cycle-free partial operator built from **actual** Collatz transitions, not from a model shift. For odd positive integers put S(n)=(3n+1)/2^{v_2(3n+1)}, the accelerated odd-to-odd Syracuse map. On the finite vector space indexed by odd integers n<=N define V_N e_n=e_{S(n)} if S(n)>n and S(n)<=N, and zero otherwise. This is only the actual increasing-edge part, not the full reduced or accelerated operator. Ordered by n it is strictly triangular and nilpotent, hence det(zI-V_N)=z^dim and in particular its determinant has absolute value 1 on the unit circle.

Fix an integer k>=1. Choose positive b odd and prime to 3 in [N/(8*3^k), N/(4*3^k)], and define the actual odd states
```
n_h+1 = 2^(k+1-h) 3^h b,        0<=h<=k.
```
All states lie below N. At h<k, n_h+1 is divisible by 4, so 3n_h+1=3(n_h+1)-2 has valuation exactly 1 at 2. Thus S(n_h)=n_{h+1}>n_h, and the same step is an odd-to-odd step of the reduced Collatz map. At h=k, b is odd, so 3n_k+1=2(3^(k+1)b-1) has valuation at least 2. For n_k>1 this gives S(n_k)<n_k, and V_N e_{n_k}=0. This last zero is a property of the increasing-edge projection, not of the full Syracuse or reduced Collatz map.

Moreover v_3(n_h+1)=h, because 3 does not divide b. Thus different depths, and distinct b at a given depth, give disjoint actual states. There are asy N/3^k choices of b when this interval grows. Taking k=floor(c log N) for any fixed 0<c<1/log 3 gives polynomially many pairwise disjoint towers each of logarithmically increasing length.

For any |z|=1 the constant-phase vector sum_{h=0}^k z^(-h)e_{n_h} has residual (V_N-zI) equal to just its starting endpoint with norm 1 in ell^1; its original norm is k+1. If instead one takes the open tower through h=k-1, its last image e_{n_k} is present, so the two residual endpoints give norm 2 and ratio 2/k. To express the same effect in the Euclidean norm, the usual two-endpoint sine coefficients a_h=sin(pi(h+1)/(k+1)), h=0,...,k-1, yield ratio 2 sin(pi/(2(k+1))). On the full length m=k+1 tower the actual truncated last image is zero, so the stronger one-sided sine choice
```
a_h=sin((h+1)pi/(2m+1)),       0<=h<m
```
gives ratio exactly 2 sin(pi/(4m+2)): after removing phases the residual is the first difference with zero initial value and free final end, whose squared matrix has diagonal 2 except final diagonal 1, off-diagonal -1. The displayed sine vector satisfies that eigenvalue equation, including the free end. Disjoint tower supports make these respective norm bounds valid on the whole span of the chosen vectors.

Thus genuine Collatz increasing transitions themselves provide polynomially many simultaneous near-unit directions in an entirely cycle-free operator. This is the reverse example of the genuine prime-genealogy control, not a statement about the existence or absence of cycles of the full Collatz map.

**Status.** The weighted mass/Cesaro projections, exact point-vs-essential distinction in the genuine logarithmic norm, and the genuine transient spectral gap on the heavier norms are rigorously proved using the actual prime incidences and the prior unconditional towers. A lower bound forcing noncompact genuine terminal projection (equivalently peripheral essential spectrum in the heavier norm) remains unproved. Neither Collatz nor twin-prime infinitude is solved.
