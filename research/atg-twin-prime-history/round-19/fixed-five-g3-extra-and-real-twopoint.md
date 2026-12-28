# A positive actual depth-three two-point supply, by a signed two-mask comparison

2026-12-28. This is a genuine further positive result for the fixed-five predicate, extending the already audited `FIXED_FIVE_G2_G3_POSITIVE_SUPPLY.md`. It uses only the externally stated Hughes Theorems 12 and 36 ([arXiv:2612.15815v1](https://arxiv.org/html/2612.15815v1)) and classical BV / finite-cutoff sieves; we do not independently certify that preprint. The result is a deliberately FALSE (composite-neighbor) two-point population of smaller order than the false upper ceiling, and does not prove twin infinitude. The new step is a sign-correct transfer with two simultaneous roughness masks on the real G2 cofactor, allowing one more actual history generation.

Recall the actual completely multiplicative fixed-five tests f_j and prime supports G_j from Round 14. We may extend them by zero at 2,3, which changes none of the eligible-neighbor integers here. For q>5 prime, if every prime factor of D(q)=q−2e(q) is in G_j, then q∈G_(j+1), by nesting and repeated application of its defining recursion. In particular each prime r≡±1 mod30, r>5, belongs to G1. The previous note proves both signs of the actual counts

    #{X<r≤2X:r prime, r≡±1(30), r∈G2} ≫ X/(log X)²,
    #{X<r≤2X:r prime, r≡±1(30), r∈G3} ≫ X/((log X)³ (loglog X)^K_old),

for a fixed finite K_old. In the latter count the eligible neighbor is genuinely composite and consists of G2 primes. We use these proved positive supplies only in low-start prime bands; no higher-prime-factor correlation is assumed.

**New results.** For every fixed b_*>0 and w= (log X)^b with a fixed b∈(0,b_*] (or w in a fixed positive-power range of log X), there exists a fixed K such that, for each sign ε and every positive integer a≡1 mod30 whose prime factors exceed w,

    #{X<q≤2X:q actual prime, q≡ε(30), q∈G3,
                      P^−(a q−2ε)>w}
       ≫ X/((log X)^3 log w (loglog X)^K),                  (1)

uniformly in the allowed a and indicated cutoffs. We only require a of fixed polylogarithmic height in its final application; the congruence proof does not assume uniform PNT modulo a. In particular there is a fixed C for which

    #{B/2<p≤B:p actual lower prime, p≡29(30),
      p+2 squarefree composite, f3(p)=f3(p+2)=1}
       ≫ B/((log B)^4 (loglog B)^C).                        (2)

This final population is on the actual two adjacent arguments of f3 and contains no twin row in the counted construction: the prescribed p+2 is composite. It is nevertheless smaller than the unconditional B/(log B)^3 false upper bound, so it supplies no contradiction. We do not turn the previous positive G3 one-site source into a depth-three two-site result simply by relabeling it.

## 1. A two-mask signed approximation with fixed polylogarithmic divisor cost

We state explicitly the elementary vector approximation needed to preserve signs in the next marked comparison. It is a finite sieve calculation, not a joint prime-independence hypothesis.

Consider two small-prime roughness tests I_1,I_2 taking values 0 or 1, testing two integer linear forms through cutoffs w_1,w_2 respectively. All primes 2,3,5 already pass in the applications, so their test sets may be omitted. Partition the common range (5,W_*], W_*=max(w_1,w_2), into common decreasing logarithmic blocks by endpoints W_*^{2^(-k)}, stopping when all primes >5 have been covered. Empty intersections with either cutoff are allowed. For each active block of test i, number its blocks from 0 starting with the first intersecting its own cutoff; denote this number j. Let m=M_0+j with a fixed large M_0, to be chosen below independent of all the cutoff exponents. Write N_{i,k} for the number of its forbidden prime hits in the k-th common block. The exact block indicator is I_{i,k}=1_{N_{i,k}=0}. Use the even and odd Bonferroni truncations

    U_{i,k}=Σ_{v=0}^{2m} (−1)^v binom(N_{i,k},v),
    L_{i,k}=Σ_{v=0}^{2m+1} (−1)^v binom(N_{i,k},v),
    Δ_{i,k}=U_{i,k}−L_{i,k}=binom(N_{i,k},2m+1).

These satisfy U_{i,k}≥I_{i,k}≥L_{i,k}, U_{i,k}≥0. For inactive blocks set U=L=1, Δ=0. Define global signed weights

    U_i=∏_k U_{i,k},
    L_i=U_i−Σ_k Δ_{i,k}∏_{k'≠k}U_{i,k'}.

Then U_i≥I_i=∏_k I_{i,k}≥L_i by telescoping the nonnegative upper product; U_i≥0. Their expansions are finite signed divisor sums on the corresponding single linear form, with squarefree divisors at most w_i^{C_0} and total absolute coefficient sum O(w_i^{C_0} (1+loglog W_*)), where C_0 is fixed by M_0 only. Indeed the upper log endpoint of the FIRST active block is at most 2 log w_i, and subsequent endpoints decrease by 2^{-j}. The log of any retained divisor is thus at most log w_i times the convergent sum Σ_{j≥0}2^{1−j}(2(M_0+j)+1). In each block the subset expansion is unique, and a lower correction chooses one distinguished block. In particular the external test 1 has this absolute coefficient cost in terms of w_1 alone, independently of how large the second fixed cutoff exponent will be. This avoids the circular use of an error exponent to choose its own larger sieve level.

The pointwise sign inequality we use is

    L_1 I_2 ≥ V,   V = L_1 U_2 + U_1 L_2 − U_1 U_2.          (3)

Indeed the left minus right is U_1(U_2−L_2)−L_1(U_2−I_2)≥U_1(I_2−L_2)≥0, since L_1≤U_1 and U_2−I_2≥0. This is necessary: multiplying a signed lower weight L_1 by a second lower sieve would not by itself give a lower bound. The expanded V is a finite signed sum of conditions d_1|form 1, d_2|form 2, with d_i≤w_i^{C_0}, and total coefficient absolute sum O((w_1w_2)^{C_0}(1+loglog W_*)²).

### Main-term law of this vector weight

Suppose the arithmetic main term has independent local residue coordinates at its finitely many sieve primes, and at each ell>5 each of the two hits has at most one permitted residue among at least ell−2 equiprobable residues. No disjointness of the two hits is assumed. Let N_k count the union hits in the k-th common block. Across primes in that block their probabilities are independent in the LOCAL CRT MAIN TERM, each ≤2/(ell−2), and their sum µ_k is bounded by an absolute constant µ_0, since Mertens bounds the reciprocal sum in a block with fixed ratio of logarithmic endpoints. The bottom block also has bounded mass. The corresponding true joint block survival density Z_k=Pr(N_k=0) is at least a fixed c_0>0 (each probability is at most 2/5).

Pointwise Δ_{i,k} U_{other,k}≤binom(N_k,2m+1)2^{N_k}, using U≤Σ binom(N_i,v)≤2^{N_i}. For independent Bernoulli union hits of total mean ≤µ_0,

    E[binom(N_k,R)2^{N_k}]
       ≤ exp(µ_0) (2µ_0)^R/R!,

as follows by expanding the binomial coefficient over R-subsets and multiplying the remaining factors 1+probability. Thus each mixed error E[Δ_{i,k}U_{other,k}] / Z_k is bounded by a summable factorial tail in its own j. Choose M_0 sufficiently large that the sum of these bounds over both tests and all their active blocks is <1/10, uniformly in their number. Here no growth of M_0 with X or with the eventual second cutoff exponent is required.

Under the local main-term law different common blocks are independent. Write A_k=E[U_{1,k}U_{2,k}]≥Z_k. Expanding V in (3) in the global definitions gives exactly the upper product over all blocks minus the two sums of single-block gaps. Its expectation is

    E V = (∏_k A_k) [1−Σ_{i,k}E(Δ_{i,k}U_{other,k})/A_k]
         ≥ (9/10) ∏_k Z_k.

Finally ∏_k Z_k≫1/(log w_1 log w_2): at each prime its union probability is at most (1_{ell≤w_1}+1_{ell≤w_2})/(ell−2), and the sum of squared local probabilities is bounded. The logarithm of the product follows from Mertens, even when the two roots coincide. In particular

    E V ≫ 1/(log w_1 log w_2) .                            (4)

This proof uses independent residues ONLY for the CRT main term after a separate prime-transfer/error calculation. It does not assert independence of actual G2 cofactors or of their histories.

## 2. Parameter order and an actual fixed G2 cofactor family

Fix ε and the extra roughness condition a q−2ε to cutoff w_1=w≤l^{b_*}, l=log X. Put h=log l. First fix M_0,C_0 from §1 (absolute). Use the lower-start extension, Hughes Theorem 36, for the next actual G3 prime q, with error exponent A_3>b_* C_0+6, fixed c_b,ϑ,κ as in the theorem. It supplies fixed K_3, cutoff exponent B_3 and a fixed lower-start margin. Choose w_2=l^{b_3} at least as large as its cutoff requirement. Enlarge the fixed start constant C_flat of Theorem 36 to exceed both b_* and b_3 by 2; the source explicitly allows a larger fixed value. Use its first K_3 bands with w_1^{band}=C_flat log l. Write b_0 for a product of one actual G2 prime ≡1 mod30 from each of these bands. The earlier genuine G2 count supplies reciprocal mass ≫1/h in each such polynomial-logarithmic band, by dyadic summation of X/l². Thus

    Σ_{b_0 admitted} 1/b_0 ≫ h^(-K_3).                      (5)

All b_0 factors exceed w_1,w_2 and all b_0 are at most a fixed power of l. Their product masks are exactly allowed by Theorem 36. The arithmetic root is q=b_0 s+2ε, which will have s a genuine G2 prime of sign −ε. The extra affine form is a q−2ε. At primes 2,3,5 both forms pass whenever s≡−ε mod30, since a,b_0≡1 mod30.

We must choose a cofactor set independent of b_0 in the source's L1 comparison. The following explicit actual G2 subset does so. For the deeper inner prime-extraction theorem choose a fixed much larger error exponent

    A_2 > C_0(b_*+b_3)+10,

and use Theorem 36 with its resulting fixed K_2 and cutoff requirement, now with any fixed 0<κ_2<ϑ_2 satisfying its hypotheses. Let its common band start be (1/2) l^κ_2 and take the first fixed K_2 bands there. For all inner scales Y=X/b_0 (l_Y=l+O(h)), this same start is between the source's fixed C_flat,2 log l_Y and l_Y^κ_2 for sufficiently large X; all the first K_2 bands fit. Thus the band family can be common to all b_0. Take an inner Cramér cutoff w_3=l^{b_2}, with b_2 sufficiently large for that theorem and larger than b_*,b_3. There is no circular comparison cost: its larger w_3 does not occur in the vector-sieve divisors of §1.

Let c_0 denote a product of one prime ≡1 mod30 from each of these common inner bands. All these are G1 primes and their harmonic product sum is ≍1; every c_0=X^o(1) and all its factors exceed w_3. Define the actual cofactor subset H_2 to consist of true primes s≡−ε mod30 that admit a representation

    s=c_0 u−2ε,    u true prime ≡ε mod30, u>X^0.9,

using these chosen common bands. This definition is independent of b_0 (and even of a). Every such s lies in G2, since its eligible neighbor s+2ε=c_0 u is supported on true G1 primes. In all the relevant intervals s∼X/b_0, both s and u are X^(1−o(1)) and the restriction u>X^0.9 is automatic. In this range the representation of s is unique: u is the sole prime factor of s+2ε larger than its square root, and the other factors lie in the specified disjoint bands. The s-side restriction in the outer L1 comparison will be exactly this H_2, with the bounded extra weight (log s)/log(2X). This log weight is useful to avoid replacing a varying signed unweighted sum by an unjustified approximate division at the inner stage.

## 3. Outer signed comparison, and legitimate inner comparison term by term

Use the §1 weights with test 1 the extra roughness P^−(a q−2ε)>w_1 and test 2 the model roughness P^−(q)>w_2. Lower-prime extraction on q with the L_1 weight minorizes the actual required extra-rough population, since Λ(q)≥0 and L_1≤I_1.

For a single squarefree divisor d_1 in L_1's expansion, the condition d_1|a q−2ε, with q=b_0 s+2ε, translates to

    b_0 s ≡ 2ε(a^(-1)−1) mod d_1,

unless the condition is impossible. The inversion is permitted since all factors of a exceed w_1, and all factors of b_0 and the actual s also exceed w_1. A nonunit residue is impossible. Otherwise use Dirichlet-character orthogonality on this one unit class. Its total absolute coefficient sum is one; each twist of the allowed b_0 indicator is still an allowable product weight, and the character of s is a bounded restriction in the source's absolute outer sum, along with s∈H_2 and its log weight. Theorem 36 with shift −2ε transfers the actual outer Λ(q) sum with this test to Λ_{w_2}(q), with discrepancy O(X l^-A_3) uniformly in this term. Summing the coefficients of L_1 costs at most (l^{b_* C_0+o(1)}), independently of b_3 by the block convention of §1. Thus it is a negligible error at our final lower scale. The source is used for the fixed original shift; a growing a is only a unit-residue selector in the bounded character expansion.

After the transfer the model weight is c_{w_2} I_2 L_1. By (3) the true required outer log-weighted population, with the bounded s weight, is bounded BELOW by

    [c_{w_2}/log(2X)]
       Σ_{b_0 admitted} Σ_{s∈H_2, X<b_0 s+2ε≤2X} (log s) V
          − o(X/l^4),                                      (6)

where V is the vector expression and is evaluated at the actual linear forms q,a q−2ε. This is the inequality that correctly retains the sign of the earlier lower-sieve weight when the second roughness test is introduced. We do not multiply two possibly negative lower weights as if they were indicators.

For a fixed b_0 put Y=X/b_0. The inner interval for s differs from (Y,2Y] at at most a fixed number of endpoints; since H_2 representations are unique and all expanded weights have at most polynomial-logarithmic absolute mass, replacing the interval costs at most a fixed power of l per b_0, negligible even after summing the polynomial-logarithmically many b_0. Now expand V into terms of the simultaneous congruences of q and a q−2ε with fixed squarefree d_1,d_2≤w_i^{C_0}. The b_0 factors exceed both cutoffs. Hence each congruence forces a residue of s modulo each testing prime, or is impossible; their union as equalities gives at most one simultaneous residue modulo lcm(d_1,d_2). Using s=c_0 u−2ε translates this to a single residue of c_0 u. If nonunit there is no solution in these inner bands and cofactors, all of which exceed the cutoffs. Otherwise the same character expansion as above uses a product twist on c_0 and a bounded twist on the genuine inner prime cofactor u, this time with source shift +2ε (because s=c_0 u−2ε).

Since on H_2 we have genuine prime s, log s is its Λ weight. Invoke Theorem 36 at scale Y, with the common inner bands already chosen and the admissible w_3. It compares this inner Λ precisely with Λ_{w_3}, with error O(Y l^-A_2) per congruence term. The bounded cofactor restriction is only u prime in its fixed mod30 class and u>X^0.9. Uniqueness of the H_2 representation justifies this expansion without incidence inflation. If the true Λ comparison also counts possible prime powers s, remove them: at most O(√Y l) such s, each with at most one representation c_0 u because u is huge, and the total absolute vector coefficient size is polynomial in l. The resulting error, summed over the polynomial-logarithmically many b_0, remains negligible. The same is true of the endpoint replacements. This detail prevents importing model prime powers into H_2.

The total number/absolute mass of vector congruence terms is ≤l^{C_0(b_*+b_3)+o(1)}. Our A_2 was chosen AFTER both cutoff exponents were fixed, so summing their absolute marked comparison errors costs o(Y/l^5) for each b_0, independently of the eventual inner exponent b_2. All estimates apply on the exact source scale Y since its permitted lower start was chosen uniformly across the inner scales. We have therefore reduced the weighted s-sum in (6) to the actual-base-prime model

    Σ_{c_0 admitted} Σ_{u true prime, u≡ε(30), Y<c_0 u−2ε≤2Y}
              Λ_{w_3}(c_0 u−2ε) V

up to negligible absolute errors. No lower bound on multiple actual prime forms was assumed in this transfer.

## 4. Arithmetic evaluation of the signed inner model, including simultaneous roots

Fix a,b_0,c_0. In this last sum u is an actual prime in the reduced class ε mod30, at interval scale Z=Y/c_0=X^(1−o(1)). The inner model roughness s=c_0 u−2ε to w_3 is a single small-cutoff sieve on that true prime input. Its log-weighted local main factor is

    M_(c_0)=c_{w_3} li(I_u)/φ(30) · ∏_{5<ell≤w_3}(1−1/(ell−1))
              ≍ Y/(c_0 l),

where c_{w_3}=∏_{ell≤w_3}ell/(ell−1). All c_0 factors exceed the cutoffs. As w_3 exceeds both w_1,w_2, the local law on each vector-sieve prime ell>5 is uniform on the ell−2 residues of u which are units and make s nonzero. The q-form (q=b_0(c_0 u−2ε)+2ε) and the extra form (a q−2ε) each exclude at most one of those permitted residues; their roots may coincide, or may already be excluded. Their coefficients are units modulo the relevant cutoff primes by the band choices and the hypothesis on a. At 2,3,5 the prescribed signs give u≡ε, s≡−ε, q≡ε, a q−2ε≡−ε mod30, so all these fixed small tests automatically pass. These are exactly the local hypotheses of §1's vector-weight main term (4).

To justify applying that local expectation to the actual prime-base model, expand each retained vector term with divisors d_1,d_2 as above. Each gives either no solutions, or a fixed reduced congruence of u modulo their squarefree lcm, compatible or incompatible with s rough. In the compatible case apply the fundamental lemma for the one inner rough condition s to cutoff w_3, using a level Z^c/d for a small fixed c>0 and d=lcm(d_1,d_2)≤l^fixed. Together with BV at the actual prime scale Z, this gives the CRT local main probability for this term times M_(c_0), with absolute error O_M(Y/(c_0 l^M)) for every fixed M. As in the preceding G2 proof, the log-level-to-log-cutoff ratio tends to infinity, BV maximum reduced-class errors are uniform in the coefficients a,b_0,c_0, and the finitely many prescribed sieve primes in d are incorporated into the fixed progression. This is only an arithmetic progression count of TRUE prime u with small roughness, not an assumption of independence of the upper/lower G3 histories.

Choose M large enough to sum over the polynomial-logarithmically many retained vector terms. Their main terms are exactly the independent local residue expectation of V in §1, by CRT and the inner roughness factors. By (4) their signed sum is positive:

    Σ_{u true prime in I_u, u≡ε(30)} Λ_{w_3}(s) V
          ≫ Y/(c_0 l log w_1 log w_2).

Sum over the admitted c_0, whose reciprocal sum is ≍1 by PNT in the fixed class 1 mod30. Multiply by c_{w_2}/log(2X) as in (6); c_{w_2}≍log w_2. The resulting per-b_0 lower is ≫ X/(b_0 l² log w_1), with all previous errors negligible relative to it. This detailed signed main-term calculation is the additional input not present in the earlier G2-only extra-roughness proof.

Now sum over b_0 and use (5). The true required outer Λ(q)-weighted mass is ≫X/(l² log w_1 h^{K_3}). Because its extra cofactor weight is at most 1, this is a lower bound on the unweighted-cofactor log-prime mass too. For any resulting q, the prime s>X^0.9 is the unique large prime factor of q−2ε, and the first K_3 band factors of b_0 are determined. Thus each physical q counts at most once, including possible prime powers q. Those powers cost O(√X l²). Remove them and divide by log(2X) for the remaining true primes. This proves (1) with K=K_3. Every counted q has its exact eligible integer b_0 s supported on real G2 factors, so it is indeed a G3 prime. The additional rough form a q−2ε has NOT yet been declared prime.

## 5. Move this genuine extra-rough G3 population into the actual depth-three two-site test

Let x=B/2, l=log x, h=log l. Use one more invocation of Hughes Theorem 36 at fixed saving exponent A_4=5, obtaining fixed K_4 and cutoff/start parameters. Let w=l^{b_4} satisfy the cutoff requirement, and enlarge the fixed lower-start constant so that the first K_4 polynomial-logarithmic bands consist of primes >w. Retain in their product a only actual G3 primes r≡1 mod30. The already proved G3 prime count from the preceding audited note, on each full dyad of a band, is ≫X_r/((log X_r)^3(loglog X_r)^K_old). Therefore the reciprocal mass of G3^+ within each such band is

    ≫ 1/( h² (log h)^{K_old}),

because log X_r lies in a fixed proportional interval to h. At least a fixed inverse power h^{-C_1} survives in the product reciprocal sum over admitted a. These are actual G3 prime factors, not assumed independent outcomes of their own histories. They are each >w and every a≡1 mod30, with a bounded by a fixed power of l.

For a fixed a take the actual prime cofactor q∈G3, q≡1 mod30 at scale x/a. Apply (1) with ε=+1 to the extra rough form a q−2 and cutoff w (enlarge the fixed b_* for the slightly varying log scale, as before). Its exact outer interval x<a q−2≤2x differs from (x/a,2x/a] by O(1) endpoints. Thus there are ≫ x/(a l³ log w h^K) true G3 cofactors for which this candidate is w-rough. After multiplying by c_w≍log w, the outer Cramér-model log-weighted lower is ≫x/(a l³ h^K). Sum over admitted a to obtain ≫x/(l³ h^C) for a fixed C. Apply the stated Theorem 36 L1 prime replacement with shift 2, product indicator 1_{r∈G3,r≡1(30)} on its fixed K_4 bands, and restricting the outer cofactor to actual G3^+ primes. This is exactly an admissible product weight and outer restriction; error O(x l^-5)=o(x/(l³ h^C)). No separate true prime-pair assertion was substituted for the cofactor model.

The resulting Λ-weighted positive mass is on p=a q−2, lower sign p≡29 mod30, and its eligible neighbor p+2=a q consists of K_4+1 actual G3 prime factors. The cofactor q is huge and unique (>√(2x+2)); the marked band factors are distinct and uniquely determined by p+2. Remove prime powers p at cost O(√x l²) and remove its log weight. This proves (2) with distinct physical prime roots, p nonterminal because a>1 and q prime. Since f3(p+2)=1, the exact nesting implication gives p∈G4 and hence f3(p)=1. In particular this is a real two-point f3 lower bound with both arguments the original adjacent integers, obtained by the same arithmetic family through the three marked transfers. It does not require further unproved recursive independence of prime branches.

## 6. Scope, and why the official large-factor laws do not replace the missing step

The lower bound (2) is a new positive supply for the precise fixed-five depth-three two-point gate, but is ≫B/(L^4 H^C), NOT a lower bound exceeding its B/L³ false ceiling. It demonstrates that one can propagate multiple layers using precise marked inputs and a correctly signed simultaneous-small-roughness sieve, but still on a composite layer with no true twin atoms. Neither K_3,K_4 nor K_2 was shrunk to zero; every extracted neighbor in (2) is genuinely composite. No conclusion follows about a density-scale twin term.

For reference, the official [Poisson–Dirichlet law for prime predecessors, introduction](https://github.com/openai/math/blob/main/preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026/build/sections/01-introduction.tex) explicitly supplies the fixed ranked large-factor distribution of one predecessor p−1; its paragraph on prime chains explicitly states that recursive independence in later generations is an additional hypothesis. Its marked one-/two-sided estimates in the prime extraction do not give simultaneous actual membership of both adjacent integers in G3. The [weighted dilation graphs/smooth shifted primes paper's Type II statement](https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/05-type-ii.tex) explicitly requires prime-group harmonic masses in a FIXED positive interval, an actual compulsory long rough-integer slot and verified cofactor discrepancy. Directly substituting G2 or G3 into all its prime groups does not meet that positive-density requirement: the already established upper #G2∩[y,2y]≪y/log^(5/4)y implies that harmonic mass even across any of its high subpower bands tends to zero. The statements for a single smooth predecessor and fixed-scale factor sizes cannot by themselves impose the required prime values on every later actual factor. This is a specific failed direct application, not a non-use argument for the entire analytic method. The positive construction above instead relies on arbitrary bounded PRODUCT masks of the Hughes marked theorem with the low starts explicitly allowed by its Theorem 36; the necessary small roughness on the true G3 cofactor is independently proved with the sign-correct vector argument. None of these inputs assumes two genuine prime neighbors from GRH.

The true positive twin-scale term or a lower bound beating the fixed-depth false upper remains unavailable. No other claimed implication of large-factor splitting or parity switching is used.

## 7. Quantified attenuation on the very same marked composite side

Let L=log B, H=log L (thus H has order loglog X at the scales above). Fix C_*>0, K_*≥1 and 0<u<1/4. Keep only false accepted f3 two-point rows having a composite side m=a q, q=P^+(m), with at least K_* DISTINCT actual G3 primes r≥L^{C_*} in a; do not count q itself among these marks. This is the side and the split in §5 (take K_*=K_4 and a suitable fixed C_*). The Round 14 bound #G3(Y)≪Y/log²Y gives, by partial summation, Σ_{r≥L^{C_*},r∈G3}1/r≪1/H and Σ_{r≥L^{C_*},r∈G3}(log r)^u/r≪H^{u−1}. Peel K_* distinct marked factors from a, overcounting positively, and sum the remaining G3-supported cofactor t using its convergent u-log harmonic moment (Round 14, fixed-five-history-correlation §1). Subadditivity of the u-power yields

    Σ_{a marked} (1+log a)^u/a
      ≪_{C_*,K_*,u} H^{−K_*}+H^{−K_*+u}
      ≪ H^{−K_*+u}.

This is a deterministic sum over genuine marked integer cofactors, not an independence hypothesis.

The existing three-form false upper sieve (Round 14, fixed-five-history-correlation §3) has a singular-factor correction O_u((1+log a)^u); its small-largest exception has arbitrarily strong fixed logarithmic saving. Summing it over precisely these marked a gives the unconditional upper O(B/(L³ H^{K_*−u})). On the subset where this SAME retained q is nonterminal, apply the already established j=3 four-form argument of Round 14, fixed-depth-twin-window: the one additional split D(q)=bt with b≥5 and b supported on G2 is then automatic, so that individual-row proof needs no global absence of large twins. Its singular-factor correction O_u((1+log a+log b)^u) is summable against b's G2 harmonic moment. The resulting upper on this nonterminal-largest sector is O(B/(L^{13/4} H^{K_*−u})), also valid for the whole marked false subset in the old twin-free-window hypothesis and eventually if twins are finite. The exponent 13/4 itself is OLD, not a new unmarked bound.

Consequently the §5 lower ≫B/(L⁴ H^C) is a genuine positive count in this marked false population, but improving its abundance while **retaining** these high G3 marks on the same composite side cannot exceed even the existing whole false-population ceiling. The extra H^{-(K_*−u)} loss quantifies this restriction without comparing different physical rows or imposing an unrelated extra assumption. This does not exclude a method that removes the marks, counts the remaining prime atom, or obtains an independently justified full-cohort lower bound.
