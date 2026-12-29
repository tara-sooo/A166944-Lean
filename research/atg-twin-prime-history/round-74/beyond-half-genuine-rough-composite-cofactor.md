# R74: a genuine rough composite residual beyond the half-height boundary

This strengthens the R72 actual rare-tag product extraction, not its separate single near-full prime tag. It retains the *same* negative-history bracket after imposing a subpower but stretched-exponential roughness constraint on the actual complementary integer. The new cofactor is also composite on almost every retained row. It does not overcome the fixed inverse-logarithmic source rarity in Pascadi, and it supplies no new twin terminal.

## 1. Parameters and true low-pin comparison

Use R72 §1–2 verbatim for the genuine rare tags and their optional bounded tilt: fix 1/2<beta<5/8, K sufficiently large fixed, u=beta L/K, P=exp(u), actual prime tags T in (P,2P] with fixed compensated G in the negative moderate bracket, f(q) in [0,1] supported on T, lambda_d=f^{*K}(d)/K!, support d~X^beta, D_lambda=sum lambda_d/phi(d) asymp sum lambda_d/d >> L^{-C0}. Here L=log X, H=log L. The external inputs are precisely those of R72: R55 bounded-terminal-compensated fixed moments (not the unrestricted macroscopic raw moments of R66); the actual rare-tag construction; and Pascadi arXiv:2505.00653v2, Definition 1.1 and Theorem 1.3(i), https://arxiv.org/html/2505.00653v2, for fixed-residue prime distribution against triply well-factorable weights of level <X^{5/8} by a fixed margin. All moments and the discrepancy exponent are fixed before X grows.

Fix any 0<tau<1 and let Y=exp(L^tau). On the sign-corrected actual incidences
\[
 X<p\le2X,\ p\text{ prime},\ p=\varepsilon\pmod6,\quad
 p=2\varepsilon\pmod d,\quad b=(p-2\varepsilon)/d,
 \qquad \varepsilon=\pm1,
\]
impose U_Y(b)=1_{P^-(b)>Y}. Since both d and b are six-units, omit 2,3 from the small-prime sieve. Choose the even integer j nearest H^2 and define the two ordinary Bonferroni polynomials
\[
 U^{+}(b)=\sum_{\substack{e|b,\ e\mid\prod_{5\le\ell\le Y}\ell\\\omega(e)\le j}}\mu(e),\qquad
 U^{-}(b)=\sum_{\substack{e|b,\ e\mid\prod_{5\le\ell\le Y}\ell\\\omega(e)\le j-1}}\mu(e).
\]
Then U^-<=U_Y<=U^+, U^+>=0, and e is squarefree and at most E=Y^j=X^{o(1)}. The difference is the positive homogeneous degree j polynomial. The exact low-pin prime comparison applies simultaneously to these entire e sequences: allocate E in a largest factorability capacity, leaving the original K+2 tag slots unchanged at their padded level. Every e has prime factors <=Y, every tag q>P, so the factorization into an e and tag part at that slot is unique; coefficients are 1-bounded. As in R72, the exact sign requires the second fixed-residue modulus 3de, which fits by constant further padding. The same argument applies with an extra low pin l<=X^{2nu}, with all prime factors in (Y,X^nu], nu>0 small fixed satisfying 2nu+beta+2beta/K<5/8 and nu<beta/K. The three supports (e,l,tag) are pairwise disjoint; (e,l) split is unique within a convolution coefficient. The l coefficient is allowed a fixed L^C bound with that normalization. Reserve EX^{2nu} rather than E alone in the largest capacity; the strict margin is unchanged as X tends to infinity. Consequently for arbitrary such h_l and either Bonferroni choice,
\[
 \sum_d\lambda_d\sum_{p\ \text{on its true sign incidence}}
               U^{\pm}(b) \sum_{l|b}h_l
  ={ |P_X|\over2}D_\lambda
  \left(\sum_{e} {\mu(e)1_{\omega(e)\le j\text{ or }j-1}\over\phi(e)}\right)
  \sum_l {h_l\over\phi(l)} + O_A(XL^{-A}).                 (1)
\]
Here the support on squarefree e with primes between 5 and Y is understood, and the fixed precision A is increased to pay the fixed normalizer. This is one factorable modulus sequence for each polynomial, not a sum of Pascadi error estimates over E possible moduli.

Write V(Y)=prod_{5<=ell<=Y}(1-1/(ell-1)) asymp 1/log Y. The difference of the two finite Euler sums is bounded by (sum_{ell<=Y}1/(ell-1))^j/j! <=exp(-cH^2 log H), and their true full product is bracketed by them. Since D_lambda has inverse-log lower and log Y=L^tau, take A large fixed in (1). Thus the actual rough incidence count is
\[
 \mathcal N_Y=\sum_d\lambda_d\sum_{p\text{ on incidence}}U_Y(b)
      \sim {|P_X|\over2}D_\lambda V(Y)
      \asymp {X D_\lambda\over L\log Y}.                   (2)
\]
This is not a general lower bound for arbitrary rare-product weights. In particular the deep exp(-cL/log^(j)L) source is still outside the fixed-log discrepancy regime.

## 2. The low-factor part of the conditional cofactor square

We prove, on this exact weighted population,
\[
 \sum_d\lambda_d\sum_{p\text{ on incidence}}U_Y(b)|G(b)|^2
                         \ll L\mathcal N_Y.                 (3)
\]
The nonnegative square of the first-copy sum over Y<q<=X^nu divides pointwise by no rarity factor: to obtain an upper substitute U^+ for U_Y before expanding the square. Group by lcm l of the two labels. Its coefficient has a fixed log bound, l<=X^{2nu}, and its prime support is between Y and X^nu. Therefore (1) applies to this signed coefficient exactly. The Euler main of the square is O(L), because
\[
 \sum_{Y<q\le X^\nu}\frac{|G(q)|^2}{q-1}\ll L,\qquad
 \left|\sum_{Y<q\le X^\nu}\frac{G(q)}{q-1}\right|\ll\sqrt L.
\]
These follow by subtracting the two R55 signed harmonic first-moment sums and using its second moment. The slight difference of q and q-1 denominators is bounded by convergent small-prime terms. The U^+ main is V(Y)(1+o(1)), so the contribution is O(L N_Y). This uses a nonnegative **square** times the upper Bonferroni polynomial; it does not assume order preservation for a single signed G-sum.

The squared extra-copy sum from 2<=k with q^k<=X^nu is handled the same way: only q>Y occurs, each lcm is at most X^{2nu}, and its coefficient has fixed log growth. The prime-power reciprocal lcm series converges with a bound independent of X. For prime powers q^k>X^nu, k>=2, use actual ordinary cofactor interval counting O((X/d)/q^k) whenever the event is possible, as in R72. Their sum is O((X/d)X^{-nu/4}), and the pointwise full extra-copy value is O(L), so after weighting and normalizing by (2) this part is negligible. None of these estimates assumes a lower prime count for an individual progression d.

## 3. Conditional large-factor count on the same rough parent cohort

Fix d and put A_d=X/d. For distinct q>X^nu dividing b, write b=cq. The prime q is automatically Y-rough; c is Y-rough too. On each dyad C<c<=2C in the containing cofactor interval put Q=A_d/C (constant factors in Q are harmless) and let F_d(q) count its actual c choices for which dcq+2eps is prime. Drop sign or exact dyad restrictions only for this upper bound. The q interval is polynomial in X. When c>1, one has c>Y, so these dyads have C>=Y/2. Set Y'=Y^{1/1000}. For every such C, even those immediately above Y/2, upper sieving to Y' is valid with a fixed-power level and yields a bound O(C/log Y) for the number of permitted c. We need the corresponding **weighted pair count**, not generic Hölder which would lose the density. For fixed C_* large depending only on the two-/three-form upper sieve, set J(n)=prod_{ell|n}(1+C_*/ell). Then
\[
 \sum_{\substack{c,c'\sim C,\ P^-(c),P^-(c')>Y\\c\ne c'}}
                  J(|c-c'|)\ll C^2/(\log Y)^2.              (4)
\]
Indeed expand J by squarefree divisors l with coefficient C_*^{omega(l)}/l. For l<=sqrt C, after choosing c from O(C/log Y) rough integers, count c'≡c (mod l). Upper sieve to Y' on its progression of length O(C/l) is uniform: at each p<=Y' dividing l, c is a unit (being Y-rough), so that p is already avoided; at the others exactly one residue is forbidden. Use a fixed power of C/l as sieve level, which is >=Y' to a sufficiently large fixed power since C>=Y/2. The upper bound is O(C/(phi(l) log Y)), whether or not the class is a unit at primes >Y'. The sum of C_*^{omega(l)}/(l phi(l)) converges. For sqrt C<l<=C, disregard roughness and use O(C^2/l) pairs, since l divides a nonzero difference of absolute value <=C; the total tail is O(C^{2-1/4}) using C_*^{omega(l)}<<_epsilon l^epsilon. This is negligible relative to C^2/(log Y)^2 for C>=Y/2. This proves (4). In addition J(d)=1+o(1) for the fixed polynomial-height tag count, and J(c),J(c')=1+o(1) uniformly because the c's are Y-rough and <=2X.

Apply the genuine two-form and three-form upper sieves from R72 to q, dcq+2eps and dc'q+2eps. Their rational roots are distinct whenever c!=c'. With the above exact source counts and (4), their singular factors are bounded on average and
\[
 \sum_{q\sim Q,\ q\ \text{prime}}F_d(q)^2
 \ll Q\left(\frac C{L^2\log Y}
              +\frac{C^2}{L^3(\log Y)^2}\right).             (5)
\]
The fixed fourth prime moment of the compensated G is sum_{q~Q}|G(q)|^4<<QL. By Cauchy the large-factor contribution on this block is at most
\[
 \sum_q|G(q)|^2F_d(q)
 \ll Q\left(\sqrt{C/(L\log Y)}+
                          C/(L\log Y)\right).
\]
The second term is A_d/(L log Y). The first is this bound times sqrt(L log Y/C)=o(1) uniformly C>=Y/2. Sum over O(L) dyads: the result is O(A_d/log Y). Each real residual has only O_nu(1) large factors, so their combined square is bounded by a fixed multiple of its summed squares.

The remaining case c=1 is exactly the sector b itself prime. Its actual two-prime-form upper for fixed d is O(A_d/L^2), so after summing d it is a fraction O(log Y/L)=o(1) of (2). It can simply be discarded before estimating large-factor moments if the desired cohort is rough **composite**. For completeness even its contribution to the whole-cohort square is small: fix an integer m>1/(1-tau). The R55 fixed compensated prime moment sum_{q~A_d}|G(q)|^{2m}<<_m A_d L^{m-1} and Holder against the two-prime indicator give a numerator O_m(A_d L^{-1+1/m})=o(A_d/log Y). This is why one may take every fixed tau<1, not just tau<1/2 from using the fourth moment in this short-cofactor sector. No growing m or unrestricted raw terminal moment is used.

Multiplying by lambda_d, summing these absolute per-d uppers, and using (2) proves the high-factor part of (3). The low-part and power restoration in §2 and the L2 triangle inequality complete (3).

## 4. Actual rare-bracket retention, scope

Discard b prime (o(1) of the weighted incidences), then Markov with threshold sqrt L (H/log H)^{1/4} in (3) retains 1-o(1) of the original rough incidence mass. For each remaining actual prime p, the complementary integer b is Y-rough composite, while d is the real product of the prescribed genuine rare tags. The history charge obeys
\[
 G(p)=G(d)+G(b)+O(1),\qquad
 -C'\sqrt{LH/\log H}\le G(p)\le-c'\sqrt{LH/\log H}.
\]
The individual d contributes beta L+O(1) log-height, and the b factors are all >exp(L^tau). These are properties of the same actual roots counted by (2). R72's constant bound on the number of tag products at a root is unchanged. Hence there are >=X/L^{C'} distinct genuine roots, and the optional normalized tilt yields the same positive exponential surplus exp(c_lambda sqrt(LH/logH)) after division by log losses as in R72. This is a stronger true cofactor supply than R72's unrestricted complement.

The theorem uses no conditional prime asymptotic in any one large modulus d. It reaches beta arbitrarily close to 5/8 from below, but not 5/8 or the near-full product threshold, and Y=exp(L^tau) with tau<1 fixed, not polynomial rough Y. At polynomial Y, the relative prime-only c=1 sector is no longer negligible; fixed moments alone do not pay the required sharp conditional square there. Finally the actual b constraint does not provide any independent twin lower or solve the deep rarity problem.

## 5. Simpler polylogarithmic-log cutoff and a fixed literal cofactor

For log Y=H^C with any fixed C>0 (and Y tending to infinity, below the tag band), the positive rough count (2) has an even shorter cofactor deletion proof. The independent R74 routing result, *absolute-residual-tag-budget-and-normal-near-full-composition.md*, equation (1), proves on every raw true parent progression of fixed exponent <1 with d/phi(d) bounded,
\[
 \sum_{p\text{ on incidence}}\left(\sum_{q|b}v_q(b)|G(q)|\right)^m
               \ll_m\frac{X}{L\phi(d)}L^{m/2}
\]
for every fixed even m, without individual AP lower. Summing its nonnegative bound using lambda_d and dividing by (2) gives an absolute-charge tail proportion O_m((log Y)(log H/H)^{m/4}) at threshold sqrt L (H/log H)^{1/4}. Choose m>4C with fixed margin. It is o(1), even for the literal sum of absolute factor charges (stronger than |G(b)|). The c=1 prime residual is again negligible by its two-form upper. This simpler argument uses the same exact Bonferroni weight and true incidence count but does not need the pair refinement (4). It does not extend to log Y=L^tau for fixed tau>0 by fixed m alone.

The entire comparison, including the stronger cutoff and moments in §§1–4, remains valid if one prescribes a fixed six-unit factor a_0>=5 and writes
\[
                    p-2\varepsilon=d a_0 b .
\]
All d tags exceed a_0 eventually. In (1), reserve the additional constant a_0 in the largest factorability capacity and multiply the factor by the fixed point mass at a_0. This operation preserves 1-boundedness after the original disjoint split; it does not require e coprime to a_0. The exact moduli are da_0el and 3da_0el: the positive e|b test requires a **product**, not an lcm. Since low pin l has prime factors >Y, it is coprime to a_0. The main factor 1/phi(e) in its Euler sum must now be replaced by phi(a_0)/phi(a_0 e), so on squarefree e the local term for ell dividing a_0 is 1/ell rather than 1/(ell-1). The sign correction is still the fixed factor one half; the normalization in (2) becomes
\[
 \frac{|P_X|D_\lambda}{2\phi(a_0)}
 \prod_{5\le\ell\le Y}\left(1-
  \begin{cases}1/\ell,&\ell|a_0,\\1/(\ell-1),&\ell\nmid a_0\end{cases}\right)
 \asymp_{a_0}\frac{X D_\lambda}{L\log Y}.
\]
The Euler tail remains bounded by the same factorial estimate. In the absolute uppers use D=da_0 and A_d=X/(da_0); the singular factor J(D) is uniformly bounded by I(a_0)J(d) with I(a_0) constant. Thus all moment statements hold with this fixed normalization, and the accounting of the history charge gains the fixed G(a_0) only. Since b is Y-rough, the multiplicity of every prime divisor of a_0 in the actual complementary integer a_0 b is exactly its prescribed value. This is a true fixed-cofactor requirement on the >half tagged population, not an extra independence assumption.
