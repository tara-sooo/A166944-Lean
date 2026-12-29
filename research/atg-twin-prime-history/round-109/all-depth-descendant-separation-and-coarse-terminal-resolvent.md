# All-depth same-path Collatz separation and exact coarse terminal resolvent trace

This is the same-path finite arithmetic part of the R107–109 actual prime/Collatz operator comparison. It extends the R105 immediate-child short-meeting result to **every actual proper descendant, at arbitrary depth**, even after the eventual true terminal pair has swapped many times. The consequence for the R83 actual prime kernel is that the many-to-one Collatz image observation preserves the even-time terminal trace exactly at every iteration. Separate distinct-branch graph counting is being investigated elsewhere and is not asserted here. This finite theorem does not give an independent positive lower for the trace, prove a new Collatz orbit outcome, or establish twin-prime infinitude.

## 1. Exact affine composition at arbitrary proper depth

Let the actual prime history start from p>3. If a genuine current prime v is nonterminal, every actual child q is a proper prime divisor of D(v)=v-2e(v), e(v)=+1 or -1 according to its class modulo 6. Thus an actual transition has

    v = b q + 2e(v),   b>=5,   gcd(b,6)=1.

For any nonempty chain of actual nonterminal steps ending at q, ordinary affine composition gives p=s q+B, with s the product of its actual proper cofactors. In particular s>=5, gcd(s,6)=1, and

    |B|/s <= 2 sum_{j>=1} 5^(-j) = 1/2.                      (1)

Equivalently, using natural numbers, there are c,d>=0 with p+d=s q+c and 2(c+d)<=s. The latter inequality even holds inductively without eliminating any signs: if q+d'=b r+c' with c'+d'<=2, the new offset sum is (c+d)+s(c'+d')<=s/2+2s<=sb/2. This is the actual finite-path arithmetic and does not require a bound on its depth.

An arbitrary genuine descendant can also include the subsequent deterministic mate swaps after first entering a genuine terminal two-cycle. Once at that terminal pair, any finite number of its swaps changes the endpoint by at most 2 from its entrance prime. Therefore for every actual descendant r whose history from p contains at least one proper nonterminal step, including all following mate swaps,

    p+d=s r+c,   c+d<=3s,   gcd(s,6)=1,   s>=5,   r>=5.       (2)

There is no endpoint existence assumption beyond the actual finite path under consideration; in particular no infinite terminal palette is presumed.

## 2. Uniform no-short-meeting for (2)

Use the actual accelerated T and word expansion of R105: for a length-i word,

    2^i T^i(x) = 3^a x+B_i,
    0<=a<=i,   0<=B_i<=3^i-2^i.

Suppose for finite h and 0<=t<=15 one has a synchronous or asynchronous meeting

    T^i(p+t)=T^j(r+t),   i,j<=h.

The word growth bounds give p<=3^h(r+t+1)<=5*3^h r, since r>=5. From (2) we also have s r<=p+3s, so s r<=3p (use 9s<=2 s r). Cancel positive r to get s<=15*3^h. Writing the two word formulas and substituting (2) shows

    (2^j 3^a s - 2^i 3^b) r
       = [2^i 3^b t+2^i B_j+2^j 3^a d]
           -[2^j 3^a(c+t)+2^j B_i].

The coefficient multiplying r is a nonzero integer if s!=1: equality would imply that the six-unit s divides 2^i 3^b. Bounding the two nonnegative offset sums by their sum, as in R105's elementary skew lemma, gives r<=6^h(c+d+2t+2)<=77*18^h, using s<=15*3^h. Finally p<=3^h(r+t+1)<=93*54^h. Thus

    p>100*54^h, 0<=t<=15, i,j<=h
    => T^i(p+t) != T^j(r+t)                                  (3)

for every actual descendant reached through at least one proper step. This is uniform over **all** such actual depths and over later terminal swaps, not just a bound for shallow histories or for a typical prime. It does not apply to the mate of a root that is already terminal; there the exact four-step certificate of R105 gives the desired exceptional correspondence.

The finite part is verified in DescendantJoin.lean (imports the independently approved R105 FastPrimeChildJoin.lean). Three new declarations affine_forces_unit, descent_affine, descent_no_fast_join pass Lean 4.33.1 with warningAsError=true, hasSorry rejected and only standard axioms. The inductive Descent proper-step predicate stores the literal arithmetic relation and six-unit lower bound of every proper child; an arbitrary terminal swap parity is represented by its final signed displacement of at most two. The paper justification above maps the actual genuine prime path to that finite predicate. The analytic operator statements below are not claimed as additional Lean declarations.

## 3. Exact trace preservation under a many-to-one Collatz observation

Retain the actual log-share prime kernel P of R83; its k-th column gives the genuine sampled descendant distribution, with deterministic swaps once a true terminal pair is reached. Let C_{h,t} e_v=e_{T^h(v+t)} be the same finite actual Collatz observation as R107. Let E_X project onto the genuine prime dyad X<p<=2X, with X>100*54^h. The equality Gram C_{h,t}^* C_{h,t} records common observed labels. We use finite-column diagonal traces; no Hilbert norm assertion of the full unweighted prime operator is needed.

For a nonterminal initial prime p in this dyad, every sampled descendant at every time k>=1 contains a proper first step. Hence (3) gives the exact identity

    < C_{h,t} P^k e_p, C_{h,t} e_p > = 0   (k>=1).

For a terminal root, P acts by its genuine deterministic transposition. The same scalar is 1 at every even k, and at every odd k it is exactly the indicator of a genuine mate meeting at h shifted steps. Let A_X=#actual terminal endpoints in the prime dyad, and B_{X,h,t} the number of those endpoints whose true mate shares its C_{h,t} label. Then the finite-column trace is

    Tr(E_X C_{h,t}^* C_{h,t} P^k E_X)
       = N                    if k=0,
       = A_X                  if k>=2 is even,
       = B_{X,h,t}            if k>=1 is odd.                  (4)

Every even positive-time trace is therefore preserved exactly by this short many-to-one Collatz coarsening, despite possible collisions between descendants from different roots. This last assertion concerns diagonal ancestor/descendant overlaps only. It does not assert that the full compressed operator is injective or that different branches never merge.

For |z|<1 the associated genuine finite-row generating trace has the exact resolvent expression

    sum_{k>=0} z^k Tr(E_X C_{h,t}^* C_{h,t} P^k E_X)
       = N + ( A_X z^2 + B_{X,h,t} z )/(1-z^2).               (5)

This series is legitimate term by term: each displayed diagonal overlap is between zero and one, and every actual descendant support from a fixed prime is finite. In the R83 Hilbert realization the initial-arrival projection is the appropriate strong Cesaro/Abel limit of the true P; taking the finite diagonal trace after this same observation gives (A_X+B_{X,h,t})/2. Alternatively this follows directly from (4), without using a global boundedness statement. The even-time version has trace A_X. Equations (4)-(5) identify the terminal trace in an actual coarse finite observation uniformly over all iterations, rather than merely the one-step edge covariance.

For h=4 and the sixteen fixed translations the R105 table makes B_{X,4,t} the genuine terminal endpoints in the corresponding paired lower-residue channel. For t=0 and h growing sufficiently slowly on the logarithmic scale, the previous repair upper controls missing true twins absolutely, but is not needed for the exact even trace.

The outstanding issue remains an independent lower on the corrected energy/terminal trace, not the absence of a faithful finite or coarse readout. Equation (5) does not provide that lower by its positivity or by the existence of a pole if A_X is nonzero. We do not infer twin infinitude from the ordinary Collatz conjecture or change the true prime-child kernel into an integer-label reachability relation.

