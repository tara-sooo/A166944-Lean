# Real leaf characters of the complete signed shifted-prime DAG

Independent audit, 2026-12-27. The theorem below concerns the original complete set of rational primes; it is not true merely by testing a thin Chen cohort. It identifies a real periodic invariant overlooked by single odd-prime modulus arguments, and proves fixed-character pretentious divergence for all the remaining real leaf characters. It gives an actual equidistribution statement on **integers**, not on the prime rows of a simultaneous comparison. The twin-prime conjecture remains open in this work.

## 1. The complete DAG and the periodic exception

For every positive integer n coprime to six define e(n)=1 if n=1 mod 6 and e(n)=-1 if n=-1 mod 6. Thus T(n)=n-2e(n) is an involution on the pairs {6j-1,6j+1} (we work with n>3). For a prime p>3, stop if T(p) is also prime; otherwise attach all prime factors of T(p), counted with multiplicities. Each child is at least 5 and at most (p+2)/5<p, so this gives a finite rooted tree with at least two children at every nonterminal node. Identify the two members of each twin pair as the same leaf type.

Let Phi(p) be the vector of leaf multiplicities in the free abelian group on those twin pairs, and extend it completely additively to all n coprime to six. It is unique given these leaf coordinates. The free group statement follows by triangular elimination of each non-twin prime; the twin-pair relations identify exactly the two leaf generators. In particular finite rank is equivalent to the finiteness of the set of twin pairs, not already a proved bound.

Assign arbitrary signs to the twin-pair leaf types. This defines a real completely multiplicative g(n) in {1,-1} on (n,6)=1 by evaluating Phi(n). For every true prime p>3, the defining identity is

    g(p)=g(T(p)).                                            (1)

Conversely every such completely multiplicative real-valued g satisfying (1) comes from exactly that assignment. The ordinary real Dirichlet character chi_12=chi_{-4} chi_{-3} is a nontrivial example of (1): T reverses both the residue sign at 3 and the odd class at 4. Its values on both members of a twin pair coincide. E.g. {5,7} has value -1, {11,13} has value +1. This is the invariant periodic residue class that must not be discarded.

Write h(n) for any fixed real Dirichlet character on the units of a modulus, and replace it by its primitive inducing character where needed. If on every simultaneous unit residue of n,T(n), coprime to six, one has h(n)=h(T(n)), then on the integers coprime to six its primitive restriction is either the principal character or chi_12. Here is a direct proof.

* At any odd prime ell the real character factors through ell, since the kernel of reduction from ell^a has odd order. For ell>=5, fix e(n)=+1 and fix all other local coordinates; by CRT the quotient h_ell(a)/h_ell(a-2) must be constant c for all a,a-2 units modulo ell. Put a=2k for k=2,...,ell-1. This gives h_ell(k)=c^{k-1}. At k=2,4 multiplicativity forces c=1. Thus this local character is principal.
* At 3 the only nonprincipal real character is the residue sign, and its quotient is always -1.
* At a power of 2 the real characters factor through mod 8. The nonprincipal ones are chi_{-4}, chi_8 and their product. For e(n)=+1, a=1 and a=3 mod 8 already give distinct values of chi_8(a)/chi_8(a-2), whereas chi_{-4} reverses sign in both cases. So only chi_{-4} and the principal character can occur. The constant signs at 2 and 3 must cancel. This leaves exactly the two claimed primitive restrictions.

In this calculation all unit residues actually can be populated by primes via the fixed-modulus prime number theorem. Merely testing previously known twin pairs would not establish this classification for a periodic candidate.

## 2. Fixed-character rigidity, already without hypothetical finite rank

For a real g as in (1), if a fixed real Dirichlet character chi satisfies

    sum_{q>3 prime, chi(q) nonzero}
        1_{g(q) != chi(q)}/q < infinity,                    (2)

then on all n coprime to six g is exactly 1 or chi_12. In particular any real leaf character different from those two has divergent pretentious distance to every fixed Dirichlet character.

We give the proof, including the reason to use harmonic prime counts. Put B={q>3 prime, chi(q) nonzero, g(q)!=chi(q)}. Primes dividing the conductor are finite and can first be omitted. The uniform upper bound for q>=5 is

    sum_{5<=p<=X prime, q|T(p)} 1/p
        << (1+loglog X)/q.                                  (3)

Indeed T(p) is p plus or minus 2, so p belongs to one of the two nonzero classes modulo q. At p<=2q there are only O(1) possibilities, all >=q-2 (p=2 is excluded). For p>2q, apply the Brun--Titchmarsh bound to each class and partial summation: the requisite integral is at most
    (C/q) integral_(2q)^X dt/(t log(t/q)),
bounded by the right-hand side of (3). This bound also handles q between X and X+2 by the first range; greater q cannot divide T(p). The constant in (3) is absolute. It does not assume any distribution theorem for prime-pair correlations. For the classical bound see Montgomery--Vaughan's inequality as in [Motohashi, *On the Brun--Titchmarsh theorem*](https://projecteuclid.org/journals/journal-of-the-mathematical-society-of-japan/volume-34/issue-1/On-the-Brun-Titchmarsh-theorem/10.2969/jmsj/03410095.pdf).

Suppose first that chi is not one of the two periodic exceptions of section 1. Choose a simultaneous unit class a modulo the conductor and 6 with chi(a)!=chi(T(a)), and hold this class (including e(a)) fixed. For every q in B up to Y, avoid the extra class p=2e(a) mod q. A q already dividing the fixed conductor has no such additional condition, since T(a) is a unit there. At each other q, this removes one from its q-1 possible prime-unit residue classes. The surviving finite set of unit classes has harmonic prime mass

    c_Y loglog X + O_Y(1),      c_Y>=c>0,                   (4)

by the fixed-modulus prime number theorem and partial summation. Here c can be chosen independent of Y: the extra density product is bounded below by the positive convergent product over q in B of (1-1/(q-1)), thanks to (2).

The harmonic mass of primes p themselves in B is bounded. By (3), the harmonic mass whose actual T(p) has some remaining bad prime factor q>Y is at most C(1+loglog X) sum_(q in B,q>Y) 1/q. Choose Y large enough that its coefficient is smaller than c/4, and only then let X grow. On a set of positive harmonic prime density inside (4), every prime factor of T(p) is unramified and agrees with chi, and p itself agrees with chi. Multiplicativity and (1) give chi(p)=chi(T(p)), contradicting the chosen class. This proves that any chi satisfying (2) has the claimed periodic restriction.

For either invariant primitive choice chi0=1 or chi12, agreement outside a harmonic-summable bad set can in fact be improved to exact agreement. Replacing the possibly imprimitive chi by chi0 only changes finitely many prime values in (2). If there is one bad q0>=5, choose a fixed six-lattice prime sign e and a unit progression modulo q0^2 with p-2e=q0 mod q0^2. Thus v_(q0)(T(p))=1. Avoid all other bad prime factors q<=Y of T(p) and use the same product lower bound and harmonic tail upper bound (3). Excluding p itself bad costs bounded harmonic mass as before. On the resulting positive harmonic-density set the ratio g(T(p))/chi0(T(p)) is exactly -1, whereas g(p)/chi0(p)=1. Both g and chi0 satisfy (1), a contradiction. Hence no such bad q0 exists. This proves the asserted rigidity, with all finitely many exceptional conductor primes accounted for.

For any fixed nontrivial real leaf character g not equal to chi12, also

    sum_{q>3} (1-Re(g(q) conj(chi(q)) q^(-it)))/q = infinity   (5)

for every Dirichlet character chi and each fixed real t. For t=0 and chi real this is (2). Otherwise, at unramified primes use |g(q)|=1 and g(q)^2=1: for the unit complex number z=g(q)conj(chi(q))q^(-it), one has 1-Re(z^2)<=4(1-Re z). The prime harmonic sum of z^2=conj(chi(q))^2 q^(-2it) is bounded if chi^2 is nonprincipal or t is nonzero. For fixed chi,t this follows by partial summation from the usual fixed-modulus PNT (if chi^2 is principal and t≠0, the main integral is a constant multiple of integral_1^(log X) exp(-2it u) du/u, which stays bounded). Thus the divergent prime harmonic sum gives (5). There is no assertion of uniformity when chi or t grows with X.

## 3. The ensuing genuine integer equidistribution, under finite rank

Suppose the set of twin-pair generators has finite cardinality r. Write V=F_2^r. The character of V corresponding to chi12 is denoted psi12 and is nontrivial, since its value on {5,7} is -1. Every other nontrivial character psi of V defines g_psi(n)=psi(Phi(n) mod 2) satisfying (5). Extend these multiplicative functions by zero at n divisible by 2 or 3.

By the standard mean-value implication of Halasz's theorem, a bounded multiplicative function with divergent pretentious squared distance to n^(it) for every fixed real t has mean zero. Applying it to every nontrivial g_psi except the periodic exception, and using the ordinary mean of the nonprincipal character chi12 for that exception, proves

    # {n<=X: (n,6)=1, Phi(n) mod 2 = v}
         = X/(3*2^r) + o(X)             for each v in V.    (6)

This follows by summing the finite additive-character orthogonality identity over n. For Halasz's mean-value formulation see [Granville--Soundararajan, *Multiplicative Number Theory: The Pretentious Approach*](https://dms.umontreal.ca/~andrew/PDF/PretendBook050111.pdf), Chapter 4. The same proof applied after twisting by every character of a fixed modulus M divisible by 12 gives, for a unit class a modulo M,

    # {n<=X: n=a mod M, Phi(n) mod 2 = v}
       = (1+chi12(a)*psi12(v)) X/(M*2^r) + o_M(X).          (7)

In detail only the principal and chi12 matches can give a nonzero mean: after twisting by their corresponding characters of the modulus, the function is the indicator of the units of M, of ordinary mean phi(M)/M. Formula (7) is zero in the locally incompatible case, as it must be from the exact character identity. This is not independent-probability modeling of the prime-factor trees.

**Scope and next use.** The theorem gives fixed-character nonpretentiousness for the genuine leaf map; it is not a proof of uniform mixing on a growing set of leaf colours, and (6)--(7) concern all integers, not prime n or a polynomial-rough prime-conditioned subset. It does not prove that the rank r is infinite. In particular substituting (6) into a rare-event prime-pair count would require an additional result. A useful future application would be an independently justified simultaneous comparison with actual complete-prime rows for these nonperiodic leaf characters, or a uniform comparison at the growing precision required to distinguish true terminal leaves. Such a comparison is not supplied just by fixed-character Halasz.

## 4. Stronger version: every finite-order character, and all fixed finite quotients

The restriction to real characters in sections 1--3 is not necessary. Let g take values in roots of unity of one fixed finite order, with g(p)=g(T(p)) for every p>3. Then g is determined by its values on the twin-pair leaf types. It has divergent fixed-pretentious distance to every fixed Dirichlet character and every fixed archimedean parameter t, unless g is the principal character or chi12 (and the matching twist at t=0 is used).

First strengthen the periodic classification itself to arbitrary complex Dirichlet characters. The separate CRT argument in section 1 shows that at each prime-power component the quotient chi(a)/chi(a-2) must be constant for e(a)=+1 and all simultaneous unit inputs of that component.

* For a modulus ell^b, ell>=5, the residues a=2k (k=2,...,ell-1) still give chi(k)=c^(k-1) and chi(4)=chi(2)^2 forces c=1. This works before descending the prime-power conductor: the relevant unit representatives are the same integers. For b>=2, the ensuing equality chi(k)=chi(k-1) whenever k,k-1 are units gives chi(1+ell u)=chi(2+ell u)=chi(1+ell u/2), with division interpreted modulo ell^b and chi(2)=1. Now take u=2ell^(b-2). It follows that chi(1+2ell^(b-1))=chi(1+ell^(b-1)). The former group element is the square of the latter, so the character is trivial on the kernel of reduction to ell^(b-1). Descend inductively to get the principal character.
* For a modulus 3^b, take a=1+3u. The constant is chi(-1)^(-1) by u=0, so chi(1+3u)=chi(1-3u). For b>=2 take u=3^(b-2). The two units are inverse in the kernel of reduction to 3^(b-1), a cyclic group of order three. Equality of their character values forces that kernel character to be trivial. Descend to modulus three, leaving exactly the principal and the residue sign.
* For a modulus 2^b, a=2j+1 ranges over all odd residues in the fixed e=+1 class. The constant quotient implies chi(2j+1)=c^j. Comparing chi(9)=chi(3)^2 gives c^4=c^2, so c=1 or -1. These are precisely the principal character and chi_{-4}, interpreted on the modulus where they exist.

The constants at 2 and 3 again must multiply to one. Thus the only invariant primitive characters, even without the real restriction, are 1 and chi12.

For fixed t=0, if the pretentious sum in (5) converges, at unramified primes the ratio g(q)conj(chi(q)) ranges in a fixed finite group of roots of unity. Any value other than one contributes at least a fixed positive amount before division by q. Therefore the bad-prime harmonic sum (2) is finite. The proof of section 2 uses only exact agreement at the good prime factors and a nonidentity ratio at an exactly-once pinned q0. It applies unchanged to this finite group. In the invariant case it proves g=chi everywhere on the coprime-to-six domain. For fixed t≠0, let D be a common multiple of the orders of the two finite-order functions on unramified primes. If z=g(q)conj(chi(q))q^(-it), then z^D=q^(-itD). The inequality 1-Re(z^D)<=D²(1-Re z) and the PNT harmonic estimate with nonzero fixed frequency tD again prove divergence of the pretentious sum.

Suppose there are r twin-pair leaf types and fix any integer m>=2. The same finite-character orthogonality and Halasz calculation now give, for every v in V_m=(Z/mZ)^r,

    # {n<=X: (n,6)=1, Phi(n) mod m = v}
           = X/(3 m^r) + o_m(X).

In any fixed unit residue a modulo M with 12|M, the more precise count is

    # {n<=X: n=a mod M, Phi(n) mod m = v}
         = X/(M m^r) + o_(m,M)(X),                if m is odd,

    # {n<=X: n=a mod M, Phi(n) mod m = v}
         = (1+chi12(a)*psi12(v mod 2)) X/(M m^r)
               + o_(m,M)(X),                      if m is even.

Indeed chi12 cannot factor through an odd-order quotient: it is nontrivial of order two. In the even case its linear sign restriction is the only possible additional periodic term. These are stronger actual integer statements about the finite-rank hypothesis and exact nonperiodicity of each individual nonconstant leaf observable. They still do not give the corresponding prime distribution, nor a uniform estimate as m grows with X. Especially one must not set m larger than a multiple of log X and then use the fixed-m argument to conclude the existence of a high prime with all leaf coordinates zero.
