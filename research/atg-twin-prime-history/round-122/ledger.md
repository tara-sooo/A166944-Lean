# Comparison on the two actual orientations

Use the [definitions of $R$, $B$ and $Z$](correction.md). Sums include both orientations except single-count $Q$ and $N_2$. Write $\mathcal D$ for squarefree $m$ with every prime above $x^{1/3650}$. The unchanged R121 sum is
$$
 R_J=\sum_{\mathcal D,\ \Omega(m)\le J} B(m)(A(y)-P(y)).
$$
Use $C_J,G_J$ from [signs §4](signs.md). In particular $C_J$ has different coefficients from $R_J$.

## 1. The R121 comparison

Let $D_{3,A}$ be the sum of $B(m)A(y)$ on $\mathcal D$ at degree three with at most one prime above $x^{.48}$. This is the nonnegative three-factor part of R121's $T_{34}$. Write
$$
   V_{4:J,A}=\sum_{\mathcal D,\ 4\le\Omega(m)\le J} Z_A(m) A(y).
$$
Every semiprime $m$ has $Z_A\ge0$. On the indicated triples $Z_A\ge B$ by (5), and on two-large-prime triples $Z_A\ge0$. Consequently
$$
       \limsup\frac{D_{3,A}+V_{4:34,A}}{H}\le .006160246494 .     \tag{11}
$$
The numerator is at most the $Z_A A$ sum on $\mathcal D$ through degree 34. The full rough sum costs [the band allowance (4)](correction.md), while its missing tail costs [the correction bound](tail.md). The upper is rounded once at the end. Thus a large $D_{3,A}$ forces a negative marked sum at degrees 4–34. This does not bound the original higher-degree $B A$ by that marked sum.

## 2. Complete signed accounting

Let $Z_J$ be the sum of $Z(m,y)$ on $\mathcal D$ through degree $J$. By definition
$$
 R_J-Z_J=C_J-G_J,\quad G_J\ge0,\qquad
 R-C_J+G_J=(R-R_J)+Z_J .                                     \tag{12}
$$
For $Z_J$ use the full rough sum minus the high-degree tail. For $R-R_J$ use the original small-factor and Fourier estimates. Bounds on limsups of absolute values, in units $H$, are

| Quantity | $J=34$ | $J=35$ |
| --- | ---: | ---: |
| Original small-factor signed sum | 0.000482467594 | 0.000482467594 |
| Repeated primes after rough restriction | 0 | 0 |
| Original high-degree tail | 0.000120992452 | 0.000028753111 |
| Whole rough correction | $<10^{-22}$ | $<10^{-22}$ |
| Correction high-degree tail | 0.006160246494 | 0.001485018260 |
| Combined $\lvert R-C_J+G_J\rvert/H$ | **0.006763706539** | **0.001996238964** |

The joint figures use exact fractions before rounding. In particular $\limsup (R-C_J)/H\le e_J$ for the last row $e_J$. This is one-sided after dropping $G_J$. The R121 cost $1/128$ does not enter because (5) handles prime-partner triples too.

## 3. Sufficient tests and the remaining gap

Let $N_2$ count $n$ in this slab with $n,n+2$ prime. Let $Q_{PP}$ and $Q_{AA}$ be the single-count sums with both logarithms as in [R121 (12)](../round-121/ledger.md). With $M=H/L$ and $\beta=2(1-\log(33/16))>.552162321546$,
$$
 2 N_2/M\ \ge\ Q_{PP}/H
    =\beta+Q_{AA}/H-R/H+o(1).
$$
Inserting (12) gives a lower of $\beta-e_J-(C_J-G_J-Q_{AA})/H-o(1)$. Each separate condition on an unbounded sequence suffices.

| Unproved hypothesis | Lower on that sequence for sufficiently large $x$ |
| --- | --- |
| $C_{34}\le .54H$ | $N_2\ge .0025 M$ |
| $C_{35}\le .54H$ | $N_2\ge .005 M$ |

Both implications still work with $C_J-G_J-Q_{AA}$ in place of $C_J$. The [symmetric estimate](symmetric.md) gives an upper below $5.23$ for the old $R_{34}/H$. It cannot directly upper bound $C_{34}/H$ because of the sign of $G_{34}$.

If there were only finitely many twins, the identity would force $\liminf C_{34}/H>.54539$ and $\liminf C_{35}/H>.55016$. These are conditional consequences. The missing upper is open. A concrete difficulty is the [four-factor triangle (7)](signs.md), adverse on both partner types. Possible compensating terms include $G_J$, $Q_{AA}$ and the two signs at degree five and above.

[Ledger.lean](Ledger.lean) checks finite implications with rational inputs. [budget.json](budget.json) records the allowances. Prime distribution, sieve and integral estimates are paper arguments.
