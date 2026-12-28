# Uniform progression estimates for smooth slopes

Paper argument. The [four-prime construction](cross-gap.md) needs an average over multiples of a small smooth slope. The [label count](label-growth.md) needs only an individual estimate but with a larger slope. We give the deductions to specify the uniformity and the exceptional set. Write $L=\log X$, $P^+(1)=1$, and $\operatorname{li}(I)=\int_I dt/\log t$ for intervals in $[X/2,X]$. Smoothness exponents are fixed before $X$ tends to infinity.

## 1. Statements

**Individual progressions.** Fix $D>0$ and $0<\sigma<5/12$. There is a choice of $e=e(X)$, equal to 1 or a prime tending to infinity on the indices where it is used, such that uniformly for
$$
 a\le X^\sigma,\quad P^+(a)\le L^D,\quad (a,e)=1,\quad (b,a)=1,\quad I\subset[X/2,X],
$$
we have
$$
 \pi(I;a,b)=\frac{\operatorname{li}(I)}{\varphi(a)}
        +o_{\sigma,D}\left(\frac{X}{\varphi(a)L}\right). \tag{1}
$$
The error is absolute on this scale, even for very short $I$.

**Averages over multiples.** Set $\theta=1/1000$. For each $A\ge1$ there is a constant $0<\rho<\theta$ such that for each fixed $D>0$ one can choose $e\le X^{2\rho}$ of the same kind with
$$
 \sum_{\substack{d\le X^\theta\\ (d,e)=1}}
 \max_{(b,ad)=1}\sup_{I\subset[X/2,X]}
 \left|\pi(I;ad,b)-\frac{\operatorname{li}(I)}{\varphi(ad)}\right|
 \ll_{A,D}\frac{X}{aL^A} \tag{2}
$$
for every $a\le X^\rho$ with $P^+(a)\le L^D$ and $(a,e)=1$. There is no assumption $(a,d)=1$. The exceptions in (1) and (2) can differ. For slopes supported on a fixed finite prime set we can keep every slope eventually. The exclusion on $d$ in (2) remains.

## 2. Inputs and simultaneous exclusion

Let $N_\chi(\alpha,T)$ count the nontrivial zeros $\beta+i\gamma$ of $L(s,\chi)$ with $\beta\ge\alpha$ and $|\gamma|\le T$, including multiplicities. Use $1/2\le\alpha\le1$.

* [Klurman, Mangerel and Teräväinen, *Multiplicative functions in short arithmetic progressions*, Lemma 7.3](https://arxiv.org/pdf/1909.12280#page=17) give $\sum_{q\le R}\sum_{\chi\bmod q}^{*}N_\chi(\alpha,T)\ll_\epsilon (R^2T)^{(12/5+\epsilon)(1-\alpha)}$ over primitive characters.
* [Thorner and Zaman, *Refinements to the prime number theorem for arithmetic progressions*, Theorem 2.1 (2.1)](https://arxiv.org/pdf/2108.10878v2#page=4) give $\sum_{\chi\bmod a}N_\chi(\alpha,T)\ll_\epsilon(aT)^{(12/5+\epsilon)(1-\alpha)}$ for one modulus $a\ge2$. For $a=1$ use the previous result at $R=1$. Induction of a character preserves the zeros in the open strip.
* [Lemma 12.3 of Klurman–Mangerel–Teräväinen](https://arxiv.org/pdf/1909.12280#page=58) gives a zero-free region of width $c/(\kappa_0\log M)$ up to height $M$ for the product of all Dirichlet $L$-functions modulo $M$ when $P^+(M)\le M^{\kappa_0}$ and $C/\log\log(10M)<\kappa_0<0.001$. The possible exception is a single real simple zero of a unique real character. See also the [published paper](https://doi.org/10.1112/plms.12546).

Fix $\delta,D_1,E>0$. Among all primitive characters of conductors
$$
 f\le X^\delta,\quad P^+(f)\le L^{D_1},
$$
one can exclude multiples of at most one prime $e$ so that all remaining zeros with $|\gamma|\le L^E$ satisfy
$$
 1-\beta\ge\frac{c_*}{\delta}\frac{\log L}{L}. \tag{3}
$$
The constant $c_*>0$ is absolute. In fact, take any two such conductors, allowing repetition. Multiply their product by a power of two to obtain a common multiple $M$ in $[X^{2\delta},2X^{2\delta})$. Take $\kappa_0=2C/\log\log(10M)$. Eventually $D_1\log L=o(\log M/\log\log M)$ and $M>L^E$. Thus the region in Lemma 12.3 covers the strip excluded in (3) after reducing $c_*$. Extra Euler factors do not vanish there. Two different primitive characters induce different characters modulo $M$. Hence at most one primitive character in the entire family can violate (3), and any offending zero is real.

Choose $e$ to be the largest prime of that conductor if it exists, and 1 otherwise. The conductor 1 cannot be exceptional for large $X$. A real primitive conductor has squarefree odd part and 2-part at most 8 by the classification of quadratic characters. Equivalently, at odd primes a quadratic character is trivial on the odd-order kernel of reduction modulo the prime, and at 2 every unit congruent to 1 modulo 8 is a square modulo each higher power. This last fact follows by lifting the odd square root modulo $2^j$ to one of $x,x+2^{j-1}$ modulo $2^{j+1}$. If $e$ stayed bounded along exceptional indices only finitely many real primitive characters could occur. Their real zeros stay away from 1 by nonvanishing at 1 and discreteness, contrary to the shrinking width. Thus $e\to\infty$ along the exceptional indices. This argument chooses one exclusion for all the moduli under consideration.

## 3. Explicit formula with sharp endpoints

Use a smooth majorant and minorant for the indicator of $I/X$, supported in $[1/3,2]$, with transition width $O(\omega)$, integral error $O(\omega)$, bounded variation and derivative of order $j$ bounded by $O_j(\omega^{-j})$. Convolve an enlarged or contracted interval with a nonnegative smooth kernel of mass 1 supported in $[-\omega,\omega]$. The minorant may be zero on very short intervals. For either weight $w$ its Mellin transform satisfies, uniformly in $-1/2\le\Re s\le2$,
$$
 |\widehat w(s)|\ll(1+|\Im s|)^{-1},\qquad
 |\widehat w(s)|\ll_j \omega^{-j}(1+|\Im s|)^{-j}
$$
by integration by parts. For a primitive character of conductor $f$, the weighted von Mangoldt sum $\sum_m\Lambda(m)\chi(m)w(m/X)$ equals
$$
 \mathbf1_{f=1}X\widehat w(1)
 -\sum_{\rho_\chi} X^{\rho_\chi}\widehat w(\rho_\chi)
 +O(1+X^{-1/2}\omega^{-2}\log(2f)). \tag{4}
$$
Insert the Dirichlet series for $-L'/L$ on the line 2 and shift to $-1/2$. The pole at 1 occurs only for zeta and a possible trivial zero at 0 contributes $O(1)$. On the new line the functional equation, Stirling's estimate and absolute convergence at $3/2$ give $O(\log(f(|t|+2)))$ for the logarithmic derivative. For the horizontal sides use the unit-interval zero count $O(\log(f(|t|+2)))$. Choose arbitrarily large heights separated by $\gg1/\log(f(|t|+2))$ from the nearby zero ordinates. Subtracting the logarithmic derivative at $2+it$ in the completed-function partial fraction expansion gives $O(\log^2(f(|t|+2)))$ there, by inverse squared distances for distant terms and the chosen separation for nearby terms. This justifies the shift. For the standard analytic facts used here see [Davenport seminar notes, sections on zeros of zeta and Dirichlet functions and the explicit formula](https://w3.impa.br/~goncalves/NotesDavenport.pdf).

Take $T=X^\nu$, $0<\nu<1/4$, and $\omega=X^{-\nu/2}$. For $f\le X$ the omitted zeros above $T$ cost $O_j(X\omega^{-j}T^{1-j}\log(2fT))=O(X^{-2})$ by choosing $j$ sufficiently large. Passing from a character modulo $m\le X$ to its primitive ancestor costs $O(L^2)$ from powers of primes dividing $m$. Orthogonality on a reduced class and the two brackets now bound the discrepancy for the sharp von Mangoldt count relative to $|I|/\varphi(m)$ by
$$
 \ll \frac{X\omega}{\varphi(m)}+L^2
 +\frac{X}{\varphi(m)}
 \sum_{f\mid m}\sum_{\chi\bmod f}^{*}
 \sum_{|\gamma|\le T}\frac{X^{\beta-1}}{1+|\gamma|}. \tag{5}
$$
Bracketing applies to the nonnegative progression count after summing the characters. Each primitive ancestor induces one character. Prime powers cost $O(\sqrt X L^2)$ per modulus. Partial summation on subintervals gives the corresponding prime-count estimates.

## 4. Individual estimate

Choose $\nu,\epsilon>0$ with $\xi=(\sigma+\nu)(12/5+\epsilon)<1$ and $\sigma+\nu<1/2$. Apply (3) with $\delta=\sigma,D_1=D,E=2$ and choose $e$ accordingly. In (5) the zeros with $\beta<1/2$ contribute $O(aTLX^{-1/2})=o(1)$ inside the zero sum.

For $\beta\ge1/2$, group $1-\beta$ into intervals $[j/L,(j+1)/L)$. The fixed-modulus density bound majorises the zero sum without the height denominator by a constant times $\sum_{j\ge0}\exp(-j+\xi(j+1))$. At the endpoint use the density estimate at $1/2$. For $|\gamma|>L^2$ gain $L^{-2}$. For smaller heights (3) restricts the sum to $j\ge(c_*/\sigma)\log L-1$. Both give $o(1)$. This proves (1) since $\sigma<1/2$.

## 5. Average with a common factor

Take $\nu=1/20$ and $0<\rho<\theta$. With $m=ad$ each conductor in (5) is $\le X^{2\theta}$. The smoothing and prime-power errors summed over $d$ are negligible since $\sum_{d\le X^\theta}1/\varphi(ad)\ll L^2/a$ and $\theta+\rho<1/2$. One can use $m/\varphi(m)\ll1+\log m$ by bounding $\prod_{p\mid m}(1+1/p)$ by the harmonic sum over divisors and $\prod_p(1-p^{-2})^{-1}$ by an absolute constant.

For each conductor $f$, put $d_f=f/(f,a)$. The equivalence $f\mid ad\iff d_f\mid d$ is [Cancellation.conductor](Cancellation.lean). Thus the sum of $1/\varphi(ad)$ over the allowed $d$ inducing it is $\ll L^2/(a d_f)$, and vanishes unless $(f,e)=1$. It suffices to show
$$
 \sum_{\substack{f\le X^{2\theta}\\(f,e)=1}}
 \sum_{\chi\bmod f}^{*}
 \sum_{|\gamma|\le T}
 \frac{X^{\beta-1}}{d_f(1+|\gamma|)}
 \ll L^{-A-3}. \tag{6}
$$
The part with $\beta<1/2$ is $O(X^{4\theta+\nu-1/2}L)$. For the rest, Lemma 7.3 with $12/5+\epsilon=3$ gives the geometric majorant of §4 with $\xi=3(4\theta+\nu)<1/4$. If either $d_f$ or $|\gamma|$ exceeds $L^{A+5}$, the denominator gives the required saving.

Otherwise $f\le aL^{A+5}\le X^{2\rho}$ and $P^+(f)\le L^{\max(D,A+5)}$. Choose $e$ using (3) with $\delta=2\rho$, $D_1=\max(D,A+5)$ and $E=A+5$. The first possible bin is now at least $(c_*/(2\rho))\log L-1$. Fix $\rho$ so small that $(1-\xi)c_*/(2\rho)>A+5$. This proves (6) and (2). The smoothness exponent can affect the starting point. The choice of $\rho$ depends only on $A$.
