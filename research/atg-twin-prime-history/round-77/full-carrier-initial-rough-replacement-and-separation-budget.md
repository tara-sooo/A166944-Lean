# R77: actual initial rough-composite replacement, and an exact aggregate separation budget

There are two independent statements here. First, on the exact original full A weight one can bypass masked Type II in a fixed initial range of small least-prime bins, even with a polynomial-rough condition on the opposite integer: keep the true designated ordinary prime slot free and apply a joint two-bad-root sieve on its actual prime progression. This gives fixed-relative, not arbitrary-log, accuracy for ordinary roughness versus its usual full-cell proxy. It does not cover medium/near-balanced bins or produce true prime Q on the rough opposite cohort. Second, a sharp finite group factorization norm explains why aggregating arbitrary opposite divisors by separable character weights alone cannot remove the remaining difficulty, even on a real prime/rough complete residue grid. The latter is not a lower bound for the restricted physical A-support operator.

External inputs: the original full #011 weight and its exact convolution, pinned source 0364b3e06d1c3b91010358658966a9ae79491f15, §§04,06,07; the +3 adaptation of R44; the printed ordinary full-cell rough proxy density as established on both sides in R45; the published Dirichlet GRH specialization of OpenAI/math #384; the imported bounded-coefficient block sieve in #011 §07. No local Lean verification of these analytic inputs is claimed.

## 1. Exact free-prime geometry on the full A

Use P=2u+1, Q=2u+3, the same fixed admissible u residue class mathfrak Q, and a_x(u)=A(u)Psi(u/x). The original paper §06 equation cg:prime-convolution is the exact identity
\[
        A(u)=\sum_{V r=u,\ r\in Q_0\text{ prime}} b(V),
        \qquad b(V)=W_1(V)(1-\mathcal E(V))a^-(V_*)/2\ge0.
\]
Here a^- retains the original factorial normalization after deleting one ordered top-band slot. No parity, group damping or residual ordinary-slot condition has been removed. Every original V has prime divisors >=L^20, L=log x. The top free actual prime slot has polynomial height N=x/V>=x^{tau0} for some fixed tau0>0, uniformly whenever the smooth interval intersects Q_0. The model volume of that slot is
\[
           \mathcal I_V=\int_{t\in Q_0\text{ interval}}
                           \Psi(Vt/x)\frac{dt}{\log t}.
\]
For all relevant V, sum b(V)N << x H_Q H_P << X_A L, where X_A=sum a_x. The usual PNT in the free actual slot, by smooth partial summation, gives sum b(V) I_V = X_A+O_A(X_A L^{-A}) for arbitrary fixed A (or a power-saving by GRH). This holds even when each individual interval I_V is short: we sum the uniform absolute endpoint errors over V using this harmonic bound.

Fix 0<v0,eta with v0+eta<tau0/2 by a strict margin, and choose v0 sufficiently small relative to eta. Fix small 0<b1<v0, and 0<delta<b1, with delta also sufficiently small. Let Y=x^delta be the desired actual P cutoff. For a fixed actual prime n in a bin x^gamma<n<=x^gamma' with b1<=gamma<gamma'<=v0, impose n|Q and put m=Q/n. On each nonempty (V,n) block, n is coprime to V and to the fixed class for large x; V is a unit at the fixed primes. Indeed n|V would give Q=3 mod n, impossible. Thus the conditions on u class and n|Q select a unique reduced residue for the true free r, in a modulus n times a fixed class factor. On this exact physical progression m is an integer and P=n m-2. We will estimate with the true prime r, not assume the two true forms r,Q are simultaneously prime.

## 2. Actual relative joint roughness along each free slot

For T equal either x^gamma or the original W=exp(sqrt L) cutoff, impose simultaneously P^-(m)>T and P^-(P)>Y. At a prime ell outside the fixed bad primes, n and V, these are the actual affine roots Q=0 and P=0 in the free r variable, distinct from one another and from r=0. Hence their union bad density on reduced r classes is
\[
    g_{T,Y}(\ell)=\frac{1_{\ell\le T}+1_{\ell\le Y}}{\ell-1}.
\]
At primes dividing V both new bad conditions are automatic for ell>=5: Q=3 and P=1 mod ell, and n is a unit there. At n itself P=-2 mod n, and n exceeds both cutoffs whenever needed for the m test; delta<b1 makes the P cutoff smaller than n. At the fixed class primes the actual fixed reduced choice determines the conditions, and the prescribed +3 class is admissible. If it forces a forbidden root the incidence is empty; we retain only the actual allowed class of R44. The fraction lost by omitting V primes from the local product is 1+o(1), uniformly, since every V prime is >=L^20 and sum_{ell|V}1/ell << L^{-19}. This is not an assumption that actual large labels are independent.

Apply the imported block sieve to the genuine r-prime progression with these bad-residue unions. At a selected squarefree product e there are at most 2^{omega(e)} reduced classes modulo its extension by n and the fixed class. Dirichlet GRH for prime AP, smooth partial summation and the fixed polynomial height N yield the main I_V/phi(n mathfrak Q) times the stated multiplicative density, with absolute remainder O(2^{omega(e)} sqrt(N) L^C) uniformly. Fixed class conventions at 2,3 simply replace phi(mathfrak Q) by its equivalent fixed odd-class normalization; this factor is unchanged between the two T tests. If e divides an excluded p already handled, omit that p rather than inserting a fictitious class.

Choose the fixed sieve exponent eta as above; its level D=x^eta gives the sum of remainders O(x^{eta+o(1)}sqrt N L^C). Let the even block depth h have size c eta/max(gamma,delta) for T=x^gamma, or c eta/delta for T=W (large x); the constant c is small enough that z^{4h+2}<=D with the imported sieve's exact level formula. Both depths can be made sufficiently large by first choosing v0<<eta, then delta<b1. The true joint rough count in that (V,n) block is therefore its joint Euler-product main with relative error
\[
          O(\exp(-c'\eta/\max(\gamma,\delta)))
\]
or O(exp(-c' eta/delta)) respectively, and the stated absolute squarefree-level GRH error. Its main product is comparable to 1/(log T log Y), with the fixed class constants. This calculation remains valid in a smooth r interval of any length, because the GRH error is absolute in N, not relative to I_V.

For the two tests, their local product ratio is
\[
    \frac{\prod(1-g_{x^\gamma,Y})}
         {\prod(1-g_{W,Y})}
       =(1+o(1))\frac{V_{1}(x^\gamma)}{V_{1}(W)}
       =(1+o(1))\frac{\log W}{\gamma L}.
                                                               (1)
\]
Here V_1(T)=prod_{3<=ell<=T}(1-1/(ell-1)); the fixed admissible class factors cancel in the ratio for large x. To verify (1), on a prime W<ell<=x^gamma below Y the density conditional on the existing P exclusion is 1/(ell-2), rather than 1/(ell-1). The ratio of these two survival factors is 1+O(ell^-2), with product 1+o(1) over ell>W. Above Y it is the ordinary one-root density. The missing V primes change the ratio by 1+o(1) as before. This keeps the overlap of the two exact shifted roots, rather than taking independent sieve products at each prime.

## 3. A true signed replacement over the initial least-prime bins

The ordinary proxy B_gamma(m)=c_gamma(m) 1_{P^-(m)>W} is the original full-cell proxy from #011 §07. The two-sided ordinary density formula of R45 log-pin law §2 gives
\[
 c_\gamma(m)=\frac{D_\gamma(w_m)+o(1)}{L V(W)},\qquad
 w_m=\log m/L=1-\log n/L+O(1/L).
\]
For fixed gamma and n in our bin, w_m stays on the compact interval [1-v0+o(1),1], and is constant up to O(1/L) across the actual free r interval at each n. By scaling the defining simplex integrals,
\[
     D_\gamma(w)=w^{-1}D_{\gamma/w}(1)
      =\frac{e^{-\gamma_E}}\gamma
                       (1+O(\exp(-c w/\gamma))) .
\]
The last estimate is the ordinary two-sided fixed-cutoff block-sieve formula for D, recorded in R45 (the original §07 prints its upper form). Thus B_gamma(m) differs from the constant [log W/(gamma L)] times the W-rough indicator by relative O(exp(-c/gamma)+o(1)), uniformly on our bins and free slot intervals. In particular the original full-cell convention is respected; no cutoff-dependent density is imposed on actual r.

Combining with (1), and noting delta<b1<=gamma, yields on the actual (V,n) block
\[
 \begin{split}
 &\left|\sum_{r\in Q_0\ \mathrm{prime},\ n|Q,\ \mathrm{class}}
       \Psi(Vr/x)1_{P^-(P)>Y}
       [1_{P^-(m)>x^\gamma}-B_\gamma(m)]\right| \\
 &\quad\ll \frac{\mathcal I_V}{\phi(n\mathfrak Q)\gamma L\log Y}
       \bigl(e^{-c_1\eta/\gamma}+e^{-c_2/\gamma}
                                  +e^{-c_1\eta/\delta}+o(1)\bigr)
          +O(x^{\eta+o(1)}\sqrt N L^C).
                                                               (2)
 \end{split}
\]
All coefficients and roots here come from the real Q, P, r, and the weights of the full A. This is a signed *rough-versus-proxy* estimate in a small-least-factor bin, not a signed prime-versus-proxy estimate. The absolute error absorbs the bounded proxy multiplier.

Weight by b(V)>=0 and sum over the entire original A convolution; then sum over actual primes n in the bin. The positive absolute GRH errors are bounded by
\[
 x^{v0+\eta+o(1)}\sum_V b(V)\sqrt{x/V} L^C
       \ll X_A x^{v0+\eta-\tau_0/2+o(1)},
\]
using sum b(V)x/V<<X_A L. This is power-small even relative to X_A/(L logY). Only compatible V occur; dropping any incompatible V in the main upper just increases it. PNT gives sum_{x^gamma<n<=x^gamma'}1/phi(n)=(1+o(1))log(gamma'/gamma) on fixed nonempty bins, and sum b(V) I_V asymp X_A. Thus the total signed replacement error is
\[
 \ll \frac{X_A}{L\log Y}
      \frac{\log(\gamma'/\gamma)}{\gamma}
       \left(e^{-c_1\eta/\gamma}+e^{-c_2/\gamma}
                                  +e^{-c_1\eta/\delta}+o(1)\right). (3)
\]
The same proof permits the lower test I_gamma' for a least-prime-bin lower bracket when gamma' remains in the chosen initial range. In that test n<=x^gamma' itself may be a forbidden prime for m: after setting r=r_0+n t, the actual affine m imposes exactly one bad t class modulo n (since (V,n)=1); r is already a unit at n, so its density is 1/n and its exact combined modulus is n^2, i.e. n times the sieve e containing n. The same e-level and GRH budget apply, and this one local factor changes the Euler product by 1+O(1/n). Taking a fine fixed mesh between b1 and v0, the exponentials over gamma integrate against dgamma/gamma². Their total numerical cost can be made arbitrarily small by taking v0 small; the exp(-c eta/delta)/b1 term is made small by choosing delta after b1. This is **fixed** relative accuracy; it does not upgrade (3) to arbitrary fixed powers of L for fixed nonzero gamma and delta.

This proves an actual masked replacement on initial unbalanced composite bins, with the entire opposite hard rough sieve kept together. It bypasses individual-character losses there and does not need the unproved far relative graph comparison. However the proof used n D<sqrt(N) by a fixed margin. It cannot cover the remaining least-prime bins n above this small free-slot exponent, near-balanced two-prime values, or replace I_pr(m) with its proxy (that would require simultaneous primality of the true r and the affine form m). In particular it does not by itself give a positive P power-rough Qprime lower in the full A carrier.

## 4. Exact coefficient budget for an arbitrary separable factorization of the opposite mask

This is a limited strengthening of the earlier generic separated-kernel obstruction: it computes the exact projective / Hilbert-Cauchy cost, not merely a failure of a single rank-one covariance. It applies to a complete residue grid, including such a grid realized by actual prime and rough integer boxes. It is **not** a lower bound for the operator on the restricted physical A-support.

Let D be any odd squarefree modulus composed of selected primes >3, G=(Z/D)^*, and let the genuine opposite divisibility mask on products of units be
\[
      W(t)=\prod_{p|D}(1-1_{t=2\bmod p}),\qquad
      K(a,b)=W(ab),\quad a,b\in G.
\]
All Fourier transforms below use the normalized group measure; the Hilbert space has normalized counting measure. Write hat W(chi)=E_{t in G} W(t) overline{chi(t)}. The integral operator T_K acts by T_K f(a)=E_b W(ab)f(b). It sends a unit basis character chi to hat W(bar chi) bar chi(a). Thus its singular values are exactly |hat W(chi)|, including zeros.

Consider any separated representation K(a,b)=sum_j c_j F_j(a)G_j(b) with |F_j|,|G_j|<=1. Each separated matrix is a rank-one operator of trace norm <=1, so
\[
                      \sum_j|c_j|\ge\|T_K\|_{S_1}
                                         =\sum_\chi|\hat W(\chi)|.
\]
The exact character decomposition attains this lower bound. It also applies to the more general **pre-absolute-sum Cauchy factorization**
\[
      K(a,b)=\mathbb E_\omega U_\omega(a)V_\omega(b),\qquad
      A_0=\sup_a\mathbb E|U_\omega(a)|^2,quad
      B_0=\sup_b\mathbb E|V_\omega(b)|^2 .
\]
Indeed factor T_K through the probability Hilbert space; the two factors have Hilbert-Schmidt norm at most sqrt(A_0), sqrt(B_0) respectively by integrating over the normalized a and b spaces. The Schatten inequality gives sqrt(A_0 B_0)>=||T_K||_{S_1}. Conversely random orthogonal signs and the square roots of the Fourier coefficient magnitudes attain equality, with the coefficient phases included in one side. Thus *any* such uniform Cauchy separation, even with random rather than deterministic coefficients, has the same exact minimal cost.

At a prime p|D the principal Fourier coefficient of W_p(t)=1-1_{t=2} equals (p-2)/(p-1); each of its p-2 nonprincipal coefficients has magnitude 1/(p-1). By CRT the whole coefficient budget is
\[
              \boxed{\quad
                \|T_K\|_{S_1}
                       =\prod_{p|D}(2-2/(p-1)).
                         \quad}                               (4)
\]
For the centered kernel W(ab)-E W it is the same expression minus E W: subtracting just its scalar mean removes only the principal singular value. The squared Fourier norm is instead E|W|²=E W, which can be O(1) or small. Confusing these two norms would incorrectly justify a Cauchy step with no cost for the discarded conductor multiplicity. For a growing selected primorial with many primes the factor (4) is exponential in its number of prime factors, not a fixed log-power bound; how many primes can be selected also depends on the desired modulus height. In particular this rules out a uniform coefficient-only cure for arbitrary subpower-modulus rough masks.

The obstruction persists on complete actual prime/rough residue grids. For D=x^{o(1)}, true primes on a polynomial-length dyad M=x^u (u>0 fixed) represent every unit residue modulo D for large x under Dirichlet GRH: the AP main M/(phi(D)log M) dominates the square-root error uniformly. The same holds for the other polynomial-height prime dyad, and thus also for its rough set containing its true primes. A fixed external class coprime to D can be included by CRT. Restrict any proposed bounded separated representation on these two *actual* grids to one represented prime per unit residue on each side, or average it within each residue class. It then gives a representation of the complete K with no larger coefficient budget. If the source factor is the literal original prime proxy discrepancy alpha_m=I_pr(m)-B_pr(m), its actual prime representatives have alpha_m=1-O(1/sqrt L) on compact polynomial dyads, since W=exp(sqrt L) and c_pr=O(1/(L V(W))). Dividing by their positive alpha costs at most a fixed constant. For a small fixed-power proxy cutoff with c_pr=O(sigma)<1 the same fixed-constant conclusion holds, not the stronger 1-o(1). This illustrates why even exact cell/progression centralization of the prime discrepancy does not by itself control aggregate opposite-mask coefficient size.

The proof does not include the actual restriction mn=2eh+3, the physical A(u) support or its graph phases. Those can remove many product-grid pairs and generate additional cancellation. In particular (4) must **not** be interpreted as an impossibility theorem for the desired arithmetic correlation. It only shows that one must use that arithmetic structure or a structured average of large conductors, rather than hoping that an arbitrary alternative separable representation or a Hilbert-space Cauchy bound automatically avoids the full Fourier cost.

## 5. All original slots give an individual GRH conductor bound, and a larger initial-bin range

The preceding free-one-slot proof can be strengthened by retaining **every** original labelled prime slot in an exact all-slot character expansion. This provides a genuinely uniform relative CRT estimate on the full A candidate, without a group-tail omission that would be too large relative to an individual pin. It also handles an aggregate rare opposite product at the pre-prime CRT stage.

### 5.1 Uniform nonprincipal character bound

Let M<=x^C be any polynomial-height modulus and chi a nonprincipal character modulo M, possibly induced. Under Dirichlet GRH,
\[
                \left|\sum_u A(u)\Psi(u/x)\chi(u)\right|
                         \ll_{\epsilon,C} x^{1/2+\epsilon+o(1)}
                                                               (5)
\]
for every fixed epsilon>0. We use the exact weight of original #011 §04 (source fixed above), not its positive majorant. There are r_0 labelled ordinary slots in each Q_j, with r_0 fixed, j_x=O(H) and full factorial normalization. Each ordinary prime variable is summed independently over its own physical band; repetitions are allowed exactly as in a(v). For the group part, the groups have log p>=L^{1/10} according to the original two ranges [L^{1/10},L^{1/5}] and [L^{3/10},L^{2/5}]. Therefore on u<=2x the total number of group prime occurrences, counting exponents, is O(L^{9/10}). This is a uniform support bound, not a probability statement.

Expand each group by its number k_g of distinct primes and an ordered list of k_g positive exponents. Use ordered **distinct** prime variables and divide by k_g!: each actual group part with k_g different values has exactly k_g! such ordered representations. The group factor is the constant q_0^{k_g-1} k_g/V_g on this pattern, and the full odd parity factor is constant from the total group exponent. Their product is bounded by the original L^C and is retained exactly. Groups with k_g=0 have zero weight and need not occur. Across the O(H) groups, the number of count and exponent patterns with total exponent <=O(L^{9/10}) is at most exp(O(L^{9/10}H))=x^{o(1)}. For example it is bounded by recording an ordered sequence of at most O(L^{9/10}) group indices and exponents in [1,O(L^{9/10})], with no support constraints in this counting upper.

Enforce distinctness within each group by the exact partition-lattice Mobius identity on its labelled variables. A partition block imposes equality within that block and has coefficient (-1)^{|B|-1}(|B|-1)!; the sum of the absolute coefficients over partitions of k_g labels is k_g!, by permutation cycle counts. Over all groups this introduces at most exp(O(L^{9/10}H)) total absolute weight. The old q_0/k_g/parity weight remains that of the original distinct-pattern expansion, even for collision terms in this identity. On merging equal variables, the new prime variable has exponent a equal to the sum of its former positive exponents. We neither assume its character power remains nonprincipal nor need such an assumption below.

Split every prime variable into dyadic intervals intersecting its prescribed physical band, keeping only boxes potentially meeting the smooth product interval x<=u<=2x, before the partition expansion. The total number of boxes is at most O(L)^{O(L^{9/10}+H)}=x^{o(1)}. After an equality merge, intersect the corresponding dyadic intervals; discard empty intersections. For any remaining term, writing P_i for its original dyadic scales and a_i for the respective exponents (merged ones use the same scale), the product of scales satisfies
\[
                          \prod_i P_i^{a_i}=x^{1+o(1)} ,
\]
since the box has met the original product interval and changing every variable within its dyad costs at most 2^{sum a_i}=exp(O(L^{9/10}+H))=x^{o(1)}. For an equality term that cannot meet the product interval, it may still be included with its exact smooth cutoff; its contribution is zero. The containing box property remains valid.

Separate the smooth product weight by Mellin inversion of Psi, with its argument all actual prime variables, and truncate t at a sufficiently large fixed polynomial height in x. The omitted tail is arbitrarily power-small by smoothness: the crude unweighted product counts per retained box are <=prod P_i^{a_i}=x^{1+o(1)}, and all pattern, partition and dyadic costs are x^{o(1)}. For each exponent-one variable the standard shifted GRH prime-sum bound, as in R28/R73, is
\[
       \sum_{p\in I_i}\chi(p)p^{it}
                        \ll_\epsilon P_i^{1/2+\epsilon} L^C
\]
uniformly on these (possibly small, down to polylogarithmic) physical prime intervals. The twist is included before Perron; the log conductor/height factor is polynomial in L, not |t|. Imprimitive characters are permitted by excluding their extra primes dividing M; there are O(L) such primes, and the smallest palette is >=L^20, so this does not spoil the bound. For an exponent a_i>=2 use simply
\[
            \left|\sum_{p\in I_i}\chi(p)^{a_i}p^{ia_i t}\right|
                           \le O(P_i)\le O(P_i^{a_i/2}).
\]
This expressly includes the case chi^{a_i} principal. Consequently the product of all prime sums in a retained Mellin term is <=x^{1/2+epsilon+o(1)}. The factors L^C once per physical variable and the harmless constants O(1) accumulate to exp(O(L^{9/10}H))=x^{o(1)}. Multiplying by the exact pattern constants, partition Möbius cost, dyad count and the bounded Mellin integral proves (5). No group part of weight x exp(-c L^{3/5}) has been discarded: such an absolute tail by itself would not suffice for a relative polynomial pin. This all-slot argument includes the arbitrarily large-but-legal group products in the physical support, including powers and parity.

### 5.2 Uniform principal correction from the actual harmonic laws

For every palette prime p we have the actual candidate upper
\[
                        \sum_{u:p|u} a_x(u)\ll X_A/p.         (6)
\]
For p outside the palette the left side is exactly zero. To prove (6) use the normalized harmonic product representation of §04: ordinary ordered slots are independent with law 1/(q V_{Q,j}) and V_{Q,j} bounded above and below. The probability that p appears in its ordinary band is at most r_0/(p V_{Q,j})=O(1/p), by a union bound over that fixed number of slots. For a group prime p, its one-group harmonic occurrence probability is O(1/p) as well: separate the independent Euler product for all other primes, sum powers of p to 1/(p-1), and use the marking derivative formula. Its numerator is at most
\[
 \frac{Z_{g,\ne p}(q_0)}{V_g(p-1)}
 \left(1+q_0\sum_{r\in\mathcal P_g,\ r\ne p}
                          \frac1{r-1+q_0}\right)=O(1/p),
\]
and the group harmonic normalization H_g>=1. These are the actual marked group laws, not an assumption about supported u after localization.

For each ordinary-slot occurrence event choose a different top-band slot to remain unconditioned; this is possible also if p belongs to Q_0 because r_0>=2. For group-p events retain any original top-band slot. Conditional on every other variable and on this occurrence event, the remaining slot must fall in a log interval of length log 2 in its polynomial-height band. Its harmonic mass is O(1/L) uniformly by ordinary PNT, exactly as the original mass proof. The same is true if the odd parity constraint is retained; for this upper it can be dropped. The normalized harmonic expectation representing X_A has U Psi(U/x) bounded by O(x) on its support. Combining the O(1/p) occurrence and O(1/L) localization gives O(x H_Q H_P/(pL))=O(X_A/p), proving (6).

Character orthogonality now gives for **every** reduced class c mod M, uniformly at polynomial M,
\[
 \sum_{u\equiv c\bmod M}a_x(u)
     =\frac{X_A}{\phi(M)}
        +O\left(\frac{X_A}{\phi(M)}L^{-19}
                 +x^{1/2+\epsilon+o(1)}\right).             (7)
\]
Indeed the principal correction is at most X_A/phi(M) times sum_{p|M,p>=L^20}O(1/p)<<L^{-19}; the number of such primes is at most O_C(L/H). The nonprincipal average costs at most the uniform bound (5), since there are phi(M) characters and the coefficient 1/phi(M). Prime-power moduli are allowed. Formula (7) gives genuine relative control of each actual unit CRT class below the half boundary by a fixed margin; it is an A-only distribution input, not distribution on the true Qprime subpopulation.

### 5.3 Aggregate genuine rare opposite pins and the enlarged initial-bin comparison

One may therefore rerun §§2–3 with the actual **full A** as the base objects, rather than the single-free-slot progression. In addition retain any nonnegative weights lambda_d<=1 on six-unit d<=x^theta, coprime to the fixed class, whose prime factors exceed Y and whose harmonic mass
\[
                 W_d=\sum_d\lambda_d/\phi(d)=x^{-o(1)}
\]
has subpower lower. This includes much rarer actual source products than the inverse-log products of R75, when their support has this size and height; no well-factorability assumption is needed for (7). Restrict to the actual opposite pin d|P. If a prospective positive prime pin n|Q shares a prime with d it is impossible, since Q-P=2 and these are six-units. Sum only the compatible (d,n) pairs, or omit incompatible n in a positive upper. At p|d the m-rough root is automatically passed, since Q=2 mod p and n is a unit; removing these rare large primes from the Euler product has uniform 1+o(1) effect. The actual P-rough bad primes are disjoint from d by hypothesis. At n, the exceptional lower-bin n^2 congruence is exactly as corrected in §3: its model conditional density is 1/n. All other bad roots in u are the exact two reduced classes -3/2 and -1/2 at p>3, distinct where both tests are imposed. The fixed class is retained throughout. Hence every CRT condition is an actual reduced class, possibly with prime powers, modulo the physical product of n,d,e and the fixed class (n or d overlaps in the allowed direction are handled as just described).

Use the imported block sieve with level e<=x^eta and at most 2^{omega(e)} class choices per e, at fixed b1,delta,gamma depths as in §2. Instead of summing the free-slot GRH errors, apply (7) directly. The nonprincipal remainder summed over d,n,e costs at most
\[
                   x^{1/2+\theta+v_0+\eta+\epsilon+o(1)},
\]
which is power-small compared with X_A W_d/(L log Y) provided theta+v0+eta<1/2 by a fixed margin. The principal error is at most O(X_A W_d L^{-17}) over each fixed logarithmic n-bin after summing 1/phi(n) and the Euler bound sum_{e<=x^eta} 2^{omega(e)}/phi(e)<<L²; if n is contained in e the ratio phi(n)/phi(ne)=1/n only improves this bound. The same budget applies to an unpinned n=1 candidate count. In particular **no inverse W_d factor** is charged for the principal correction, and the power margin dominates the nonprincipal error even for deeply rare W_d=x^{-o(1)}.

Thus the exact joint Euler rule of §§2–3, its ratio (1) and its signed ordinary rough-proxy replacement (3) hold with X_A there replaced by X_A W_d, in this genuine aggregated opposite-pin incidence, using the enlarged exponent condition theta+v0+eta<1/2. The n harmonic bin mass can be kept with its exact d-compatibility condition; it is asymptotically its unrestricted value since each d<=x^theta has at most O_{b1,theta}(1) prime divisors n>x^{b1}, whose reciprocal sum is power-small. For n=1 the same argument gives a positive rough-Q/rough-P *candidate* lower under those actual rare opposite pins, with the fixed factor from the chosen joint local sieve. The depth limitation max(gamma,delta) sufficiently small compared to eta remains necessary for the signed replacement. Consequently (7) improves the initial-bin range and treats the rare opposite source at its own relative scale, but still does not reach all unbalanced/near-balanced bins or prime-versus-proxy extraction, and does not promote candidates to true Qprime. It is a different component of the unresolved comparison, not a new twin main.
