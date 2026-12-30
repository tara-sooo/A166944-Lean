# Exact combined half-filter accounts in the pure C* parity measure

This short independent model check uses the R143 combined weight, **once per physical orientation**, not the earlier one-parent f or the retuned R138 B'. On a squarefree coprime pair put N=my and

    W_F(N)=mu(N)^2 sum_{d|N,d<=sqrt(N)} mu(d) F(1-2 log d/log N).

Take the fixed odd polynomial of the actual mixed/AA calculation,

    F(z)=(61/2)z^5-(101/2)z^7+21z^9,
    F(1)=1, F'(1)=-12, F''(1)=1.

Write b(t)=F(1-2t), L=log x, M=Pi_2 x/L^2. Use one half-slab I=[x/2,x-2], I'=I+2, as in R143 arithmetic; the transpose would double every account below. The model is exactly R126's matched-block C*, with gcd exclusion, local weight w and subpower parity gate z_0=exp(L^a), 1/2<a<1. The nonnegative base C0 is the same model with its parity factor removed. No actual fixed-shift combined mean is proved by this calculation.

## 1. The entire combined model main is F''(1) M, once

For any squarefree N, reflection of subsets and antisymmetry of b give the exact identity

    (1-lambda(N)) W_F(N)
                = mu(N)^2 sum_{d|N} mu(d) b(log d/log N).       (1)

Indeed for odd total prime degree the full polynomial sum is twice its lower half, and for even total degree it vanishes. The midpoint contributes zero, as required. On C0 and C* the gcd mask ensures distinct factors of the two endpoints and mu(N)^2=mu(m)^2 mu(y)^2.

On both z_0-rough endpoints the parity multiplier in C* is literally 1-lambda(N), so (1) applies without error. We first justify dropping the small-factor exceptions in this argument, including the corresponding high-degree tail if desired. The truncated half function b_+ has fourth continuous derivatives at the midpoint and fifth derivative of bounded variation, hence Fourier decay O((1+|u|)^-6). Its exact squarefree divisor factorization uses the same frequency on the primes of both endpoints, after rescaling log N to 2L:

    |W_F(my)| << mu(my)^2 int_R (1+|u|)^-6
                    prod_{p|my}|1-exp(iu log p/(2L))| du.

Use the R142 periodic-mean estimate for psi_delta(v)=2^delta |1-exp(iv)|^(1-delta) on each endpoint, with mean continuous at delta=0 and a_0=4/pi. Choose fixed z>1, delta>0, eta>0 small enough that 2 z(a_delta+eta)+delta<5. Dropping the gcd mask in the nonnegative upper for C0, bound each genuine matched block by its product of the two one-variable Shiu upper sums divided by its length, exactly as in R142. The two exponents now add at the SAME frequency, and remain integrable against power -6. A low prime on either endpoint gives the additional one-time gain (r|u|)^delta for prime height <=rL, without summing such prime incidences. Consequently

    sum C0 z^(Omega(m)+Omega(y)) |W_F(my)| << M,
    sum_{min(P^-(m),P^-(y))<=x^r}
                        C0 |W_F(my)| << r^delta M.             (2)

The same bounds hold for C* by its factor at most two. This proof only uses the ordinary one-variable nonnegative upper on the artificial product blocks; no DFI or actual two-prime signed correlation is needed. Taking r=L^(a-1) makes the parity-gate omission o(M). Since the absolute full sum in (1) is at most twice |W_F|, (2) also pays its own low-factor excision. Hence

    sum C* W_F(my)
       = sum C0 mu(my)^2 sum_{d|my} mu(d)b(log d/log(my))+o(M). (3)

We evaluate the latter by a finite ordinary simplex identity. For one coordinate with actual factor log heights t_i (sum one), define the full monomial difference L_j(t)=sum_{S}(-1)^|S| t_S^j. For j=0 it vanishes on every nonempty profile; for j>=1 it vanishes for degrees k>j. Its full ordinary degree-integrated signed coefficient, summed over the finitely many k, is

    I_j=sum_{k=1}^j 1/k! int_{sum t_i=1}
                           L_j(t)/prod t_i dt_1...dt_(k-1).

Expand the complete mixed difference. An exponent tuple a_i>=1 with sum j contributes (-1)^k j!/prod a_i!. The elementary simplex beta integral, after division by prod t_i, is prod (a_i-1)!/(j-1)!, giving

    I_j = j sum_{k=1}^j (-1)^k/k!
                          sum_{a_i>=1,sum a_i=j} 1/prod a_i
        = j [Z^j](exp(-T(Z))-1) = -1_{j=1},

where T(Z)=-log(1-Z). Each contributing degree integral is absolutely finite, by its polynomial factor prod t_i; equivalently one may use (2) for the full two-axis expression. Put I_0=0. This is a finite computation for each j, not an interchange of an unbounded signed degree sum.

For any fixed positive rough cutoff h the two ordinary profile means on the matched blocks follow by ordinary PNT, choosing the largest remaining prime last; the same true finite-degree simplex measures as R140/R144 apply. The Euler weights are 1+o(1) and common factors of the two coordinates have power-small cost on this fixed h support. The log ratios of the two coordinates tend uniformly to one half inside the paired blocks. The combined full polynomial therefore has the ordinary product-profile expression b((s+t)/2), where s,t are subset-log heights of the two individual coordinates. After expanding this polynomial only its coefficient of s t survives the two I_j rules. This coefficient is b''(0)/4=F''(1). The finite-profile endpoint passage to the full model is legitimate by (2), or by the finite polynomial factor integrals just used.

Finally the unmultiplied C0 product-profile normalization on a block of length ell is 2Pi_2/ell times (ell/L)^2; the total of ell in ONE orientation is x/2+O(1). Its normalized coefficient is thus M, not 2M. Combining with (3) gives

    sum_{once} C* W_F(my)/M -> F''(1)=1.                    (4)

Using both orientations would give 2, in agreement with doubling the entire sum, but we use the once-per-pair convention of R143 arithmetic throughout the accounts below.

## 2. The pure model also pays the actual gross mixed/AA reference

The actual combined R143 arithmetic note proves the mixed coefficient in ideal equal endpoint logs is

    W_mix(t)=1-F(t)-F(1-t) = -D(t(1-t)),
    D(u)=u(12+(25/2)u-(553/2)u^2+189u^3),

for a squarefree semiprime of smaller relative log height t and a prime at the other endpoint. This is the same coefficient in the pure model: paired block log ratios tend uniformly to equality, and the half function is continuous even at the possible singleton midpoint. On [1/8,1/2], D>=51/256 by exact concavity on [7/64,1/4]: its second derivative is 25-1659u+2268u^2, negative throughout that interval, and the endpoint values are 18912957/16777216 and 51/256. On all t it is nonnegative, as R143's concave bracket computation shows.

For any fixed positive h>0 the pure model's ordinary semiprime profile has reciprocal measure dt/[t(1-t)] on h<t<1/2. The unweighted prime profile has ordinary coefficient one. A prime--semiprime pair has odd total factor count, hence the model multiplier is exactly two on the h-rough population. There are two placements (P on the first coordinate or P on the second) in the ONE orientation sum over the dyad. Both are included once. Therefore the true-coordinate mixed-model count with smaller semiprime height >=1/8 is

    4 M int_(1/8)^(1/2) dt/[t(1-t)] = 4 log(7) M
                                   = 7.7836405962... M.

The semiprime-source count in each specified orientation is 2 log(7) M=3.8918202981... M, exceeding the R143 arithmetic Wu true-source lower 2.43505912204 M and its Chen alternative. Since each such model row contributes at most -51/256, the negative gross alone is at least (51/64) log(7) M=1.5506471500... M, more than the actual -.9359 M mixed/AA upper requirement. Here "model count" means actual prime and semiprime coordinate values under the nonliteral measure, not real adjacent twin or almost-prime counts.

One can compute the entire mixed account exactly, not just check the gross. Use (2) to pass h down to zero in its weighted contribution. The integral is elementary:

    int_0^(1/2) D(t(1-t))/[t(1-t)] dt
       = sum_{j=0}^3 c_j (j!)^2/[2(2j+1)!]
       = 373/120,

where (c_0,c_1,c_2,c_3)=(12,25/2,-553/2,189). This uses symmetry of the ordinary beta integral. Hence in the once-per-pair normalization,

    model mixed account /M -> -4*(373/120) = -373/30.

The PP atom is exactly zero in C*. AA is zero when both semiprimes are z_0-rough; a shallow coordinate may disable the gate, but its **weighted combined** contribution is o(M) by (2). Thus (4) gives the explicit partition of the model's signed combined budget:

    PP                 0
    mixed             -373/30
    AA                 0 (limit)
    all higher rows    403/30
    total              1.

In particular the whole actual upper on mixed+AA and the proposed positive full main do not alone contradict this same parity control; its higher-row signed sum is large and positive. We do not assert compatibility with an independent actual upper not yet proved, nor that its literal high-copy counterpart is feasible. The arithmetic sign and gross reference are checked on exactly the new combined polynomial; none of the retuned A' bounds or R140 independent nonnegative A_f coefficients is imported (indeed b for this combined polynomial need NOT define a nonnegative separate A_b source).

## 3. Connection to the actual-eligibility null transport

The R144 v=T+2P-S_a-S_b-S_c, with a+b+c=1 and all three in (.30,.37), has its FULL one-axis signed subset measure

    Delta_v = 2 sum_{i=1}^3 delta_(1-t_i) - 6 delta_1.

All its support lies strictly above one half. This is an immediate exact calculation from the full prime, semiprime and triple subset measures and is stronger than the half identity used there. Its convolution with the opposing Delta_v' therefore has support at s+t>1, exactly above the combined half cutoff for the equal-log product. Hence the same tensor null direction also kills the entire combined half coefficient for every b with a continuous midpoint-zero half extension. This includes the present F and does not need its antisymmetry.

For the actual-label lifting of R144 the degree is at most three per endpoint and the log profiles and two log ratios agree to O(Delta) in its common position blocks. The finite subset extension is Lipschitz: the discrepancy in the combined coefficient is O_b(Delta), after taking the profile mixtures. A small extra detail is required because those R144 diffuse couplings need not have coprime labels everywhere. On the perturbation support there are at most three primes per endpoint and each exceeds x^.30. By |v'_J(y)|<=C/M_J, the total opposing signed weight sharing a given such prime p is O((|J|/p+1)/M_J). Summing over each supported m and its at most three primes bounds the raw perturbation mass of gcd collisions by O(alpha(|J|x^(-.30)+1)) per block. The combined weight is uniformly bounded at these degrees. Thus their effect, including the distinction of squarefree N versus separate squarefree endpoints, is power-small after summing the log-power number of blocks.

Consequently the two R144 nonliteral couplings with the SAME genuine high marginals and true low rows differ by O_b(alpha Delta M) plus a power-small term in these new combined half tests as well. They still change their PP atom and the earlier signed R144 residual. This is pairwise indistinguishability inside that construction, NOT a proof that either matches the actual high numerical shifts. The pure C* calculation in §§1--2 is separate from that marginal-constrained null transport. No actual higher-degree signed upper or twin lower is proved by either.
