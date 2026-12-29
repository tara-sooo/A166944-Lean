# Matching the actual semiprime coefficient in an asymmetric bilateral decomposition

The preceding balanced two-type protocol used a fixed factor threshold. This variant *changes the partner weight*: it is not another upper for the identical previous remainder. Matching the weight to the true Vaughan coefficient eliminates all semiprime-parent mixed terms without leaving a high-level short Type-I rectangle, and eliminates every further expanding parent with a single factor above a near-square-root cutoff (apart from a power-small error). The final signed upper on the remaining integers is not proved.

Fix \(0<v<u<1/2,\ u+v<1/2\), let \(x/2\le n\le x-2,\ N=n+2,\ L=\log x,\ M=\Pi_2x/L^2\), and set
\[
 U_{u,v}(m)=\sum_{\substack{d\ell k=m\\d>x^u,\ \ell>x^v}}\mu(d)\Lambda(\ell).
\]
Let \(P(m)=1_{\mathbb P}(m)\). Set \(A(m)=0\) unless \(m=rs\) with \(r<s\) distinct primes. On those semiprimes put
\[
 A(rs)=\begin{cases}
 0,&r\le x^v,\\
 \log r/\log(rs),&x^v<r\le x^u,\\
 1,&r>x^u .
 \end{cases}
 \qquad F=A-P .
\]
For sufficiently large \(x\), \(s\ge\sqrt{x/2-O(1)}>x^u\) in both slabs. Consequently \(U_{u,v}(m)=-A(m)\log m\) on *every* squarefree semiprime: the assignments \(\ell=r,d=s\) and \(\ell=s,d=r\) contribute exactly when the defining cutoffs allow them. It is zero on a prime. A square semiprime may again be dropped at \(O(\sqrt{x}L^{O(1)})\).

On the same physical pair and the same \(x\) in both directions the R119 ordinary Vaughan Type-I calculation applies. All its short moduli \(d\ell\le x^{u+v}\) have strict ordinary BV slack. The bounded semiprime factor weight \(\log r/\log m\) is legal: the split between \(r,s\) and their sizes is as in the finite box proof, ordinary partial summation in \(r\) and in the product endpoint handles the two logarithms (or bound smooth within-box error by a positive envelope, at arbitrarily high initial log precision). The contributing smaller prime has fixed polynomial height \(>x^v\). Thus the full Type-I main in each direction is exactly \(2\Pi_2\sum F\) at arbitrary fixed log precision, with no high short rectangle left unpaid. As before this is an identity for the genuine prime-root sum *as a whole*, not an assertion that a Vaughan summand is prime.

Write \(S_1=\sum_{n\in I}F(n),\ S_2=\sum_{n\in I}F(N)\), and define
\[
 Q_{PP}=\sum_{n,N\ \mathrm{prime}}(\log n+\log N),\quad
 Q_{AA}=\sum_{n\in I}A(n)A(N)(\log n+\log N)\ \ge0 .
\]
In \(Q_{PP}\) the same half-slab is implicit. On a prime–semiprime pair, the true-root side contributes the log of the prime times the weight of the opposite semiprime, and the reverse expanding side contributes the log of that semiprime times precisely the same weight. The mismatch is \(O(1/x)\) per pair and hence \(O(1)\) in all. Equal semiprime–semiprime pairs of types (two different adjacent integers) have the negative expanding sign and produce the favorable \(Q_{AA}\). No assertion about their frequency is used.

There is an additional exact support removal. If \(m=P_0h\) with \(P_0=P^+(m)>x^{1-u}\), then \(h\le x^u,\ P_0\nmid h,\ P_0>x^u\). For \(\ell=P_0\) the required divisor \(d>x^u\) cannot divide \(h\); higher powers of \(P_0\) do not occur. If instead \(\ell\mid h\), \(\ell\) a prime power, the allowable \(d\) with nonzero Möbius weight are exactly the \(P_0e\) with \(e\mid h/\ell\) and \(\mu(e)\ne0\). Hence the divisor sum is \(-1_{h=\ell}\), by the full Möbius divisor identity, without any squarefree assumption on \(h\). It follows that
\[
       U_{u,v}(P_0h)=-\Lambda(h)1_{h>x^v}.
\]
For a remaining parent of total degree at least three, the right side can only be nonzero for \(h=p^j>x^v,\ j\ge2\). The reciprocal tail of these integer powers is \(O(x^{-v/2}L^C)\), e.g. by the elementary dyadic bound \(O(\sqrt Y\log Y)\) for their number up to \(Y\). There are at most \(x/h\) possible complementary integers \(P_0\). Their full contribution, in either direction against \(|F|\le1\), is \(O(x^{1-v/2}L^C)\), negligible to arbitrary fixed logarithmic precision.

Define the literal still-unestimated quantity on the two orientations, with \(\Omega\) counted with multiplicity:
\[
 R_{u,v}=\sum_{n\in I}
 \left[
  1_{\Omega(n)\ge3,\ P^+(n)\le x^{1-u}} U_{u,v}(n)F(N)
 +1_{\Omega(N)\ge3,\ P^+(N)\le x^{1-u}} U_{u,v}(N)F(n)
 \right].
\]
The resulting identity is
\[
             Q_{PP}=-2\Pi_2(S_1+S_2)+Q_{AA}-R_{u,v}
                           +O_A(x/L^A)
\]
for every fixed \(A>0\). Although the shifted partner may be prime, every *expanding* parent here has at least three factors and no prime factor exceeding \(x^{1-u}\).

The independent ordinary bare integral for each slab has simple closed form:
\[
 \frac{2\Pi_2 S_i}{LM}\longrightarrow h_{u,v}
 =-1+\int_v^u\frac{dt}{1-t}
       +\int_u^{1/2}\frac{dt}{t(1-t)}
 =-1+\log((1-v)/u).
\]
The weight in the first integral is \(t+O(1/L)\) on this physical half-slab. This is not a model assumption about any conditional prime average. The direct genuine unsigned \(P+A\) score is positive at the natural scale for the numerical cutoffs below: by Green–Tao's Chen Theorem 6.1, the smaller of the two factors on their semiprime records exceeds \(p^{3/11}\), hence exceeds \(x^{.27}\) for large \(x\) and receives a fixed positive weight (a genuine prime neighbor has weight one). This fact is not necessary for the displayed bilateral identity.

For \(u=.48,v=.01\), \(h=-1+\log(33/16)<-.276\). The **single sufficient**, as yet unproved, estimate is
\[
                   R_{.48,.01}\le .54\,\Pi_2 x/L
\]
on arbitrarily large slabs. It would give \(Q_{PP}/(2L)\ge.005M\) there. For fixed \(u<1/2\) arbitrarily near \(1/2\) and \(v=(1/2-u)/2\) chosen *before* \(x\) tends to infinity, one may use any fixed allowance below \(2(1-\log2)\) by choosing the parameters close enough; the surviving factor ceiling is \(x^{1/2+\epsilon}\) with a fixed \(\epsilon>0\). No uniform estimate at \(u=1/2,v=0\) or moving exponents is intended. In particular, the larger numerical allowance is for this specific new weighted residual, not a relaxation of a bound on an identical earlier function. Favorable subfamilies of other decompositions cannot be carried over without reevaluating \(U_{u,v}\) on them.
