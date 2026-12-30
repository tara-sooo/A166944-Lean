# R135: actual Buchstab improvement of the whole mixed response

The physical half-dyad, both orientations, P,A,W,w,g, and all signed quantities are exactly those of R134 global-mixed-two-sign-frontier.md. The new estimate is a stronger true nested C(u) lower on that same source. It replaces, not adds to, the old C(u) lower. We use Pascadi v2 only for positive upper tests; the starting lower remains the classical BFI lower sieve. No twin-positive conclusion follows without an independent same-ledger bound.

Write L=log x, H=Pi_2 x/L, M=H/L, T=N_2/M, a=log(33/16), beta=2(1-a). Work first in one orientation of the slab m~x,y=m±2; y must be a true prime and m lie in the original half slab. The original C(u) counts such rows where m is prime or a squarefree semiprime with all factors >x^u. We use the same 142 fixed cuts .2<=u<=.27. Boundary endpoints displaced by O(1) integers contribute o(M); any prime whose exponent is exactly a specified fixed cutoff is a single possible integer and has contribution o(M) by a trivial multiple count. Both orientations are valid because the forbidden residue is fixed and equals ±2.

## 1. Improve the rough lower by actual least-factor removal

Let B=.5709, t0=.143, and let S(t) be the genuine count with y prime and P^-(m)>x^t, on the stated slab. The standard lower linear sieve on shifted true primes (BFI with well-factorable weights, level x^B, the input of R120 and R127) gives

    S(t0)/M >= (2/B) log(B/t0-1) - o(1).                (1)

Indeed 2<B/t0<4, so f(s)=2 e^gamma log(s-1)/s in precisely this range. The model local density is 1/(p-1) for odd p, with the original half-slab normalization M=Pi_2 x/L^2; the p=2 constraint is automatic. Equivalently V(x^t)~2 Pi_2 e^(-gamma)/(tL) and the bare true prime count in the slab is ~x/(2L). As usual each fixed arbitrary small sieve approximation tolerance can be sent to zero in the coefficient liminf.

Buchstab's identity here is about actual integers, not a product model:

    S(u)=S(t0) - sum_{x^t0 < q <= x^u, q prime} S_q(q), (2)

where S_q(q) counts the identical true y-prime rows with q|m and no prime <q dividing m. Each removed integer occurs exactly once, at its actual least prime q; repeated q factors do not affect the identity. Endpoint conventions are chosen consistently. This is not the opposite switched sum in which q is a prime of y. In a finite bin of q exponents [l,h], a safe upper is obtained by sifting m/q by primes <x^l (hence <q except a possible endpoint). The appended q is consequently the **largest** prime of the modulus, although q is the **least** prime factor of the actual m removed in (2).

For .143<=t<=.27 put

    b(t)=min((1+t)/2,(2-3t)/2)-.0002.                  (3)

Use the positive upper-sieve construction of R118, fixed-lewulis-score-positive-signed-residual-threshold.md §4, now with the cutoff at q's variable height rather than the old single fixed cutoff. For every bin [l,h] give the residual weight level exponent min_{[l,h]}b-h, with a fixed arbitrarily small additional slack as required by the programmable finite-bin support. Appending q to its upper linear divisor k puts qk in the well-factorable support D^well of Pascadi, arXiv:2505.00653v2:

* q is largest and its squared prefix q^2 lies below the total level (b(t)>2t with fixed margin throughout this compact interval).
* For all later prime-square prefixes, multiply the original residual support condition by q. The odd prime-cube constraints of the residual upper support imply those prime-square constraints.
* Throughout the interval the total level is below vartheta(t)=min((1+t)/2,(2-3t)/2) by at least .0002 (before the extra small mesh loss). Proposition 5.5, its single-largest-prime case, applies for every relevant prime Type II row. Its different three-largest-prime version is not used; in particular t>.25 is allowed here.
* The exact three-factor capacity inequalities (5.3) supplied by that proposition are the ones required in Proposition 4.4, including its stronger (4.15). As in R118 §4, partition the finitely many high log slots into fine bins, test support constraints at upper endpoints and choose a fixed partition of the slots from a representative factorization with slack. The independent small-prime upper fundamental-lemma divisor is appended to the first factor using reserved slack. Factorial corrections for interval slot collisions and removal of repeated large primes give bounded genuine convolution coefficients. Heath--Brown decomposition, retaining the original subpower roughness before expansion, and the unbalanced Type I cases are precisely those already paid in the R118 programmable prime upper. There is no new assertion that an arbitrary coefficient on D^well is well-factorable. Prime powers in the expansion have power-small total error. The residue remains fixed ±2, and all moduli are genuine products of the prescribed primes.
* The positive upper polynomial is valid on every row. Splitting low primes and high slots and omitting only negative high Buchstab branches gives the same arbitrarily small fixed upper-expectation tolerance as R118. The q-bin and residual-sieve coefficient depend on fixed endpoints, not on the actual q value. The number of bins is fixed at each accuracy; absorb every finite bin/ordinary dyad cost in a stronger initial log error. Thus the very same audited external input applies to this changed least-factor cutoff.

At fixed q and residual primes below q, the main progression density is exactly 1/[phi(q)phi(k)] since k is coprime to q. The local sieve upper function is F((b(t)-t)/t)=2e^gamma/((b(t)-t)/t); the indicated parameter lies strictly between 1 and 3 throughout [.143,.27]. The finite bin computation uses the lower endpoint l in the cutoff; with sufficiently small bin width the applicable upper parameter remains in this range, or its continuous value with an arbitrarily small extra tolerance. Mertens summation over true q gives, after the fixed meshes are refined in the coefficient limit,

    sum_{x^t0<q<=x^u} S_q(q)/M
          <= 2 int_t0^u dt/[t(b(t)-t)] + o(1)           (4)

in the sense of the upper limit. The factor 2 follows from exactly the same V and bare true prime count as (1); it is not an additional orientation factor. This calculation estimates a sum of positive true upper terms; subtracting their upper limit in (2) is legitimate.

For b replaced by B, the integrated expression subtracted from (1) gives exactly (2/B)log(B/u-1); differentiate that expression, obtaining -2/[u(B-u)]. The new positive improvement is therefore

    Delta(u)=2 int_t0^u [(t(B-t))^(-1)-(t(b(t)-t))^(-1)] dt,
    liminf S(u)/M >= (2/B)log(B/u-1)+Delta(u).         (5)

b(t)>B throughout the interval. At .143 the new residual s is already strictly below 3; at the other endpoint .27 it remains >1. No invalid extension of the lower f above 4, or of the upper F beyond 3, has been made. Only an upper bound for the removed actual least-factor rows has improved; it would be incorrect to assert a generic lower sieve at level x^.62.

## 2. Subtract actual high-degree rows: two independent valid choices

On the remaining rough support u>=.2, five or more factors cannot fit, and repeated factors cost at most O(x sum_{p>x^u}1/p^2)=o(M). Thus C(u) is bounded below by S(u) minus the positive true three- and four-factor partner counts. The usual bare true prime-product integrals are

    I3(u)=(1/3) int_u^(1-2u) log((1-u-t)/u)/(t(1-t)) dt,
    U4(u)=(1-4u)_+^3/[144u^3(1-3u)].

The first is the exact unordered triple integral; the second is an upper for the unordered quadruple integral, since its simplex volume is (1-4u)_+^3/(3!4!) and the denominator is at least u^3(1-3u). All the counts are of genuine primes forming m, and the additional root y=m±2 must be prime. 

Choice I: use the unchanged Wu fixed-product upper of R127 §1 at level x^B. This gives the coefficient lower

    c_I(u)=(2/B)log(B/u-1)+Delta(u)-(2/B)(I3(u)+U4(u)). (6)

Choice II: independently improve that positive high-degree upper, using Pascadi Proposition 5.2 in its ordinary **upper linear support** (not the single largest factor case of §1), exactly as the actual triple result in R118 §4. For each genuine ordered 3- or 4-prime product choose its least prime as the true SW beta row, and the other 2 or 3 primes as the divisor-bounded alpha product. The beta row height lies in [u,1/3] (for 4 factors, [u,1/4]). Partition into independent fixed-ratio actual prime interval boxes, taking the positive superset of boxes intersecting the defining sorted/product slab. The whole product length is comparable to x, and all factor heights are bounded below by u. Boundary boxes cost arbitrarily small relative ordinary bare mass by the compact prime-product integral, with no claim about the signed difference between the true root-gated counts. The genuine prime beta row is SW; the other row is the actual product convolution of ordered true primes with fixed multiplicity correction and divisor bounds. Do not insert the unknown shifted prime indicator into either row.

For D=x^(3/5-50 delta), x^(2 delta)<=N<=x^(1/3+delta), Proposition 5.2 supplies the (5.3) capacities for d in D^+(D), and Proposition 4.4 gives the required signed progression error on each actual separated box at fixed residue ±2. Choose 0<delta<.000002 sufficiently small and reserve fixed slack above the working level x^.5999; bin vector and small low divisor costs are then paid as in R118 §4. This uses the same construction for the quadruple: replacing the actual two-prime alpha product by a three-prime product preserves the divisor bound, keeps the beta row a true least prime, and changes no capacity condition. The prime powers / repeated large prime factors and nonunit overlaps are power-small after the same compact positive height cutoff; at every modulus the principal unit count is of the actual bare product. We sieve the shifted root with the ordinary upper linear polynomial and fixed cutoff x^(.5999/2), i.e. s=2. It yields the coefficient 2/.5999 instead of 2/B multiplying the same bare integrals, with arbitrarily small fixed model error. No joint AP theorem for two true roots is used. 

Consequently Choice II gives

    c_II(u)=(2/B)log(B/u-1)+Delta(u)
                         -(2/.5999)(I3(u)+U4(u)).       (7)

The old separately certified .35876 at u=.25 is retained by taking the maximum with (6) or (7), not by adding Delta to that other sharper lower without checking its subtraction. All quantities here are actual asymptotic bounds, with the separate arbitrary fixed approximation costs first fixed and then decreased. For the finite 142 thresholds we may take the usual finite maxima of errors. Both choices use Pascadi in §1; only the latter additionally uses the independent modern product upper.

Primary reference: A. Pascadi, On the exponents of distribution of primes and smooth numbers, v2, https://arxiv.org/html/2505.00653v2 , Def.5.1, Prop.4.4 with (4.15), Prop.5.2 with (5.3), §5.2 (5.7), Prop.5.5 and proof of Thm.5.4. See the fully audited actual prime and triple upper construction of R118 §4 for the finite programmable high-slot binning / small appended divisor argument. Neither the displayed support facts by themselves nor a new factorability assumption are substituted for the analytic theorem.

## 3. New global signed comparisons, same ledger

The R134 rational certificate is modified only to use (6) or (7) as the lower for C(u). The integrals in Delta use the exact primitive of 1/[t(A-kt)], namely

    (1/A) log[t/(A-kt)].

The old denominator B-t is A=B,k=1; the two new ones are A=.4998,k=.5 and A=.9998,k=2.5. Use the lower log bound for the old positive integral and the upper log bound for the subtracted new one; the split is exactly .25. I3 is bounded by upper rectangles as in R134. Every log has a positive argument >=1 after taking endpoint ratios; the series bounds and directed rounding are implemented in the companion script.

Let c_*(u_i)=max_{j>=i} c(u_j), using the new conservative rational bounds. This is a legitimate lower for each nested actual cut. No two lower bounds on the same cohort are added. In both variants the maximum c_* is still <.89719, the independent fixed W lower of R118. Thus the simultaneous optimal alpha/layer witnesses of R134 apply unchanged. Write S for the actual weighted mixed count, D=R_A-aR_P, E for the actual nonnegative symmetric AA-response slack, and use the true Q_AA, R identities exactly as in R134.

The results in units H (with T=N_2/M) are:

| coefficient | Choice I | Choice II |
|---|---:|---:|
| largest certified cut lower | .749690466945 | .812334309338 |
| S/H >= intercept - 2T/3 + o(1) | .573543411157 | .583974674154 |
| (D-Q_AA)/H >= intercept - 1.631891785636 T + o(1) | .158344530706 | .161224405902 |
| R/H+E/H+(16/9)T <= upper + o(1) | 3.154910151937 | 3.153360666495 |

The R134 classical intercepts were .561704831958 and .155076122019 and the R upper was 3.157069617143 (certified upper, rounded). The new values replace those lower/upper bounds on exactly the same actual counts. No previously spent negative core or R133 shape correction is paid again.

For example, if independently one proves a true upper limsup U_D in the same slab comparison for (D-Q_AA)/H, along an infinite unbounded sequence, Choice II gives the following strict eventual twin fractions (conservatively below the certified ratios, absorbing the fixed approximation and o(1) errors):

    U_D=.150 -> T>.00687,
    U_D=.145 -> T>.00994,
    U_D=.140 -> T>.01300.

This would suffice, but no such upper has been proved here. For the full coupled frontier, exactly as R134,

    Q_AA/H+E/H+c S/H <= 2.797930-ell(c)+kappa(c)T+o(1),
    R/H+c R_P/H+E/H+(2-2c-kappa(c))T
                          <= beta+2.797930-ell(c)-2c+o(1).

At c=.05 the improved Choice II ell>=.166884581120, kappa=17/90 (outward .188888888889); its upper RHS is 3.083207740427 (outward at the same precision), compared to its c=0 row 3.153360666495. In the first form this improves the c=0 inequality when S/H>.596942 at T=0 (and the direction is helped by the smaller twin debit); for S/H>=.66 the improvement is >.003. No lower of S/H as large as .596942 follows by itself. All comparisons remain under the exact genuine same-response slack, not a subtraction of a separate upper Q_AA. In particular at T=0 the numbers S/H=.59, Q_AA/H=E/H=0, G/H=.3 are consistent with the displayed scalar inequalities. This is merely a feasible point of these inequalities, not a constructed arithmetic population.

## 4. Scope and replay

We have improved the true mixed lower by a positive Buchstab subtraction at the exact same shift, and independently reduced its positive false rows by a true product upper. The combined advance is a stronger whole-population signed constraint. It does not control the missing opposite-direction U_D upper, or supply an independently positive R or AA residual. In particular no lower of actual twins is inferred from the new mixed abundance. The R134 exact component identity and logical directions are unchanged. All cited analytic theorems are external paper-level inputs; no Lean proof of them is asserted.

    python modern-buchstab-mixed-frontier-certificate.py
    python modern-buchstab-mixed-frontier-certificate.py --modern-products

Both are exact rational computations; first Choice I, second Choice II.
