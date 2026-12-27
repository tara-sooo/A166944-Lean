# A positive signed divisor test on actual rough Chen prime rows

This is a same-population additive-prime-distribution calculation.
It gives a modest unconditional increase of a polynomial cutoff at
which a signed row statistic is positive, and a quantitative
single-statistic target at the square-root cutoff.
It gives **no** twin-prime lower bound at that final cutoff.

## 1. A direct signed statistic on the actual prime side

Let \(L=\log X\), \(p\in[X,2X]\) prime with \(p\equiv5\bmod6\),
and \(m=p+2\). For \(R>1\) define
\[
 D_R(m)=\sum_{d\mid m,\ d\le R}\mu(d).
\]
This uses the ordinary integer divisor sum, not a model.
On the same actual polynomially rough cohort
\[
 {\cal A}_\eta(X)=\{p\in[X,2X]\text{ prime}:P^-(p+2)>X^\eta\},
       \qquad 1/4<\eta<1/3,
\]
and \(R\le\sqrt X\), the exact identity is
\[
 D_R(p+2)=1-\sum_{X^\eta<q\le R\atop q\ {\rm prime}}1_{q\mid p+2}.
                                                                  \tag{42}
\]
Indeed a squarefree divisor with at least two prime factors exceeds
\(X^{2\eta}>\sqrt X\). This is only a count of incidences with the
actual complete shifted-prime set. No individual factor-label
reconstruction or approximation by a prime model is involved.

In particular, on a given actual rough Chen subpopulation
\({\cal C}_\eta(X)\subset {\cal A}_\eta(X)\) with
\(\Omega(p+2)\le2\), \(D_R\) equals the indicator that the
shifted value has no prime divisor at most \(R\). The same assertion
holds for square values, since \(q^2=p+2\ge X+2\) implies
\(q>\sqrt X\). Thus even on a fixed-field theta-supported actual
Chen cohort, the weighted first-representation statistic
\(\sum_{p\in{\cal C}_\eta(X)} w_p D_R(p+2)\), where \(1\le w_p\le2\)
(for example half the norm ideal count on that split cohort),
is nonnegative and needs no orientation or branch choice.

## 2. A genuine positive extension, with an explicit classical example

Suppose an actual rough Chen population has at least \(cX/L^2\)
members on a given family of scales and its lower cutoff is
\(X^\eta\), with \(\eta<1/2\) fixed. For any
\(\eta<a<1/2\) the lost rows upon raising the cutoff to \(X^a\)
are at most
\[
 (8B+o(1))\frac{X}{L^2}
       \int_\eta^a\frac{dt}{t(1-t)^2},\qquad
 B=2\prod_{\ell\ge3}(1-(\ell-1)^{-2}),                            \tag{43}
\]
with the harmless convention of using the right endpoint of the
dyadic interval for \(X\) in this explicit coefficient.
For a dyadic interval \([X,2X]\) use \(2X\) as the upper endpoint;
this only replaces the coefficient by a bounded factor and changes
the fixed-cutoff exponent by \(o(1)\).

For clarity, on a prefix with \(p\le X\), bound the lost primes
by summing over a prime \(q\in[X^\eta,X^a]\).
Both \(r\) and \(qr-2\) must be prime, with \(r\le (X+2)/q\).
The ordinary two-dimensional Selberg upper sieve gives uniformly
\[
 \#\{r\le (X+2)/q:r,\ qr-2\ {\rm prime}\}
 \le(8B+o(1))\,\frac{X}{q\,(\log(X/q))^2}.
\]
This is the same actual two-form estimate with uniform leading
coefficient verified in (20) of CHEN-ATG.md, before imposing its
more restrictive chosen-factor range. Here the only extra local
prime is \(q\), with factor \((q-1)/(q-2)=1+o(1)\).
One can use Selberg support up to
\(\sqrt{X/q}/L^{20}\); the inverse-square denominator in that
support yields the factor 8 and the rounding is negligible uniformly.
The prime number theorem and partial summation in \(q\) give
(43). On an arbitrary actual subpopulation this is an upper
bound by enlargement to the complete prime set, so it does not
presume independence of that subpopulation and \(q\).

Consequently there exists a fixed \(\epsilon>0\), depending only
on the supplied positive constant and original cutoff, for which
\[
 \sum_{p\in{\cal C}_\eta(X)} w_p D_{X^{\eta+\epsilon}}(p+2)
                  \gg X/L^2                                    \tag{44}
\]
on the same family of scales and for the same population and weights
\(1\le w_p\le2\). Indeed choose the interval in (43) sufficiently
short that the removed mass is less than half the given supply.
This is a strict positive-cutoff extension (not a new sieve
asymptotic), and it applies *after* fixing one of the fields in
represented-chen-fields.md. It makes no assertion of a positive
norm-supported supply in a different field or in a different
selected population.

A numerical classical instance can be given without relying on
an unverified recent preprint. The Friedlander-Iwaniec form of
Chen's theorem, as stated in Garcia--Luca--Shi--Udell,
[*Primitive root bias for twin primes II*, Theorem 6, p. 7](https://arxiv.org/pdf/1906.05927#page=7),
applies to pairwise coprime \(a,c\ge1,b\ne0,\ 2\mid abc\),
and counts \(p\le X\), \(ap+b=cs\) with at most two prime
factors of \(s\), each \(>X^{3/11}\), with coefficient
\(W(abc)B/(31c)\). The displayed parameter conditions and
the product defining \(B\) were checked on the primary PDF page.
With \(a=c=1,b=2\), the exact complete prime side of interest
has at least \(BX/(31L^2)\) such rows.

The interval from \(3/11\) to \(0.273\) has width \(3/11000\);
on it \(t(1-t)^2>1/7\). Thus the loss in (43) is at most
\((168/11000+o(1))BX/L^2\), strictly smaller than
\(BX/(31L^2)\). We obtain the concrete unconditional
prefix bound
\[
 \#\{p\le X\ {\rm prime}:\Omega(p+2)\le2,\
                 P^-(p+2)>X^{0.273}\}
             \ge (0.016+o(1))\,B X/L^2.                         \tag{45}
\]
Any square cases can also be removed at \(O(\sqrt X)\) cost.
Geometric dyadic summation shows that the local version
\(P^-(p+2)>Y^{0.273}\) has a positive constant times
\(Y/(\log Y)^2\) supply in infinitely many intervals
\([Y,2Y]\): otherwise the prefix supply in (45) would sum to
\(o(X/L^2)\), since those prefix survivors are also survivors
under each smaller dyadic threshold. No positive dyadic
coefficient at *all* scales is inferred from the prefix theorem.
The field-selection and (44) arguments can start from these actual
dyads, not from a model of such denser roots.

This is only a modest explicit advancement of a proved roughness
threshold by a classical deletion estimate, not a claimed new
world-record Chen sieve. In particular Marshall Ratliff's
[Zenodo v4 (2026-11-22)](https://zenodo.org/records/24441524)
claims exponent \(0.300816\), coefficient \(0.000002\), for
the opposite shift \(p-2\). It explicitly withdraws the
earlier \(1/3\) and \(0.384419\ldots\) claims. We verified
this correction and the v4 abstract, but could not retrieve its
proof PDF from the supplied record and did not use that
unverified preprint as an analytic input.

## 3. Why the square-root signed statistic is a direct exit

Now choose \(R=\sqrt X/L^B\) for any fixed \(B>0\). On the
actual \({\cal A}_\eta(X)\) of (42), true twins contribute
one per row. For any nontwin having every prime divisor \(>R\),
the two large factors lie in
\([\sqrt X/L^B,O(\sqrt X L^B)]\), and the same affine two-form
upper sieve with a prime harmonic sum \(O_B(\log L/L)\)
bounds their number by \(O_B(X\log L/L^3)\). All remaining
composite rows have at least one prime divisor \(\le R\)
and hence contribute a nonpositive signed value in (42).
This yields the one-sided physical comparison
\[
 \begin{split}
 \sum_{p\in{\cal A}_\eta(X)} D_R(p+2)
 &= |{\cal A}_\eta(X)|-\sum_{X^\eta<q\le R\atop q\ {\rm prime}}
       |\{p\in{\cal A}_\eta(X):q\mid p+2\}|\\
 &\le T_X+O_B(X\log L/L^3).                              \tag{46}
 \end{split}
\]
The analogous statement on the same Chen population with the
weights in (44) has \(O_B(X\log L/L^3)\) up to an absolute
factor, and exact coefficient 1 on a genuine twin when the
weight is half its ideal representation number.
In particular an independent signed lower bound of order
\(X/L^2\) on the left is sufficient. It concerns only one
first incidence moment on the true rough prime rows, not a
general parity conjecture or a count for arbitrary integer
sequences. Since (44)--(45) already give a positive such
observable strictly past \(X^{3/11}\) on those very Chen
populations, the missing range is the move from there to
the near-square cutoff.

To state the quantitative aggregate input for the full rough
population, write \(M=|{\cal A}_\eta(X)|\) and
\(N_\eta(q)=|\{p\in{\cal A}_\eta(X):q\mid p+2\}|\).
One sufficient comparison is
\[
 \sum_{X^\eta<q\le R}
   \big(N_\eta(q)-M/(q-1)\big)
       \le \left(1-\log(1/(2\eta))-\epsilon\right)M,              \tag{47}
\]
with some fixed \(\epsilon>0\) on a subsequence with
\(M\gg X/L^2\). Here prime indices and this actual rough
conditioning are essential. The prime harmonic sum in the
range is \(\log(1/(2\eta))+o(1)\). For \(\eta=3/11\) the
available allowance in (47) without the final positive
margin is \(1-\log(11/6)\approx0.394\) of \(M\), not a
requirement of an asymptotic law on all individual moduli.
Equation (47) is the needed NEW conditional comparison, not
a consequence of ordinary prime progression distribution.
We do not claim that its reference main term \(M/(q-1)\)
is the true pointwise law after the polynomial roughness test.

## 4. Independent unconditioned cancellation on the exact same complete prime side

There is a strong standard cancellation check for the *unmasked*
row statistic; it also pins down why its directly available lower
bound does not prove (47). Let \(B=B(A)\) be sufficiently large
for Bombieri--Vinogradov at a desired precision \(L^{-A}\).
On the **complete** true prime side \(p\in[X,2X],p\equiv5\bmod6\),
one has
\[
 \sum_{p} D_R(p+2)=O_A(X/L^A),\qquad R=\sqrt X/L^B.              \tag{48}
\]
Indeed interchange the divisor and prime sums, use the unique
CRT class modulo \(6d\) for \((d,6)=1\), and apply ordinary BV
at both endpoints. The main term is
\[
 \frac{\operatorname{Li}(2X)-\operatorname{Li}(X)}{2}
       \sum_{\substack{d\le R\\(d,6)=1}}\frac{\mu(d)}{\phi(d)} .
\]
The latter sum is \(O(\exp(-c\sqrt{\log R}))\). To see this
directly, the Dirichlet series in the exponent \(s\) is
\(H(s)/\zeta(1+s)\), with
\[
 H(s)=\prod_{\ell=2,3}(1-\ell^{-1-s})^{-1}
      \prod_{\ell\ge5}
         \frac{1-\ell^{-s}/(\ell-1)}{1-\ell^{-1-s}}.
\]
Its coefficients are absolutely summable with an added weight
\(n^{1/4}\), by expanding the local ratio; the first nonconstant
coefficient at \(\ell\ge5\) is \(-1/(\ell(\ell-1))\)
and the remaining ones decay geometrically. Convolution with
\(\mu(n)/n\), using the classical zero-free-region Mertens bound
and splitting at \(\sqrt R\), gives the stated decay.

The same cancellation holds for the actual small-wheel mask
\(P^-(p+2)>y\) with \(y\le c\log L\) for fixed \(c\), after
increasing \(B(A,c)\). Expose the full product
\(P_y=\prod_{5\le q\le y}q\le L^{2c}\). In the divisor sum
\(D_R\), only \(d\) coprime to \(P_y\) can contribute.
Expand the wheel mask by \(\mu(e),e\mid P_y\).
Each combined modulus \(6de\) occurs at most once, since its
\(P_y\)-part determines \(e\); BV still applies by decreasing
\(R\) by a fixed log power. The low-prime main term factors,
and the preceding Dirichlet-series argument for the remaining
sum gains at most \(\exp(O(y^{1/4}))=L^{o(1)}\) in the
absolute coefficient norm. This still saves every fixed
log power.

Thus the primary analytic cancellation in (48) is not for a
fake population. It is on exactly the full actual primes of
the desired shift, but with a much smaller roughness exposure
than (47). At polynomial \(X^\eta\) the mask cannot be
expanded as that full wheel; using a supported sieve instead
must also handle the sign of \(D_R\) off the mask and pay the
joint \(d e\) conductor. Substituting ordinary BV for that
new conditional, signed first-incidence estimate would
lose the necessary term. No independent positive lower at
\(R=\sqrt X/L^B\) on the final polynomially rough population
has been obtained here.
