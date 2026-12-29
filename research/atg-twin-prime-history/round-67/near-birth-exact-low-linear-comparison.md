# R67: a full-profile near-birth prime proxy, summed over the exact-low products

This supplements the true-prime-neighbor cross-quadratic near-birth estimate of tensor R67. The original full A is retained. We prove a stronger LINEAR replacement on the same true/model measures, including all retained R52 exact-low products at once, with a fixed positive-width roughness window and error O(eta^(j-1)) at the natural prime scale. There is a positive model density on an actual composite low-product sector. We do not prove its positive TRUE-side lower, nor extend the linear bound to the entire physical quadratic.

## 1. Exact-low orientation and the ordinary positive proxy

Use the reverse orientation if necessary: N=2u+3 is the tested factored endpoint, P=N-2=2u+1 is the genuine neighboring prime. Keep the same original full carrier a_x=A(u)Psi(u/x), fixed admissible class C, L=log x, and the R52 positive measures (with the roles of its tested and neighboring endpoint interchanged)

    dT = a_x 1_C 1_(P prime) I_w(N),
    dM = a_x 1_C I_w(P)/(L V(w)) I_w(N),
    S = X_A/(phi(C)L^2).

Here V(z)=prod_(p<=z)(1-1/p), w is the original fixed logarithmic power, and X_A=sum a_x. No claim about new prime extraction under a power mask is included in these definitions.

Take the R52 hard gate J_delta(N), remove repeated low-prime factors as therein, and keep the original retained squarefree exact-low d=d(N)<=x^theta with all its primes in (x^delta,R], R=x^b, 0<delta<b. The complement m=N/d has all prime factors >R. The unchanged high-only Selberg square is U_R(N)=U_R(d)>=0 pointwise. This follows just from the true low product, not from a signed or averaged approximation. Let

    v_d = 1-log(d)/L,
    sigma_d = v_d/j-eta,

where j>=2 is any FIXED integer, and eta>0 is fixed with eta <=eta_0 sufficiently small after b,theta,j. Require uniformly sigma_d>b with a fixed margin. This is feasible by taking b small and theta<1 fixed (in R52 theta is already small). For each d consider

    J_d(m)=1_(P^-(m)>x^sigma_d)
             1_(Omega(m)=1 mod (j-1)).

All physical m have log m/L=v_d+O(1/L). Choose eta_0 so that (2j-1)sigma_d>v_d by a fixed margin uniformly. Then exactly two counts are possible on J_d: 1, or j. For j=2 this is the ordinary unphased near-square-root flag. In particular every prime m of the physical height passes and every composite on J_d has exactly j genuine prime occurrences, each in the exponent interval

    [v_d/j-eta, v_d/j+(j-1)eta+O(1/L)].                 (1)

Repeated occurrences are allowed for these positive bounds.

On every original full logarithmic cell I at the corresponding m-height and of fixed inverse-log relative width, put

    c_d(I) = # {m in I: m prime} / # {m in I: J_d(m)=1}.

Then uniformly on all such full cells,

    0 <= 1-c_d(I) << (eta+1/L)^(j-1)                  (2)

for sufficiently large x at fixed parameters. To prove this, the prime numerator is asy |I|/L with bounds uniform on the compact height interval v_d>=1-theta, by PNT with its classical zero-free-region error. Count any composite satisfying (1) by choosing j-1 of its occurrences first. Their reciprocal prime sums over (1) are O_j(eta+1/L) by prime reciprocal summation. For each chosen product D, the last occurrence is a genuine prime in a cell of length |I|/D at height at least x^beta for some fixed beta>0. The relative width is the original fixed inverse-log power, so ordinary PNT upper O(|I|/(D L)) is uniform, including repeated choices if overcounted. This gives the composite count O(|I|(eta+1/L)^(j-1)/L). The complete cell denominator includes every prime and is positive for large x. The proof neither replaces this denominator by a cut portion nor transfers it to an actual prime-neighbor column.

The exact nonnegative proxy on a row is c_d(I(m))J_d(m). Pointwise

    |I_pr(m)-c_d(I(m))J_d(m)|
       <= C(eta+1/L)^(j-1) I_pr(m)
                          + 1_(Omega(m)=j,J_d(m)=1).   (3)

This is the key distinction from comparing an ordinary near-birth density to the true conditional distribution. The proxy differs from I_pr only on the actual positive birth stratum and by a small multiplier on the actual primes.

## 2. Uniform fixed-d positive boxes with the genuine full A

We extend the positive R64 box upper to a fixed actual multiplier d. For any fixed k>=1 write

    N=d a_1...a_k,  a_i~M_i>=x^beta,
    product M_i asy x/d,

and require that each a_i is a true prime, and that P=N-2 is prime in T (or w-rough with the existing model normalization in M). Drop unnecessary exact-low restrictions only in the nonnegative upper. We deal with d outside the original fixed class primes; exact-low d are of this kind. The uniform upper of one box, with the factorization multiplicity retained for the upper, is

    << X_A / (phi(C) d L^(k+1)),   i=T,M.              (4)

Here k,beta and all micro and cutoff parameters are fixed independently of eta. The proof of R64 Section 2 is as follows in this multiplier version.

Use the original #011 Section 7 positive micro assignment and mask with product D1<=x^a0, cutoff theta0 arbitrarily small fixed relative to beta, and coefficients sum lambda_a/D1<<H_Q, sum lambda_a<<x^a0 H_Q. Its total normalization X_A asy x H_Q H_P/L remains unchanged. On a nonempty assignment D1|u requires

    d a_1...a_k = 3 mod D1.

Every prime of D1 exceeds 3, hence (d,D1)=1 or the assignment is empty. On the compatible assignments the product residue is 3/d, a unit. There are exactly phi(D1)^(k-1) residue tuples modulo D1 with that product, including k=1. The fixed class can be retained or dropped with a constant depending on C; all asymptotic scales here use that fixed C.

Use genuine upper roughness tests on each prime a_i to a tiny fixed power, on P to a tiny fixed power in T (w in M), and retain all the original banned-u masks. At each prime l>=5 outside D1 and d, the k zero-coordinate roots and the two nonzero product roots 2/d (P), 3/d (u) have exactly the R64 disjoint pattern. Their combined local density is O_k(1/l) and uniformly bounded away from one. If l|d, both shifted roots are already impossible, since N=0 and 2,3 are units at l. One may retain all the coordinate tests; omission of the nonzero roots costs at worst prod_(l|d)(1-1/l)^(-2)=1+o_delta,theta(1), since every prime of d exceeds x^delta and their number is bounded by theta/delta. This is not an independence assumption on the actual factors of d. The D1 and group-mask corrections are exactly those of R64; the mask expectation costs at most H_P and the D1 primes exceed L^20.

Take the same fixed even upper block polynomials and support D'<=x^a0 with a0 sufficiently small after beta. At a selected squarefree bad-test modulus t<=D' disjoint from D1, there are at most phi(D1)^(k-1) t^(k-1)(k+2)^omega(t) CRT residue k-tuples. The arithmetic variable multiplier d is FIXED here; it is NOT an extra congruence period in the coordinate counts. Expand each coordinate interval M_i/(D1 t)+O(1). As in R64, after summing test coefficients by fixed divisor moments and all original assignments, the rounding is bounded by

    O_k(L^C H_Q x^a0 *
        sum_(r=1..k) x^((2r-1)a0) (x/d) x^(-r beta))
      << (x/d) H_Q x^(-epsilon). 

Choose 2a0<beta with a strict margin and absorb fixed log powers. In particular this error is relative to x/d, not to x with a later #d loss. It is uniform over the hard exact-low d and fixed masks. The original reciprocal assignment mass, prime coordinate sieve factors L^(-k), P-prime sieve factor L^(-1), and banned-u factor L^(-1) give the asserted X_A/(d L^(k+1)) main. In M the P factor V(w) is exactly canceled by the existing 1/(L V(w)) normalization. This proves (4), for k=1 as well as all fixed k>=2. It is an upper using the real positive assignment; no two-form prime main is asserted in this lattice.

## 3. The actual full summed comparison

For each d, the j-factor composite stratum in (3) is covered by O_j((eta L+1)^(j-1)) actual dyadic boxes of the previous section: choose j-1 factor dyads in (1), after which the product height determines only O(1) last dyads. All factor heights have the same fixed positive lower margin for the small eta range. Use (4) with k=j. The actual and modeled mass of this stratum for that d is therefore

    << (eta+1/L)^(j-1) S/d.                            (5)

The mass with m true prime is << S/d by (4) with k=1. Inserting in (3) proves the uniform d-wise absolute replacement.

The original weight U_R(d) is nonnegative. On retained hard exact-low d it is at most 4^omega(d), and omega(d)<=theta/delta. Moreover

    sum_(d retained) 1/d
         <= prod_(x^delta<p<=R)(1+1/p)
         <<_{b,delta} 1.

One may instead use the stronger R53 normalized sum of U_R(d)/phi(d); the above elementary bound suffices at fixed b,delta,theta. Hence summing (3)--(5) yields

    sum d i U_R(d) |I_pr(N/d)-c_d(I(N/d))J_d(N/d)|
       <<_{j,b,delta,theta,C} (eta+1/L)^(j-1) S,        (6)

i=T,M, on the original retained exact-low population. This pays ALL d at relative natural scale; no individual high-tag main and no signed lcm expansion occurs. The rounding of (4) was already proportional to 1/d, and the finite number of log-power boxes cannot upset its power margin. Equation (6) remains valid with any extra actual multiplier of modulus <=1, including finite count phases depending on d, m, or the other endpoint. The exact-low and hard-gate omissions outside these populations are the OLD R52/R48 errors, not paid twice or claimed to vanish from (6).

Thus for any desired fixed accuracy, one may first choose the old retained-population parameters and then a sufficiently small FIXED positive eta. Replacing the high complement prime by the phase-rough proxy of a strictly positive cutoff width changes the full actual aggregate by that arbitrarily small fixed fraction of S. The same holds on the model. For d=1 the target is the actual twin atom; for d>1 it is an actual prime complement of a composite N, not a twin. The statement gives a one-sided estimate with the displayed additive error as well as the reverse inequality. It does not give the value of either actual mass unless one of the two tests is evaluated independently.

There is also a direct version on the tensor R67 prime companion population N=mn with n a genuine prime and both m,n at arbitrary fixed compact polynomial exponents u,v. Allow sigma=u/j-eta and the same phase/count proxy on m. For the prime part in (3), use R64 k=2 with both true m,n primes and the opposite physical P prime (or its correctly normalized logrough model); each dyad gives O(X_A/(phi(C)L^3)), and summing O(L) factor dyads is O(S). For the composite part, split m into its j genuine prime occurrences as above, keep n as another genuine prime, and use the R64 k=j+1 bound on the full x-height box. There are O((eta L+1)^(j-1)) angular boxes per (m,n) dyad, and O(L) such dyads. This gives the same O((eta+1/L)^(j-1) S) linear absolute error, even with the original bounded coefficient on n, and no restriction u>j/(2j-1). This does NOT improve the tensor cross-quadratic bound to this exponent: a product of signed endpoint tests in that square requires its own simultaneous free-e/pin or other normalization. We have used positive physical linear counts only.

## 4. A positive fixed-width MODEL density on d>1, and the unresolved true lower

The R52 exact-low model prime-complement L1 law has the same proof in the reverse orientation just used. More explicitly, use R44's independently audited +3 Type II (arbitrary legal ordinary centered alpha on m, bounded companion on d), and its +3 weighted congruence theorem. The ordinary prime/W-rough full-cell center for m is unchanged. The other endpoint P is ONLY logarithmically rough in M: its low pins force N=2 modulo those primes, a unit, and the R44 nonnegative upper/lower mask gap has the original negligible bound. The high pin d|N forces the unit residue u=-3/2 modulo d, not a unit residue of N itself; this is exactly the +3 congruence law. Since d<=x^theta is within the fixed level margin, the extra subpower moduli used for the ordinary W-rough main fit below 1/2, exactly as in R52. All d-dependent test coefficients can first be bounded by one in the summed L1 argument of R52; d's reciprocal sum is bounded at fixed delta,b. The local root pair is now 3 and 2 rather than 1 and -2; both are distinct and nonzero at the tested primes >=5. Thus the same prime-complement law, with its corresponding fixed positive class constant, applies. No true P-prime cross mask is present in this application. In particular for genuine retained d and the prime complement it gives

    B^M_(d,1)(infty)
      = (H'_x/phi(d)) D_(b,1)(1-log d/L)
                                 + total L1 o(S),

with H'_x asy S at fixed class and w, and D_(b,1)(v)=1/v on v>b. This is a model law, not a direct true-prime comparison. On the single-prime exact-low sector d=r in (x^(b/2),x^b], choose delta<b/2 and theta>=b, as is the case in the original R52 trimming. The ordinary R52 spline or the uniform optimal coefficients there give

    U_R(r)=(log r/log R)^2+O(1/L) >=1/4-o(1).

Summing the actual positive model prime-complement law over these d (its L1 error pays the bounded U_R(r)) gives a fixed positive lower >> S, since sum_(x^(b/2)<r<=x^b)1/r -> log 2. This sector is genuinely composite N=r m, with m a true prime above R. On it the same ordinary c_r proxy passes every such model row with coefficient 1-O(eta^(j-1)), so its model near-birth mass is likewise >> S at fixed positive eta. This does not condition on a presumed distribution of prime complements of the true P-prime cohort.

The actual counterpart of that positive sector is P prime and N=r m with the two distinct actual prime factors in the stated ranges, and the original full A. A positive lower for this exact-low near-birth proxy on the TRUE measure would give, by (6) and a margin larger than its error, a genuine prime-complement supply on that sector. R45/R52 currently supply only its upper. The earlier ordinary marked-companion theorem of Hughes cannot guarantee it, because all these large factors are outside its amplifier bands (and the full A is an extra simultaneous shifted weight). Likewise the #011 ordinary congruence theorem is not a power-level comparison on the true P-prime cohort.

Even the stronger ordinary true-shifted-prime tag theorem R55 (transfer.md, equation (1), using Hughes) has a concrete support mismatch here. Its arbitrary bounded tag on a product of a fixed number of distinct factors has a relative main only below the almost-full cutoff x exp(-2 L^alpha), alpha<1. In the compact n-prime version, pinning n and ALL the j actual near-birth m factors at once has pin product exactly N~x, outside that cutoff. In the prime-complement case the analogous pin of n and m is again all of N. Pinning only j-1 of the m factors can fall in the tag range, but leaves an untested cofactor which must itself be a true prime to count the actual birth stratum. In a compact u<=1-beta cell and sufficiently small eta (after beta,j), each possible remaining near-birth factor has height at most x^(u/j+(j-1)eta)<sqrt(x) by a strict power margin. Its modulus, the product of the other actual factors, has exponent >1/2. The individual Dirichlet-GRH prime AP error O(sqrt(x) log^C x) does not give a relative lower in that free interval; imposing primality of the free factor itself is an additional two-form requirement. This checks the specific ordinary tag/individual AP routes, not a prohibition on a new averaged switching theorem. The full A simultaneous weight is an additional requirement beyond even those ordinary inputs.

The new result is an all-exact-low, fixed-positive-width linear proxy replacement preserving the actual prime scale, not an independent lower of this proxy or a twin-prime proof.
