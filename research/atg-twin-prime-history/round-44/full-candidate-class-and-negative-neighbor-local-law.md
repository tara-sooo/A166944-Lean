# R44: actual full-candidate local law for the shifted fixed class with a negative-neighbor log rough mask

We use the same full actual candidate and source geometry as the R43 cyclic-omission note, with x comparable to X, L=log X (constant-scale changes do not affect the assertions), u in the support of A(u)Psi(u/x), N=2u+3, and N_-=2u+1=N-2. Write a_x(u)=A(u)Psi(u/x), X_A=sum a_x(u). Fix Q=6M, M sufficiently large fixed prime, a primitive class mod M excluding 2 and 3, and the fixed class N≡1 mod6, N≡a mod M. All ordinary and group primes in the full #011 construction exceed Q eventually. The class of u is reduced: u≡2 mod3, u≡(a-3)/2 mod M, and u is already odd. In particular both N and N_- are units modulo Q.

Let w grow with log w<=O(sqrt L) and log w→∞, including the fixed log-power case of R26. Use Lambda_w(t)=c_w 1_{P^-(t)>w}, c_w=prod_{ell<=w}(1-1/ell)^-1. Put
\[
 C_{Q,w}=c_w\prod_{\ell\le w,\ell\nmid Q}(1-1/(\ell-1)),\qquad
 g_w(\ell)=\begin{cases}1/(\ell-2)&\ell\le w,\\1/(\ell-1)&\ell>w,\end{cases}
\]
on primes ell not dividing Q (thus ell>=5), extended squarefree multiplicatively. The constants C_Q,w are absolutely bounded above and below uniformly in sufficiently large fixed M, because the ratio of the Euler products is the convergent twin-prime correction product times prod_{ell|Q,ell<=w}(1-1/ell)^-1.

## 1. Statement

Let tau0>0 be the minimum exponent of the designated Q_0 prime slot of the actual full candidate. For every fixed vartheta_0<tau0/2 we prove
\[
 \boxed{\sum_{\substack{d\le X^{\vartheta_0}\\d\ \mathrm{squarefree},\ (d,Q)=1}}
 \left|\sum_{u:\,N\ \mathrm{class},\ d\mid N}a_x(u)\Lambda_w(N_-)
       -\frac{X_A}{\varphi(Q)} C_{Q,w} g_w(d)\right|
 \ll_{\rm geometry,Q} X_A L^{-17}.}                                  \tag{1}
\]
The exponent -17 has slack from the actual palette lower height L^{20}; arbitrary log power savings for the distribution remainder alone are possible, but not asserted for the overlap error with already pinned ordinary/group factors. Taking d=1 proves the positive normalized **whole** class candidate with the negative-neighbor model rough mask; of course N is not yet required prime. Without the mask, the same argument gives mass (1+o_M(1))X_A/phi(Q) in the actual class.

This supplies the low-modulus starting law for the shifted extraction without a shift-transferred heavy Type II theorem. It does not extend to moduli of size X^{1/2-o(1)} on this whole carrier by using the single free prime slot; in particular it cannot by itself transfer the whole remaining composite subtraction.

## 2. Exact slot sum and reduced progressions

Expand the full ordinary coefficient by its ordered-slot factorial formula and retain the actual group-supported R, W_1(R) and its odd parity condition. In this positive sum fix every ordinary slot except the designated Q_0 slot q, and put V equal to the product of all fixed factors, including the actual R. Then u=Vq and the candidate weight in the free q sum is the smooth cutoff Psi(Vq/x), in the true Q_0 interval. Write Y= X/V on nonempty support; Y has exponent at least tau0+o(1). The prime q is the only true primality used in this proof. The fixed class translates into one reduced class for q mod 3M, since (V,3M)=1 and a≠3; using q odd gives the equivalent reduced class mod Q with the same phi.

At prime ell not dividing Q, if ell|V, then N≡3 and N_-≡1 mod ell. In particular a pin d|N is impossible if (d,V)>1, and the negative-neighbor bad condition is vacuous at any such ell<=w. If ell does not divide V, the two roots N=0 and N_-=0 in the unit q variable are distinct nonzero residues:
 - the former is q=-3/(2V);
 - the latter is q=-1/(2V).
The roots are distinct because ell>=5. Thus a true d pin never collides with a negative-neighbor exclusion at its own prime; at primes dividing d the exclusion is already passed.

For fixed d with (d,VQ)=1 expand the remaining log-rough mask of N_- by even/odd Bonferroni in its bad primes ell<=w with ell∤Q V d. With depth O(H²), H=log L, its coefficient support e<=w^{O(H²)}=X^{o(1)}, squarefree disjoint from d Q V. Standard factorial upper tails of sum_{ell<=w}1/(ell-1)=O(H) give an arbitrarily inverse-log relative model approximation uniformly in d and V. All pin terms give one reduced class for q modulo Q d e. Relative to the actual q scale Y this modulus is <=Y^{1/2-margin} by vartheta_0<tau0/2 and the fixed Q. This is where the strict low-modulus cutoff enters.

## 3. Summed actual AP errors and normalized profile

Use the classical Bombieri–Vinogradov maximum reduced-class remainder for the q primes at scale Y (including prefix differences for the actual Q_0 intersection). By partial summation the estimate holds with the actual fixed smooth weight Psi(Vq/x) and without log q weight; its variation is bounded on each fixed-ratio interval and log q comparable to L. All such BV estimates are uniform in actual fixed V: Y>=X^{tau0+o(1)} and every relevant remainder modulus has the same fixed power margin. Sum over d and e. A given free modulus Q d e has at most tau(de) decompositions into the two disjoint pins, and coefficients have magnitude <=1. The divisor-weighted BV bound with arbitrary log-power accuracy follows by Cauchy from the unweighted BV bound and a fixed divisor moment times the elementary Brun–Titchmarsh individual upper at moduli <=Y^{1/2-margin}; in log-weighted notation the error is <=C Y/phi(Qde), so the second sum is <=Y times a fixed log power. Prime powers in psi, if present, may equivalently be removed by using the usual BV version for prime counts and a maximum remainder on that measure. Consequently the entire AP replacement error, uniformly for each V, is O_A(Y L^{-A}), choosing the classical log precision sufficiently large after all fixed data. Sum against the real ordered weights and group weight, retaining odd parity or bounding it by one for error. The harmonic identity sum_V weight/V <=H_QH_P/V_{Q,0} and X_A~X H_QH_P/L absorb the errors at arbitrary inverse-log precision. No separate model for the growing group multiplicity is invoked.

For this fixed V, let J_V be the integral of Psi(Vt/x) dt/log t over the true q window. The same uniform prime-count replacement with no residue requirement identifies the full candidate X_A with sum_V weight J_V up to arbitrary inverse-log relative error. The local pin main, relative to J_V/phi(Q), for the p rough mask before d is
\[
 C_{Q,V,w}=c_w\prod_{\ell\le w,\ell\nmid QV}(1-1/(\ell-1)).
\]
Given this mask, the additional N divisibility at an eligible ell∤Q V has density 1/(ell-2) when ell<=w (one nonzero unit root of N survives the different N_- root), and 1/(ell-1) otherwise. The independent block model and same AP expansion therefore yield, uniformly after summing d errors, J_V C_{Q,V,w} g_w(d)/phi(Q) for (d,V)=1 and zero for (d,V)>1.

Finally every prime in V is >=L^{20+o(1)} and log V=O(L), so sum_{ell|V}1/ell ≪ L^{-19+o(1)}; consequently C_{Q,V,w}/C_{Q,w}=1+O(L^{-19+o(1)}). Also
\[
 \sum_{d\le X^{\vartheta_0}}g_w(d)\ll L,
 \qquad
 \sum_{d\le X^{\vartheta_0},\,(d,V)>1}g_w(d)
        \ll L\sum_{\ell\mid V}g_w(\ell)\ll L^{-18+o(1)}.
\]
The first bound follows by comparing the reciprocal Euler product for g_w with the ordinary Mertens product, the quotient from the 1/(ell-2) factors convergent; the second follows by including one actual overlapping prime and upper bounding the remaining Euler product. This pays the V correction and the impossible pinned rows in **absolute summed d error** by O(X_A L^-17), even with the fixed class and full harmonic weight. The independent Bonferroni relative errors summed against g_w(d) remain smaller by selecting their arbitrary log precision. This proves (1).

## 4. Positive initial small-power sifted mass, and precise limitation

For any desired fixed fundamental-lemma accuracy eta, choose the initial block-sieve depth h sufficiently large, then b>0 so small that b(4h+2)<vartheta_0. Apply the original #011 block sieve (or the R41 explicit block construction) to the nonnegative fully weighted class and negative-neighbor mask with densities g_w. The upper condition g_w(ell)<=1/3 on ell>=5 and Mertens hypotheses are uniform. Equation (1) pays the entire remainder; one obtains actual sifted N mass
\[
 (1+O(\eta)+o(1))\frac{X_A}{\varphi(Q)} C_{Q,w}
                    \prod_{\ell\le X^b,\ell\nmid Q}(1-g_w(\ell)).
\]
The target b is arbitrarily small fixed, and the product is comparable to 1/(bL), uniformly in large fixed M, because its quotient to the ordinary one-root Mertens product is a convergent correction. This is a positive mass of **rough** values N=2u+3 on the complete parity candidate after the modeled negative-neighbor rough mask, not a prime atom. For the full extraction one still needs the medium-divisor conditional law and the shifted Type II replacement on the actual whole A(u), with the class and negative-neighbor mask. The single free slot method cannot pay d up to X^{1/2} merely by enlarging the q AP modulus. No twin-prime conclusion is derived here.
