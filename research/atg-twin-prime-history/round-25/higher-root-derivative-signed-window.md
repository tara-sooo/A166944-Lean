# Higher-root derivative windows on the same actual shifted primes

Paper argument for Round 25; no new Lean proof or twin-prime lower bound. Use the actual sample and notation from [Round 24](../round-24/derivative-subpower-and-critical-window.md):
\[
 E_X h=\frac1X\sum_{X<p\le2X}\log p\,h(p+2),\qquad
 A(n)=\sum_q\frac{v_q(n)}q,\quad g_z(n)=e^{-zA(n)},\quad
 T_X=E_X1_{\mathrm{prime}}.
\]
Here all logarithms are natural, \(L=\log X,H=\log L\), and p,q index actual primes.

## 1. A signed filter at the cubic root, and a higher-order extension

Fix an integer \(k\ge3\) and real \(a\ge0\), independent of X. Put
\[
 m=k-1,\quad z=\frac{X^{1/k}}{L^a},\quad
 J_k(n)=1_{\Omega(n)\equiv1\pmod m}.
\]
In particular \(J_3=(1-\lambda)/2\) is the odd Liouville selector. The composite contamination satisfies
\[
 0\le E_X(g_z J_k1_{\mathrm{composite}})
       \ll_{k,a}\frac{(1+aH)^{k-1}}{L^k},\qquad
 E_X(g_zJ_k)=T_X+O_{k,a}\left(\frac{(1+aH)^{k-1}}{L^k}\right).
                                                               \tag{1}
\]
The cubic-root temperature thus has a false upper mass \(O(L^{-3})\) for \(a=0\), one logarithmic power smaller than the unsigned square-root result of R24, at a substantially lower temperature. For higher k it is important that the selector is the actual residue of the *multiplicity* \(\Omega\), not the number of distinct prime labels; prime powers need not be removed separately.

Proof. The next possible composite multiplicity is exactly k. Every larger permitted multiplicity is at least \(2k-1\), so by AM–GM \(A(n)\ge(2k-1)n^{-1/(2k-1)}\). Their total weight is exponentially small in a fixed positive power of X, even with the division by \(L^a\). For multiplicity k write \(n=p+2=q_1\cdots q_k\), \(q_1\le\cdots\le q_k\). If \(q_1<X^{1/(2k)}\), the single exponential factor \(e^{-z/q_1}\) already makes the total negligible.

Otherwise let \(b=q_1\cdots q_{k-1}\). For each fixed admissible tuple, count the last prime \(r=q_k\) for which \(br-2\) is prime in \((X,2X]\). The interval length is of order \(X/b\ge c_k X^{1/k}\), since an actual sorted tuple has \(b\le(2X+2)^{(k-1)/k}\). The ordinary two-linear-form upper sieve gives
\[
 \#\{r:br-2\in(X,2X],\ r,br-2\text{ prime}\}
        \ll_k \frac{X}{b L^2}.                                  \tag{2}
\]
This estimate is uniform in the tuple: outside the primes dividing \(2b\), the two forbidden roots are distinct; the remaining local factors are bounded in terms of k because b has at most \(k-1\) distinct primes. The forms counted exceed a sieve cutoff chosen as a small fixed power of the r-interval length. We use only an upper sieve and do not presume a positive two-form asymptotic.

To sum (2), keep the factor \(e^{-z/q_1}\) and bound all other exponential factors by 1. If \(q_1\ge z\), all \(q_i\) in the tuple lie in
\[
 [z,\; O_k(X/z^{k-1})]
 =[z,\; O_k(X^{1/k}L^{a(k-1)})].
\]
This contains \(O_k(1+aH)\) dyadic prime bands. Every retained label is \(\ge X^{1/(2k)}\), so its reciprocal prime sum per band is \(O_k(1/L)\). The weighted harmonic sum over the first \(k-1\) primes is therefore at most \(O_k(((1+aH)/L)^{k-1})\).

If \(z2^{-j-1}<q_1\le z2^{-j}\) for \(j\ge0\), the factor from q1 is at most \(e^{-2^j}\), and its harmonic sum in this band is \(O_k(1/L)\). Every other \(q_i\) lies between q1 and \(O_k(X/q_1^{k-1})\); the number of intervening dyadic bands is \(O_k(1+aH+j)\). Hence the weighted harmonic sum in these bands is at most
\[
 \ll_k \frac1{L^{k-1}}\sum_{j\ge0}e^{-2^j}(1+aH+j)^{k-2}
 \ll_k \frac{(1+aH)^{k-2}}{L^{k-1}} .
\]
We have enlarged the actual ordered tuples only for an upper bound. Restoring the factor \((\log p)/X=O(L/X)\) in (2) proves the false bound (1). On the prime sector the selector equals 1 and \(g_z(n)=1+O(z/X)\). Since \(T_X\ll 1/L\) by the usual upper sieve, its error is negligible relative to (1).

## 2. There is already an actual positive **unsigned** supply at this lower temperature

For each fixed \(k\ge5\) and \(a\ge0\),
\[
 S_0(X):=E_X g_z\gg_k 1/L                                       \tag{3}
\]
on every sufficiently large dyad; no twin assumption. Indeed put \(y=2X^{1/k}\). The linear lower sieve on actual primes p in the dyad for \(p+2\) free of odd primes up to y has dimension one and density \(1/(q-1)\) at q>2. With a Bombieri–Vinogradov level \(D=X^{1/2-\epsilon}\), choose \(\epsilon>0\) small enough that \(s=\log D/\log y>2\) by a fixed margin. The lower linear-sieve function is positive there, giving \(E_X1_{P^-(p+2)>y}\gg_k1/L\). On this same rough cohort \(\Omega(p+2)\) is bounded in terms of k, and \(g_z(p+2)\ge\exp(-O_k(z/y))\gg_k1\). This proves (3). The case \(k=4\) also follows on the true dyadic rough Chen cohort in Green–Tao, [Theorem 6.1 and its stated roughness formulation](https://www.numdam.org/article/JTNB_2006__18_1_147_0.pdf), already used in Round 02: all factors exceed \(p^{3/11}\) and \(\Omega\le2\), so \(g_z=1-o(1)\) at \(z\le X^{1/4}\). This last supply is not asserted on any other cohort or conditional on the sign class in (1). In particular no \(k=3\) lower of the form (3) is asserted here.

The contrast is now on the **same actual inputs and weight**, with positive unsigned mass and very small selected composite mass. Let \(\omega=e^{2\pi i/m}\) and
\[
 S_r(X)=E_X[g_z(n)\omega^{r\Omega(n)}]\quad(0\le r<m).
\]
The \(m\) functions inside these expectations are completely multiplicative. Fourier inversion gives the exact identity
\[
 S_0(X)+\sum_{r=1}^{m-1}\omega^{-r}S_r(X)
       =mE_X(g_zJ_k)
       =mT_X+O_{k,a}\left(\frac{(1+aH)^{k-1}}{L^k}\right).       \tag{4}
\]
Under finite twins, for \(k\ge5\) the right side is a very small \(O_{k,a}(L^{-k}(1+aH)^{k-1})\) on every sufficiently large dyad, while (3) holds. Consequently
\[
 \max_{1\le r<m}|S_r(X)|\gg_k 1/L.                               \tag{5}
\]
At least one genuine nontrivial signed mode must carry that much mass; no cancellation or equality of residues is automatic in this polynomially rough regime. The statement does not assume or predict an equipartition of the multiplicities.

## 3. What the primary shifted-prime sign results actually supply

For [Hughes, *Two-point Chowla and multiplicative functions at shifted primes*, v1](https://arxiv.org/html/2612.15815v1), the quantitative rough Möbius balance of Corollary 10 has \(\log Z_0\le L^{1/2-2\eta}\). The local \(\Omega\)-law of Corollary 11 is asymptotic only for \((j-1)/\log\log X\) in compact subsets of \((0,3)\), not the fixed j selected here. Theorem 7 does permit each of the functions in (4), with majorant \(F=g_z\le1\). But \(\sum_{q\le 2X}g_z(q)/q=O_k(1)\) and its lower harmonic-mass hypothesis only permits \(\delta=0\) uniformly with fixed \(E_0\): the weights below \(X^{1/(2k)}\) are exponentially suppressed. The unnormalized log-weighted error quoted there is \(O_{\eta,k}(X L^{-1+\eta})\), exceeding the actual mode scale \(X/L\) in (5). Its marked transfer (Theorem 12) has strong savings only on a different marked sector: a factor from its subpower prime bands already imposes \(g_z\le\exp(-X^{1/k-o(1)})\) here. Such marks cannot supply the critical signed quantity in (4).

One may also distinguish the Cramér comparison from the actual sign law. With \(\Lambda_w\) as in R22 and \(w=L^{B_0}\) for fixed \(B_0\), the ordinary integer model has
\[
 \frac1X\sum_{X<n\le2X}\Lambda_w(n)g_z(n+2)J_k(n+2)
             =(2C_2+o(1))/L.                                   \tag{6}
\]
Indeed on \(n+2\) prime the main term is the same one-dimensional prime progression-sieve main term as in R22 (now \(z\ll X^{1/k}\), so the prime weight tends to 1). For the composites with \(\Omega=k\), the same tuple argument as §1 uses only the upper count of the last prime \(r\), bounded by \(O(X/(bL))\); multiplication by \(\Lambda_w\ll H\) gives total normalized error \(O_{k,a}(H(1+aH)^{k-1}/L^k)=o(1/L)\). Greater multiplicities are exponentially suppressed as before. Thus (6) evaluates a positive term in a **model**, not a parity balance for real p. The error from Theorem 7 still cannot transfer it at relative precision.

This supplies an actual lower (3) and an explicit signed comparison (1), (4) on exactly that population at a lower temperature where linear-sieve lower bounds are already positive. It does not establish a positive share of the residue class \(1\bmod(k-1)\) on the real population at the precision needed to exceed its false mass. No new genuine twin endpoint has been forced.
