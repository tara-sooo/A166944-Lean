# Eisenstein first representations, collisions, and the genuine Chen landing

Work only with actual primes and actual six-lattice descents.
For an integer \(m\ge1\), put
\[
 b(m)=\sum_{d\mid m}\chi_{-3}(d)
     =\frac16\#\{z\in\mathbb Z[\omega]:N(z)=m\},\qquad
 N(a+b\omega)=a^2-ab+b^2 .
\]
Here \(\omega^2+\omega+1=0\), and the character is \(1,-1,0\)
on residue classes \(1,2,0\) modulo 3. The standard norm identity
follows from the Euclidean unique factorization of Eisenstein
integers, with the six units. All calculations below refer to this
one form and the same physical input. In particular counting
representations does not establish any lower bound for the prime
values of a quadratic form.

## 1. A positive exact selector and an actual collision identity

Fix \(1/4<\eta<3/11\), \(p\in[X,2X]\) an actual prime,
\(x=p+1\in6\mathbb Z\), and \(m=p+2=x+1\). Restrict to
\(m\) with no prime divisor \(\le X^\eta\). There are only
\(O(X^{1-\eta}+\sqrt X)=o(X/L^2)\) such \(m\) divisible by a
square of a prime: sum \(O(X/r^2+1)\) over
\(X^\eta<r\le\sqrt{2X+2}\). Remove those cases in this section.
Then \(\Omega(m)\le3\) and \(m\equiv1\bmod3\).
On this same squarefree support, \(b(m)=0\) if any prime dividing
\(m\) has character \(-1\); otherwise \(b(m)=2^{\Omega(m)}\).
Thus
\[
 \mathcal S(m)=\frac{b(m)(4-b(m))}{4}
 \quad\begin{cases}
   =1,&m\text{ prime},\\
   =0,&\Omega(m)=2,\\
   \le0,&\Omega(m)=3.
 \end{cases}                                                   \tag{36}
\]
There is an additional exact first-versus-collision formula:
\[
 b(m)^2=\sum_{de=m} b(d)b(e),\qquad
 \mathcal S(m)=\frac{b(m)}2-
               \frac14\sum_{\substack{de=m\\d,e>1}}b(d)b(e).
                                                                  \tag{37}
\]
For squarefree \(m\), the first identity is checked at each prime,
where either both sides are 4 or both are 0. The summands with
\(d=1\) or \(e=1\) are exactly \(2b(m)\). These identities do
not apply unchanged to general squareful inputs.

For the actual complete prime side, let \(T\) count the true twins
in the retained population, and let \(A_j\) count those \(m\) with
\(\Omega(m)=j+1\), \(j=0,1,2\). Let \(A_2^+\) further require all
its primes split (\(\chi_{-3}=1\)). On this input the user's
near-zero weight is \(z^{\Omega(m)-1}\), since \(p\) is prime.
The exact identities are
\[
 F(z)=T+A_1z+A_2z^2,\qquad
 \sum_p \mathcal S(p+2)z^{\Omega(p+2)-1}=T-8A_2^+ z^2.          \tag{38}
\]
In particular a strict positive lower bound on the theta
first/second combination in (38) for any \(z\ge0\) forces genuine
twins; all rough split and inert semiprimes cancel exactly.

For comparison, Green-Tao's rough dyadic Chen supply gives
\(T+A_1\ge c_\eta X/L^2\) with \(c_\eta>0\) for all large \(X\);
the ordinary two-form upper sieve on the same rough mask gives
\(A_0+A_1+A_2\le C_\eta X/L^2\). (See CHEN-ATG.md for the
precise Theorem 6.1 reference.) Under finite twins one therefore
has \(F(-r)\le-(c_\eta/2)r X/L^2\) for all sufficiently large
\(X\) and any fixed sufficiently small \(r>0\).
This is a genuine *same-input* sign target, not a uniform
unconditioned parity assertion. It needs only a nonnegative
lower limit for this one weighted correlation to contradict
the finite-twin hypothesis. The first/second theta formula
(38) is a different target, which annihilates rather than
penalizes the Chen semiprime mass. Neither of these positive
lower bounds is currently established.

## 2. Representation collisions do not automatically give distinct physical moves

On a false Chen start \(m=q r\), \(q<r\) primes,
\(X^\eta<q\le\sqrt{2X+2}\), the actual least label is \(q\).
If it is a legal edge in the slab, its landing is
\[
 y=x-q+e(q),\qquad y+1=m-q+e(q),
\]
with \(e(q)\in\{1,-1\}\) the residue of \(q\) modulo 6.
If \(b(m)>0\), both primes split and \(e(q)=1\), so the
plus-neighbor landing is exactly \(m'=m-q+1\).

The two choices of an Eisenstein prime above each split rational
prime produce different norm representations, but not different
rational labels. For example \(p=467\), \(x=468\),
\(m=469=7\cdot67\), with both rational primes split.
The two products of norm-7 and norm-67 representations give
\(25+13\omega\) and \(23+3\omega\), each of norm 469;
using conjugates gives the four unit classes.
With \(w=105\), \(X_{\rm ATG}=6\lfloor w^2/48\rfloor=1374\),
\(J=450\), this is inside \((J,J+3w]\), and the unique legal
label is \(q=7\) (67 exceeds \(7^2\), 467 exceeds \(w\)).
The actual edge \(468\to462\) is strictly above the cut.
This finite example only exhibits the collapse of norm orientation
choices to one genuine rational move.

In fact the norm representations cannot be transported by a
small translation of the Eisenstein plane along most such moves.

**Proposition.** Let \(Z\ge1\). Among actual dyadic rough
split false Chen starts as above, the number for which there
exist Eisenstein integers \(z,w'\) satisfying
\[
 N(z)=m,\qquad N(w')=m-q+1,\qquad 1\le N(z-w')\le Z
\]
is
\[
 O_\eta\big(\sqrt X Z^{3/2}+Z\sqrt X/L\big).                    \tag{39}
\]
For \(Z=1\) there are no such starts at all. Thus in particular,
apart from \(O_\eta(X/L^3)=o(X/L^2)\) starts, no such pair of
representations has translation norm \(\le X^{1/3}/L^2\).

**Proof.** Put \(u=z-w'\), \(C=N(u)\), and write
\(z\bar u=A+B\omega\). The genuine displacement imposes
\[
 \operatorname{Tr}(z\bar u)=q+C-1,\qquad
 3 B^2=4Cqr-(q+C-1)^2.
\]
Indeed \(N(z-u)=N(z)+C-\operatorname{Tr}(z\bar u)\), and
\(4N(A+B\omega)-\operatorname{Tr}(A+B\omega)^2=3B^2\).
For each fixed \(q,C\), the congruence
\(3B^2\equiv-(C-1)^2\bmod q\) has at most two residue classes.
The magnitude restriction is \(|B|\ll\sqrt{CX}\).
Every such integer \(B\) determines at most one value of the
cofactor \(r\) in the displayed equality; this is only a
counting upper bound, and we need not impose its primality or
the primality of \(p\) for this bound. Thus the number of possible
sources for each \(C\) is at most
\[
 \ll \sum_{X^\eta<q\le\sqrt{2X+2}\atop q\ {\rm prime}}
              (\sqrt{CX}/q+1)
 \ll_\eta \sqrt{CX}+\sqrt X/L.
\]
Here the prime harmonic sum in this polynomial band is bounded,
and the prime counting bound is elementary. Summation over
\(1\le C\le Z\) proves (39). For \(C=1\), the equality forces
\(q\mid B\) and then \(q^2\mid qr\), contradicting squarefreeness
and \(q>3\). This proves the complete unit-translation exclusion.
It only treats literal translation pairs between representations,
not arbitrary linear maps between theta spaces.

## 3. The actual landing has no Eisenstein norm in almost all false Chen starts

There is a stronger unconditional **norm reset** along this
actual edge. On the entire rough false Chen population with
\(p=qr-2,\ q\le r\) both primes \(>X^\eta\), for the genuine
landing label \(q\) as above,
\[
 \#\{(q,r): b(q(r-1)+e(q))>0\}
       \ll_\eta \frac{X}{L^2\sqrt{\log L}}.                       \tag{40}
\]
We count only macro starts of order \(X\), with single count per
ordered \(q\le r\). The bound applies irrespective of the source
being a norm (for inert \(q\), use \(e(q)=-1\)).
In particular it applies on the actual compatible Chen slabs
of the earlier localization theorem, wherever that actual least edge
is legal; it is not a prediction of the subsequent path.

Here is a sieve proof including the modulus and error budget.
Fix small constants \(\kappa,c>0\) with \(4\kappa+2c<1/2\),
\(2\kappa<\eta/2\), \(c<\eta/2\), for example
\(\kappa=c=1/100\).
Let \(T=\kappa L\), \(P=\prod_{5\le\ell\le T}\ell\)
(product over primes), so \(P\le X^{2\kappa}\) for large \(X\).
For each \(q\) expose \(r\bmod P^2\), requiring that \(r\)
and \(qr-2\) are nonzero mod \(\ell\) at each exposed prime.
For an inert \(\ell\equiv2\bmod3\), \(\ell\ge5\), also forbid the
condition of exact \(\ell\)-valuation 1 in
\(q(r-1)+e(q)\). Any Eisenstein norm must satisfy this necessary
condition. Because \(q>X^\eta>T\), the root of this landing form
modulo \(\ell\) is distinct from those of the two prime forms,
except if \(q\equiv e(q)\) or \(e(q)+2\bmod\ell\).
At a nonexceptional inert prime the additional condition removes
\(\ell-1\) lifts of that root in the \(\ell^2\) low cylinder.
Thus if \(\mathcal A_q\) denotes the allowed classes modulo \(P^2\),
\[
 \frac{|\mathcal A_q|}{P^2}
 \le \prod_{5\le\ell\le T}(1-2/\ell)
     \prod_{\substack{5\le\ell\le T\\\ell\equiv2\ (3)}}
          \left(1-\frac{\ell-1}{\ell(\ell-2)}\right) J_T(q)
 \ll \frac{J_T(q)}{(\log T)^{5/2}},                              \tag{41}
\]
where \(J_T(q)\) is the product of the inverse second factors
at exceptional inert primes. Each is \(1+O(1/\ell)\).
The last bound is Mertens for the primes and for primes
in the two unit classes modulo 3; it uses no prime-pair
density at the landing. The exceptional condition can be
enlarged to at most four residues \(q\bmod\ell\) independently
of the sign \(e(q)\).

For each allowed low class use the ordinary two-form upper sieve
on \(r,qr-2\), with prime range \(T<\ell\le X^{c/10}\)
and squarefree Selberg-weight support up to \(D=X^c\).
Each of these primes is \(<q\), and the two roots stay distinct.
The sieve mean is \(O((\log T/L)^2)\) on the progression
of length \(O(X/(qP^2))\).
One may use the ordinary fixed-dimensional upper-sieve fundamental
lemma, since the support level is a fixed sufficiently large power
of the prime cutoff. The progression rounding summed over Selberg
weights is \(O(D^2L^{O(1)})\) per low class
(the coefficient bound and the two-form root-count divisor bound
are polynomial in \(\log D\) in this summation).
Summing this error over \(q\le\sqrt{2X+2}\) and the at most \(P^2\)
classes costs \(O(X^{1/2+4\kappa+2c}L^{O(1)})=o(X/L^2)\).
Combining the main terms with (41) gives
\[
 \ll \frac{X}{L^2\sqrt{\log T}}
      \sum_{X^\eta<q\le\sqrt{2X+2}\atop q\ {\rm prime}}
             \frac{J_T(q)}q .
\]
The last sum is bounded uniformly. Indeed \(J_T\) is periodic
modulo \(P\), and all these primes are units there. For every
unit residue class modulo \(P\), Brun-Titchmarsh followed by
dyadic summation on \([X^\eta,\sqrt{2X+2}]\) yields
\(\sum_{q\equiv a\bmod P}1/q\ll_\eta 1/\phi(P)\),
since \(P\le X^{\eta/2}\).
The uniform CRT average of \(J_T\) over the unit classes is
\(O(\prod_{\ell\ge5}(1+O(1/\ell^2)))=O(1)\):
at each inert prime only at most four unit classes are
exceptional, each multiplying the weight by \(1+O(1/\ell)\).
This proves (40), with \(\log T\asymp\log L\).

The quantity in (40) is a count of actual paths' first landing
coordinates, with multiplicity of the true source. It is not a
count of arbitrary norm representations, and no ideal norm
fields are substituted for the rational progression. On the
upper-window compatible cuts one may transfer the same negligible
deletion by the already established global-to-cut averaging,
since each root occurs on \(O(w)\) cuts. The statement does not
supply a positive number of norm-supported Chen roots, nor a
negative bound on all descendants' total mass.

Consequently the exact theta selector (36)--(38) supplies a
direct new finite arithmetic comparator, but straightforward
transport of its representation collisions along the least
rational rule is not supported: small translations are excluded
by (39), and norm support itself is usually destroyed by (40).
A new lower bound for \(4\sum b-\sum b^2\) on the same complete
prime side and polynomial rough mask, possibly with the
near-zero generating weights in (38), remains the shortest
theta-moment exit. No such positive inequality is asserted here.

## 4. The independent shifted-norm lower theorem and its actual reach

A relevant positive source is Fuchs, Hsu, Rickards, Schindler and
Stange, *Primes represented by shifted quadratic forms: on primitivity
and congruence classes*, April 27, 2025
([primary PDF](https://www.math.ucdavis.edu/~efuchs/PrimitiveShiftedPrimes.pdf)).
Theorem 1.1 is a lower bound of order \(N/(\log N)^{3/2}\) for
primes primitively represented by \(Bf+A\), under its fixed local
conditions. This is a count of shifted norm **values**, not a
weighted first/second representation moment.
For the present Eisenstein form take \(f(s,t)=s^2-st+t^2\),
\(A=-2\), \(B=1\), discriminant \(\Delta=-3\). Its squarefree
primitive norm support permits the orientation \(p\equiv2\bmod3\):
in the proof's notation the admissible term \(d=1\), \(Q=3\),
\(L_0=1\bmod3\) is allowed (Table 1 row (1), Table 2 row (7)),
and \(BdL_0+A\equiv2\bmod3\) is a unit. The half-dimensional
sieve bound in Lemma 3.6 is applied to that term, and squarefree
removal is treated in Lemma 3.2. This is genuine complete-prime
support on the same shift and fixed theta form, not a conjectured
equidistribution of the rational prime factors of each norm.

The precise scope restriction is important: their pre-sieve avoiding
all other small primes in \(p+2\) uses the *full primorial*
\(\Pi_{Z,\Delta,A}\) of (3.1). Proposition 3.7 requires
\[
 |100AB\Delta^3\Pi_{Z,\Delta,A}m_0|<(\log N)^{15}
\]
(with their congruence modulus here named \(m_0\) to avoid confusion
with our shifted integer \(m\)). The final Proposition 3.8 chooses
a sufficiently large **fixed** \(Z\). Even the displayed primorial
condition only permits \(Z=O(\log\log N)\) for the fixed parameters
here, and constants in the proof can depend on \(Z\).
It therefore does not provide a theorem at polynomial roughness
\(Z=N^\eta\) and cannot be used as a positive lower bound for the
population in (38). Nor does existence of primitive norm values
with unbounded prime-factor count of itself imply a first/second
theta moment ratio less than 4. Reaching that ratio at a rough
cutoff (or with the actual small-\(z\) weights) calls for a new
same-input weighted lower estimate, rather than a further
identification of a fixed class field.
