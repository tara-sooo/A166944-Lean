# R85: actual prime-supported Collatz cylinders and their composite-neighbor controls

We transfer the sharp R84 stopping-word law onto genuine ordinary primes, with simultaneous exact low congruence labels. A Fourier summation substantially extends the depth accessible under Dirichlet GRH beyond the individual-AP square-root range. We then prove genuine non-twin controls with the same Collatz observations and an actually rough adjacent integer. This is an ordinary prime-slab theorem, NOT a theorem for the special full-A parity carrier of R44 or a proof of a twin-prime correlation.

## 1. A Fourier prime estimate for a whole rare word family

Let x be large, L=log x, H=log L, q=2^k for k>=1. Let A be any nonempty subset of the odd residue classes modulo q, and put a=|A|. Let D be odd and B a nonempty set of unit residue classes modulo D of size b. For now assume all moduli in an AP are at most x^C for a fixed C.

Use Dirichlet GRH as external input (the public Dedekind ERH theorem, OpenAI/math #384, implies it via cyclotomic fields; this is not an independent local Lean replay). The ordinary explicit formula and partial summation then give, uniformly in all Dirichlet characters modulo such moduli, including the imprimitive ones,

    sum_{x<p<=2x} chi(p)
      = 1_{chi principal} Li(x,2x) + O_C(sqrt(x) L^C1),              (1)

where Li(x,2x)=integral_x^{2x} dt/log t. Removing primes dividing the modulus in an imprimitive principal term costs O(log modulus), included in the error. The fixed value of C1 is immaterial. This is only the standard one-prime consequence of GRH: there is no two-prime hypothesis.

For each odd squarefree d coprime to D, the condition

    p mod q in A,   p mod D in B,   p=-2 mod d

selects ab unit classes of the group modulo qDd. For its indicator f on that unit group the normalized Dirichlet Fourier coefficients satisfy

    sum_chi |fhat(chi)|^2=ab/phi(qDd),
    sum_chi |fhat(chi)|<=sqrt(ab).

Indeed the first identity is Parseval and the second is Cauchy. Applying (1) after the Fourier expansion yields the uniform estimate

    T_d = Li(x,2x) ab/[phi(q)phi(D)phi(d)]
              + O(sqrt(x ab) L^C1).                                (2)

The absolute coefficient norm does NOT grow as ab (as would summing the individual AP errors). This is the main depth improvement. More generally (2) holds for any prescribed reduced residue mod d. No smoothness or independence of the selected A and B is needed (their product here comes from CRT). With a general not-necessarily-product subset of reduced classes the analogous error is sqrt of its cardinality.

## 2. Exact rough-neighbor law on the same actual prime rows

Choose an auxiliary cutoff w>=5 with log w * H^2=o(L), for example w=exp(sqrt(L)). Let D=x^o(1) be odd, divisible by 3, with every prime divisor <=w. Assume B is compatible with the requirements that p=5 mod 6 and its neighbor p+2 have no prime factor dividing D: specifically every b0 in B is 2 mod 3 and b0 is neither 0 nor -2 modulo each prime dividing D. Higher prime-power valuation/residue labels can be included in D and B. Define the natural conditional Euler product

    V_+(w;D)=product_{3<=ell<=w, ell not dividing D}
                       (1-1/(ell-1)).

Here 3 divides D, so its factor is absent. Because g(ell)=1/(ell-1) for ell>=5, the product is bounded below by c/log w independently of D.

Suppose for some fixed epsilon>0,

    q^2 D^2/(ab) <= x^(1-epsilon).                                  (3)

Then the actual genuine prime count

    T_{A,B}(w)=#{x<p<=2x prime:
                   p mod q in A, p mod D in B, P^-(p+2)>w}

satisfies, uniformly for these data,

    T_{A,B}(w)=(1+o(1)) Li(x,2x) ab/[phi(q)phi(D)] V_+(w;D).        (4)

Proof: primes dividing 2D already cannot divide p+2. For the remaining primes <=w apply the ordinary inclusion-exclusion truncations of consecutive even and odd degree J~H^2. They give pointwise upper/lower bounds on the indicator of no bad prime. A polynomial term corresponds precisely to (2) with d squarefree, d<=w^J=x^o(1), coefficient 1 or -1. There are x^o(1) terms. In the independent local model (not on actual p), the sum of the bad means is O(H); the absolute gap of the truncations is at most (C H)^J/J!, which is smaller than any fixed inverse log power. Since V_+(w;D)>=c/log w, the model main is accurate relatively. The entire actual arithmetic rounding error is at most x^o(1) sqrt(x ab). Relative to the main in (4), this is at most

    x^o(1) qD/sqrt(x ab) <= x^(-epsilon/2+o(1)).

This proves (4) for arbitrary selected actual congruence labels and no approximation of individual trajectory states.

We can make the same actual prime population demonstrably NON-TWIN. There is a fixed sigma>0, sufficiently small depending on epsilon, such that

    #{p counted in T_{A,B}(w): p+2 prime}
       <<_epsilon Li(x,2x) ab/[phi(q)phi(D)] V_+(x^sigma;D)
       <<_epsilon (log w/L) T_{A,B}(w).                             (5)

For completeness an elementary supported upper polynomial suffices. Put y=x^sigma, divide its primes into bands (y^{exp(-j-1)},y^{exp(-j)}] down to 5, ignoring primes dividing D. In each band the g-harmonic sum is bounded by an absolute constant, by Mertens' theorem. Take its even Bonferroni upper polynomial U_j of degree J0+2j with J0 fixed positive even; U_j is nonnegative and is at least the zero-bad indicator. The independent model expectation of U_j differs from the zero-bad product by at most C^(J0+2j+1)/(J0+2j+1)!. The zero-bad product of each band is bounded below by an absolute constant since all g<=1/4. Thus the product polynomial U=prod_j U_j majorizes complete y-roughness and has model expectation at most an absolute constant times V_+(y;D). Its terms are squarefree and distinct expansions have unique selections in the disjoint bands, so coefficients have absolute value at most one. Its support has

    log d <= log y * sum_{j>=0}(J0+2j)exp(-j) = C2 sigma L.

Choose sigma so that C2 sigma<eta<epsilon/4. The number of terms is <=x^eta; each uses (2). The summed error relative to Li(x,2x) ab V_+(y;D)/[phi(q)phi(D)] is <=x^(eta-epsilon/2+o(1))=o(1). A prime p+2 is y-rough in this height range. Finally, since all prime divisors of D are <=w and y>w for large x, Mertens' theorem gives

    V_+(y;D)/V_+(w;D)
        =product_{w<ell<=y}(1-1/(ell-1)) << log w/log y.

This establishes (5). In particular (4) remains precisely valid in relative order and leading constant if all true twins are EXCLUDED. It is a true positive supply of ordinary-prime rows with composite p+2 even at W=exp(sqrt L), not a supply on the full special A(u).

There is also a positive tagged version without using (5). One may prescribe an extra genuine prime r>w with p+2 divisible by r, as long as r^2 q^2 D^2/(ab)<=x^(1-epsilon). In (2) the extra reduced residue p=-2 mod r costs exactly 1/(r-1) in the main, and the Fourier coefficient norm is unchanged. The same proof of (4) applies. For r in a fixed-polynomial band [x^delta,x^(2delta)] with 4delta of unused exponent margin, summing the relative mains gives a positive constant times the untagged main; every actual p+2 contributes to at most O_delta(1) such tags by its size. Thus one may require actual polynomial-size composite labels as well, within the stated margin. This extra tag result is not needed for the full removal of true twins in (5).

## 3. Sharp Collatz stopping tail among the genuine primes

Use the accelerated Collatz map T(n)=n/2 if even, T(n)=(3n+1)/2 if odd. Let tau(n)=inf{j>=1:T^j(n)<n}. R84 proves that the set of nonnegative slope-prefix words of length k has cardinality

    a_k asymp 2^k k^(-3/2) exp(-I k),    I=0.0346881852....

Every such word starts with the odd letter (the even logarithmic slope is negative). Thus each belongs to a unit residue modulo q=2^k. Moreover for k bounded away by a fixed fraction from log_2 x, the actual property tau(n)>k is EXACTLY that the word belongs to this set, by R84's Ck2^k<x criterion. We now take A to be that genuine survival-word set.

The condition (3) is implied, for D=x^o(1) and any nonempty B, by

    k <= (1-epsilon') log x/(log 2+I)                              (6)

with any fixed epsilon'>0; choose epsilon slightly smaller than epsilon'. Indeed q^2/a_k asymp k^(3/2) exp[(log 2+I)k]. The depth in (6) is approximately 0.95234(1-epsilon') log_2 x, far past the half-log depth available from summing individual GRH AP errors. It still lies in the actual word equivalence range of R84.

Combining (4)--(5), we obtain the actual statement

    #{x<p<=2x prime: tau(p)>k, p mod D in B,
                         P^-(p+2)>w, p+2 composite}
       asymp [x/L] [b/phi(D)] V_+(w;D)
                         k^(-3/2) exp(-I k),                       (7)

uniformly for k in (6), with fixed margin. In fact (4) gives the more precise explicit a_k/phi(q) factor instead of the asymp k term. Every counted p has p=5 mod 6, so its first ATG neighbor on the lower-prime side is p+2, and it is a real nonterminal row. If w=exp(sqrt L), D fixed, and k near (1-epsilon')L/(log2+I), (7) has x-exponent 1-(1-epsilon')I/(log2+I), with logarithmic factor L^-3. If the neighbor roughness restriction is dropped, the same argument gives ordinary prime survival main of order (x/L)k^-3/2 exp(-Ik), with logarithmic factor L^-5/2 at proportional k. The limiting accessible exponent as epsilon' decreases to zero is log2/(log2+I)=0.95234.... The R84 all-integer exponent 0.9499555... at the FULL complete residue scale remains a separate result; we do not claim prime transfer to that full scale under GRH.

Arbitrary additional simultaneous finite Collatz observations of p and p+2, including their two length-k word profiles, are determined by p mod 2^k. One may choose any A encoding those observations. In the range C k2^k<x the finite no-descent tests on each actual integer are likewise exact word predicates. Thus (4) and (5) apply to the joint observation whenever (3) holds; no independence of the two words is assumed. Likewise exact low-divisor tests on integral affine forms in p, expressed by the same CRT labels B, can be retained. Testing the genuine primality of a further free quotient is NOT an ordinary finite congruence label and is outside this argument.

## 4. Model comparison, all finite-word TV, and a real support obstruction

Consider now the actual integer Cramer rows in (x,2x] with both p and p+2 w-rough, the same CRT labels B, and p mod q in A. Here p is the variable name, not assumed prime. Let

    V(w)=product_{ell<=w}(1-1/ell),
    Lambda_w(p)=1_{P^-(p)>w}/V(w).

The local two-root product for primes not dividing 2D is V_2(w;D)=prod_{3<=ell<=w,ell not dividing D}(1-2/ell). The actual integer CRT count with the weight Lambda_w(p) has main

    x ab/(qD) * V_2(w;D)/V(w)
      = x ab/[phi(q)phi(D)] V_+(w;D).                             (8)

The identity is exact locally: (1-2/ell)=(1-1/ell)(1-1/(ell-1)), and all primes dividing 2D occur in V(w); the fixed reduced residues remove these factors by 2D/phi(D). The hypothesis that D is w-smooth makes this normalization literal. The same even/odd Bonf truncations, now using the two forbidden residue classes at each remaining prime, prove (8) with relative 1+o(1) for qD<=x^(1-epsilon) (rounding for each d is <=ab 2^omega(d), with total x^o(1)ab). Thus the genuine log-weighted prime side of (4) has exactly the same leading local normalization as (8); the exclusion of genuine twins still leaves that normalization unchanged at relative 1+o(1).

This ordinary comparison can even handle the ENTIRE finite parity-word distribution in total variation, rather than just each fixed word. Assume q<=x^(1-epsilon), D=x^o(1), B nonempty as before. Fix D,B,w. In the proof of (4) its error, without dividing by the event A main, is uniformly

    o(1) * Li(x,2x) ab V_+(w;D)/[phi(q)phi(D)]
                    + x^o(1) sqrt(x ab),

for ALL A, including very small sets (the zero set is trivial). At the full odd-word set A0, equation (4) applies since a0=phi(q). Divide by this full mass. The worst Fourier error is at a<=a0 and is bounded by x^o(1) sqrt(q/x). This tends to zero under the assumed fixed margin. By the supremum-over-events characterization of TV, the normalized actual prime Wrough-neighbor word law is o(1) from the uniform law on odd words. Equation (5) with A0 removes only an O(log w/L) fraction of this measure. Consequently the SAME entire word TV conclusion holds on the genuine non-twin population. The integer Cramer law has the same conclusion from (8). Pushing these distributions through the deterministic joint word map for p and p+2 preserves the TV bound. This does not give relative accuracy on extremely rare sets; condition (3), and in particular (6), accounts for that stronger need.

There is also an actual finite-support obstruction specific to prime populations. On an ordinary true-prime, wrough-neighbor slab with D fixed and B compatible, the real root count is O(x/(L log w)) by the q=2 case of (4). The non-twin cohort has this upper bound as well. Its support on k-word residues therefore occupies at most O(x/(L log w)) of the 2^(k-1) odd words. If 2^k/(x/(L log w)) tends to infinity, then TV from the uniform odd-word law tends to 1, simply by testing the complement of that support. This remains true even if observations have been extended far beyond every fixed k. For 2^k greater than the slab length the word recovers the physical root uniquely among that slab. At that point arbitrary full-word tests may encode genuine primality itself; an unrestricted all-word comparison to a diffuse model is neither justified nor a substitute for prime correlation.

## 5. Unconditional logarithmic-depth version and scope

For q,D,w<=L^C with C fixed, an unconditional version of (4)--(5) holds. Here is how to keep the sieve support within the classical range. For the w-rough test use the same disjoint log-bands as in section 2, with even ranks J0+2j. Let L_j denote the preceding odd Bonf lower polynomial. The vector upper/lower polynomials are

    U=prod U_j,
    Low=U-sum_j (U_j-L_j) prod_{i!=j} U_i.

They satisfy Low<=I(no bad)==prod I_j<=U pointwise, since U_j>=I_j>=L_j and U_j>=0; expand the difference of products or telescope with all other factors bounded above by U_i. Under the independent local CRT law, the relative expectation gap can be made <=any fixed epsilon0 by choosing J0 large, because the factorial tails are summable. The support is w^O(J0)=L^O_C,J0(1), including the lower polynomial; absolute coefficients are bounded by one plus the number of bands. The whole CRT moduli qDd are polylogarithmic. Siegel--Walfisz with sufficiently large arbitrary logarithmic accuracy, summed over the polylogarithmically many classes and terms, supplies the main. First fix epsilon0 and its ranks, then let x increase, and finally epsilon0 decrease to zero. This gives (4) with no GRH in this range.

For (5) choose a small fixed sigma so the earlier power upper polynomial has support x^eta, eta<1/3, say. Bombieri--Vinogradov gives an arbitrary-log saving for the sum of maximal AP errors over qDd<=x^eta L^O(1), because these moduli are distinct as d varies for fixed q,D. The possible ab classes cost only a fixed polylog power; the main is at least x divided by a fixed log power. Thus the twin removal bound and relative non-twin supply apply unconditionally. The normalizations, label restrictions, and distinction between actual prime count vs Cramer count remain the same. This proves finite fixed words, and indeed fixed-logarithmic-modulus growing words, on actual genuine ordinary primes. The much deeper (6) uses the external GRH input of (1).

The common-theory conclusion is negative but quantitative. In the wide actual arithmetic regime above, Collatz observation, finite repair or delayed repair, and the paid low-divisor tags can all be simultaneously realized by a population of genuine primes with rough COMPOSITE neighbors, with the same normalized finite observation laws as the corresponding ordinary Cramer model. Thus merely adding a Collatz finite repair property to an ordinary prime/rough model does not supply the needed independent sign on the genuine adjacent-prime atom. The full parity information can in principle recover the integer, but then the finite-support obstruction replaces the local comparison. We have not established R44's special full-A weighted analogue of (4), much less a two-true-prime lower; the latter still requires a genuinely global signed comparison beyond these ordinary one-prime local statistics. Twin and Collatz remain unproved.
