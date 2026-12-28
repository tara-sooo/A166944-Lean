# Bounding collisions of two ratios

This elementary large-sieve argument supplies the upper bound in [the fixed-list case](label-growth.md#4-fixed-lists-and-the-first-limit). Write $h=\log_2 B$. Use any four **distinct** products $w_i$ in one cell from §3 there, and the corresponding
$$
 P_i(t)=a_i t+b_i,\qquad a_i=150w_i,\qquad b_i=(750x+25)w_i-2.
$$
The number of $x\le t<2x$ at which all four values are prime is
$$
 \ll x(\log h)^C/h^4
$$
for an absolute constant $C$, uniformly in the products. Here $x\gg B^{1-\tau}$ and $\tau<5/12$, so $\log x\asymp h$.

## 1. Excluded classes

Let $Z=x^{1/4}$. Ignore the primes dividing
$$
 D=6\prod_i a_i\prod_{i<j}|a_i b_j-a_j b_i|.
$$
This integer is positive since $a_i b_j-a_j b_i=300(w_j-w_i)$. Its logarithm is $O(h)$. Each remaining prime $p\le Z$ sees four distinct forbidden residues of $t$ modulo $p$. Indeed all slopes are units and their roots are distinct. The values are in $(B/2,B]$ so a prime value cannot equal $p$.

Let $T$ be the set to count and put $S(\xi)=\sum_{t\in T}\exp(2\pi i t\xi)$. For an allowed sieve prime $p$ take the function on residues
$$
 f_p=\frac{\mathbf1_{\text{outside the four residues}}}{1-4/p}-1 .
$$
Its mean is zero, its mean square is $g(p)=4/(p-4)$ and on $T$ it equals $g(p)$. For squarefree $d\le Z$ built from these primes, take the products $f_d$ and $g(d)$, with empty products 1. By CRT, $f_d$ has Fourier support only on reduced fractions of denominator $d$ because each local mean is zero. Its normalised Fourier coefficients have squared sum $g(d)$ by orthogonality. Summing the expansion over $T$ and using Cauchy gives
$$
 \sum_{a\bmod d}^{*}|S(a/d)|^2\ge |T|^2g(d).
$$

The reduced fractions for all these denominators have circular spacing at least $Z^{-2}$. The Gram matrix of their exponential vectors on $[x,2x)$ has absolute row sums $O(x+Z^2\log(2Z))$. The diagonal contributes $x$ and for each nonzero circular difference $\xi$ the geometric progression gives $O(1/\|\xi\|)$, with $O(1)$ frequencies in each spacing interval. This bounds the squared operator norm of the evaluation matrix by $O(x)$, for instance by bounding each cross term in the Gram quadratic form by the mean of the two squares times the absolute entry. Applying the operator to $\mathbf1_T$ and adding the inequalities gives
$$
 |T|^2\sum_{d\le Z}g(d)\ll x|T|,
$$
where only the specified squarefree denominators are summed.

## 2. Lower bound for the denominator sum

Take $z=Z^c$ with a sufficiently small absolute $c>0$. Put mass proportional to $g(d)$ on all products of distinct allowed primes $\le z$ without a size restriction. Each prime is included with probability $4/p$. Thus the mean of $\log d$ is
$$
 \le4\sum_{p\le z}\frac{\log p}{p}\ll\log z .
$$
Here $\sum_{p\le y}\log p\ll y$ follows by bounding the product of the primes in $(m,2m]$ by $\binom{2m}{m}\le4^m$ and summing over powers of two. Partial summation gives the displayed bound and $\sum_{p\le y}1/p\ll1+\log\log y$ for $y\ge3$.

Choosing $c$ so that the mean is at most $(\log Z)/2$, at least half the mass lies on $d\le Z$. Hence
$$
 \sum_{d\le Z}g(d)
 \ge \frac12\prod_{\substack{p\le z\\p\nmid D}}(1-4/p)^{-1}
 \ge\frac12\left(\prod_{p\le z}(1-1/p)^{-1}
                  \prod_{p\mid D}(1-1/p)\right)^4 .
$$
The second inequality uses $(1-1/p)^4\ge1-4/p$. The first product inside the parentheses is at least the harmonic sum through $z$ by expansion. The reciprocal of the second product is $O((\log h)^C)$ for some absolute $C$. For primes up to $h$ use the reciprocal sum above. Larger primes dividing $D$ contribute $O(1)$ to that sum since $\log D=O(h)$. With $\log z\asymp h$, the required bound follows after enlarging $C$. No independence of four prime events is used.
