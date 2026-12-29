# R92: fixed exact early clocks to a finite actual terminal palette

This is a paper consequence and refinement of the R91 relative variable-marker transfer (external Hughes Theorems 12 and 36 and Lemma 14; not a local Lean verification), together with classical BV, BT, and the elementary fixed-dimensional upper sieve. We remove its large additive top-cofactor error on a particular family of actual, nonnegative clock tests. The new estimate is at the natural scale for a fixed strictly positive number of genuine steps, not merely for a fixed positive fraction of the typical loglog clock.

Let p>3 be an actual prime, e(p)=+1 or -1 according to p==e(p) mod 6, and D(p)=p-2e(p). A genuine terminal p has D(p) prime. Otherwise each literal prime factor occurrence of D(p) is a child in the actual history. Its log-share transition probability, after aggregating the repeated copies of one label r, is

    P(p,r)=v_r(D(p)) log r / log D(p).

At a terminal stop the clock tau; for the recurrence convention P can swap the partners there. Write C_hit for the actual terminal pair eventually reached. Fix a nonempty finite collection A of actual terminal pairs (it need not be the full terminal set), and let E_A be their endpoint primes. For every fixed integer j>=0 put

    f_j(q)=Pr_q(tau=j, C_hit in A),
    M_j(v)=E_{q uniform actual primes (exp v,2 exp v]} f_j(q),
    B_j(v)=sum_{5<=q<=exp v} f_j(q) log q/q.

In particular f_0=1_{E_A} has finite support. The entire input is actual arithmetic, including all low tags, signs, repetitions and stopped paths; the ordinary Cramer model below is used only for the indicated transfer comparison. Let

    c_A=sum_{t in E_A} t log t/(t-1)^2 >0.

The result is, for every fixed j>=1,

    M_1(v)=c_A/v+O_A(v^-2),
    M_j(v)= c_A (log v)^(j-1)/((j-1)! v)
                       +O_{A,j}((1+log v)^(j-2)/v)   (j>=2).       (1)

The error and threshold can depend on the fixed j; there is no growing-j uniformity. In particular the exact first-step probability is already positive on the natural inverse-log scale, and every fixed further genuine step has its specific leading loglog factor. This holds for any fixed existing terminal pair, even if there are no other terminal pairs at all.

## 1. First step and the low-label / repetition precision

For p far above E_A, whether it is a terminal or not, the exact first-step identity is

    f_1(p)=sum_{t in E_A} log t * v_t(D(p))/log D(p).

Indeed for a high terminal both sides are zero; otherwise every child occurrence of t gives precisely this stopped event. For each t in E_A and k>=1 the condition t^k|D(p) comprises two reduced classes modulo 6t^k, one for each actual sign (no congruence modulus containing t=2 or 3 is used). Its prime proportion main is 2/phi(6t^k)=1/phi(t^k). Summing prime counts by BV for t^k<=X^theta with fixed theta<1/2 gives the main

    sum_{k>=1} 1/phi(t^k)=t/(t-1)^2.

The omitted high powers have negligible normalized weight by the integer bound X/t^k+1, since there are O(log X) candidate powers and t^k above a fixed power of X. The same power truncation applies to the main tail. BV gives an arbitrary fixed inverse-log absolute error in the finite t, k aggregate, and the elementary PNT normalization does too. The denominator log D(p) is log X+O(1), so replacing it by log X here costs O((log X)^-2) using the bounded mean valuations. This proves (1) for j=1.

We will use the R91 comparison for j>=2 with an absolute O(1/v), rather than an unspecified polylogarithmic loss divided by v, on its low-label and repeat corrections. This precision follows directly. On a root dyad p~X write L=log X and H=log L, and choose a fixed 0<d<1/4. Distinct prime labels q<=X^(2d) are averaged by BV in the two reduced classes as above, with the coefficient |f(q)| log q <= log q for any |f|<=1. With sufficiently high BV precision, the main after normalization by the root log share is B_f(2dL)/L, to within O(1/L): replacing 1/phi(q) by 1/q costs at most (1/L) sum_q log q/(q(q-1)), which converges. The replacement of the dyad normalization and log D(p) by their main scale costs O(1/L) for an arbitrary bounded log-share test (the total absolute log share is at most one).

To discard repeated copies of labels at this precision, use BT for q^h<=X^d, h>=2, so that the extra absolute expected log-share weight is bounded by

    C/L sum_{q prime,h>=2} log q/q^h = O(1/L).

For larger q^h<=3X use X/q^h+1 integer counts, normalized by the root count comparable to X/L and by log D(p) comparable to L. For any Y>=2, the sum of log q/q^h over q^h>Y, h>=2, is O(Y^-1/4), by bounding q^-h by Y^-1/4 q^(-3h/4) and summing the convergent series. There are O(sqrt X log X) candidate perfect prime powers up to 3X. Both large-power terms are power-small. Hence all low labels, repetitions and normalization corrections in the true transfer cost O(1/L), uniformly in |f|<=1.

## 2. The positive marked comparison away from the end

We recall precisely the portion of R91 needed for this refinement. For any fixed A0>1, choose its fixed D large as in that proof. Among the high labels q>X^(2d), the end collar is

    log(X/q)<H^D,

including q slightly above X. On its complement the R91 variable-prefix argument compares genuine primes to the bare Cramer harmonic model in log-weighted normalization (before the O(1/L) conversions in section 1) with error

    O(H^-A0 sup_{dL<=u<=L} m_|f|(u) + L^-B0),

where B0 can be taken any separately specified fixed constant, and m_|f| is the ordinary dyadic actual prime mean. The theorem parameters and D may depend on A0,B0,d. In particular, the high-label marker sums do not produce other H^C/L losses: the chosen low-start marker repetition term has arbitrarily-log-small aggregate after enlarging the start constant; the cofactor-dependent prefix omission is precisely the displayed relative term; the bare model CRT evaluation for cofactor length >=exp(H^D) has arbitrary fixed log accuracy. These follow from the separate off-end estimates in R91 section 1, not from merely restating its final coarser bound (1). We use the same two genuine signs, same dyadic groups and exact first-mark coefficients. Together with section 1, the only potentially larger additive error is thus the end collar and its omission from the harmonic integral, not the earlier low-label comparisons.

For the present tests f_j, j>=1, we prove the following stronger end error under the inductive bound

    B_l(v) <<_{A,l} (1+log v)^l     for 0<=l<j.              (2)

In fact the true contribution of the high label q0 in this collar, weighted by f_j(q0), and also its Cramer contribution with the exact same f_j, are both

    O_{A,j,D}( H^C / L^2 )                                 (3)

for some fixed C. We do not impose any restrictions on the actual other descendants or assume independent branches.

## 3. Follow the actual path until its first polynomial cofactor

A true parent root p in the collar has

    p=a q0+2e(p),  a=D(p)/q0<=3 exp(H^D),

with q0 actual prime, log q0=L-O(H^D)>0. The originating parent term v_{q0}(D(p)) log q0/log D(p) is at most one, since q0>sqrt(3X). For j>=1 a root with f_j(q0)>0 is nonterminal. If p is actually prime and a=1, then p and q0 are a genuine pair, which would make f_j(q0)=0. Thus in the true calculation a>=5. For the Cramer calculation p need not be prime, and a=1 is allowed. We use only the weight Lambda_w(p)<<log w<<H on that side, preserving the exact candidate value and sign and the actual q0 and its descendants.

Expand f_j(q0) along its genuine first j transitions to E_A. Each selected path follows

    q_(i-1)=b_i q_i+2 e_i,  b_i>=5  (1<=i<=j),
    q_j in E_A.

The positive b_i are six-units because D(q_(i-1)) is composite and six-coprime. The maximum of log q_j is a fixed constant. Fix kappa=1/(3j). Every such path has a first index k in [1,j] with b_k>=X^kappa, since otherwise composing the j identities gives q0<=C_{A,j} X^(1/3), contrary to its high collar. For the previous k-1 multipliers put P=b_1...b_(k-1), with empty product one. They satisfy P<=X^(1/3), so the ancestor labels q0,...,q_(k-1) are all of size >=X^(2/3-o(1)), by the exact affine identities (the accumulated additive shift divided by P has bounded absolute size). The descendant at the long edge, r=q_k, is an arbitrary actual prime; its subsequent exact continuation is f_(j-k)(r).

For each of the earlier k-1 edges the chosen child is >sqrt(3X), hence its literal multiplicity is one. (A bounded multiplicity rather than one would also suffice.) The product of all the k log-share ratios telescopes up to a bounded factor:

    product_{i=1}^k [ log q_i/log D(q_(i-1)) ]
      = (log r/log q0)
          product_{i=0}^{k-1} [log q_i/log D(q_i)]
      <<_j log r/L.

Thus the total path weight up to r, including repeated copies of r at this long edge, is at most C_j (log r/L) v_r(b_k r); all subsequent paths are represented by f_(j-k)(r). This is a genuine single-lineage expansion of a stopped probability, not a claim about disjoint branches or a product of distinct endpoint laws.

Fix a, the earlier b_1,...,b_(k-1) and their signs and the final sign e_k, and fix r. Vary the first long multiplier b=b_k. From p~X its interval is contained in a fixed-ratio interval of length scale

    B = X/(a P r) >> X^kappa.

The latter follows from b>=X^kappa and the exact composed affine equation p=a P r b+O_j(aP), with aP<=exp(O(H^D)) X^(1/3). The forms for q_(k-1),...,q0 are k affine functions of b, as is the parent p. Their coefficients and constants have polynomial X height. The normalized intercepts of the k genuine ancestor forms are pairwise different: on composing any nonempty segment of signed maps q -> b_i q+/-2, its constant is a sum of signed shifts multiplied by products of the b_i, whose largest term dominates the sum of all smaller terms because b_i>=5. Equivalently along the normalized intercepts the largest term in any difference has absolute size greater than the sum of its geometric successors. The same holds for p in the true case a>=5. Thus all k+1 true prime forms are nonproportional. In the model case we test only the k genuine ancestor primes and use Lambda_w(p)<<H, so no nonproportional condition on p itself is needed, in particular when a=1.

For such fixed forms the elementary fixed-dimensional upper sieve in the b interval gives

    true:       count << B H^C/L^(k+1);
    model: weighted count << B H^C/L^k.                     (4)

Here and below the fixed C may increase from line to line. To check uniformity, each actual tested prime form has size >=X^(2/3-o(1)), and the interval length B is polynomial. One can use a sufficiently small fixed power of its length as a sieve limit. Primes dividing any leading coefficient or any nonzero determinant of two forms are excluded for the density estimate; their product is bounded by a fixed power of X, so their Euler inflation is at most H^C, by splitting these primes at (log X)^2 and prime Mertens on the lower part. At every other prime the distinct roots give dimension k+1 or k as applicable. Any local form identically zero gives no admissible large prime, or its small-prime test can simply be omitted in the upper bound. Standard fixed-dimensional upper sieve rounding is power-small compared with B/L^(k+1) uniformly here. The model bound includes the extra Lambda_w(p)<<H. This argument uses no lower estimate for simultaneous prime forms.

We must retain the multiplicity of r. It equals

    v_r(b r)=sum_{h>=1} 1_{r^(h-1)|b}.

For r>=X^(kappa/4) this multiplicity is bounded by a fixed constant because D(q_(k-1))<=3X. For smaller r, let h0 be the first h with r^(h-1)>X^(kappa/2). The pin r^(h0-1) is <=X^(3kappa/4). For all h<=h0, write b=r^(h-1) z. The b interval now has length scale B/r^(h-1) >> X^(kappa/4), the forms remain nonproportional and of polynomial height, and all the same sieve bounds apply. Summing these upper bounds multiplies (4) by at most sum_{h>=1} r^(-(h-1))<=5/4. For h>h0 pay O(L) copies of the single h0 pin, with factor O(L X^-kappa/2) relative to the unpinned bound. The multiplicity-inclusive versions of (4) therefore hold uniformly with another fixed constant. This also covers a repeated large-power child on the true path; it is not replaced by a squarefree path.

## 4. Summing the end collar on the same root cohort

For each k multiply (4) by C_j (log r/L) f_(j-k)(r), using the multiplicity-inclusive version. Sum the permitted actual a, earlier b_i, and r, over their finitely many sign choices. We use positive upper bounds on their harmonic sums, never assuming the path parameters are independent or that each is genuinely realized:

    sum_{a<=3 exp(H^D)} 1/a << 1+H^D,
    sum_{b<X^kappa} 1/b << L,
    sum_{r<=3X} (log r/r) f_(j-k)(r)
                     =B_(j-k)(L+log 3) << (1+H)^(j-k).

In the true calculation divide by the actual root count comparable to X/L; in the Cramer calculation the log-prime weight is already inserted, and divide by X. In either case the normalized contribution at this k is at most

    C H^C L^(-k-1) * (1+H^D) * L^(k-1) * (1+H)^(j-k)
                 << H^C′/L^2.

This proves (3) after summing the fixed k set. All actual ancestor paths (including repeated leaves or different paths sharing a later ancestor) were retained by the literal first-long-edge expansion. Different paths sharing vertices are simply separate terms of the stopped log-share probability; the positive upper may overcount their root labels. There is no new probabilistic tree independence assumption.

To compare to the omitted harmonic main near q~X, assume also the inductive dyadic bound M_j(u)<< (1+log u)^(j-1)/u. Then by the actual prime count upper, ordinary numerical dyad partition with O(1+H^D) pieces gives

    1/L sum_{X exp(-H^D)<q<=2X}
                   f_j(q) log q/q << H^C/L^2.

In particular this weights q just above X in the same way, even though the harmonic integral itself ends at X. Thus the entire end-collar cost is negligible at scale 1/L for this fixed-clock family.

## 5. Induction and the exact coefficient

For j>=1, on sufficiently large prime dyads, f_(j+1)=P f_j exactly: on nonterminals take one genuine edge first, and on terminals both sides vanish (f_j on every terminal is zero). The same recurrence for j=0 is valid above the largest fixed endpoint, but the first-step calculation in section 1 already handles its more delicate coefficient.

Combine section 1, R91's off-end comparison in section 2, and sections 3--4. Under the inductive bounds through j, choose A0>j+2 and sufficiently high off-end absolute accuracy B0. The relative error obeys

    H^-A0 sup_{dL<=u<=L} M_j(u)
              << H^(j-1-A0)/L = O(1/L).

All end errors (3) and the harmonic truncation are O(1/L), indeed o(1/L). We have therefore proved

    M_(j+1)(L)= B_j(L)/L + O_{A,j}(1/L).                    (5)

The O(1/L) precision includes actual low q, repeated-copy and logarithmic normalizations proved earlier. Thus the claim is not an extrapolation of R91's earlier H^D/L bound, which would be too large for small j.

For clarity the exact leading coefficient of B_j is not obtained by approximating log q/q as a single constant on whole dyads. Instead use the geometric integration identity. With M_j(u) as defined, a prime q is included in the dyads for u in [log q-log 2,log q], and the ordinary prime dyad count is exp(u)/u*(1+O(1/u)). Hence its contribution to the full integral of M_j is

    f_j(q) integral_{log q-log2}^{log q}
               [exp(-u)u(1+O(1/u))] du
          = f_j(q) [log q/q + O(1/q)].

Summing the error term is finite under the inductive M_j bound (partition into dyads, or integrate M_j(u)/u). The far lower boundary is a fixed constant, and the final partial dyads at v are bounded by O(sup_{v-log2<=u<=v} M_j(u)), so

    B_j(v)=integral_{v0}^v M_j(u)du+O_{A,j}(1).

Using (1) at level j proves

    B_j(v)= c_A (log v)^j/j!
                             +O_{A,j}((1+log v)^(j-1)).
                                                                 (6)

For j=1 the O(v^-2) base error integrates to a constant. Formula (6) supplies (2) at the next level, and (5) proves (1) at level j+1, including its stated error. This completes induction for every separately fixed j.

The same proof applies to each fixed actual terminal pair singly. For a fixed finite collection, normalized probabilities conditional on exact tau=j converge to pair probabilities proportional to the sum t log t/(t-1)^2 over each pair's endpoints, independently of the fixed positive integer j. No claim of uniformity over arbitrary moving known or unknown palettes is made.

## 6. Boundary interpretation

On the scale of R91's real-z pressure, the present finite-j law has coefficients agreeing at leading order with a shifted Poisson clock fed by the fixed actual first-step entrance intensity c_A. It does not imply that the asymptotic pressure coefficient can be analytically continued to z=0 or that exchanging X->infinity with j->infinity is justified. In particular the actual tau=0 root probability is exactly the genuine twin-terminal count divided by the true prime root count, whereas f_0 supported on a fixed finite collection is zero on every sufficiently high root dyad. All positive results here can therefore be sustained by just one fixed existing terminal pair, with no positive supply of new terminals. The zero-arrival boundary remains the original twin-prime problem.

This is a genuine natural-scale short-clock result on the same real arithmetic histories. Its additional analysis is the weighted end-collar estimate (3), which uses the actual path's first obligatory polynomial cofactor to recover the missing inverse-log factor. No new statement about ordinary integer Collatz convergence or a transfer of a random Collatz orbit to this prime history is made.
