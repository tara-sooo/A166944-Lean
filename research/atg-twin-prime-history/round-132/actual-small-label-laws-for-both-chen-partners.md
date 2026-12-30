# Can observing every small prime label distinguish the two actual Chen partners?

We use the [original R121 half slab and the unaltered opposite weights](../round-121/short-divisors.md). Let \(I=[x/2,x-2]\cap\mathbb Z\), \(L=\log x,\ \delta=1/3650,\ H=\Pi_2x/L\). Fix either physical orientation \((m,y)=(n,n+2)\) or \((n+2,n)\). The two nonnegative sampling weights are \(P(y)=1_{y\ {\rm prime}}\), and \(A(y)\) supported on \(y=uv\) with distinct true primes \(x^{.01}<u<v\), of weight \(\log u/\log y\) if \(u\le x^{.48}\), otherwise 1. Put \(a_*=\log(33/16)\), and \(\mathcal D=\{m\ {\rm squarefree}:P^-(m)>x^\delta\}\). These are real physical samples; there is **no coupling to a fictitious integer** in their definition.

For \(\delta<b\le.01\), let \(J_b(m)\) be the **set of prime identities** \(q\mid m,\ x^\delta<q\le x^b\). We do not reveal the remaining cofactor of \(m\). For \(Z=P,A\) let \(\mathcal L_Z^b\) be the law of \(J_b\) on \(\mathcal D\), with sampling weight \(Z(y)\), normalized separately in each orientation. Compare with the independent law \(\nu_b\) including each prime in this band with probability \(1/(q-1)\).

| top exponent \(b\) | number \(k\) of incidence moments | upper bound on \(\limsup\|\mathcal L_Z^b-\nu_b\|_{\rm TV}\), for either actual \(Z\) |
|---|---:|---:|
| .005 | 96 | \(10^{-58}\) |
| .008 | 60 | \(10^{-21}\) |
| .010 | 48 | \(7\cdot10^{-12}\) |

Consequently even observing *all* such labels through the full original cutoff \(x^{.01}\) distinguishes the two normalized genuine opposite-partner laws by at most \(1.4\cdot10^{-11}\) in limiting total variation. The distributions need not be exactly equal at these **fixed powers**. The statement is stronger than testing a fixed number of pin counts: actual labels, their relative order, the full multiplicity-free list, a rule varying with \(x\), or any data attached deterministically to these labels can be used.

## 1. The source estimate and the low sieve

Let \(X_Z=\sum_{n\in I}Z(y)\). Then \(X_P\sim x/(2L),\ X_A/X_P\to a_*\). These are ordinary one-coordinate prime-product masses; no correlation of two prime indicators is used. Put \(z=x^\delta\), \(V(z)=\prod_{2<r\le z}(1-1/(r-1))\). The oddness of both endpoints on the support has already removed 2. By Mertens,
\[
                   V(z)\sim\frac{2e^{-\gamma}\Pi_2}{\delta L}.
\]
For each fixed rank \(0\le j\le k\), each squarefree product \(d\) of \(j\) band primes satisfies \(d\le x^{.48}\). For all three rows in the table, take the common low sieve level \(D=x^{.018}\), with \(s=\log D/\log z=65.7\). The ordinary prime or two-prime distribution theorem in [R121 §3](../round-121/short-divisors.md) has level \(x^{.499}\) with arbitrary inverse-log savings. For \(u\le D\) a squarefree product of odd primes at most \(z\), \(du\le x^{.498}\), \((d,u)=1\); the relevant residue of \(y\) is the fixed unit \(+2\) or \(-2\bmod du\). All factors of the \(A\)-source exceed \(x^{.01}\), so are coprime to every such modulus. The low primes in \(u\) and band primes in \(d\) are disjoint: each \(du\) determines its split. Thus one may sum the absolute remainders from the two one-sided sieves over *every* \(d\) of each rank, even with arbitrary bounded weights chosen on those \(d\).

Write
\[
 S_Z(d)=\sum_{n\in I,\ d\mid m,\ P^-(m)>z}Z(y),\qquad
                 w_d=1/\varphi(d).
\]
The dimension-one sieve of local density \(1/(r-1)\) gives lower and upper bounds
\((f(s)+o(1))w_d X_Z V(z)\) and \((F(s)+o(1))w_d X_Z V(z)\) for \(S_Z(d)\), **with additional remainder bounds summable in absolute value over \(d\)**. This is not an assertion of individual relative prime distribution for every \(d\). More explicitly the sum of the absolute remainders over each rank for both sieves is \(O_N(xL^{-N})\) for every fixed \(N\) by the previous paragraph. The \(o(1)\) from the sieve main terms is uniform in \(d\), since the low-prime density and level are identical. Replacing the rough integer by its squarefree restriction costs at most \(O(x^{1-\delta}+\sqrt x)\) in raw mass using all prime squares \(q^2\mid m,\ q>x^\delta\). The sum over divisor incidences adds only a fixed multiplicity depending on \(\delta,k\) on rough rows, which is harmless in the limit.

The dimension-one extremal functions have \(f(s)\le1\le F(s)\) in this range. Their differential equations (e.g. [Ford, linear sieve, (7.3)](https://ford126.web.illinois.edu/Sieve_methods_notes_part6.pdf)) give
\[
 F(s)-f(s)=\frac{2e^\gamma}{s}\rho(s-1),\qquad
 e:=\frac{4}{65\cdot64!}
\]
as an upper bound on the displayed difference at \(s=65.7\); here \(\rho\) is the Dickman function. Indeed \(s(F-f)/(2e^\gamma)\) is 1 on \([1,2]\) and thereafter satisfies the delay equation for \(\rho(s-1)\). Since \(u\rho(u)=\int_{u-1}^u\rho(v)\,dv\) and \(\rho\) is nonincreasing, \(\rho(u)\le1/\lfloor u\rfloor!\). Therefore with \(S_Z\) now squarefree-restricted, for each such rank
\[
 \limsup\ \sum_d\left|\frac{S_Z(d)}{X_Z V(z)}-w_d\right|
                    \le e\,\limsup\sum_d w_d,\qquad
 \limsup\left|\frac{S_Z(1)}{X_Z V(z)}-1\right|\le e.                 \tag{1}
\]
In the rank-zero version \(d=1\) denotes the empty incidence. Normalizing by the actual \(S_Z(1)\) costs at most another factor \(2/(1-e)\) on the rank error. The ordinary sum \(\sum_{x^\delta<q\le x^b}w_q\to\lambda=\log(b/\delta)\), and \(\sum_{|d|=j}w_d\le(\lambda+o(1))^j/j!\), where \(|d|\) denotes the number of band primes.

## 2. Full-list test, including arbitrary label selection

For \(G:2^{\mathcal Q}\to[0,1]\) take its finite-set Möbius differences \(G_\Delta(E)=\sum_{E'\subseteq E}(-1)^{|E|-|E'|}G(E')\), of magnitude at most \(2^{|E|}\). Truncate the full inversion \(G(J)=\sum_{E\subseteq J}G_\Delta(E)\) above rank \(k\). For \(N=|J|\le k\) there is no truncation error; otherwise it is at most \((1+3^k){N\choose k}\), since \({N\choose j}\le{N\choose k}{k\choose j}\) for \(j\le k<N\). For the real and independent laws the factorial moment costs at most \((1+e)/(1-e)\) and 1 respectively times \(\lambda^k/k!\) in the limit. The rankwise differences in the truncated expectation cost at most \(2e e^{2\lambda}/(1-e)\) by (1). We therefore have the uniform total-variation limsup bound
\[
 \frac{2e}{1-e}\exp(2\lambda)
       +(1+3^k)\frac{2}{1-e}\,\frac{\lambda^k}{k!}.                  \tag{2}
\]
The three values in the table follow, for instance using \(2.91,3.38,3.60\) as strict rational upper bounds for the three \(\lambda\)'s and \(\exp(7.2)<2000\). The exact rational [verifier](small-label-law-certificate.py) checks outward constants including the logarithm upper bounds.

## 3. Consequence for a bounded signed comparison, and its boundary

For every sequence of functions \(|g_x(J)|\le1\), if \(b=.005\), in either actual orientation
\[
   \limsup \frac L H
    \left|\sum_{\substack{n\in I\\m\in\mathcal D}}
        g_x(J_b(m))\,[A(y)-a_*P(y)]\right| <10^{-53}.                  \tag{3}
\]
To check units, use both TV bounds (a signed test costs twice TV), both actual normalizers from (1), and \(L X_P V(z)/H\to e^{-\gamma}/\delta\). A safe upper is \((4\cdot10^{-58}+4e)(1+e)/\delta<10^{-53}\), since \(a_*<1\). At \(b=.01\) the same argument gives less than \(2\cdot10^{-7}\) in units \(H\) per orientation. For the original \(A-P\) instead of \(A-a_*P\), subtract the known signed term \((1-a_*)\sum g_xP\); it is **not zero**.

Thus bounded small-label scores can be accounted for accurately under both of the original real positive partner weights. Taking \(g_x\) to be a pointwise test of the entire unordered list does not invalidate (3). But \(B(m)/L\), the marks \(Z,Y,X\), and a condition disclosing the rest of \(m\) are **not** functions of this list. The estimates do not determine the original signed sum against those functions. They are compatible with the R126 parity countermeasure on this observable: its relevant conditional divisor and ordinary low-sieve data are the same. A proof of strict excess would need a cofactor-dependent difference not preserved by replacing either phase by the above matched marginal; it does not follow by subtracting two positive upper bounds. No Collatz-density or GRH assumption was used in this note.
