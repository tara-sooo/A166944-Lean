# Finite Collatz cylinders on the same two-generation actual-prime cohorts

This is a paper extension of Round 19's
[two-step-private-places](../round-19/two-step-private-places.md).
It uses its ordinary prime/sieve and quantitative AP inputs, explicitly
including Dirichlet GRH and OpenAI family 159's paper bound. No Collatz
conjecture, unbounded iteration assertion, or new twin endpoint is
assumed or deduced.

## 1. Uniform pinning of an actual prime birth at 2

Use the fixed Round-19 palette P containing 5, its fixed balanced
tuple A=prod q^e comparable to B^s, 0<s<1/2, W=prod P, U=B/A,
L=log B and H=log L. Write p=Au-2 in (B/2,B]. Keep the actual
conditions u=1 mod W, p=5 mod 6, and hence p=23 mod 30.
Both p-2 and p+2 are composite. Use the two positive pin bands,
polynomial roughness, and the fixed two-generation screens of that
round, with parameters zeta,theta,xi,gamma,c0 fixed before the new
parameter below.

For any integer K>=0 and any odd residue rho mod 2^(K+1), impose
```
p = rho mod 2^(K+1)
```
in addition to the old conditions. As A is odd this is one residue
class of u modulo the same power of 2. The new reduced prime modulus
is Q_K=3*2^(K+1)*A*W, namely 2^K times the old one.
For any fixed sufficiently small tau>0 and all
```
0<=K<=tau log_2 B,
```
the actual lower and upper counts, after the following refinements,
are uniformly of order
```
U/(2^K L^2).                                       (1)
```

Here are the required margins. In the pinned lower sieve with the
two pin factors b,c and a sieve modulus d'<=B^theta, use the same
Dirichlet-GRH progression estimate, now at modulus Q_K bc d'.
The original pin bands have bc<=B^(3 zeta). Choose tau small
enough that s+3 zeta+theta+tau<1/2. Thus either the per-pin-pair
error or its sum O(B^(1/2+theta+3 zeta)L^C) is negligible
relative to U/(2^K L^2). Phi(Q_K)=2^K phi(6AW);
the reduced-class main term and the dimension-one lower sieve
factor are therefore as before divided by 2^K, uniformly in rho
and K. A matching upper order follows by the upper linear sieve
on the base progression (ignoring the two positive pins).
Squareful u may be removed even by the old unpinned bound
O(U/B^xi+sqrt U), after requiring tau<min(xi,(1-s)/2).

There is no loss of uniformity in the positive mass screens:
for a fixed actual q|u, write u=q a. Since q is odd, a is in
one residue class mod 2^(K+1). In the rescaled integer coordinate
a=a_0+2^(K+1)v the variable length is of order U/(2^K q).
The two pins ensure that this length, for all retained q,
is at least a fixed multiple of B^(xi-tau). The upper sieve of
the two forms a and Aqa-2, now affine in v, has the same two
distinct roots at primes not dividing 2Aq. The new coefficient
factor 2^(K+1) adds no exceptional odd prime. Sieve to a fixed
small power of B below the residual variable exponent and below
xi. The resulting uniform fixed-q bound is
```
O_{P,s,xi}( U/(2^K q L^2) ).                         (2)
```
Consequently the removed square-root band and small-child-mass
screens have the same fixed fractional costs as in Round 19,
and the large repeated or terminal child screens cost o of
(1), since their exceptional-parent reciprocal sums are o(1).
Both high generations can still be required nonterminal, even
if the full terminal set is infinite.

## 2. Preserve the exact two-generation private configuration

Work in the reduced coordinate v=(u-u_rho)/2^(K+1).
Let N=ceil(exp(H^C_k))=B^o(1) be the old AP box length
(C_k chosen for a fixed progression length m>=3). For two
different u in one reduced box their difference t belongs to
```
t=2^(K+1) h,   1<=h<N;    0<t<=2^(K+1)N<B^xi.
```
Thus they remain coprime and all original first-generation
prime supports are disjoint. The number of possible nonzero
positive shifts is N, not 2^(K+1)N.

The Round-19 short-shift collision proof remains valid per t.
For completeness, in a fixed size/sign cell its small-product
case only needs coprimality and qr<=O(U^(1-c1)), with c1>0
fixed. Counting the prescribed congruences costs
O(U L^2/B^gamma+U^(1-c1) L) per shift, even if the new
2-adic restriction is ignored in this upper bound.
In the same-large-slot case write u=aq, u+t=br. The
possible common label ell>B^gamma must divide
t+a alpha-b beta, with alpha,beta in {0,2,-2}.
If this is nonzero, the Round-19 congruence count costs
O(U L^2/B^gamma+U^(1-2c0)L), uniformly since t=O(U).
If the defect vanishes then a,b>t (shrink tau again if
necessary), so the only signs are alpha=beta=+2 or -2,
and 2|a-b|=t. For fixed t there are at most two b for
each a and b is comparable to a. Coprimality gives the
same common integer parameter q=bj+alpha, r=aj+beta.
The number of pairs is therefore
O(sum_{a>=B^xi,a<<sqrt U}(U/a^2+1))
=O(U/B^xi+sqrt U) PER shift, still independent of the
magnitude of t in its prescribed range.
These are the same elementary estimates as in Round 19
(the fixed signed defect identity was formalized there).

Sum over just the N shifts and the bounded preliminary cells.
The total unpinned number of bad pairs is O(U B^(-delta+o(1)))
for some fixed delta>0 depending only on the old powers.
The within-row collision screen has a similar power saving.
Taking tau<delta/2 makes even these UNPINNED upper bounds
o(U/(2^K L^2)), uniformly in each rho. This proves that
all the actual high labels of the first two residual
generations remain private within the retained blocks,
with the same distinct-place logarithmic mass lower bound
as in Round 19.

Apply family 159's fixed-length quantitative paper bound in
the reduced coordinate v, with cells for signs, slot size
bins, and (under a finite full palette S) all true stable
oriented slot vectors. The interval length is of order
U/2^K; its AP-free leftovers in boxes of size N, after
maximal disjoint packing in the polynomial-logarithmically
many colors, cost o(U/(2^K L^2)), just as before.
This uses the paper's quantitative r_m(N) bound; the
official Lean comparator only covers the reciprocal-sum
corollary. In physical u the span increases to at most
2^(K+1)N, and in p to at most A 2^(K+1)N.
There is still a uniform supply (1) for every odd rho.
Under infinite S any fixed projection of the oriented
vectors can be synchronized, as in the original statement.

In particular we can choose a single K_max<=tau log_2 B,
take the union of all its odd-residue packed cohorts,
and use this SAME selected sample for every shorter pin.
Each odd class mod 2^(K+1), K<=K_max, has
2^(K_max-K) descendant classes; summing their uniform
counts gives (1) at shorter levels too. The total sample
has order U/L^2. We do not claim equality of the constants
or vanishing total variation to uniform at K_max.

## 3. Exact finite words of the reduced Collatz and Syracuse maps

Let T(x)=x/2 for even x, and T(x)=(3x+1)/2 for odd x.
This is the reduced map in Bernstein--Lagarias,
[The 3x+1 conjugacy map (1996), equations (1.1),(1.5)]
(https://websites.umich.edu/~lagarias/doc/bernstein.pdf).
The first k parity bits of T form a bijective residue
coordinate modulo 2^k. One can see it without the infinite
2-adic theorem: prescribe the desired next parity of
T(x), recurse from the target residue, and invert each branch
```
if bit=0: x=2 T(x);
if bit=1: x=(2 T(x)-1)/3 modulo the required power of 2.
```
Division by 3 in the second formula is permitted modulo
every power of 2, and the resulting residue has the
prescribed parity. Thus each k-bit word starting with 1
is exactly one odd residue class mod 2^k, of conditional
odd Haar probability 2^(-(k-1)).

For exact Syracuse valuations, define S(x) on positive odds
as (3x+1)/2^v_2(3x+1), and prescribe a_i>=1 for i=1,...,m.
Put a_[i]=a_1+...+a_i, a_[0]=0, K=a_[m]. Its exact cylinder
is one odd class mod 2^(K+1); explicitly
```
3^m x + sum_{i=1}^m 3^(m-i) 2^(a_[i-1])
        = 2^K mod 2^(K+1).
```
The coefficient 3^m is odd and invertible. The equivalence
with all successive exact valuations also follows by
decoding the parity word consisting of 1 then a_i-1 zeros
for each step, followed by the next 1. This imposes
exactly K+1 bits. This is the same finite cylinder used in
Tao, [Almost all orbits of the Collatz map attain almost
bounded values, Lemma 2.1 and proof of Proposition 1.9]
(https://doi.org/10.1017/fmp.2022.8).
Its conditional odd Haar mass is 2^(-K). By §1, every
such valuation word with K<=tau log_2 B is represented
by actual selected roots with order U/(2^K L²), possessing
their original two-generation private configuration.

In particular all a_i=1 gives the genuine upward formula
S^m(p)=(3/2)^m(p+1)-1, while all a_i=2 gives
S^m(p)=(3/4)^m(p-1)+1. For an equal even total budget
K=2m, choose K successive ones or m successive twos.
These are respectively p=-1 and p=1 mod 2^(K+1),
distinct equally sized types of cylinder, and both have
the indicated actual positive order. Both correspond to
the same reduced time T^K, with opposite excursions.
They are two populations of roots, not two different
orbits of one integer. Within a block of roots sharing
the reduced parity word, its T-iterates also retain their
affine AP pattern as long as the prescribed word lasts,
since the slope at time k is 3^(#odd bits)/2^k.
No prime or genealogy condition on those iterates is implied.

## 4. Uniform finite-time anti-concentration on the rare prime sample

Use the single union sample of §2, with K_max as above.
For any k<=K_max+1 and any event E on odd-initial k-bit
words its relative frequency in this sample is bounded
above and below by fixed positive multiples of its odd
Haar frequency, since each class has (1). In particular
it is NOT asserted that actual prime statuses are
independent of the bits, or that their distribution has
vanishing total variation to Haar.

Let k=k(B) tend to infinity within the allowed range
and let M_k be the number of 1 bits among times 0..k-1.
The first bit is 1; under odd Haar the remaining k-1
are independent fair Bernoulli bits. Chernoff's inequality
and the uniform constant-factor upper bound give
```
Pr_sample(|M_k-(k+1)/2|>k^(3/4)) << exp(-c sqrt k).
```
On every actual orbit, T^i(p)>=p/2^i. The logarithmic
one-step identity is exactly
```
log T(x)=log x+epsilon log 3-log 2
               + epsilon log(1+1/(3x)),
```
with the last term zero for an even x. For p>B/2 the
sum of these nonnegative corrections over the first k steps
is O(2^k/B)=o(1), uniformly here. Thus outside a
relative o(1) of the actual sample,
```
log T^k(p)=log p+k((log 3)/2-log 2)+o(k).
```
All logarithms in this display are natural. This is a
finite-time negative-drift result with a genuine
prime-cohort anti-concentration estimate, even though
opposite exceptional cylinders have rigorous positive
populations within the same range.

It must not be replaced by Tao's full almost-bounded
orbit theorem: the latter (Theorem 1.3 in the cited
paper) is about almost all positive integers in
logarithmic density and requires a deeper transport
argument. Our sample is a thin set of nonterminal
actual primes; constant-factor finite cylinders do not
give near-uniform distributions after first passage or
an iterable late-time estimate. The present argument
proves neither the Collatz conjecture on this set nor
infinitely many twins. It retains explicitly the
same real composite eligible neighbors and both private
high generations of Round 19.
