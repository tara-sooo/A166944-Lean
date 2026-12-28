# R50: genuine multiple compact tags on one true-prime cohort, and the small scale of low factor counts

This note proves a new joint *actual* positive supply with one true prime and several true prime factors of its neighbor, by keeping a long genuine cofactor and controlling almost-full products. It also bounds the total weight of every fixed low factor-count stratum at its smaller natural scale. These statements clarify why a large unweighted log-rough true-prime mass cannot itself serve as a lower on a prime complementary factor. We do not obtain a new actual prime neighbor, or a signed hard-square comparison.

## 1. Full source, scales and previously established inputs

Use the actual #011 full parity source \(a_x(u)=A(u)\Psi(u/x)\), \(N=2u+3\), \(P=N-2=2u+1\), admissible fixed class C of N modulo Q=6M with a not 0,2,3 mod M. Keep the same true-prime measure of R45/R46
\[
         dT(u)=a_x(u)\mathbf1_C\mathbf1_{N\ \mathrm{prime}}\mathbf1_{P^-(P)>w},\qquad w=L^{A_w},\quad L=\log x.
\]
Write \(B=\sum dT\) and \(\mathcal S_x=X_A/(\varphi(Q)L^2)\). The audited extraction gives \(B\asymp X_A/(\varphi(Q)L\log w)\asymp\mathcal S_x L/\log w\), with the same full original A. For a fixed small positive square radius b the earlier square energy is only of order \(\mathcal S_x/b\) (not B). Nothing in this note reidentifies these scales. We use the true N-prime cohort, not the log-rough model for N. All statements below permit the original optional squarefree 2u condition by its negligible loss or by dropping it only for upper bounds. The known one-slot actual pin proof of R45 gives for prime powers \(q^j\le x^{a_0}\), q>w, with small fixed a_0>0 depending on the original geometry,
\[
                         \sum dT\mathbf1_{q^j\mid P}\ll B/q^j.       \tag{1}
\]
This holds on the actual prime cohort: the progression modulo q^j is a reduced class and the one-slot upper sieve uses the true N prime, not an assumption of uniform primality in that progression. We also use the actual positive micro-assignment/random-mask majorant of original #011 §07, as in R28 and R44. Its fixed micro-band cutoff can be taken sufficiently late to make its product budget and sieve level uniformly smaller than any given positive exponent. The ordinary harmonic mass identity remains \(X_A\asymp xH_QH_P/L\). The analytic N-prime input is precisely the established R44/R45 extraction and its stated hypotheses; the further bounds use elementary actual progression/box sieve arithmetic.

## 2. A true r-factor box bound with any pinned cofactor

Fix an integer r≥1 and fixed lower height delta>0. We consider ordered actual products
\[
              P=a q_1\cdots q_r,\qquad q_j\ \mathrm{prime},\qquad q_j\ge x^\delta,
\]
with a fixed wrough positive integer a. Allow repeated q_j in this upper bound. Put \(F(a)=\prod_{p\mid a}(1+C_r/p)\), with fixed C_r. The following is an actual bound counting every allowable ordered tuple:
\[
 \boxed{\sum_u dT(u)\#\{(q_1,\ldots,q_r)\text{ as above for this fixed }a\}
                      \ll_{r,\delta} \mathcal S_x F(a)/a .}        \tag{2}
\]
The constant is independent of the fixed a in its allowed range (a≤O(x)); if no viable factors exist, the count is zero. In particular no primality is asked of the cofactor a.

**Proof.** Fix the positive assignment and a realization of its random group mask. Denote the assignment product by D_1, its weight by \(\lambda\). Choose the fixed micro gap sufficiently late that \(D_1\le x^{c_1}\), its upper sieve support \(x^{10\theta}\) satisfies \(c_1+10\theta<\delta/2\), and theta<delta. The actual source bounds are \(\sum\lambda/D_1\ll H_Q\), \(\sum\lambda\ll x^{c_1}H_Q\). Group mark products remain subpower. The fixed primes of a need not be among the carrier slots. If a shares a prime with D_1Q', Q'=3M, the row is impossible (since P=1 mod D_1 and P is a fixed unit modulo Q'). Otherwise the actual product of the r variables q_j is a reduced fixed class modulo D_1Q', as forced by \(a\prod q_j=P=2u+1\) and C. The number of product-unit tuples modulo this base modulus is exactly \(\varphi(D_1Q')^{r-1}\), even when D_1 has prime powers. In particular the base density is at most \(1/(D_1\varphi(Q))\).

Fix dyadic boxes of the r genuine factor sizes M_j, with \(\prod M_j\asymp x/a\) and every M_j≥x^delta/2. Take a small fixed \(z=x^\nu\), \(0<\nu<\min(\delta,\theta)/2\). Upper-sieve the r true prime factors and the actual prime N=a\prod q_j+2 to z, and retain all genuine banned-prime tests on u up to the fixed micro cutoff. For ell outside 2,3,Q,D_1,a, the bad values of \(\prod q_j\) consist of 0 at ell≤z, \(a^{-1}\) at a banned u prime, and \(-2a^{-1}\) at the N-prime test primes. They are disjoint. The zero value has \(\ell^r-(\ell-1)^r\) residue tuples and each unit product value has \((\ell-1)^{r-1}\) tuples. For large ell the local density is at most (r+2)/ell; at all active ell≥5 the survival is uniformly bounded below in terms of fixed r, since at least \((\ell-3)(\ell-1)^{r-1}\) tuples survive. The ordinary upper block sieve therefore applies with constants depending on r, and fixed depth chosen first (the fixed power cutoff theta may be made smaller to fit its support, if the particular block convention uses a fixed exponent larger than 10).

For a squarefree active sieve modulus d the bad residue count is at most \(O_r(C_r^{\omega(d)} d^{r-1})\) times the base count. Let \(B_0=D_1Q'd\). Every box side exceeds B_0 by a fixed power. In any residue tuple the elementary rectangular lattice count is \(\prod_j M_j/B_0\) with relative error \(O_r(B_0/\min M_j)\); equivalently its absolute error is \(O_r((\prod M_j) B_0^{1-r}/\min M_j)\). After summing the allowed residue tuples, the error per d is \(O_r(C_r^{\omega(d)}(\prod M_j)/\min M_j)\). Sum the elementary fixed divisor moments up to the block-sieve level, then the actual assignment weights. This costs
\[
                \ll_{r} L^C H_Q (x/a) x^{c_1+10\theta-\delta},
\]
with the same evident adjustment for any larger fixed sieve exponent. It is power-small relative to the claimed per-box main, uniformly in this a. This argument counts genuine integer tuples, and does not require a prime distribution theorem in r independently sampled factors.

For the Euler main the r factor exclusions contribute \(V(z)^r\), the N-prime root O(V(z)), and the old u ban product O(V(x^\theta)) after the same original group mask average H_P, with bounded relative local corrections of order 1+O_r(ell^-2) at ordinary primes. At primes of D_1 the base product class passes all tests except those already excluded, exactly as in source §07; at primes dividing a, N≡2 and u≡−1/2 are nonzero, so the extra pin correction is bounded by F(a). All primes of a exceed w, and \(\sum_{p\mid a}1/p=O_{A_w}(1)\) uniformly for a≤O(x), by splitting at L and using \(\log a=O(L)\) for the large-prime tail. Thus F(a) is uniformly bounded after fixed r,A_w. Fixed class primes only contribute a bounded factor. Sum the assignment weights with \(1/D_1\), average the group bans, and use the same original mass formula. The main upper per box becomes
\[
   \ll_{r,\delta} \frac{x H_QH_P}{\varphi(Q)a} V(z)^{r+1}V(x^\theta)F(a)
       \ll_{r,\delta} \frac{X_A}{\varphi(Q)a L^{r+1}}F(a)
       =O_{r,\delta}(\mathcal S_x F(a)/(aL^{r-1})).
\]
The power-small remainders just proved fit this same bound, also for fixed r=1. There are O_r(L^{r-1}) genuine dyadic boxes because fixing the first r−1 dyads leaves O(1) viable last dyads. This yields (2). In particular the true-prime predicate on N was retained in the upper sieve; replacing it by a log-rough model would give a different measure and must not be identified with this one.

A useful consequence excludes almost-full compact products. For every fixed eta>0, tuples of r true q_j≥x^delta with \(D=\prod q_j>x^{1-\eta}\) have cofactor a=P/D≤C x^eta; on the true cohort a is wrough. Summing (2) over these a and using the elementary reciprocal Euler upper
\[
                  \sum_{a\le Cx^\eta,\ P^-(a)>w} F(a)/a\ll_r \eta L/\log w
\]
for fixed eta and large x, we get
\[
 \boxed{\sum dT\#\{q_1,\ldots,q_r\ \mathrm{prime},\ q_j\ge x^\delta,\ D\mid P,\ D>x^{1-\eta}\}
                             \ll_{r,\delta}\eta B.}              \tag{3}
\]
This bound includes repeated multiplicity and every tuple with this genuinely near-full product. The constant is selected with r and delta fixed **before** choosing eta; we do not claim it is bounded as delta shrinks. The case r=1 recovers the near-size-factor exclusion of R45.

## 3. A positive true multiple-compact-tag supply with a long remaining cofactor

For every fixed integer k≥1 there are constants gamma_k,delta_k,eta_k>0, depending on k and the fixed geometry, with the following property for all sufficiently large x:
\[
 \boxed{\sum_u dT(u)\mathbf1_{\substack{\exists\ k\text{ distinct true primes }q_1,\ldots,q_k\mid P\\
                 q_j>x^{\delta_k},\quad\prod_{j=1}^k q_j\le x^{1-\eta_k}}}
                             \ge\gamma_k B.}                     \tag{4}
\]
Each selected label lies in a genuine compact exponent interval [delta_k,1−eta_k], and the remaining cofactor is power-long. These are k actual tags of a *single physical P on the same true N-prime cohort*, not unrelated factor supplies.

First derive the simple low-log mass control. By (1), for any sufficiently small fixed delta'>0 (less than a_0/2), the actual total log weight of prime powers from primes ≤x^delta' has expectation
\[
       \sum_u dT(u)\sum_{q\le x^{\delta'}} v_q(P)\frac{\log q}{L}
                            \ll \delta' B+o(B).                   \tag{5}
\]
Indeed sum the pins q^j≤x^{a_0}; the prime-log harmonic sum for j=1 is O(delta' L), and higher powers cost O(1). If a larger q-power occurs choose its minimal crossing of x^{a_0/2}, which is at most x^{a_0/2+delta'}≤x^{a_0}; since q≤x^delta', this is a repeated power. The reciprocal sum of all such crossing powers is O(x^{-a_0/4}) (split q at x^{a_0/4} and sum geometric tails), so their rows cost o(B) by (1). The entire logarithmic weight of any row is bounded. Similarly repeated *high* primes q>x^delta' occur on at most O(x^(1−delta')) actual integers, so their dT mass is o(B) by the fixed-log-power bound on the original weight. This last simplification lets the selected high tags always be distinct.

Prove (4) by induction, starting with k=0, the empty product and eta_0=1/2 with gamma_0=1. Suppose a positive set of weight gamma_k B has k selected labels of product at most x^(1−eta_k). Their remaining actual cofactor has log-height at least eta_k L−O(1). Choose delta'>0 sufficiently small after gamma_k,eta_k (and smaller than the previous delta_k if k>0), so that by (5) the weight of rows whose total low log weight exceeds eta_k/3 is at most gamma_k B/4. Remove also repeated high-prime rows at o(B) cost. On each remaining selected row, the cofactor has at least one true prime greater than x^delta', necessarily different from all previously chosen high labels. Thus each such physical row has k+1 distinct true high factors. Their product as yet need not be bounded away from P. Now apply (3) with r=k+1 and this fixed new delta'. Choose eta'>0 sufficiently small **after** its constant, so that the weight of rows with any such almost-full (k+1)-tuple is below gamma_k B/4. The remainder has weight at least (say) gamma_k B/3 and all the properties in (4) at k+1, with delta_{k+1}=delta', eta_{k+1}=eta'. All parameters are fixed at every step before x tends to infinity. This argument avoids the circular choice of one common small delta and one common eta for all k.

There is also a genuine harmonic supply of the corresponding product tags, not only an existence assertion. For each distinct squarefree product D=q_1...q_k in (4), let C_D=\(\sum dT\mathbf1_{D\mid P}\). On the compact product range D≤x^{1−eta_k}, we have the uniform actual upper
\[
                         C_D\ll_{k,\delta_k,\eta_k} B/D.           \tag{6}
\]
Fix D and write P=D b, with true remaining cofactor b in an interval of length O(x/D)≥x^{eta_k}. Use the same original micro-assignment majorant with product budget and cutoff level small relative to eta_k and theta<delta_k. The class and condition D b=1 mod D_1 determine a single reduced b progression modulo D_1Q' (all prime factors of D exceed the assignment and fixed class primes). In this genuine free cofactor progression sieve the true N=D b+2 to a small fixed power, the banned u roots (D b=1) to the micro cutoff, and b to its actual w-rough cutoff; the latter is necessary since P is wrough. Three distinct local roots give O(H_P/(L² log w)) after the group mask average and bounded pin corrections. Summing assignments and the interval length gives O(X_A/(D φ(Q) L log w))=O(B/D), uniformly in D, with the same one-dimensional elementary rounding margin as in the all-compact q envelope of R49. No claim about the exact prime factorization of b is made. By (4) and (6), if \(\mathcal H_k(x)\) denotes these realized ordered-independent product labels D, then
\[
                 \sum_{D\in\mathcal H_k(x)}1/D\gg_{k,\delta_k,\eta_k}1.        \tag{7}
\]
The left sum is over genuine distinct products that divide at least one actual neighbor P in the true-prime cohort, not a random harmonic model. In particular there are at least a fixed multiple of \(x^{k\delta_k}\) distinct such products. Their joint positive log-tag moment is also positive on this actual cohort: weight each chosen tuple by the product \(\prod_j(\log q_j/L)\), and (4) supplies total at least \(\gamma_k\delta_k^k B\). These lower bounds are at the unweighted B scale. They are not lower bounds at the Selberg energy scale and do not tell us that the unknown cofactor is prime; they merely give genuine high-tag simultaneous supply if needed in a graph argument.

## 4. The fixed low-factor-count strata are genuinely rare on this bulk cohort

For every fixed integer K≥1, the following actual upper holds:
\[
             \boxed{\sum_u dT(u)\mathbf1_{\Omega(P)\le K}
                         \ll_K \mathcal S_x (1+\log L)^{K-1}=o(B).}          \tag{8}
\]
Fix a sufficiently small positive delta with K delta<1/2. On a row with Omega(P)=k≤K let r be the number of its prime factors greater than x^delta, counted with multiplicity. Necessarily r≥1 since P~x. Its product of all other prime factors is an actual wrough a with Omega(a)=k−r. Apply (2) for this r (no uniqueness or repeat assumption is required for an upper). The harmonic sum over all such a, putting the actual small-prime cutoff aside only in the positive upper, satisfies
\[
           \sum_{\substack{a\le Cx,\ P^-(a)>w\\\Omega(a)=k-r}}F(a)/a
       \ll_K\left(\sum_{w<q\le Cx}\frac{1+C_K/q}{q}\right)^{k-r}
       \ll_K(1+\log L)^{k-r}.
\]
The ordered prime choices overcount but are an upper even with repeated powers; the case k−r=0 is the single a=1. Every original row contributes at least one tuple to this positive count. Sum r=1,...,k and k≤K. This proves (8). In particular the true Nprime/P-wrough cohort has Omega(P) tending to infinity in probability, with a quantitative prime-atom-scale upper on each fixed low count. For example the entire genuinely semiprime P stratum is O(\(\mathcal S_x\log L\)), whereas the whole true cohort has B of order \(\mathcal S_x L/\log w\). This matches the necessity of resolving a rare low-count population on a different scale rather than inferring a prime cofactor lower from positive bulk tag occurrences. It does not give a lower even for semiprimes on this sparse carrier.

**Scope.** New genuine joint lower (4),(7) and actual fixed-count upper (8) hold on the same full true-prime cohort with its actual logrough condition and the stated prime extraction input. The positive cofactor and multi-prime upper sieves do not assume a uniform model at the true-prime level. The proof neither gives hard-power roughness on the real prime cohort nor positive mass of a genuinely prime complementary large factor: the remaining cofactor in (4) is only power-long. Thus these are real new factorized rows and a quantitative obstruction to using their bulk mass as a prime-atom lower, not a twin-prime breakthrough. At square energy scale the R48–R49 signed relative comparison remains the independent missing step.
