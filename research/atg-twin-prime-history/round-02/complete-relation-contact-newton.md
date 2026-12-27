# Complete-prime relation ratios: automatic order-log contact and a single all-denominator A5 bound

Pure prime distribution, conditional on finitely many twin pairs. Use the actual common prime-polynomial recurrence and canonical terminal counts Φ. Terminals are (6k_t−1,6k_t+1), k_t≥1; nonterminal p has eligible neighbor F(p)=p−2e(p) composite. Its actual factors are all ≤(p+2)/5. Degrees d_p=|Φ(p)| are comparable to log p under finite twins. This construction does not require choosing a rare common Taylor type, and does not use independently reselected graph branches.

Introduce one common inverse parameter W_t per terminal pair, with actual value w_t^0=1/(6k_t). Use terminal rational functions 1−1/W_t and 1+1/W_t, and at nonterminal p use U_p=2−∏_(q|F(p)) U_q^{v_q(F(p))} as before. All specialize at the same point to e(p)p. Put H_q=1/U_q as rational functions. For any fixed 0<R<1/3 these H_q are analytic throughout the complex closed polydisk |W_t|≤R. Indeed terminal H_q=W_t/(W_t±1) have norm ≤a_R=R/(1−R)<1/2, and nonterminal

    H_p = (∏ H_q^{v_q}) / (2 ∏ H_q^{v_q} −1).

Inductively the denominator is nonzero and H_p has norm <1/2, since there are at least two factors. More sharply, if I_p is the number of full internal-node occurrences in its terminal tree, then

    ||H_p|| ≤ a_R^{d_p}(1−2a_R²)^(−I_p) ≤ τ_R^{d_p},
    τ_R = a_R/(1−2a_R²)<1,

using I_p≤d_p−1. Every H_p is divisible in the analytic power series ring by the common monomial W^{Φ(p)} by the same recursion (the constant term of the denominator is −1). Consequently the **actual relation function**

    R_p(W)=1−2 ∏_(q|F(p)) H_q(W)^{v_q(F(p))}
          = −U_p(W)/∏_(q|F(p)) U_q(W)^{v_q(F(p))}

is analytic on this polydisk, with R_p−1 divisible by W^{Φ(p)} and ||R_p−1||≤2τ_R^{d_p}. At w^0 it has the true positive rational value p/F(p). Thus the full logarithmic degree d_p enters the contact of each genuine nonterminal ratio automatically, without pigeonholing the coefficient types of U_p. If p∈[X,2X], all denominator primes are <X/2, disjoint from the true high numerator primes.

## A5 comparison for a fixed common ratio table with full grouped rank

Select any n×k array of distinct actual p∈[X,2X], with rational entries C_(uv)=p/F(p), assuming its ordinary rank is r=min(n,k)≥2. Such full-rank arrays of fixed size can be selected whenever sufficiently many actual ratios are available: all p/F(p) are distinct, and filling a square array along a nonzero cofactor successively avoids at most one forbidden value. No p-specific alternative table will be used.

Put B=log(nk) and give the two row copies positions (0,0),(1,0), the two column copies positions (0,h),(1,h). Let T be the corresponding integral tensor with coefficient M C_(uv), where M is any common denominator. Let Cgeo=H(T)≥h log r by simultaneously swapping the two copies of each label and taking midpoints by positional convexity. Multiplying all coefficients by M does not change the geometric value.

Fix radii 1/6<ρ<R<1/3 (therefore ρ exceeds every actual w_t^0). Define

    γ = min_(entries p) Σ_t Φ_t(p) log(ρ/w_t^0)
      = min_(entries p) [ log|lc U_p| + d_p log(6ρ) ].

All weights are positive. It is an actual order-log X contact under finite twins and includes the finite terminal leading-coefficient mass. Approximate the analytic function (R_p−1)/W^{Φ(p)} uniformly on |W_t|≤ρ by its finite Taylor truncation, and correct its constant term by its value error at the true point w^0. This gives rational polynomials Rtilde_p with exact specialization Rtilde_p(w^0)=p/F(p), preserves the common weighted contact, and uniform approximation on the indicated polydisk. The polynomial deformation S(W) with coefficients M Rtilde_p(W) has integral specialization T; its archimedean log bound can be chosen arbitrarily close to

    log M+B/2+log(1+2τ_R^{min d_p}).

This is a polynomial deformation (not an unsupported application of A5 to a Laurent/rational function). Coefficients of the approximants are rational; A5 allows this. The true tensor is integral.

For one Gauss state give the variables added weights w_t=(hQ/γ) log(ρ/w_t^0) with Q>0. The normalized coefficient matrix is a common nonzero constant matrix plus corrections of valuation ≥hQ. Pivot on a unit at the merged vertical sites; all but the first Smith factors have valuation ≥hQ. Construct its actual four-point tensor from that vertical weighted matrix and the two horizontal wires using integral equality readouts. Thus

    C_i≤B+h log(1+(r−1)e^(−Q)).

Give the state mass λγ/(hQ), and log radii logρ for every W_t, so the radius inequality is exact. The infinity contribution of A5 is at most

    λ[log M+B/2+log(1+2τ_R^{min d_p})
          −γ( [log r−log(1+(r−1)e^(−Q))]/Q − B/(hQ) )]+o(λ),

where the arbitrarily small approximation error can first be fixed for the finite table. As h→∞ and Q→0 with hQ→∞ the credit approaches λγ(1−1/r).

It is essential to pay **all finite denominator places**. For each rational prime q|M and each a≥1 up to the largest exponent of q in a denominator F(p), define its actual pole layer to consist of table entries with v_q(F(p))≥a. At that place separately deform T by multiplying each entry p by ∏_{a≤v_q(F(p))} V_a, with all specializations V_a=1. Use the chain with prefix a formal, earlier variables at weight zero, and weight −ε h on V_a for state a. Before assigning this nonzero weight, let κ_(q,a) be the matrix rank of the actual coefficient subarray supported on the pole layer, including the factors of the earlier formal variables (over their rational function field). This definition counts the weighted layer, NOT the rank of its indicator support matrix. Always κ≤min(r,number of marked entries); for a genuine additive rectangle and residue decomposition, use the sum of min(row count,column count) over its relevant residue blocks, not simply the number of residues.

Scale the vertical coefficient matrix by V_a^(-1) before reducing modulo its Gauss maximal ideal. Its reduction is exactly the pole layer. All original singular values have valuation ≥−εh, and precisely κ attain that minimum; the other nonzero values are ≥0 since all nontrivial Gauss values come from integer multiples of εh. The same horizontal-wire preparation gives

    C_(q,a)≤B+h log(r−κ_(q,a)+κ_(q,a)e^ε).

Choose mass λ log q/(εh) for state a and log radius −log q for V_a. The finite Gauss norm bound is M_q=log|M|_q: each coefficient's pole log norm q^v is canceled by its v formal layer radii, and the numerator p is a unit at the denominator q. Hence the q contribution is at most

    λ log|M|_q + λ Σ_a log q [B/(εh) + log(1+(κ_(q,a)/r)(e^ε−1))/ε].

As h→∞ and ε→0 with εh→∞, this is λ log|M|_q + (λ/r) Σ_a κ_(q,a)log q + o(λ), for the fixed finite denominator set and layers.

Take B_places to contain infinity and exactly these denominator primes in A5. The common scalar M cancels by the product formula. Using both choices above, the precise outcome is

    limsup_(h→∞) Σ_(ℓ∤M) E[H(T_R;h)−P_(ℓ,λ)(T_R;h)]
       ≤ λ [ B/2 + log(1+2τ_R^{min d_p})
             − (1−1/r)γ + (1/r) Σ_(q|M,a) κ_(q,a) log q ].          (∗)

Here T_R is the same placed rational table without the common scalar M: at primes ℓ∤M its loss is identical. All such places have integral entries. Q,ε may for example be h^(−1/2); the limits are for a fixed finite table before any X-family asymptotic is asserted. This is a concrete common ATG comparison coupling every actual high prime ratio, automatic logarithmic polynomial contact, and all genuine denominator layers. It does not pay or omit different branches as if they were separate places.

A key caution remains: the numerator high primes do not automatically give a vertical rank drop in this ratio matrix; their single entry zero need not change rank. A genuine multi-point local loss lower bound is still needed. In the full-rank r square case note also that C_R=ones+O(1/X), so its determinant is O_r(X^(−(r−1))) by subtracting a reference row. For the actual layer support sizes s_(q,a), the Leibniz determinant expansion bounds its pole order at q by Σ_a min(r,s_(q,a)), since any selected permutation meets a pole layer at most that many times. The rational product formula therefore forces Σ_(q,a) min(r,s_(q,a))log q≥(r−1)log X−O_r(1). This direct determinant argument is a bound on the support-size majorant, not a claim about the sharper κ involving formal prefixes. Thus a comparison using only the ordinary determinant or the support-size budget cannot treat the denominator cost as zero. The useful case of (∗) is a future genuinely nonflattening local gain on the same physical table, or additional arithmetic structure in its shared denominator layers.

For connection with the upper-terminal genealogy weight n/M(n), the same analytic recurrence factorizes its actual value as the product of terminal factors and these true relation ratios over its full tree. Formula (∗) concerns the top relations p/F(p), not a proved lower bound for that full multiplicative weight on the actual Chen subset. The product over all lower-level corrections is exactly the further quantity that must be controlled. In particular the existence of a substantial automatic contact or an upper bound on denominator costs cannot be reported as the required >X(loglog X)^C/(log X)^4 lower bound for the same weight.

Reference: [OpenAI, December 14 simultaneous comparison, Definition budget, Proposition A4 and Theorem A5](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex). This note is not a twin-prime proof.
