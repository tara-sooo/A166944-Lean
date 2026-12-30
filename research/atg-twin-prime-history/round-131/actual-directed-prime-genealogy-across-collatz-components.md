# Genuine directed prime-genealogy edges between specified ordinary Collatz components

This continues R130's actual prime-with-sifted-neighbor theorem, on its genuine relative scale. It does not infer a fixed-power-rough result from the unsifted prime TV comparison alone. The external inputs are Dirichlet GRH (the R130 uniform progression variance), the paper-level finite translation estimate [PT] Thm 13.19 and (13.25) for the ordinary shortcut (the standard case attributed there to Leen), and, when every actual component is to be covered, the independently source-checked [U], Part II §3 (positive upper density of each nonempty exact invariant color). The optional natural-density theorem of Leen is a separate additional input; its full primary proof has not been independently retrieved. The result supplies genuine nonterminal edges, not any new twin-prime pair.

## 1. Prescribed children and exact multiplicities

Fix an actual ordinary Collatz component C1 with positive mass b_x >= b>0 on unbounded dyads (x,2x]. Fix any nonempty finite multiset of genuine prime labels q_i>3, expressed as the prescribed product

    d=product_i q_i^{e_i}>1

over distinct q_i with fixed e_i>=1. They need not belong to the same ordinary component, and may include known true terminal labels if so desired. Put

    Q0=6 d rad(d).
    
Choose the single reduced class r0 mod Q0 enforcing

    p=5 mod 6,     p+2=d mod d rad(d).

Equivalently p+2=d a with a=1 mod rad(d); the orientation additionally gives a=d^(-1) mod 6. The class is reduced since its q_i residue is -2, and it is a unit at 2 and 3. On this class, v_{q_i}(p+2)=e_i exactly. Thus pinning d does not force the residual a to carry a further selected factor. Every such sufficiently large actual prime p has genuine D(p)=p+2 composite and all the q_i as true proper children.

We shall prove that for some fixed eta>0 depending on b,d, on every sufficiently large dyad in the supplied sequence there are >>_{b,d} x/(log x)^2 actual primes p in C1 and this fixed class satisfying simultaneously:
* a=(p+2)/d is x^eta-rough, with at most a fixed number of prime factors counted with multiplicity;
* **no** prime factor of a is either endpoint of a genuine twin pair;
* p and the literal p+2 coalesce at a common ordinary shortcut time <= floor(log_2 x/4), with the same number of odd steps; in particular both lie in C1.

All properties concern the same actual prime roots.

## 2. Fixed-modulus extension of the genuine relative sifted-component comparison

Set L=log x, z>=3. For an exact invariant f:positive integers -> [0,1], write b_x(f)=x^(-1) sum_{x<n<=2x} f(n) and

    C_x^(d)(f,z) = x^(-1) sum_{x<p<=2x, p=r0 mod Q0,
                              P^-( (p+2)/d )>z} (log p) f(p),

    V_d(z) = product_{3<=ell<=z, ell prime, ell not dividing Q0}
                                      (1-1/(ell-1)).

Here the residual is a positive integer on the pinned class; all primes dividing Q0 are already absent from it. In particular V_d(z) is comparable, with fixed d-dependent constants, to 1/log(2z).

Use the following precise R130 inputs, with their original assumptions, not a new uniformity assertion about arbitrary prime subpopulations:
- [PT] finite binary-class balanced translation failure is O(sqrt((1+log(2+|j|))/(s0+1))) for classes modulo 2^s0.
- Under Dirichlet GRH, R130's true-prime progression short-block mean absolute error (4) is O(x sqrt(h) L^2 + h L), uniformly for odd modulus at most x^(1/20), reduced class and h=o(sqrt(x)), in its stated range. This estimate concerns prime counts only.
- The dimension-one upper and lower fundamental lemma with level D and sieve cutoff z has relative error epsilon(s) -> 0 as s=log D/log z -> infinity for densities 1/phi(r) on squarefree sieve moduli; removing finitely many fixed primes preserves this with fixed constants.

We adapt the relative proof of R130 parts 1--2.

First, on each binary class modulo Q=2^s0, s0=floor(log_2 x/4), combine the fixed pin Q0 by CRT (even classes are empty). The free progression interval has length comparable to x/(Q Q0) >>_d x^(3/4). At any odd prime ell not dividing Q0, the two forms p and a have different roots: p=0 mod ell and p+2=0 mod ell are distinct and d is a unit. Sieve p up to the same small fixed power as R130 (a true large prime automatically passes) and a up to z. Omit the finitely many primes dividing Q0. The proof of the R130 two-root/one-root Selberg upper, with the same small square radius and Euler-product truncation, gives the uniform count

    O_d( x V_d(z)/(Q L) )

per binary class, for z<=x^epsilon0 with epsilon0 sufficiently small absolute. The fixed modulus only changes constants and interval length by fixed factors, and the power-small rounding remains negligible. Thus translating f(p) by any j<=h costs, on the actual pinned primes with rough residual, at most

    O_d( x V_d(z) sqrt((1+log(2h))/L) )

in log-weight mass. This retains the roughness gain before any auxiliary divisor expansion. The equality on good binary classes is actual balanced merge of the two ordinary orbits, so exact invariance is sufficient.

Average f(p-j) over 1<=j<=h. After interchanging finite sums and shifting the endpoints, the inner sum counts the same pinned primes with rough residual in the actual moving short interval (n,n+h]. The two end strips cost O(h L) in unnormalized log-weight, because the original averaged weights are at most one per position. Roughness itself has not been translated or claimed invariant.

For a squarefree sieve divisor r supported on primes <=z not dividing Q0, r divides a exactly when p=-2 mod r. Combined with p=r0 mod Q0, this is a single reduced class modulo Q0 r. Since p>2 already forces its odd parity, the class may instead be expressed modulo the odd modulus Q0 r/2, which has the same Euler phi value. We may apply the exact R130 short-block prime-progression variance to that odd modulus. Choose a fixed slack so that Q0 D <= x^(1/20) for large x; the constant Q0 is fixed beforehand.

Apply the upper and lower fundamental-lemma divisor sums pointwise to the actual prime subset of each short interval, multiply by f(n)>=0, and sum n. The prime density for a divisor r is 1/phi(Q0 r)=g(r)/phi(Q0), where g(r)=1/phi(r), because the moduli are coprime. Its fundamental-lemma product is precisely V_d(z). Thus the R130 derivation, including absolute summation over at most D divisor terms and both end strips, gives

    | phi(Q0) C_x^(d)(f,z) / V_d(z) - b_x(f) |
      <<_d sqrt((1+log(2h))/L) + epsilon_d(s)
             + D L^2 log(2z)/sqrt(h) + (h+D)L log(2z)/x.          (1)

Here s=log D/log z, h=ceil(D^4 L^12), and the constants are uniform in f. The h-dependent end correction coming from the prime progression short-block L1 bound is included in the last term after summing D terms and dividing by h. We do not apply the unsifted prime TV statement directly to a set of relative density 1/L.

Now take f=1_{C1}. First choose s so large that the dimension-one sieve error in (1), with its fixed d-dependent constant, is smaller than b/8. Next choose delta0>0 sufficiently small, strictly below 1/20 with the required fixed modulus slack, so that the square-root translation term at D=x^delta0 is smaller than b/8. Set eta=delta0/s<epsilon0, z=x^eta. The other two errors in (1) are o(1), since sqrt(h)>=D^2 L^6 and h<x^(1/3). The supplied dyadic mass b_x>=b therefore gives

    sum_{p pinned and residual z-rough, p in C1} log p
         >= (b/2) x V_d(z)/phi(Q0).

As log p=L+O(1), this yields >>_{b,d} x/(L log z) = >>_{b,d} x/L^2 actual primes. Unlike the unpinned R130 theorem, no subtraction of true twins is needed: p+2=d a is already composite for every large p in our class. The residual a is at most (2x+2)/d and has Omega(a) <= log((2x+2)/d)/(eta L) <= K(b,d) with multiplicity.

## 3. Remove every true terminal from the residual, and enforce literal balanced repair

Write E_all for all genuine terminal primes, both lower and upper endpoints of the true twin pairs. Brun's upper bound gives pi_{E_all}(u) << u/log^2 u, and sum_{t in E_all, t>z}1/t << 1/log z. In a retained row only t>z can divide a.

For z<t<=x^(1/4), fix one such actual terminal factor and write a=t v. Then p=d t v-2 is a true prime and v is z-rough. The variable v has interval length comparable to x/(d t) >>_d x^(3/4). The R130 mixed upper sieve for the prime form and v-rough form gives O_d(x/(t L log z)), uniformly after ignoring the original fixed pin and excluding primes dividing d t from the sieve at bounded extra cost. The fixed primes in d and the single large prime t only modify harmless local factors. Summing over the actual terminal factors in this range costs O_d(x/(L log^2 z)).

For t>x^(1/4), write a=v t, with v<=2x^(3/4)/d and v z-rough. Fix v. All three values

    t,    t+sigma 2,    d v t-2

are genuine primes for sigma=+1 or -1 according to whether t is the lower or upper mate. These forms are pairwise nonproportional: in particular d v>=5 rules out the coincident-form case d v=1 at sigma=-1. The uniform three-form Selberg upper (as in the R128 full terminal-fingerprint proof) on the t interval of length comparable to x/(d v) yields O_d(x (log(2L))^C/(v L^3)); the bad-prime product is at most a fixed power of loglog x, from the nonzero determinant factors d v and d v +/-1. We may omit the pin and extend endpoints before upper bounding. Sum over the rough v using the elementary Euler-product upper sum_{v<=2x, P^-(v)>z}1/v << L/log z. The large factor loss is O_d(x (log(2L))^C/(L^2 log z)).

Collectively these are o_{b,d}(x/(L log z)) at our fixed eta. The complete terminal-free residual requirement, for both signs not merely lower labels, retains the positive supply.

Finally the PT balanced-merge failure at fixed displacement +2 has binary-class proportion O(1/sqrt(L)) at s0=floor(log_2 x/4). The **same** pinned prime/rough-residual upper used in Section 2 sums that failure over actual classes to O_d(x/(L log z sqrt(L))). Therefore all but a negligible fraction at our retained scale have the actual balanced ordinary coalescence of the literal p,p+2. Dropping this negligible exceptional population proves all the properties in Section 1.

## 4. Arbitrary specified ordered pairs of actual ordinary components

By [U]'s checked positive-upper-density theorem, every actual ordinary component C1 has a positive fraction on some unbounded sequence of dyads. (Otherwise the dyadic decomposition of initial intervals would make its upper density zero.) Thus Section 1 applies to every C1 under the stated external inputs. It does not require its natural density to exist. If the separate externally reported invariant-set density theorem of Leen is added, each fixed component has a positive natural density and the conclusion strengthens to **all sufficiently large dyads**.

For any second actual component C2, R130's genuine prime-sampling theorem on RH, with [U], supplies infinitely many true primes in C2. Dirichlet GRH includes RH. Choose one fixed genuine q>3 in C2 before doing the above parent construction. Indeed q may be chosen nonterminal, because the actual terminal primes have global count O(x/L^2), a lower order than the positive fraction inside this component on its prime-supplying dyads. Now take d=q^e for any fixed e>=1. There are infinitely many true proper directed ATG edges

    p in C1  ->  q in C2,

with literal p,p+2 balanced in C1, exact valuation e, and terminal-free fixed-power-rough residual as just proved. If q is chosen nonterminal then the whole neighbor p+2 has no terminal factor. This also works simultaneously with any finite prescribed set of prime children and fixed multiplicities (possibly drawn from several components), by the same fixed collective d.

If C1 and C2 are distinct, these are genuine **cross-component** edges. There is no conflict with the actual ordinary local coalescence of p,p+2: it says nothing about their prime factors. In particular, if a bad ordinary component exists, we can use the basin of 1 for C1 and that bad component for C2, or vice versa. Under the stated external inputs this creates genuine arithmetic witnesses to failure of multiplicative preservation of B: for example B(p+2)=1 with a prime divisor q having B(q)=0, on infinitely many actual primes p with balanced p,p+2. The conclusion is conditional on the existence of that bad component; it neither proves nor disproves ordinary Collatz.

## 5. Exact boundary with the old signed comparison

The true prime parent, its literal neighbor, the directed proper child and all residual-factor restrictions in this theorem coexist on the same physical population. This is a new positive arithmetic supply mechanism, not merely a symbolic graph interpretation. It also supplies the nonterminal rows in any prescribed ordinary component without assuming a twin-prime lower.

But it does not supply the signed residual in R124. Our pinned q_i are fixed before the scale tends to infinity; those fixed prime factors are below that ledger's positive-power cutoffs in its hard-rough parent sector. The residual rough exponent eta depends on the component and fixed modulus; the bounded multiplicity count does not force a semiprime or retain the specific R124 geometry. A new signed comparison respecting those exact original weights, or a relative extension uniform on moving positive-power actual child cohorts, would be needed. In particular no lower for a genuine prime mate in place of the residual almost-prime is obtained. The two original conjectures remain undecided.
