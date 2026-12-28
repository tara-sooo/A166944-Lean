# A fixed-power rough proxy for the lower compact middle

R30 lead calculation, complementing the actual closed-walk and conductor reductions. This changes the rough proxy as a possible input into a future comparison; it does not claim that comparison. We use the candidate definition and allocation from the fixed official #011 source, [ordinary bands](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex), [Type II](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/05-type-ii.tex), and [extraction](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/07-extraction.tex). The Dirichlet GRH used in the proxy estimates is an external input, as in the independently checked R28 proxy note.

## 1. Parameter order and exact proxy

Let \(0<\epsilon<1/3\) be the fixed small-least-factor cutoff of R29, chosen for its desired absolute extraction error. Work only in the lower portion \(\epsilon\le\gamma\le1/3\) of the remaining compact range. No assertion is made for all the high semiprime region with the same parameters. Pick fixed small positive \(\sigma<\epsilon\), and set \(R=x^\sigma\). Choose the even ordinary-slot count \(r_0\) sufficiently large **after** this choice so that the largest exponent of any ordinary candidate prime is
\[
 \eta_0=\frac{c_2}{r_0(c_1+c_2)}<\sigma .
\]
All the original geometry conditions can still be met by increasing \(r_0\); the small group primes have subpower size, hence are also <R. Constants such as the resulting fixed density exponent \(C_A\) may depend on this geometry. The small-least-factor sieve error in R29 is a relative fixed error from the block sieve; the geometric constants in the distribution error are paid by increasing its prescribed log saving and then letting x grow. Thus this order does not require choosing the small balanced-window parameter \(\kappa\) before the geometry, or imposing an unproved bound of \(\eta_0\) in terms of \(\kappa\).

For fixed \(\gamma\) and \(m\asymp x^w\), \(2/3+o(1)\le w\le1-\epsilon+o(1)\), put
\[
 I_\gamma(m)=1_{\{P^-(m)>x^\gamma\}},\qquad
 I_\sigma(m)=1_{\{P^-(m)>R\}}.
\]
Partition m into sufficiently fine fixed-logarithmic-width multiplicative cells \(K\) (width \(L^{-B_0}\) in log m; \(B_0\) is chosen for the required fixed comparison accuracy). For each cell define the exact coefficient
\[
 c_K=\frac{\sum_{m\in K} I_\gamma(m)}
            {\sum_{m\in K} I_\sigma(m)},\quad
 B_{\gamma,\sigma}(m)=c_K I_\sigma(m),\quad
 \alpha_m=I_\gamma(m)-B_{\gamma,\sigma}(m).
\tag{1}
\]
The denominator for full cells is positive for large x by the ordinary prime count alone. One treats truncated endpoints by the usual actual subinterval estimate or discards cells shorter than the prescribed log-power resolution. Since \(\gamma>\sigma\), \(0\le c_K\le1\). The exact cell mean is zero.

The ordinary finite prime-count expansion for a fixed polynomial rough cutoff gives, uniformly on full cells in this fixed compact height range,
\[
 c_K=\frac{D_\gamma(w)+o(1)}{D_\sigma(w)+o(1)} ,
\tag{2}
\]
using the same \(D_t(w)\) in #011. Indeed its ordered-prime integral expression has finitely many possible prime counts (at most \(1/t+O(1)\) at fixed t), and repetitions have power-small contribution by removing a squared prime >\(x^t\). To count in a cell, hold all but one prime fixed and use PNT in its log-power relative interval, then use the prime harmonic sums for the other coordinates. The overcount of ordered distinct tuples is corrected by dividing by their factorial. This is the ordinary prime-factor integral calculation used also in R29's small-least note; it requires only w−t bounded below, and continuity includes thresholds w=lt. For \(\sigma\) small at fixed w this function satisfies
\[
 D_\sigma(w)=\frac{e^{-\gamma_E}}{\sigma}
                    (1+O(e^{-c/\sigma})),              \tag{3}
\]
uniformly on \(2/3\le w\le1-\epsilon\), with absolute c>0 decreased if necessary. One way to verify (3) is to use the scaling \(D_\sigma(w)=D_{\sigma/w}(1)/w\) in the integral and compare the ordinary rough number count with both sides of the block sieve, whose level is a small fixed power and whose relative error is \(O(e^{-c' w/\sigma})\). This is precisely the independent two-sided argument recorded in R29, not an assumed equality from a one-sided displayed bound.

### Discrepancy

The exact mean in (1) gives the principal low-Mellin discrepancy to any required fixed logarithmic precision: integrate the smoothly varying \(m^{-1+it}\) against the zero cell mean, with cell width chosen after the specified fixed power bound on |t|. The two incomplete cells in an arbitrary interval cost the cell width times a fixed log power. For a principal character of polynomial modulus, deleting factors of the modulus changes the reciprocal sum by a power-small amount: any such divisor of a supported m is a prime >\(x^\sigma\), and the modulus has only O(1) distinct primes of this size at fixed polynomial height. For the nonprincipal characters use the R28 fixed polynomial rough Mellin estimates for both cutoffs; the fixed-log number of cells and bounded \(c_K\) do not lose the square-root-with-margin estimate at arbitrary polynomial heights. These observations verify the usual nonprincipal and low-principal discrepancy hypotheses for this different proxy, conditional on Dirichlet GRH. They also justify the relative AP discrepancy for moduli smaller than \(U^{1/2}\) by a fixed power margin, with the original q-unit principal correction. They do not evaluate the off-diagonal on the actual macroscopic residual.

## 2. The reference main is retained on the same actual candidate

Let \(b>0\) be a sufficiently small fixed exponent, \(b\le\sigma\), and \(y=x^b\). Keep the genuine second-mask \(P^-(N_2)>y\), \(N_1=2u+1,\ N_2=2u+3\). Hold a true prime \(n\in(x^\gamma,x^{\gamma'}]\) as the first divisor of \(N_1\), with fixed fine mesh \(\epsilon\le\gamma<\gamma'\le1/3\). Since \(n>R\), the condition \(P^-(N_1/n)>R\) agrees on this pin with excluding every prime ≤R from \(N_1\). Thus the joint upper and lower block sieve of R27/R29 applies directly to the original \(A(u)\Psi(u/x)\). The two forbidden classes are distinct among the unit u-residues at each \(\ell\ge5\) where both tests are active; the \(\ell=3\) redundancy is handled exactly as there. The n-pin is disjoint from both smaller ranges.

For concreteness choose fixed \(\vartheta\in(1/3,1/2)\) and sufficiently small \(\sigma\), then an even \(h\asymp 1/\sigma\) with
\[
         1/3+(4h+2)\sigma<\vartheta .
\]
The joint polynomial moduli, including n, are then within the original candidate's congruence-sum level. All fixed multiplicity weights in the products are paid by the weighted unit-class remainder argument of R29. The block relative error is \(O(e^{-c/\sigma})\) uniformly across the fixed mesh. Consequently the actual pin sum, before multiplication by \(c_K\), has the main
\[
 X_A\,V_1(R)K_2(y)
       \log(\gamma'/\gamma)
       \bigl(1+O(e^{-c/\sigma})+o(1)\bigr),
\tag{4}
\]
where \(V_1\) is the original one-form local Mertens product and \(K_2\) the genuine second-form relative product. Here and in (4) an equality with an error of either sign means the lower and upper polynomial estimates with that common error; no masked prime-proxy replacement has yet been used. The comparison in (1) need only transfer the actual \(\alpha\)-weighted bilinear sum, which is still unproved at fixed positive-power masks.

The model contribution after replacing \(I_\gamma\) by \(B_{\gamma,\sigma}\) is bounded by its appropriate sup over the fixed mesh, using (2). Since \(V_1(R)\sim {\cal S}e^{-\gamma_E}/(\sigma L)\) with the original fixed local constant \({\cal S}\), the product \(c_K V_1(R)\) gives the original \({\cal S}D_\gamma(w)/L\) up to relative \(O(e^{-c/\sigma})+o(1)\), by (3). Thus the proxy redesign incurs an arbitrarily small fixed relative model error on this lower compact range by choosing \(\sigma\) sufficiently small (then the geometry and all other constants). It does not require a new unproved distribution estimate for the candidate after its geometry has been fixed.

## 3. The new structural property, and its limit

In (1) every m in the support of either true or proxy term has all prime factors >\(R=x^\sigma\). Every genuine ordinary and group factor of \(2u\), and hence of any actual allocation e and residual h, has prime factors <R (apart from the fixed factor 2, also <R). In particular, **across different actual rows**, not just in a single row,
\[
 (m_i,e_j h_j)=1
\]
for all those supported row labels. This is the point of the redesign. For example the exact two-edge zero-translation divisibility from the R30 closed-walk calculation, \(m_1\mid 2 m_3 e_2 h_2\), would now force \(m_1\mid m_3\). Within one positive m dyad two distinct integers cannot be multiples of each other; hence that particular degeneracy is confined to repeated vertices. Unlike the corresponding prime-only argument, this holds for the reference rough proxy too. The original W=exp(sqrt L) proxy need not have this property.

Only use this simpler arithmetic on the range \(\gamma\le1/3\) (and the genuine stricter ranges for closed walks), since the n-pin sieve range was proved there. In particular we have not chosen \(\sigma\) smaller than the after-the-geometry balanced parameter \(\kappa\), and do not use an unjustified full-range proxy theorem. The revamped actual aggregate projection/Type II estimate itself, the upper high-semiprime switched comparison, and the independent positive prime-forcing second-neighbor condition remain outstanding. This is a compatible additional arithmetic input, not a positive lower bound for twins or a Lean theorem.
