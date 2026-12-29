# One remaining explicit signed test on four physical neighbor types

This combines the two independently checked R119 statements on the *unchanged* signed Chen score of R117–118. It is a sufficient condition, not an estimate of the remaining term. Write \(L=\log x\), \(\Pi_2=\prod_{r>2}(1-(r-1)^{-2})\), \(M=\Pi_2x/L^2\); the half-slab of genuine prime roots is \(I=[x/2,x-2]\). Let \(z=x^{1/8},y=x^{1/3},J(N)=\#\{r\mid N:r\text{ prime},r\le y\}\), and
\[
 F_{\le1}(N)=1_{N\in I+2}\mu(N)1_{P^-(N)\ge z}(1-J(N)/2)1_{J(N)\le1}.
\]
For an even argument and a nonsquarefree argument this is zero. Its four nonzero values in the large slab are: prime \(-1\); two primes with exactly one \(\le y\), \(+1/2\); two primes both \(>y\), \(+1\); three primes with exactly one \(\le y\), \(-1/2\). The last value is negative; the special triple in the original signed Chen observable has already been fully priced, not removed by a presumed parity cancellation.

Use \(B=\sum_N F_{\le1}(N)\). Define the concrete remainder
\[
 E_{\le1}(x)=
 \sum_{\substack{d>x^{1/5},\ \ell>x^{1/5}\\d\ell>x^{49/100}}}
    \mu(d)\Lambda(\ell)
    \sum_{\substack{k\ge1\\d\ell k\in I}} F_{\le1}(d\ell k+2).
\]
Then for each fixed \(A>0\),
\[
 \sum_{p\in I,\ p\ {\rm prime}}\frac{\log p}{L} F_{\le1}(p+2)
 =\frac{2\Pi_2 B}{L}+\frac{E_{\le1}(x)}{L}+O_A(x/L^A).
\]
Indeed each of the four typed coefficients is a bounded linear combination of ordered true prime products, with fixed polynomial lower cutoff, a fixed number of factors, bounded multiplicity, and slab and order cutoffs. It satisfies the same ordinary product Bombieri–Vinogradov estimate as every individual signed sector in the sieve component of R119; its BV proof there is sector-by-sector. Thus each step of that manuscript holds with this coefficient, including the true \(\phi(d\ell)\) correction and the signed small-product deletion. The left keeps genuine roots; a single right-hand Vaughan summand is not a prime-root count.

The bare ordinary constant independently integrated in the routing component is
\[
 (2\Pi_2 B)/(LM)\ \longrightarrow\
 -1+\tfrac12\log14-\tfrac12 I_3<.140,\qquad
 I_3=\int_{1/8}^{1/3}\frac{\log(2-3t)}{t(1-t)}\,dt.
\]
Here \(I_3\) denotes a bare integral only; no replacement of the true special-triple count by this integral is made. On the true roots, the removed \(J=2\) part is identically zero. The positive removed five/seven-prime tail is less than \(.130M\) by the finite integral and the ordinary Wu switched-product upper; the removed all-small triple costs \(o(M)\), and the other removed terms are nonpositive. The previously established \(K_T>.291M\), including payment of the WHOLE true triple, therefore gives this single explicit sufficient test on arbitrarily large slabs:
\[
                  E_{\le1}(x)\le.015\,\Pi_2x/L .
\]
If it held, the true weighted twin count would be at least \(.0025M\) there, since half of \(.291-.130-.140-.015=.006\) is \(.003\) before vanishing errors. Using the full \(F\) rather than \(F_{\le1}\) changes the signed target and permits the larger allowance in the sieve manuscript; the two proposed upper bounds are not interchangeable and need not be proved simultaneously.

No bound of the displayed size for \(E_{\le1}\) is proved. The case \(k=1\), sectors with two comparably large factors, and other large-product sectors remain in the unestimated total. Neither \(\Lambda(\ell)\) by itself nor the restricted list of neighbor factorizations forces the two shifted numbers to be simultaneously prime. The separate arithmetic manuscript changes the minorant and retains a literal prime gate in its two-variable sum; it does not give a second formula for this same \(E_{\le1}\).
