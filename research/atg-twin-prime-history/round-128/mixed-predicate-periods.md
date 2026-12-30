# Periods of a single mixed Collatz–terminal predicate

Let $B(n)$ mean that the **ordinary positive** Collatz orbit reaches 1. Let $\mathcal L=\{t>3:t,t+2\text{ prime},\ t=5\bmod6\}$, the true lower terminal labels in R125; the pair $(3,5)$ is excluded by this convention and has no bearing on infinitude. In precisely the structure $(\mathbb N,+,B,V)$ of the strategy, $V(a,t)$ means $t\in\mathcal L$ and $t\mid a$. Consider the one unary formula
$$S(n):=B(n)\ \land\ \exists t\,V(n+1,t)\qquad(n\ge1).$$
This tests both predicates at related integers. No separate prime oracle, multiplication or variable time predicate is added to its language.

**Theorem.** For every integer $q>0$,
$$q\text{ is an eventual period of } S
\quad\Longleftrightarrow\quad
\text{ordinary Collatz is true and } (\forall t\in\mathcal L)\ t\mid q. \tag{1}$$
If the condition on the right holds, $q$ is already a period from the first positive integer. If any period exists, the least one is the product of all the actual terminal labels. There is no assertion that such a period actually exists.

## 1. External input and proof

Use [Kenneth M. Monks, *The Sufficiency of Arithmetic Progressions for the 3x+1 Conjecture*, Theorem 1.1](https://monks.scranton.edu/content/pubs/SufficiencyRev4.pdf#page=2) (Proceedings AMS 134, 2006). Its precise assertion is that for **each** infinite arithmetic progression of positive integers and **each** positive $x$, some member of the progression merges with $x$ under the shortcut map. A tail is again an infinite arithmetic progression. Merging with 1 is equivalent to ordinary convergence to 1; merging with a nonconvergent point implies nonconvergence. Monks is not asserting that any arbitrary starting point itself visits an arbitrarily prescribed progression. We use the theorem on entire progressions; no uniform size bound, prime-in-orbit result, or density bound from it is needed.

If ordinary Collatz is false, take one point outside the basin of 1. Every tail of the progression $n=-1\bmod\operatorname{lcm}(5,q)$ has a member merging with 1 and another merging with this point. All these $n$ satisfy $5\mid n+1$, and $5\in\mathcal L$. Thus $S=B$ on this progression and both values occur arbitrarily far in the same residue modulo $q$. This excludes period $q$.

Next suppose $t\in\mathcal L$ but $t\nmid q$, without assuming anything about ordinary Collatz. The simultaneous conditions $n_+\equiv0\bmod q$ and $n_+\equiv-1\bmod t$ specify an infinite progression. Every tail contains some $n_+$ reaching 1 by Monks; hence $S(n_+)=1$. On the other side choose by Dirichlet's theorem an arbitrarily large prime
$$p\equiv1\bmod q,\qquad p\equiv-2\bmod t.$$
The classes are compatible and reduced, including when $q=1$. Now $p+2$ is composite, because it is divisible by $t<p+2$. Thus $p$ is not a terminal label and, being prime, has **no** terminal-label divisor. Therefore $n_-=p-1$ has $S(n_-)=0$ without any decision about its Collatz orbit. Again both values occur arbitrarily far in the same $q$-class.

Conversely, if $B$ is everywhere true and every label divides $q$, the finite union of conditions $t\mid n+1$ is $q$-periodic. This proves (1) and the least-period assertion. None of R125's more recent external inputs [D], [F] or [U] are used in (1).

## 2. More precise information on residue classes

For $0\le c<q$ set $d=\gcd(c+1,q)$. The following is an exact classification of **cofinal occurrences** of the two values on $n=c\bmod q$:

* $S=1$ occurs arbitrarily far if and only if at least one $t\in\mathcal L$ either does not divide $q$, or divides $d$. Necessity follows from $t\mid n+1$. For sufficiency choose the residue $-1$ modulo that $t$ compatibly with $c\bmod q$ and use Monks for the component of 1.
* $S=0$ occurs arbitrarily far if and only if ordinary Collatz is false **or** $d$ has no terminal-label divisor. In the false branch use Monks for the countercomponent. In the no-divisor branch, choose an auxiliary odd prime $r\nmid q$, $r>3$, and by Dirichlet choose large primes $p=(c+1)/d\bmod(q/d)$ with $p=-2\bmod r$. The residue modulo $q/d$ is reduced; modulus one poses no constraint. Each $n=dp-1$ belongs to the desired class and $n+1$ has no terminal factor: none divides $d$, and the only other candidate is $p$ itself, for which $p+2$ is composite. The converse is immediate from the definition.

Here arbitrarily far does not mean positive density, nor does it imply an effective bound on the first merging representative. The sharp local-class statement coexists with the density-level [fingerprint decorrelation](eventual-basin-and-terminal-fingerprints.md).

## 3. A noncircular test and its limitation

Write $C$ for ordinary Collatz and $I$ for infinitude of twins. From (1),
$$S\text{ is not eventually periodic}\ \Longleftrightarrow\ \neg C\lor I
 \ \Longleftrightarrow\ (C\Rightarrow I).                              \tag{2}$$
This gives *one specified* observable for the suggested implication, **not** a proof that it is nonperiodic. Its prime and its dynamical inputs have already been tested separately in (1).

A finite kind of witness has an exact price. For given $q$, seek arbitrarily late $n_+,n_-$ in one $q$-class, a true label dividing $n_++1$, a verified convergent trajectory for $n_+$, and proof that $n_-+1$ has no terminal divisor. Such certificates exist if and only if there is a true label $t\nmid q$. Sufficiency is precisely the construction in §1; once $t$ is specified, ordinary enumeration of the positive progression and its finite trajectories finds a witness by dovetailing, and the negative witness is certified by primality plus the explicit divisor of $p+2$. Necessity is literal: any label of $n_++1$ that divides $q$ would also divide $n_-+1$. Thus a strategy that certifies *every* broken period by this type of witness already has to supply indefinitely many real twins. To get (2) by a genuinely different route one must, e.g., relate a missing label to a nonconvergent component, or prove nonperiodicity by an argument not restricted to these one-sided certificates. Finite existing labels cannot do that job.

For a concrete finite distinction: $q=5\cdot11\cdot17\cdot29=27115$, $n_+=81$, $n_-=27196=n_++q$. The orbit of 81 reaches 1 in 16 shortcuts; $41\mid82$ and both 41 and 43 are prime. The other value has $n_-+1=27197$ prime but $27199=59\cdot461$, so $S(n_-)=0$ regardless of its orbit. [The finite replayer](period-witness.py) verifies these calculations. This single pair by itself only rules out exact periodicity starting at 81 or earlier; the cofinal families, not the example, rule out eventual period $27115$.

## 4. What this does not say

There is no proved implication $C\Rightarrow I$, its converse, or incompatibility of the two conjectures. The dense set used in the Collatz theorem consists of representatives of an orbit component along each progression in the sense of existence, not a positive-density set of primes. In particular no endpoint is newly manufactured by CRT. On a genuinely new candidate period containing every previously known label, an independent obstruction is still needed.
