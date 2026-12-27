# Positive support of every fixed finite leaf profile on the genuine prime side

Independent audit, 2026-12-27. This deduction uses the exact complete-prime leaf identity of [the character rigidity note](audit-leaf-character-rigidity.md), its integer equidistribution theorem, and the actual comparison stated in Hughes, [*Two-point Chowla and multiplicative functions at shifted primes*, arXiv:2612.15815v1](https://arxiv.org/pdf/2612.15815), Theorems 12 and 36. The latter is an external analytic input, not independently formalized here. The Cramér-model variance argument below is explicit; a growing-modulus Halasz statement is not assumed.

Fix r actual twin-pair leaf types and project the complete leaf vector Phi to those coordinates (additional leaf types, if any, can be ignored). For any fixed integer m>=2 and any v in V=(Z/mZ)^r, there is a constant c_(r,m)>0, also allowed to depend on the selected leaves and the fixed source parameters, such that for all sufficiently large X,

    #{ X<p<=2X prime: p=5 mod 6, Phi(p)=v mod m }
          >= c_(r,m) X/log X.                              (1)

The vector on the right is a residue vector, not an exact leaf count. If there are only finitely many twins one can take all their leaf coordinates, but (1) makes no assertion uniform in r or m. It does not force a true prime to have the exact zero leaf vector.

## 1. Transferable integer information and actual prime multipliers

Put L=log X, H=log L. By character rigidity and finite-character orthogonality, on the integers n coprime to six the projected Phi modulo m is uniform on V (with asymptotic count error o(X)), and is uniform also in each of the two fixed classes n=±1 mod 6. The possible exceptional character chi12 has mean zero in either of those classes, since its two lifts modulo 12 have opposite values. This reasoning works for a projected finite list of leaf types without assuming the whole rank is finite. In particular for each fixed s coprime to six, in any interval of length comparable to Z at scale Z tending to infinity, among the integers h=0 mod s and h=1 mod 6, every selected residue of Phi(h) has relative frequency

    1/m^r+o(1).                                            (2)

Indeed write h=s h', impose h'=e(s) mod 6, and subtract the fixed Phi(s) from the desired class. This argument uses the all-integer theorem only, with a FIXED modulus s, not an assertion of uniformity in its size.

Choose the fixed parameters of Hughes's Theorem 36 and the consecutive first K0 prime bands admitted there, with low start C^flat H and w=L^B (the B required by the theorem). Enlarge C^flat so their smallest primes greatly exceed w, as allowed by that theorem. All considered primes and their products of one prime from each band are bounded by fixed powers of L. The logarithmic intervals defining each of the K0 bands have a fixed relative ratio, hence the reciprocal sum of its primes congruent to 1 modulo 6 is bounded below and above by positive constants.

Partition the primes in each band into fixed short multiplicative boxes [Q_i,(1+epsilon)Q_i], where epsilon>0 is so small that (1+epsilon)^K0<1.25; discard a possible last incomplete box in each band, at harmonic cost o(1). In each box select the most numerous single value of Phi(q) mod m among its split primes q=1 mod 6. The prime number theorem in this fixed class gives at least c_(epsilon,r,m) Q_i/log Q_i selected primes in each full box, whether or not their Phi values themselves satisfy any known prime distribution. For a product of K0 such boxes let U be the complete set of products of selected primes, A the product of the lower endpoints Q_i, and N=|U|. Then

    A<=a<=1.25 A,  a=1 mod 6,   Phi(a)=v_a (mod m) for every a in U,

where v_a is one common vector for this box. Its multiplier restriction is an allowed product weight Xi(a)=∏ Xi(q) in Hughes's theorem. The prime slots are disjoint, so all products are distinct. The union of all these product boxes has total reciprocal mass bounded below by a positive constant; equivalently their sum of N/A is bounded below. The number of boxes is O(H^K0), since each individual band has logarithmic length O(H).

For a given product box take the common cofactor interval J=[1.2 X/A,1.4 X/A]. Then X<a h-2<=2X for all a in U, h in J, at sufficiently large X. We will use the same actual h for the Cramér and prime comparisons, and fix its desired vector as

    Phi(h)=v-v_a (mod m).                                  (3)

## 2. Uniform Cramér-model variance on the cofactor interval

Choose a large FIXED integer Y, to be specified below, and put
    s=∏_(5<=q<=Y prime) q,      c_Y=∏_(q<=Y prime) q/(q-1).
Restrict h in J to h=0 mod s and h=1 mod 6. This is a single arithmetic progression of positive fixed density 1/(6s). At every prime q<=Y, none of the forms a h-2 vanishes: at q=2,3 this follows from a,h=1 mod 6, and at q>=5 from h=0 mod q.

Let c_w=∏_(q<=w) q/(q-1), let Λ_w(n)=c_w * 1_{no prime divisor <=w}, and define

    F(h)=Σ_(a in U) Λ_w(a h-2).

Expectations in this section are uniform over the actual integers h in this fixed progression and J. Every q in (Y,w] is coprime to each a, since all multiplier primes are greater than w. Each of the forms excludes exactly one residue of h modulo q. The elementary fundamental lemma of the sieve (dimension at most two) yields uniformly for every a

    E_h Λ_w(a h-2)=c_Y(1+o(1)).                            (4)

For precision, the block-sieve support can be restricted to w^O(H)=exp(O(H²)): with even block depth a sufficiently large multiple of H, its relative product error is exp(-cH) with as large a fixed c as desired. The absolute CRT rounding errors, even with root-count factors at each prime and the fixed progression, cost exp(O(H²)), negligible compared with |J|=X/L^O(1). Multiplication by c_w or c_w² adds O(H) or O(H²). This argument applies to both signs of the sieve bound on the positive one- or two-form tests and is uniform over the same boxes.

For a != a', count the two forms simultaneously. At q in (Y,w] there are two distinct bad residues unless q divides a-a', in which case there is one. The ratio of the two-form sieve factor to the product of the one-form factors is (1-2/q)/(1-1/q)^2<=1 in the distinct case and (1-1/q)^(-1)=1+1/(q-1) in the collision case. Thus for distinct a,a' the normalized model correlation is at most

    ∏_(Y<q<=w, q|a-a') (1+1/(q-1)) + o(1)                 (5)

up to the negligible uniform relative sieve error. Its average is at most 1+O_(r,m,epsilon)(1/Y)+o(1). Here is a useful explicit proof avoiding reliance on a uniform distribution of the selected Phi classes.

Expand the product in (5) over squarefree divisors d, of weight ∏_(q|d)1/(q-1). For a nonzero difference |a-a'|<=L^C its divisor weights, normalized to sum one, have expected log d at most
    Σ_(q|a-a') (log q)/q = O(log H).
Indeed the contribution q<=H² is O(log H) by the standard prime reciprocal logarithmic sum; the remaining contribution is at most log|a-a'|/H²=O(1/H). Since log Q_1 is comparable to H, Markov shows that the full product is at most 1+o(1) times its partial expansion d<=sqrt(Q_1), uniformly over every nonzero difference.

For d<=sqrt(Q_1), fix a and all the slots of a' but the first. In the first slot the condition d|(a-a') fixes one unit residue class, since the other factors are coprime to d. By Brun--Titchmarsh in the interval [Q_1,(1+epsilon)Q_1], and the positive relative density of the selected phase class in that interval, the probability over the selected first slot that d divides a-a' is at most C_(r,m,epsilon)/phi(d). The d=1 term is bounded by one exactly. Averaging the truncated expansion therefore gives the upper bound

    1 + C_(r,m,epsilon) Σ_(d>1, squarefree, P^-(d)>Y)
             ∏_(q|d) 1/(q-1)²
      <= 1+O_(r,m,epsilon)(1/Y).

This uses only upper divisor-class estimates on the original prime slot, not classwise distribution of Phi(q). It applies with the diagonal pairs omitted; adding those pairs to the truncated average only increases the nonnegative estimate. The actual diagonal contribution to E F² is handled separately by Λ_w(n)^2=c_w Λ_w(n), and is O(N H c_Y), negligible after normalization by N² c_Y² because N grows faster than H. The resulting variance bound is

    E_h (F(h)/(N c_Y)-1)^2 <= C_(r,m,epsilon)/Y+o(1).        (6)

All error limits here are for fixed Y and other parameters, uniformly across the boxes.

Choose Y sufficiently large that four times this fixed 1/Y bound is smaller than 1/(4 m^r). By (2), the proportion of the same h satisfying (3) tends to 1/m^r. Chebyshev and (6) therefore give a positive fixed proportion (at least 1/(2m^r) for sufficiently large X) of the progression satisfying both (3) and F(h)>=N c_Y/2. Uniformity of (2) across the cofactor intervals follows from their lengths comparable to their endpoints, all endpoints at least X/L^C, and the finitely many possible residue vectors. Consequently

    Σ_(h in J, h=0 mod s, h=1 mod 6, (3)) F(h)
                  >>_(r,m,epsilon,Y) X N/A.                (7)

The fixed low progression cost is retained in the constant, not discarded.

## 3. Transfer to genuine prime outputs and control multiplicity

For each product box apply Hughes, Theorem 36, the second estimate of Theorem 12, with shift ν=2 and multiplier product weight Xi selecting exactly this box and phase class. The comparison is a sum of absolute differences over h. Consequently restricting to the actual h in (7) is allowed even though their Phi profile has been used for selection. The additional comparison error per box is O_D(X L^(-D)) for a fixed choice D>3. All pairs of the box with h in J are in the required interval X<a h-2<=2X. This gives the same lower bound (7) for the sum of the actual von Mangoldt weights Λ(a h-2), up to that error.

The number O(H^K0) of boxes does not threaten the total error, with K0 fixed by D and the source parameters. Summing (7) and the errors over all boxes and using Σ N/A bounded below, the accumulated genuine weighted count is >>X. Proper prime powers among the outputs can be removed: there are at most O(sqrt(X) L) of them, and each has at most X^o(1) divisor representations of the relevant type, with log weight O(L). This costs o(X). For each remaining genuine prime p=a h-2, both a,h=1 mod 6, so p=5 mod 6 and its true partner is p+2=a h. The defining relation of the complete prime DAG gives Phi(p)=Phi(a)+Phi(h)=v mod m. No primality of h is required or asserted.

Some primes may occur with several selected multipliers. Write
    W(n)=∏_(slots i) #{q in full prime band i: q|n}.
Every prime p is counted at most W(p+2) times, including over the different boxes (a multiplier tuple belongs to only one). The accumulated von Mangoldt lower bound therefore yields

    Σ_(p satisfying the wanted class) W(p+2) >> X/L.

Furthermore on the complete true prime set we have the straightforward second moment

    Σ_(X<p<=2X prime) W(p+2)^2 << X/L.                     (8)

To see this, expand the slot factors into ordered pairs of primes. For any tuple the distinct primes have product d<=L^C and the condition is p=-2 mod d; all are odd. Brun--Titchmarsh gives O(X/(phi(d)L)). The summed reciprocal factor per slot is at most
    Σ_(q in band) 1/(q-1) + (Σ_(q in band) 1/(q-1))² = O(1).
Multiply over the disjoint fixed K0 bands. By Cauchy--Schwarz applied using (8), the actual number of wanted primes is >>X/L, which proves (1).

## 4. What changes and what does not

This gives **positive density at the true prime level for every fixed finite profile** of the exact multiplicative descent map. In particular every fixed residue class of the leaf count can occur in an upper-shift genuine-prime population, and, under finite rank, every fixed residue vector of all the finitely many leaf coordinates occurs. It is stronger than treating only the integer model for these characters. It does not give equal limiting prime densities, and cannot be extrapolated by taking m to grow with X. The choice of Y, the transfer parameters, model variance constants, and the integer equidistribution itself depend on fixed m,r. It does not reach the exact zero vector, whose only positive integer source would be 1. An argument uniform at the scale needed to turn a residue zero into an exact leaf zero would require further work; this note is not such a proof.

## 5. Stronger result: full equidistribution on both true prime sides at every fixed modulus

The positive-support argument in sections 1--4 does not alone establish equal prime densities. A second use of its Cramér-model variance, followed by an average over sufficiently many distinct carrier-band collections, does give the stronger asymptotic
\[
 \#\{X<p\le 2X:\ p\equiv e\pmod6,\ 
               \Phi(p)\equiv v\bmod m\}
       = (1+o(1))\frac{X}{2m^r\log X}                         \tag{9}
\]
for either e=1 or -1, every fixed positive integer m>=2, and each v in (Z/mZ)^r. Again the selected r coordinates are fixed actual leaf types, not necessarily the entire set. The analytic input remains Hughes Theorems 12 and 36 as stated in the primary source; fixed-modulus prime distribution, fixed-modulus Halasz and elementary variance estimates are the other inputs. No model with growing modulus is assumed for the unweighted primes.

**Carrier-weighted character cancellation.** Fix any nontrivial character psi of (Z/mZ)^r and put g(n)=psi(Phi(n) mod m) for (n,6)=1. Its complete multiplicativity and true prime identity g(p)=g(T(p)) are exact. Fix a permitted K0-subset of the low-start prime bands of Hughes Theorem 36 as in section 1. Use all prime multipliers a consisting of one prime q=1 mod 6 from each band, with no phase restriction. Write W_T(n) for the product of the counts of such prime divisors in the respective bands. We claim
\[
 \sum_{\substack{X<p\le2X\\p\equiv5\ (6)}}(\log p)\,
                  g(p)\,W_T(p+2) = o(X).                    \tag{10}
\]
In every sum where p denotes a prime, it is a genuine ordinary prime.

A term of W_T comes from a|p+2, so p=a h-2 with h=1 mod 6, and g(p)=g(a)g(h) by the exact prime relation and multiplicativity. The weight Xi(a)=∏_(q|a) g(q) 1_{q=1 mod 6} in the relevant bands is an allowed product weight. Hughes Theorem 12's second bound, using the low-start Theorem 36, replaces the actual von Mangoldt weight at a h-2 by Λ_w(a h-2) with total error O_D(X L^-D), even after restricting and weighting h by 1_{h=1 mod 6} g(h), because the source bound has the absolute value of the inner sum within the sum over h. Removing proper prime powers costs o(X): every output has at most X^o(1) multiplier representations and each log weight is O(L).

For a careful common h interval partition use coordinates of ratio 1+epsilon in the multiplier bands, now selecting **all** split primes inside each such short box, not just their most frequent profile. As previously, there are O(H^K0) boxes with A<=a<=A(1+O_K0(epsilon)), N=|U|, and Σ_(boxes) N/A=O(1). In each box take the longest common intersection J of the intervals X<a h-2<=2X for all a. The remaining end fringes have total length O_K0(epsilon X/A) per a. The positive upper one-form block sieve, uniformly for those fringes, gives weighted model cost O_K0(epsilon X N/A) including the negligible CRT lattice errors (for a very short fringe one can enlarge to that full length). It is therefore sufficient to prove cancellation on this common J, then let epsilon tend to zero after X. The Hughes comparison is also valid for the box product weights; their O(H^K0) errors tend to zero in total after division by X.

On J split h=1 mod 6 into each residue class modulo the fixed s=∏_(5<=q<=Y)q, with Y fixed. Here we allow EVERY residue at primes q<=Y and do not require h=0 there. Let U_0 be the selected multipliers whose forms pass all low tests on a particular residue class h_0; this is a fixed subset of U on that class. On this class form
    F(h)=Σ_(a in U_0) g(a) Λ_w(a h-2).
Because tests at primes q>Y are independent of those at q<=Y in CRT, and q>Y≤w remains coprime to all multipliers, the same uniform one-form estimate gives its mean
    c_Y Σ_(a in U_0) g(a) + o(N c_Y)
with the previous normalization c_Y=∏_(q<=Y)q/(q-1). Use the entire N=|U| in the error even if U_0 is tiny.

The HIGH-part variance estimate strengthens to the complex centered sum:
\[
 {\mathbb E}_{h\equiv h_0}
 \left|F(h)-c_Y\sum_{a\in U_0}g(a)\right|^2
       \ll_{\epsilon} \frac{N^2 c_Y^2}{Y}
                        +o(N^2 c_Y^2).                       \tag{11}
\]
Indeed expanding centered covariance pairs gives coefficients g(a) conjugate(g(a')) of absolute value one; replace by the absolute values of the covariances. For distinct a,a', their normalized local two-form ratio R_(a,a') is bounded above by the positive product in (5), and is bounded below by
    ∏_(q>Y)(1-1/(q-1)^2) ≥ 1-O(1/Y),
since every root collision only increases the ratio. The same truncated-divisor average from section 2, now on the entire full-split U, yields average upper 1+O_epsilon(1/Y)+o(1). Thus the average of |R_(a,a')-1| over all distinct pairs is O_epsilon(1/Y)+o(1). Its nonnegative sum bounds the sum restricted to U_0; no positive density of U_0 is required. The diagonal contribution is still O(H/N) after normalization. This proves (11) by the same product-model sieve approximation, with absolute errors negligible uniformly over all the finitely many low residue classes.

The function g(h) has ordinary mean zero on each of these FIXED progressions within h=1 mod 6. To see this also for a nonunit progression h=h_0 (mod s), put d=gcd(h_0,s), write h=d h', and reduce to fixed unit congruences for h' modulo 6s/d. Complete multiplicativity factors out g(d). Character orthogonality in those fixed unit congruences and the rigidity theorem with Halasz give zero mean for any nonperiodic g. If g is the only possible nontrivial periodic exception chi12, the modulus 6s/d has exactly one factor of 2, and the two lifts of each odd residue modulo 4 have opposite chi12 values, so its mean is also zero. Every interval here has length comparable to its scale with all cofactor endpoints at least X/L^C; the zero-mean conclusion is uniform over the boxes, for the finitely many residue classes and fixed g,Y.

Therefore the centered term in (11), multiplied by g(h), has total absolute contribution
    O_epsilon(X N/A * c_Y/sqrt(Y)) + o(X N/A)
by Cauchy--Schwarz (sum over the low progression classes). The constant mean in each progression contributes o(X N/A) by the just established cancellation of g there. This is the claimed cancellation of the model sum on the common interval, up to the displayed small error. Sum over all boxes, take X large first, then Y large since c_Y=O(log Y), and finally epsilon small to remove the fringes. This proves (10). It is important that Y is fixed while X grows; (11), not a uniform growing-modulus mean-value theorem for g, is what controls the remaining local tests.

**Removing the positive carrier weights on the very same true prime set.** Fix any positive integer b, and use b disjoint collections T_1,...,T_b each of K0 of the actual bands allowed in Theorem 36. Such collections can be selected among its first b K0 bands: their low starts are fixed constant multiples of H, which remain admissible for all sufficiently large X, for every fixed b. Set W_j=W_(T_j) and let
    μ_j=∏_(i in T_j) Σ_(q in band i, q=1 mod 6) 1/(q-1).
The fixed-width logarithmic bands make μ_j bounded above and below by positive constants independent of b,j (K0 fixed). Use the normalized prime weight measure on the actual primes in [X,2X] congruent to 5 mod 6, whose total unnormalized log weight is asymptotic to X/2.

For each j the first moment of W_j is μ_j+o(1). For different j,k their cross moment is μ_j μ_k+o(1), since all prime slots are disjoint. Their second moments are bounded above by an absolute constant depending only on fixed K0 and the relative band width. These statements follow simply by expanding the products: for each tuple its distinct primes have product d in a fixed logarithmic power range, and the true prime lies in the one reduced CRT class p=-2 mod d, p=5 mod 6. The fixed-power-log Siegel--Walfisz estimate (or ordinary BV) gives the main 1/phi(d); all errors are summable by taking arbitrarily great fixed log saving. In the diagonal moment, repeated primes in a slot contribute Σ1/(q-1) instead of its square, as in (8), keeping the bound uniform.

Hence Wbar=(1/b)Σ_j W_j/μ_j has mean-square deviation from one of size O(1/b)+o(1). For every fixed b, each weighted character sum in (10) is o(X), so their normalized average is likewise o(X). Cauchy--Schwarz, using |g|=1, now shows that the limsup of the absolute UNWEIGHTED log-prime sum of g, divided by X, is O(1/sqrt(b)). Sending b to infinity proves it tends to zero.

The argument for p=1 mod 6 uses the same split multipliers, h=-1 mod 6, shift ν=-2 (p=a h+2), and true T(p)=p-2. Its low tests at 2,3 still pass, at primes q>=5 the residue is -2/a, so the identical variance proof works. This gives cancellation of every nontrivial finite-profile character on both signed prime sides. Finite-character orthogonality and the ordinary PNT in those classes yield (9), with removal of log p by log p=L+O(1).

**Limits.** Formula (9) is an actual fixed-profile asymptotic, stronger than (1). All order-of-limits restrictions are essential: b,m,r,Y,epsilon and the comparison parameters are fixed before X grows. It supplies no uniformity allowing a modulus comparable to log X. In particular the fact that Φ(p) has nonnegative coordinates and, under finite total rank, each coordinate is O(log p) cannot be combined with (9) at a growing modulus to deduce an exact zero. The additional simultaneous distribution or other arithmetic input at that resolution is still missing. No new twin-prime leaf is constructed by this argument.
