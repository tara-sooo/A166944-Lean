# The fixed five-place valuation on real rough Chen rows

Paper argument, not part of the finite Lean check. Use the fixed
multiplicative map $\Gamma(q)=qD(q)$ on the actual primes coprime to 6
and $D(q)=q-2e(q)$, as in R14. Put
$$
 h_j(n)=v_5(\Gamma^j(n)),\qquad
 L=\log X,\quad H=\log L,\quad c=\sum_{b\ge1}\frac1{\varphi(5^b)}
       =\frac5{16}.
$$
These are nonnegative completely additive functions on the unit
semigroup. We examine the actual false rough Chen rows
$$
 \mathcal C_X=\{(p,r,s):p,r,s\text{ prime},\
 p=rs-2\asymp X,\ p\equiv5\ (6),\ r,s\ge X^\eta\},
$$
with fixed $\eta>0$, and with either a convention ordering $r,s$
or at most two copies. We do not assume that the unconditional
Chen supply consists entirely of false rows. If twins are finite,
the known rough Chen lower does supply
$\#\mathcal C_X\gg_\eta X/L^2$ on its stated scales.

The actual statistic in question is
$$
 V(p,r,s)=h_3(p)+h_3(r)+h_3(s)
         =\sum_{q\in\{r,s\}\text{ with multiplicity}}
               (h_1(q)+h_2(q)+h_3(q)).
\tag{1}
$$
The identity follows from
$h_{j+1}(p)=h_j(p)+h_j(D(p))$ and $h_0(p)=h_0(r)=h_0(s)=0$
for large rough arms. In particular $h_1(p)=0$,
$h_2(p)=h_1(r)+h_1(s)$, and then (1). No independently sampled
fake arms appear.

We prove the all-prime moment estimates
$$
 \begin{aligned}
  \mathbf E_{p\asymp X}h_1(p)&=c+o(1),&
  \mathbf E h_1(p)^2&\ll1,\\
  \mathbf E h_2(p)&=cH+O(1),&
  \mathbf E(h_2(p)-cH)^2&\ll H,\\
  \mathbf E h_3(p)&=\tfrac c2 H^2+O(H),&
  \mathbf E(h_3(p)-\tfrac c2 H^2)^2&\ll H^3 .
 \end{aligned}\tag{2}
$$
Here the averages are on the actual primes in $(X,2X]$.
Consequently
$$
 \sum_{\mathcal C_X}(V-cH^2)^2\ll_\eta XH^3/L^2.
\tag{3}
$$
There is also an absolute, much stronger bound far below this
mean: for any fixed $C>0$ and fixed $0<a<1/2$,
$$
 \#\{(p,r,s)\in\mathcal C_X:V(p,r,s)\le CH\}
       \ll_{\eta,C,a}\frac{X H^{O_{C,a}(1)}}{L^{4-2a}}
       =o(X/L^3).
\tag{4}
$$

## 1. Prime moments and small child powers

For a true prime $p>5$, $h_1(p)=v_5(D(p))$.
In each of the two signs the condition $5^b\mid D(p)$ is
one admissible residue class modulo $6\cdot5^b$. The two signs
combined have density $1/\varphi(5^b)$ among primes.
For $t=1,2$ expand $h_1^t$ into
$\sum_{b\ge1}(b^t-(b-1)^t)1_{5^b\mid D(p)}$.
Use Siegel--Walfisz for $5^b\le L^A$ with $A$ a sufficiently
large fixed constant, Brun--Titchmarsh up to $X^{1/2}$, and
trivial progression counting beyond that cutoff. This gives
the first line of (2), with power-log accuracy in its mean,
and by partial summation
$$
 \sum_{q\le Z}\frac{h_1(q)}q=c\log\log Z+O(1),\qquad
 \sum_{q\le Z}\frac{h_1(q)^2}q\ll1+\log\log Z .
\tag{5}
$$
The label 5 itself is only one fixed term.

For all fixed $j\le3$, $h_j(n)\ll_j\log n$ on units $n>1$:
at a prime $\Gamma(q)\le q^3$ and iterating preserves this
power bound by complete multiplicativity. Thus all weights
used below have fixed power-log upper bounds.

Let $F=h_1$ or $h_2$, choose a sufficiently small fixed
$0<\theta<1/8$, and form the **actual** truncated child sum
$$
 S_F(p)=\sum_{\substack{q^b\mid D(p)\\q^b\le X^\theta}}F(q)
$$
over prime powers (so repeated factors are counted properly).
Bombieri--Vinogradov, with bounded-by-$O(L)$ coefficient
weights, gives uniformly for these fixed functions
$$
 \begin{split}
  \mathbf E S_F&=\sum_{q^b\le X^\theta} F(q)/\varphi(q^b)+o(1)
     =\sum_{q\le X^\theta}F(q)/q+O(1),\\
  \operatorname{Var}(S_F)&\ll
          \sum_{q\le X^\theta}F(q)^2/q+o(1).
 \end{split}\tag{6}
$$
To check the variance explicitly, distinct primes $q,r$ give the
joint unit CRT classes modulo $6q^br^d$ for each fixed sign,
and exactly the product of the first-density coefficients.
Every such modulus occurs at most twice in the ordered pair
expansion. Same-prime terms use the modulus $6q^{\max(b,d)}$;
the sum of $1/\varphi(q^{\max(b,d)})$ over $b,d\ge1$ is
$O(1/q)$. Their multiplicity in the BV errors is $O(L)$,
and all moduli are at most $6X^{2\theta}$, so the errors
can be made $O_A(L^{-A})$ for any fixed required $A$.
No probabilistic independence is assumed.

We may discard a negligible exceptional set having some power
$q^b\mid D(p)$ with $b\ge2$ and $q^b>X^\theta$. By trivial
progression counts its size is at most
$$
 O\left(X\sum_{q^b>X^\theta,b\ge2}q^{-b}
                     +X^{1/2}L\right)
       \ll X^{1-\theta/4}+X^{1/2}L.
$$
The bound uses $q^{-b}\le X^{-\theta/4}q^{-3b/4}$ on the
indicated tail. Even if weighted with any fixed power of
$h_j(p)\ll_j L$, this is negligible. The same observation
applies on smaller dyads below when the threshold is a fixed
positive power of their scale.

Thus to complete (2) it suffices to bound the moments over
actual large children $q>X^\theta$ of the real shifted prime,
namely
$$
 \sum_{X<p\le2X}\sum_{\substack{q\mid D(p)\\q>X^\theta}}h_j(q)^t
       \ll_\theta (X/L)H^{(j-1)t},
       \qquad j=1,2,\quad t=1,2.
\tag{7}
$$
Each root has at most $O_\theta(1)$ such child factors. After
the negligible high-power removal this is also a moment bound
for their total contribution, by Cauchy for $t=2$.

## 2. Weighted two-prime rows, proving (7) for $j=1$

For any such incidence write $p=Aq+2e(p)$, $q\asymp Y=X/A$.
Then $Y\gg X^\theta$, and $A\ll X^{1-\theta}$.
Both forms $q,Aq+2e(p)$ are actual primes.
If $A=1$, they are true twins, and $h_j(q)=0$ for $j\le3$
when $q$ is large, by the finite twin identity. Hence it is
enough to take $A\ge5$.

Write $\mathfrak S(v)=\prod_{\ell\mid v}(1+C_0/\ell)$ with a
sufficient absolute $C_0$; throughout, harmless changes in this
fixed constant are allowed. Its fixed moments have bounded
ordinary means by the positive squarefree-divisor expansion.
In particular
$$
 \sum_{A\le X}\mathfrak S(A)/A\ll L,\qquad
 \sum_{5\le A\le X}\mathfrak S(A)\mathfrak S(A\pm1)/A\ll L,
\tag{8}
$$
using Cauchy and partial summation for the latter.

Fix the sign of $q$ and expand $h_1(q)^t$ using the powers
$5^b\mid D(q)$ as above. For $5^b\le Y^{\nu_0}$, with
$\nu_0>0$ sufficiently small fixed, sieve the two prime forms
on the resulting progression in an interval of length
$\asymp Y/5^b$. Their determinant and leading coefficients
have exceptional prime divisors only among $2,5$ and the
divisors of $A$. The resulting count is
$O_\theta(Y\mathfrak S(A)/(5^b L^2))$.
The series of coefficients $(b^t-(b-1)^t)/5^b$ converges.
For larger $5^b$ use trivial progression counts, giving
$O(Y^{1-\nu_0}L^t+L^t)$ in total for each $A$.
When summed over $A\ll X^{1-\theta}$ this costs
$O(X^{1-\theta\nu_0}L^t+X^{1-\theta}L^t)$, negligible.
The retained weighted upper bound is
$O_\theta(Y\mathfrak S(A)/L^2)$, and (8) gives (7) for $j=1$.
This argument keeps the actual parent prime condition.

From (5)--(7) and $h_2=h_1+S_{h_1}+\text{large/high-power
child terms}$, the large-child first and second moments are
$O(1)$, and the small-child mean and variance are $cH+O(1)$
and $O(H)$. This proves the middle line of (2) and, by
partial summation,
$$
 \sum_{q\le Z}h_2(q)/q=\tfrac c2(\log\log Z)^2+O(1+\log\log Z),
 \qquad
 \sum_{q\le Z}h_2(q)^2/q\ll1+(\log\log Z)^3.
\tag{9}
$$

## 3. An additional real level, proving (7) for $j=2$

Keep $p=Aq+2e(p)$ and $q\asymp Y$ as before. For $t=1,2$ it
suffices to estimate separately the $t$-th power of $h_1(q)$
(already done) and that of $\sum_{r^b\mid D(q)}h_1(r)$.
Use a small fixed $0<\delta_1<1/16$ at the scale $Y$.

For powers $r^b\le Y^{\delta_1}$ expand the first or second
power of the sum. Each term is the restriction that $q$
lie in the appropriate residue modulo a prime power or a product
of two prime powers, in either case a modulus $d\le Y^{2\delta_1}$
having at most two distinct prime factors. Same-prime terms
instead use the larger power. Fixing the sign of $q$, upper-sieve
both true prime forms in the interval on this progression.
Their singular correction is $O(\mathfrak S(A)\mathfrak S(d))$,
where $\mathfrak S(d)$ is bounded uniformly for these moduli.
Thus the count is $O_\theta(Y\mathfrak S(A)/(dL^2))$.
The sums of the $h_1(r)$ weights are bounded using (5):
the first moment costs $O(H)$ and the second $O(H^2)$
(including same-prime diagonal terms using
$\sum_{b,b'}r^{-\max(b,b')}=O(1/r)$).
This part of (7) is at most
$O(XH^t/L)$ after (8).

Large powers $r^b>Y^{\delta_1}$ with $b\ge2$ are exceptional:
the trivial bound on their possible $q$ is
$O(Y^{1-\delta_1/4}+Y^{1/2}\log Y)$ for each $A$.
The polynomial saving survives summation over
$A\ll X^{1-\theta}$ and the $O(L^t)$ weight.

For the remaining children $r>Y^{\delta_1}$ there are at most
$O_{\delta_1}(1)$ per actual $q$. Write $D(q)=Kr$.
If $K=1$ the large $q,r$ are twins, so $h_1(r)=0$.
Otherwise $K\ge5$. We now keep **three** true prime forms,
for fixed signs:
$$
 r,\qquad q=Kr+2e(q),\qquad
 p=AKr+2Ae(q)+2e(p).
$$
Their roots are distinct over $\mathbb Q$, because $A,K\ge5$.
The nonzero pair determinants and leading coefficients have
exceptional prime divisors among those of $2AK(Ae(q)+e(p))$.
In particular the only new mixed singular factor is
$\mathfrak S(A\pm1)$.

Here $r\asymp Z=Y/K$, $K\ll Y^{1-\delta_1}$, and
$\log Z\gg_{\theta,\delta_1}L$. Expand $h_1(r)^t$ by its
powers of 5, fix the sign of $r$, and use the three-form upper
sieve on each unit progression with $5^b\le Z^{\nu_0}$.
The weighted upper bound is
$$
 O_{\theta,\delta_1}
 \left(\frac{Z}{L^3}\mathfrak S(A)\mathfrak S(K)
                          \mathfrak S(A\pm1)\right),
$$
plus the trivial progression tail
$O(Z^{1-\nu_0}L^t+L^t)$.
Summing the latter over $K\ll Y^{1-\delta_1}$ and
$A\ll X^{1-\theta}$ costs
$O(X^{1-\theta\delta_1\nu_0}L^t+X^{1-\theta\delta_1}L^t)$.
The main upper bound summed over $A,K$ is $O(X/L)$ by (8)
and $\sum_{K\le X}\mathfrak S(K)/K\ll L$.
The bounded number of large children also controls the
second moment by Cauchy. This completes (7) for $j=2$.

Using (9) in (6) for $F=h_2$ gives small-part mean
$(c/2)H^2+O(H)$ and variance $O(H^3)$.
The remaining large-child second moment is $O(H^2)$ by (7),
and the old $h_2(p)$ has second moment $O(H^2)$.
This proves the last line of (2).

## 4. Transfer to the specified true Chen arms

Both arms of $\mathcal C_X$ lie in the fixed polynomial band
$[X^\eta,C_\eta X^{1-\eta}]$. In any dyad within this band
$\log\log q=H+O_\eta(1)$. Thus (2), by dyadic harmonic
summation over the band, gives
$$
 \sum_{q\text{ in band}}\frac{(h_3(q)-cH^2/2)^2}{q}
 \ll_\eta H^3,\qquad
 \sum_{q\text{ in band}}\frac{h_2(q)^2+h_1(q)^2}{q}
 \ll_\eta H^2.
$$
For a fixed genuine arm $r$, the two-prime upper sieve for
$s,rs-2$ counts $O_\eta(X/(rL^2))$ choices, because $r$ is
prime and $\log(X/r)\gg_\eta L$; its singular correction is
bounded absolutely. Weight either arm by the nonnegative
squared deviations and sum over it. Together with (1) and
Cauchy for the six terms, this proves (3).
In particular, for every fixed $\varepsilon>0$ the absolute
exception to $|V-cH^2|\le\varepsilon H^2$ is
$O_{\eta,\varepsilon}(X/(L^2H))$. We may even take
$\varepsilon=H^{-1/4}$ with exception $O_\eta(X/(L^2\sqrt H))$.

## 5. A stronger fixed-log lower-tail upper bound

Fix $C>0$, $0<a<1/2$ and set $K_0=\lfloor2C/(ca)\rfloor$.
Let $\nu>0$ be a sufficiently small **fixed** number depending
on $\eta,K_0$ (in particular $\nu\ll\eta/(K_0+1)$). Define
the deterministic candidate label set
$$
 \mathcal Q_X=\{q:\exp(L^a)\le q\le X^\nu,\ q\text{ prime},
                \ h_2(q)\ge(c/2)\log\log q\}.
$$
The middle line of (2) shows that on a dyad at height $u$
the exceptional prime proportion is $O(1/\log\log u)$.
The harmonic mass of the exceptional labels in this broad band
is $O_a(1)$ by integrating
$dt/(t\log t\log\log t)$, and hence
$$
 \sum_{q\in\mathcal Q_X}1/q=(1-a)H+O_{a,\nu}(1).
\tag{10}
$$
Each such prime label contributes at least $(ca/2)H$ to
$h_3(v)$ if it divides $D(v)$ at an actual prime $v$.
Thus a genuine prime $v$ with $h_3(v)\le CH$ has at most
$K_0$ distinct divisors from $\mathcal Q_X$ in its eligible
neighbour.

Count such low primes $v$ first in a dyad $U\asymp v$
inside the polynomial band. Choose their at most $K_0$ actual
labels, put $d$ equal to their product, and require
$v\equiv2e(v)\bmod d$ (the empty set gives $d=1$).
Sieve the prime $v$ and exclude every other label from
$\mathcal Q_X$ in $D(v)$; with either sign, the two roots
are distinct at each such label. Our choice of $\nu$
ensures $d\le X^{\nu K_0}$ is a sufficiently small power
of $U$, and that the entire $\mathcal Q_X$ still lies
within the upper-sieve range on the progression.
The product from the extra roots is $O(L^{-1+a})$ by (10).
Removing at most $K_0$ labels and fixing the CRT modulus has
bounded singular correction; the progression count is at most
$$
 O_{\eta,C,a}\bigl(U/(dL^{2-a})\bigr).
$$
The sum of $1/d$ over all these subsets, including fewer than
$K_0$ labels, is $O_{K_0}((1+H)^{K_0})$. Hence the low-prime
reciprocal mass in the entire polynomial band is
$O_{\eta,C,a}(H^{K_0}/L^{1-a})$.

Now fix a low prime $r$ in a rough Chen row. Apply the same
exception-label enumeration to $s$ in the interval
$\asymp X/r$, sieving the two actual prime forms $s,rs-2$
and excluding all other labels of $\mathcal Q_X$ at
$s-2e(s)$. The three forms have distinct roots over
$\mathbb Q$ since $r\ge X^\eta$. Non-generic local corrections
are among divisors of $6r(r\pm1)$ and the selected $d$;
the former cost at most $H^{C_1}$ for an absolute $C_1$
by the elementary prime-divisor reciprocal bound, and the
latter contain at most $K_0$ primes. The extra sieve factor
in (10) is again retained. Thus for each fixed $r$, the
number of low $s$ with both genuine prime conditions is
at most
$$
 O_{\eta,C,a}\bigl(XH^{K_0+C_1}/(rL^{3-a})\bigr).
$$
Sum over the preceding low-prime reciprocal mass of $r$.
Every row with $V\le CH$ has both $h_3(r)\le CH$
and $h_3(s)\le CH$, since all contributions are nonnegative.
This gives (4) with exponent $2K_0+C_1$; it counts actual
false rows, not an independent arm model.

## 6. Hard and soft selectors are quantitatively different

For any fixed $\lambda>0$, split the false rows into $V\le CH$
and $V>CH$ with fixed $\lambda C>1$. Equation (4) gives
$o(X/L^3)$ weight on the first set. On the second set the
weight $e^{-\lambda V}\le L^{-\lambda C}$, and the genuine
rough Chen upper count is $O_\eta(X/L^2)$ by the same fixed-arm
two-prime sieve. Hence
$$
 \sum_{\mathcal C_X} e^{-\lambda V}=o_\lambda(X/L^3).
\tag{11}
$$
This is an upper bound for the false soft selector at **fixed**
$\lambda$. It supplies no lower at that $\lambda$. Indeed
under finite twins the Chen positive supply and (3) give mean
$V=cH^2+O_\eta(H^{3/2})$, so Jensen only yields a lower of
order $(X/L^2)\exp(-c\lambda H^2+O_\eta(\lambda H^{3/2}))$,
far below $X/L^3$.

For a moving $\lambda=t/H$, $t>0$ fixed, (3) gives a
different rigorous conclusion. Under finite twins and on the
known rough Chen supply, a positive proportion of the very
same **false** rows have $V=(c+o(1))H^2$. It follows that
$$
 \sum_{\mathcal C_X} e^{-tV/H}
      \gg_{\eta,t} X L^{-2-5t/16-o(1)}.
\tag{12}
$$
For $t<16/5$, (12) is itself larger than the $X/L^3$
hard false ceiling. Therefore the fixed-$\lambda$ upper
bound (11), or the hard gate estimate, cannot be used as a
uniform moving-$\lambda$ false bound in that range. The
lower (12) is real false mass, not new twin signal.
For $t\ge16/5$, the typical lower falls at or below that
scale; the precise weighted lower tail with $V$ of order
$H^2$ has not been evaluated here. All estimates concern the
same canonical one-place valuations and actual rough Chen arms.

For the usual local-place normalisation $|m|_5=5^{-v_5(m)}$, an ATG
exponent $\lambda$ weighs this same valuation by
$5^{-\lambda V}=\exp(-\lambda(\log5)V)$. Thus the exponential
parameter in (11)--(12) is $\lambda\log5$ in that convention.
For a moving ATG exponent $\lambda=t/H$, the threshold for the
shown false mass to exceed $X/L^3$ is $t<16/(5\log5)$.
