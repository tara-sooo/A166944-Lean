# R80: polynomial state repertoire and genuine high-conductor incidence on a common exact terminal table

Inputs: the R79 exact high-skeleton theorem and its stated near-full extraction; the R71 *power-modulus-relative-rare-source.md* uniform actual all-class conditional-moment/good-set theorem, with Dirichlet GRH and R55 fixed moments. The theorem below combines the **same real near-full child skeleton** with genuine polynomial-modulus parent incidences at a further, strictly sub-half join. It gives inverse-log-dense true root fibers of an exact finite terminal/occupancy table and a large, explicitly conditioned character-incidence rank on those fibers. It does not assert the further parent is near-full or that its whole high skeleton has no other branches. No new twin prime or prime-pair signed lower is assumed or concluded.

## 1. A necessary height price for polynomial state repertoires

Fix an exact positive child product d of known actual primes and a parent dyad (X,2X]. For sign e in {-1,1}, every true parent whose neighbor contains this product is p=d a+2e. Thus the number of distinct integer candidates and hence of different residue states modulo any chosen M is at most O(X/d+1), before testing primality. If the join is R79-near-full, with d=X/L^{O(1)} for L=log X, this is only a fixed power of L. It cannot give *all* reduced states of a polynomial-size prime modulus M=X^kappa+o, for fixed kappa>0, on the identical child product. The same restriction applies recursively at each fixed exact input tuple. More quantitatively a repertoire of X^rho different parent residues requires at least rho L-O(1) log-height of free cofactor on this dyad. This is a deterministic integer cardinality bound, not a limitation of a particular sieve. It does not prohibit one polynomial residue occurring at a lucky near-full parent.

We therefore keep the R79 high skeleton **below** the new parent, and use R71 where its actual all-class theorem applies to the new root. This loses a fixed portion of the top root log-height to the new cofactor; that price will remain visible in the conclusion. In particular it would be incorrect to take the near-full marker exponent arbitrarily large fixed and pretend it pays all polynomial residue classes.

## 2. Common actual child table and a sparse physical tag family

Use the finite-terminal alternative with r true terminal pairs in the six-unit prime graph. Let F be the fixed vector of their complete-additive pair counts Phi, augmented if desired by finitely many integer-valued actual history observables of pointwise O(log n) bound, bounded local shift discrepancy and centered R55 fixed moments as required by R71. Write m for its fixed number of components and c for their mean log slopes; set G=F-c log. Under no finiteness hypothesis the same result applies to a fixed projected vector for which these assumptions are proved, but then it is not the complete terminal table. In the finite-terminal alternative we may simply choose F=Phi. We include no unproved growing-dimensional moment statement.

Let X be the new parent scale, L=log X, H=log L. Choose fixed positive beta,kappa and theta with

               kappa<beta<theta<1/2,
               theta+kappa<1/2,                                  (1)

and kappa sufficiently small for R71 with exponent theta and moment order two. In particular its auxiliary margins permit a fixed nu>kappa with theta+kappa+2nu<1/2 after sufficiently reducing kappa. All vector components use this common fixed margin. Choose a prime M comparable to X^kappa (ordinary prime existence in that dyad suffices), so M>3 and M is smaller than the selected child labels below. In expressions involving M<=X^kappa in the R71 formulation, choose its prime dyad below X^kappa or slightly widen the fixed exponent within the strict margin. All nonprincipal Dirichlet characters mod this M are primitive, of genuine polynomial conductor. No arbitrary list of characters at a small modulus is counted as high conductor.

At the lower scale V=X^beta apply the R79 exact high-skeleton theorem to a fixed specified shape, continuous log-height budgets, and one fixed residue pattern in its applicable regime. Use a full ordinary base tuple family (distinct labels) or any proved inverse-log dense actual input as in R79. The resulting child roots q are true primes, of height V L^{O(1)}, with a fixed high skeleton of actual nonterminal vertices and true lower exits. There are >= V/L^C distinct q, by the root-fiber counting in R79 (for example choose one valid extension per good base tuple); each q has at least one fixed actual witness of this shape. Choose one such witness per q. The finitely many actual selected table entries F at every high node are integers of magnitude O(L), so they have only L^{O(1)} possible full tables for the fixed shape and m. Restrict to one table, and to a single ratio-two dyad of root q among the O(H) possible dyads covering their height range (the fixed-pattern join can also supply finitely many comparable dyads). We obtain a true cohort of at least Q/L^{C'} child roots q in (Q,2Q], with

                Q=X^{beta+o(1)}, log Q=beta L+O(H),               (2)

and exactly the same complete F-table on their selected high skeletons (in particular the same F(q)=f_*). The shapes themselves are exact high skeletons of the respective child histories, as proved in R79, not just matched quotient diagrams.

Take a subset of N=floor(Q/L^B) different q_i from that cohort, choosing B sufficiently large fixed in terms of the established C' and also B>3. Thus N=X^{beta-o(1)}, all q_i are coprime to M and the graph's two/three primes, and

                       sum_i 1/q_i <= L^-B.                       (3)

This sparsification is intentional: it will make the marked direct-child incidence at the *new* actual parent unambiguous, even though its additional cofactor is not prescribed. We do not require disjoint entire low histories of the different q_i. All future comparisons concern one new top parent and its actual selected old child tree.

## 3. An actual parent population in every cell, with common cost box

Fix one sign e in {-1,1}; it is enough to take e=+1. Let R be the reduced residues modulo the prime M except the residue 2e, so |R|=M-2. For each cell (i,a) with a in R, consider genuine primes p in (X,2X] on the exact CRT

             p=e mod6,  p=2e mod q_i,  p=a mod M.                 (4)

All these classes are reduced and q_i<=X^theta for sufficiently large X. Their actual prime counts are uniformly comparable to X/(L Q M) by the ordinary GRH estimate in R71, with strict sub-half slack (1). For p in the cell put b=(p-2e)/q_i. Since a is not 2e mod M, the forced divisor g=(a-2e,M) is one, and b is a unit mod M. This selection of almost all residue states keeps the actual forced-cost correction G(g) identically zero. The excluded state would carry a possibly macroscopic forced factor M; we do not combine it at zero cost with the other states.

By R71, in every one of these cells a fixed positive proportion of the actual primes have

                       |G_j(b)|<=C sqrt L H^{C_6}                 (5)

for all m fixed coordinates simultaneously. To justify the joint statement, the R71 bad short-cofactor deletion depends on the prime-factor size condition and the fixed modulus ratio, not on the observable. Choose its fixed kappa small enough that its actual bad fraction is below 1/4; then its good-sector conditional even moments for each coordinate at m_order=2, with common parameters, and a union of Markov bounds with fixed larger constants gives a remaining positive fraction. The exponent C_6 and constants may depend on the fixed list of actual observables. This uses exactly the good-sector theorem; it does not claim full conditional moments on every row or weighted independence of q_i and b. It follows that

                F(p) = f_* + c (L-log Q) + O(sqrt L H^{C_6})       (6)

coordinatewise, uniformly over all (i,a) in this positive actual population. Here log q_i=log Q+O(1) and log p=L+O(1), so log b=L-log Q+O(1); the fixed local shift discrepancy in F costs O(1). For Phi itself the shift discrepancy at these nonterminal parents is zero. This common real center is why the exact old F-table was first held fixed. The p and its child q_i are real and b tends to infinity, so D(p) is genuinely composite.

### Unique direct marked child on actual parent rows

For a fixed cell, we delete primes with an additional marked factor q_j in b (j can equal i, to delete a repeated copy of q_i too). This is a genuine arithmetic exclusion in the same progression, not merely a distinct label rule in a model tree. Since q_i,q_j are high and M is smaller, CRT and ordinary integer counting give for a particular j at most

                           O(X/(q_i q_j M)+1)

rows before primality. This bound also holds when j=i, using the q_i-square pin. The +1 is uniformly absorbed: 2beta+kappa<1 follows with a fixed margin from (1), and q_i,q_j= X^(beta+o(1)). Dividing by the actual full prime cell count comparable to X/(L Q M) gives total relative deletion at most O(L sum_j 1/q_j)=O(L^(1-B)) by (3). It is negligible compared with the fixed positive good proportion from (5). Thus after all these deletions the actual cell still contains between

                        c_7 X/(L Q M) and C_7 X/(L Q M)          (7)

true primes, with uniform constants. Every retained p has **exactly one of the designated q_i as a direct prime child of its actual neighbor**, once. Consequently different cells are disjoint as true prime populations: different i would contradict the unique marked factor, and different a in the same i are distinct residue classes. No unrestricted cofactor average was used to insert unproved uniqueness. Other unmarked children of p can be large, and later descendants of those children are not being prohibited from using a marked q_j.

## 4. A large common exact root and old-child table fiber

By (6), the number of possible integer root F-vectors anywhere in the retained grid is at most

                         K <= C (sqrt L H^C_6+1)^m = X^o(1).     (8)

Sum the disjoint genuine root counts (7) over all i and a. At least c X N/(L Q) distinct true primes satisfy their corresponding cell and (6). By pigeonholing their exact integer F(p), one common vector f_** occurs on at least

                        c X N/(L Q K) >= X/L^{O(1)}              (9)

of these true primes. On this actual inverse-log-dense root cohort the full F-table of the marked old skeleton is the same and the exact root F-vector is the same. For the true terminal pair vector Phi the aggregate residual is also identically fixed:

                            Phi(b)=Phi(p)-Phi(q_i).               (10)

This uses its exact nonterminal recursion, not a rounded asymptotic at the root. For additional F coordinates one must account for their actual local shift discrepancy; only an exactly additive-at-that-node coordinate has the identical residual conclusion. The fixed finite terminal alternative permits the complete Phi vector, not merely a norm or a real projection. We have not fixed all prime factors or the individual histories within the aggregate residual.

Let E be the set of cells (i,a) containing at least one prime of this chosen exact-table cohort. Since a single cell contained at most C_7 X/(L Q M), (9) implies

                       |E| >= c N M/K = X^(beta+kappa-o(1)).      (11)

This is a large actual joint repertoire, distributed across known old child labels as well as polynomial residue states. For instance at least c N/K of its children individually have at least c M/K realized residue states, after decreasing fixed constants: otherwise the count in (11) could not hold with at most M possible states per child. In particular one may retain many child roots of the same full old table and many actual residue states at each real parent with common exact root table. This does not say that every cell has the same chosen vector f_**, and the actual surviving support need not be a complete rectangle. It is important not to infer a high ordinary matrix rank for the bare 0--1 support (i,a) from density alone.

## 5. An actual primitive-character incidence matrix and its local ranks

Here is one fixed incidence matrix on this realized exact-table cohort. In each row-index family i of E, keep at most floor((M-1)/2) distinct residues a. This retains at least a fixed fraction of E overall since the original degree was at most M-2. For each retained cell select one actual prime p_(i,a) from the exact-table cohort; all such row prime labels are distinct by the real uniqueness proved in section 3. Let k_i denote the retained number of rows for i and R_* their total. Thus

                     R_* >= c N M/K = X^(beta+kappa-o(1)).        (12)

With columns indexed by (j,chi) for the original true tags q_j and all nonprincipal characters chi mod the prime M, define

         A_(p,(j,chi)) = 1_(q_j divides D(p)) chi(p).              (13)

This is an actual high-conductor signed/complex evaluation **on a physical prime-neighbor incidence**, not a table with an unrelated artificial row label. On the selected rows precisely the j=i direct tag is one. Hence the row Gram matrix is exactly the direct sum of the blocks

                    (M-1) I_(k_i) - J_(k_i),                    (14)

by cyclic character orthogonality on distinct unit residues. Here J is the all-ones matrix. In particular each nonempty block has eigenvalue M-1 on the (k_i-1)-dimensional zero-sum subspace, and M-1-k_i >=(M-1)/2 on its constant direction. The latter inequality is the reason for the half-sized selection and holds independently of the actual residue subset. Therefore A has full row rank R_*, with normalized singular values of A/sqrt(M-1) between 1/sqrt2 and 1. It is a genuine large primitive-conductor rank on the same real exact terminal/occupancy table, with actual marked-child and prime labels satisfying the advertised sizes. It is not the rank of the earlier unweighted 0--1 support matrix, nor a signed Rayleigh lower for the prime-versus-proxy Type-II discrepancy from the older rounds. A lower for this evaluation rank cannot be used for such a different quadratic form without an arithmetic identification of its vectors and costs.

We also record the **exact finite-place rank profile** of the same matrix, since it is an arithmetic tensor with entries 0 or roots of unity in K_c=Q(zeta_(M-1)). All entries are integral at every finite place and have absolute values zero or one at each Archimedean embedding. The conclusions use this fixed configuration, not a different prime-dependent matrix.

Put n=M-1, and at a finite place v of residue characteristic l consider the reduction of A over its residue field. If l does not divide n, the n roots of unity remain distinct in reduction. The full cyclic character table has invertible Fourier transformation in this field. If a linear combination of the k_i selected residue rows vanishes on all nonprincipal columns, extend its coefficients to all n residues by zero outside the actual subset. Its Fourier transform is supported only on the principal character, so Fourier inversion implies all coefficients are equal; since there is a missing residue (k_i<n), they are all zero. Thus the reduced block has row rank exactly k_i, even if its Gram matrix (14) happens to be singular modulo l. Hence

                      rank_v(A)=R_*          (l not dividing M-1).      (15)

If l divides n, write n=l^a m0 with gcd(l,m0)=1. The roots of unity of l-power order all reduce to one, and those of order dividing m0 remain distinct. Consequently reduction of a character evaluation only depends on the order-m0 quotient of the cyclic residue group: if residues are enumerated by powers of a generator, their exponents are read modulo m0. All m0 different reduced characters occur among the nonprincipal original columns. Indeed the missing principal reduced character is also the reduction of a nonprincipal original l-power-order character, since a>=1. Thus the reduced rows, after identifying identical images in that quotient, constitute rows of the invertible order-m0 character table (with possible repeated columns). Their rank is exactly their number of distinct quotient images. Summing over the still disjoint blocks,

                 rank_v(A) = sum_i # {image of a mod the order-m0
                                      quotient : (i,a) retained}.       (16)

For completeness the root-of-unity assertions follow from the elementary prime-to-l torsion facts for reduction of roots of unity: l-power roots reduce to one in characteristic l, whereas a difference of distinct prime-to-l roots cannot vanish at a prime above l (separability and the product factorization of T^m0-1). Characters indexed by exponents mod n reduce by their exponents mod m0, giving the quotient assertion. Formula (16) includes the possibility of rank one per block if m0=1. It is an exact local incidence rank comparison at the finitely many torsion characteristics, not a valuation-size or analytic P_lambda price formula. In particular no adelic tensor functional lower beyond these explicit ranks/singular values is being assumed. The finite-place degeneracies here arise from character-group torsion, not from a new private prime of an actual history. The same terminal table is compatible with both the large characteristic-zero rank and these local rank profiles.

## 6. Fixed-terminal prime power conductor: a large rank drop at one actual place

The polynomial conductor need not be a new prime. Fix any known six-unit terminal prime ell>=5 and take instead M=ell^a comparable to X^kappa (choose a=floor(kappa L/log ell), tending to infinity). The R71 theorem allows this actual modulus, and all high q_i are coprime to ell. In section 3 keep only the reduced residue classes a_0 modulo M which are not 2e modulo ell. The latter excludes the forced ell factor entirely: g=(a_0-2e,M)=1 and the actual neighbor D(p) has v_ell(D(p))=0. The remaining number of classes is (ell-2)ell^(a-1), a fixed positive fraction of phi(M), hence comparable to M because ell is fixed. All other proofs in sections 2--4 are unchanged: actual GRH cell counts comparable to X/(L Q M), uniform good-sector charge bound (5), direct marked factor uniqueness by CRT (2beta+kappa<1), exact same full terminal/occupancy tables, and actual cohort size and nonempty-cell repertoire as in (9),(11). Thus even the tested fixed terminal itself does not have to occur directly at the new root for this local-state rank phenomenon.

Now use only **primitive** characters of the prime-power modulus M. They are all the characters of its cyclic unit group of order n=phi(M) except those factoring through reduction modulo M/ell (a>=2). Let n'=phi(M/ell)=n/ell. For each original child i and each reduced residue class modulo M/ell, retain at most ell-1 of its distinct available lifted states modulo M. This loses at most a 1/ell fraction of the available cells; choose one genuine prime per remaining cell. Denote the total number of rows again by R_*, still >=X^(beta+kappa-o(1)). Define exactly (13) with the primitive characters of this M. The row Gram in each child block is block-diagonal further by its fibers modulo M/ell. On a fiber with b rows it is

                    n I_b - n' J_b,   b<=ell-1,                   (17)

by subtracting the imprimitive-character orthogonality sum from the full sum. Eigenvalues are n on the zero-sum subspace and n-b n'>=n/ell on its constant direction. Thus it again has full actual characteristic-zero row rank R_*, with normalized singular values between 1/sqrt(ell) and 1. All columns now have the same large prime-power primitive conductor at a **fixed known terminal prime** rather than at a moving new prime. The entries still lie in the common cyclotomic field Q(zeta_n) and are zero or roots of unity.

The exact reduced ranks of this same matrix have a useful special form. At any finite place whose residue characteristic lambda does not divide n, Fourier inversion on the full cyclic unit group shows full row rank: if a combination of the selected rows of one child block vanishes on every primitive character, extend its coefficient function by zero on the omitted residues. The Fourier transform is supported on the imprimitive characters. Hence its inverse is constant on every fiber of the reduction M to M/ell (because these characters are trivial on the order-ell kernel). Since at least one residue of every such fiber was omitted, all those constants and all coefficients are zero. This argument establishes rank even if the reduced version of a Gram determinant happens to vanish at an unrelated auxiliary characteristic.

At every finite place of residue characteristic **ell**, the ell-power torsion in the cyclic character group reduces to one and the tame roots of order ell-1 remain distinct. Every tame character occurs as a reduction of a primitive original character: enumerate characters by exponents modulo n, primitive exactly when the exponent is not divisible by ell; each residue modulo ell-1 has such an exponent. Therefore within each child block the reduced row vectors depend exactly on the distinct images of its chosen residues modulo ell, and these distinct rows of the full invertible tame character table are independent. It follows that

         rank_v(A)=sum_i # {r mod ell : r retained for child i}
                         <= (ell-2) N = X^(beta+o(1)),             (18)

since r is neither zero nor 2e modulo ell in our actual population. This is a large, explicit rank loss at the same fixed known-terminal place on the **same** true integer root/child matrix with common exact Phi table. The source is genuine character torsion, not a consequence of a new private prime or terminal value. In particular reduction rank by itself does not give an adelic soft-pressure inequality for this matrix; degree growth and precise valuations, not just whether a minor is zero in the residue field, would have to be paid in any such application.

For exactness one can also describe all other finite characteristics. Suppose lambda divides n but lambda != ell, and write n=lambda^t n_0 with gcd(lambda,n_0)=1. Reduce residue exponents modulo n_0 in the cyclic quotient, and let S_i be the distinct projected images of the selected rows of child i. The reduced primitive characters are exactly the characters of this quotient nontrivial on its order-ell kernel (all exponents not divisible by ell), since only lambda-primary tame torsion was killed. Fourier inversion in that quotient then identifies its row relations with coefficient functions supported on S_i that are constant on the fibers of the order-ell kernel. There is one free constant exactly for every such full fiber contained in S_i, and none for an incomplete fiber. Hence the reduced block rank is

         |S_i| - # {complete order-ell kernel fibers contained in S_i}.  (19)

Repeated projected rows do not alter rank. This formula also covers the prime-to-n characteristics by t=0, when the chosen lift omission makes the subtracted count zero. Formula (18) covers the remaining lambda=ell characteristics because the primitive restriction disappears after tame reduction. This supplies an exact all-place **rank** profile for a particularly relevant fixed-terminal-conductor version of the genuine incidence, while preserving the same stated limits on heights, actual residual cost and signed comparisons.

## 7. Scope, height, and residual arithmetic gap

The actual row population in (9) has fixed inverse-log rarity. Its high-conductor submatrix (12) is obtained without inventing independent q_i and r arrays: its cells are all genuine primes from (4), with genuine unique direct-child incidence proved by the arithmetic deletion and with exact common old and new integer terminal/occupancy tables. For arbitrary fixed finite projections the construction also works without assuming terminal finiteness. Under finite E it says the entire terminal-count vector, even supplemented by any fixed list of the stated actual integer charges and by the old selected history table, cannot by itself control this polynomial-size true local state/evaluation rank. Nothing in this theorem infers a larger number of terminal types from that rank; those finite tables are actually equal on all its rows.

The height loss is necessary for the present approach. The old exact high-skeleton data occur at the true q_i at log-height beta L+O(H); the new root log-height is L+O(1), and its residual b has log-height (1-beta)L+O(H). We paid and controlled its actual centered charge and fixed exact aggregate terminal vector on the final cohort, but did not constrain all its high prime labels or their joint physical subhistory. In particular the exact old high skeleton survives as a genuine subtree, not as the entire high skeleton of p. The R79 near-full all-state repertoire at one fixed exact input cannot just be re-used for polynomial states, by section 1. Higher conductor or a near-full polynomial-modulus join on the same children would need a different actual comparison. Finally R71 supplies good fractions and a conditional charge bound, not a signed adjacent-prime asymptotic. The high incidence ranks of (13) and (17) give no such lower by themselves. Genuine endpoint return and new twin-prime supply remain unproved.
