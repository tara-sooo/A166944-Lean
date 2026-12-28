# Harmonic slot-profile bounds for the same physical row and column

R35. This is a direct unsigned sparsity refinement for the actual physical W of R32, with n a true prime. The point is to retain the small harmonic mass of the ordinary slots instead of spending a generic fixed divisor-moment log power there. It supplies neither the signed discrepancy nor the factor-two Rayleigh bound.

## 1. Actual low-band products and weights

Use the ordinary bands Q_j and group weights of [#011, §04](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex), with the R32 physical allocation E=U/(DS), S=x^ε (small fixed ε>0), and the redesigned R=x^σ-rough row support, where fixed σ>0. Write H_Q^lo for the product of V_{Q,j}^{r0}/r0! over j≥J0, where J0 is a sufficiently large **fixed** band index depending on ε,b_*,θ,σ. Omitting finitely many upper bands changes H_Q by a bounded, bounded-inverse constant for all large x. In particular H_Q^lo≍H_Q. For each k≤r0, let T_j(k) consist of unordered products of k primes of Q_j, with multiplicities. Their reciprocal mass is

\[
 \sum_{a\in T_j(k)}a^{-1}=\frac{V_{Q,j}^k}{k!}(1+O_{r0}(L^{-20})),                 \tag{1}
\]

uniformly (k=0 interpreted as 1). Indeed the ordered distinct products contribute V^k/k! minus O_{r0}(V^{k-2} Σp^{-2}); all repeated multisets together have the same O_{r0}(V^{k-2} Σp^{-2}) bound by fixing a repeated pair, and V_{Q,j} is bounded away from zero. Since every prime is ≥L^20 and the number of bands is O(log L), the product relative error in (1) tends to zero. All products of the indicated low-band slots are at most x^κ, for any prescribed fixed κ>0 chosen before J0: use the convergent geometric bound r0 c2 Σ_{j≥J0}s_j≪2^{-J0}L. The product of any fixed number of marked primes per group is x^{o(1)}, from the original group-height bounds.

The actual a(u_*) satisfies 0≤a≤1. If it is positive, u is divisible by one product of every prescribed set of r0 low-band slots, including their actual repeated prime powers. Therefore for each fixed positive integer s, bounding A_0(u)^s by the indicator upper sum over all these pin products times \(\prod_g(\omega_g(u)/V_g)^s\) is valid (the factor q0^{ω_g−1} is at most one when ω_g≥1). For the group factor expand into s ordered distinct-prime indicator choices with repeats allowed; the pin is the lcm of the chosen primes. Its reciprocal mass is

\[
 J_s=\prod_g V_g^{-s}\sum_{p_1,\ldots,p_s\in\mathcal P_g}
                                [p_1,\ldots,p_s]^{-1}.                           \tag{2}
\]

In particular J_1=1 exactly. For fixed s this is a fixed log power at most (the repeated-label patterns are finite and V_g bounded above and below). Every pinned divisor P produced by these expansions satisfies P≤x^{κ+o(1)}. The total positive harmonic weight of the pins is \(\ll_s H_Q^{lo}J_s\), and we have a pointwise upper bound of A_0(u)^s by their nonnegative weighted divisibility sum. This uses true low-band prime factors, not a model of their distribution along shifted primes.

## 2. Uniform actual weighted row bounds, including the second mask

For fixed actual m and squarefree d coprime to 6 with d∼D, take only the true prime n in the V dyad, and mn=2u+1, d|mn+2. Since the mask or any pin with u divisible by P implies the needed unit conditions, there are no rows if (m,dP)>1 or (d,P)>1: in the latter case a common prime must divide 3, which is excluded. At surviving rows there is exactly one reduced class for n modulo dP (the optional mod-2 condition can be dropped). All primes of P exceed L^20 and P has polynomial size, so P/φ(P)=1+o(1) uniformly. Choose κ such that θ+κ<b_*/2. Brun–Titchmarsh on a true-prime dyad then gives, uniformly in the actual m and P,

\[
 \#\{n\text{ prime in the dyad}:P\mid u,\ d\mid mn+2\}
       \ll \frac{V}{dP L}\frac d{\varphi(d)}.                                   \tag{3}
\]

Use (1)–(2) and sum the positive pins. We get the genuine uniform bound

\[
 \boxed{\sum_{n\ {\rm prime}\atop d\mid mn+2} A_0((mn-1)/2)^s
       \ll_s \frac{V}{dL}\frac d{\varphi(d)} H_Q J_s.}                           \tag{4}
\]

The nonintegral or out-of-support u terms are understood to be zero. Here there is no artificial independent replacement of n, and the constant can depend on the fixed geometry, s, ε and κ. The original actual W includes the full nonnegative physical branch total with parity selection and bounded cutoff, so \(\sum_e |W_{d;m,(e,n)}|^s\ll_s A_0(u)^s\) (branch sum ≤1, s≥1). Equation (4) therefore applies to its row s-moment. Summing over d∼D uses \(\sum_{d∼D}1/\varphi(d)\ll1\), obtained by the convergent divisor expansion of d/φ(d). For example

\[
 \sum_{d,e,n}|W_{d;m,(e,n)}|\ll V H_Q/L,\qquad
 \sum_{d,e,n}|W_{d;m,(e,n)}|^2\ll V H_Q J_2/L.                                 \tag{5}
\]

The latter is a sharper actual diagonal bound than the unweighted log upper when H_Q is very small. The row bound has spent the full low ordinary-band harmonic rarity; it has not spent a factor 1/L from imposing the exact remaining macro product. That localization is essential in comparing with X_A≍x H_Q H_P/L and is not silently supplied by (5).

## 3. Conditional column profiles in the original actual allocation

Fix (d,e,n) on a surviving physical column. The original e uses only ordinary slots; write k_j=Ω_{Q_j}(e) for its actual multiplicities. Thus 0≤k_j≤r0, and h=(mn-1)/(2e) must contain exactly r0−k_j ordinary slots in each Q_j. Each group is still in h. Put

\[
 H^h(e)=\prod_{j≥J0}\frac{V_{Q,j}^{r0-k_j}}{(r0-k_j)!}.
\]

The true m column is a single reduced class modulo 2ed. Write m=m_0+2ed t; then h=h_0+dn t. Every true h pin P formed with those required remaining low-slot counts and s group marks has P≤x^{κ+o(1)}, and n is a prime of polynomial size larger than every pin prime. If (d,P)>1 there is no row, from 2eh≡−3 mod d. Otherwise P|h is exactly one t class mod P. Upon writing t=t_0+P v, the m variable is an affine form in an integer interval of length O(U/(deP)+1); this length has a positive fixed power of x, since U/(de)≳S and κ<ε/4. On the actual redesigned row support m is R-rough. Upper sieve this affine form with all primes below a sufficiently small fixed power of x (also <R), dropping primes dividing its slope 2edP. If a dropped prime divides both intercept and slope the true R-rough count is zero for that prime whenever it is within the sieve range; otherwise it contributes the usual unit-prime omission factor. The elementary Selberg upper sieve of R32 routing §2 with one forbidden class suffices. Its Euler product is ≪ L^{-1}(d/φ(d))(eP/φ(eP))≪ L^{-1}d/φ(d), since e and P have only primes ≥L^20. All rounding is uniformly absorbed in this bound because the remaining interval is polynomially long. Thus the true rough m count in the pinned column is

\[
 \ll \frac{U}{deP L}\frac d{\varphi(d)}.
\]

For each row its actual W coefficient is at most a constant times A_0(u), and A_0≤W1(h); the latter holds because e removes no group prime and a≤1. Sum the actual positive pins as in §1, now using r0−k_j per low band. This gives the uniform **conditional** column estimate

\[
 \boxed{\sum_{m\text{ actual R-rough}}|W_{d;m,(e,n)}|^s
       \ll_s \frac{U}{deL}\frac d{\varphi(d)} H^h(e)J_s.}                       \tag{6}
\]

Again no independent second allocation is introduced; H^h(e) is the physical spectrum of slots left in this h. In particular (4),(6) allow a row/column weighted Schur test with the harmonic rarity actually assigned to the relevant side of the allocation. With a weight proportional to \(U H^h(e)/(de)\) on the right columns, one can use the exact positive row Cauchy inequality; the remaining right weighted mass includes \(\sum_e H^h(e)/e\).

## 4. The exact issue with that remaining right mass

One must not simply replace that sum by H_Q. Dropping the allocation restrictions and summing a general low-band profile k gives the harmonic factor for e times its complementary H^h(e). For each band, the unrestricted split has precisely

\[
 \sum_{k=0}^{r_0}\frac{V^k}{k!}\frac{V^{r_0-k}}{(r_0-k)!}
                        =2^{r_0}\frac{V^{r_0}}{r_0!} .                         \tag{7}
\]

Across the O(log L) bands this is a fixed but potentially very large log cost. It is a concrete obstruction to treating assigned e/h harmonic factors as independent without their actual branch partition. The exact physical branch total removes it in the row bound (4), but that argument does not automatically remove it from an unweighted count of right-column supports used in a second Cauchy. Conversely, (7) is only the cost of dropping the allocation, not a lower bound for the true column mass. It motivates a weighted branch-aware spectral/Cauchy comparison, rather than claiming an improvement for free. All these estimates are absolute upper bounds; none yields the needed small signed projection or true twin mass.
