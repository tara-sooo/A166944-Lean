# Frequency-ordered, same-direction interpolation on the arbitrary central incidence pattern

Paper proof at the original five sites. This generalizes the relative all-place bound of [Round 09, centre.md §§3–4](https://github.com/tara-sooo/A166944-Lean/blob/e4f788e/research/atg-twin-prime-history/round-09/centre.md) to nontransitive patterns, in particular the actual shared-start patterns. It uses the direct-sum law and the identical admissible local functionals and adelic comparison of that note. It is not an assertion of a twin-prime proof. It is a strict *slack in the original all-place budget*, obtained using the adelic comparison on another integral tensor.

## 1. Actual weights and notation

Keep the centre at 0 and horizontal and vertical legs at the four unit-distance sites as in Round 08. Let E be any nonempty subset of I×J, where I,J are the occurring distinct rational labels on the two axes. On either axis write the reduced label as z_i=v_i/u_i with positive coprime integers u_i,v_i. Use D_A≥m_A−1 for axis A with m_A labels, and let the primitive monomial vector at a label on that axis be

    V_i=(u_i^(D_A-k) v_i^k)_(k=0..D_A).

The original tensor has separate tags on its retained actual witnesses, including in the shared-start case. If weights come from original row coordinates (x,y)=g(u_i,v_i), compress the tags over each occurring pair ij by the integer gcd of their scalar coefficients. This gives

    T=Σ_(ij∈E) w_ij e_ij ⊗ V_i ⊗ V_i ⊗ V_j ⊗ V_j,
    w_ij>0 integer.

In particular for the common degree D and genuine row weights g_a,g_a', the weight is w_ij=d_ij^(2D), d_ij=gcd_(retained witnesses of ij)(g_a g_a'). This holds whether the two rows share their first prime or are disjoint; there is no independent re-choice of either row to form the gcd. For unequal degrees use the gcd of the actual products g_a^(2D_1)g_a'^(2D_2). The central Bézout map and integer quotient column are inverse on the tensor, so the geometric and all admitted finite-place values of the original and compressed tensors coincide. Norm of the original is at least that of the compressed tensor (gcd squared ≤ sum of the squares over the retained witnesses). Empty pairs are never filled.

Define Z=Σ_E e_ij⊗e_i⊗e_i⊗e_j⊗e_j, H_0=H(Z). Rational Vandermonde maps on the two primitive spans, together with central scaling by the nonzero w_ij, give H(T)=H_0. All geometric and local values below use these same five sites. Write B_l for the supremum of the same admissible local functionals at l with fixed λ>0, and A_λ(T)=λ^(-1)Σ_l(H(T)−B_l(T)) as in centre.md.

## 2. A single geometric type, not a per-place choice

For a length N edge word, its type is the vector (n_ij)_E of edge multiplicities, Σ n_ij=N. Let Z_n retain just those centre words of Z^(tensor N), including their four genuine outer word labels. Every such integer tensor has exactly N!/∏ n_ij! unit entries with distinct centre words. There are at most (N+1)^|E| types. By the soft sum rule, addition of type arrays at the same five sites gives a sequence of types n(N) with

    0 ≤ H_0 − H(Z_n)/N ≤ w |E| log(N+1)/N,

where w is the fixed placement width. The first inequality is centre projection. Pass to a subsequence with π_N=n(N)/N→π. This selection depends only on the geometric unweighted pattern (and on H), not on any finite place. Let α,β be the two marginals of π. Then, writing Shannon entropy as h,

    H_0 ≤ 2h(α)+2h(β).                                  (A)

Indeed the horizontal and vertical outer alphabets in the type are confined to their corresponding marginal word classes; moving four legs from the centre, then Stirling and the limit, give this inequality. Also H_0≥2log|E| by centre.md (12). We do not assume an exact value formula for nontransitive E. The type may assign zero limiting frequency to an occurring label; all subsequent bounds allow zero frequencies.

## 3. Same-direction interpolation, exact isolation in the type

On each axis order the labels by nonincreasing limiting marginal frequencies (ties arbitrary), **not** by denominator size or by local congruence. Let L_i(X,Y) be an integral linear form with L_i(u_i,v_i)=1. On BOTH opposite outer legs of the axis use coordinate j given by the coefficients of the same homogeneous degree-D_A polynomial

    L_j(X,Y)^(D_A-j+1) ∏_(k<j)(u_kY-v_kX).

This integral map vanishes on input label i for j>i. At j=i its value is the nonzero signed product ∏_(k<i)(u_k v_i-v_k u_i). Use

    r_i=∏_(k<i)|u_k v_i-v_k u_i|,      (empty product 1),
    c_ij=w_ij r_i^2 r_j^2,
    X_ij=w_ij u_i^(2D_1) u_j^(2D_2).

Every c_ij is a nonzero integer, and every X_ij is an actual all-zero-outer-exponent coordinate of T. The same-direction choice makes the diagonal product automatically positive.

Project T^(tensor N) at the centre onto the fixed edge type n(N). Apply the above maps on all outer legs and, on each leg, project to the total sum of output indices equal to the sum of input indices for its marginal type. Consider any surviving word on one axis. At every position its output j_t≤i_t, and Σj_t=Σi_t, so j_t=i_t at every position. The two legs are handled independently in this manner; they do not need opposite triangular maps. No pair is added and no new centre word is retained. The exact output is

    (∏_(ij∈E) c_ij^(n_ij)) Z_n.

In particular for every admitted local functional, simultaneously for its original field and λ,

    P(T) ≥ P(Z_n)/N − λ Σ_E π_N,ij v_l(c_ij) log l .    (B)

No errors from slicing need be charged locally, because the selected type already fixes both index sums. The same fixed ordering works for all N in the chosen subsequence; it uses the limiting distribution rather than requiring the finite-N marginal order to be exact.

## 4. Summing over all places without a type error per prime

The geometric deficit H_0−H(Z_n)/N is nonnegative and tends to zero, but cannot simply be summed over infinitely many places. Fix instead an arbitrary finite set F of rational primes in (B) and take suprema in the same local class. For integral tensors all the terms H−B_l are nonnegative, as in the cited comparison. Thus the adelic inequality on the **unweighted integral** type Z_n, plus integrality of c_ij, gives

    λ^(-1) Σ_(l∈F)(H_0−B_l(T))
    ≤ (|F|/λ)(H_0−H(Z_n)/N)
      + (1/N) log||Z_n||_2 + Σ_E π_N,ij log c_ij .

First let N→∞ along the subsequence chosen in §2, keeping F and λ fixed. The first term goes to zero. Stirling gives (1/N)log||Z_n||_2→h(π)/2. THEN take the supremum over finite F; the deficits of T are nonnegative. Consequently

    A_λ(T) ≤ h(π)/2 + Σ_E π_ij log c_ij .               (C)

The same π is applicable to every λ>0 separately; no uniform-in-λ rate of convergence is claimed. No local geometric approximation error has been charged infinitely many times. The inequality also holds for the original uncompressed witness tensor since its prices agree with T.

The Gibbs/log-sum inequality on the actual orthogonal centre coordinates of T gives

    log||T||_2 ≥ (1/2)log Σ_E X_ij^2
               ≥ h(π)/2 + Σ_E π_ij log X_ij .          (D)

All witness-gcd weights cancel in the difference of (C) and (D), without an assumption of separability, equal multiplicity, or bounded denominator band.

## 5. Exact nonuniform-denominator control and strict slack

On a single axis let α denote its frequency marginal, nonincreasing in the chosen order. Put

    L(α)=Σ_(i<k) min(α_i,α_k)=Σ_i (i-1) α_i.

For any label pair let δ_ik=|z_i-z_k|>0. If all distances on this axis are ≤Δ_A<1, then the exact logarithmic contribution to the ratio c_ij/X_ij from this axis is

    Σ_i α_i log(r_i^2/u_i^(2D_A))
    = 2Σ_(i<k) min(α_i,α_k)(log u_i+log u_k+log δ_ik)
      − 2 D_A Σ_i α_i log u_i
    = −2Σ_i (D_A α_i−Σ_(k≠i)min(α_i,α_k)) log u_i
      + 2Σ_(i<k)min(α_i,α_k) log δ_ik .

The key is the **minimum frequency** coefficient on every unordered pair; choosing the same direction on both legs is what permits this. Since Σ_(k≠i)min(α_i,α_k)≤(m_A−1)α_i and u_i≥1, the denominator term is nonpositive for D_A≥m_A−1, including zero frequencies. Thus

    Σ_i α_i log(r_i^2/u_i^(2D_A))
      ≤ −2 L(α) log(1/Δ_A)
        −2(D_A−m_A+1)Σ_i α_i log u_i .

Combining (C),(D), for both axes we have the desired strict budget with all denominator charges shown:

    A_λ(T) ≤ log||T||_2
      − 2 [ L(α) log(1/Δ_1) + L(β) log(1/Δ_2) ]
      − 2 Σ_(axes A) (D_A−m_A+1) Σ_i α_i^(A) log u_i .  (E)

One may retain the larger saving given by the exact displayed denominator deficit and the actual pair distances. For the original shared-start tensor use its larger norm in (E). There is strictly positive slack whenever |E|≥2 and Δ_1,Δ_2<1: otherwise both L's zero imply both marginal distributions supported at one label, contradicting (A) and H_0≥2log|E|. If only one axis has more than one label, the corresponding nonzero L supplies the slack. For E a singleton this argument correctly makes no positivity assertion. In the uniform-marginal square the claimed leading saving reduces to Round 09 (16), but here no edge transitivity is used.

To measure the saving on the retained real shared-start patterns, the entropy of a ranked label variable with mean rank-minus-one L is at most the entropy of the geometric distribution of that mean:

    h(α) ≤ (L+1)log(L+1)−L log L ≤ log(L+1)+1.

The first inequality follows directly by relative entropy against the geometric law, with the point-mass case L=0 separately. Hence L(α)≥exp(h(α)-1)-1. If both axis lengths m_1,m_2≤K and |E|≥cK² as in Round 09's real shared-start family, (A) and H_0≥2log|E| imply h(α)+h(β)≥log|E|≥2log K+log c. Each marginal then has entropy at least log K+log c, because the other has entropy at most log K. Consequently L(α),L(β)≥cK/e−1, so (E) has slack at least

    4(cK/e−1) log Q

for Δ_1,Δ_2≤1/Q (positive for sufficiently large K), without restricting denominators or choosing witnesses independently. This is a simultaneous all-place upper bound on the deficit of the original genuine shared-start tensor. It leaves strictly positive space in its budget; it does not supply a lower bound that exceeds that budget.
