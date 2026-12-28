# An all-prime small-power signed comparator using only a finite factor-count phase

R45 complement to the aggregate-residue nonnegative test. It removes the R26 all-factor prime class condition entirely, while retaining a bounded-coefficient divisor polynomial of arbitrarily small fixed power level and the whole R44 positive true-prime model atom. This uses a different, ordinary all-prime lower sieve: its omission factor is of dimension one, not the small cyclic class dimension \(1/m\). The actual-minus-model comparison is still the missing analytic step.

## 1. Exact atom and finite phase

Use the whole actual #011 candidate \(a_x(u)=A(u)\Psi(u/x)\), \(X_A=\sum a_x(u)\), \(p=2u+1\in(X,2X]\), \(N=p+2,\ L=\log X\), and the fixed unit class \(N\equiv1\bmod6,\ N\equiv a\bmod M\) of R44, with \(Q=6M,\ a\ne0,2,3\pmod M\). Keep \(W_A(p)=(\log p){\bf1}_{p\ {\rm prime}}\), \(W_B(p)=\Lambda_w(p)\). The R44 model input for the whole candidate is
\[
 T_B=\sum_{{\rm class},N\ {\rm prime}}a_x(u)W_B(p)
                \ge c_A\,X_A/(\varphi(Q)L),
\]
with positive \(c_A\) independent of sufficiently large fixed M, under that round's stated external analytic assumptions.

Choose a sufficiently large fixed integer \(d\), independently of M if desired, and a fixed small \(0<\eta_0<1/4\). Put
\[
       G_d(N)={\bf1}_{\Omega(N)\equiv1\pmod d},\qquad
            \rho=(1+\eta_0)/(d+1),\quad z=X^\rho .
\]
Let \(I(N)\) be the exact absence of **all** prime divisors up to z (omit those of Q, which automatically pass in the fixed unit class). Then on this class
\[
                      G_d(N)I(N)={\bf1}_{N\ {\rm prime}}.    \tag{1}
\]
Indeed a passing composite would have at least d+1 factors with multiplicity, each \(>z\), hence product \(>X^{1+\eta_0}>2X+2\). All actual primes N in the dyad pass. The completely multiplicative mask is the finite phase average
\[
             G_d(N)=d^{-1}\sum_{j=0}^{d-1}
                      \zeta_d^{-j}\zeta_d^{j\Omega(N)},
              \qquad \zeta_d=e^{2\pi i/d}.
\]
No residue condition on any individual large prime factor is imposed. If \(d\mid M-1\) and a is primitive, it is also the aggregate relative-residue test of the companion note, but (1) only needs the actual factor count and does not require that divisibility between d and M.

## 2. The all-prime log-half lower polynomial

Use a fixed exact bottom wheel \(I_0\) for primes up to a sufficiently large absolute \(W_0\) (excluding Q). Partition the remaining **ordinary primes of all classes** up to z into log-half blocks with upper endpoints \(z^{2^{-j}}\), lower endpoints
\(r_j=\max(W_0,z^{2^{-(j+1)}})\); truncate the final lower endpoint at \(W_0\). Write \(N_j(N)\) for the number of distinct prime hits in block j and \(I_j={\bf1}_{N_j=0}\). For integer starting depth K use
\[
 U_j=\sum_{\ell=0}^{2(K+j)}(-1)^\ell {N_j\choose\ell},
 \qquad \Delta_j={N_j\choose 2(K+j)+1}.
\]
The ordinary Bonferroni bounds are \(0\le I_j\le U_j,\ U_j-I_j\le\Delta_j\). Define the actual signed divisor polynomial
\[
 P_X=I_0\left(\prod_jU_j-\sum_j\Delta_j\prod_{i\ne j}U_i\right)
                          \le I_0\prod I_j=I .
\]
Its squarefree divisor coefficients have absolute value at most one: each monomial has either all block degrees in the upper ranges, or a unique block at its extra gap degree; the bottom wheel is disjoint. Its support and the pin products of the following positive error expansion have log-height
\[
        \log z\sum_{j\ge0}2^{-j}(2(K+j)+1)+O_{W_0}(1)
                 =(4K+6)\log z+O_{W_0}(1).
\]
In particular their exponent is \(\rho(4K+6)+o(1)\). The pointwise omission satisfies the explicit nonnegative bound
\[
  0\le I-P_X\le I_0\sum_{\emptyset\ne S}|S|
                   \prod_{j\in S}\Delta_j\prod_{i\notin S}I_i. \tag{2}
\]
This is the elementary product-gap inequality obtained by \(U_i\le I_i+\Delta_i\) in each distinguished gap term. Unlike R26's cyclic-class version, the harmonic mass of an ordinary log-half block is bounded by a fixed constant, not by \(1/m\).

## 3. Relative omission on the whole A(u) weight

For a positive gap term in (2), fix its actual squarefree pin product e of selected primes, and let j be the largest gap block index. Every pinned prime exceeds \(r_j\), and the original predicates in the smaller-log blocks and bottom wheel imply that \(N/e\) has no prime at most \(r_j\) (class primes already pass). We may discard the other restrictions for an upper.

The designated true ordinary slot upper sieve of the full-candidate R43 omission proof, now using **ordinary roughness** rather than C-restricted support, gives for either \(i=A,B\)
\[
 \sum_{\substack{{\rm class},\,e\mid N}}
       a_x(u)W_i(p){\bf1}_{P^-(N/e)>r_j}
       \ll_{\rm geometry}
         \frac{X_A}{\varphi(Q)L}
                     \frac{L}{\log r_j}\frac{F(e)}e ,
           \qquad F(e)=\prod_{\ell\mid e}(1+C/\ell).           \tag{3}
\]
Here all pins have sufficiently small fixed exponent in terms of the geometry. To verify (3), keep the exact ordinary factorial-normalized representation of the whole A, dropping parity only for the positive upper, and keep its full group integer and weight. Fix all but the highest-band designated prime q, with remaining product V so \(u=Vq\). A common factor of V and e would divide 3, impossible for the actual primes of e outside Q. The pin \(e\mid N=2Vq+3\) and class fix a single reduced q progression \( \bmod Qe\). In its true free parameter the three affine forms are \(q,\ p=2Vq+1,\ b=(2Vq+3)/e\). The free containing length \(X/(VQe)\) is polynomial with log-height comparable to L. Take a small fixed-power upper cutoff y of that interval; for d sufficiently large the inequalities \(z<y,\ w<y\) hold uniformly. At primes outside \(2,3,M,e,V\) the forbidden roots for q, p, b are distinct when imposed, by their offsets 1,2,3. Sieve q for true primality to y, b for absence of *all* primes at most \(r_j\le z\), and p either for primality to y or model w-roughness. Their respective factors are \(1/L,\ 1/\log r_j\), and a third factor cancelled by the prescribed actual \(\log p\) weight or model normalizer. The local pin corrections at e are bounded by F(e), the fixed Q corrections by absolute constants, and the V corrections by a uniform bounded product since its primes are large. The elementary dimension-three upper sieve in this genuine free interval gives
\(O(X F(e)/(V e\varphi(Q)L\log r_j))\).
Summing the remaining actual slot weights with factor \(1/V\) gives \(O(H_QH_P)\); since \(X_A\asymp X H_QH_P/L\), this proves (3). In particular the \(L/\log r_j\) cost has exponent **one**, not the cyclic-class \(1/m\) exponent.

The ordinary harmonic sum \(\sum_{q\in{\rm block}\ j}(1+C/q)/q\) is at most a fixed C_0 by the log-ratio two and ordinary Mertens (excluding Q only reduces it). Thus its \(2(K+j)+1\) distinct gap pins have total harmonic mass at most
\[
                       \nu_j=\frac{C_0^{2(K+j)+1}}
                                            {(2(K+j)+1)!}.
\]
Also \(\log r_j\ge2^{-j-1}\rho L\). Summing (3) over the true pin products and then over the nonempty S in (2), with their last index j, yields
\[
 \begin{split}
 \sum_{\rm class}a_x(u)W_i(p)(I-P_X)(N)
 &\ll \frac{X_A}{\varphi(Q)L}\rho^{-1}
       \sum_{j\ge0}2^{j+1}\nu_j
        \sum_{S'\subset\{0,\ldots,j-1\}}
                            (|S'|+1)\prod_{k\in S'}\nu_k\\
 &\ll \frac{X_A}{\varphi(Q)L}\rho^{-1}e^{-cK}.
 \end{split}
\]
For sufficiently large K the inner subset sum is bounded by
\(\exp(\sum\nu_k)(1+\sum\nu_k)\), and the geometric ratio of successive terms \(2^j\nu_j\) is at most \(1/2\) once K is large; the first factorial term is exponentially small. Thus the constant c is positive and fixed by the geometry. In particular,
\[
 \boxed{\quad
      \sum_{\rm class}a_x(u)W_i(p)G_d(N)(I-P_X)(N)
               \ll (d+1)e^{-cK}\frac{X_A}{\varphi(Q)L}.
 \quad}                                                        \tag{4}
\]
Multiplication by \(G_d\le1\) only decreased a positive omission.

Fix the geometry and \(c_A\) first. Choose \(K=\lceil C_2\log(d+1)\rceil+K_0\) with fixed \(C_2,K_0\) sufficiently large in terms of these constants, then choose d sufficiently large. The omission bound is less than \(c_A/4\) times its natural scale. At the same time the support exponent
\[
                   \rho(4K+6)=O(\log d/d)\longrightarrow0
\]
is as small as needed for the fixed designated-slot free-interval budget in (3), including \(z<y\). M is fixed sufficiently large for the R44 model input, independently of d if desired, and all X thresholds follow afterwards. This order does not require a uniform prime theorem in any growing modulus.

## 4. Alternative signed target

Let an optional genuine rough gate \(J_\tau(N)={\bf1}_{P^-(N)>X^\tau}\) have any fixed \(0<\tau<1\) (one may take \(\tau<\rho\) in actual rough-column applications), and put
\[
        Y_i=\sum_{\rm class}a_x(u)W_i(p)
                       J_\tau(N)G_d(N)P_X(N).
\]
This additional rough gate always passes the true prime atom, and on its admitted rows the original squarefree coefficient bound gives \(|P_X(N)|\le2^{2/\tau}\), a fixed bound. Leave it out if not needed for the comparison. By (1) and (4), \(Y_i\le T_i\) and \(T_i-Y_i\) is at most the positive omission just proved. In particular \(Y_B\ge(c_A/2)X_A/(\varphi(Q)L)\). Under finite twins \(Y_A\le T_A=0\) eventually. Thus a sufficient one-sided comparison at arbitrarily large dyads is \(Y_A\ge Y_B-\delta X_A/(\varphi(Q)L)\) with \(\delta<c_A/2\). No such comparison is established.

Unlike the original R26 cyclic mask, the only extra factor-count multiplier here is a finite sum of completely multiplicative root-of-unity phases. The ordinary signed polynomial has arbitrarily small fixed-power support and no all-factor class restriction. On compatible actual rough columns it remains a bounded coupled mask, but the high relative-character mixed comparison is not implied by boundedness or by its small divisor support. The true-prime atom is retained throughout; twin-prime infinitude remains unproved.
