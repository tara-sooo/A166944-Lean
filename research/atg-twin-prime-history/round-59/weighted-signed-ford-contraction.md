# Soft internal-label weights: conditional power-saving by signed Ford contraction

This extends round 58's hard zero-gate to strictly positive multiplicative weights. The terminal sparsity assumption and external primitive-root theorem are the same as there. It is distinct from an unweighted count of the hard zero roots.

## 1. Setup and preliminary weighted sieve

Fix an actual nonterminal prime t>3 (e.g. t=23, D(t)=25) and λ>0. On primes p>3 write w(p)=exp(−λF_t(p)), where F_t counts occurrences of internal label t in the actual stopped history. Extend w completely multiplicatively on integers prime to 6, with w(1)=1. For a signed integer prime to 6 use w(a)=w(|a|). Thus 0<w≤1, w(p)=1 on every terminal, and on all primes p>3,

w(p)=exp(−λ1_{p=t})w(D(p)) ≤ w(D(p)),

since both members of a terminal pair have F_t=0. If a prime q>3 satisfies t|D(q), then w(q)≤exp(−λ), whether or not q=t (in fact q=t cannot satisfy the divisibility). We first prove unconditional convergence ∑_{p>3}w(p)/p<∞ and dyadic weighted bound ∑_{X<p≤2X}w(p)≪_{t,λ}X/log²X.

Here is a uniform elementary positive-sieve justification. For a fixed sign e=±1 consider integers p∈(X,2X], p≡e mod6, and small primes 5≤r≤z=X^c with fixed sufficiently small c>0. At each r independently pick a forbidden-neighbor mask with probability 1−v(r), for any 0≤v(r)≤1. The surviving rows exclude p≡0 mod r always, and also p≡2e mod r when the mask is on. The distinct root counts ν(r)=1 or 2 have a dimension-two upper-sieve bound uniform in every choice of masks:

#survivors ≪ X ∏_{5≤r≤z}(1−ν(r)/r)+O(X^{1/2}).

For completeness use Selberg upper weights on squarefree moduli supported at r≤z with radius R=X^{1/10}. Their denominator G(R)=∑_{d≤R}∏_{r|d}ν(r)/(r−ν(r)) has at least half of the unrestricted product, if c is sufficiently small: normalize the product to independent inclusion of r with probability ν(r)/r, giving E log d ≤2∑_{r≤z}log r/r≪log z and apply Markov at log R. The standard minimizer has |ρ_d|≤∏_{r|d}(1−ν(r)/r)^{-1}≪log²z. Expanding its square, the total O(ν([d,d'])) CRT remainders are O(R²(log X)^C)=O(X^{1/2}). The progression modulo 6 is fixed and coprime to these moduli. This proves the indicated uniform estimate.

Averaging the masks gives a pointwise surviving indicator on genuine prime p equal to ∏_{r|D(p),r≤z}v(r), and upper bounds its sum by

≪ X ∏_{5≤r≤z}(1−(2−v(r))/r)+O(X^{1/2}).

First choose v(r)=exp(−λ) if t|D(r), and v(r)=1 otherwise. Since w(p)≤w(D(p)) by recursion, and w(r)≤v(r), this is an upper bound for actual w(p). Among primes r the condition t|D(r) is two reduced classes modulo 6t, proportion 1/(t−1), by fixed-modulus Mertens in progressions. Therefore the first estimate is O_{t,λ}(X/(log X)^{1+δ_0}) where δ_0=(1−exp(−λ))/(t−1)>0. Partial summation gives T_∞=∏_{r>3}(1−w(r)/r)^{-1}<∞. Now choose v(r)=w(r) in the same sieve. The expected product is O_{t,λ}(1/log² X), since ∑_r w(r)/r converges. This proves the asserted weighted dyadic estimate with no use of terminal sparsity or Hughes.

## 2. Power-sparse terminal hypothesis and weighted reverse kernel

Assume E, the actual terminal set, satisfies ∑_{p∈E}p^{-s0}<∞ for some s0<1. Round 56's hard zero-gate bound (classical sieve, valid for any fixed nonterminal mark t) gives #{Y<p≤2Y:F_t(p)=0, p nonterminal}≪_t Y/log³Y. The same exact R56 fixed-depth proof works here: replace its fixed classes modulo 138 by the two classes modulo 6t, sieve twice to get the hard-zero density O(Y/log²Y) and the finite reciprocal sum of hard-zero primes. The m=1 largest-child decomposition then uses the three-form upper sieve for the early terminal-child branch, the long-cofactor moment estimate, and the Rankin all-small deletion of R56. No part of that proof requires the marked prime to be specifically 23; its nonterminal status is the relevant hypothesis. Thus including E, the hard-zero set is O_t(Y/log³Y) in dyads under the power-sparse E assumption. The same external primitive-root theorem #029 as round 58 (OpenAI/math source blob d3ed0c86e7524058a601145a4863acdb89d576e7, theorem labels thm:primitive-root and thm:main; no independent Lean replay) now gives for each fixed prime p>3 with w(p)=1 a fixed prime ℓ_p>3 with w(ℓ_p)<1 at which the signed prime p̃=e(p)p is primitive. Indeed the admissible-base lower is ≫_{p}Y/log²Y, exceeding the hard-zero count. No uniform height for the witnesses as p grows is needed.

Normalize p by p̃ as in round 58. Let T be the signed monoid on all primes >3. A nonterminal with designated child t' has signed parent b=2−a t' for a∈T\{1}. For fixed y, Q=∏_{5≤r≤y}r, let U=(Z/QZ)^×. There are now no forbidden residue states. Define

M_y(t',b)=∑_{a∈T\{1},2−at'≡b (Q)} w(a)/|a|,    P_y=M_y^transpose/T_y,
T_y=∏_{r>y}(1−w(r)/r)^{-1}→1.

For source b∈U, d=(2−b,Q), signed d̃=∏_{r|d}r̃. Write a=d̃k, (|k|,Q/d)=1. Choose k with probability w(k)/(|k|W(d)), W(d)=T_y∏_{r|d}(1−w(r)/r)^{-1}≤T_∞, and the free target unit residues at r|d uniformly and independently; all other residues are uniquely specified. Independently reject with probability 1−r(d), where

r(d)=w(d)W(d)φ(d)/(d T_y)=∏_{r|d} [w(r)(r−1)/(r−w(r))]≤1.

Finally reject a=1. Each retained candidate has weight w(a)/(T_y|a|). This is exactly P_y, substochastic. Notice the local identity 1−w(r)(r−1)/(r−w(r))=(1−w(r))r/(r−w(r))≥1−w(r).

## 3. Two-step survival at good states; closed trace

Choose fixed Y0 so H_*=∏_{r>Y0}(1+w(r)/(r−w(r)))−1<1/4. Call source b good if (2−b,Q) meets the primes ≤Y0. Enlarge y to contain the fixed witnesses ℓ_p for all low p with w(p)=1, and so 1−1/T_y<1/4.

There is δ=δ(t,λ)>0 independent of y such that the probability of surviving the next two transitions from any good state is ≤1−δ. Indeed choose a low p|d. If w(p)<1, the initial rejection alone gives probability of death ≥1−w(p). If w(p)=1, use its fixed ℓ=ℓ_p with w(ℓ)<1. If ℓ|d, the same initial rejection works. Otherwise r(d)<1/2 is already adequate, or r(d)≥1/2 and choose k=p̃^j, 0≤j≤ℓ−2, with p̃^j≡(2−b)/(2d̃) mod ℓ. This is an allowable draw, of probability at least 1/(T_∞p^{ℓ−2}), because w(p)=1. It forces the next unit state t'≡2 mod ℓ, so its next d contains ℓ and the second transition rejects with probability ≥1−w(ℓ). The first cof a is not 1 since p|d. Take the minimum of all these positive lower bounds over the finite low set. This proves the two-step claim.

For closed surviving paths of length n with ≥εn good sources, greedily select the first good source, then the first good at least two indices later, excluding the final source if its second transition would fall outside the n steps. There are at least floor((εn−1)/2) such stops in any such trajectory. At each stop, conditional survival of its next two transitions has probability ≤1−δ. Therefore the total trace weight of this class is ≤|U|(1−δ)^{floor((εn−1)/2)}. No count of arbitrary stop-index subsets is charged.

For the remaining paths use the fixed cyclic schedules d_i,k_i of round 58. At p included in ν_p of the d_i, every free unit choice is determined by the next cyclic hit 2 through invertible affine maps; weight at most (p−1)^{-ν_p}. Coordinates never hit contribute at most φ(Q). Now multiply the row-survival factors r(d_i) and sum the normalized harmonic k_i draws. Each schedule source contributes at most ∏_{p|d_i} w(p)/(p−w(p)); if d_i=1 remove k_i=1, giving 1−1/T_y instead. In particular high-only steps have summed weight <1/2, while good steps have summed weight bounded by the finite constant ∏_{p>3}(1+w(p)/(p−w(p))). Choose ε so the same binomial-entropy bound as round 58 decays exponentially. Thus tr(P_y^n)≪Q e^{-c n} uniformly for these y, with c>0 independent of y. For fixed finite Q, the Perron trace limsup gives ρ(P_y)≤e^{-c}. Taking y sufficiently large so T_y e^{-c}<1 yields a fixed Q with ρ(M_y)<1. We have neither a useful explicit lower bound on c versus λ nor a uniform limit in λ.

## 4. Weighted height bootstrap and conclusions

Let Z_h now stand for *all* primes >3 of actual history height ≤h, not just hard-zero primes. Put V_h(s)=∑_{p∈Z_h}w(p)p^{-s}. At height zero E, all weights are 1, so V_0(s) converges for s>s0. For each fixed height, induction using w(p)≤w(D(p)), injectivity of D, and the weighted Euler product over Z_{h−1} proves V_h(s)<∞ for s>s0 and continuity near 1. Uniformly for s≥.9 the monoid sum ∏_{p∈Z_h}(1−w(p)p^{-s})^{-1}≤exp(C V_h(s)).

Apply the round-58 height argument with weighted sums and the new all-unit matrix. At a high nonterminal with ≥2 higher-cut child occurrences, the weight w(p)p^{-s} is at most Λ times the product of all children's w(q)q^{-s}; hence the positive overcount extracting two high children gives exactly the round-58 quadratic error in V_h. For a unique high child q, its signed cofactor a is in the lower-height monoid and contributes w(a)/|a|^s, while w(q)q^{-s} is carried to the next step. The extra exp(−λ) if the parent itself is t may be dropped for upper bounds. All high states exceed y and are units; n-step predecessor summation uses the maximum row sum of the weighted matrix restricted to low-height cofactors. The convergence and continuity of each finite-height weighted Euler product justify choosing n first so R(M_y^n)<1/8, then ε small, then j so V_j(1)−V_{j−n}(1)<ε/2 and high distortion Λ^n≤2, then s∈(max(s0,.9),1) sufficiently close to 1. Consequently

V_h(s)−V_j(s) ≤ (V_{h−1}(s)−V_{j−n}(s))/3 + C_n exp(C_n V_{h−1}(s))(V_{h−1}(s)−V_{j−n}(s))².

The earlier induction with x_h≤ε closes unchanged since V_∞(1)<∞ by Section 1. Thus for each fixed λ>0 there exists s_λ<1 with

∑_{p>3}e^{-λF_t(p)}p^{-s_λ}<∞,
∑_{n≤X, (n,6)=1}w(n)≪_{λ,t} X^{s_λ}.

In particular, for η_λ=(1−s_λ)/(2λ)>0, the genuine prime count with F_t(p)≤η_λ log p is O_{λ,t}(X^{(1+s_λ)/2}), by multiplying the corresponding summable prime weights by p^{λη_λ}. This conclusion is a conditional linear-log lower-tail exclusion for the actual internal history, not merely a bound for F_t=0. All assertions of power-saving rely on the actual E power-sparsity assumption and the external primitive-root input. In particular the argument neither gives a numerical η_λ exceeding the typical history frequency nor an independent lower supply at this exponentially tilted scale. The dependence on λ through low-prime cutoffs, killing gaps and finite-height continuity cannot be dropped. Thus it does not by itself contradict the previously proved normal-order or Gaussian results and does not prove twin-prime infinitude.
