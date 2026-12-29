# Retuning the Vaughan cutoffs eliminates every expanding semiprime, with a strict signed source left at degree at least three

This strengthens the bilateral balanced protocol. The actual target \(P\) or \(B\) and its bare signed main are unchanged; the Vaughan decomposition is changed on **both** sides, so its remaining sum is not identical to the one cut at .2 in the companion paper. Put \(\beta=109/400=.2725\), \(b=.48\), \(P=1_{\mathbb P}\), \(B=1_{\{rs:r<s\ {\rm primes},\ r,s>x^\beta\}}\), \(F=B-P\), \(N=n+2,\ x/2\le n\le x-2\), \(L=\log x\), \(M=\Pi_2 x/L^2\).

## 1. Exact low and high terms

Use \(U=V=x^\beta\) in the *parent* Vaughan identity. The first Type-I term still recovers \(2\Pi_2\sum F\). In the second Type-I term keep its sign: evaluate only \(d,\ell\le x^\beta,\ d\ell\le x^b\) by the ordinary fixed-residue BV theorem for \(F\) (one- and two-prime products). For each \(\ell=q^j\) in that range the upper endpoint \(D_\ell=\min(x^\beta,x^b/\ell)\) of the Möbius harmonic sum is at least \(x^{b-\beta}\). The exact totient-overlap formula R119 (7) therefore has main \(O_A(L^{-A})\) after summing with \(\Lambda(\ell)/\phi(\ell)\): for \(q\le x^{(b-\beta)/2}\) the second endpoint is still polynomial, and for larger \(q\) its extra \(1/[q(q-1)]\) pays the crude absolute bound. The modulus weight is at most \(\sum_{\ell\mid m}\Lambda(\ell)=\log m\). The unit correction, error for all subintervals and ordinary root prime-power cost are exactly those previously paid in R119 and hold for \(a=2,-2\). Thus the correct remaining integer coefficient is
\[
 V_\beta(m)=\sum_{d\ell k=m}\mu(d)\Lambda(\ell)
 \big[1_{d,\ell>x^\beta}-1_{d,\ell\le x^\beta,\ d\ell>x^b}\big].
\]
In particular, the second, **negative** short rectangle beyond \(x^b\) is not evaluated by assumption. The first term always has \(d\ell>x^{2\beta}\).

Every occurrence in the negative short rectangle has \(d,\ell>1\) and \(k\ge (x/2-O(1))/x^{2\beta}>1\) on either slab. For a prime \(m\) both terms vanish. For \(m\) a product of two distinct primes the whole coefficient is exactly \(-\log m\) if \(m\in B\), and exactly zero otherwise: in the high term the two factors must be assigned to \(d,\ell\) in one order or the other. Square semiprimes can be dropped at cost \(O(\sqrt{x}L^{O(1)})\); on \(m=r^2\) the number of factorizations into three slots is bounded absolutely. No contribution from the infinitely many possible unbalanced semiprimes remains in the error.

Consequently, writing \(S_1=\sum_{n\in I}F(n),S_2=\sum_{n\in I}F(N)\), the same bilateral mixed-pair calculation is exact in the form
\[
 Q_{PP}=-2\Pi_2(S_1+S_2)+Q_{BB}-R_{\ge3}+O_A(x/L^A),
\quad
 R_{\ge3}=\sum_{n\in I}
 \{1_{\Omega(n)\ge3}V_\beta(n) F(N)
       +1_{\Omega(N)\ge3}V_\beta(N)F(n)\}.
\]
Here \(Q_{XX}\) is the sum of \(\log n+\log N\) over actual \(XX\) pairs, and \(\Omega\) counts multiplicity. Thus in **this** benchmark the expanding side is always an integer of degree at least three (the opposite side is still a true prime or the specified balanced semiprime). The signed constant \( -1+\log(291/109)<-.018\) is as in the companion paper. A one-sided upper \(R_{\ge3}\le .030\Pi_2 x/L\) infinitely often suffices for at least \(.0025M\) weighted genuine twins on those slabs. The total upper is open.

## 2. Pointwise formula on a hard composite class

If \(m\) is squarefree composite and every pair of its prime factors has product \(>x^\beta\), let \(j\) count the factors \(\le x^\beta\). For every high \(\ell\mid m\), the full Möbius divisor sum of \(m/\ell\) is zero; below \(x^\beta\) its only divisors are 1 and the \(j\) individual small primes. For every active short term \(d\) is itself a single small prime distinct from \(\ell\); the minus sign makes its contribution positive. This proves the exact identity
\[
 V_\beta(m)=(j-1)\sum_{\substack{p\mid m\\p>x^\beta}}\log p
       +\sum_{\substack{p<q,\ p,q\mid m\\p,q\le x^\beta,\ pq>x^b}}\log(pq).
\]
It applies in particular at \(P^-(m)>x^{\beta/2}\). Thus \(j=1\) makes the whole coefficient vanish, \(j\ge2\) makes it nonnegative, and \(j=0\) makes it \(-\log m\). These statements are pointwise on the indicated squarefree composite, not signed distribution assertions on its neighbor.

## 3. An actual strictly favorable source for the retuned coefficient

To capture genuine nonzero mass here we reapply the R108/R113 two-tag construction in slightly different bands; its original band and the original \(.2\)-cutoff signed source cannot be imported without checking. In the opposite orientation seek true primes \(N=n+2\) with \(n=q_1q_2 r_1\cdots r_h\) squarefree,
\[
 x^{.1363}<q_1\le x^{.1364},\qquad
 x^{.1365}<q_2\le x^{.1366},\qquad r_i\ge x^{.142}.
\]
Use the direct well-factorable lower sieve for the residual \(n/(q_1q_2)\) at level \(x^{.297}\). Total modulus capacity is at most \(x^{.5700}<x^{4/7-\varepsilon}\). The larger half of any splitting of the advertised level accepts the whole \(q_1q_2\) tag (capacity \(.2850>.2730\)); factor the remaining sieve sequence across the capacities left over. The two prime tags determine their own ranges, and possible overlap with sieve factors has fixed bounded multiplicity because all such tags are \(\ge x^{.1363}\). The original squarefree modulus version, exact \(1/\phi(q_1q_2 d)\) correction for shared primes, and positive primality square deletion are unchanged. As in R108 the associated main is proportional to the harmonic mass \(H_q=\sum 1/\phi(q_1q_2)\) of the two bands, which tends to a strictly positive constant. All direct fixed prime residues are now \(+2\), permitted in BFI.

In the R113 units (that is \(2M H_q\) for the aggregate) the direct coefficient is \(\log(.297/.142-1)/.297>.294\). The exponent \(e=\log(x/(q_1q_2))/L\) lies in \([.7270,.7272]\). At most five residual prime factors are possible. For \(k=4,5\) the ordered harmonic integral \(I_k\) for all \(k\) residual factors at least \(x^{.142}\) has the conservative upper
\[
 I_k\le \frac{(1-kZ)^{k-1}}{(k-1)!k!\, Z^k},\qquad Z=.142/.7272 .
\]
Indeed this is the translated simplex volume in \(k-1\) coordinates, divided by the \(k!\) orderings, times the largest possible integrand. Apply ordinary product BV to each fixed true \(k\)-prime residual before sieving the prime \(q_1q_2 r_1\cdots r_k+2\). The R113 ordinary switched upper remains \(2I_k/e^2\) in the same units; the level is the square root of the *residual* coordinate, not of \(x\). Summing over the two genuine bands costs only their positive harmonic sum. The two upper coefficients are respectively less than .190 and .000002. One may check the direct inequality rationally by \(\log(1+v)\ge v-v^2/2\) with \(v=.297/.142-2\); both upper bounds are rational. Thus, after choosing fixed sieve accuracies sufficiently small, the \(1\le h\le3\) records remain with a genuine fixed positive margin, in particular \(\gg x/L^2\) distinct roots. The marks are the two unique least factors. No prescribed individual pair and no specific residual degree are assumed.

For every such \(n\), each pair of distinct factors has log exponent \(>.2728>\beta\), and both marks are below \(x^\beta\). If at least one macro prime exceeds \(x^\beta\), the pointwise formula gives \(V_\beta(n)\ge \beta L\). If none does, three macros are necessary, since their total log exponent is at least \(.7270-o(1)\). The two largest then have total log exponent at least \((2/3)(.7270-o(1))>.48=b\), so their favorable short term alone is bigger than \(.48 L\). Hence in all cases \(V_\beta(n)\ge .272 L\). The opposite endpoint is genuinely prime, so \(F(N)=-1\); \(n\) genuinely has at least three factors, and its reverse expanding prime \(N\) gives zero. The full signed part of \(R_{\ge3}\) on these physical pairs, after summing ALL divisor representations, is consequently at most \(-c\,\Pi_2 x/L\) for some fixed \(c>0\). Every such pair is a true non-twin configuration. If an independently justified fixed-power parent presieve has cutoff \(<x^{.1363}\), the value on these very rows is unchanged; the proof of the global identity here uses no such presieve.

This is a definite negative term in the new scalar, not a proof that all other rows are small. In particular the unselected positive term with an opposite balanced semiprime remains, as do less-rough composites and the two signed pieces of \(V_\beta\) on other higher-degree parents. All claims are aggregate elementary/analytic number theory and do not give an algorithm for extracting divisors of arbitrary integers.
