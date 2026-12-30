# Two-small-tag signed deletion in the unchanged R124 remainder

Use the actual pairs and the same corrected coefficient \(W'\) of [R124, fixed 1a61a5e4](https://github.com/tara-sooo/A166944-Lean/tree/1a61a5e4609dcaed0b8e5f607cd98b8a0ab695d4/research/atg-twin-prime-history/round-124). No new correction, no new partner weight and no independent model comparison enter. The inputs are the signed short-divisibility estimates and positive band error argument proved in R123–124. The novelty is to omit an actual outside family with two small prime labels, through all degrees, keeping its signs.

## 1. Statement

Let \(L=\log x,\ H=\Pi_2 x/L,\ M=H/L,\ \delta=1/3650,\ \alpha=36\delta\). Use the two orientations \((m,y)=(n,n+2),(n+2,n)\), \(x/2\le n\le x-2\). The partners \(A,P\) and corrections are unchanged from R124 pinned-signs.md:
\[
 W'=(B-Z_A)A(y)+(-B-Z_P)P(y)-Y.
\]
Let \(\mathcal D=\{m:\mu^2(m)=1,\ P^-(m)>x^\delta\}\). The R124 pin family \(\mathcal P\subset\mathcal D\) has a unique small pin, all other prime factors at least \(x^z,\ z\ge.17\). Define
\[
 \zeta=7/20000=.00035,\quad
 \mathcal E=\{m\in\mathcal D:\#\{p\mid m:x^\delta<p\le x^\zeta\}\ge2\}.
\]
Thus \(\mathcal E\cap\mathcal P=\varnothing\).

We use the previously proved bounds, including before any rough mask:
\[
 |W'(m,y)|\le CL\tau(m),\qquad
 C=1+3650+4\binom{3650}{2}=26641351,
\]
with support on \(P^-(y)>x^{.01}\) and disjoint partners of weights at most one. The R124 product-cut.md combines the earlier signed short-divisibility estimates to give in each orientation, for arbitrary fixed \(N\),
\[
 \sum_{\substack{1<b\le x^\alpha\\b\ {\rm odd\ squarefree}}}
       \left|\sum_{b\mid m}W'(m,y)\right|\ll_N x L^{-N}.       \tag{1}
\]
The unrestricted signed sum of \(W'\) differs from the original \(R\) of R124 ledger.md by \(o(H)\), by the zero constant sums of the corrections. The constant coefficient itself in (1) is not estimated.

We prove
\[
 \limsup_x\frac{|R-\sum_{\mathcal D\setminus\mathcal E}W'|}{H}
 <6.80\cdot10^{-8},\qquad
 \limsup_x\frac{|\sum_{\mathcal E}W'|}{H}<6.81\cdot10^{-8}.   \tag{2}
\]
All sums here use both orientations and the original actual partner. The second bound also uses the former R124 deletion cost.

## 2. Exact top-band polynomial

Band \(i\ge0\) consists of odd primes \(x^{\theta_i}<p\le x^{\gamma_i}\), with
\[
 \gamma_i=\zeta16^{-i},\quad\theta_i=\gamma_i/16,\quad B_i=26+4i.
\]
Stop after the last possible nonempty band. On squarefree products \(a\) of band labels define \(\omega_i(a)=\log a/(\gamma_iL)\). Call a band-zero prime high if \(p>x^\delta\), low otherwise; \(h(a)\) counts the high labels. Since \(\theta_0<\delta<\zeta\), every prime in \((x^\delta,x^\zeta]\) is here.

The desired top indicator \(S_0\) says no low prime divides \(m\) and at most one high prime divides \(m\). On any actual integer, even with repeated prime factors, it is the exact full divisor sum
\[
 S_0=\sum_{a\mid m,\ a\ {\rm squarefree\ band-zero}}\mu(a)(1-h(a)).
\]
Indeed the zero-label event has coefficient \(\mu(a)\). For each high label \(r\mid m\), the event that it is the sole band label has coefficient \(\mu(a/r)=-\mu(a)\) at subsets containing \(r\), and zero otherwise.

Truncate at \(\omega_0(a)<B_0\) to give \(T_0\). For \(i>0\), use the ordinary R124 no-band-label indicators \(S_i\) and \(T_i=\sum_{\omega_i(a)<B_i}\mu(a)\). Write \(V_i\) and \(E_i\) for the positive counts of available squarefree products with \(\omega_i(a)<B_i\) and \(B_i\le\omega_i(a)<B_i+1\), respectively. Then
\[
 |T_0|\le35 V_0,\quad |S_0-T_0|\le35 E_0;\qquad
 |T_i|\le V_i,\quad |S_i-T_i|\le E_i\quad(i>0).             \tag{3}
\]
For the top error, separate the no-label part and each single-high-label part. For fixed \(r\mid m\) high, the latter truncation is over the other labels with cutoff \(\omega_0(d)<B_0-\omega_0(r)\). If there is no other label, it is exact; otherwise fix one other label \(q\) and pair subsets omitting \(q\) with those including it. Only larger members crossing the cutoff survive. With \(r\) included they are boundary products \(a\) in \([B_0,B_0+1)\). A given \(a\) can arise at most \(h(a)\) times over the choices of \(r\), and once from the no-label part. As each high label has normalized height \(>\delta/\zeta\), on the boundary \(h(a)<27\zeta/\delta=34.4925\). Thus \(1+h(a)\le35\). The same bound holds below the cutoff. This proves (3).

The product telescope now gives
\[
 \left|\prod_i S_i-\prod_i T_i\right|
 \le35\sum_j E_j\prod_{i<j}V_i\prod_{i>j}S_i.              \tag{4}
\]
The factor 35 is paid just once. The exact product indicator specifies all primes \(>x^\delta\) and at most one in \((x^\delta,x^\zeta]\), with prime 2 automatically absent from the physical support. On the indicated rough support, deleting repeats costs \(o(H)\) by the same reciprocal-square bound at \(x^\delta\) as R124.

The product polynomial's monomial exponent bound is
\[
 \sum_{i\ge0}B_i\gamma_i
 =\zeta\left(26\frac{16}{15}+4\frac{16}{225}\right)
 =.00980622222\ldots < \alpha=.00986301369\ldots .
\]
The extra \(\gamma_j\) at each boundary in (4) fits too, since the unused exponent from indices \(i>j\) is at least \(30\gamma_j/15=2\gamma_j\). Each monomial uniquely specifies its band parts, and has coefficient bounded by 35. The constant is 1. By (1) the signed sum of \(W'\prod T_i\) is \(\sum W'+o(H)=R+o(H)\).

## 3. Actual positive band error

Apply exactly the actual positive sieve argument in R124 product-cut.md §3, with \(\zeta\) in place of the previous band-height scale \(\delta\). Every boundary monomial is still below exponent \(36\delta\); hence the auxiliary divisor-hyperbola modulus remains below \(.52\). The checks \(.52+6(.07)<1\) and \(.32/(1-(\zeta+.01)/.07)<.38\) remain strict. The true \(y\)-support is unchanged. In every term of (4) the suffix requires \(P^-(m)>x^{\theta_j}\).

In detail, for a selected boundary product \(a\) including preceding band factors, write \(m=as\). The same divisor bound
\[
 \tau(m)\le 2^{\omega(a)+1}\sum_{d\mid s,\ d\le\sqrt{x/a}}1
\]
uses \(\omega(a)\) here for the number of distinct prime labels. In either orientation, the R124 positive upper for \(ad\mid m\) has limiting coefficient at most \(.38\Pi_2x/(ad\theta_j(.01)L^2)\). Summing the rough \(d\)-harmonics costs \((1+o(1))/\theta_j\). Earlier expanded bands cost \(16^2\) per band from their unrestricted positive \(2^{\omega(a)}/a\) mass. At band \(j\) the boundary reciprocal mass is bounded using the exponential tilt 4 by \(\exp(-4B_j+2I+o(1))\), where the R124 rational certificate gives
\[
 I=\int_{1/16}^1 e^{4t}\frac{dt}{t}<20.174,\qquad 16^4e^{-16}<.0074.
\]
The original varying-band domination remains valid: any boundary product has at least \(26+4j\) labels, giving a factorial tail in that positive harmonic mass, which dominates the earlier exponential factors in \(j\). The single constant 35 in (4) does not affect summability.

Combining both orientations, the upper in units \(H\) for (4) weighted by \(|W'|\) is consequently at most
\[
 35 C\,\frac{4(.38)}{.01}\left(\frac{16}{\zeta}\right)^2
       \frac{e^{-104+2I}}{1-16^4e^{-16}}
 <6.80\cdot10^{-8}.                                      \tag{5}
\]
The companion rational script verifies the strict decimal using a lower Taylor sum for \(e^{104-2(20.174)}\) and the already certified R124 bounds for \(I\) and the ratio. This is not a finite-sample inference. The formerly proved deletion of primes \(\le x^\delta\) for \(W'\) has absolute normalized limsup \(<2.183\cdot10^{-21}\) (R124 ledger). Equation (2) follows.

## 4. Incorporation in the original R124 ledger

Define
\[
 O^\star_J=\sum_{(\mathcal D\setminus\mathcal P)\setminus\mathcal E,\ \Omega(m)\le J}W'-Q_{AA}.
\]
The family \(\mathcal P\), its \(I=-\sum_\mathcal P W'\), the lower \(5.147H\) and the surplus use in R124 (15) are unchanged. For the original \(R\), the new total approximation error is bounded by the previous absolute degree-tail expression plus \(6.80\cdot10^{-8}\) (former small-prime cost no longer needed). Restricting the absolute high-degree tail to \(\mathcal D\setminus\mathcal E\) only decreases its upper. In particular the new \(e_J\) is \(<.00093323\) at \(J=38\), \(<.00021817\) at \(J=39\). The sufficient tests in R124 (17), with \(O_J^\star\) in place of \(O_J\), retain their strict margins including the \(.009M\) conclusion there.

This is a paid family of actual outside rows at every degree, not an upper for the unsigned positive part of those rows. It does not prove an upper for \(O_J^\star\), and gives no coverage for two primes at exponents near .004. No new extra-node correction is required.

## 5. Fixed binary repair classes (separate, not added global credit)

For any fixed \(K\ge1\) and odd residue \(n=a\bmod2^K\), impose the restriction on the **same** pairs in both orientations. The signed short-modulus proof and zero constant sums of the corrections remain valid: the original moduli are odd and appending \(2^K\) preserves strict sub-half level. Each reduced-class principal density for \(y\) includes the same factor \(1/\varphi(2^K)\). The positive band sieve in §3 also allows the restriction, since on \(m=ad t\) it prescribes one odd residue of \(t\bmod2^K\), giving \(1/\varphi(2^K)\) of the former odd interval main; the odd-prime bad roots and sieve constants are unchanged.

The same argument applies to the \(r\)-pinned lower sieve and positive shifted boxes for \(K,C_5,C_6\) of R124 moments.md. Append \(2^K\) to each odd test modulus; on the lower sieve this restricts the bare \(A(y)\) main by \(1/\varphi(2^K)\), and on the positive boxes the parent is likewise in a reduced odd class. All multiplicity bounds and fixed level slack are unchanged. Thus the same actual pinned-family credit and new signed deletion, restricted to that class, have respectively the lower \(5.147008648520H/\varphi(2^K)\) and upper error \(6.80\cdot10^{-8}H/\varphi(2^K)\).

In particular R125's exact paired-repair grid \(n=4096u+3649\) retains the actual family credit \(\ge5.147008648520H/2048\) on its own physical rows, not a product of two separately asserted probabilities. This bound also holds in all other fixed odd binary classes. The exact coalescence does not give extra signed credit or a bound for the outside sum. For a polynomial-height binary modulus or a selection by eventual trajectories, ordinary arbitrary-log absolute AP error does not imply relative error; the R125 finite-clock count need not supply that arithmetic comparison. This fixed-class result cannot be added to the global credit again.

The identities and analytic estimates in this manuscript are paper proofs, not Lean checks. The companion script checks the scalar rational arithmetic only. Neither the two-prime lower nor ordinary Collatz follows.
