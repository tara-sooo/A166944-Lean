# A fixed power of log for the typical true prime leaf occupation

Paper proof, using the same ordinary Bombieri--Vinogradov and fixed-dimensional
upper sieves as R02. This improves the *pointwise-in-density* lower bound of
R02, PRIME-RELATION-HEIGHT-WITNESSES (55), from each fixed power of
$\log\log X$ to a fixed positive power of $\log X$. It works without assuming
finitely many twin primes, and does not produce a new terminal.

For $p\ge5$ a prime let $e(p)\in\{\pm1\}$ represent its residue modulo 6 and
$D(p)=p-2e(p)$. Fix one genuine twin pair $j$. Use its actual nonnegative
completely additive leaf coordinate $f_j$. In particular
$f_j(p)=f_j(D(p))$ on all prime roots, where the right-hand side is defined
multiplicatively on the actual prime children. We prove:

* There is a constant $c_j>0$ such that, for all sufficiently large $X$,
  $$
  \#\{5\le p\le X:f_j(p)<c_j(\log p)^{1/6}\}
       \le\tfrac14\,\#\{5\le p\le X\}.
  \tag{1}
  $$
  All indices in counts over $p$ are true primes.
* For any fixed $0<\alpha<1/6$ and any fixed
  $0<\eta<\tfrac34(1-6\alpha)$,
  $$
  \boxed{\quad
  \#\{5\le p\le X:f_j(p)<c_j(\log p)^\alpha\}
       \ll_{j,\alpha,\eta}\frac{X}{(\log X)^{1+\eta}}.
  \quad}\tag{2}
  $$

Both assertions also hold, with a cost-dependent constant in place of
$c_j$, for any nonnegative cost $A(p)$ on actual prime roots that has a
positive seed at some true prime and satisfies
$$
 A(p)\ge\sum_{q\mid D(p)}v_q(D(p)) A(q)
 \quad\text{if }D(p)\text{ is composite}.
\tag{3}
$$
No condition relating the two sides at a terminal is needed for this
extension. The R03 truncated source cost $S$ has (3): at a source it
adds the nonnegative root contribution and its upper children have zero
cost, and elsewhere it sums the child costs. Its seed is the lower
terminal 5. Thus (2) also applies to $S$ and, by the seven-trace inequality
$T_7\ge cS$, to $T_7$ with an adjusted constant.

## 1. Weighted actual child moments

Put $L=\log X$, $\theta_1=10^{-18}$, $\theta_2=1/5$, and
$r=1/6$. Let $\mathcal Q$ be ANY set of primes in
$[X^{\theta_1},X^{\theta_2}]$, fixed before the actual prime $p$ varies.
For a prime $q$ in this set put
$$
 w_q=(\log q/L)^r,\qquad
 W(p)=\sum_{q\in\mathcal Q}w_q 1_{q\mid D(p)}.
$$
Use the uniform probability measure on the actual primes $5\le p\le X$.
Exactly two admissible unit progressions modulo $6q$ describe the event
$q\mid D(p)$, and exactly two modulo $6qq'$ describe joint incidences
for distinct $q,q'$. Their combined prime-density coefficients are,
respectively, $1/(q-1)$ and $1/((q-1)(q'-1))$.
The moduli are at most $6X^{2/5}$, and each product $qq'$ has at most
two representations by an ordered pair of distinct primes. Thus ordinary
Bombieri--Vinogradov, with the bounded deterministic weights
$w_q,w_qw_{q'}$, gives uniformly in $\mathcal Q$,
$$
 \mathbf E W=\sum_{q\in\mathcal Q}\frac{w_q}{q-1}+o(1),\qquad
 \operatorname{Var}(W)=
 \sum_{q\in\mathcal Q}w_q^2
       \left(\frac1{q-1}-\frac1{(q-1)^2}\right)+o(1).
\tag{4}
$$
The errors in the individual first and second moment sums are
$O_A(L^{-A})$ after normalisation for any fixed $A$; multiplication
by a first moment bounded in terms of the fixed band is harmless.
No independence of real prime incidences is being postulated.

Let $N(t)$ count true primes $5\le q\le t$. Suppose that
$\mathcal Q$ consists of the good primes in the band and the cumulative
number of bad primes through every $t$ in the band is at most
$\delta N(t)$ with $\delta=1/4$. Partial summation with the decreasing
weight $(\log t/L)^r/(t-1)$ bounds the bad sum by $\delta$ times the
full weighted prime sum plus $o(1)$. The latter error includes the
missing lower endpoint term, of size $O(1/L)$ since $\theta_1$ is fixed.
The PNT, or partial summation in the ordinary Mertens formula, gives
for each fixed $k>0$
$$
 \sum_{X^{\theta_1}\le q\le X^{\theta_2}}
       \frac{(\log q/L)^k}{q-1}
       =\frac{\theta_2^k-\theta_1^k}{k}+o(1).
\tag{5}
$$
Here and below such $q$ sums are over true primes. Hence (4) and (5)
imply
$$
 \begin{aligned}
 \mathbf E W
 &\ge\tfrac34\,6\left((1/5)^{1/6}-.001\right)+o(1)>3.4,\\
 \operatorname{Var}(W)
 &\le3(1/5)^{1/3}+o(1)<1.8 .
 \end{aligned}
\tag{6}
$$
For the strict numerical margins one can use
$.76^6<1/5<.77^6$. For mean $m>1$ and variance $v$, the one-sided
Chebyshev (Cantelli) inequality gives
$\Pr(W<1)\le v/(v+(m-1)^2)$: apply Markov to
$(W-m-v/(m-1))^2$. Consequently at every sufficiently large $X$
where the good-band hypothesis holds,
$$
 \Pr(W<1)
 \le\frac{1.8}{1.8+2.4^2}<\frac14.
\tag{7}
$$

## 2. Close a growing-scale lower bound by a uniform induction

For a genuine leaf coordinate, R02 (50) at threshold 1 says that
$f_j(p)\ge1$ outside an $O_j(X/L^2)$ exceptional set. This is more
than needed to start (1).

For the general cost (3) a positive seed also suffices. Put
$a_0=A(q_0)>0$ for a fixed genuine prime seed $q_0$, and let
$\mathcal S=\{p:A(p)\ge a_0\}$. All sufficiently large primes in the
fixed admissible progression $p\equiv5\bmod6$, $p\equiv-2\bmod q_0$
belong to $\mathcal S$ by (3). (At most the one terminal whose partner
is $q_0$ must be excluded.) Thus $\mathcal S$ has positive lower
relative prime density. For any large $X$ and small fixed $\nu>0$,
an actual prime $p>X^\nu+2$ outside $\mathcal S$ satisfies
$q\nmid D(p)$ for every $q\in\mathcal S$ with $q\le X^\nu$:
for a nonterminal use (3); at a terminal $D(p)>X^\nu$ is itself
prime, so this divisibility is impossible. As in R02 (50), an ordinary
dimension-at-most-two upper sieve, applied in each sign modulo 6,
bounds the exceptional count by
$$
 O(X^\nu)+
 O\!\left(\frac{X}{L}
          \prod_{\substack{q\in\mathcal S\\q\le X^\nu}}
                        (1-1/(q-1))\right)
 \ll X/L^{1+c_0}
$$
for some $c_0>0$, by the prime harmonic mass of $\mathcal S$. The
fixed power $\nu$ may be chosen sufficiently small for the sieve
level and rounding to be harmless. This establishes the required
base density even for (3).

Use $f$ for either cost. Choose a fixed large $X_0$ so that at most
one quarter of the primes up to every $t\ge X_0$ have $f<a_0$.
Choose a still larger fixed $X_1$ with $X_1^{\theta_1}\ge X_0$,
and so that (4)--(7) have their uniform strict margins for
$X\ge X_1$. Take the constant $c_f>0$ small enough that
$c_f(\log X_1)^{1/6}\le a_0$. The desired cumulative inequality (1)
holds throughout the base interval $[X_0,X_1]$.

Now assume it throughout the previously reached scales and let
$X^{\theta_2}$ be in those scales, $X>X_1$. Take the deterministic
good set
$$
 \mathcal Q=\{q\in[X^{\theta_1},X^{\theta_2}]:
                       f(q)\ge c_f(\log q)^{1/6}\}.
$$
The hypothesis of (6) holds at every $t$ between the band endpoints.
For every actual nonterminal prime $p\le X$ with $W(p)\ge1$, the
child inequality gives
$$
 f(p)\ge\sum_{\substack{q\in\mathcal Q\\q\mid D(p)}}f(q)
       \ge c_f\,L^{1/6}W(p)
       \ge c_f(\log p)^{1/6}.
\tag{8}
$$
At a terminal $D(p)$ is prime, so at most one summand in $W(p)$
can occur; it is at most $\theta_2^{1/6}<1$. Hence a terminal with
$W(p)\ge1$ cannot occur, even for the cost extension where no
terminal identity is assumed. All bad roots are therefore contained
in the event $W<1$, bounded by (7). This closes (1).

Formally induct through the successive intervals with upper endpoints
$X_1^{\theta_2^{-m}}$, $m=1,2,\dots$: for any $X$ in the current interval
its upper band endpoint $X^{\theta_2}$ lies in the previous intervals,
and its lower endpoint is at least $X_0$. This proves the claimed
bound for **all** sufficiently large $X$, without an assumption about
the desired bound at its own scale. Constants may depend on the
fixed seed or leaf but the exponent $1/6$ is absolute.

## 3. Pass from a fixed density to density one with a log-power error

Choose $0<\alpha<1/6$, $\eta<\tfrac34(1-6\alpha)$, and
$a$ strictly between $6\alpha$ and $1$ so that
$\eta<\tfrac34(1-a)$. Let $\nu>0$ be a sufficiently small fixed
sieve exponent. In the broad child band
$$
  \exp(L^a)\le q\le X^\nu
$$
the good primes from (1) have harmonic mass
$$
 \sum_{q\ {\rm good}}\frac1{q-1}
       \ge\tfrac34(1-a)\log L-O(1)
\tag{9}
$$
by the same partial summation with the cumulative one-quarter
exception bound. Every such good $q$ has
$f(q)\ge c_f L^{a/6}>c_f L^\alpha$ for large $X$. A nonterminal
root $p\le X$ with $f(p)<c_f(\log p)^\alpha$ therefore cannot have
a good $q$ from this band dividing $D(p)$. A terminal with
$p>X^\nu+2$ also cannot have any divisor from this band. As in
the base argument, upper-sieve the actual prime $p$ with these
additional forbidden residues, which do not coincide with the
ordinary primality residue 0 at any $q\ge5$. Its dimension is
at most two. By (9) its product is
$O(L^{-1-\frac34(1-a)})$, with fixed constants and polynomially
smaller rounding at the small fixed power $\nu$.
The terminal range $p\le X^\nu+2$ is negligible. This proves (2).
For instance $\alpha=1/12$ permits any $\eta<3/8$.

A union bound suffices for simultaneous occupation of any fixed finite
list of genuine leaves or costs. The result is not uniform in a
growing list of unspecified colours.

## 4. Transfer to the real two-prime side of a rough Chen row

Fix $\lambda>0$ and consider actual rows $p=qs\pm2\asymp X$
with all of $p,q,s$ prime, $q,s\ge X^\lambda$. Both arms lie in a fixed
polynomial band $[X^\lambda,CX^{1-\lambda}]$.
For a fixed cost and threshold in (2), the prime reciprocal mass of
bad $q$ in this band is $O_{\lambda,j,\alpha,\eta}(L^{-\eta})$ by
partial summation. For each fixed $q$ the usual upper sieve on the
two distinct linear forms $s$ and $qs\pm2$ counts at most
$O_\lambda(X/(q L^2))$ possible $s$; the local singular correction
from the prime coefficient $q$ and the fixed determinant is
uniformly bounded, and $\log(X/q)\gg_\lambda L$.
Consequently actual false rough Chen rows with either arm violating
(2) have absolute count
$$
 O_{\lambda,j,\alpha,\eta}(X/L^{2+\eta}).
\tag{10}
$$
This does not assume independent arms. Possible equal arms are covered
by the same upper count, and true twins are separate terminal rows;
the result does not assert that the rough Chen supply consists
entirely of false rows. For a genuine coordinate or cost satisfying
(3), each remaining nonterminal root inherits both child contributions.

## Scope

This supplies a positive power-log occupation in almost every *actual*
prime, with a power-log error, and the corresponding absolute error
on genuine false rough Chen rows. It is strictly stronger than the
previous fixed-$H$-power occupation bounds. It is compatible with
finitely many colours, since $f_j(p)$ can grow in an already existing
coordinate while the free rank remains fixed. Even under finite rank,
large coordinate values do not supply an independent new coordinate,
nor do they by themselves imply uniform Fourier cancellation for
phases of order $(\log X)^a$: large positive integers may have a common
residue modulo such a growing quotient. No new-leaf or twin-infinitude
claim is made.
