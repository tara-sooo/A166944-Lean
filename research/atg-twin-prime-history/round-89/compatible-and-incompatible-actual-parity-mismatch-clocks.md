# Round 89: linear versus square-root true parity disagreement, and actual near-full prime edges

Use the R85/R87 genuine affine parity-process analysis for the ordinary accelerated map T on positive integers and Z_2, and the R86 actual prime-tuple sieve upper. The proof below gives a new quantitative comparison between compatible affine pairs (which almost surely merge over Haar) and incompatible pairs, with uniformity even when the odd rational multiplier is a real growing marker product. It does not assert that an incompatible affine *integer pair* never eventually meets; all finite-horizon statements refer to actual arithmetic words.

## 1. Uniform holding cost when the slope can never be one

Let the initial pair be x and y=u x+R, where x has Haar measure on Z_2, u=A/B is a positive odd rational unit with odd nonzero integers A,B, gcd(A,B)=1 and u not in 3^Z, and R is in Z_2. After any simultaneous actual parity prefix, the affine relation for the fresh x is

    y=u 3^D x+R',

where D is the difference of the counts of odd steps, and the fresh x is Haar under the exact conditional prefix law. Both parity words are determined by the prefix of x, since y is an affine 2-adic unit image. Put B0=1+log(2+max(|A|,|B|)). For every integer D,

    u 3^D != 1,
    v_2(u 3^D-1) <= C (B0+|D|).                            (1)

Indeed when D>=0 the odd denominator B is irrelevant and the nonzero numerator A3^D-B has absolute value at most exp(C(B0+D)). For D<0 the corresponding numerator A-B3^(-D) gives the same bound. This is an elementary integer size estimate, not a p-adic transcendence input.

The conditional probability of agreement of the next ell parity bits is at most 2^(-max(0,ell-v_2(u3^D-1))) by the exact parity-residue bijection and the linear congruence x=y mod 2^ell (R83/R85). Hence there is always a next mismatch almost surely, and the holding time W through this next mismatch satisfies

    E(W | current prefix) <= C(1+v_2(u3^D-1)).           (2)

A mismatch occurs precisely when the current offset R' is odd, and the fresh bit is fair; at it D changes by +1 or -1 with equal probabilities. Thus at mismatch-embedded times D_i is a **simple symmetric random walk**, here started at D=0, without killing. There is no assumption of independence of its holding times.

We can bound the expectation of the right side of (2) uniformly over the growing multiplier. For ell>=3 the solutions of

    u 3^D==1 mod 2^ell

either are empty or are one residue class of D modulo 2^(ell-2), the order of 3 in the 2-adic unit group modulo 2^ell. This order follows from v_2(3^(2j)-1)=3+v_2(j); the finitely many lower levels are harmless. By (1) any solution that contributes the ell-th level of the valuation also satisfies |D|>=c ell-C B0, with absolute constants.

For i>=1 the symmetric walk has binomial upper p_i(d)<=C i^-1/2 exp(-c d²/i), for either admissible parity. On any residue progression of spacing M, restricting to |d|>=a>=0 and splitting off half this Gaussian in the exponent gives

    sum_{d on progression, |d|>=a} p_i(d)
       <= C exp(-c' a²/i) (1/M+1/sqrt i).

The remaining Gaussian lattice sum bound follows by comparing to its integral after the nearest terms. Therefore summing the valuation levels yields

    E v_2(u3^(D_i)-1)
      <= C + C sum_{ell>=3} exp(-c((ell-C B0)_+)²/i)
                                  (2^-ell+i^-1/2)
      <= C (1+B0/sqrt i).                                (3)

The last step compares the second sum to an interval of length O(B0) followed by a Gaussian integral of order sqrt i, and the first geometric sum is bounded. At i=0 use (1) directly. Hence the actual expected number of synchronous steps required to produce the first j mismatching parity positions is at most

    C (j+B0 sqrt j),                                    (4)

by conditional expectation in (2). The formula remains valid with B0 enlarged by 1+|D_0| when the mismatch walk instead starts at any specified finite initial exponent D_0.

Let M_N(x,y) count differing parity bits in the length-N actual synchronous words. Markov applied to the elapsed time of the j-th mismatch gives

    Pr_Haar(M_N<j) <= C (j+B0 sqrt j)/N                  (5)

for j>=1, uniformly in the offset, the integer coefficients of u and N. The right side can of course be truncated at one. For every fixed incompatible odd rational u, choosing j=c1 N with a sufficiently small fixed c1 gives

    E M_N asymp N.                                      (6)

More generally if B0=o(sqrt N), this lower is uniform in the multiplier. It is not necessary to assume a stationary distribution of the offset process. For compatible nonidentity unit-affine pairs, the corresponding order is Theta(sqrt N) by R87's actual absorbed repair process. Thus an incompatible pair has an extensive parity discrepancy, versus the square-root discrepancy of a compatible nontrivial pair.

Both (5) and the bounded M_N depend only on n mod 2^N (with the harmless fixed denominator and parity refinements if required for an allowed chart). For fixed odd integer u and integer R the finite word is determined exactly on those classes. On ordinary positive integer dyads this carries the bound to actual arithmetic by one residue rounding error; for a true prime first argument, splitting the initial odd prefix and using the GRH Fourier estimate of R85 with the bounded word test gives the same order up to an additive O(N L^C sqrt(2^N/X)) for N<(1-epsilon)log_2 X. This latter prime comparison alone is not a comparison on true paired primes.

## 2. Transfer a small mismatch event to a positive genuine near-full prime-parent population

Use the R80 actual near-full single-parent incidence theorem as in R86 Section 4 (external Hughes and Dirichlet GRH for its positive supply). At an outer dyad V/2<q<=V of actual prime q, it supplies genuine marker products a comparable to Y0=exp(O(H^3)), X=V Y0, L=log X, H=log L, with p=a q+2 genuine prime and

    total number of distinct actual parent incidences >> X/(L² H³).

The original construction makes q the unique largest selected child, and a is six-unit greater than one. Thus its odd unit slope u=a can never be a power of 3 and B0=O(H^3). For the actual pair q,p use N=floor(kappa log_2 V), fixed 0<kappa<1. Take j=floor(N/H^B) for a fixed B>5. Formula (5) bounds the bad residue fraction of q modulo 2^N where fewer than j parity mismatches occur by

    O(H^-B + H^(3-B/2)/sqrt L).                          (7)

All tests here are on the ordinary Collatz words of the actual integer q and actual integer a q+2. For one fixed a apply the R86 uniform residue-class Selberg upper to the two actual prime forms q and aq+2. Their determinant factor gives J(2a) << (1+loglog(3a))^C << (1+log H)^C. The actual count of such bad prime pairs is therefore at most

    (V/L²) (1+log H)^C (H^-B + H^(3-B/2)/sqrt L).

The sieve retains the **small fraction itself** from (7), not the square-root of a global count. Summing over at most O(Y0) possible a in the marker range, including every true selected marker product, and dividing by the actual lower count gives exceptional proportion

    O((1+log H)^C [H^(3-B)+H^(6-B/2)/sqrt L])=o(1).

Hence a genuine population of size >>X/(L² H³) of true near-full nonterminal prime-parent edges has at least a fixed constant times L/H^B differing ordinary accelerated parity bits in length N, and this holds for all but o(1) of the R80 positive cohort. The logarithmic child fraction is 1-O(H^3/L). This is an unconditional implication of the stated prior positive incidence theorem, not an assumed independence of primality and parity words.

## 3. True terminal edge comparison; what it does not prove

For the compatible translation pairs q,q+2 (actual terminal pairs if both prime), the R85 repair tail bounds the Haar expected length-N mismatch count by O(sqrt N) (also the sharp R87 comparison). The function M_N is nonnegative and constant on each true residue cylinder. Use the R86 two-root upper separately on each such cylinder and sum the exact mismatch weights. Without GRH for this upper estimate,

    sum_{V<q<=2V, q,q+2 prime} M_N(q,q+2)
                           << (V/L²) sqrt L.             (8)

Here N is a fixed-fraction log_2 V depth, and logs of V and X in the preceding near-full comparison differ by O(H^3). For true twin pairs the count failing the finite same-time ordinary affine repair already obeys O(V/L^(5/2)), independently of (8).

Equations (7)-(8) distinguish actual near-full nonterminal edges from actual terminal edges by a true finite-digit observable: many real nonterminal edges have nearly linear (up to loglog loss) parity discrepancy, whereas the total discrepancy on the terminal locus is at most the square-root scale times its natural density. No lower bound on the number of true twin pairs is used or concluded. An arbitrary sparse twin set might concentrate in the small repair-failure subset; the actual prime tuple comparison is one-sided. The positive near-full nonterminal construction uses its already established real prime-parent supply, not an inferred twin supply. The distinction also explains why a generic local Collatz translation repair at p and its whole predecessor a q cannot automatically be transferred to the genuine high prime child q.

This paper contributes a quantitative actual common-dynamics comparison, not a claim of independence between the original conjectures or a new general prime-pair asymptotic.
