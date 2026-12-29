# Round 84: sharp arithmetic class of affine pair repairs

This note extends the R83 routing paired-affine-confluence theorem to a class of actual positive-integer affine pairs and isolates a complementary obstruction. The positive statement uses the same R83 drift proof (and depends on its independent audit). The negative statement is an elementary exact certificate obstruction independent of that theorem and of ordinary Collatz convergence.

Let T be the one-division accelerated Collatz map, T(x)=x/2 for even x and (3x+1)/2 for odd x. Ordinary Collatz and this acceleration have the same eventual-orbit equivalence. For fixed integer coefficients A,C>0 and B,D, consider the two positive starts

    x(n)=A n+B,      y(n)=C n+D

for all sufficiently large positive integers n. Let G=2^Z 3^Z be the multiplicative group of positive rational numbers supported on the primes 2,3.

**Dichotomy.**

1. If C/A belongs to G, then for a density-one set of positive n there is a finite affine certificate joining the ordinary trajectories of x(n),y(n). More quantitatively there is a constant depending on the fixed coefficients such that, for any fixed 0<alpha<1/2, all but O(X sqrt(loglog X/log X)) of the positive n<=X have such a certificate using at most alpha log_2 X+O(1) accelerated steps on each start. The constant can depend on alpha as well.
2. If C/A does not belong to G, no finite affine identity on a whole nonempty arithmetic cylinder can join these two trajectories. Moreover the number of n<=X whose *actual numerical* accelerated orbits meet with at most N steps on each start is at most O(4^N). Thus at time N=floor(alpha log_2 X) the proportion of such starts tends to zero for every fixed alpha<1/2.

This is a statement about a family of finite certificates and finite observation length. It is not a claim that the second class never coalesces, or that every positive integer in the first class coalesces.

## 1. Exact necessary slope relation and finite-word count

On a fixed parity word with k accelerated steps and a odd occurrences, the affine map is

    T^k(z) = (3^a z+C_w)/2^k

on its actual parity cylinder, where C_w is an integer determined by the word. Two such words with lengths k,l and odd counts a,b acting respectively on x(n),y(n) have slopes A 3^a/2^k and C 3^b/2^l as functions of n. An affine identity therefore requires

    C/A = 3^(a-b) 2^(l-k) in G.

If this fails, for each pair of finite words the equality of their affine outputs has at most one real solution n (hence at most one positive integer solution), even if we disregard all legality requirements. Across word lengths from 0 to N, there are fewer than 2^(N+1) choices on each side. Summing gives the upper O(4^N). For alpha<1/2 this is O(X^(2alpha))=o(X), independent of all dynamical assumptions.

This explains an intrinsic limitation of any proof that seeks short exact affine joins on broad arithmetic cylinders: for the non-G slope class, even if ordinary Collatz is true, the necessary equality of actual orbit values must be established by individual-input or sufficiently long non-affine/cylinder-dependent information.

## 2. Reduction of the G class to the paired slope process

Let s=v_2(A), t=v_2(C). The first s steps of T acting on x(n) have a fixed parity word independent of n, because x(n) has the fixed residue B modulo 2^s. Similarly the first t steps on y(n) have a fixed word independent of n. Let their odd counts be u,v. The resulting actual affine forms are

    x_0(n)=A_0 n+B_0,  A_0=3^u A/2^s odd,
    y_0(n)=C_0 n+D_0,  C_0=3^v C/2^t odd,

where B_0,D_0 are integers, as follows either from their valid parity cylinders or exact integrality on every original n. These finite prefixes cost only a fixed number of steps.

Since C/A belongs to G and the powers of two were removed, C_0/A_0=3^d for some integer d. Thus

    y_0=3^d x_0+r,    r=D_0-3^d B_0 in Z[1/3].

With Haar n in Z_2, x_0 is Haar because A_0 is odd, and so is y_0. Both are actual integer-valued affine forms for ordinary integer n. We are in exactly the paired slope/offset state in routing's R83 proof, with fixed initial exponent and offset in place of its initial (2,2) example.

To make explicit the only needed extension of that proof: conditional on the previous parity bits, x remains Haar (the full accelerated prefix maps its parity cylinder bijectively onto Z_2). If d is nonzero then simultaneous parity agreements of length j require (3^d-1)x+r divisible by 2^j, with the same finite valuation waiting bound; at mismatches the next exponent makes a fair plus or minus one step. Starting from any fixed d, the first hit of exponent zero has the same O_d(sqrt(log N/N)) time tail (with constants also depending on the fixed initial relation), by the hitting-time estimate for the embedded fair walk and the same agreement waiting-time control.

At this alignment the common slope as functions of the original n is equal. The offset is an integer, not merely 2-adic: every realized finite parity cylinder intersects positive ordinary integers n, for which both expressions are integers at that time, so their constant difference is an integer. Thereafter the d=0 return chain used in R83 is exactly the same integer-translation process, with the same drift and finite repair argument. The first alignment offset has finite expected log(1+|c|), by the identical stopped affine slope/intercept estimates and the fixed initial r. Thus the quantitative absorption bound of R83 extends, with coefficient-dependent constants, to these fixed initial relations:

    Haar failure by N synchronous steps after the fixed prefixes
                       = O(sqrt(log(2N)/N)).

This is neither an assumption of independence of the two trajectories nor a replacement of their parity bits by independent copies; the first is Haar conditional on its own prefix and the other is an exact rational-affine function of it.

The finite affine certificate event after N steps is determined by original n modulo 2^(N+O(1)), since the fixed coefficients/prefixes are integer forms of odd slope and the accelerated parity cylinders are exact. Count these residue classes among n<=X with N=floor(alpha log_2 X). The difference between its integer proportion and Haar proportion is at most O(2^N/X) with the fixed factor for prefixes. The asserted bound follows. All actual starts under consideration are positive, since the original affine coefficients are positive and n is sufficiently large; every finite Collatz path is then a positive-integer path.

## 3. Connection to the common-theory objective

The powers of 2 and 3 are not a cosmetic choice of coordinates. R83 showed that a fixed sibling-cofactor ATG selected path has slope a unit at both these places, so it cannot be conjugate to a nonempty exact forward Collatz word by finitely many affine or rational charts. Here the same valuation invariants sharply separate broad affine-pair repair certificates within Collatz itself.

This positive/negative finite-certificate dichotomy is a genuinely arithmetic statement about the same actual deterministic map on positive integers. It does not settle the exceptional starts even in the favorable class, and in the unfavorable class a density-one bound for long eventual joins could still hold under the ordinary Collatz conjecture. No logical implication with twin infinitude is asserted.
