# Uniformly small late prime labels on actual gap-two genealogies

Paper theorem, unconditional. Inspired by Ford–Konyagin–Luca, *Prime chains and Pratt trees*, §5 (especially Theorem 7 and its block Rankin argument), https://www.ford126.web.illinois.edu/wwwpapers/chains.pdf . Their theorem is for p−1, not for our signed gap-two descent. We give the needed distinct-root, singular-average and sign checks, in a simpler order of limits (each finite depth is fixed before X→∞). No quantitative uniformity in growing chain length is taken from their theorem.

Notation: L=log X, H=log L, e(p)∈{±1} represents p mod6, D(p)=p−2e(p). Actual nonterminal p has all prime factors of composite D(p) as children, counting occurrences; actual twin terminals stop. All labels ≥5. Let k(X)=floor(c H/log H) be the high-generation depth from `UNCONDITIONAL-HIGH-GENERATIONS.md`, with the sufficiently small absolute c there. Let Y and Z=exp(L^(1/4)) denote that note's original high-label and auxiliary terminal cutoff respectively.

**Theorem.** There are deterministic functions d(X)→∞, ε(X)→0 with d(X)=o(k(X)) such that for all except o(X/L) true primes in [X,2X], every occurrence at depth ≥d(X) in their entire actual genealogy has prime value ≤X^ε(X). No terminal is required to continue; an empty later generation passes the condition. Furthermore for each fixed η>0 the same conclusion, with depth d(X)+1 and a possibly different ε_η(X)→0, holds on all except o_η(X/L²) actual false rough Chen rows D(p)=rs with real prime arms r,s>X^η. This is independent of any finite-twin hypothesis.

## 1. Actual signed paths and prime-form upper estimate

For a path p_0,...,p_n of n nonterminal steps, put z_i=e(p_i)p_i. Then z_i=2+h_i z_(i+1), with h_i=e(p_i)e(p_(i+1))m_i and m_i=D(p_i)/p_(i+1)≥5. Reverse the path, keeping the signs fixed; the actual bottom prime q enters F_0(q)=σ q, F_(i+1)=2+u_i F_i, u_i=±m_{n-i}. We test whether the absolute values of the K=n+1 integer affine forms F_i are primes. There are at most 2^(n+1) choices of signs. Each form F_i=A_i q+B_i has |B_i/A_i|≤1/2 (with the base sign included in A_i).

For i<j, F_j=(u_i···u_(j-1))F_i+2 C_ij where C_ij=1+u_(j-1)+u_(j-1)u_(j-2)+···+u_(j-1)···u_(i+1). The largest absolute product exceeds the sum of the other absolute terms because |u_i|≥5. Thus C_ij≠0 and the rational roots of all K forms are distinct. For an actual tuple with q>2, a nonprimitive form F_i is impossible: gcd(A_i,B_i)>1 divides its value, while |F_i(q)|≥|A_i|(q−1/2)>gcd(A_i,B_i). We must nonetheless allow such artificially inadmissible coefficient tuples when averaging the singular series.

Write ν_ℓ for the number of roots occupied by the product of the K forms modulo a rational prime ℓ, and S=Π_ℓ w_ℓ where w_ℓ=(1−ν_ℓ/ℓ)/(1−1/ℓ)^K. Inadmissible tuples have S=0. When every |u_i|≤3X, the product N of all coefficients A_i and nonzero pair determinants A_i B_j−A_j B_i satisfies log|N|≪_K L. Except at primes dividing N, ν_ℓ=K; also ν_ℓ≥1 (the base q). It follows by Mertens that S≪_K H^K, with zero series included.

For fixed K and a fixed 0<a≤1, suppose the actual q is ≥x^a, x=2X, and p_0≤x. Let M=∏m_i. The variable q lies in an interval of length T≪x/M and nonempty tuples have x/M≫x^a. The uniform upper sieve gives

    count(q) ≪ (x/M) S (C K/(a log x))^K.                 (S1)

The absolute C is independent of K (the threshold of sufficiently large x may depend on a,K). Here is one self-contained way to retain this dependence. In the Selberg quadratic calculation of U1 in `UNCONDITIONAL-HIGH-GENERATIONS.md`, use D=x^(a/20), z=D^(1/(C_1 K)). The reciprocal sieve sum is at least half the Euler product up to z by the same Bernoulli logarithmic moment; the rounding error O(D^6) is absorbed since x/M≫x^a and every admissible fixed-K S is bounded below by a positive constant depending only on K. All actual prime values exceed z. For primitive forms and z>2K, the tail of the singular series is bounded below by Π_{ℓ>z}(1−K/ℓ)(1−1/ℓ)^(-K)=1−O_K(1/z), so the truncated series is at most (1+o(1))S. Mertens and log z ≍a log x/K give (S1). If S=0, an admissible prime tuple with all prime values >K cannot occur; nonprimitive tuples have already been excluded. Thus (S1) is an upper estimate for the actual paths, and its constants are adequate even for very large FIXED K in the next limiting argument.

## 2. Average singular series on large floating boxes

Keep K and the signs fixed throughout. Let each magnitude m_i range independently in an integer interval of length M_i≥exp(sqrt L)/C_K, whose elements lie in [5,3X], and let E be uniform averaging over this coefficient box. We prove the uniform upper estimate

    E S ≤ 1+o_K(1).                                    (S2)

For uniform coefficient residues modulo any prime ℓ, average also the bottom variable q uniformly. The first form is nonzero with probability 1−1/ℓ. Conditional on all prior forms nonzero, precisely one choice of the next free magnitude residue makes 2±m_i F_i vanish. This remains true at ℓ=2. Hence E_{m mod ℓ} w_ℓ=1. By CRT the expected product of any finitely many local factors over full coefficient residues is 1.

There is a technical issue in naive product expansion: for artificially enlarged boxes a form can be identically zero mod ℓ, causing ν_ℓ=ℓ even for large ℓ. Fix R>2K, independent of X. Keep all true factors at ℓ≤R. For R<ℓ≤L² use the majorant w̃_ℓ=w_ℓ except replace w_ℓ=0 arising from ν_ℓ=ℓ by 1. Now |w̃_ℓ−1|≪_K1/ℓ for every tuple. Such an identically zero form requires, for ℓ>2, an earlier multiplier m_j=0 mod ℓ (its coefficient disappears and the constant becomes 2≠0), followed by a later multiplier which first sends a nonzero constant to zero. For uniform coefficient residues any specified two such steps cost ℓ^-2, by conditional uniformity at the second step. If ν_ℓ=ℓ> K some form must indeed be identically zero. A union over ≤K² pairs shows

    E_{m mod ℓ} w̃_ℓ = 1+O_K(1/ℓ²).                   (S3)

For primes ℓ>L² the full singular tail is ≤1+o_K(1) uniformly: at good primes w_ℓ≤1, at bad primes ℓ|N we have w_ℓ≤(1−1/ℓ)^(-K), even when it is zero, and Σ_{ℓ|N,ℓ>L²}1/ℓ ≪_K 1/(L log L) by log|N|≪_K L. This is an upper bound, not an assertion of relative approximation in the nonprimitive cases.

It remains to average the finite product of the true small factors W_0=Π_{ℓ≤R}w_ℓ and Π_{R<ℓ≤L²}(1+(w̃_ℓ−1)). Expand the latter only through subsets of size b=ceil(H²). Since the sum of absolute factor increments is O_K(log H), the omitted absolute tail is bounded uniformly by Σ_{j>b}(C_K log H)^j/j!=o(1). Each retained term is periodic in each coefficient mod d≤(Π_{ℓ≤R}ℓ)(L²)^b=exp(O_K,R(H³)). A residue class in any coefficient interval has its expected count up to relative O(d/min M_i), so the CRT-uniform average differs by o(1) in the entire truncated expansion: its total absolute weights are at most ||W_0||∞ exp(O_K(log H))=O_K,R(H^C_K), multiplied by O_K(d/min M_i)=exp(O_K,R(H³)−sqrt L). The finite uniform average of W_0 is 1 exactly, and each other subset's uniform average is the product of its own factors' expectations. By (S3) the total truncated average is at most Π_{ℓ>R}(1+C_K/ℓ²)≤1+O_K(1/R). Taking X→∞ followed by R→∞ proves (S2) uniformly over the boxes and each of the finitely many signs. In particular the usual all-positive prime-chain singular average was not assumed for signed chains.

## 3. Fixed-block depth reduction, then diagonalization

Choose a sufficiently small absolute α>0 below (unrelated to the roughness exponent η). Put a_i=(i+1)^(-α), x_i=x^a_i, x=2X. Fix r and an integer l, both independent of X. Consider a root in [X,2X] with an actual path of depth r l and last prime >x_r. There is a first j∈[1,r] such that p_(jl)>x_j. For i<j, p_(il)≤x_i. Put n=j l, K=n+1. All labels on this truncated path exceed x_j. The absolute multiplier products satisfy

    ∏_{h=il+1}^{jl} m_h ≤ (1+o(1)) x_i/x_j,  0≤i<j,     (S4)

because m_h=(p_(h-1)−2e(p_(h-1)))/p_h and the product of the O(1/p_(h-1)) corrections tends to 1 for fixed n. This uses actual path equations, not independent labels. Count such truncated paths, taking the union over the possible j.

For any fixed signs, (S1) with a=a_j bounds the number of bottom primes by x S/(∏ m) times (CK/log x_j)^K. The tuples with some m_i≤exp(sqrt L) contribute only o_{r,l}(X/L): use the worst S≪_K H^K, drop (S4), and sum 1/∏ m over one small magnitude (O(sqrt L)) and n−1 magnitudes ≤3X (O(L) each). The resulting bound is O_{r,l}(X H^K/L^(3/2)), including the fixed sign count.

For the remaining tuples partition each magnitude into floating geometric intervals of ratio 1+1/K, starting at the large threshold and using integer endpoints. Their lengths are ≥exp(sqrt L)/C_K. On any one box, (S2) and the ratio bound allow the weighted singular series sum Σ S/∏m to be bounded by an absolute constant times the box's ordinary sum Σ1/∏m, for all sufficiently large X depending on K. (The weight ratio over a box is at most (1+1/K)^n≤e, with rounding o(1).) Restrict attention to boxes containing an actual candidate. All tuples in such boxes satisfy (S4) with 1+o(1) replaced by an absolute constant C_2; we may sum over that relaxed region, now without the large-magnitude restriction. This is the precise box enlargement; the number of boxes is not multiplied onto the error because (S2) is uniform and the boxes are disjoint.

For i=0,...,j−1 put v_i=l/[(a_i−a_(i+1))log x], and α_i=v_i−v_(i−1), v_(-1)=0. These are positive because the differences a_i−a_(i+1) decrease. Rankin's method for the suffix constraints (S4) gives an upper bound for the enlarged ordinary weighted sum of

    exp(Σ_i α_i[(a_i−a_j)log x + log C_2]) Π_i v_i^(-l)
      = exp(n+o(1)) Π_i [(a_i−a_(i+1))log x/l]^l.

Here each independent sum Σ_{m≥5}m^(-1−v_i)≤1/v_i, and telescoping gives Σ_i α_i(a_i−a_j)log x=n. The constant box enlargement costs exp(v_(j−1)log C_2)=1+o(1) for fixed r,l. Since a_i−a_(i+1)≤α/(i+1)^(1+α) and j!≥(j/e)^j, this is bounded by

    (C_3 α a_j log x/n)^n

with an absolute C_3 for 0<α≤1 (use j^(-α)≤2^α a_j). Multiply by the upper sieve factor (CK/(a_j log x))^K, x, the absolute box averaging constant, and all ≤2^(n+1) signs. For an absolute C_4 the normalized exceptional count has

    limsup_(X→∞) (L/X) #bad roots at depth r l
       ≤ C_4 Σ_(j=1)^r a_j^(-1) (j l+1)(C_4 α)^(j l).     (S5)

Select α so small that C_4 α<1/2. This constant plays the role of the small exponent in FKL's equation (5.14); the extra sign factor 2^n has explicitly been absorbed, not omitted. For any specified ε,δ>0, choose r fixed so a_r<ε and then l sufficiently large to make (S5)≤δ. Any label >X^ε at depth ≥r l has an ancestor >X^ε at depth r l, and x_r=(2X)^a_r<X^ε eventually. This proves the fixed-depth/limsup assertion. No assertion of explicit X threshold uniform in r,l is needed.

Take ε_m=δ_m=1/m and choose the fixed depths d_m=r_m l_m increasing and tending to infinity. Choose thresholds X_m increasing so that for every X≥X_m the corresponding exceptional count is at most 2δ_m X/L, and k(X)≥m d_m. Set d(X)=d_m, ε(X)=ε_m on [X_m,X_(m+1)). This provides monotone d→∞ and decreasing ε→0, with d=o(k) and o(X/L) exceptions, proving the full-prime statement. Strict descent automatically handles all later depths, including those beyond k.

## 4. Same actual false Chen rows, and saturation of the diagonal price

For r,s actual prime arms in [X^η,3X^(1−η)], remove bad arm dyads from the full-prime conclusion. Their total reciprocal mass is o_η(1) by the same absolute uniform dyadic argument as in `UNCONDITIONAL-HIGH-GENERATIONS.md`. At fixed r the two prime forms s,rs±2 give O_η(X/(r L²)) by ordinary upper sieve, with only 2,r exceptional local factors. Hence the union of the bad false rows costs o_η(X/L²), including both arms by a union bound. In local dyads U across this band d(U)≤d(X) eventually, while ε(U)≤ε(X^η/2)→0; thus root depth ≥d(X)+1 has every descendant ≤X^ε_η(X), for ε_η(X)=ε(X^η/2)+o(1). This does not assert that a true twin row is false.

Keep simultaneously the high-generation/log-mass/large-terminal exception screen of the preceding note (cost o_η(X/L²) on false Chen). Freeze every actual prime occurrence ≤Z=exp(L^(1/4)) and carry it unchanged in the frontier thereafter; there are no >Z terminal occurrences through k on the retained roots. For each depth h let N_h be the product of the entire actual frontier with multiplicities, including carried low labels. The terminal-vector identity of the actual genealogy holds at every frontier. Every internal replacement of a >Z label v changes the log product by log(D(v)/v)=O(1/Z). The total #occurrences is A_j≤L^.5 (original j≥k), hence log N_h=log p+O(A_j/Z), uniformly. At any frontier the total log of carried labels ≤Z is at most A_j log Z=o(L). Every label >Z occurs in only one of these original tree generations, with multiplicity one, by the high-repeat removal (>Y, Z≫Y). The selected late levels h=d(X)+1,...,k have s=k−d(X)→∞, and every selected >Z label q has log q=o_η(L) uniformly.

Consider the one actual integral matrix diag(N_(d+1),...,N_k) on two sites one unit apart, using the full frontiers, not separate matrices for each chosen place. It has rank s and log archimedean Frobenius norm (1+o(1))L. At any selected high place q>Z it has one Smith exponent 1 and the remaining s−1 exponents zero, hence two-site local soft loss

    f_(1/s)(λ log q),   f_c(v)=−log(1−c+c e^(−v)).

For v=o(1), f_c(v)=cv(1+O(v)) uniformly 0<c≤1. At λ=t/L with fixed t>0 the selected high-place sum is therefore (1+o(1))(t/(sL))Σ_h Σ_(q>Z at h)log q=(1+o(1))t. Remaining place losses are nonnegative. In fact Jensen on the Smith exponents bounds the total sum over ALL places by (λ/s)Σ_h log N_h=(1+o(1))t, also the asymptotic arch cost. This provides rigorous asymptotic saturation of the actual low-height common diagonal comparison, not a strict excess. The same chain proof with constant 1 and all positive multipliers applies to ordinary Pratt genealogies; a strict comparison specific to the two complementary gap-two endpoints still needs an additional nonflattening input. No factor-recovery inference is made.
