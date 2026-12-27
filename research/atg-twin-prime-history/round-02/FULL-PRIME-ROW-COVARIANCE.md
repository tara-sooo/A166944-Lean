# The complete-prime, row-resolved large-place comparison

This note uses the **actual entire set of primes**, not a density-one subset,
and improves the existing macro averaged nonzero-quotient comparison to a
rowwise statement at arbitrarily high logarithmic precision. It analytically
separates the zero quotient on an actual polynomially rough candidate.
It does **not** give a lower bound on the number of such zero quotients.

Fix \(A>0\), \(0<\eta<1\), \(L=\log X\), \(K=L^A\), and use the complete
set \(\mathcal P=\{p\text{ prime}:X\le p\le2X\}\\). Also let
\(\mathcal L=\{\ell\text{ prime}:X/K<\ell\le X+2\}\\).
All weights below are the logs of the actual primes. For positive even
\(k\le K+1\), sign \(\sigma\in\{+1,-1\}\), and integer \(n\asymp X\), define
\[
 B_{k,\sigma}(n)=
 \sum_{p'\in\mathcal P,\ \ell\in\mathcal L\atop
             p'=n+\sigma k\ell}\log p'\log\ell.
\]
The upper restriction on \(\ell\) can equivalently be tightened to
\((X+2)/k\) when \(X-2\le n\le2X+2\). These are genuine two-prime
convolutions evaluated at a specified physical row; in particular no
model distributions or adjustable masks are substituted.

## 1. Almost-all row estimate with arbitrary logarithmic precision

For every fixed \(D,M>0\) there is an exceptional set
\(E_X\subset[X-2,2X+2]\cap\mathbb Z\) of cardinality
\(O_{A,D,M,\eta}(X/L^M)\) such that simultaneously for all even
\(2\le k\le K+1\), both signs, and all **odd** \(n\notin E_X\) having
no prime divisor at most \(X^\eta\), we have
\[
 B_{k,\sigma}(n)=\mathfrak S_k(n)J_{k,\sigma}(n)
                     +O_{A,D,M,\eta}(X/L^D).                 \tag{26}
\]
Here \(J_{k,\sigma}(n)\) is the ordinary real length of
\[
 \{u:X/K<u\le(X+2)/k,\quad X\le n+\sigma k u\le2X\},
\]
with length zero for an empty interval, and the binary singular series is
\[
 \mathfrak S_k(n)=
 2\prod_{r>2,\ r\mid k}\frac r{r-1}
  \prod_{r>2,\ r\nmid kn}\left(1-\frac1{(r-1)^2}\right)
  \prod_{r>2,\ r\mid n}\frac r{r-1}.                       \tag{27}
\]
All product indices \(r\) are primes. For large \(X\), the stated
roughness ensures \(\gcd(k,n)=1\). In particular
\[
 \mathfrak S_k(n)=\mathfrak S_k(1)(1+O_\eta(X^{-\eta})),
 \qquad \mathfrak S_k(1)\ll L^{o(1)}.                    \tag{28}
\]
Formula (28) is uniform for the prime and polynomially rough semiprime
alternatives, including the genuine rough Chen population. It does not
assert such uniformity for arbitrary odd \(n\).

**Proof of (26).** We use the same complete prime exponential sums and
the same classical Vaughan estimate as in
[actual-shifted-prime-covariance.md](actual-shifted-prime-covariance.md),
but retain the row variable rather than apply a third prime weight and
sum over it. Let \(S_1(\alpha)\) be the log-weighted prime sum on
\([X,2X]\), and \(S_{2,k}(\alpha)\) that on
\((X/K,(X+2)/k]\). An empty second interval contributes identically zero.
By ordinary Fourier orthogonality \(B_{k,\sigma}(n)\) equals
\[
 \int_0^1 S_1(\alpha)S_{2,k}(-\sigma k\alpha)
                e(-n\alpha)\,d\alpha,
 \qquad e(t)=e^{2\pi it}.
\]
Take disjoint major arcs of radius \(L^B/X\) about reduced fractions
of denominator \(q\le (K+1)L^C\). Given an arbitrary \(N>0\), choose
\(C,B\) large enough in terms of \(A,N,D,M\).
For \(\alpha\) off those arcs, Dirichlet approximation to
\(\sigma k\alpha\) with approximating denominator
\(q_0\le X/L^B\) gives \(q_0>L^C\); otherwise the original alpha
lies in an arc about a fraction with denominator at most \(kq_0\).
The usual [Vinogradov-Vaughan prime exponential sum bound,
Montgomery-Vaughan II, Theorem 17.1](https://personal.science.psu.edu/rcv4/Vol2/Vol2.pdf)
then yields
\[
 \sup_{\alpha\text{ minor}}|S_{2,k}(-\sigma k\alpha)|
       \ll_N X/L^N .
\]
One may prove it first for von Mangoldt weights; prime powers cost
\(O(X^{1/2}L^{O(1)})\). The bound is uniform in the two interval
endpoints by taking differences of partial sums. Parseval in the
integer row \(n\), and \(\int_0^1|S_1|^2\ll XL\), give
\[
 \sum_{n\in\mathbb Z}|B_{k,\sigma}^{\rm minor}(n)|^2
        \ll_N X^3 L^{1-2N}.
\]
Thus the number of rows where the minor integral exceeds \(X/L^D\)
is \(O(XL^{1+2D-2N})\). Taking the union over \(O(L^A)\) actual
quotients and both signs gives the required exception bound when
\(N>D+(M+A+2)/2\).

For completeness the major arc singular-series truncation here needs
a *rowwise* check, not just the ternary average. On an arc about \(b/q\),
Siegel-Walfisz and partial summation give the factors
\(\mu(q)/\phi(q)\) and
\(\mu(q/(q,k))/\phi(q/(q,k))\) multiplying the ordinary interval
integrals. All conductors are fixed log powers, the two prime
interval endpoints are of order at least \(X/K\), and the
residual phase variation is \(O(L^B)\). Hence the summed errors
save an arbitrary fixed power of \(L\), uniformly in \(n\).
The sum over numerators gives the absolutely convergent series
\[
 \sum_{q\ge1}
 \frac{\mu(q)\mu(q/(q,k))c_q(n)}
      {\phi(q)\phi(q/(q,k))},
\]
where \(c_q\) is the Ramanujan sum. If \(q\) is weighted by \(q^{1/2}\)
in the absolute series, its Euler factors at primes not dividing
\(kn\) are \(1+O(r^{-3/2})\); at primes dividing exactly one of
\(k,n\) they are \(1+O(r^{-1/2})\). The prime 2 is a bounded
exception. Since \(k\le K+1\), the sum of \(r^{-1/2}\) over
\(r\mid k\) is \(O(\sqrt{\log k})=O_A(\sqrt{\log L})\)
(even the bound from the smallest possible distinct integers suffices).
The rough \(n\asymp X\) has only \(O_\eta(1)\) prime divisors,
all \(>X^\eta\), contributing \(O_\eta(X^{-\eta/2})\).
The Rankin tail after modulus \(Q\) is consequently
\(O(Q^{-1/2}L^{o(1)})\), uniformly on these physical rows.

The ordinary interval Fourier product is bounded by
\(O(1/(k|\beta|^2))\) outside the central major-arc interval: this
costs \(O(X/(kL^B))\) on integrating the tail. Its full inverse
Fourier transform gives precisely \(J_{k,\sigma}(n)\).
These bounds justify extending the singular integral and series
with a total error \(O(X/L^D)\) by increasing (B,C) if needed.
At an odd prime \(r\), the Ramanujan factor is \(r/(r-1)\) if
\(r\mid k\) or \(r\mid n\), and \(1-1/(r-1)^2\)
otherwise, under the coprimality assumption. The even \(k\),
odd \(n\) factor at 2 is exactly 2. This gives (27).
The ratio to \(\mathfrak S_k(1)\) is
\(\prod_{r\mid n}(r-1)/(r-2)=1+O_\eta(X^{-\eta})\);
the corresponding product on \(r\mid k\) is \(L^{o(1)}\).
This proves (28) and completes the row estimate.

## 2. A same-row sign isolation (without assuming twin infinitude)

For a prime \(p\in[X+2,2X-2]\), put \(a(p)=2\) if
\(p\equiv5\pmod6\) and \(a(p)=-2\) if \(p\equiv1\pmod6\).
This selects the genuine permissible gap-two side. The other side
is divisible by 3 and must not be silently included in the
rough-row hypothesis. Let \(n=p+a(p)\) have no prime divisor
at most \(X^\eta\). Exclude \(p\) for which either \(p\) or \(n\)
lies in \(E_X\); this excludes at most \(3|E_X|\) primes.

The row singular integrals differ by at most \(2/k\) upon replacing
\(p\) with \(n\). By (26)--(28) the signed nonzero-quotient row
difference, summed over the same actual quotient range and both
directions, therefore satisfies, for every fixed \(D>0\),
\[
 U(p):=\sum_{\sigma=\pm1}\sum_{2\le k\le K+1\atop k\text{ even}}
       (B_{k,\sigma}(p+a(p))-B_{k,\sigma}(p))
          =O_{A,D,\eta}(X/L^D) .                         \tag{29}
\]
Take exponent \(D+A+2\) in (26) before summing over the quotients.
Indeed all the singular-series differences cost at most
\(X^{1-\eta}L^{o(1)}\log(2K)\), using \(J\ll X/k\);
the endpoint-length differences cost at most \(L^{o(1)}\log(2K)\).
Both are smaller than every fixed log-power error in (29).

Now define the exact signed row comparison on the **same complete
set of primes and large prime places**
\[
 W(p)=\sum_{p'\in\mathcal P}\log p'\sum_{\ell\in\mathcal L}\log\ell
 \left(1_{\ell\mid p'-p-a(p)}
        - 1_{p'\ne p}\,1_{\ell\mid p'-p}\right).
\]
The unshifted diagonal is excluded explicitly. All shifted or
unshifted nonzero differences divisible by such a prime have an
even nonzero quotient of absolute value at most \(K+1\).
Thus the identity isolating the physical zero quotient is
\[
 W(p)=U(p)+1_{p+a(p)\in\mathcal P}\,\log(p+a(p))\,
                     \sum_{\ell\in\mathcal L}\log\ell . \tag{30}
\]
The last sum is \((1+o(1))X\) by the PNT. On each eligible row
outside the tiny exceptional set, (29)--(30) give
\[
 W(p)=1_{p+a(p)\in\mathcal P}(1+o(1))XL
                   +O_{A,D,\eta}(X/L^D).
\]
This is a row-level positive isolation of the zero quotient:
the nonzero signed comparison cannot itself supply a signal of
order \(XL\) on these polynomially rough rows. It uses knowledge
of arbitrarily accurate nonzero-quotient additive statistics of the
*complete* prime set; an arbitrary deletion of a density-zero
subset would not license this precision. It is not an analytic
lower bound for (W(p)).

## 3. Actual Chen control and the precise unproved step

Take any \(0<\eta<3/11\). By
[Green-Tao, Restriction theory of the Selberg sieve, Theorem 6.1 and
footnote 3](https://www.numdam.org/article/JTNB_2006__18_1_147_0.pdf#page=19)
there are \(\gg X/L^2\) actual primes in the dyadic interval
\([X,2X]\) whose successor at distance 2 is prime or a product of
two primes both \(>p^{3/11}\). Use the same population as in
[CHEN-ATG.md](CHEN-ATG.md); its two sides are rough, and for all
sufficiently large \(p\) the permissible sign in (30) is \(+2\).
Assuming finitely many twins, at least \(\gg X/L^2\) false Chen
candidates persist, and all but \(O(X/L^M)\) of them satisfy
(29), for arbitrarily high fixed \(D,M\). Discarding the two
interval endpoints costs (O(1)). These rows are on the *full
actual integer and prime field*. They are not fabricated residue
patterns or a twin-free surrogate prime set.

Consequently even the rowwise, arbitrary-log-precision
nonzero-quotient comparison does not by itself distinguish the
two Chen alternatives. In (28) their binary local main terms
agree to a relative polynomially small error. To separate them
through this particular main-term statistic would require access
to that error scale (or a quotient range reaching the polynomial
roughness scale, where the coprimality argument must be revisited).
An estimate of (29) alone, however accurate, controls the wrong
summand for a lower bound in (30).

An independent sufficient target on a retained Chen population is,
for example, a bound \(\sum_p W(p)\ge cX^2/L\) for some fixed
\(c>0\) on a subsequence (then (29) and (30) force
\(\gg X/L^2\) twin pairs). Even finding a single eligible row outside the exceptional set with
\(W(p)\ge X/L^{D-1}\) would isolate a genuine pair when the
error in (29) is chosen as \(O(X/L^D)\) and \(X\) is sufficiently large. Such a bound
must concern the actual simultaneous full-place/archimedean
comparison or the zero-quotient term itself. It has not been
established by this calculation.

## 4. Direct archimedean bridge and the entire low-place row sum

The preceding row estimate also transfers through the exact real product
identity, without introducing any other cohort. For a cutoff \(Y\le X+2\)
put
\[
 Z_Y(p)=\sum_{q\le Y}\Lambda(q)
 \sum_{p'\in\mathcal P}\log p'\left(
       1_{q\mid p'-p-a(p)}-1_{p'\ne p}1_{q\mid p'-p}\right),
 \qquad
 \psi(Y)=\sum_{q\le Y}\Lambda(q).
\]
Only prime powers \(q\) contribute. Here and below \(n=p+a(p)\)
and \(I_p=1_{n\in\mathcal P}\). This is the same signed residue
comparison as (30), but with every power up to \(Y\).

Using \(\sum_{q\mid m}\Lambda(q)=\log|m|\) for nonzero \(m\), one has
the exact all-layer relation
\[
 \begin{split}
 Z_{X+2}(p)={}&I_p\log n\,\psi(X+2)+(\log p-I_p\log n)\log 2\\
 &+\sum_{p'\in\mathcal P\setminus\{p,n\}}
       \log p'\log\left|1-\frac{a(p)}{p'-p}\right|.
 \end{split}                                                     \tag{31}
\]
The real correction is \(O(L^2)\) **for each row**, even without
polynomial roughness: the allowed side is the only possible gap-two
prime neighbor, and for the other distinct differences the ordinary
logarithm has absolute value \(O(1/|p'-p|)\). There is at most one
prime for each difference, so their sum costs \(O(L)\), before the
log weights. The two displayed diagonal terms handle \(p'=p\) and
\(p'=n\) exactly, including the zero numerator rather than taking its
logarithm.

Put \(Y=X/L^A\) for any fixed \(A>0\), as used in (29). The additional
prime powers \(q>Y\) of exponent at least 2 contribute in total
\(O(X^{1/2}L^{A+4})\): there are \(O(X^{1/2}L)\) of them, and either
residue class has at most \(O(L^A+1)\) physical sites, each weighted
by at most \(O(L^2)\). Their own zero-quotient contribution has the
same bound. Thus (29)--(31) give, on the **same rough row** and outside
the same negligible exception,
\[
 \boxed{Z_Y(p)=I_p\log n\,\psi(Y)+O_{A,D,M,\eta}(X/L^D).}         \tag{32}
\]
As before \(D,M\) are arbitrary fixed positive numbers, with the
exception of size \(O(X/L^M)\) allowed to depend on them. This gives
an asymptotic for the *entire* weighted shifted residue discrepancy
of the actual complete prime set up to \(Y\), rather than for its
nonzero quotient alone. It is a signed finite-place/real-side
bridge: the error is smaller than the genuine signal
\(\log n\,\psi(Y)\asymp X L^{1-A}\) by choosing \(D>A\).
It does not establish that sign on any eligible row in the first
place.

There is also an independent unconditional estimate for a sufficiently
smaller cutoff. It explains why standard mean-square distribution of
all primes does not currently prove that sign. Fix \(D,M>0\) and now
take \(Q=X/L^B\) with \(B>2D+M+5\). Define
\[
 \Theta_q(b)=\sum_{p'\in\mathcal P,\ p'\equiv b\bmod q}\log p',
 \qquad
 E_q(b)=\begin{cases}
      \Theta_q(b)-X/\phi(q), &(b,q)=1,\\
      0, &(b,q)>1.
   \end{cases}
\]
Use the classical Barban-Davenport-Halberstam bound in the strengthened
form of [Gallagher, The large sieve, Mathematika 14 (1967), 14--20](https://doi.org/10.1112/S0025579300007968),
with the precise \(x/\log^B x\le Q\le x\) range stated e.g. at the
start of [Harper, JLMS 112 (2025), e70293, p. 2](https://doi.org/10.1112/jlms.70293).
Taking a difference of the sums up to \(X\) and \(2X\) yields
\(\sum_{q\le Q}\sum_{(b,q)=1}|E_q(b)|^2\ll_B XQ L^2\).
We have allowed an extra logarithm for using actual primes instead of
Mangoldt prime powers: in each modulus, the omitted total prime-power
weight is \(O(\sqrt X L)\), so its squared class sum is at most
\(O(X L^2)\). Endpoint conventions do not affect this bound.

For the *actual integer* \(m\in[X-2,2X+2]\), put
\(F_Q(m)=\sum_{q\le Q}\Lambda(q)E_q(m\bmod q)\).
Weighted Cauchy-Schwarz followed by the number of physical representatives
of a residue gives
\[
 \begin{split}
 \sum_m |F_Q(m)|^2
 &\le \left(\sum_{q\le Q}\frac{\Lambda(q)}q\right)
       \sum_{q\le Q}q\Lambda(q)\sum_m|E_q(m\bmod q)|^2\\
 &\ll X L^2\sum_{q\le Q}\sum_{(b,q)=1}|E_q(b)|^2
       \ll_B X^2 Q L^4.                                   \tag{33}
 \end{split}
\]
Indeed each residue occurs at most \(O(X/q)\) times. Markov's inequality
at threshold \(X/L^D\) bounds the exceptional integer rows by
\(O(X L^{4+2D-B})=O(X/L^M)\).

For a polynomially rough \(m\asymp X\), the nonunit prime-power
moduli in this sum have base \(r\mid m\), all \(r>X^\eta\).
Their theta class is empty since \(r\le Q<X\).
There are only \(O_\eta(1)\) distinct such bases. Their absent
main terms total at most
\[
 X\sum_{r\mid m}\log r\sum_{j\ge1}\frac1{\phi(r^j)}
     \ll_\eta X^{1-\eta}L .
\]
Thus, on the same allowed rough rows \(p,n\), the common main
\(X\sum_{q\le Q}\Lambda(q)/\phi(q)\) cancels in the shift
difference and the removed unshifted diagonal costs
\(O(\psi(Q)\log p)=O(QL)\). Outside an extra \(O(X/L^M)\)
exception this proves the independent bound
\[
 |Z_Q(p)|\ll_{B,D,M,\eta} X/L^D.                          \tag{34}
\]
It uses only the complete-prime distribution theorem and actual
residue counts; no comparison with a thinned subset is involved.

The scale distinction is essential. At this \(Q\) the true signal
would be \(Q L=X/L^{B-1}\), **smaller** than the error in (34).
The square-sum bound (33) on its own is larger by
\(X L^4/Q\) than the scale \(XQ^2\) sufficient to resolve that signal
on all but \(o(X/L^2)\) rows by Markov. This is a quantitative
requirement on this particular signed mean-square approach, not an
assertion that BDH variance controls no useful nearby problem.

In particular choose \(A>0\), \(D>A+2\), \(M>3\), and
\(B>2D+M+5\). Combining (32) and (34) localizes the actual
zero-quotient signal to one explicit middle prime-power band:
\[
 Z_{X/L^A}(p)-Z_{X/L^B}(p)
          = I_p(1+o(1))X L^{1-A}+O(X/L^D).                \tag{35}
\]
This agrees directly with subtracting the two large-quotient
band calculations. Equation (35) is an independently checkable
sign target for the same finite-place/real comparison on the
genuine rough Chen cohort. Proving a positive signed sum on this
cohort of order \(X^2/L^{A+1}\) would force \(\gg X/L^2\) true
twin pairs, but neither (33) nor the balanced nonzero-quotient
estimate proves the needed lower bound. The new deductions
evaluate all signed nonzero terms down to this row precision;
they do not manufacture an independent physical zero term.
