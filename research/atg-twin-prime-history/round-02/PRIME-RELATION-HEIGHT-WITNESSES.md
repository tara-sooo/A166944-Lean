# Quantitative witnesses for the simultaneous prime-neighbor relations

These statements are about all actual rational primes and their
nearest six-lattice counterpart. They prove substantial growth and
distribution of every existing generator coordinate, and rule out a
strong approximation property of any nonzero real additive invariant.
They do not exclude finite rank itself.

For a prime \(p\ge5\) let \(e(p)\in\{+1,-1\}\) represent \(p\bmod6\),
and put \(\tau(p)=p-2e(p)\).
If \(\tau(p)\) is prime, it is the other member of a genuine twin pair
and \(\tau(\tau(p))=p\). Otherwise every prime divisor of \(\tau(p)\)
is at least 5 and smaller than \(p\). For each genuine twin pair \(j\)
define the completely additive coordinate \(f_j\) on integers coprime
to 6: on twin primes it is 1 for pair \(j\) and 0 for all other pairs;
on non-twin primes it satisfies
\[
 f_j(p)=\sum_{q\mid\tau(p)}v_q(\tau(p))f_j(q).
\]
This recursion is well founded on the actual primes. Thus
\(f_j(p)=f_j(\tau(p))\) for every prime \(p\ge5\), including twins.
All coordinates are nonnegative integers, each prime has only finitely
many nonzero coordinates, and the total leaf weight satisfies an
absolute bound
\[
 \sum_j f_j(p)\ll\log p .                                     \tag{49}
\]
Indeed the multiplicative descent tree has at least two children
(counting multiplicity) at every interior vertex. If it has \(V\)
leaves and \(I\) interior vertices, then \(I\le V-1\). At an interior
vertex, the real difference of \(\log p\) and \(\log\tau(p)\)
has absolute value at most \(c_0=\log(25/23)<\log5\), since the
composite neighbor is \(\ge25\). Each leaf has value at least 5.
Telescoping the logarithms gives
\(\log p\ge V\log5-Ic_0\ge V(\log5-c_0)\), proving (49)
without assuming finitely many twins. If there are finitely many
twins, the analogous bound in the other direction yields
\(V\gg_{\mathcal T}\log p\), but these upper and lower bounds alone
do not imply the rank is infinite.

Write \(L=\log X\) and \(H=\log L\) for large \(X\).

## 1. Every existing coordinate occurs almost everywhere, at every fixed depth

**Proposition.** For any existing pair \(j\) and fixed integer \(a\ge1\),
\[
 \#\{5\le p\le X:p\text{ prime},\ f_j(p)<a\}
                     \ll_{j,a} X/L^2.                         \tag{50}
\]

Proof. Denote \(S=\{p\ge5:f_j(p)\ge a\}\), with prime indices.
This set is nonempty: choose a prime \(q\) in pair \(j\).
The congruences \(p\equiv5\bmod6,\ p\equiv-2\bmod q^a\)
define a unit class, so Dirichlet (or the PNT in a fixed
progression) gives arbitrarily large actual primes in it.
Then \(q^a\mid\tau(p)=p+2\), hence \(f_j(p)\ge a\).
If \(r\in S\) is now fixed, all primes in the unit class
\(p\equiv5\bmod6,\ p\equiv-2\bmod r\) also lie in \(S\).
Consequently \(S\) has some strictly positive lower relative
prime density, and its prime harmonic sum up to \(z\) is
at least \(c_{j,a}\log\log z-O_{j,a}(1)\).

Use the exact hereditary direction
\[
 p\notin S\ \Longrightarrow\
                   q\nmid \tau(p)\quad\hbox{for every }q\in S.
                                                                  \tag{51}
\]
In either unit class of \(p\bmod6\), the ordinary upper sieve
for the prime \(p\) and condition (51) uses one forbidden residue
at every prime \(\ell\ge5\), plus an extra distinct residue when
\(\ell\in S\). Its dimension is at most two and its product
up to any sufficiently small fixed power \(z=X^\epsilon\) of \(X\)
is
\[
 \prod_{5\le\ell\le z}(1-1/\ell)
       \prod_{\substack{\ell\le z\\ \ell\in S}}(1-1/(\ell-1)).
\]
The standard nonnegative Selberg upper sieve at this fixed
dimension and a suitably larger power support bounds the count by
a constant times \(X\) times the product, with polynomially
smaller rounding. The positive harmonic bound for \(S\) first
gives \(\#\{p\le X:p\notin S\}\ll X/L^{1+c_{j,a}}\).
Partial summation therefore shows
\(\sum_{p\notin S}1/p<\infty\).
Reapply the very same upper sieve: omitting those primes from
the second product now costs only the finite convergent factor
\(\prod_{p\notin S}(1-1/(p-1))^{-1}\). The full second
product is \(O(1/\log z)\) by Mertens, proving (50).
All sieve counts are over the true rational progression for \(p\);
the closure property (51) is the reason the additional residues
can be excluded.

This proves relative density one in every existing component,
and simultaneously for any **fixed finite** set of components
by a union bound. There is no estimate uniform in a growing
number of twin pairs or a growing \(a\) in this argument.

## 2. An average growth exponent from ordinary Bombieri--Vinogradov

Let \(\alpha_*=0.6411857445\ldots\) be the unique positive root of
\(\alpha 2^\alpha=1\).

**Proposition.** For every existing \(j\) and every fixed
\(0<\alpha<\alpha_*\),
\[
 \sum_{5\le p\le X}f_j(p)\gg_{j,\alpha} X L^{\alpha-1}.
                                                                  \tag{52}
\]
In particular each existing direction has genuinely growing
average prime weight on an explicit power-of-log scale. This
requires neither a Dickson hypothesis nor a distribution law
for shifted primes conditioned to have few prime factors.

To prove it, choose fixed \(\theta<1/2\) such that
\(\theta^\alpha>\alpha\). Let
\(A_j(t)=\sum_{5\le p\le t}f_j(p)\),
\(u_j(t)=A_j(t)/\operatorname{Li}(t)\), and
\(h_j(y)=\sum_{5\le q\le y} f_j(q)/(q-1)\) (prime indices).
Use the exact additive relation but keep only divisibility
by primes \(q\le X^\theta\), whose contributions are nonnegative.
The condition \(q\mid\tau(p)\) consists of two actual unit
classes modulo \(6q\): \(p\equiv1\bmod6,\ p\equiv2\bmod q\)
and \(p\equiv5\bmod6,\ p\equiv-2\bmod q\).
Their combined prime main coefficient is \(1/(q-1)\).
Ordinary BV at this fixed sub-half level, weighted by
\(f_j(q)\ll\log q\) from (49), gives for every fixed \(A>0\)
\[
 u_j(X)\ge h_j(X^\theta)-O_A(L^{-A}).                       \tag{53}
\]
The finite summands with \(q\) not dividing \(\tau(p)\) are not
being assigned probabilistic weights: (53) is a lower bound from
their actual prime incidences.

Since \(h_j(X^\theta)\) is bounded below by a positive constant
for all sufficiently large \(X\), the error is absorbed into
\((1-\varepsilon)h_j(X^\theta)\) for any fixed \(\varepsilon>0\).
Partial summation of the positive weights gives
\[
 h_j(y)\ge\int_{t_0}^{y}\frac{A_j(t)}{t^2}\,dt
\]
once \(y\ge t_0\). Taking \(t_0\) large so that
\(\operatorname{Li}(t)\ge(1-\varepsilon)t/\log t\),
we obtain for every sufficiently large \(X\)
\[
 u_j(X)\ge(1-\varepsilon)^2
          \int_{t_0}^{X^\theta}u_j(t)\frac{dt}{t\log t}.        \tag{54}
\]
Choose \(\varepsilon\) small enough that
\((1-\varepsilon)^2\theta^\alpha/\alpha>1\).
A standard monotone comparison now proves
\(u_j(t)\ge C_j(\log t)^\alpha\): first choose a fixed
\(X_1\) large so that the lower integration endpoint has
negligible effect on this strict coefficient inequality for
all \(X\ge X_1\), with \(\theta\log X_1\ge\log t_0\).
Choose \(C_j>0\) to make the comparison valid on
\([t_0,X_1]\), which is possible because \(A_j(t)>0\)
once \(t_0\) contains the basis prime. If the comparison
holds for all \(t\le X^\theta\) above \(t_0\), the right side
of (54) is at least
\[
 \frac{(1-\varepsilon)^2 C_j}{\alpha}
      \big((\theta\log X)^\alpha-(\log t_0)^\alpha\big)
       \ge C_j(\log X)^\alpha.
\]
Induct on the consecutive log intervals with endpoints
\(\theta^{-n}\log X_1\), \(n=0,1,\ldots\), thereby avoiding
any assumption of the desired estimate at the same \(X\).
Since \(\operatorname{Li}(X)\asymp X/L\), this proves (52).

## 3. All fixed independent coordinates grow faster than every fixed log-log power
##    for almost all actual primes, and on the genuine rough Chen rows

There is also a pointwise-in-density positive witness, not just
an average. For every fixed integer \(k\ge0\) there is a constant
\(c_k>0\) (independent of the existing basis coordinate \(j\))
such that
\[
 \#\{5\le p\le X:f_j(p)<c_k H^k\}
                   \ll_{j,k} X/(L H),                        \tag{55}
\]
with prime indices throughout. The starting height beyond which
the estimate is valid and the implied constants may depend on \(j,k\).
This does not assert uniformity for growing \(k\).

For \(k=0\), use (50) with \(a=1\) and \(c_0=1\)
(the symbol \(c_0\) here denotes this induction constant, not
the earlier real logarithm correction). Suppose (55) for \(k\).
For large \(X\) let \(G_X\) be the primes
\[
 \exp(\sqrt L)<q\le X^{1/10},\qquad
       f_j(q)\ge c_k(\log\log q)^k .
\]
The complement of this height condition has count at scale \(t\)
bounded by (55), because the threshold
\(c_k(\log\log q)^k\le c_k(\log\log t)^k\) for \(q\le t\).
Its harmonic mass on the displayed band is \(O_{j,k}(1)\)
by partial summation (integrate \(1/(t\log t\log\log t)\)).
Mertens for the whole band therefore gives
\[
 M_X=\sum_{q\in G_X}1/(q-1)=H/2+O_{j,k}(1).
\]

For the actual primes \(p\le X\) put
\(Z(p)=\sum_{q\in G_X}1_{q\mid\tau(p)}\).
The same CRT argument as in (53) gives its first moment
\(\operatorname{Li}(X)M_X+O_A(X/L^A)\).
For distinct \(q,r\) in \(G_X\) their joint incidence has
again exactly two unit CRT classes modulo \(6qr\),
with coefficient \(1/((q-1)(r-1))\).
The joint modulus is at most \(6X^{1/5}\);
each such modulus has multiplicity at most two in the
ordered sum over \(q,r\). BV therefore gives its second
factorial moment
\[
 \operatorname{Li}(X)\left(M_X^2-
                   \sum_{q\in G_X}(q-1)^{-2}\right)
              +O_A(X/L^A).
\]
With the ordinary prime count this bounds the mean-square
deviation from \(M_X\) by \(O_{j,k}(H)\) per prime
(take arbitrary fixed log precision in the errors).
Except on \(O_{j,k}(X/(L H))\) primes, one thus has
\(Z(p)\ge H/4\). For each of its counted divisors,
\(\log\log q>H/2\); hence on the same actual row
\[
 f_j(p)=f_j(\tau(p))\ge Z(p)c_k(H/2)^k
                  \ge c_{k+1}H^{k+1},\qquad
 c_{k+1}=c_k/2^{k+2}.
\]
This proves (55). Any fixed finite list of coordinates obeys
(55) simultaneously by the union bound.

There is a particularly useful size of exception on the actual
rough Chen population of the project. On a dyadic slab with
\(m=p+2=q r\) a false Chen candidate, \(p\equiv5\bmod6\), and
both primes \(q,r>X^\eta\) for fixed positive \(\eta\), fix
any integer \(k\) and any finite list of existing \(j\)'s.
Then all its points outside
\[
 O_{k,\eta,\{j\}}(X/(L^2H))
\]
actual prime roots satisfy simultaneously
\(f_j(p)\ge c_k H^k\) for all the listed coordinates
(for sufficiently large \(X\), depending on the list and \(k\)).
Indeed for either actual prime factor the exceptional set in
(55) on the polynomial band
\([X^\eta,O(X^{1-\eta})]\) has reciprocal sum
\(O_{j,k,\eta}(1/H)\). For each fixed such exceptional \(q\),
the elementary two-affine-form upper sieve on \(r,qr-2\)
counts \(O_\eta(X/(q L^2))\) possible roots,
as in the project's previous Chen bounds.
Summing over the exceptional factor and both orders gives
the claimed deleted count. For the others, each of
\(f_j(q),f_j(r)\) is at least \(c_k H^k/2\), since
\(\log\log q,\log\log r=H+O_\eta(1)\), and their sum is
exactly \(f_j(p)\).
This reuses the **actual** Chen supply wherever it is provided;
it does not infer that the true twins themselves satisfy this
false-root estimate. No individual unknown factor is recovered
in any of these counting arguments.

## 4. A finite-rank log-height approximation is impossible even with tiny exceptions

The following result uses the exact shifted relation AND
the complete rational prime distribution in prescribed fixed
progressions with a bounded residual factor count. It is not
a consequence of the triangular group presentation alone.

Let \(f\) be any nonzero real completely additive function
on integers coprime to 6, satisfying
\(f(p)=f(\tau(p))\) for all primes \(p\ge5\).
For any real \(\gamma\) and any fixed \(M>0\), put
\[
 E_{\gamma,M}(X)=
     \#\{5\le p\le X:p\text{ prime},\
                     |f(p)-\gamma\log p|>M\}.
\]
Then
\[
 \limsup_{X\to\infty}\frac{L^2}{X}E_{\gamma,M}(X)>0 .          \tag{56}
\]
In particular no such invariant is a bounded perturbation of a
real logarithm on all primes, even if one removes
\(o(X/L^2)\) exceptional primes.

Here one may take any real linear functional of the coordinate
vectors (well defined on each prime's finite support), in particular
one of the finitely many coordinates in a finite-rank system.
There must exist some prime \(q\ge5\) for which
\(b_q=f(q)-\gamma\log q\ne0\); otherwise \(f(n)=\gamma\log n\)
on all integers coprime to 6, and the actual equality
\(f(5)=f(7)\) forces \(\gamma=0\) and \(f=0\).

Choose a fixed positive integer \(a\) such that
\(a|b_q|>3M+1\). Use the genuine generalized Chen theorem with
fixed modulus \(q^a\): Friedlander--Iwaniec, *Opera de Cribro*,
Theorem 25.11, stated explicitly in
[Garcia--Luca--Shi--Udell, arXiv:1906.05927, Theorem 6, p. 7](https://arxiv.org/pdf/1906.05927#page=7),
with its pairwise coprime parameters \(1,2,q^a\).
For all sufficiently large \(X\) (depending on \(q^a\)),
it gives at least \(c_{q,a}X/L^2\) actual primes \(p\le X\)
with
\[
                 p+2=q^a s,
 \qquad \Omega(s)\le2,\quad P^-(s)>X^{3/11}.
\]
All are eventually \(p\equiv5\bmod6\): their shifted number
is coprime to 3 and \(p>3\), so the only possible class of
\(p\) modulo 3 is 2. Thus this is exactly the required sign
of \(\tau\), not a different prime predecessor relation.

Assume contrary to (56) that \(E_{\gamma,M}(X)=o(X/L^2)\).
Discard at most that many exceptional source primes.
Discard also the sources for which a prime factor of \(s\)
violates the discrepancy bound. If \(s\) is prime the
map to that prime is injective, costing \(o(X/L^2)\).
If \(s=r t\), both primes \(>X^{3/11}\), then for each
exceptional \(r\) the ordinary two-affine-form upper sieve
on \(t,q^a r t-2\) counts \(O_{q,a}(X/(r L^2))\)
possible sources. The implied constant is uniform in the
polynomial \(r\) range: the other variable has length
\(\gg X^{3/11}\) where any such source exists, and the
extra local factors are just the two prime bases \(q,r\).
The exceptional primes have convergent reciprocal sum
because their counting function is \(o(X/L^2)\);
their tail at \(X^{3/11}\) is therefore \(o(1)\).
Summing over those \(r\), and both orders, removes
only \(o(X/L^2)\) sources. Some actual Chen source
with all these discrepancy bounds still exists for each
sufficiently large \(X\).

For that source, complete additivity and the exact neighbor
identity give
\[
 \begin{split}
 f(p)-\gamma\log p
   = a b_q
     +\sum_{r\mid s}v_r(s)\big(f(r)-\gamma\log r\big)
     +\gamma\log(1+2/p).
 \end{split}
\]
The source discrepancy is bounded by \(M\); the middle sum
contains at most two prime occurrences bounded by \(M\) each.
The last term tends to zero since the prime factors of \(s\)
are large. Consequently \(a|b_q|\le3M+o(1)\),
contradicting our fixed choice of \(a\). This proves (56).

Thus a hypothetical finite-dimensional prime-neighbor group
cannot be made into a logarithmic height model with uniformly
bounded error even off a vanishing twin-scale exceptional set.
The exact relations and known Chen theorem force actual
large deviations in every nonzero such real invariant.

## 5. Scope relative to infinite rank

All these statements can be made for **each existing** basis
coordinate and simultaneously for any fixed finite list of such
coordinates. They give increasing height in each actual direction
on almost all primes, a quantitative average power of \(\log X\),
and a genuine lower bound for discrepancies from a logarithmic
model. But (49), (52), (55) and (56) are all compatible with
a fixed finite rank whose coordinates grow unboundedly and do not
have a bounded logarithmic approximation. None supplies a new
coordinate not already known to be a genuine twin pair.
In particular one must not let the number of coordinates grow
with \(X\) inside the fixed-coordinate estimates; that would be
an additional unproved uniformity statement and would not
construct an independent witness missing from a finite basis.

## 6. Full affine dimension at infinity of every fixed list of coordinates

A second, stronger obstruction to log-linearity follows from
Linnik's least-prime theorem and does not require the bounded-error
hypothesis of (56). Let \(f\) again be a nonzero real additive
invariant of the genuine relations. Let \(A>1\) be an absolute
admissible exponent from Linnik's theorem: the least prime in a
reduced class modulo \(D\) is \(O(D^A)\) with absolute implied
constant. No sharp exponent is needed (see e.g.
[Xylouris, On Linnik's constant, arXiv:0906.2749](https://arxiv.org/abs/0906.2749)).

For every real \(\gamma\) and every prime \(q\ge5\), one has
\[
 \limsup_{p\to\infty,\ p\ {\rm prime}}
      \left|\frac{f(p)}{\log p}-\gamma\right|
 \ \ge\ \frac1{2A}
            \left|\frac{f(q)}{\log q}-\gamma\right|.             \tag{57}
\]
In particular no nonzero invariant has a common finite limit
of \(f(p)/\log p\) on all primes.

Here the prime argument bound is the key difference from the
fixed-modulus Chen argument. Write \(\Delta\) for the limsup on
the left; if infinite there is nothing to prove. For any
\(\varepsilon>\Delta\) fix a large \(Y\ge q,3\) such that
\(|f(r)-\gamma\log r|\le\varepsilon\log r\) for all primes
\(r>Y\). Put \(W=\prod_{\ell\le Y}\ell\).
For each positive integer \(k\), choose a unit class \(s_0\bmod W\)
with \(q^k s_0-2\) also a unit modulo \(W\) and
\(q^k s_0\equiv1\bmod3\). This is possible in the individual
prime classes and hence by CRT: at \(\ell=q\) the second value
is \(-2\), at 2 take the odd class, at 3 enforce the prescribed
unit value \(1\), and at any other \(\ell\ge5\) exclude at most
one additional nonzero residue.
The progression
\[
             p\equiv q^k s_0-2\pmod {q^k W}
\]
is a genuine reduced prime progression. Linnik supplies an
actual prime \(p\ll(q^k W)^A\) in it. Necessarily
\(p+2=q^k s\) for a positive integer \(s\equiv s_0\bmod W\),
and \(p\ge q^k-2\) tends to infinity as \(k\to\infty\).
The residue at 3 and oddness give \(p\equiv5\bmod6\) for
large \(k\); thus \(\tau(p)=p+2\), the required sign of the
actual relation. Every prime divisor of \(s\) exceeds \(Y\)
(and there is no contribution if \(s=1\)). Additivity gives
\[
 |f(s)-\gamma\log s|\le\varepsilon\log s .
\]
Combining the true relation with the bound for \(p\) itself,
\[
 \begin{split}
 k|f(q)-\gamma\log q|
   &\le |f(p)-\gamma\log p|+
          |f(s)-\gamma\log s|+|\gamma|\log(1+2/p)\\
   &\le \varepsilon(\log p+\log s)+o(1)\\
   &\le 2\varepsilon A k\log q+O_{Y,q,\gamma,\varepsilon}(1).
 \end{split}
\]
Divide by \(k\log q\), let \(k\to\infty\) with \(Y\) fixed,
then let \(\varepsilon\downarrow\Delta\). This proves (57).
If there were a limit \(\gamma\), (57) would force equality
\(f(q)=\gamma\log q\) at every prime \(q\). As in §4, the
genuine relation at the twin pair \(5,7\) forces \(\gamma=0\)
and \(f=0\), contrary to the hypothesis.

As a consequence, take ANY fixed \(r\) distinct existing
twin-pair coordinates and consider the actual normalized vectors
\[
 V(p)=\big(f_{j_1}(p),\ldots,f_{j_r}(p)\big)/\log p
                    \in\mathbb R^r .
\]
They are uniformly bounded by (49). Their accumulation set
as \(p\) ranges over primes tending to infinity has affine
span \(\mathbb R^r\). Indeed if it had smaller affine span,
some nonzero real vector \(a\) and scalar \(\gamma\)
would make \(a\cdot V(p)\to\gamma\);
the invariant \(f=\sum_i a_i f_{j_i}\) is nonzero at the
basis prime of any component with \(a_i\ne0\), contradicting
(57). In fact there is a quantitative projection width:
if \(u_i,v_i=u_i+2\) are the \(i\)-th chosen genuine twin
pair, then
\[
 \limsup_p a\cdot V(p)-\liminf_p a\cdot V(p)
        \ \ge\ \frac{|a_i|}{2A}
                \left|\frac1{\log u_i}-\frac1{\log v_i}\right|
                 \qquad (1\le i\le r).                         \tag{58}
\]
Take \(\gamma\) to be the midpoint of that projection's
limsup and liminf in (57), and use \(f(u_i)=f(v_i)=a_i\).
Because the two distinct prime logarithms differ, their
normalized values cannot both be closer than half that
difference to \(\gamma\). The pair is fixed and all constants
are explicit up to the absolute Linnik exponent.

This gives \(r+1\) affinely independent limiting directions
from actual unbounded primes on the same \(r\)-coordinate
system. It shows that no nontrivial common asymptotic affine
constraint on a fixed collection of existing directions can
be justified by logarithmic comparison. It still does not
construct a new twin-pair coordinate: a finite-rank system
may well have a full-dimensional compact set of limiting
directions rather than a single limiting vector.
