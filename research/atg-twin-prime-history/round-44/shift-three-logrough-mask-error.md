# Optional fixed-relative neighboring-mask omission in the adapted extraction

Supplement to shift-three-fixed-class-extraction-audit.md. In the notation of that note, \(N=2u+3\), \(p=2u+1\), \(Q=6M\), \(Q'=3M\), and the true root class, full weight, and fixed log-rough cutoff w are unchanged. This is optional: the main extraction uses only its nonnegative upper polynomial in subtracting composites. The following is a separate positive omission estimate for its actual factor tests, with the same fixed geometry and sieve cutoff margins.

The main proof needs only the **upper** polynomial \(U_p\) in all composite subtractions; it does not need arbitrary inverse-log error for Type-II with the exact neighboring rough mask. For completeness, the actual weighted positive omission can also be bounded at each of the relevant extraction sums if one wishes to formulate an exact-mask replacement with a fixed-small error. In this supplementary argument let \(I_p={\bf1}_{P^-(p)>w}\), and choose the fixed starting block depth K large. The same positive gap-set bound as in R26, for \(U_p-I_p\), is a sum over nonempty collections S of gap blocks: each term fixes a positive squarefree p-divisor d in those blocks, requires exact neighboring avoidance in the other blocks, and has multiplicity at most \(|S|\). All \(d\) are at a fixed log-power level after K is fixed. Each block has bounded reciprocal prime mass; the sum of its \(r_j=2(K+j)+1\) distinct positive pins with their harmonic weights and a local factor \(\prod_{\ell\mid d}(1+C/\ell)\) is at most \(C_0^{r_j}/r_j!\). Dropping the exact avoidance in a gap block costs only a bounded factor relative to \(K_Q(w)\). Summing over gap collections therefore costs \(\ll\exp(\sum_j b_j)\sum_j b_j\), \(b_j=C_1^{r_j}/r_j!\), which is arbitrarily small as the fixed K increases. This is a positive **fixed-relative** omission bound, not a signed cancellation of arbitrary mask errors.

For the one-variable count, use the exact full candidate's ordered ordinary-slot sum and its complete nonnegative group factor, dropping parity only for this upper error. Fix all but the designated ordinary prime \(q\) in the highest fixed positive-power band. Then \(u=V_0q\) on its actual interval, and \(x/V_0\) is a fixed positive-power scale on nonempty support. The class on N and the gap pin \(d\mid p=2V_0q+1\) give one reduced q progression modulo Qd (if \(d\) and \(V_0\) share a prime the pin is impossible); the mod 2 condition is already automatic. For primes outside class and pins the forbidden affine roots for q itself, \(N=2V_0q+3\), and \(p=2V_0q+1\) are distinct when tested, except for the fixed 2,3 primes and primes dividing \(V_0\), already harmless or paid as in the original upper sieve. All factors of \(V_0\) exceed \(L^{20}\), giving a uniformly bounded, indeed \(1+o(1)\), extra product on that set. Ordinary upper sieving in the true progression, with cutoff a sufficiently small fixed power of its free length, counts the q prime and the desired N roughness, and retains exact p avoidance in all the non-gap blocks. For N rough to a fixed positive power \(x^{b_1}\) it is enough to impose that N test up to the smaller sieve cutoff. It contributes \(O(1/L)\), as does q primality. For N W-rough it contributes \(O(V(W))\), while q primality still contributes \(O(1/L)\).

Thus the pin bound before summing other slots is at most a constant times
\[
 \frac{x}{V_0d\varphi(Q)L}\,F(d)B_N
             \prod_{\ell\ {\rm in\ non\!-\!gap\ blocks}}
                           (1-1/\ell),\quad
 F(d)=\prod_{\ell\mid d}(1+C/\ell),
\]
where \(B_N=1/L\) or \(V(W)\) as above. The two primes/forms upper count is an elementary dimension-at-most-three sieve; at a pin prime any additionally removed unit condition costs at most F(d). The whole candidate's remaining ordinary and group reciprocal weight has its original factor \(O(H_QH_P)\); fixed normalization of the selected slot costs only a constant. By the original mass formula and factorial gap summation, for arbitrary fixed \(\eta'>0\), choosing K sufficiently large gives
\[
 \begin{split}
 &\sum_{\substack{\rm class\\P^-(N)>x^{b_1}}}
                    a_x(u)(U_p-I_p)(p)
                 \ll \eta'\frac{X_A K_Q(w)}{\varphi(Q)L},\\
 &\sum_{\substack{\rm class\\P^-(N)>W}}
                    a_x(u)(U_p-I_p)(p)
                 \ll \eta'\frac{X_A V(W)K_Q(w)}{\varphi(Q)} .
 \end{split}                                                   \tag{9a}
\]
Here and in the box error below a fixed power loss in b1 or the original geometry is permitted in the constant; \(\eta'\) can absorb it after b1 has been fixed.

For an unbalanced factor test with a true prime factor \(r\ge x^{b_1}\) and \(I_\gamma(s)\), the product N is itself \(x^{b_1}\)-rough, and the number of such prime divisors r of one N is \(O(1/b_1)\). So the first of (9a) bounds its gap error up to this fixed factor. With \(B_\gamma(s)\) instead, N is W-rough and the proxy is at most a fixed \(C_{b_1}/(L V(W))\); the second bound in (9a) gives the same prime-natural error. For a balanced test with one true prime and one prime proxy, the prime multiplicity in the balanced bin is bounded by an absolute constant (its factor exponent is bounded away from zero), the product is W-rough, and the proxy contributes \(C_{\rm pr}/(L V(W))\); the same second estimate applies. Two balanced proxies do not have this bounded prime-divisor multiplicity, and need the positive box calculation below.

For a balanced box with both factors W-rough, impose each gap pin \(d\mid p\) directly in the residue-box proof of §4: impose product 2 modulo d in addition to product 3 modulo \(D_1\) and the fixed class modulo Q'. An overlap with \(D_1\) is impossible; all active d primes are outside Q'. The base product class is reduced and has density at most \(1/(D_1d\varphi(Q))\). At each such pin the old product-0 and product-3 restrictions are already passed, with a removed local correction at most \(F(d)\). At every unpinned low prime in a non-gap block the third forbidden root of the product is 2, disjoint from the two old ones. The ordinary combined upper sieve on the box gives exactly the old two-rough product times \(K_Q(w)\) with the gap blocks removed. Its densities stay uniformly bounded away from one (at the smallest active prime 5 there are at most \(4\ell-3\) forbidden pairs). The fixed log-power pin d only multiplies the old CRT remainder by log powers; summing all its gap terms and the actual assignment weights retains the strict power margin of §4. The base \(1/d\), the factor \(F(d)\), and the removed-block products are paid by the same factorial sum. Thus on each box
\[
  \sum_{\substack{\rm box,\ rs=N,\ class\\
                      P^-(r),P^-(s)>W}}
      a_x(u)(U_p-I_p)(p)
          \ll\eta'\frac{X_A}{\varphi(Q)}V(W)^2K_Q(w)
                 +o_M(X_A V(W)^2K_Q(w)/\varphi(Q)).
\]
After multiplying both prime proxy bounds and summing \(O(\kappa L+1)\) boxes, the gap error is at most \(\ll\eta'(\kappa+1/L)X_AK_Q(w)/(\varphi(Q)L)+o_M(X_AK_Q(w)/(\varphi(Q)L))\). Thus every actual test in the two balanced replacements also has a fixed-relative mask error, without a pointwise statement on arbitrary unrelated signed Type-II coefficients. One can use these bounds if one wants the replacements with the true mask itself; choose their small fixed accuracy after \(\kappa,b_1\), before increasing the finite polynomial log-level and the Type-II accuracy. No exact-mask arbitrary-log-precision assertion is necessary. The simpler upper-sandwich extraction of §§3--4 already avoids this additional step.

