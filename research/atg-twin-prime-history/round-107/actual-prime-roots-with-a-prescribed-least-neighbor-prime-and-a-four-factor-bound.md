# Genuine composite-neighbor controls with a prescribed least prime and at most four occurrences

We preserve the **true root prime**, the exact low predecessor cell and its prescribed padding, and the polynomial roughness threshold from the moving Chen comparison. A new positive lower shows that a neighboring integer can be forced to be genuinely composite, with at most four prime factors, and to have a specified genuine least factor. This is not the previous two-alternative Chen gate: the neighbor may have three or four factors, and nothing below provides a split between its two-, three- and four-factor contributions. The result is independent of whether twin primes are finite. As with the weighted R103 comparison, Dirichlet GRH is an explicitly used external analytic input.

## Statement

Use R103's exact d and a predecessor conditions on an actual prime p in [x/2,x-2], p=11 mod12; u=(p-1)/2 has its precise selected low/group factors d and no other prime <=x^zeta, and a is a prescribed disjoint polynomial pad, at exact valuation one for each of its primes. Use the original nonnegative weight lambda_d. Write L=log x and

  H_{d,a}= P_d / phi(d) · prod_{r|a}(1-1/r)/phi(a),
  M_a=sum_d lambda_d H_{d,a},

with P_d as in R103. All fixed new exponents below, including the positive cutoff zeta and the admissible pad budget rho, can be chosen sufficiently small in the specified order. For some fixed delta>0 and **each actual prime** q in [x^(1/8),x^(1/8+delta)] the true count of p in each such d,a cell with

  N=p+2=q n,  q=P^-(N),  v_q(N)=1,  n squarefree,  1<=Omega(n)<=3

is >> x H_{d,a}/[phi(q) L^2], uniformly with fixed parameters. In particular N is an actual composite with between two and four distinct prime factors, all >=x^(1/8). For a fixed p the designated least prime q is unique, as is the low cell d. Hence summing q and d gives actual weighted mass >> x M_a/L^2, on this genuine root-prime support. The lower is also proportional to the reciprocal mass of any specified subfamily of these q. The full fixed-width exponent band has positive reciprocal mass asymptotic to log((1/8+delta)/(1/8)) by Mertens. All implied constants may depend on the fixed window and sieve parameters.

For the same fixed q and pad, the **weight of failures** of the synchronous meeting of p and the whole N by h=floor(c log x) is at most that quantity. Take fixed c>0 sufficiently small. Each of their prime children, including q, fails to meet p by h on both individual trajectories by the R105 deterministic theorem. Thus this positive separation is now proved **without a finite-twin assumption**, after relaxing the rough neighbor gate from Omega(N)<=2 to Omega(N)<=4 while requiring actual compositeness. This is not proof that the earlier positive Chen set itself contains any positive composite-only fraction.

## 1. Scalar weight at the one-pin budget

Fix d,a,q and use log-prime weights on p while proving the lower. Put theta=(log q)/L, z=q, y=q^(5/2), D=x^(3/8-epsilon). Let epsilon>0 be small with fixed slack, let delta>0 be much smaller, and choose the predecessor mask and pad exponents still smaller afterwards. Condition on the actual progression p=-2 mod q and the selected predecessor pins. First omit r=q from all sieve polynomials; its square in N will be explicitly removed. On n=(p+2)/q with no prime <z, use the signed scalar

  W(n)=lambda - sum_{z<=r<y, r|n, r prime, r!=q} (1-log r/log y),  lambda=6/5.

We will also remove n divisible by q and n with any repeated prime. For the resulting squarefree n, each prime occurrence of n outside the sum has log r/log y >=1. Consequently the displayed sum is >= Omega(n)-log n/log y. Since n<=x/q, log n/log y <=(1-theta)/[(5/2)theta]<=14/5. If Omega(n)>=4, then W(n)<=0. Conversely W(n)<=lambda for every n, so a positive lower for its integral over genuine sifted p, after deletions, bounds below the actual mass with Omega(n)<=3. Here n>1 since N~x and q is much smaller.

## 2. Actual moving-mask and ordinary remainder

Without the extra q, the block upper/lower comparison and exact multiplicative model are R103 sections 2--3, "Uniform prescribed polynomial predecessor padding on the genuine exact-profile Chen source". For completeness the reasons they continue to apply on this particular class are as follows. q is outside the tracked and pad sets (choose rho,zeta<1/8), and a distinct target pin r|n, r not dividing q, is literally p=-2 mod r. At each r>=5 in the tracked range the forbidden predecessor residue p=1 is distinct from this target root whenever the prime was not selected. Conditioned on the target bit in the CRT main, the predecessor forbidden probability is at most 1/(r-2); at selected predecessor primes the extra forbidden lift has probability 1/r. The block upper/lower Bonferroni polynomials U_M,L_M of R103 have uniform conditional gap arbitrarily small relative to the exact predecessor mask for every complete vector of target bits. The vector lower M I>=L_M U_N+U_M L_N-U_M U_N, and upper M I<=U_M U_N, therefore pay arbitrarily small *relative* model errors in each ordinary lower or upper sieve; no signed product of lower bounds is assumed nonnegative. The large specified q only adds its genuine base factor 1/phi(q). The q pin can never equal the extra r in the weighted sum. Base local events at 2,3 are covered by p=11 mod12.

The fixed-cell corrected target densities are g(r)=0 at r|6daq, 1/(r-2) at unselected tracked r>=5, and 1/(r-1) otherwise. For fixed-polynomial t above all tracked and pad primes, the positive product V(t)=prod_{r<t}(1-g(r)) has the same positive local constant divided by log t up to a uniform 1+o(1). In particular V(t) is comparable to 1/log t. The extra omission of q has relative 1+O(1/q) effect when crossed; selected d primes are >=L^20 and pad primes have polynomial height. These claims follow from the R103 product comparison or Mertens and the summable local deviations outside missing primes. The scalar upper and lower sieve are dimension one uniformly.

It is important here that the root **is an actual prime** on every tested progression. Under Dirichlet GRH a prime log mass in a reduced progression up to the polynomial moduli at issue has error O(sqrt(x)L^C), uniformly (or subtract the two endpoint estimates). The fixed q accounts for no multiplicity in this error. A R103 block mask is supported on extra divisor products at most x^(C_R zeta+rho+o(1)), with at most the same number of terms times x^o: on block j the even rank R+2j costs a total log modulus bounded by zeta L times sum_j (R+2j)e^(-j), and the fixed pad-square expansion adds at most a. Combined ordinary target index k is at most D; in an upper term with specified r|n its remaining level is D/r, so its total including r is again at most D. The multiplicity of index decompositions, including one extra r, is x^o by the divisor bound. The actual modulus includes the already fixed 12 d a q, and remains polynomial; incompatible residues contribute zero. Thus total absolute progression error per d,a,q is

  O(x^(1/2) D x^(C_R zeta+rho+o(1))).

This is o of the genuine main x H_{d,a}/[phi(q)L] (log-prime weights), by a fixed power if

  delta + theta_d + C_R zeta + 2 rho < epsilon,                     (1)

where d<=x^(theta_d+o(1)) with theta_d=O(r_0 zeta) for the retained geometric ordinary bands; group selected products are subpower. Indeed H_{d,a} is bounded below by (da)^(-1) times an inverse log power. Parameter order: first leave room in the strictly positive numerical margin in section 3, choose epsilon small, the fixed block rank and scalar sieve accuracy, then delta, rho, zeta so (1) and the original R103 restrictions hold. In particular all tracked/selected primes lie below the smallest cutoff used in the upper sieves. No high-level distribution theorem for the full original moving carrier, and no uniform Chen theorem for polynomial APs, has been invoked. Nothing is multiplied by a polynomial number of q before this **per-q** relative estimate.

## 3. Explicit positive margin

The ordinary scalar lower at D,z uses f(s), s=log D/log z near 3 (from below), and the weighted subtraction uses the ordinary scalar upper F at level D/r for the same rough test. At the limiting theta=1/8 and epsilon=0, f(3)=2 exp(gamma) log(2)/3. Write v=log r/log z; then the upper factor normalized to V(z) is 2 exp(gamma)/(3-v) for 1<=v<=5/2. Here even when D/r<z there is no appeal to a lower sieve with s<1. For the upper it suffices to test roughness only to z_r=min(z,(D/r)^(1-epsilon_2)), with a small fixed epsilon_2>0. Now s_r=log(D/r)/log z_r is at least 1 and at most a little over 2 for all factors here. The standard upper is F(s_r)=2 exp(gamma)/s_r; its product correction V(z_r)/V(z)=(1+o(1))log z/log z_r yields exactly 2 exp(gamma) log z/log(D/r) up to vanishing and controllable scalar errors. The least cutoff is still polynomial (near x^(1/16)) before choosing zeta. The lower and upper estimates are the classical dimension-one Jurkat--Richert bounds, as stated and applied, for example, in Pawel Lewulis, "Chen primes in arithmetic progressions", arXiv:1601.02873v4, sections 2, 4 and 5; the scalar factors are also displayed in R102/R103. We use the sieve, not this author's theorem with a new range of moduli.

The prime factor r contributes 1/(r-1) on the conditional main; replacing it by 1/r in this polynomial range has negligible cost. Partial summation with prime Mertens evaluates the weighted sum by its finite v-integral. In units of 2 exp(gamma) times the same positive reference (x/8)H_{d,a}V(z)/phi(q), the limiting signed margin is

  (6/5) log(2)/3 - integral_1^(5/2) (1-2v/5) dv/[v(3-v)]
    = (6/5) log(2)/3 - [log(5/2)/3 - log(4)/15]
    = log(2^13/5^5)/15 > 0.                                        (2)

The factor x/8 is the asymptotic log-prime mass in the half-slab and the selected mod-12 class; changing the endpoints by O(1) is harmless. All exponents are in a compact strict range with 3-v>=1/2 at the limiting parameters; the actual s-v stays bounded away from 0 for the chosen small epsilon,delta. Thus the actual f(s), normalized upper, and prime harmonic integrals vary continuously. Fix the block and scalar errors within the margin (2), and take x large. The signed weight has lower >>x H_{d,a}/[phi(q)L].

## 4. Real deletions and dynamical consequence

The only pieces not yet safely counted by the squarefree sign test have q|n, or r^2|n for some r>=q. Bound their *positive* possible contribution by lambda, ignore the predecessor mask for this deletion and keep the known divisibility q|N. The former has O(x/q^2+1) integer rows; for the latter there are at most

  O(sum_{q<=r<=sqrt(x/q)} (x/(q r^2)+1))
     = O(x/q^2+sqrt(x/q)).

Multiply by O(L) for the true log-prime weights. This is power-negligible relative to the per-cell main under (1) and the additional harmless choice da<=x^(1/8-eta_0). These are upper estimates for bad real integers, not a signed deletion without compensation. On the remaining positive part N is squarefree, q is its least prime, and it has the asserted factor count. Dividing the log-prime mass by at most L yields the stated true count.

Finally, on the progression p=-2 mod q, ad coprime to q, fix a residue class of p mod 2^h failing the R86/R87 affine repair for p,p+2. The exact cofactor is n=(p+2)/q. For p prime and q-rough n one can sieve the two forms p and n to a small fixed-power cutoff less than x^(1/8), and impose the third exclusion p!=1 on all undesignated small predecessor primes. There are two distinct forbidden classes modulo every r>=5 outside 6daq (p=0,-2, in the p-coordinate); for the third class 1 remains distinct. The arithmetic progression in the integer parameter now has length comparable to x/(da q 2^h), uniformly power-long for c sufficiently small. R105 section 3's elementary Selberg-square argument applies unchanged, with the extra factor 1/q, and gives a total bad weight O(x M_a/[phi(q)L^2 sqrt(h)]). Since the positive lower holds separately for q, it follows for every prescribed q in the indicated interval that a positive actual root-prime mass joins its whole neighboring integer quickly, although that neighbor is composite and none of its actual prime children can join p so quickly. No primality of n was imposed or deduced. No new Lean result is asserted here; the unshifted integer implication is the previously verified R105 theorem.
