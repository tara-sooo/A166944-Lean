# Paying for the five- and six-factor terms on the same integers

## 1. The family and the comparison

Keep the [R123 coefficients](../round-123/pair-signs.md) on the two orientations $(m,y)=(n,n+2),(n+2,n)$ of $x/2\le n\le x-2$. Put $L=\log x$, $H=\Pi_2 x/L$, $M=H/L$, $\delta=1/3650$, $v=.01$, $D=x^{.48}$. Write $P(y)$ for the prime indicator. On a product of two distinct primes with smaller prime $s$, $A(y)$ is zero for $s\le x^v$, $\log s/\log y$ for $x^v<s\le D$, and 1 for $s>D$. Elsewhere it is zero.

On $\mathcal D$ require $m$ squarefree with all prime factors above $x^\delta$. Recall
$$
 \begin{aligned}
 B&=1_{\Omega(m)\ge3,\ P^+(m)\le x^{.52}}
       \sum_{d\ell k=m,\ d>D,\ \ell>x^v}\mu(d)\Lambda(\ell),\\
 Z_q&=\sum_{d\mid m/q,\ qd\le D}\mu(d),\quad
 Z_A=L\sum_q Z_q,\quad Z_P=\sum_{q>x^v,\ m/q>D^2}(\log q)Z_q,\\
 W&=(B-Z_A)A(y)+(-B-Z_P)P(y),\\
 W'&=W-Y,\qquad Y=Y_A A(y)+Y_P P(y).
 \end{aligned}
$$
Both singleton sums run over prime factors $q\le x^{1/3}$. In $Y_i/L$ sum $\lambda_i V_Q$ over unordered pairs of prime factors with $Q$ their product and $V_Q=\sum_{d\mid m/Q,\ Qd\le x^\rho}\mu(d)$.

| $\log Q/L$ | $\rho$ | $\lambda_A$ | $\lambda_P$ |
| --- | ---: | ---: | ---: |
| $(0,.20]$ | .48 | 5/2 | 1 |
| $(.20,.46]$ | .48 | 4 | 1 |
| $(.46,.48]$ | .49 | 1 | 0 |

All unlisted weights vanish. For the [R123 family](../round-123/credit.md) $\mathcal P\subset\mathcal D$ fix the smallest prime $r$ of $m$, $t=\log r/L\in(\delta,.08]$. Require every prime factor of $m/r$ to be at least $x^z$.

| Right endpoint of the interval of $t$ | .01 | .02 | .03 | .04 | .05 | .06 | .07 | .08 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| $z$ | .195 | .190 | .185 | .185 | .180 | .175 | .170 | .170 |

The intervals are open on the left. There is only one possible $r$ and at most five cofactor primes. Define
$$
 K=-\sum_{\mathcal P,\ \Omega(m)\le4,\ A(y)>0}W',\qquad
 C_j=\sum_{\mathcal P,\ \Omega(m)=j}\max(0,W',-Y)\quad (j=5,6).
$$
$K$ uses only the semiprime partner. Both $C_j$ include both partners. For each row
$$
 W'=\min(0,W)+\max(W',-Y).
$$
Thus a single maximum pays both for a positive corrected value and for an increase over a negative old value. By the R123 signs up to degree four,
$$
 \sum_{\mathcal P} W'\ \le\ -K+C_5+C_6
   +\sum_{\mathcal P,\ \Omega(m)\le4,\ P(y)=1}W'
   +\sum_{\mathcal P,\ \Omega(m)\ge5}\min(0,W).                 \tag{1}
$$
The last two sums are nonpositive and can be kept. This note bounds the two maxima pointwise. [The integrals](moments.md) give a lower for $K-C_5-C_6$.

## 2. Five factors, four cofactor vertices

Use log coordinates in units $L$, with $\sigma=\log m/L\in(.99,1]$ for all sufficiently large $x$. Write $a<b<c<d$ for the four cofactor coordinates. The table gives $d\le1-t-3z\le.45$. Every cofactor triple exceeds $.49$ and every four-slot product exceeds $x^{.49}$. In particular the gate on $B$ is open. On the four vertices put
$$
 F=\{ij:t+i+j\le.48\},\quad G=\{ij:i+j\le.48<t+i+j\},
 \qquad f=|F|,\quad g=|G|.
$$
Here $ij$ denotes an unordered edge. A member of $F$ bars the opposite edge from $F\cup G$, since the total exceeds $.99$. The six edges group into three opposite pairs, hence $2f+g\le6$. Set
$$
 \tau=t\,1_{t>v},\qquad \theta=1_{\sigma-t>.96},\qquad
 b_0(t)=\begin{cases}2.5&t\le.04,\\2.01&t>.04.\end{cases}
$$
We claim
$$
 \frac{\max(0,W',-Y)}{L}
 \ \le\ (A(y)+P(y))\left[
 b_0\binom f2+(8-3b_0)1_{f=3}+4\,1_{t+d>.46}\right].           \tag{2}
$$

### All four pairs involving the pin in the lower range

Suppose $t+d\le.46$. With $f_i,g_i$ the incident counts, direct expansion gives
$$
 \begin{aligned}
 Z_r&=f-3,& Z_i&=-g_i\quad\text{when eligible},\\
 Z_A/L&=f-3-2g,& Z_P/L&=\theta\tau(f-3),\\
 B/L&=\tau(3-f)-\sum_{ij\in G}s_{ij},&
 s_{ij}&=\sigma-i-j-(t-\tau).
 \end{aligned}                                               \tag{3}
$$
Indeed $Z_r$ counts the empty set, four singletons with minus signs and $f$ pairs. At vertex $i$ the pin cancels the empty set, leaving $-(f_i+g_i)+f_i$. Every endpoint of $G$ is at most $.48-z\le.31$, hence is eligible on $A$. No cofactor slot passes the extra test for $P$. In the high subset sum at $r$ there are $6-f-g$ long pairs, four long triples and one quadruple, giving $3-f-g$. At $i$ there are $3-(f-f_i)-(g-g_i)$ long pairs, $4-(f-f_i)$ long triples and one quadruple, giving $-g+g_i$. Summing with the log weights proves (3).

A pair joining $r$ to $i$ gives $V_Q=1-f_i$. If $t+i\le.20$ then the least other cofactor coordinate is at most $(1-t-i)/3$, so $f_i\ge1$. Raising $5/2$ to 4 on such a pair only lowers the estimate for $Y_A$. Cofactor pairs in $F$ give zero and the only remaining payments are on $G$. Denote them by $(A_{ij},P_{ij})$ in units $L$. They equal $(4,1)$ for $i+j\le.46$ and $(1_{t+i+j>.49},0)$ otherwise. In particular
$$
 Y_A/L\ge 4(4-2f)+\sum_G A_{ij},\qquad
 Y_P/L=4-2f+\sum_G P_{ij}.
$$
Write $W'/L=w'_A A(y)+w'_P P(y)$. Then
$$
 \begin{aligned}
 w'_A &\le 7f-13+\tau(3-f)+\sum_G(2-s_{ij}-A_{ij}),\\
 w'_P &=2f-4-(1-\theta)\tau(3-f)+\sum_G(s_{ij}-P_{ij}).
 \end{aligned}                                               \tag{4}
$$
On $G$ we have $.50<s_{ij}\le.60$. The first summand inside the $G$ sum in (4), including the payment, is at most $1.50-\tau$. Indeed a zero payment requires $t+i+j\le.49$ so $s_{ij}>.50+\tau$. A positive payment gives the stronger upper $.50$. All $A$ payments on $G$ are positive if $t>.03$.

* If $f=0$ or $f=1$ with $g\le3$, both coefficients are nonpositive by (4).
* For $f=1,g=4$, the edges of $G$ comprise two opposite pairs. Even one such pair forces $\sigma-t\le.96$, so $t>.03$, $\theta=0$ and $\tau=t$. The sum of the four $s_{ij}$ is $2(\sigma+t)$ and the $A$ payments total at least 4. This gives $w'_A\le-2-2\sigma$ and $w'_P\le2\sigma-2$.
* For $f=2,g\le1$ the bounds are $1+\tau+(1.50-\tau)$ and $.60$. When $t>.04$ the first bound improves to $1+\tau+.50$.
* For $f=2,g=2$ the remaining opposite pair gives $\sum_G s_{ij}=\sigma+t$, $\theta=0$ and at least two units paid on $A$. Thus $w'_A\le3-\sigma<2.01$ and $w'_P\le\sigma$.
* For $f=3$ we have $g=0$ and the bounds are 8 and 2.

The two lower estimates for $Y_i$ cover the extra $-Y$ test in all five cases. In particular $-Y_i\le0$ for $f\le2$.

### The pair with the largest slot exceeds the lower range

If $t+d>.46$ then $a+b+c<.54$, $d>.38$ and $F$ is the triangle on $a,b,c$ since $t+b+c<.08+.54-.17<.48$. We have $g=0$. For $t+d\le.48$ the coefficients in (3) are zero and the pair with $d$ has nonnegative payment. If $t+d>.48$, expansion instead gives $B/L=a+b+c$, $Z_A/L=1$, $Z_P\ge0$. In fact each of $a,b,c$ gains the long pair with $r,d$ in its high test, $Z_r$ increases by one and $d$ is ineligible. In both cases each of the three pin pairs on the triangle gives $V_Q=-1$, so $Y_A/L\ge-12$ and $Y_P/L\ge-3$. This proves (2).

## 3. Six factors

On the five cofactor vertices every pair sum is at most $1-t-3z\le.45$, every cofactor triple is above $.49$, and every pin pair sum is at most $1-4z\le.32$. All six singleton slots are eligible on $A$. Define $F,G$ as before so $f+g=10$. The high subset coefficient at the pin is $-10+5-1=-6$. At vertex $i$ it is $-4-(g-g_i)+5-1=-g+g_i$. The singleton sums are $Z_r=f-4$ and $Z_i=-g_i$. We get
$$
 \begin{aligned}
 B/L&=-6\tau-\sum_{ij\in G}(\sigma-t-i-j),\\
 Z_A/L&=6-3g,\qquad Z_P/L\ge-.32,\\
 Y_P/L&=5-2f+g=-15+3g,\qquad Y_A/L\ge-60+4g .
 \end{aligned}
$$
Only $r$ can contribute to $Z_P$. Each pin pair has $V_Q=1-f_i\ge-3$ and each cofactor pair in $G$ pays $(4,1)$. With $-.48-g\le B/L\le0$ this proves
$$
                    \max(0,W',-Y)\le60L(A(y)+P(y)).            \tag{5}
$$

[Pin.lean](Pin.lean) checks finite coordinate inequalities after scaling by 100 and [geometry.py](geometry.py) checks all edge labels. The conversion from divisor sums and the application to real log coordinates are paper arguments. [Actual examples](finite.md) attain 8 and 2 in the regular triangle case and $-Y_A/L=60$ at degree six.
