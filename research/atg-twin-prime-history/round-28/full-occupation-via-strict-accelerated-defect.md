# Full actual occupation from a strict accelerated-column margin

Paper sequel to R28's [accelerated far occupation](accelerated-far-occupation.md) and Round 26's exact column/source formula. It strengthens their logarithmic absolute error to a strict **relative upper margin** plus arbitrarily small positive additive defect in the accelerated column. The distinction matters: it permits the untruncated actual near-run occupation to be paid. We retain the external R21 rare-tag input, hence the external stated Hughes theorem, and do not independently prove it. No twin infinitude is assumed or proved.

Write \(D(p)=p-2e(p)\), \(K(p,q)=v_q(D(p))\log q/\log D(p)\) with zero rows on the true terminal set E, and \(w(q)=1/q\) for primes \(q>3\). Let \(\rho\) be the limiting actual visit measure of Round 25. Put \(U=\log Y\). We prove, for a fixed \(r>0\),
\[
 \boxed{\quad \sum_{Y\le q<2Y}|\rho(q)-1/q|\ll U^{-1-r},
 \qquad \sum_{q\ge Y}|\rho(q)-1/q|\ll U^{-r}.\quad}              \tag{1}
\]
In particular actual total occupation on \([Y,Y^A]\), for any fixed \(A>1\), is \(\log A+O_A(U^{-r})\). This is an untruncated first moment, not just distributional convergence of a trajectory count. We give further consequences for the signed gap-two flux and the true terminal tail in §6.

The proof is a strengthening of the accelerated-kernel method, not a second-moment estimate for the limiting process with primes resampled. All path counting keeps the genuine factors of their original prime neighbors.

## 1. Three thresholds and two relative column bounds

Fix \(1/2<\alpha_1<1\) in the R21 rare-tag result and let \(\delta_1>0\) be a fixed relative saving supplied by it. Fix \(\kappa\in(\alpha_1,1)\). Choose \(\alpha\in(\kappa,1)\) sufficiently close to 1, set \(r=1-\alpha\), and require
\[
 0<r<\min(\delta_1,1-\alpha_1,\alpha-\kappa).
\]
For instance first fix \(\alpha_1,\delta_1,\kappa\), then choose r sufficiently small. All thresholds are subsequently fixed. We may decrease r further to be below the positive exponent \(\beta\) in the R26 negative-deficit estimate.

Call a real edge near if \(\log p-\log q\le(\log p)^\alpha\), and ultra-near if the same inequality holds with \(\kappa\) instead. Let \(K_U\) be its ultra-near part, \(K_M\) the near but not ultra-near part, and \(K_F\) the rest. Thus \(K_N=K_M+K_U,\ K=K_N+K_F\). The first two restrict to at most one actual child for each high parent, of exponent one. Put \(d(q)=(\log q)^{-r}\).

For each prescribed fixed \(J>0\), there are nonnegative exceptional measures \(e_M,e_0,e_1\) on primes with tails
\(\sum_{q\ge Y} e_i(q)=O_J(U^{-J})\), such that on all sufficiently high primes
\[
 \begin{split}
 (wK_M)(q)&\le(1+o(1))d(q)w(q)+e_M(q),\\
 (wK_F)(q)&\le[1-d(q)+o(d(q))]w(q)+e_0(q),\\
 ((d w)K_F)(q)&\le[(1+r)^{-1}+o(1)]d(q)w(q)+e_1(q).
 \end{split}                                                    \tag{2}
\]
The errors in the displayed coefficients tend uniformly to zero on the prime tail (the middle o-term is relative to d). The exceptional measures and coefficient constants may depend on J, which is fixed before the prime scales grow. In particular a fixed relative error not smaller than d in the second line would be inadequate.

Here is a detailed derivation. For any subset T of the prime dyad \([Y,2Y)\), set \(m_T=\sum_{q\in T}\log q/q=O(1)\). For parent dyads of scale \(X\ge Y\exp(C U^{\alpha_1})\), with fixed large C, every \(q\le2Y\) satisfies \(q\le X\exp(-(\log X)^{\alpha_1})\) (the function \(v-v^{\alpha_1}\) is increasing for large v). Split q at a fixed \(X^\theta\), \(0<\theta<1/2\). Ordinary BV below and the two-sided relative rare-tag comparison above give
\[
 M_T(X):=\sum_{X<p\le2X}\log p
                  \sum_{\substack{q\in T\\q\mid D(p)}}\log q
 = X m_T(1+O((\log X)^{-\delta_1'}+Y^{-1}))
                 +O_J(X(\log X)^{-J}),                           \tag{3}
\]
uniformly over all T, with some fixed \(\delta_1'>r\) (choose r below the stated rare-tag saving and absorb the bounded cutoff changes). The relative theorem can be used with weight \(\log q/\log(2Y)\le1\); multiplying back is paid by increasing the prescribed additive log saving. Below the BV threshold the true factor \(1/(q-1)\) in place of \(1/q\) changes the relative main by \(O(1/Y)\). We retain this term uniformly even for parent scales with \(\log X\) arbitrarily greater than Y; after integration it is power-small in Y, and hence smaller than every prescribed inverse-\(U\) error.

**Conversion to parent weights.** For \(k=0,1\), integrate (3) over actual dyad parameters \(X\) with the positive weight \(dX/[X^2(\log X)^{2+kr}]\). To upper-bound parents in \([P_0,P_1]\), use the enlarged integration interval \([P_0/2,P_1]\) (or to infinity if no upper bound). Each parent in the wanted interval receives its full integral over \(X\in[p/2,p)\), with factor
\[
 \int_{p/2}^{p}\frac{dX}{X^2(\log X)^{2+kr}}
       =\frac{1+O_r(1/\log p)}{p(\log p)^{2+kr}} .
\]
After multiplication by its \(\log p\) from \(M_T\), this is the desired \(d(p)^k w(p)\log q/\log D(p)\), up to a relative \(1+O(1/U)\) on the considered high strip. The inclusion of additional parents gives an upper, not an unquantified endpoint omission. The main becomes
\(m_T\int dv/v^{2+kr}\) over the indicated log-parent interval. The absolute error integrates to an arbitrary fixed inverse-log power. No partial-dyad version of Hughes's theorem is assumed.

The discarded prime-power multiplicities for far edges cost a power of Y, even on arbitrary T. From the BT estimate in Round 26's column note, for each q the extra weighted incoming terms from \(q^k\), \(k\ge2\), are \(O(\log\log(3q)/q^2)\): for parent scale \(X\) near \(q^k\) sum the dyads by BT with modulus \(q^k\), and above \(q^{2k}\) sum \(O(\log q/[q^k(\log X)^2])\). Summing these on the q-dyad costs \(O(\log\log Y/Y)\). The extra weight d is at most one. Primary near edges already have no repeated multiplicity.

For a primary near edge into the q-dyad, put \(v=\log p\). The inequalities \(v-\log q>v^\kappa\) and \(v-\log q\le v^\alpha\) imply
\[
 U+U^\kappa\ \le v\le U+U^\alpha+O(U^{2\alpha-1}+1).
\]
The enlargement of the parent dyad interval by \(\log2\) at its lower endpoint is harmless, and all the integration parameters are in the valid \(\alpha_1\) rare-tag range above. Its main integral for \(k=0\) is at most
\[
 m_T U^{\alpha-2}(1+O(U^{-r})),
\]
with relative transfer error \(O(U^{-\delta_1'})\). Because \(m_T U^{\alpha-2}=(1+O(1/U))\sum_{q\in T}d(q)w(q)\), this gives the first inequality of (2) in subset form plus an arbitrary additive error.

For a far edge into the q-dyad, \(v\ge U+U^\alpha\). The same valid transfer and the enlarged half-infinite integral from \(U+U^\alpha-\log2\) yield respectively
\[
 \begin{split}
 k=0:\ & m_T U^{-1}(1-U^{-r}+O(U^{-2r}+U^{-1})),\\
 k=1:\ & \frac{m_T U^{-1-r}}{1+r}(1+O(U^{-r})).
 \end{split}
\]
The relative transfer loss in the first is \(o(U^{-r})\), because \(\delta_1'>r\); this is the crucial negative far margin. The second gives a strictly smaller coefficient \(1/(1+r)\) than the unweighted near leading coefficient. The replacement of \(m_T/U\) and \(m_T/U^{1+r}\) by the corresponding w and d w masses costs relative \(O(1/U)\).

Each upper was obtained for every subset T with its own arbitrary uniform additive error. To obtain (2) take T to be the positive discrepancy set on the dyad, after choosing the fixed J and corresponding coefficient constants. This manufactures only the nonnegative error measure of the already proved inequality, not any changed arithmetic probabilities. Sum over successive q-dyads, using an additive power larger than \(J+1\), to get the indicated tail errors. This proves (2).

## 2. A fixed mixed near word followed by a far edge: a pointwise bound

Write \(\Delta=\alpha-\kappa>r\). For every fixed \(j\ge1\), consider any word of j real near edges, at least one of them ultra-near, followed by a real far edge. Its incoming column at a **specified** sufficiently large prime q, under the reference root weight w, is
\[
 \ll_j \frac{(\log q)^{-\Delta}(\log\log q)^{C_j}}q
      = o_j(d(q)w(q)).                                         \tag{4}
\]
This estimate is an elementary upper sieve for several simultaneous prime forms with the final q fixed, not an application of the rare-tag estimate below its range.

Write the actual chain as \(p_0,p_1,\ldots,p_j,q\), with the far multiplier \(a\) satisfying \(p_j=a q+2s_j\), and the near cofactors \(b_i\) satisfying \(p_{i-1}=b_i p_i+2s_{i-1}\), \(1\le i\le j\), where every \(s_i\) is an actual sign in \(\{\pm1\}\). Each \(b_i\ge5\) because the parent is nonterminal. Put
\[
 M_j=1,\quad M_i=\prod_{\ell=i+1}^j b_\ell,\qquad
 p_i(a)=q M_i a+B_i,\quad B_j=2s_j,\quad
 B_i=b_{i+1}B_{i+1}+2s_i.
\]
Thus \(|B_i|/M_i\) is bounded by 3. All the j+1 affine forms in the far multiplier a are pairwise nonproportional: for \(i<k\),
\[
 \frac{B_i}{M_i}-\frac{B_k}{M_k}
       =\sum_{\ell=i}^{k-1}\frac{2s_\ell}{M_\ell}\ne0.
\]
The last term has absolute value at least five times that of the preceding term; the sum of all earlier absolute values is at most a quarter of it. Their pair determinants \(qM_iB_k-qM_k B_i\) are therefore nonzero. This exact geometric-sign check is needed for a j+1 form prime sieve; one cannot replace it by j independent primality events.

Hold q fixed, take a dyad \(T\le a<2T\), and put \(v=\log T,\ L_a=\log(2Tq)\). The far restriction implies \(v\ge c(U+v)^\alpha\) for large q, here \(U=\log q\) and an absolute \(c>0\); the harmless dyad-width change of v costs \(O(1)\). On any of the fixed j near steps, the log heights of the parents differ from \(L_a\) by \(O_j(L_a^\alpha)\). Hence all \(b_i\le\exp(C_j L_a^\alpha)\), while at least the specified ultra-near one satisfies \(b_i\le\exp(C_j L_a^\kappa)\). These bounds are uniform even for \(v\gg U\).

Fix these \(b_i\) and signs. Apply the ordinary dimension j+1 upper sieve in the variable a, on its interval of length T. The coefficients may be larger than T (q is fixed), but the root counts modulo each squarefree sifting modulus are independent of coefficient height and have the usual bounded-dimension rounding; all form values in this interval exceed the sifting cutoff. Nonexceptional primes give j+1 distinct roots. The exceptional primes divide the nonzero integer given by the product of leading coefficients and all pair determinants, whose log size is \(O_j(U+L_a^\alpha)\). The resulting inflation is at most a fixed power of \(\log L_a\); indeed \(\prod_{\ell\mid m}(1+O_j(1)/\ell)\ll_j(\log\log(3|m|))^{O_j(1)}\). This bound follows by splitting those primes at \(\log(3|m|)\), using Mertens below the split and the number of prime divisors above it. If a form has a fixed local prime divisor, or the root union covers a whole sifting modulus, there are no large simultaneous prime values at that obstruction and the upper only improves. Thus with a fixed positive-power sifting cutoff in T, the candidate count is
\[
  \ll_j \frac{T(\log L_a)^{C_j}}{v^{j+1}} .
\]
The constants depend on the fixed j but not on q, a, or the cofactor list. This is an upper sieve for actual forms, not a prime-tuple asymptotic.

For every candidate, the reference root weight satisfies \(w(p_0)\ll_j(aq\prod b_i)^{-1}\). Bound the actual full path probability by one, so repeated powers of q in the far edge cause no additional factor. Sum the reciprocal cofactor weights over all allowed lists, with the specified ultra-near position:
\[
 \sum_{\mathbf b}\frac1{\prod b_i}
   \ll_j L_a^{\alpha(j-1)+\kappa}
   =L_a^{\alpha j-\Delta}.
\]
This is a plain uniform harmonic bound; the possible singular-factor inflation has already been bounded by the same \((\log L_a)^{C_j}\) for every list. There are finitely many sign and ultra-position choices. Summing over a-dyads (so v has a fixed mesh) gives at most
\[
 \frac{C_j}{q}
 \int_{c'U^\alpha}^{\infty}
   \frac{(U+v)^{\alpha j-\Delta}
         (\log(U+v))^{C_j}}{v^{j+1}}\,dv .
\]
On \(v\le U\) the integral is \(O_j(U^{-\Delta}(\log U)^{C_j})\), by integration of \(v^{-j-1}\) from \(c'U^\alpha\). On \(v>U\) its integrand is bounded by
\(v^{-1-jr-\Delta}(\log v)^{C_j}\), which gives
\(O_j(U^{-jr-\Delta}(\log U)^{C_j})\). This verifies the estimate even for arbitrarily huge far multipliers. It proves (4).

## 3. Arbitrarily small accelerated positive defect

Let \(G_N=\sum_{j\ge0}K_N^j\) and \(P=G_NK_F\), the actual next-far-step substochastic kernel of the preceding note. Define \(R_P(q)=(wP)(q)-w(q)\). We strengthen the earlier fixed-power upper to
\[
 \boxed{\qquad \sum_{q\ge Y}(R_P(q))_+\ll_J U^{-J}
       \quad\hbox{for every fixed }J>0.\qquad}                  \tag{5}
\]
Every choice of word lengths and error powers in this assertion is fixed before letting Y tend to infinity.

First, for j all-primary near steps and then far, iterate the first inequality in (2). On the high tail the coefficient \(1+o(1)\) can be bounded by \(1+\varepsilon_Y\) with \(\varepsilon_Y\to0\). Since \(d(p)\le d(q)\) at every descending edge from p to q,
\[
 (wK_M^j)(q)
 \le (1+\varepsilon_Y)^j d(q)^j w(q)+E_j(q),\qquad q\ge Y .
\]
Here \(\sum_{q\ge Y}E_j(q)=O_{j,J}(U^{-J})\) for fixed j: induct on j, carrying the positive additive measure through the actual substochastic kernels. Their row sums at most one and absence of upward edges give L1 contraction on the high tail. The same argument carries these errors through \(K_F\). In particular the \(j=1\) all-primary term satisfies by (2)
\[
  (wK_MK_F)(q)\le\big((1+r)^{-1}+o(1)\big)d(q)w(q)
                           +\text{small additive measure}.
\]
For each fixed \(j\ge2\) the all-primary term is at most
\(O_j(d(q)^j w(q))\) plus the arbitrarily small additive measure, using monotonicity of d and the far upper of (2). Every fixed word containing an ultra-near edge is bounded pointwise by (4), hence is \(o(d(q)w(q))\). These estimates include all short near prefixes before the far step, not just the first near edge.

For long words use the genuine ordinary near-chain sieve from the preceding note (4): a prescribed fixed k consecutive near transitions occurs on at most \(O_k(L^{-kr}(\log L)^{C_k})\) of the ordinary primes in a root dyad of log-height L. Therefore, as established there,
\[
 \sum_{j\ge k}\sum_{q\ge Y}(wK_N^jK_F)(q)
 \le\sum_{j\ge k}\sum_{q\ge Y}(wK_N^j)(q)
 \ll_k U^{1-kr}(\log U)^{C_k}.
\]
The extra power U accounts for the deterministic maximum \(O(\log p)\) of the remaining run length in the ordinary root ensemble. Choose fixed k with \(kr>J+2\); then the entire omitted long-word contribution is a positive measure of total \(O_J(U^{-J})\). This step does not apply the ordinary near-chain estimate to \(\rho\) or \(\widehat\rho\).

Combine the far term in (2), the one-primary term, the fixed higher primary terms, all fixed mixed terms of length less than k, and the remaining long-prefix measure. Outside an additive measure of total \(O_J(U^{-J})\), the coefficient of w in \(wP\) is at most
\[
  1-d(q)+\big((1+r)^{-1}+o(1)\big)d(q)
          +O_k(d(q)^2)+o(d(q))
 \le 1-\frac{r}{2(1+r)}d(q)
\]
for sufficiently high q. This strict negative relative margin absorbs the mixed upper contributions. The factor \(1/(1+r)\), obtained by weighting the far integration by d(p) rather than crudely using \(d(p)\le d(q)\), is essential. Taking the positive discrepancy proves (5). The negative part of \(R_P\) is summable on the high tail as before, because \(wP\ge wK_F\). For this direction one can use \((w-wK_F)_+\le (w-wK)_+ +wK_N\): the first term has the summable tail of Round 26, and the second the summable ordinary one-step near-prefix bound. Its L1 bound thus needs no two-sided version of the new sharp margin. Thus the exact source identity of that note remains valid.

## 4. From arbitrary-small positive source to the full occupation

The actual far-arrival flow is \(\widehat\rho=\rho K_F\); it obeys \(\widehat\rho=\widehat\rho P\) and \(\rho=\widehat\rho G_N\), as proved in the preceding note. Its cutoff input law differs from the original cut law by \(o(1)\) when the cutoff goes to infinity: crossing a large Y threshold via a near edge requires first entrance into the narrow strip just above it, of limiting probability \(O(U^{-r}+U^{-b})\) by R21. The reference accelerated cut law differs from the ordinary reference cut law by the small total ordinary initial-near mass. Together with R26's boundary comparison these facts give the exact accelerated signed-source representation, with no missing influx from infinity. Nothing in these arguments requires finite E: terminals above a high cut have total limiting mass tending to zero by R21, and near-run terminal arrivals are killed consistently.

For any subset \(T\subset[Y,Y^2]\), an actual P-path contains at most \(C U^r+1\) visits to T. Indeed each transition between consecutive accelerated states in that box contains a real far edge with log height drop at least \(U^\alpha\). The actual upper bound for continuation visits is thus deterministic. Applying the accelerated defect representation and (5), for arbitrary fixed J,
\[
 \widehat\rho(T)-w(T)
     \le C U^r\sum_{p\ge Y}(R_P(p))_+
     \ll_J U^{-J}
\]
after requesting a larger fixed error power in (5). Taking the subset where the discrepancy is positive and summing on the power boxes \([Y^{2^i},Y^{2^{i+1}}]\) yields
\[
 \sum_{q\ge Y}(\widehat\rho(q)-w(q))_+\ll_J U^{-J},
 \qquad
 \sum_{q\ge Y}\log q\,(\widehat\rho(q)-w(q))_+\ll_J U^{-J}.       \tag{6}
\]
The second bound follows by first using a larger exponent in the first, or directly summing the power boxes with their log-height weights. This is the needed stronger actual source domination. It is not the earlier \(o(1)\) mass estimate multiplied by an unbounded near-run length.

Now use \(\rho=\widehat\rho G_N\). For a target T above Y, the true near-run continuation reward \(G_N1_T(p)\) is at most \(C\log p\), the deterministic maximum of the entire descending path. Hence by (6),
\[
 \rho(T)\le (wG_N)(T)+O_J(U^{-J}).                              \tag{7}
\]
There is no restriction on the near-run length in this estimate. The actual excess near occupation from far-arrival states has been paid by the arbitrary-power tail and the log-height weighted bound in (6).

We compute the remaining **ordinary reference** near contributions with a dyadic endpoint precision sharper than the previous high-tail bound. For fixed j≥2, to estimate \((wK_N^j)([Y,2Y))\), use the deepest q as the variable in its own dyad and fix the j cofactors and signs. All parent log heights are \(U+O_j(U^\alpha)\). There are j+1 actual prime affine forms in q, including q itself. Their nonproportionality is the same geometric signed-difference calculation of §2. Uniform upper sieving in the interval of length Y and summing cofactor reciprocal weights gives
\[
 (wK_N^j)([Y,2Y))\ll_j U^{-1-jr}(\log U)^{C_j}.
\]
Indeed the candidate count for a list of cofactors is
\(\ll_j Y U^{-j-1}(\log U)^{C_j}\), with weight \(O(1/(Y\prod b_i))\) per candidate, and the harmonic b-sum is \(O_j(U^{\alpha j})\). For j=1 use the full near relative estimate of the preceding accelerated note, obtaining \(O(U^{-1-r})\). As before, all j above a sufficiently large fixed k have arbitrarily small high-tail sum by the actual near-chain count. Since each fixed j≥2 is \(o(U^{-1-r})\), we obtain
\[
 (w(G_N-I))([Y,2Y))\ll U^{-1-r}.
\]
Inserting into (7) for arbitrary subsets of this dyad and taking its positive discrepancy subset proves
\[
 \sum_{Y\le q<2Y}(\rho(q)-w(q))_+\ll U^{-1-r}.
\]
The opposite discrepancy is bounded by \(O(U^{-1-\beta})\) on that dyad by the near-relative marked-set lower of R25--26, with our choice \(r<\beta\). This proves both statements of (1) by summing dyads, and solves the broad-box expected occupation upper. It also shows the full extra near-run occupation over a broad box is \(O(U^{-r})\): in (7) use \(G_N-I\) instead of \(G_N\), (6) pays its actual untruncated reward, and the ordinary near mass over the box is \(O(U^{-r})\).

## 5. Scope: relative means, not independent integer labels

An immediate consequence of (1) is that, for each fixed \(0<s<r\), all but \(O(U^{-(r-s)})\) of the ordinary prime labels in \([Y,2Y)\) have their exact limiting occupation probability
\[
 \rho(q)=\frac{1+O(U^{-s})}{q}.
\]
This is about the limiting probability of visit to a specified label q on the actual trajectory with a high-root ensemble taken to its limit. It does not assert a product distribution of visits to two labels, nor a uniform pointwise approximation for every q. In particular the upper twin sieve permits the true terminal labels to be a much thinner cohort than the exceptional set in this count.

The proof uses the near/far arithmetic factorization of the original prime tree, the R21 relative shifted-prime theorem in its stated range and elementary simultaneous-linear-form upper sieves. It does not first prove a deterministic or ordinary-root \(O(\log\log p)\) height bound; the old sufficient height assumption in R26 is bypassed by the strict accelerated-column margin. Nor does it apply the ordinary rare near-prefix estimates directly to an arbitrary conditioned occupation. The gain from the actual source representation is what permits the final untruncated continuity of the near reward.

## 6. Consequences for the true gap-two flux and the true terminal law

First, recall Round 25's cutoff log mass B(Y) and literal normalized occurrence coefficient c_q, with
\(\rho(q)=c_q\log q(1+O(1/(q\log q)))\).
A nonterminal q has the actual jump
\[
 c_q\log(D(q)/q)
   =-\frac{2e(q)\rho(q)}{q\log q}
       +O\!\left(\frac{\rho(q)}{q^2\log q}\right).
\]
A terminal has zero jump. Replacing \(\rho(q)\) by \(1/q\) on \([Y,2Y)\) costs at most \(O(1/(YU^{2+r}))\) by (1). Prime number theorem in the two fixed sign classes modulo six, and the ordinary upper twin sieve (which makes omission of true terminal labels cost \(O(1/(YU^3))\)), give for each of the two signs separately
\[
 \sum_{\substack{Y\le q<2Y\\q\notin E,\ e(q)=\pm1}}
        |c_q\log(D(q)/q)|
   =\frac1{2YU^2}+O(1/(YU^{2+r})).
\]
Thus the actual signed cutoff mass satisfies
\[
 B(Y)-1=O(1/(Y(\log Y)^{2+r})),
 \qquad
 \sum_{\substack{q\ge Y\\q\notin E}}|c_q\log(D(q)/q)|
        \sim \frac{2}{Y(\log Y)^2}.                             \tag{9}
\]
The first identity follows by summing the dyadic signed differences, the second by summing their absolute counterparts. The cancellation in the first uses the genuine opposite sign of the two gap-two displacements. It is absent for the monotone Pratt cutoff flux. Still, neither estimate is small enough at each individual prime to identify its exact zero jump.

There is also a sharper consequence **on the existing real terminal labels**. For any subset \(T\subset E\cap[Y,2Y)\), the fixed j≥1 near-chain sieve at the end of §4 has one extra genuine prime form in its deepest variable q, namely \(q+2\) or \(q-2\), according to which true pair contains q. For q>3 the sign determines its unique partner. The extra form is nonproportional to all the ancestor forms: in the affine chain in q the normalized ancestor intercepts have absolute value at most 1/2 (sum of the terms \(2/A_i\) with products of cofactors at least five), while the partner's is \(+2\) or \(-2\), and q itself has intercept zero. Therefore the same uniform sieve gains one more factor \(1/U\) of the main denominator. The singular-factor bound and harmonic cofactor sum are unchanged up to the fixed-dimensional powers of \(\log U\). It follows that
\[
 (wK_N^j)(T)\ll_j U^{-2-jr}(\log U)^{C_j}.
\]
All long prefixes are still bounded by the arbitrary small ordinary near-chain tail. Using (7) and summing the fixed short words gives, uniformly in the existing actual terminal subset T,
\[
 \lambda(T)=\rho(T)\le \sum_{t\in T}1/t
                          +O(U^{-2-r}(\log U)^C).              \tag{10}
\]
For the opposite discrepancy, the near-relative batch lower from R25--26 applies to any subset of the terminal dyad with \(m_T\) at least a fixed inverse-log power, and very small \(m_T\) costs only the corresponding small additive amount. Since the upper twin sieve gives \(w(E\cap[Y,2Y))\ll U^{-2}\), this means the total negative deficit on this terminal dyad is \(O(U^{-2-\beta})\). Taking the positive discrepancy set in (10), and summing over higher dyads, yields
\[
 \boxed{\qquad
 \sum_{\substack{t\in E\\t>Y}}|\lambda(t)-1/t|
             \ll U^{-1-r}(\log U)^C .
       \qquad}                                                  \tag{11}
\]
In particular \(\lambda(E\cap(Y,\infty))\) differs from the actual Brun reciprocal tail by this error, and actual terminal cohorts with reciprocal mass sufficiently above \(U^{-2-r}(\log U)^C\) on a dyad have near-relative limiting terminal mass. These are uniform statements about the actual terminal subset, not an assumption about its density.

This does not supply a new true endpoint: under finite twins both tails in (11) are eventually exactly zero. In particular no independent lower for \(\lambda(E\cap(Y,\infty))\) above the displayed residual has been proved. The high-prime individual zero jump in (9) still lies below available pointwise resolution. The new progress is the full broad-height occupation mean, its relative dyadic aggregate error, and the comparison with the real Brun terminal tail; a positive tail outside every finite terminal subset remains a separate number-theoretic requirement.
