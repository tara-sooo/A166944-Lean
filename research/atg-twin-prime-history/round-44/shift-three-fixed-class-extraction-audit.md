# Prime extraction at shift +3, with its preceding log-rough neighbor and a fixed cyclic class

R44 extraction-only audit of [OpenAI #011, Prime Predecessors with an Even Number of Prime Factors, September 17, 2026, §07](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/07-extraction.tex). We keep the **entire original actual candidate weight** and its parity projection, not a simplified external marker subset. The result below is conditional on the shift-adapted Type-II comparison from the other sections of that proof. It specifies why the extraction itself has a strictly positive main uniformly in the fixed cyclic prime M, and specifies the exact analytic inputs still needed. We do not invoke the printed shift +1 theorem as an automatic shift +3 result.

Use the original candidate \(a_x(u)=A(u)\Psi(u/x)\ge0\) of #011, with \(u\in[x,2x]\), \(X_A=\sum a_x(u)\), \(L=\log x\), \(H=\log L\), \(W=\exp(\sqrt L)\). The actual weights and their parity support are unchanged. In particular the mass and assignment data from the paper give \(X_A\asymp xH_QH_P/L\), \(X_A\gg xL^{-C_A}\), \(H_P\ge1\); all ordinary and group primes of a supported u exceed \(L^{20}\). The names \(H_Q,H_P\) in this notation are the original harmonic band masses, unrelated to the fixed modulus Q below.

Our new actual integers are
\[
               N=2u+3,\qquad p=N-2=2u+1.
\]
Let M be a fixed prime \(>3\), choose a residue a modulo M with \(a\not\equiv0,2,3\) (a primitive a may be required separately for R26), and set \(Q=6M,\ Q'=3M\). The actual class required for N is \(N\equiv1\bmod6,\ N\equiv a\bmod M\). On the odd support of u, \(N\equiv1\bmod4\) automatically, so the same class may be written modulo \(12M\) as in the parallel §06 audit. It is the single reduced class \(u\equiv2\bmod3,\ u\equiv (a-3)/2\bmod M\), modulo \(Q'\). Both N and p are units at Q, and \(\varphi(Q')=\varphi(Q)\). The exclusion \(a\ne3\) is essential for the congruence theorem on u. Fix a desired log-power roughness cutoff \(w=L^{c_w}\), and target the original prime atom on the same full parity weight:
\[
 \boxed{\quad
  \sum_{\substack{u:\ N=2u+3\ {\rm prime}\\
         N\equiv1(6),\ a(M),\ P^-(2u+1)>w\\2u\ {\rm squarefree}}}
      a_x(u)\,\Lambda_w(2u+1)
                  \ \ge\ c_A\,\frac{X_A}{\varphi(Q)L}.
 \quad}                                                        \tag{1}
\]
Here \(\Lambda_w(t)=V(w)^{-1}{\bf1}_{P^-(t)>w}\), with \(V(y)=\prod_{\ell\le y}(1-1/\ell)\). The constant \(c_A>0\) can be chosen independently of M, after the fixed geometry has been chosen. The threshold for x can depend on M and all fixed parameters. The squarefree condition may be dropped if it is not needed.

## 1. Explicit inputs for this conditional conclusion

We need the following two analytic statements; they are not deduced in this extraction note.

1. **Unit-class distribution of the same actual candidate.** For every fixed \(\vartheta<1/2\) and prescribed log saving \(D\), the aggregate error in
\(\sum_{u\equiv c\ (d)}a_x(u)=X_A/\varphi(d)+r(d,c)\)
on odd squarefree moduli \(d\le x^\vartheta\), reduced classes c, is small enough even with a weight \(\tau(d)\max_c\). The precise sufficient bound is \(O(xL^{-D}+X_A L^{-17})\). It is the weighted maximum-class version of the original congruence-distribution step, as isolated in the log-rough extension R42. The fixed modulus Q' is handled by CRT and its fixed size costs only in the threshold. This theorem concerns A(u), not a fictitious factorization of N; the shift changes only the unit residues to be selected. If some modification of the original distribution argument fails, (1) is not established by this note.

2. **Adapted Type-II statement.** The full original test-variation replacement on \(rs=2u+3\) with weight \(a_x(u)\) holds at any prescribed inverse-log saving on the ordinary factor ranges, for a sequence of rough support and the required character-Mellin discrepancy on one factor, and bounded companion coefficient on the other. This has to be justified for shift +3 by its own physical proof; the printed statement with \(rs=2u+1\) is not sufficient. Here the rough factors' proxy lemma, ordinary block-sieve input and density integral/upper of the printed §07 can be used as the same external estimates. Their ambient factor scales differ only by fixed constant endpoint changes.

The parallel R44 notes PARITY_PLUS3_FIXED_CLASS_CONGRUENCE_MODEL and shift-three-type-ii-and-logrough-gate give these two respective adapted inputs (the latter uses the separate §03 shifted-correlation audit); their stated conclusions match exactly the hypotheses here. The present extraction proof does not replace their independent verification.

A fixed unit class on N and a polylogarithmic modulus restriction \(d\mid N-2\), involving only odd primes outside Q', can be inserted into this adapted Type-II statement by ordinary character orthogonality on the **product** \(rs\). The two predicates specify unit classes of rs modulo Q' and d, so they separate into products of characters of r and s, each expansion with coefficient absolute sum one. Increasing the required discrepancy exponent for the actual proxy difference by a fixed amount to cover the moduli \(Q'd\le L^{C}\) is legitimate; choose its proxy precision only afterwards. A fixed degree log-rough polynomial in \(N-2\) is handled by summing these twists with a larger fixed Type-II saving. This gives a masked **one-factor replacement**, once the adapted shift +3 Type-II is available; it does not supply that adapted statement.

## 2. Common local products and the initial positive sieve

For simplicity exclude the class primes from every variable sieve polynomial; the actual class already passes them. Define
\[
 \begin{split}
 V_{1,Q}(z)&=\prod_{\substack{5\le\ell\le z\\
                               \ell\ {\rm prime},\ \ell\nmid M}}
                              (1-1/(\ell-1)),\\
 K_Q(w)&=\prod_{\substack{5\le\ell\le w\\
                               \ell\ {\rm prime},\ \ell\nmid M}}
                              (1-1/(\ell-2)).
 \end{split}
\]
In the unit model for u at a prime \(\ell\ge5,\ \ell\nmid M\), the bad residue for N is \(u=-3/2\) and that for p is \(u=-1/2\). They are distinct units. Their union has density \(2/(\ell-1)\) at \(\ell\le w\); the density for N alone is \(1/(\ell-1)\). Thus if \(z>w\), the **joint** survival product is exactly \(V_{1,Q}(z)K_Q(w)\). There is no bad class at 2,3 or M because of the fixed N class. In particular removing the prime 3 from the original shift +1 product changes an actual constant; it must not be kept as a false bad unit at shift +3.

In the notation \(\mathfrak S\) of the original §07, Mertens gives for fixed M
\[
 V_{1,Q}(z)\sim\mathfrak S_Q\,V(z),\qquad
       \mathfrak S_Q=\frac{2\mathfrak S}{1-1/(M-1)}.
\]
The constants \(\mathfrak S_Q\) have an absolute positive lower and upper, uniformly in M. Likewise \(K_Q(w)\asymp1/\log w\) and
\[
                           V(w)^{-1}K_Q(w)\asymp1             \tag{2}
\]
with absolute constants once w exceeds M. These follow by the convergent ratios of the Euler products (including the fixed factors at 2 and 3); deleting the one prime M costs a bounded factor. The asymptotic thresholds can depend on M.

Let \(z=x^{b_1}\) with small fixed \(b_1\). The same block-sieve lower as the original §07 applies to the union of these bad unit residues on the reduced class of u modulo Q', starting with the base weight \(X_A/\varphi(Q)\). At \(\ell\le w\) the density bound is at most \(1/2\), and the log-block harmonic bound is uniform. A divisor of these bad events expands into at most \(2^{\omega(d)}=\tau(d)\) reduced classes; this is why the weighted distribution input of §1 is required. Use the original choice \(h=2\lfloor1/(40b_1)\rfloor\) and \(b_1(4h+2)\le1/5+2b_1<\vartheta\). The fixed Q' in the modulus is harmless with this strict margin. The remainder is \(o_M(X_A/(\varphi(Q)L\log w))\) by the assumed arbitrary log savings and known lower on \(X_A\). We obtain
\[
  \sum_{\substack{{\rm class},\ P^-(N)>z\\P^-(p)>w}}a_x(u)
   \ge \frac{\mathfrak S_Q X_A K_Q(w)}{\varphi(Q)L}
       \left\{\frac{e^{-\gamma_E}}{b_1}
                  (1-O(e^{-c/b_1}))+o_M(1)\right\}.           \tag{3}
\]
All block-sieve constants in the displayed relative bound can be taken independent of M, because deleting its class prime weakens the conditions and the two density hypotheses are unchanged.

## 3. Removing unbalanced composite N

Fix \(0<\kappa<1/50\) and use the original proxy ranges for a least prime factor r of N in a finite bin \((x^\gamma,x^{\gamma'}]\subset(z,x^{1/2-\kappa}]\). Denote its complementary factor by s, so \(rs=N=2u+3\). Adjustment of shift changes only \(O(1/L)\) endpoint errors in \(\log s/L=1-\log r/L+O(1/L)\); the same density integrals and proxy bounds apply.

Use a nonnegative upper polynomial \(U_p\ge{\bf1}_{P^-(p)>w}\) on the small primes \(\ell\ge5\) outside M, ignoring class primes which always pass. Construct it with a fixed sufficiently large even starting depth and the usual log-half blocks, with growing even degrees down the blocks. Its support is a fixed log power (depending on \(c_w\) and its depth), coefficients are bounded, and for any of the unit-model conditional bad densities \(0\) or \(1/(\ell-2)\), its expectation is at most \(1+\eta\) times the exact survival, for a prescribed fixed \(\eta>0\). This is the explicit upper-block argument of the previous log-rough transfer note: bounded Mertens mass per block, survival bounded below per block, and summable factorial gaps. Omitting a class prime has no effect on those uniform estimates.

Apply the adapted Type-II of §1 with the two masks just described to replace the roughness test of s by its original proxy \(B_\gamma(s)\). After expansion, all its errors are \(o_M(X_A K_Q(w)/(\varphi(Q)L))\) by choosing fixed log savings large enough. No claim is made at a positive fixed-power neighbor cutoff.

The actual conditional small-prime sum on the r-bin satisfies
\[
 \begin{split}
 &\sum_{\substack{x^\gamma<r\le x^{\gamma'}\\r\ {\rm prime}}}
        \sum_{\substack{r\mid N,\ {\rm class}\\ P^-(N)>W}}
                          a_x(u) U_p(p)\\
 &\qquad\le
  \frac{X_A}{\varphi(Q)} V_{1,Q}(W)K_Q(w)
           \{(1+\eta)\log(\gamma'/\gamma)+o_M(1)\}.           \tag{4}
 \end{split}
\]
To verify (4), r exceeds W, w and the fixed class primes for large x. Use the original upper polynomial for W-roughness of N with growing depth \(O(H^2)\) (equivalently the original \(O((\log L)^2)\)), and multiply by \(U_p\). Each active modulus is \(Q' r d\), \(d\) drawn from the union of \(W^{O(H^2)}=x^{o(1)}\) small-prime support and the log-power p mask; this lies in \(x^{1/2-\kappa+o(1)}<x^{1/2-\kappa/2}\). The prime r is its unique variable prime exceeding W. At a common small-prime pin the two possible N and p bad residues are incompatible and the term is zero; otherwise the allocation of bad class types contributes at most \(\tau(d)\) multiplicity. Thus the weighted congruence error bounds the entire summed remainder over r and small moduli. The main is the reduced class weight \(X_A/\{\varphi(Q)(r-1)\}\) times the independent unit-class model of these two small tests. In that model replacing the growing-depth upper W polynomial by the exact W indicator costs negligible error even after multiplying the fixed-log-power supremum of \(U_p\). Given the W indicator, the bad class of p at \(\ell\le w\) has density \(1/(\ell-2)\), for all these primes outside Q. This gives its model expectation at most \((1+\eta)K_Q(w)\). Finally sum \(1/(r-1)\) over the bin by PNT. All steps are independent of the sign +3 except for the already specified true unit roots.

Since \(B_\gamma(s)\) is at most
\(\{\sup_{\gamma\le v\le\gamma'}D_\gamma(1-v)+o(1)\}/(L V(W))\)
on these factor ranges, where \(D_\gamma\) is the imported original proxy density, (4) bounds the unbalanced loss after replacement. Sum a sufficiently fine fixed mesh exactly as in the original extraction integral, with
\[
 \sum_{\rm bins}\sup_{\gamma\le v\le\gamma'}D_\gamma(1-v)
                     \log(\gamma'/\gamma)
                 \le D_{b_1}(1)-1+1/10 .
\]
The unbalanced loss is at most
\[
 \frac{\mathfrak S_Q X_A K_Q(w)}{\varphi(Q)L}
            \{(1+\eta)(D_{b_1}(1)-1+1/10)+o_M(1)\}.          \tag{5}
\]
Here the quotient \(V_{1,Q}(W)/V(W)\) tends to the **same** \(\mathfrak S_Q\) as in (3). No extra class or neighbor factor has been inferred merely by comparing marginal densities.

Using the original imported bound
\(D_b(1)\le e^{-\gamma_E}/b\,(1+O(e^{-c/b}))\), choose \(b_1\) small so its errors together with the relative error of (3) cost, in the bracket, at most \(1/10\). Then choose the fixed log-rough upper depth so \(\eta(D_{b_1}(1)+1)<1/10\). Subtracting (5) from (3) leaves, for all large x with M fixed, at least
\[
            \frac{\mathfrak S_Q X_A K_Q(w)}
                                      {2\varphi(Q)L}          \tag{6}
\]
on prime N or on composites with least prime factor \(>x^{1/2-\kappa}\), still in the same class and with the actual p log-rough condition. This positive constant is uniform in M after the local products have been retained. It does not yet subtract the balanced semiprimes.

## 4. Balanced positive boxes with the true neighboring roughness and class

We give the box bound separately, since otherwise a loss \(1/\varphi(Q)\) or \(K_Q(w)\) in the main would incorrectly invalidate the positive margin.

Use the **same** assignment and mask majorant of original #011 §07. Fix one of its micro-slot and group-mark assignments with product \(D_1\), coefficient \(\lambda\), and one random mask. The bounds supplied by the original geometry are
\[
 D_1\le x^{1/20},\quad
 \sum\lambda/D_1\ll H_Q,\quad\sum\lambda\ll x^{1/20}H_Q,
                  \quad \sum\lambda D_1\ll x^{1/10}H_Q.
\]
The primes dividing \(D_1\) are at least \(L^{20}\), coprime to Q' for sufficiently large x, and their total reciprocal sum is \(o(1)\). The fixed small micro cutoff \(\theta_0\) is that of the original assignment choice, \(10\theta_0\le1/20\). All non-group primes up to \(x^{\theta_0}\) outside \(D_1\) are banned. Every group prime is \(<W\) and \(>w\) for large x, unchanged from the original geometry.

In a balanced box with factor side lengths \(M_1,M_2\ll x^{0.54}\), \(M_1M_2\asymp x\), the true product \(rs=N\) now satisfies
\[
            rs=3\pmod{D_1},\qquad
            rs=c_Q\pmod{Q'},
\]
where \(c_Q\) is the fixed unit N residue (1 modulo 3 and a modulo M). Since D1 and Q' are coprime, these fix one product unit class modulo \(D_1 Q'\). The first congruence really follows from \(D_1\mid u\) in the shift +3 graph, not the old product 1. The number of possible residue pairs modulo \(D_1Q'\), including repeated prime powers of \(D_1\), is exactly \(\varphi(D_1Q')\). Thus its base density is
\[
            \frac{\varphi(D_1Q')}{(D_1Q')^2}
                 \le\frac{1}{D_1\varphi(Q)}.                 \tag{7}
\]
Dropping the oddness constraint for this upper count is harmless; it costs no needed class factor.

For each prime \(\ell\nmid D_1Q'\), \(\ell\ge5\), the old box bad conditions are product 0 (if \(\ell\le W\)) and product 3 (if \(\ell\) is banned). They have respectively \(2\ell-1\) and \(\ell-1\) residue pairs, disjoint since 3 is a unit here. Thus their old local density, and all its uniform dimension bounds, are identical to the original product-1 count once the class prime 3 has been removed. At \(\ell\le w\), outside \(D_1Q'\), the prime is non-group and banned. The old survival count is \((\ell-1)(\ell-2)\). The new p bad condition, product 2, has \(\ell-1\) pairs disjoint from both old bad classes, and therefore conditional density exactly \(1/(\ell-2)\). At a prime of D1 the product is already 3 and p is a unit; its new bad condition is impossible. At 3 and M the fixed class makes both N and p units, so their restrictions have already been paid. This accounts for both the shift changes and every fixed-class local factor.

For the positive box estimate with the original \(U_p(p)\), split the old exclusions into low primes up to w and high primes above w to \(x^{\theta_0}\). Use an upper block polynomial \(U_{\rm low}\) on the old low exclusions with growing depth \(O(H^2)\), and the original fixed-depth \(h=2\) upper polynomial \(U_{\rm high}\) on the others. Their product times \(U_p\) is nonnegative and majorizes the wanted count with \(U_p\). In the independent CRT model, \(U_{\rm high}\) is independent of the two low polynomials. Replacing \(U_{\rm low}\) in the expectation by its exact old low indicator incurs negligible factorial gap even after multiplying by the fixed-log-power supremum of \(U_p\). Conditionally the neighbor expectation is at most \(2K_Q(w)\) times the correction for primes of \(D_1\) below w; that correction is \(\prod_{\ell\mid D_1}(1-1/(\ell-2))^{-1}=1+o(1)\) (using only applicable odd primes). The bound is uniform in M, and in the chosen large fixed depth of \(U_p\).

The CRT lattice rounding can be retained exactly as in the original box estimate. Put \(B_0=D_1Q'\), and for an expanded squarefree sieve divisor d over other primes the number of allowed residue pairs is at most \(\varphi(B_0)d\tau(d)^C\) with fixed C. This is the same root-count bound as before; overlapping factors assigned to the two distinct low predicates either give zero or a bounded divisor-function multiplicity. Each residue pair contributes the ordinary rectangular lattice count with error \(O(1+(M_1+M_2)/(B_0d))\). Hence the remainder is bounded by
\[
               \ll \tau(d)^C\{M_1+M_2+B_0 d\}.
\]
The total divisor level is \(D'=x^{10\theta_0+o(1)}\), since the two low polynomial levels are \(x^{o(1)}\). Summing the fixed divisor moments and then the original assignment weights costs at most
\[
  \ll L^C H_Q\{
       x^{1/20}(M_1+M_2)D'+Q' x^{1/10}(D')^2\}
        = o_M\!\left(X_A V(W)^2 K_Q(w)/\varphi(Q)\right).
\]
Indeed the two powers of x are at most \(0.64+o(1)\) and \(0.20+o(1)\), respectively, while the target has order \(x H_Q H_P/(L^2\log w\,\varphi(Q))\), with \(H_P\ge1\). The class is fixed before taking x large; no relative uniform error in growing M is claimed.

The old high/low product main is bounded by the same original comparison \(V(W)^2V(x^{\theta_0})H_P\) after mask averaging, with the standard pinned factor \(\prod_{\ell\mid D_1}(1-1/\ell)^{-3}\), bounded absolutely. The additional class-prime correction \(\prod_{\ell\mid Q'}(1-1/\ell)^{-3}\) is also bounded independently of M. The extra neighboring survival factor is \(O(K_Q(w))\) by the preceding conditional low calculation. Multiply by (7) and sum \(\lambda/D_1\ll H_Q\); the original mass formula \(X_A\asymp xH_QH_P/L\) then gives
\[
   \sum_{\substack{\rm box,\ rs=N,\ class\\
                        P^-(r),P^-(s)>W}}a_x(u)U_p(p)
       \ll C_{\rm box}'\frac{X_A}{\varphi(Q)}
                                      V(W)^2 K_Q(w).          \tag{8}
\]
The constant \(C_{\rm box}'\) depends on the fixed geometry, not on M, \(\kappa,b_1\), or the eventual proxy precision and sufficiently large fixed p-mask depth. Thresholds may depend on all those fixed choices. In particular the principal class scale in (8) has been verified by the **actual** base congruence, not by multiplying an unconditioned box by an assumed independent class fraction.

Every composite left after (6) has exactly two prime factors, both in the usual \(x^{1/2\pm2\kappa}\) balanced range. Ordered prime pairs cover it at least once. With the nonnegative \(U_p\) and the fixed class inserted, adapt the two successive Type-II proxy replacements exactly as in original §07. The errors are negligible at the target scale by §1. The prime proxies are both bounded by \(C_{\rm pr}/(LV(W))\). Summing (8) over \(O(\kappa L+1)\) actual dyadic boxes yields the balanced removal bound
\[
       C_{\rm bal}'(\kappa+1/L)
                    \frac{X_A K_Q(w)}{\varphi(Q)L}
          +o_M\!\left(X_A K_Q(w)/(\varphi(Q)L)\right).         \tag{9}
\]
The constant \(C_{\rm bal}'\) is fixed before \(\kappa,b_1\) and is independent of M.

## 5. Choice of constants, and exactly what is proved

The order of choices is essential. Fix the original weight geometry and micro-band choices first; they determine the absolute box constant of (8),(9). Write \(s_{\min}>0\) for the uniform lower of \(\mathfrak S_Q\). Choose \(\kappa<1/50\) so that \(C_{\rm bal}'\kappa<s_{\min}/8\). Then choose \(b_1\) small enough for the original sieve level and the strict residual in (6), choose the fine fixed bin mesh, and choose the log-rough neighbor polynomial depth so that its relative error \(\eta\) costs less than the stated fraction of the presieve/subtraction margin. These choices need not depend on M. The fixed class modulus M can be chosen as large as desired after them. The arbitrary congruence/Type-II log savings and the required character-Mellin discrepancy, with the fixed class and small-mask twist accounted for, are then chosen; only after that do we choose the proxy precision. All X-thresholds occur afterwards.

Subtract (9) from (6), using the uniform \(\mathfrak S_Q\) lower. This leaves at least a fixed positive multiple of \(X_A K_Q(w)/(\varphi(Q)L)\) on actual N prime with its actual preceding neighbor p w-rough and in the fixed class. The full original A(u) parity weight remains present. The squarefree loss in the original weight lemma (see [§04 weights, Lemma wt:squarefree](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex)) is quantitatively \(O(X_A H L^{-19})\), hence negligible even against this smaller scale for fixed M. By the actual parity support of A, the retained squarefree values have even \(\Omega(2u)\) as required. Finally multiply by \(V(w)^{-1}\), using (2), to obtain (1). For example after threshold losses one may retain an unnormalized coefficient at least \(s_{\min}/4\); multiplying it by a fixed positive uniform lower for \(V(w)^{-1}K_Q(w)\) furnishes a constant \(c_A>0\) independent of M.

An optional separate omission note treats the true neighboring mask in each actual factor test at fixed-relative accuracy. It is not needed for this upper-sandwich extraction, which uses the upper polynomial directly.

Thus if the modified Type-II and required unit-class estimates of §1 are valid, the **whole original A(u) weight**, with its parity and full finite factorization geometry, has a positive actual \(2u+3\)-prime model atom of exactly the required scale; no substitute partial-profile weight was used in this extraction. This is the atom to which the R26 cyclic omission comparison can apply, once its own relative weighted estimate for this full A has been verified. The preceding log-rough condition is a model condition, not a second true prime. In particular even this positive atom does not itself establish any actual p-prime lower or new twin.

We have not verified the shift +3 Type-II proof here; its fixed-shift arithmetic and group coefficient constraints remain external inputs to this extraction audit. No printed shift +1 primality theorem has been invoked at shift +3 without those modifications.
