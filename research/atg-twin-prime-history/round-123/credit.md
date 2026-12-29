# A lower bound on the terms removed through degree four

Use the [actual partners and corrected summand](pair-signs.md). Write
$$
 K_4=-\sum_{\mathcal D,\ \Omega(m)\le4} W'(m,y).
$$
Each summand in $K_4$ is nonnegative. We prove on paper, using ordinary distribution below level $1/2$ and the linear sieve,
$$
                      \liminf K_4/H>8.15 .                    \tag{6}
$$
The proof uses only the $A$ partner for this lower. It does not assume any positive density for twins or for shifted pairs of semiprimes. The effect on the proposed upper is in [the ledger](ledger.md).

## 1. Pin one small factor and sieve the cofactor

In each orientation pin a prime $r$ of $m$ with $t=\log r/L\in(\delta,.08]$. Write $m=rk$ and require every prime factor of $k$ to be at least $x^z$. Use the following fixed exponents.

| Right endpoint of the range of $t$ | .01 | .02 | .03 | .04 | .05 | .06 | .07 | .08 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $z$ | .195 | .190 | .185 | .185 | .180 | .175 | .170 | .170 |

The intervals are open on the left and start at $\delta=1/3650$. The chosen $r$ is unique on any surviving integer since $z>.08$. Discard nonsquarefree survivors at cost $o(H)$ after weighting by $L A(y)$, by the sum of reciprocal squares over primes above $x^\delta$. The cofactor has at most five factors since $6z>1$.

Subdivide each table range into fixed strips $l<t\le h$. For one orientation and each $r$ in this strip use the nonnegative sequence on $k$ of weights $A(rk\pm2)$ on its slab. With $W_A=\sum_y A(y)=(a_*+o(1))x/(2L)$, $a_*=\log(33/16)$, the sieve mass is $X_r=W_A/(r-1)$. For a squarefree odd $d$ the divisibility $d\mid k$ gives the single reduced class $\pm2\bmod rd$ for $y$. Hence the local density to use is
$$
 g_r(2)=0,\qquad g_r(r)=1/r,\qquad
 g_r(p)=1/(p-1)\quad(p\ {\rm odd},\ p\ne r).
$$
In particular if $r\mid d$ the modulus includes $r^2$. This gives the stated $g_r(r)$, without duplicating the first power. For even $d$ both sides vanish for large $x$. Take level $x^{.5-h-\epsilon}$. The moduli $rd$ have exponent at most $.5-\epsilon$ and each has at most divisor-many representations. Thus the total sum of absolute remainders over $r,d$ is $O_N(xL^{-N})$ for every fixed $N$ by [R121 §3](../round-121/short-divisors.md) applied to $A$. This uses the same partner interval throughout.

Apply [Tao, 254A Supplement 5, Theorem 2, (1)–(3), (11), (13)](https://terrytao.wordpress.com/2015/01/29/254a-supplement-5-the-linear-sieve-and-chens-theorem-optional/) to the sifted $k$. All local constants are uniform since $g_r(p)=1/p+O(1/p^2)$ and $0\le g_r\le1/2$. The product over primes below $x^z$ is $(2\Pi_2+o(1))e^{-\gamma}/(z L)$, by Mertens and the factor $1-1/(p-1)^2$ at odd primes, with a $1+o(1)$ change at $r$. The parameter $s=(.5-h-\epsilon)/z$ lies in $(2,4)$ for small fixed $\epsilon$, so $f(s)=2e^\gamma\log(s-1)/s$. Sum over $r$, using $\sum 1/(r-1)=\log(h/l)+o(1)$ on the strip. After taking liminf let the sieve tolerance and then $\epsilon$ decrease to zero.

Consequently the sum of $L A(y)$ over **all survivors** of the strip, including both orientations, has normalized liminf at least
$$
       2\log(h/l)\, a_*\,\frac{2}{.5-l}
                           \log\left(\frac{.5-h}{z}-1\right).    \tag{7}
$$
Here we lowered the positive prefactor by using $.5-l$ in place of $.5-h$. The 2 outside is for the orientations. The physical pairs in opposite orientations carry distinct terms of $K_4$.

## 2. Losses in replacing the survivor mass by $K_4$

Give each surviving row mass $L A(y)$. We bound the shortfall of its actual contribution to $K_4$ from this mass. Write $a,b,c,\ldots$ for the ordered log coordinates of the cofactor primes in units $L$. Constraints involving the total $\sigma=\log m/L$ use the actual $\sigma$ first. In the loss integrals below we use its limit 1. Boundaries are contained in finitely many hyperplanes of zero measure. Enlarging by fixed narrow strips and then shrinking them justifies the replacements even for the inequalities at a cutoff.

For any of the following nonnegative loss weights, apply [the upper 4.11 for the $A$ partner](response.md) on the corresponding parent products. In units $H$, an ordinary cofactor integral upper $E$ uniform on $l<t\le h$ costs at most
$$
                       2\log(h/l)\cdot4.11 E .                 \tag{8}
$$
Indeed fix $r$ and all but the last cofactor prime. The prime number theorem on the slab gives its ordinary mass $x/(2L)$ divided by the fixed product and the last log coordinate. Summing other primes by the reciprocal prime measure gives $dt/t$ for the pin and $da\,db\cdots/(abc\cdots)$ on the cofactor simplex, omitting the last coordinate differential. All coordinates are bounded below by a fixed positive constant. The shifted estimate is applied to the full nonnegative parent product weight, before passing to this ordinary integral. There is no distribution claim conditional on every fixed value of $r$.

### One cofactor prime

The singleton $r$ gives $Z_A=L$, and $B=Y_A=0$. This row supplies one unit, so there is no loss.

### Two cofactor primes

If the sum $t+a$ is at most $.48$, the pair consisting of $r$ and the smaller cofactor prime gives $V_Q=1$ and $\lambda_A\ge1$. Here the whole upper range is needed. The old term $W$ is nonpositive. This supplies at least one unit.

Now take $t+a>.48$. By [R122 §2](../round-122/signs.md) the mark at $r$ gives one unit. If $a>.48$ the two large factors give $B\le0$ and no loss. When $a\le .48<b$, the loss is at most $b$ units since $B/L=b$. Its integral against $da/(ab)$ is bounded by $\min(t,.04)/(.48-t)$, since $.48-t<a\le\min(.48,.52-t)$ in the limiting simplex. When $b\le.48$ charge a whole unit. Then $.52-t\le a\le(1-t)/2$ so the interval has length at most $(t-.04)_+/2$ and $ab\ge(.48-t)(1-t)/2$. Thus we may take
$$
 E_2=\frac{\min(h,.04)}{.48-h}+
                \frac{(h-.04)_+}{(.48-h)(1-h)} .
$$

### Three cofactor primes

If $t+a+b>.48$, all triples exceed the short cutoff. Since $b\le(1-t-a)/2$ and $z\ge .08+h$, both $t+a$ and $t+b$ are at most $.46$. These two lower marks have $V_Q=1$ and pay at least $5L$ together. All other marks are nonnegative. Before subtracting them, the [four-factor bound](pair-signs.md) is $B-Z_A\le3.5L$. Indeed the star costs at most $2.5L$ and the triangle at most $3.5L$. Thus this row contributes at least one unit.

On $t+a+b\le.48$ charge a full unit. The two smaller coordinates lie in an ordered half-triangle of area at most $(.48-t-2z)_+^2/4$. The product $abc\ge z^2(1-t-2z)$ by moving all excess over $z$ to a single slot, which minimizes the product. Hence
$$
 E_3=\frac{(.48-l-2z)_+^2}{4z^2(1-h-2z)} .
$$

### Four and five cofactor primes

These rows lie above degree four of $m$. Charge a full unit, without any sign assumption on $W'$ there. On $j$ cofactor slots the coordinate product is at least $z^{j-1}(1-t-(j-1)z)$. The unordered simplex has projected volume $(1-t-jz)_+^{j-1}/(j-1)!$. Permuting coordinates preserves the projected measure since exchanging the dependent coordinate with another has absolute Jacobian one. The ordered region has a further divisor $j!$. We may take
$$
 E_j=\frac{(1-l-jz)_+^{j-1}}
       {j!(j-1)!\, z^{j-1}(1-h-(j-1)z)},\qquad j=4,5 .
$$

## 3. Certified arithmetic

Start each of the eight ranges at its left endpoint. Repeatedly take the next endpoint to be the smaller of the range end and the current endpoint plus $1/4000$. The resulting **319** strips are fixed independently of $x$. The following numbers use [credit.py](credit.py), [credit.json](credit.json) with $.72391<a_*$ and outward bounds on the logarithms.

| Term in units $H$ | Bound |
| --- | ---: |
| All survivors (7), lower | 14.787767215621 |
| Two-prime cofactor loss, upper | 1.524479443681 |
| Three-prime cofactor loss, upper | 3.811763543615 |
| Four-prime cofactor loss, upper | 1.298447508647 |
| Five-prime cofactor loss, upper | 0.000306323434 |

Subtracting the losses gives a lower above $8.1527$, proving (6). [Credit.lean](Credit.lean) checks selected finite implications with rational variables, including a coarser rounded ledger. No comparison with an independent random model is used.
