# Generator-coset sieve: a positive model lower bound at level O(1/d)

Round 26 paper argument. We separate the unconditional arithmetic/model statements from the still missing weighted shifted-prime comparison. No Lean verification or twin-prime theorem is claimed.

## 1. Exact coset and positive actual supply

Choose a fixed power \(d=2^j\), \(j\ge2\), and \(M=4d\). In \((\mathbb Z/M\mathbb Z)^\times/\{\pm1\}\), the class of 5 has order d and generates the quotient: \(v_2(5^{2^i}-1)=i+2\), and no power of 5 is \(-1\bmod M\) since it is \(1\bmod4\). The quotient has d elements. Let
\[
 \mathcal C=\{q\text{ prime}:q\equiv 5\text{ or }-5\bmod M\},
 \qquad F(n)=1_{\{q\mid n\Rightarrow q\in\mathcal C\}},
 \qquad \delta=1/d .
\]
The density of \(\mathcal C\) among primes is \(\delta\). For \(F(n)=1,\ n\equiv5\bmod M\), one has
\[
                  \Omega(n)\equiv1\bmod d.                 \tag{1}
\]
Consequently, if also \(P^-(n)>z=X^u\) and \(u>1/(d+1)\), any such \(n\in(X+2,2X+2]\) is prime for sufficiently large X. The exact residue 5 is admissible with the shift −2, since 3 is a unit modulo \(M\). The modulus is linear in d; all choices of d below are fixed before \(X\to\infty\).

Write \(L=\log X\), \(w=L^B\), with B sufficiently large and fixed in each comparison. Hughes, [Theorem 7](https://arxiv.org/html/2612.15815v1#S1.Thmthm7), with majorant \(F\le1\), applies with its harmonic-mass parameter \(\delta=1/d\) by fixed-progression Mertens, and a fixed \(E_0(M)\). The residue \(n\equiv5\bmod M\) can be imposed by the finite Dirichlet Fourier expansion; every twisted \(F\) is bounded in modulus by \(F\). The absolute error in the log-weighted true-prime/Cramér comparison is
\[
 O_{M,\eta}\!\left(X L^{-1+\delta/2+\eta}\right).            \tag{2}
\]
This gives an actual positive supply with exact residue, even on subpower roughness. In detail, fix \(0<\rho<1/2\), \(z_0=e^{L^\rho}\) (or fix \(z_0\ge2\)), and impose \(P^-(n)>z_0\). In the Cramér sum restrict \(n=Aq\) with \(A\le X^{1/4}\), A squarefree supported on \(\mathcal C\) between \(z_0\) and \(X^\epsilon\), and \(\Omega(A)=0\bmod d\). Then \(q\equiv5A^{-1}\bmod M\) belongs to \(\mathcal C\). This last congruence costs exactly the fixed unit progression factor \(1/\phi(M)\) in the prime count.

For clarity, the harmonic sum of these A is
\[
 \sum_A\frac1A\gg_{M,\rho} L^{\delta(1-\rho)}.               \tag{3}
\]
Normalize the full squarefree harmonic product by \(\prod_{q}(1+1/q)\) over the specified small prime set. Under this product law the characteristic function of \(\Omega(A)\bmod d\) is \(\prod_q(1+\omega^h/q)/(1+1/q)\), with \(\omega=e^{2\pi i/d}\). Each nontrivial mode tends to zero because its absolute value decays exponentially in a fixed positive multiple of \(\sum_q1/q\), which tends to infinity for fixed d and \(\rho<1\). Thus the prescribed residue retains \(1/d+o(1)\) of the product. By \(\mathbb E\log A\ll\epsilon L\), choose sufficiently small fixed \(\epsilon\) depending on d so that \(\Pr(A>X^{1/4})<1/(4d)\), by Markov. The harmonic product has size \(\asymp_{M,\rho} L^{\delta(1-\rho)}\), proving (3). For fixed \(z_0\) use \(\rho=0\) in the exponent.

For every such A, the true prime q varies in an interval of length \(\asymp X/A\), in its fixed reduced class modulo M. Impose \(Aq-2\) free of primes \(\le w\) by the ordinary linear lower sieve on q, with BV at a fixed positive power of \(X/A\). At primes dividing A or 2 the condition is automatic; at every other odd sieve prime it removes one reduced class. The fundamental-lemma range is uniform in A because w is polylogarithmic and \(X/A\gg X^{3/4}\). The q-count is \(\gg_M X/(AL\log w)\); multiplying by the Cramér normalizer \(\gg\log w\) gives \(\gg_M X/(AL)\). There is no duplicate count: q exceeds \(\sqrt{2X+2}\), hence it is the unique large prime factor of n. Summing (3) and transferring by (2) with \(\eta<\delta(1/2-\rho)\) gives
\[
 \sum_{\substack{X<p\le2X\\p\ {\rm prime}\\p+2\equiv5\ (M)}}
      (\log p)F(p+2)1_{P^-(p+2)>z_0}
       \gg_{M,\rho} X L^{\delta(1-\rho)-1}.                  \tag{4}
\]
In particular the fixed-coset restriction is not vacuous on real prime inputs. But (4) is not the required polynomial roughness.

## 2. A uniform block lower sieve in the *exact Cramér model*

Now let \(u=2/(d+1)\), \(z=X^u\). Take d sufficiently large, for instance \(17/(d+1)<1/2\). Set
\[
 b(n)=F(n)1_{n\equiv5\ (M)}\Lambda_w(n-2),
 \qquad I=(X+2,2X+2].
\]
We prove a positive lower-sieve main term using only this exact model, without replacing its divisor main terms by a multiplicative profile.

Partition the \(\mathcal C\)-primes up to z into blocks \(P_j\) in
\((y_{j+1},y_j]\), \(y_j=z^{2^{-j}}\), stopping at the first \(y_J\le Y_0\). Choose the fixed \(Y_0=Y_0(d)\) very large so that the error in fixed-progression prime-reciprocal Mertens is at most \(\delta/4\) for all arguments \(\ge\sqrt{Y_0}\). Since \(y_J>\sqrt{Y_0}\), all these endpoints qualify, and
\[
                 \mu_j:=\sum_{q\in P_j}1/q\le 2\delta         \tag{5}
\]
uniformly in the number of blocks and in d (once X is sufficiently large in terms of d). Let \(R_*\) be the exact exclusion of all \(\mathcal C\)-primes up to \(y_J\). Their product is bounded by a fixed constant depending on d.

For block j put \(t_j(n)=\#\{q\in P_j:q\mid n\}\), \(\ell_j=2(j+1)\), and define the Bonferroni polynomials
\[
 \begin{split}
 U_j(n)&=\sum_{h=0}^{\ell_j}(-1)^h {t_j(n)\choose h},\\
 L_j(n)&=\sum_{h=0}^{\ell_j-1}(-1)^h {t_j(n)\choose h},\\
 \Delta_j(n)&=U_j(n)-L_j(n)={t_j(n)\choose \ell_j}.
 \end{split}
\]
Let \(R_j=1_{t_j=0}\); then \(L_j\le R_j\le U_j,\ U_j\ge0\), and \(\Delta_j\ge0\). The lower polynomial and the full roughness indicator are
\[
 V(n)=R_*(n)\left(\prod_j U_j(n)-\sum_i\Delta_i(n)\prod_{j\ne i}U_j(n)\right),
 \qquad R(n)=R_*(n)\prod_jR_j(n).
\]
The product telescoping bound proves \(V\le R\). Moreover \(U_j\le R_j+\Delta_j\), so
\[
 0\le R-V\le R_*\sum_{\varnothing\ne S\subseteq\{0,\ldots,J-1\}}
      |S|\prod_{j\in S}\Delta_j\prod_{j\notin S}R_j .         \tag{6}
\]
The modulus expansion \(V(n)=\sum_{e\mid n}\lambda_e\) is squarefree and supported on the small primes in \(\mathcal C\). Its moduli are at most
\[
 K_d\prod_{j<J} y_j^{\ell_j}
     \le K_d z^{\sum_{j\ge0}2(j+1)2^{-j}}=K_d z^8
     \le X^{17/(d+1)}                                      \tag{7}
\]
for sufficiently large X. Each term has \(|\lambda_e|\le 1+\omega(e)\), since its fixed block pattern determines the choices in each product, and only blocks at their top degree can contribute to the \(\Delta_i\) terms.

### Uniform bound for the model omission

For a nonempty S in (6), expand each \(\Delta_j\) over \(\ell_j\) distinct prescribed prime divisors in block j, giving a product e. The imposed roughness at all other blocks and at the initial fixed primes is denoted \(P_{\rm rest}\). Such e is \(\le z^8\) and coprime to this excluded prime product. Even after dropping the exact residue condition, its model contribution has the uniform upper bound
\[
 \sum_{\substack{n\in I,\ e\mid n\\(n,P_{\rm rest})=1}}
       F(n)\Lambda_w(n-2)
       \ \ll\ \frac X{e L}\exp(4\delta |S|),                 \tag{8}
\]
where the implied constant is **absolute**, for sufficiently large X depending on d and B.

To prove (8), write \(n=e h\), \(h\asymp X/e\). Since all primes in e belong to \(\mathcal C\), \(F(e h)=F(h)\). Apply [Pollack, *Nonnegative multiplicative functions on sifted sets*, Theorem 1.1, p. 2 of the author's PDF](https://www.pollack-math.net/brunmultiplicative4.pdf) (Glasgow Math. J. 62 (2020), 187–199), in the form also quoted by Hughes, (2.5): a nonnegative bounded multiplicative function, and one forbidden *nonzero* residue at each selected prime, have upper bound given by the exponential of the prime-harmonic weight minus the harmonic mass of the exclusions, divided by the interval logarithm. Here the multiplicative function is \(F(h)1_{(h,P_{\rm rest})=1}\), with values in \([0,1]\). At odd \(q\le w,\ q\nmid e\), exclude \(h\equiv 2e^{-1}\bmod q\), a nonzero class, to impose the Cramér condition. Restore \(\prod_{q\le w}(1-1/q)^{-1}\); its cost cancels these exclusions up to an absolute constant times \(\exp(\sum_{q\mid e}1/q)\). The interval in h is of length comparable to \(X/e\gg X^{1/2}\), its logarithm comparable to L. In Pollack's original theorem take \(\beta=1/4\) and at most one forbidden class per prime; its growth constants \(A_1,A_2(\epsilon)\) are identically 1 for this \([0,1]\)-valued multiplicative function. The theorem explicitly allows arbitrary collections of the nonzero forbidden classes with constants depending only on these parameters; they are thus independent of d, e, and the block exclusions. The remaining prime-harmonic sum from \(F\) is bounded above by
\[
 \sum_{\substack{z<q\le 3X/e\\q\in\mathcal C}}\frac1q
       +\sum_{j\in S}\mu_j.
\]
The first term is \(\le \delta\log(2/u)+O(\delta)=O(1)\) with an absolute bound, by the choice of the fixed Mertens threshold and \(u=2/(d+1)\). Both \(\sum_{j\in S}\mu_j\) and \(\sum_{q\mid e}1/q\) are at most \(2\delta|S|\) by (5). This proves (8), including the constants needed when choosing d large. It does not use a variable-affine-coefficient version of Hughes's shifted-prime comparison.

For each participating block,
\[
 \sum_{e_j}\frac1{e_j}\le\frac{\mu_j^{\ell_j}}{\ell_j!}
                   \le\frac{(2\delta)^{2(j+1)}}{(2(j+1))!}.
\]
Summing (8) and (6) now yields
\[
 \begin{split}
 \sum_{n\in I}b(n)(R(n)-V(n))
 &\ll \frac XL
  \sum_{\varnothing\ne S}|S|\prod_{j\in S}
       \left(e^{4\delta}\frac{(2\delta)^{2(j+1)}}{(2(j+1))!}\right)\\
 &\ll \delta^2 X/L.                                         \tag{9}
 \end{split}
\]
The last constant is absolute: the sum of the displayed individual block factors is at most \(e^{4\delta}(\cosh(2\delta)-1)=O(\delta^2)\); the subset sum is bounded by this sum times its exponential. No constant growing with d is hidden in (9).

### Exact positive residue cost in the model

By (1) and the chosen z, the support of \(b(n)R(n)\) consists *exactly* of primes \(n\equiv5\bmod M\) in I (for large X). On these primes, count \(n-2\) satisfying the polylogarithmic Cramér exclusions by the ordinary fundamental lemma and BV on the true prime n with its fixed class modulo \(M\). The product of odd-prime local densities is \(\prod_{2<q\le w}(1-1/(q-1))\); the Cramér normalizer gives \(2C_2+o(1)\), where \(C_2=\prod_{q>2}(1-1/(q-1)^2)>0\). Thus
\[
 \sum_{n\in I} b(n)R(n)
     =(2C_2+o_d(1))\frac{X}{\phi(M)L}
     =(C_2+o_d(1))\delta\frac XL .                          \tag{10}
\]
Here \(\phi(M)=2d\) exactly. Choose d sufficiently large and fixed that the absolute \(\delta^2\) error in (9) is less than \(C_2\delta/4\). For all sufficiently large X, (9)-(10) then give the actual **model lower polynomial** bound
\[
                 \sum_{n\in I} b(n)V(n)\gg \delta X/L.       \tag{11}
\]
It holds at the modulus level (7), which tends to zero as d tends to infinity. No ordinary semigroup residue equidistribution or multiplicative assumption on the divisor main terms was used in proving (11).

## 3. Exact remaining distribution input and the beta-sieve distinction

Define on the same integers \(n\in I\)
\[
 a(n)=F(n)1_{n\equiv5\ (M)}
              1_{n-2\ {\rm prime}}\log(n-2),
 \qquad A_e=\sum_{n\in I,e\mid n}a(n),\quad B_e=\sum_{n\in I,e\mid n}b(n).
\]
The signed weighted comparison
\[
             \sum_e\lambda_e(A_e-B_e)=o_d(X/L)              \tag{12}
\]
for exactly the explicit lower coefficients of (7), on infinitely many dyads, would imply \( \sum a(n)R(n)\gg_d X/L\), by \(V\le R\) and (11). By (1) every counted row is a true twin, with the original fixed difference 2. An absolute weighted divisor-discrepancy theorem against the exact B_e would also suffice. The modulus level in this statement is \(17/(d+1)\); there is no need to assume a uniform asymptotic as \(d\to\infty\).

The classical beta-sieve would give the formal dimension \(\kappa=1/d<1/2\) threshold \(s>1\), hence a level just above \(1/(d+1)\), **if** an appropriate standard multiplicative local density and a sufficiently small aggregate remainder were proved. See Iwaniec, [ICM 1978, p. 360](https://www.mathunion.org/fileadmin/ICM/Proceedings/ICM1978.1/ICM1978.1.ocr.pdf), for the small-dimension sifting limit. But even the ordinary F-semigroup divisor model includes the factor \((\log(X/e)/L)^{\delta-1}\) at polynomial e, not an independent probability at each prime. Also the exact residue Fourier exponents of \(F\chi\) are \(\delta\omega^h\) for the characters of the quotient (and zero for characters nontrivial on its kernel). The nearest nonprincipal real-part gap is \(\delta(1-\cos(2\pi/d))\asymp d^{-3}\), so fixed-residue leading-term equidistribution must not be used as a microscopic substitute for (12). Our block argument avoids both issues by establishing (11) directly.

Neither ordinary Bombieri–Vinogradov nor the mean-discrepancy results for a single multiplicative function in progressions estimate (12), which concerns a **product of a shifted prime and a multiplicative coset restriction on its neighbour**. Hughes Theorem 7 gives (2), not this polynomial family of divisor discrepancies. One can try inclusion-exclusion for the condition \(e\mid n\) into \(2^{\omega(e)}\) multiplicative functions for each fixed e and then apply that theorem, but its per-term log error cannot be summed over a polynomial level. More importantly, even applying Theorem 7 directly to \(F1_{P^->z}\) at the desired polynomial z gives either the majorant \(F\) with error \(X L^{-1+\delta/2+\eta}\), or the rough majorant with no positive fixed harmonic-density lower bound and quoted error \(O(X L^{-1+\eta})\). Both exceed (10). Its strong marked transfer, Theorem 12, operates on products containing subpower prime factors, all excluded by the final polynomial roughness.

Thus (4) is a true positive input; (11) proves that a weighted comparison at a power level tending to zero with the choice of fixed large d would really suffice, paying the exact residue cost \(1/(2d)\) and without a fictitious independent divisor model. I did not find a source giving (12) at a single such positive power level. No new twin-prime lower bound is established.

## 4. The same omission estimate on the actual true-prime side

In fact the positive omission bound (9) also holds for the actual weight \(a(n)\), not just \(b(n)\):
\[
       0\le \sum_{n\in I}a(n)(R(n)-V(n))
                  \ll_{\rm abs}\delta^2 X/L .               \tag{13}
\]
This needs no weighted lower distribution estimate. For a selected nonempty block set S and divisor e in (6), put \(Y=(2X+2)/e\). Write \(n=eh\) exactly as in (8), drop only the residue condition modulo \(M\) for the upper bound, and keep the actual prime condition \(eh-2>X\). At every odd prime \(q\le Y/4\), \(q\nmid e\), the latter condition forbids the nonzero residue \(h\equiv2e^{-1}\bmod q\), since \(Y/4<X\) for large X. Apply Pollack's same Theorem 1.1 to \(F(h)1_{(h,P_{\rm rest})=1}\) and these forbidden classes, with the unchanged absolute growth/interval parameters. The sum of excluded-prime reciprocals is at least
\[
 \log\log Y-O(1)-\sum_{q\mid e}1/q .
\]
As \(e\le X^{17/(d+1)}<X^{1/2}\), we have \(\log Y\asymp L\). Multiplying by the actual prime weight \(\log(eh-2)\le L+O(1)\) cancels this exclusion cost, up to an absolute factor. Thus the resulting log-weighted upper bound is precisely of the form (8), namely \(O_{\rm abs}(X(eL)^{-1}\exp(4\delta|S|))\). The identical positive subset expansion and reciprocal tuple bound in (9) prove (13).

Define the true restricted endpoint weight
\[
 T_{r,X}=\sum_{\substack{X<p\le2X,\ p,p+2\ {\rm prime}\\
                         p+2\equiv5\ (M)}}\log p .
\]
By (1), \(a(n)R(n)\) counts exactly these roots, and so
\[
 \sum_{n\in I}a(n)V(n)=T_{r,X}-E_X,\qquad
               0\le E_X\ll_{\rm abs}\delta^2 X/L.            \tag{14}
\]
In particular under finite twins the actual signed sum is nonpositive on all sufficiently large dyads, while the model signed sum has the positive lower bound (11). The two deterministic omission errors have been paid separately on the correct populations. They do not estimate the comparison (12), and (14) is not an independent positive lower for the actual signed sum.
