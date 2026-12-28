# A weaker aggregate factor-residue test on the true rough prime atom

R45: The nonnegative cyclic comparator's stringent all-prime class support \(F_C(N)\) can be replaced by a finite aggregate factor-residue test. An optional narrow-band residue check gives suppression by the cyclic order using just one actual factor, not every factor. All false bounds below are for the whole actual parity-selecting A(u) candidate, by a positive upper on an actual prime divisor pin.

Use the same full #011 weight \(a_x(u)=A(u)\Psi(u/x)\), \(X_A=\sum a_x(u)\), \(p=2u+1\in(X,2X]\), \(N=p+2\), \(L=\log X\). Keep the fixed class \(N\equiv1\bmod6,\ N\equiv a\bmod M\), M a large fixed prime, primitive a different from 2 and 3, \(m=M-1,\ Q=6M,\ C=\{r\ {\rm prime}:r\equiv a\bmod M\}\). Retain the weights \(W_A(p)=(\log p){\bf1}_{p\ {\rm prime}}\) and \(W_B(p)=\Lambda_w(p)\). Write \(T_i=\sum_{{\rm class},N\ {\rm prime}}a_x(u)W_i(p)\) for the true N-prime atom. The R44 model lower for the actual N-prime atom on this full weight is \(T_B\ge c_A X_A/(\varphi(Q)L)\), with \(c_A>0\) independent of sufficiently large fixed M, under its stated external Type-II input.

Choose a fixed integer \(d\ge2\) sufficiently large for the original weight geometry. We can take \(d=m\), or choose d first then a large fixed prime \(M\equiv1\bmod d\). Put
\[
 0<\xi<1/2,\quad \tau=(1-\xi)/(d+1),\quad
 J_\tau(N)={\bf1}_{P^-(N)>X^\tau},\quad
 G_d(N)={\bf1}_{\Omega(N)\equiv1\pmod d}.
\]
Here \(\Omega\) counts actual prime factors with multiplicity. Every true prime N passes. On the fixed primitive class, \(F_C(N)=1\) implies \(\Omega(N)\equiv1\bmod m\), hence \(G_d=1\). If \(\chi_d\) is the order-d character mod M with \(\chi_d(a)=\zeta_d=e^{2\pi i/d}\), then the aggregate **factor-residue** test
\[
 \prod_{q^k\parallel N}(\chi_d(q)/\zeta_d)^k=1
 \quad\Longleftrightarrow\quad G_d(N)=1
\]
follows from \(\chi_d(N)=\zeta_d\). Its finite Fourier representation is
\[
             G_d(N)=\frac1d\sum_{j=0}^{d-1}
                                  \zeta_d^{-j}\zeta_d^{j\Omega(N)}. \tag{1}
\]
Each phase is completely multiplicative and the coefficient absolute sum is one. This does not require any individual factor to belong to C.

## 1. A genuine rough-quotient pin upper without the C-class support

Let
\[
 {\cal B}=\{r\ {\rm prime}:X^\tau<r\le(2X+2)^{1/(d+1)}\}.
\]
For any actual \(r\in{\cal B}\), either \(i=A,B\), we have
\[
 \boxed{\quad
 \sum_{\substack{u,\ {\rm class}\\r\mid N}}
      a_x(u)W_i(p)\,{\bf1}_{P^-(N/r)>X^\tau}
       \ll_{\rm geometry}
           \frac{X_A}{\varphi(Q)L}\frac{1+C/r}{\tau r}.
 \quad}                                                        \tag{2}
\]
The constant is independent of sufficiently large fixed d,M and \(\xi\in(0,1/2)\), with the threshold for X depending on the fixed choices.

Indeed repeat the full-candidate R43 positive pin upper, but without its F_C condition. Drop only the nonnegative parity multiplier for this upper. In the original positive ordered-slot expansion fix all except the designated ordinary prime q in the highest band and keep the actual complete group integer with its weight; let their product be V, so \(u=Vq\) exactly. Nonempty q windows have \(X/V\) at a fixed positive-power height, at least \(X^{\tau_0+o(1)}\). If \(r\mid V\), the pin is impossible because \(N=2Vq+3\); otherwise it fixes a reduced q class modulo r, compatible with the reduced external class modulo Q. In the free progression the three actual affine values are \(q,\ p=2Vq+1,\ b=(2Vq+3)/r\).

Choose d large so \(1/(d+1)\) is much smaller than the fixed \(\tau_0\). The free interval \(X/(VQr)\) is polynomial with log height bounded below by a fixed fraction of L. Take its dimension-at-most-three Selberg upper-sieve cutoff y a small fixed power of that interval; enlarge d so \(X^\tau<y\) uniformly. Sieve true prime q to y and the actual quotient b for all primes up to \(X^\tau\). For true p sieve to y and cancel its \(O(1/L)\) factor by \(\log p\); for model p sieve only to w and cancel that product by \(\Lambda_w\)'s normalization. Outside \(2,3,M,r,V\) the roots of these three affine tests are distinct when imposed (offset determinants 1,2,3). The ordinary q product costs \(O(1/L)\), the b product \(O(1/(\tau L))\) by Mertens. At r the pinned q,p are units and b needs no test because \(r>X^\tau\); pay at most \(1+C/r\). At V omit local tests with bounded correction since its factors exceed large log powers and V has polynomial height. The fixed Q corrections are bounded uniformly since \(Q/\varphi(Q)\) is. The uniform upper count on this actual progression is therefore \(O(X(1+C/r)/(V r\varphi(Q)\tau L^2))\). This is an elementary positive sieve on the free interval, with polynomial rounding margin. Sum remaining actual slots and group integer with their reciprocal weights, giving \(H_QH_P/V_{Q,0}\), and use \(X_A\asymp XH_QH_P/L\). This proves (2) without any factor-residue condition on b.

## 2. False mass from the aggregate phase alone

Define \(Z_i^{(0)}=\sum_{\rm class}a_x(u)W_i(p)J_\tau(N)G_d(N)\). Since a composite passing the two tests has \(\Omega(N)\ge d+1\), its actual least prime factor r lies in \({\cal B}\). Its quotient remains genuinely \(X^\tau\)-rough even if it contains another occurrence of r. Thus (2) and ordinary Mertens give
\[
 0\le Z_i^{(0)}-T_i
  \ll\frac{X_A}{\varphi(Q)L}\frac1\tau
          \sum_{r\in{\cal B}}\frac{1+C/r}{r}
  \ll ((d+1)\xi+o(1))\frac{X_A}{\varphi(Q)L}.                 \tag{3}
\]
The reciprocal sum tends to \(\log(1/(1-\xi))\). All parameters are fixed before taking X large. Taking fixed \(\xi\) small after d suffices to make the false mass smaller than \(c_A/4\). If \(\xi<1/(d+2)\), then for all large X the only allowed composite multiplicity count is exactly \(d+1\), though that refinement is not needed.

## 3. Optional single narrow-band residue-existence check

For any prime set S let \(I_S(N)={\bf1}_{\text{no actual }r\in S\mid N}\). Put \({\cal B}_C={\cal B}\cap C\) and
\[
 H_{\cal B}(N)=1-I_{{\cal B}_C}(N)+I_{\cal B}(N).
\]
Because \({\cal B}_C\subset{\cal B}\), this is a zero-one predicate: if N has any actual factor in the narrow band, at least one such factor must lie in C. Prime N has no factor in the band and passes automatically. The predicate is weaker than asking the actual least factor to lie in C and imposes nothing on all other factors.

For \(Z_i^{(1)}=\sum_{\rm class}a_x(u)W_i(p)J_\tau G_d H_{\cal B}\), a surviving composite has at least one actual \(r\in{\cal B}_C\) dividing N. Pin that factor (not necessarily the least); its quotient remains genuinely rough, so (2) applies. PNT/Mertens in the fixed class a modulo M yields
\[
 \sum_{r\in{\cal B}_C}1/r
                 =m^{-1}\log(1/(1-\xi))+o(1).
\]
Thus
\[
 \boxed{\quad 0\le Z_i^{(1)}-T_i
       \ll\left(\frac{(d+1)\xi}{m}+o(1)\right)
                                      \frac{X_A}{\varphi(Q)L}.\quad} \tag{4}
\]
The only residue averaging is a sum of positive actual per-prime pin upper bounds. The class of any other high factor, even conditioned on the first factor, is not modeled. This allows d large fixed after the geometry and \(\xi>0\) fixed, then M sufficiently large with \(d\mid M-1\) to beat \(c_A/4\); the rough exponent and the number d of phase terms need not depend on M.

Both variants are genuinely weaker than \(F_C\) on the integer domain. For example choose d+1 comparable large actual primes all \(1\bmod6\), with residues modulo M of total product a but not all equal a, and with the smallest prime in class a. For \(d<m\) take one residue \(a^{1-d}\) and d copies of a; for \(d=m\) replace two a residues by 1 and \(a^2\). PNT in fixed classes gives these magnitude choices. Their composite product N passes the class, count gate and roughness gate at its own dyad scale, and even the band check, but not \(F_C\). This contrasts their arithmetic supports, without claiming these particular products occur with the full A(u) weight.

For either j, the known positive model atom gives \(Z_B^{(j)}\ge T_B\). Under finite twins \(T_A=0\) eventually, so (3) or (4) bounds \(Z_A^{(j)}\) by a small fraction of this model scale, in the respective parameter order above. A sufficient comparison remains \(Z_A^{(j)}\ge Z_B^{(j)}-\eta X_A/(\varphi(Q)L)\) on arbitrarily large dyads, with \(\eta<c_A/2\). No such actual-versus-model estimate has been proved. The masks are bounded genuine coupled masks, so on already compatible R41 physical rough grids they preserve the complete-character diagonal estimate by re-interpolation as in R42, not the high mixed comparison. No high-factor residue uniformity or twin infinitude follows.
