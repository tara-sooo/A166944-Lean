# R75 lead: prescribed Gaussian sign bands on arbitrary rare sub-half sources with a fixed residual

This is the strict-sub-half-power version, allowing even power-sparse arbitrary initial tag weights, of actual multi-band rough-complement selection. It is distinct from the beyond-half factorizable source comparison: no restriction on the total rarity of the initial d array is needed here. The final near-full product has prescribed real sign-tag bands in its additional bounded-factor rough part, not prescribed exact prime values. This does not improve the fixed-linear deficit rate of the initial source.

Fix a six-unit \(a_0\ge5\), \(\theta<1/2\), the fixed nondegenerate compensated \(G\) of R55, and \(j\ge2\) fixed. Let \(a_d\ge0\) be arbitrary genuine coefficients supported on six-unit \(d\le X^\theta\), \(d/\varphi(d)\) uniformly bounded, with \(-C\Delta\le G(d)\le-c\Delta\), \(\Delta\gg\sqrt{vH/\log H}\), \(v=\log X,H=\log v\). Fix pairwise disjoint positive log-height bands \([\alpha_i,\beta_i]\), \(1\le i\le j\), sufficiently small in terms of the fixed margin \(1/2-\theta\), and specify for each a fixed open strictly positive or strictly negative interval \((l_i,r_i)\). Use the genuine label sets
\[
 \mathcal T_i=\{q\text{ prime}:X^{\alpha_i}<q\le X^{\beta_i},
                     \quad l_i<G(q)/\sqrt{\log q}<r_i\}.
\]
The fixed R55 Gaussian dyad law and PNT give positive limiting harmonic masses \(\sum_{q\in\mathcal T_i}1/q\asymp1\), uniformly after omitting endpoints of incomplete dyads. Choose a sufficiently small fixed rough cutoff exponent \(\delta<\min_i\alpha_i\); put \(Y=X^\delta\).

For every actual d there are at least
\[
                c_*\frac{X}{v\varphi(a_0d)\log Y}
\tag{1}
\]
genuine prime parents \(p=a_0 d b+2\sim X,\ p\equiv1\bmod6\), all on one cohort, such that

- b is \(Y\)-rough, squarefree, and relatively prime to d; hence it has a bounded number of actual polynomial-height prime children;
- b contains a prime from every prescribed \(\mathcal T_i\), in particular is composite;
- its literal absolute charge \(A(b)=\sum_q v_q(b)|G(q)|\le C_*\sqrt v\).

Both constants may depend on fixed parameters including the Gaussian intervals. The true parent charge remains in the original negative bracket on its scale \(\Delta\), since \(G(p)=G(d)+G(b)+G(a_0)+O(1)\). The actual h= db has fixed residual \(a_0\) and near-full log-height \(v-O(1)\). Thus summing (1) against arbitrary initial rare weights gives a relative lower on the corresponding predetermined mixed source. No prime-relative precision beyond the chosen fixed d margins is used.

## Proof of the sign-tag lower

Put \(m=a_0d\). For any choice \(q_i\in\mathcal T_i\), \(h_1=\prod_i q_i\) has distinct primes, all above Y, and polynomial exponent at most \(\sum_i\beta_i\). The actual simultaneous pins \(h_1\mid b,\ e\mid b\) for squarefree e supported below Y are the single reduced AP \(p=2\bmod mh_1e\), \(p=1\bmod6\), even if some \(q_i\) already divide \(m\). Reserve a small fixed fundamental-lemma level \(X^\eta\) such that \(\theta+\sum_i\beta_i+\eta<1/2\). GRH actual AP counts summed over the upper and lower one-dimensional sieve coefficients (supported \(e\le X^\eta\), bounded by one) give the true count with \(h_1\mid b\) and \(b\) rough between fixed positive constants times
\[
          \frac{X}{v\varphi(mh_1)\log Y}.
\]
Choose \(\delta\) so small after the margins that the ratio \(\eta/\delta\) permits the fixed positive lower fundamental-lemma coefficient. The local density at primes dividing m is \(1/\ell\), otherwise \(1/(\ell-1)\); \(h_1\) modifies none of the local primes at or below Y. Both products are uniformly comparable to \(1/\log Y\), and the summed GRH error is power-small relative to the corresponding main per \(d,h_1\).

For \(T_i(b)=\#\{q\in\mathcal T_i:q\mid b\}\), expansion of the nonnegative \(T(b)=\prod_i T_i(b)\) counts exactly the above incidences. Using \(\varphi(m h_1)\le\varphi(m)h_1\), the summed true \(T\) mass on the rough prime rows is at least
\[
       c\frac{X}{v\varphi(m)\log Y}
          \prod_i\sum_{q\in\mathcal T_i}1/q
          \gg \frac{X}{v\varphi(m)\log Y}.
\]
No asymptotic independence of prime factors of true shifted primes was substituted. On every actual b, \(T_i(b)\le O(1/\alpha_i)\) by log size, so \(T\) is bounded by a fixed constant. Therefore the positive mass where \(T>0\) itself has the lower (1) before the other deletions. In particular no separate prime-versus-composite subtraction is required: \(j\ge2\) distinct bands force genuine composite b.

## Simultaneous normal-charge, squarefree and coprimality constraints

The R75 arithmetic rough-composite absolute-moment proof has a simpler per-d version here. Choose a fixed even order two (or any fixed even order, decreasing its low-prime pin margin if necessary). In its low-pin calculation, replace Pascadi by the uniform individual GRH AP formula for \(me\ell\), with e supported \(e\le X^\eta\), \(\ell\le X^{2\nu}\) composed of actual child-prime powers above Y and with \(\theta+\eta+2\nu<1/2\). This is possible by making \(\delta\) small and the unused positive margins fixed. The nonnegative square is bounded with the rough upper sieve coefficients and actual joint low pins, even when child primes divide m. The positive expansion and the fixed ordinary prime absolute moments pay the low-charge square, on the same scale \(X/(v\varphi(m)\log Y)\) times v.

For the high-prime factor term of that proof, on a composite rough b the complementary integer \(c=b/q>1\) is itself Yrough and hence \(c>Y\). Its two- and three-prime upper sieves, rough pair singular-factor estimate, and fixed fourth actual prime moment apply for each fixed m without averaging over source coefficients: the high-prime Cauchy block bound is the R75 bound with \(A_m=X/m\) and \(m/\varphi(m)\) uniformly bounded. Summation of those blocks gives
\[
 \sum_{\substack{p=mb+2\sim X,\ p\ {\rm true\ prime}\\
                     b\ Y\text{-rough composite}}} A(b)^2
       \ll \frac{X}{v\varphi(m)\log Y}\,v .
\tag{2}
\]
Repeated high powers are power-small in the ordinary interval, as in that proof; for the first moment of literal copies the same positive expansion suffices. The choice of m in this paragraph denotes the modulus \(a_0d\), not the fixed moment order. There is no contribution with the problematic \(c=1\) because b is explicitly composite.

By Markov in (2), taking \(C_*\) large after the strictly positive sign-pattern lower, the removal \(A(b)>C_*\sqrt v\) is less than a quarter of (1). For squarefreeness the ordinary b count with \(q^2\mid b,\ q>Y\) is \(O((X/m)Y^{-c'})\) by the convergent prime-power reciprocal tail, using \(+1\ll X/(m q^2)\) for contributing powers in the interval. Likewise \(q\mid(b,d)\) forces \(q>Y\) among the at most \(O(v/\log Y)\) such prime factors of fixed d, giving \(O((X/m)(v/\log Y)/Y)\). These raw integer bounds are power-small compared with (1). This proves all assertions on the same actual positive cohort. Counts concern literal b, not an independent model of the remaining children.

For the corresponding predetermined coefficient on h, sum every representation \(h=db\) with the required roughness, band tags, squarefree/coprime conditions and \(A(b)\) cutoff. Its reciprocal mass is at most a constant times \((\log Y)^{-1}\sum_d a_d/\varphi(d)\) by the ordinary one-dimensional upper sieve on b and the uniform comparison of \(\varphi(db)\) (or its elementary inequality \(\varphi(db)\ge\varphi(d)\varphi(b)\)). Summing (1) then gives the intended one-sided actual prime lower at that natural reciprocal scale, without any rare absolute error. This construction keeps the existing rare-density exponent; if the original low-history source is power-sparse it does not change that. In particular selected large positive and negative labels in the rough complement do not create a fixed-linear new deficit; the same row has \(A(b)=O(\sqrt v)\). The genuine independent low-history source of the strength needed for twin-prime infinitude remains unproved.

