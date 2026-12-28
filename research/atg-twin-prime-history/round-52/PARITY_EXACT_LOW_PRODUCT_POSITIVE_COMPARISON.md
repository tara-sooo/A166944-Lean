# R52: exact low-product orientation, a positive common model law, and a uniform Selberg spline

We retain the true N-prime and model integer rows, the original full A and the same power-radius Selberg coefficients of R46–R51. The new result eliminates **all individual-q tags and all signed lcm coefficients from the common comparison quantity**, by reindexing each physical integer by its exact product of small prime factors. A positive moment tail pays the size of that product. The true-side exact low-product mass is still not identified with its model. In particular no finite-phase or prime atom comparison is claimed as proved.

## 1. Genuine energy tail of the entire low prime product

Keep the definitions \(P=2u+1,N=P+2,L=\log x,R=x^b,w=L^{A_w}\), fixed class C mod \(Q=6M\), \(a_x=A\Psi\), \(X_A=\sum a_x\), \(\mathcal S=X_A/(\varphi(Q)L^2)\), \(B_*=X_A S_Q K_Q(w)/(\varphi(Q)L)\), \(H'=S_QK_Q(w)\mathcal S/V(w)\). As before,
\[
 dT=a_x1_C1_{N\,\mathrm{prime}}1_{P^-(P)>w},\qquad
 dM=a_x1_C\frac{1_{P^-(N)>w}}{L V(w)}1_{P^-(P)>w}.
\]
Let \(U_R=S_R^2\) be the unchanged high-only square on allowed primes outside Q and above w. Define the actual low log mass
\[
 W_b(P)=\sum_{\substack{w<p\le R\\p\mid P}}\frac{\log p}{\log R}
\]
over distinct primes. For any fixed integer j≥1, at sufficiently small fixed b, the actual moments satisfy
\[
 \boxed{\limsup_{x\to\infty}\frac1{\mathcal S}
        \sum d i\,U_R(P)W_b(P)^j\ll_j b^{-1},\quad i=T,M.}           \tag{1}
\]
As in R50/R51 the constant can be fixed uniformly for \(0<b\le b_0(j)\) before b is chosen.

Proof: expand the j-th power into terms with r distinct primes, \(1\le r\le j\). Since each log weight is at most one, replace the repeated powers by their first power, with only a j-dependent combinatorial cost. For \(D=p_1\cdots p_r\), \(w<p_1<\cdots<p_r\le R\), the R48 actual forced-square upper at pin level \(D\le R^j\) is
\[
 \sum_{D\mid P}d i\,U_R(P)
            \ll_j\frac{\mathcal S}{b^2L}\frac{1+\log p_1}{D}
\]
with summed negligible rounding. This is exactly R50's explicit uniform-b conversion; fix the old conditional-slot polynomials once with worst exponent \((j+2)b_0\) and strict slack for the count of D. The remaining harmonic sum is bounded by
\[
 \sum_{w<p_1<\cdots<p_r\le R}
       \frac{1+\log p_1}{D}\prod_{\ell=1}^r\frac{\log p_\ell}{\log R}
 \le (1+\log R)\left(\sum_{p\le R}\frac{\log p}{p\log R}\right)^r
 \ll_j bL .
\]
This proves (1). No arithmetic moment independence is assumed.

Take the R48 hard gate \(J=1_{P^-(P)>x^\delta}\), \(0<\delta<b\), whose global square omission is \(O_b(\delta+o(1))\mathcal S\), and remove repeated-prime rows at \(o_\delta(\mathcal S)\) as in R50. For each remaining actual P put
\[
 d(P)=\prod_{p\le R,\ p\mid P}p,\qquad m(P)=P/d(P).
\]
Then \(d(P)\) is squarefree, its primes lie in \((x^\delta,R]\), and **\(P^-(m(P))>R\)**. In particular \(U_R(P)=U_R(d(P))\) pointwise, not after any averaging. Empty d=1 is allowed. Since \(\log d(P)=W_b(P)\log R\), (1) implies
\[
 \boxed{\limsup_{x\to\infty}\frac1{\mathcal S}
      \sum d i\,J U_R(P)1_{d(P)>x^{\theta}}
        \ll_j b^{\gamma j-1},\qquad \theta=b^{1-\gamma},\quad 0<\gamma<1,}       \tag{2}
\]
after the negligible repetition removal. This is Markov with \(W_b>b^{-\gamma}\). Choose fixed j with \(\gamma j>1\); the omission is arbitrarily small as the subsequently chosen fixed b decreases.

The R51 largest-tag trim may simultaneously use \(\beta=b^{\gamma'}\) with \(\gamma'j>1,\ \gamma+\gamma'<1\), e.g. j=4 and \(\gamma=\gamma'=1/3\). Then \(\theta=b^{2/3}\ll\beta=b^{1/3}\) and the entire retained actual low product is smaller in power height than every retained largest tag \(q>x^\beta\). The total omissions at fixed b are precisely (2), R51's \(O_j(b^{\gamma'j-1}(1+|\log b|)^j)\mathcal S\) smooth-row error, the near-size composite \(O_b(\epsilon^2)\mathcal S\), and \(O_b(\delta+o(1))\mathcal S\) from J (do not pay J twice). Choose b, then delta and epsilon, and if required a fixed mesh precision. In particular \(\theta<1/2\), and it can be put inside the old designated-slot pin budget by choosing b sufficiently small. Without any largest tag restriction, (2) alone is applicable to the full and finite-phase squares.

## 2. Same positive exact-low mass for all square and largest-tag tests

Let \(\mathscr D\) be the squarefree \(d\le x^\theta\) whose prime factors lie in \((x^\delta,R]\) and avoid Q (include 1). For an integer \(k\ge1\) and an optional fixed exponent cutoff \(\lambda\in(b,1)\) define
\[
 B^i_{d,k}(\lambda)=
   \sum_{u:\ d\mid P(u)}d i(u)\,
      1_{P^-(P/d)>R}\,
      1_{\Omega(P/d)=k}\,
      1_{P^+(P/d)\le x^\lambda}.
\]
Write \(B^i_{d,k}(\infty)\) for the same mass without the maximal factor restriction. This is a **positive actual mass** for each tested d. The condition \(P^-(P/d)>R\) makes d exactly the product of all low factors of the physical P: no alternative d in the sum can represent that same row. Any repeated factor of d would require a low factor in the complement, hence contributes zero; repeated high factors are allowed, and removing them is harmless at the stated precision. J is automatic. Since \(d\le x^\theta\), the complement has height \(\asymp x/d>x^{1-\theta+o(1)}\), so \(k\ge1\).

On these rows \(U_R(P)=U_R(d)\), and \(\Omega(P)=\omega(d)+k\) exactly. Consequently the common positive-statistic formulas are
\[
 \begin{split}
 T_i^{\rm low}&=\sum_{d\in\mathscr D} U_R(d)\sum_{k\ge1}B^i_{d,k}(\infty),\\
 C_i^{\rm low}&=\sum_{d\in\mathscr D}U_R(d)\sum_{k\ge1}
             \big[B^i_{d,k}(1-\epsilon)-B^i_{d,k}(\beta)\big].
 \end{split}                                                       \tag{3}
\]
Here \(T_i^{\rm low}\) approximates the full square at the error of (2) and J; \(C_i^{\rm low}\) approximates R51's maximal-tag compact scalar on \(x^\beta<P^+(P)\le x^{1-\epsilon}\) at that same omitted-row bound. The bracket in C is a literal nonnegative count: all low factors are ≤R<x^\beta, so the maximal-factor condition is on the actual high complement alone. It counts composite P automatically. No q-tag weighting, signed Selberg lcm expansion, or factorization multiplicity remains in (3).

The finite-phase version is equally direct. For any fixed \(|z|=1\),
\[
 \sum d i\,U_R(P)z^{\Omega(P)}
    =\sum_{d\in\mathscr D}U_R(d) z^{\omega(d)}
               \sum_k z^k B^i_{d,k}(\infty)
       +O\big((b^{\gamma j-1}+O_b(\delta)+o_\delta(1))\mathcal S\big).       \tag{4}
\]
The physically important R48 nonnegative phase selector \(G_D(P)=1_{\Omega(P)\equiv1\pmod D}\), with fixed integer D chosen by that theorem, uses instead the exact indicator \(1_{\omega(d)+k\equiv1\pmod D}\) in (4). The resulting sum is positive, retaining the prime atom at d=1,k=1. It is not legitimate to replace it by a comparison of the total square alone. Likewise, to use the R51 direction via (3), the full-square true lower *and* the maximal-composite true upper (or their signed combination) are required. These two ways to target the actual prime atom are not claimed as proved by the reindexing.

## 3. Actual pin upper and explicit model L1 law in exactly this orientation

For the true and model exact-low base masses a positive actual upper is
\[
            \sum_k B^i_{d,k}(\infty)\ll \frac{\mathcal S}{b d},
                   \qquad i=T,M,\quad d\in\mathscr D .                         \tag{5}
\]
Here the old geometry is fixed and \(\theta,b\) small with the original strict slot margin. Fix the other actual factors \(V_0\) of the original designated ordinary prime slot r, \(u=V_0r\). The pin d|P gives one actual reduced progression modulo Qd (otherwise impossible), because the fixed class and the pin are units and \(d\) is coprime to \(V_0\) on a nonempty row. Its free length stays a positive power, since \(\theta\) is below the slot exponent. Test r primality to the old small fixed power, N primality to a small fixed power for T (N wrough for M), and the actual quotient P/d for R-roughness. At primes not dividing QdV0 with p≤R the quotient bad root is exactly P=0, distinct from r=0 and N=0. At primes dividing d we may drop quotient exclusion for the upper; their correction is bounded by \(1+o(1)\) since the d primes exceed \(x^\delta\). The original low w test on P is already satisfied by quotient roughness outside d, and the forced d primes pass it. Thus the positive ordinary block sieve has three-root product of order \(1/(L^2\log R)\) in T. In M the corresponding product is \(1/(L\log w\log R)\), restored to the same order by the \(1/(L V(w))\) model factor. The total lattice rounding is power-small with the fixed worst d exponent \(\theta\) and small b; the old nonnegative harmonic slot and class sums supply \(X_A/(\varphi(Q)d L\log R)=\mathcal S/(b d)\). This is the R45 positive pin and R49 positive progression argument, with the third root now tested to R rather than a separate hard delta. All count and maximal-factor restrictions only decrease the mass. In particular no relative equality on the true cohort follows from (5).

For the actual model define ordinary finite-product densities
\[
 f_{b,\lambda}(t)=1_{b<t\le\lambda}/t,\quad
 D_{b,\lambda,k}(v)=f_{b,\lambda}^{*k}(v)/k!,\quad
 D_{b,k}=D_{b,\infty,k}.
\]
With \(t_d=\log d/L\), the **exact-low model law** is
\[
 \boxed{\sum_{d\in\mathscr D}
       \left|B^M_{d,k}(\lambda)
       -\frac{H'}{\varphi(d)}D_{b,\lambda,k}(1-t_d)\right|
                   =o_{\delta,b,\theta,\lambda,k}(\mathcal S),}                \tag{6}
\]
including \(\lambda=\infty\) and d=1 with the conventions below. The cutoff equality convention is immaterial to the summed law after the boundary estimate. We use the fixed thresholds \(\lambda=\beta,1-\epsilon,\infty\); in particular none is an x-dependent endpoint or exactly 1 in the prime term.

For d>1 this is the R48 full-product pin/complement theorem applied with **d's lower prime threshold delta and the complement's lower threshold b**. Its proof does not need these two thresholds equal: d's primes exceed W, the macro rough threshold \(e^{\sqrt L}\), so the full expanded unit modulus is \(Q'd d_{\rm low}\) with \(d_{\rm low}=x^{o(1)}\) consisting of primes below W, where the high part d is uniquely determined. This is below the fixed 1/2 level by the choice of \(\theta\). The ordinary complement \(m=P/d\) is at fixed polynomial height, and the original +1 Type II uses d as an arbitrary bounded coefficient and the ordinary exact count k on m. The other form N is only logrough; its positive polynomial sandwich, fixed unit root P=-2 mod the low N pins, and the weighted congruence error are precisely those of R48/R49. The harmonic d sum is bounded at fixed parameters by \(\prod_{x^\delta<p\le R}(1+1/(p-1))\). Hence the same remainder holds in total L1 over all d, not merely for individual d.

For the additional maximal-factor cutoff \(\lambda\), first use smooth nonnegative multiplicative upper/lower cutoffs on the actual prime exponent vector of m, equal to the sharp indicator outside a fixed band of width h about \(\lambda\). This is the ordinary full-cell discrepancy extension of R50 (there is no moving q exponent here). For an exact fixed factor count k the ordinary proxy has the finite convolution density with \(1/t\) on \(t>b\) multiplied by the corresponding smooth cutoff. Nonprincipal Dirichlet GRH and last-prime summation, with every factor \(>x^b\), prove the required arbitrary log discrepancy as in R49; principal full-cell mean and the low N sandwich are unchanged. For k≥2 the density difference from the sharp cutoff is \(O_{b,k}(h)\) uniformly in the evaluated height, by choosing one factor exponent in that h-band and bounding the other convolution. For k=1 the density may jump when \(1-t_d=\lambda\). Over d>1 this is paid by the ordinary harmonic bound
\[
       \sum_{d\in\mathscr D:\ |t_d-(1-\lambda)|\le O(h)}
                      \frac1{\varphi(d)}\ll_{\delta,\theta}(h+1/L).
\]
Indeed split into the bounded count of prime factors of d, fix all but one, and use its reciprocal prime sum in the indicated narrow exponent interval. Thus the model upper/lower difference has total \(O_{\delta,b,\theta,k}(h)\mathcal S+o_h(\mathcal S)\). First take x to infinity then h to zero. This proves the sharp L1 law, with no unjustified continuity of the one-factor cutoff.

For d=1, m=P itself. Without the max condition its ordinary fixed-count full model law is R46/R48, including k=1 by the positive R46 prime extraction. With the fixed upper cutoff use the same least-prime mesh proof: for k≥2 split the actual least prime \(r\in[x^b,\sqrt P]\), test the companion \(P/r\) at the adjacent lower rough thresholds and with the same smooth maximal-factor cutoff, and require r itself to pass the maximal-factor cutoff. On the below-half r-range original Type II and the ordinary proxy give the upper/lower density integrals. They partition the finite ordered product density by its minimum as the mesh shrinks. The balanced strip costs arbitrarily small fixed error by the existing actual model positive balanced-box estimate (only k=2 can have the least prime near half-height). The smooth cutoff gaps are paid as above or by the reciprocal r bin sums. k=1 is either absent for fixed \(\lambda<1\), or is the known model prime atom for \(\lambda=\infty\). Thus d=1 has the same claimed main, using no true two-prime result.

Equations (3),(4),(6) give the original two model statistics by positive d-indexed weights; all factor-count sums are finite for fixed b. For the full sum the ordinary rough density \(\sum_k D_{b,k}(1-t_d)\) has order \(1/b\) uniformly on \(1-t_d\in[1-\theta,1]\) for sufficiently small fixed b, by the ordinary rough fundamental lemma (as R29/R46). Consequently (5) and the modeled all-count main have the same explicit \(\mathcal S/(bd)\) scale. This assertion is about the total over complement counts, not a positive lower for every individual k or maximal-factor stratum.

The model law (6) is not a true-side signed law. In particular the positive phase-selector sum in (4) must still be compared to the actual N-prime sum, or the paired lower/upper tests in (3) must be paid below the prime-atom margin. This reindexing removes the necessity of trying to transfer an absolute fixed-q contraction into a relative 1/q summed assertion. It does not establish the new true exact-low masses. One may try to compare their positive aggregate directly; per-d relative approximation would be sufficient but is not a necessary requirement of (3) or (4).

## 4. Uniform coefficient elimination: one common finite-exponent spline at error o(S)

There is a further actual simplification of the weights in (3),(4), valid even before the low-product tail. Unlike the earlier power-accurate R46 formula for coefficients bounded away from the radius, we need only an inverse-log pointwise error **on the hard gate**, uniformly to the top of R. For \(E\le R\), \(P^-(E)>x^\delta\), the ordinary allowed-prime sum obeys uniformly for every \(T\ge1\)
\[
 G_E(T)=G(T)+O_\delta((1+\log T)x^{-\delta})
           =c_Q\log T+O_Q(1)+O_\delta((1+\log T)x^{-\delta}).
\]
The first bound follows by summing \(h(p)G(T/p)\) over the at most \(b/\delta\) excluded primes of E; for \(T<p\) that term is zero. Also \(h(E)/g(E)=1+O_\delta(x^{-\delta})\). Substituting \(T=R/E\) into the exact optimal coefficient, using \(G(R)=c_Q\log R+O_Q(1)\), gives
\[
 \rho_E=\mu(E)\left(1-\frac{\log E}{\log R}\right)
                      +O_{\delta,b}(1/L),\qquad E\le R.
\]
No expansion beyond E=R is needed: the coefficient is exactly zero there. On a hard squarefree row d with ordered actual low-prime exponents \(\mathbf t=(t_1,\ldots,t_\ell)\), define the fixed piecewise-linear function
\[
 {\cal W}_b(\mathbf t)=
       \sum_{I\subseteq\{1,\ldots,\ell\}}
               (-1)^{|I|}\left(1-\frac1b\sum_{i\in I} t_i\right)_+ .
\]
Empty I contributes 1. There are at most \(2^{2/\delta}\) terms and all factors are real. Therefore
\[
        U_R(P)=U_R(d)={\cal W}_b(\mathbf t)^2+O_{\delta,b}(1/L)
\]
uniformly to the actual radius boundary. The total unweighted hard mass on either population is \(O_\delta(\mathcal S)\) by the same actual one-slot positive three-root sieve with cutoffs for r, N and P-roughness to \(x^\delta\) (the model normalizer cancels the low N logarithm). Hence the **absolute summed error** of this deterministic replacement in either (3) or (4) is \(O_{\delta,b}(\mathcal S/L)\), even for any extra bounded actual phase or maximal-factor selection. This is a genuine common statistic approximation, not a conjectured equality of the two measures.

Also, if \(\sum_i t_i\le b\) and \(\ell\ge2\), then the constant and linear terms in the full subset sum cancel exactly, so \({\cal W}_b=0\) (including equality at the radius). Thus all those exact-low classes can be deleted from the weighted statistics with o_\delta(\mathcal S) error, independently of model or true distribution. If \(\ell=1\) the weight is \((t_1/b)^2\); if \(\ell=0\) it is 1. For higher low product the displayed continuous spline retains the original coefficients' limiting signs automatically.

At fixed delta and b the squared spline is uniformly Lipschitz on each finite-dimensional exponent domain. Rounding the ordered low exponent vector to any fixed fine mesh h changes **both physical statistics** by at most \(O_{\delta,b}(h)\mathcal S\): the high complement count and actual maximal-factor selection can be left exact, and the same hard mass upper pays the weight error. Thus aggregate true/model comparison may be made on coarse exponent bins with explicit common nonnegative weights, instead of per-q or per-d precision. This is a further total-error reduction after (2); it does not supply the missing signed box masses. In particular it neither assumes that the bins are independent nor deduces a full count law from fixed-log pin data (R51's obstruction still applies).

**Status.** New positive actual low-product moment and size tail, true exact-low pin upper, full model L1 in the same one-to-one low-product orientation, and uniform weighted spline approximation hold with the stated ordinary/Type II inputs. The remaining arithmetic is the true N-prime mass with the actual complement R-rough and its exact count or maximal-factor restriction. No positive fixed-power prime atom or twin infinitude is established.
