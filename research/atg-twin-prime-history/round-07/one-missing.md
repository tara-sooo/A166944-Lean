# Deleting exactly the last residual trace

This paper construction uses [the same cluster estimate](multiplicity.md#5-uniform-transfer-into-the-short-list-of-slopes) twice. The fraction counted **before** reduction to the envelope will be $c/b$, where $b,c$ are themselves primes. This distinguishes the construction from [Round 06](../round-06/truncation.md), which keeps the full profiles equal and deletes more orders.

## Statement

Let $Q=6^n$, $h=Q^2$, $B=2^h$. For a fixed list of $r\ge5$ upper primes set $\alpha=1/(r-2)$. For all sufficiently large $n$ and every $X$ with $\log X\ge C_*h^2$ for a sufficiently large absolute $C_*$, there are at least

$$
 B\exp(-C_r h^\alpha)
$$

**distinct reduced ratios** $c/b$ of neighbours $P+2=ab$, $T+2=ac$ of actual primes $X<P<T\le2X$, both $5\bmod6$. They have the following properties.

* $a>1$, $b<c$ are nonterminal primes, $B/2<b<c\le B$, $Q\mid(c-b)$ and $Q(c-b)\le b$.
* $d(P)=d(T)$ and $m=d(P)-d(a)\ge h^\alpha$. Their traces agree through order $m-1$ and differ at $m$.
* All these pairs have **one common** reduced envelope quotient $M(T)/M(P)=s/r_0>1$. It satisfies the two contacts and $s\le\exp(O_r(h^\alpha))$. In each pair,
  $$
  \frac cb-\frac{s}{r_0}=\frac{2(s-r_0)}{b r_0}>0,\qquad
  v_\ell(c-b)=v_\ell(s-r_0)\quad(\ell=2,3).
  \tag{10}
  $$

In particular a count of raw ratios with one order missing can exceed every fixed power of $h$, using just the 102 verified colours for the **varying factors**. There is no restriction on the colours inside the shared factors. We do not claim equal profiles within each pair. Indeed the common envelope quotient differs from 1.

## Proof

Fix $k_2$ from Radomskii for at least two prime values. In the [first construction](multiplicity.md#5-uniform-transfer-into-the-short-list-of-slopes), use $m_0=k_2+1$ and the fixed-list version of (4). For each successful parameter choose any $k_2+1$ prime outputs. They are among a fixed total of $k$ forms and have relative spread at most $1/(2Q)$ before subtracting 2. In particular any such primes $b<c$ meet (1) and (2) there.

For that parameter write $b_*$ for the smallest chosen prime, and set $x'=\lfloor X/(300 b_*)\rfloor$. The second forms are

$$
 P_i(z)=5(6(z+10x')+1)b_i-2,\qquad x'\le z<2x'.
$$

The exceptional prime $p'_0$ for $x',k_2$ eventually exceeds 5. Since the $b_i$ are distinct primes, at most one slope $30b_i$ can be divisible by $p'_0$. Discard that index, or any one if there is no obstruction. This leaves exactly $k_2$ forms. The intercepts are positive, odd, nonzero modulo 3 and prime to $5b_i$. Each slope and each intercept divided by $x'$ are $O(B)$, whereas $\log x'\ge\log X-O(h)$. Choose $C_*$ with $c_0\sqrt{C_*/2}>2\log 2$, where $c_0$ is the slope constant in the theorem. Then both bounds lie below $\exp(c_0\sqrt{\log x'})$ for large $n$. The smallest unshifted product is at least $(1.1-o(1))X$ and the largest at most $(1.2+o(1))X$ since $b_i/b_*=1+O(1/Q)$. All outputs are $5\bmod6$.

There are two prime outputs. Pick any such pair and call the corresponding inner primes $b<c$. The common multiplier $a=5(6(z+10x')+1)$ exceeds 1, and $b,c$ are coprime, so this is exactly the gcd of the new neighbours. The outer roots are nonterminal. Pigeonhole the two inner indices **after** this second selection. A proportion at least $1/\binom{k}{2}$ of the successful first parameters give one fixed pair of indices. Hence $(c+2)/(b+2)=s/r_0$ in lowest terms is the same power of the same initial fraction throughout. Its numerator is at most $e^{KH}$ in the notation there. Distinct parameters give distinct $b$, and the raw ratios are reduced. This proves the claimed count.

Write $b+2=gr_0$, $c+2=gs$. Then $c-b=g(s-r_0)$ and $cr_0-bs=2(s-r_0)$. The multiplier $g$ is prime to 6. Both $s,r_0$ are products of upper primes with the same degree, so the normalised polynomials have the exact form

$$
 G_b=G_g-2t^m/M(b),\qquad G_c=G_g-2t^m/M(c).
$$

Here $M(b)=M(g)r_0$, $M(c)=M(g)s$, $d(b)=d(c)=m$. Both outer closures occur at degree $m+d(a)>m$. The common additive trace contribution from $a$ cancels. Thus

$$
 F_m(P)-F_m(T)=2m\left(\frac1{M(b)}-\frac1{M(c)}\right)>0
$$

and the earlier differences vanish. Multiplication by $M(a)$ cancels in $M(T)/M(P)$, proving (10). In particular the raw and envelope blocks of [Round 06](../round-06/comparison.md#3-a-tensor-determined-by-the-prime-window) have identical finite-place prices at 2 and 3, even at every positive parameter. The extra factor $g$ can be seen at other places.

## Explicit nested example

Reuse [Pair216](../round-06/Pair216.lean) with
$b=1206323$, $c=1211723$, $g=25$, $r_0=48253$, $s=48469$. Taking $a=83$ gives

$$
 P=100124807,\qquad T=100573007.
$$

Here $83+2=5\cdot17$ and the common leaves have labels 7 and 19. The six labels are $(7,19,7,7,73,661)$ and $(7,19,7,7,19,2551)$. The reduced gap is $5400=25\cdot216$. The residual order is 4. The trace differences are $0,0,0,8\cdot216/(49\cdot48253\cdot48469)$ through this order. [Lift216.lean](Lift216.lean) checks primality, histories, integer identities, and the two cleared six-dimensional matrices. The example illustrates the mechanism at a finite size, outside the large-$X$ range of the proof.
