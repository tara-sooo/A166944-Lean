# What remains outside the family

Use [the R120 identity in R121 notation](../round-121/ledger.md). The count $N_2$ is for $x/2\le n\le x-2$ with $n,n+2$ both prime. The two-log sums $Q_{GG}$ for $G=P,A$ count each physical pair once with weight $G(n)G(n+2)(\log n+\log(n+2))$. The sum $R=\sum B(m)(A(y)-P(y))$ uses both orientations. Then
$$
 \frac{2N_2}{M}\ge\frac{Q_{PP}}H
 =\beta+\frac{Q_{AA}-R}H+o(1),\qquad
 \beta=2(1-\log(33/16))>.552162321546 .                        \tag{14}
$$

## 1. Two comparisons with the unchanged $R$

Take $U=W'$ from [the pair correction](pinned-signs.md) or $U=W''$ from [the triple correction](transfer.md). For each choice write
$$
 O_J(U)=\sum_{\mathcal D\setminus\mathcal P,\ \Omega(m)\le J}U(m,y)-Q_{AA},
 \qquad I=-\sum_{\mathcal P}W'(m,y).
$$
Both choices coincide on $\mathcal P$. All degrees there are at most six. Retain **all signs** outside, including the low degrees. For $J\ge6$ put
$$
 \epsilon_J(U)= R-\sum_{\mathcal D,\ \Omega(m)\le J}U.
$$
The absolute limsup bound $e_J(U)$ on $|\epsilon_J(U)|/H$ uses the following estimates.

* [The product cutoff](product-cut.md) costs less than $2.183\cdot10^{-21}$ in units $H$ up to the pair correction and less than $2\cdot10^{-17}$ including the triple correction. The whole sums of the corrections before restricting to $\mathcal D$ are $o(H)$ by the constant terms of their respective short-divisibility estimates. Removing repeated primes on the rough part costs $o(H)$.
* With $h=6.018$ and the series $\mathcal T$ of [R123 (3)](../round-123/bounds.md), the tail for $W'$ costs
$$
 2\mathcal T(J)+2h\mathcal T(J-1)
      +5\big(h\mathcal T(J-1)+h^2\mathcal T(J-2)\big).
$$
  For $W''$ add $36(h^2\mathcal T(J-2)/2+h^3\mathcal T(J-3)/3)$ by [the triple tail calculation](transfer.md).

| $J$ | $e_J(W')$ | $e_J(W'')$ |
| ---: | ---: | ---: |
| 37 | .003984404637 | .248279421890 |
| 38 | .000933157822 | .058660031172 |
| 39 | .000218096226 | .013737741724 |
| 40 | .000051248892 | .003211064266 |
| 41 | .000012192888 | .000754714485 |
| 42 | .000002952094 | .000179616274 |

See [pin_budget.json](pin_budget.json). For the **uncorrected** $R_{34}$ the same change gives $\limsup |R-R_{34}|/H\le.000088208436$. Together with [R123 §3](../round-123/response.md) this gives $\limsup R_{34}/H\le3.380205962480$. That last upper uses $Q_{PP}\ge0$ and cannot give the strict sign gain required in (14).

## 2. Keeping the favorable part of the same sum

Set
$$
 I_0=-\sum_{\mathcal P,\ \Omega(m)\le4,\ P(y)=1}W'
     -\sum_{\mathcal P,\ \Omega(m)\ge5}\min(0,W)\ \ge0 .
$$
By [(1)](pinned-signs.md) and [(6)](moments.md), for all sufficiently large slabs,
$$
 I\ge I_0+K-C_5-C_6\ \ge\
 I_0+\max\{5.147H,\ K-3.816477H,\ .574 K\}.                    \tag{15}
$$
The comparisons in (15) use strict numerical slack. They give distinct choices of how much actual favorable mass to retain. By definition,
$$
 \frac{Q_{PP}}H=\beta-\frac{O_J(U)}H+\frac{I}H
                             -\frac{\epsilon_J(U)}H+o(1).       \tag{16}
$$
This is why a bound on the same family at degrees five and six is useful. A lower for $K$ alone leaves the increases from the negative pair marks unaccounted for.

## 3. Conditional tests and the missing estimate

On an unbounded sequence of slabs suppose, for one of the choices in the table below, that
$$
 O_J(U)-I_0\le
   \max\{5.68H,\ K-3.284H,\ .574 K+.533H\}.                     \tag{17}
$$
A simpler, stronger test is just $O_J(U)\le5.68H$. Either test gives $O_J(U)-I\le.533H$ by (15). Thus $2N_2/M\ge\beta-.533-e_J(U)-o(1)$, with the following consequences on sufficiently large members of the chosen sequence.

| Summand | Last degree $J$ | Consequent lower for $N_2$ |
| --- | ---: | ---: |
| $W'$ | 38 or 39 | $.009 M$ |
| $W''$ | 40 | $.0079 M$ |
| $W''$ | 41 | $.009 M$ |

**No upper in (17) has been proved.** In particular the numerical size of $5.68$ gives no evidence that dropping $I_0$ or surplus $K$ is affordable. The thresholds for the two summands apply to different outside sums. If twins were finite, (16) would require $O_J(U)-I=(\beta+o(1))H-\epsilon_J(U)$. Neither the small comparison error nor the lower for $I$ rules this out.

An additional check on the direction of the signs follows from [R123 (9)–(10)](../round-123/ledger.md). In that notation $K_4\ge K$ and $\limsup Q_{PP}/H\le8$. Hence for $J=38,39$ the old restricted sum satisfies
$$
       \liminf (S_J-Q_{AA})/H
       \ \ge\ \beta+8.963483769079-8-e_J(W')>1.514 .
$$
So deletion of all the favorable low rows is even further from the old $.54$ test. The lower applies specifically to $S_J-Q_{AA}$.

The next direct comparison should isolate the outside rows with two small prime factors. The triple correction rules out an increase over $W$ there at degree five, but [actual six-factor examples](finite.md) show why estimating only that degree would miss a new cost. The exact signs of the six-factor correction and those on the same small factors at lower degrees are still available in (16).
