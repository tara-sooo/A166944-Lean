# The fixed-shift arithmetic excludes upper-window gains above the cube-root scale

This addresses a limitation of the [new mixed block criterion](mixed-basin-terminal-window-laws.md). The extremal law permits good windows very far from the origin. Here the *actual difference two* in the terminal definition excludes an entire range of candidate heights. No Collatz assumption, GRH, or twin lower bound is used.

Let \(N,K\) be positive integers, \(X=N+K\), and \(\epsilon>0\) fixed. For \(X^{1/3+\epsilon}\le K\le X\) one has, uniformly in this choice as \(X\to\infty\),
\[
 \#\{N<n\le N+K:\ \exists t>K,\ t,t+2\text{ prime},\ t\mid n\}
       \ll_\epsilon K/\log X .                                        \tag{1}
\]
Consequently, with the same actual masks and constant as in the block note,
\[
 \sum_{N\le m<N+K}D(m)=(\theta+o_\epsilon(1))K,\qquad
 \sum_{N\le m<N+K}S(m)\le(\theta+o_\epsilon(1))K .                   \tag{2}
\]
The lower half of the first claim follows from (2) in the block note, which counts the labels up to \(K\), uniformly at every location; (1) adds the large labels. The second assertion uses only \(0\le S\le D\). Unlike upper Banach density these assertions restrict how far one searches for an interval of a given length.

## 1. A reciprocal-sum discrepancy bound

We include the raw arithmetic estimate to avoid assuming any distribution of twin primes in short intervals. For a phase \(g(z)=Y/(z+\gamma)+c_0\) on an arbitrary subinterval of a dyadic range \(z+\gamma\asymp A\), \(0\le\gamma\le1\), \(A\ge1\), \(Y\ge1\), write \(\psi(u)=\{u\}-1/2\) with the usual floor convention. Integration of the [Erdős–Turán discrepancy inequality](https://personal.science.psu.edu/rcv4/677C05.pdf#page=4) bounds the sum of \(\psi(g(z))\) over integers there by
\[
 O\big(A/H+\sum_{h\le H} h^{-1}|\sum_z e(hg(z))|\big),\quad H\ge1.
\]
The result applies also to integral phase values. The [second derivative test of van der Corput, Graham–Kolesnik, Thm. 2.2](https://assets.cambridge.org/97805213/39278/excerpt/9780521339278_excerpt.pdf#page=8), with \(|(hg)''|\asymp hY/A^3\), bounds the inner sum by \(O(1+A\sqrt{hY/A^3}+\sqrt{A^3/(hY)})\), uniformly on subintervals. For \(A\le 2Y^{1/3}\) just use \(O(A)\). Otherwise take \(H=\lfloor A/Y^{1/3}\rfloor\). Summing the frequency weights yields
\[
             \sum_z\psi(g(z))\ll Y^{1/3}+A^{3/2}/\sqrt Y+\log(2A).
                                                                    \tag{3}
\]
We use this with \(A\ll\sqrt X\), \(Y\asymp X/d\), \(1\le d\le X^\eta\) for a fixed \(0<\eta<1/12\); the bound is \(O(X^{1/3}+\log X)\). In particular this is an ordinary hyperbola lattice discrepancy, not an estimate of oscillation of the prime indicator.

## 2. Removing a congruence on the genuine terminal factor

For (1) it suffices to count representations \(n=a t\), \(N<a t\le X\), \(t>K\), with both indicated primes. If \(N<K\) then \(a<2\), so the classical upper bound for twins gives \(O(X/\log^2 X)\ll K/\log^2 X\). Now assume \(N\ge K\); hence \(X/2\le N<X\). Partition \(K<t\le X\) into \(O(\log X)\) dyadic intervals \((T,T']\) with \(K\le T<T'\le 2T\); also split at \(\sqrt X\). We will show that for each block \(J\) there is a **common nonnegative** reference \(V_J\ll K\), independent of the modulus and residue, such that for \(d\le X^\eta\) and every class \(c\bmod d\) the raw number \(N_J(c,d)\) of representations with \(t\in J,\ t=c\bmod d\) is
\[
                         N_J(c,d)=V_J/d+O(X^{1/3}\log(2X)).          \tag{4}
\]
There is no requirement that the two ways below of choosing the reference give literally the same integral across different blocks.

If \(T'\le\sqrt X\), sum \(\lfloor X/t\rfloor-\lfloor N/t\rfloor\) over \(t=c+db\in J\) (take \(0\le c<d\)). The linear terms give \(K\log(T'/T)/d+O(K/T)\) by partial summation in the progression; \(K/T\le1\). For each endpoint \(U\in\{N,X\}\) the sawtooth has phase \(U/(c+db)=(U/d)/(b+c/d)\), and (3) applies with \(A\asymp T/d\ll\sqrt X\). The lower bound \(T\ge K\gg d\) removes any one-term degeneracy. Take \(V_J=K\log(T'/T)\).

If \(T\ge\sqrt X\), switch to \(a\). The continuous permitted \(t\)-length is
\[
 w_a=(\min(T',X/a)-\max(T,N/a))_+,\qquad V_J=\sum_a w_a .
\]
Whenever it is positive, \(N/T'<a<X/T\) up to endpoints, so \(a\asymp X/T\) and \(V_J\le K\sum_{a\asymp X/T}1/a\ll K\); the few terms if \(T\asymp X\) satisfy the same bound. Counting the permitted half-open \(t\)-interval in one class modulo \(d\) gives \(w_a/d\) and the difference of the two endpoint sawteeth. Cases where either endpoint is clipped at \(T\) or \(T'\) lie in \(N/T\le a\le X/T\) or \(N/T'\le a\le X/T'\). These sets contain \(O(1+K/T)=O(1)\) integers; charge their entire rounding errors \(O(1)\), including equality boundaries. In the remaining interval of \(a\) both endpoints are hyperbolic, with phases \(U/(da)-c/d\) for \(U=N,X\). Here \(a\asymp X/T\ll\sqrt X\); (3) proves (4). The switching is necessary so that the summation variable never exceeds the square-root range.

## 3. Sieve only after (4), and what is excluded

Choose \(0<\eta<\min(1/12,\epsilon/3)\) and \(Z=X^{\eta/2}\). On each block apply the upper Selberg square to the values \(t(t+2)\) at odd primes up to \(Z\), using divisor coefficients supported on squarefree \(e\le Z\). True \(t,t+2\) here both exceed \(K>Z\), so this is an upper bound. For a squarefree odd \(d\le Z^2\), exactly \(\rho(d)=2^{\omega(d)}\) residue classes solve \(d\mid t(t+2)\), and (4) gives the reference \(g(d)V_J\), \(g(d)=\rho(d)/d\), with total remainder \(O(\rho(d) X^{1/3}\log X)\). With the ordinary Selberg upper coefficients the main is at most \(V_J/G(Z)\), where
\[
G(Z)=\sum_{e\le Z,\ e\text{ odd squarefree}}\prod_{p\mid e}\frac{2}{p-2}
                \gg (\log Z)^2.
\]
For completeness, restrict the full Euler product to primes \(p\le Z^{1/10}\), weighting by \(\prod 2/(p-2)\). Its mass is \(\asymp(\log Z)^2\) by Mertens, and its mean \(\log e\) is \(\sum (2/p)\log p\le(1/4)\log Z\) for large \(Z\). Markov keeps a fixed fraction with \(e\le Z\). The standard Selberg coefficient bound \(|\lambda_e|\le\prod_{p\mid e}(1-2/p)^{-1}\ll(\log Z)^{O(1)}\) suffices. In the square sum over \(e,f\le Z\) we have \(\rho([e,f])\le\tau(e)\tau(f)\). Hence the combined rounding error for each block is \(O(Z^2 X^{1/3}(\log X)^{O(1)})\). All moduli used lie in (4). After summing the dyadic blocks this error is \(o_\epsilon(K/\log X)\), and the common reference contribution is \(O_\epsilon(K\log X/(\log Z)^2)=O_\epsilon(K/\log X)\). This proves (1).

Thus if \(K\to\infty\) and a fixed positive upward excess \(\eta_0 K\) over \(\theta K\) occurs on actual \(S\)-windows, their positions satisfy \(N+K>K^{3-\gamma}\) eventually for every fixed \(\gamma>0\). The same is true for actual all-one windows. This limitation applies even if twins are infinite; it uses the true prime pair in each divisor, rather than just the sparse-prime-set model. The natural exponent \(1/3\) here is what this two-derivative estimate delivers, not a proposed optimal boundary. Shorter windows, the existence of a positive gap, and the Chen signed comparison on the original half-slab remain open. None of (1)–(4) is a finite Lean claim.
