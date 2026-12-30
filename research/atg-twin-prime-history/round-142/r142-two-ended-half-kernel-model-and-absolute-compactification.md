# The entire half-kernel response matrix in C*, and absolute compactification at both ends

Use the R140 critical-half protocol on the same half-slabs and both orientations, L=log x, M=Pi_2 x/L^2. For a fixed polynomial b, put

    W_b(m)=mu(m)^2 sum_{d|m,d<=sqrt(m)} mu(d) b(log d/log m).

Throughout b(1/2)=0; in the absolute estimates below also b'(1/2)=0. We permit both the R140 antisymmetric degree-eleven f and the symmetric quadratic g(t)=(1-2t)^2. The C* nonliteral positive measure is precisely R126 §7, not the exact physical low-union copy excluded in R138. The **same C*** is used for all b and all previously valid P/A_b columns. For a semiprime source A_b we additionally require b(0)=1 (so A_b(t)=1-b(t)=O_b(t) at the shallow endpoint), and A_b>=0 when treating it as a nonnegative source. Neither condition is needed for the W_b-only matrix.

## 1. Direct two-variable Euler calculation of the full C* matrix

For every fixed pair of polynomials f,g with f(1/2)=g(1/2)=0,

    sum_{both orientations,m,y} C*(m,y) W_f(m) W_g(y)/M
                   -> 2 f'(0)g'(0).                            (1)

No symmetry of the polynomials is needed. The fixed family can be arbitrary and the same measure and choice of precision work simultaneously. This is an independent calculation on the model; we do not use the actual two-ended short-sum comparison at half level to prove (1).

Indeed R126 §7 gives on each matching block J,J+eps of length ell_J comparable to x exp(-L^(1/4)) the joint prime-divisor law, for odd D,E<=x^(1-eta) with fixed eta>0,

    sum_{m in J,y in J+eps} C*(m,y) 1_{D|m,E|y}
        = ell_J/(2DE)+O_N(ell_J/(DE L^N))     if (D,E)=1,

and zero if (D,E)>1. In particular it is legitimate to use an individual modulus a little above sqrt x on EACH side of this *model* law. The f_x parity correction was already paid at arbitrary-log precision in that law. Its proof uses signed one-sided Liouville sums and the gcd exclusion, not a two-shift Liouville theorem.

Expand both squarefree factors by a^2|m, b^2|y, keeping a,b<=x^epsilon with .5+2epsilon<1. The two expanded moduli are [a^2,d], [b^2,e] individually within the strict range. Sum the arbitrary-log relative errors on the coprime cases; the absolute reciprocal sum costs only L^C, since each independent side has local possibilities 1, 1/p and two choices 1/p^2 (d,e,a,b are squarefree). The omitted literal a or b tail costs power-small: the block pair measure is bounded by L^C/ell_J, and over the full dyad the number of m with a>x^epsilon and a^2|m, counted with divisor multiplicity, is O(x^(1-epsilon+o(1))). All polynomial half weights and truncated squarefree sums are bounded by fixed divisor powers, and the other endpoint has at most ell_J x^o(1) total such multiplicity. Summing x^o(1) blocks preserves the power saving. Extending the positive reciprocal principal sums in a,b to infinity is equally harmless by inserting a fixed small power of a or b: their local terms become O(p^(-2+delta)), summable. This justifies the squarefree Euler calculation without an uncontrolled signed cutoff.

To freeze each logarithm and its moving square-root cutoff on its own matching block, use b_+(t)=b(t) for 0<=t<=1/2 and zero above. It is Lipschitz, so replacing log m or log y by the logarithm of a block representative changes each coefficient by O_b(exp(-L^(1/4))/L) (and includes the actual cutoff). The summed product of the two truncated divisor counts is O(ell_J L^C), from the same nonnegative joint law for d,e<=sqrt(2x). Thus this loss is arbitrary-log small. The two representative logs are L+O(1).

In the relative local probability on odd pairs, simultaneous p-divisibility is forbidden and either marginal has P(p^j divides n)=p^-j. Requiring squarefreeness of BOTH coordinates leaves local mass

    kappa_p=1-2/p^2.

If p divides one of the designated squarefree moduli d,e, its exact valuation one is required and local mass is (p-1)/p^2. The other designated modulus may not also contain p. With

    K=prod_{p>2}(1-2/p^2),   h(p)=(p-1)/(p^2-2),

the resulting principal is ell_J/2 times K h(d)h(e), restricted to coprime odd squarefree d,e. In particular the old independent one-coordinate squarefree factor cannot just be multiplied twice.

The two-variable Dirichlet product of the remaining Möbius sums is

    sum_{d,e odd sf,(d,e)=1} mu(d)mu(e)h(d)h(e)d^-s e^-t
      = prod_{p>2}(1-h(p)p^-s-h(p)p^-t)
      = zeta(1+s)^(-1) zeta(1+t)^(-1) E(s,t).

The Euler quotient has a finite absolute coefficient moment in both variables of some small positive power: h(p)=1/p+O(p^-2), and the mixed terms of the quotient start at reciprocal order p^-2 (weighted p^(2delta) is still summable for delta<1/2). The geometric factor for the missing prime 2 is also harmless. At the origin,

    K E(0,0) = 4 prod_{p>2} [(1-2/p^2)(1-2h(p))/(1-1/p)^2]
             = 4 Pi_2.                                         (2)

Use the ordinary Mertens PNT with finitely many logarithmic derivatives in each variable. Equivalently convolve its two copies with the absolutely summable Euler coefficients, splitting at fixed powers of the two polynomial cutoffs and paying the coefficient power tails. The zero of each reciprocal zeta at zero kills the zeroth-power log coefficient on that side, and both first log derivatives supply the leading value E(0,0) (two minus signs cancel). The higher derivatives are finite and cost O_{f,g}(L^-3). Thus both polynomials and their full critical cutoffs give a block main

    ell_J/2 * [4 Pi_2 f'(0)g'(0)/L^2 + O_{f,g}(L^-3)] .

The total of ell_J over the two orientations is x+O(1), yielding (1). This is valid with an arbitrary finite number of test polynomials, not merely for their scalar linear combinations with a prime source.

The R140 conditional one-source formula (already proved including a shallow smaller prime in A_b) continues to give

    C_*(W_f,P) -> -2f'(0),    C_*(W_f,A_b) -> -2f'(0)a_b,

in the usual M normalization. As before PP=0 exactly and A_b A_c=o(M) in raw mass (the shallow smaller factor may disable the parity gate; its weighted source mass is o(x/L)). Hence (1) really coexists with the old entire cross-source matrix in the SAME single positive model.

## 2. A genuine absolute compact estimate on both ends, including the quadratic kernel

We also extend R141's positive compactification to every two polynomial half kernels b,c with a zero of order at least two at the midpoint. There exist fixed z>1 and delta>0 such that, on either the actual fixed-shift pairs T or the single C*,

    sum z^(Omega(m)+Omega(y)) |W_b(m)W_c(y)| <<_{b,c} M,
    sum_{min(P^-(m),P^-(y))<=x^r}
          z^(Omega(m)+Omega(y)) |W_b(m)W_c(y)| <<_{b,c} r^delta M, (3)

for 0<r<=1/2. The analogous assertions hold in the one-coordinate ordinary mean, with scale |J|/L on the matching blocks. In particular both endpoints can be restricted to bounded degree and fixed positive least-factor height at arbitrarily small absolute error, with the same weights. This is a positive estimate, not a signed comparison.

Here is the improvement needed for the quadratic at the endpoint. As in R141, smoothly extend b_+ on the negative half-axis to compact support. A double midpoint zero makes its third distributional derivative a finite measure, so its Fourier transform is O_b((1+|u|)^-3). On squarefree integers the exact Fourier factorization gives

    |W_b(m)| <<_b mu(m)^2 int_R (1+|u|)^-3
                   prod_{p|m} |1-exp(iu log p/L)| du.           (4)

The harmless rescaling factor log m/L and rescaled frequency transform are bounded uniformly, so the multiplicative product is defined independently of m, not separately for each integer. Cubic zeros can also be used but are not necessary. The crude replacement by min(2,|u| log p/L) with harmonic coefficient 2 would be borderline for the quadratic; we instead keep the true periodic mean.

For 0<=delta<1 define the nonnegative periodic function

    psi_delta(v)=2^delta |1-exp(iv)|^(1-delta).

It is bounded by 2, has bounded variation per period and mean
a_delta=(2pi)^(-1)int_0^(2pi) psi_delta(v)dv, continuous at delta=0 with a_0=4/pi<2. For every fixed eta>0,

    sum_{p<=x+O(1)} psi_delta(u log p/L)/p
                   <= (a_delta+eta) log(2+|u|)+O_{delta,eta}(1)   (5)

uniformly in u, for all sufficiently large x. We give the details since uniformity in frequency matters:

* Put H_0=log L and Y=exp(H_0^4). For |u|<=sqrt L the contribution of p<=Y is O_delta((|u| log Y/L)^(1-delta))=o(1), by the ordinary weighted prime harmonic bound. For sqrt L<|u|<=L^2 it is at most O(log H_0), absorbed by eta log(2+|u|).
* On Y<p<=x and |u|<=L^2, use the zero-free-region prime reciprocal sum with error O(exp(-c sqrt(log Y))) and integrate by parts against the bounded-variation function psi_delta(u log p/L). Its total variation is O_delta(1+|u|), so the error is o(1). The integral is bounded by int_0^|u| psi_delta(v)dv/v. Its small range is finite since psi_delta(v)=O(|v|^(1-delta)); on v>=1 the difference from its mean has a bounded periodic primitive. Integration by parts gives a_delta log(2+|u|)+O_delta(1).
* If |u|>L^2 the trivial bound 2 log L+O(1) is already at most log |u|+O(1). The O(1) extra possible endpoint primes do not change (5).

Choose delta>0 small, eta>0 and z>1 so that

    z (a_delta+eta)+delta < 2.

Such an open choice is possible by the strict value 4/pi. The actual Nair--Tenenbaum/Henriot upper (the fixed shift (4) in R141) can be applied to the two squarefree-supported multiplicative nonnegative weights with prime values z psi_delta(u log p/L), z psi_delta(v log p/L). Their prime values are uniformly bounded and growth constants uniform, as required. Its Euler exponential is at most C (2+|u|)^(z(a_delta+eta))(2+|v|)^(z(a_delta+eta)), times the common x/L^2 normalization. This is integrable against the two decays in (4). For the model, bound C*(m,y) by 4Pi_2 w(m)w(y)/ell_J per matching block, drop the gcd mask, and use the ordinary Shiu one-variable upper on each endpoint. In its precise form as quoted in [Henriot, p. 1](https://arxiv.org/pdf/1102.1643), a bounded-prime-value nonnegative multiplicative function with uniform n^epsilon growth has mean at most a constant times ell_J/L times its prime Euler exponential on intervals ell_J>=x^alpha, alpha fixed. Our squarefree-supported functions have these hypotheses, and multiplication by w(p)=1+O(1/p) changes that exponential by only a bounded factor. Multiplying the two separate bounds and dividing by ell_J, then summing blocks, gives the same integrable upper. This also proves the ordinary one-coordinate version.

For a selected low prime p<=x^r, the exact factor in (4) is at most (|u|r/2)^delta psi_delta(u log p/L). All other factors are dominated by psi_delta, pointwise, without enumerating multiple possible low primes. Thus a low factor on the first endpoint gives an additional r^delta |u|^delta, and on the second similarly with v; the new exponents remain integrable by the strict choice of z,delta. This proves both statements (3). A degree>K on either side costs O(z^-K M). The actual argument uses the already specified external positive upper, not a new signed form of that theorem. Relative shifted-prime claims are not needed.

An A_b or P in place of one kernel can equally be bounded by the R141 squarefree product with prime values log p/L (up to a fixed constant), also for small q. Thus all common P/A columns and their compactification coexist with (3); the shallow AA error in §1 is paid rather than set to exact zero.

## 3. Independent parity-profile computation

The direct Euler proof of (1) did not require (3), but the new absolute estimate now justifies the full-simplex version and confirms both parity distributions for general kernels, not only odd-degree polynomials.

For a fixed k let I_{k,r}(b) be the genuine ordered-log-simplex integral divided by k! from the R140 tensor note, with all prime relative log heights >=r. Its univariate ordinary meaning per block is |J| I_{k,r}(b)/L, by ordinary PNT with the largest prime free in its true short block interval (all k heights are fixed positive). The same assertion holds with absolute values of the continuous kernel. From the one-coordinate version of (3), for each kernel b,

    sum_k int |b's actual half coefficient| d(simplex measure) < infinity,

where the integral over each degree is the full r to zero limit. Indeed positivity allows first any finite list of fixed degree/profile boxes; (3) bounds their absolute sums and low strips uniformly. Its z^k factor also bounds the degree tail. Thus order-of-limits exchanges needed below are paid by (3), not a formal interchange on an infinite signed simplex.

For odd integers on an ordinary block, without the model weight, the one-variable squarefree local mass is kappa'_p=1-1/p^2 and designated factor mass relative to it is h'(p)=1/(p+1). The one-variable Euler quotient of prod_{p>2}(1-h'(p)p^-s) by reciprocal zeta has, after multiplying the squarefree local masses, constant 2 at zero. The same absolute-coefficient convolution as §1 therefore gives

    sum_{n odd in J} W_b(n) = -|J| b'(0)/L + O_b(|J|/L^2).

Indeed at each p>2, (1-1/p^2)(1-1/(p+1))/(1-1/p)=1, and the missing prime 2 gives 2. The signed lambda(n) sum of W_b is arbitrary-log small relative to |J|, by expanding the squarefree mask and d as in §1 (only one variable now): the ordinary signed Liouville sum over multiples of [a^2,d]<=x^(1-eta) is uniformly log-small on the almost-full block, by classical Mertens with lambda=mu*1_square, complete multiplicativity and the same square-tail truncation. Coprime factors are not presumed independent in that calculation. Consequently each parity class has half the ordinary normalized total. Using just-justified absolute compactification and the finite degree simplex laws yields the exact identities

    sum_{k odd} I_{k,0}(b) = sum_{k even} I_{k,0}(b) = -b'(0)/2.  (6)

This is consistent with the finite sinh formula for the antisymmetric f in R140. For the symmetric quadratic g the even degree above two vanishes exactly, and I_2(g)=int_0^(1/2)4t(1-t)/(t(1-t))dt=2=-g'(0)/2; (6) gives the absolute convergent odd account as well.

At each fixed positive r both genuine block profiles are bounded degree; the C* gcd correction costs power-small there, and its parity multiplier is exactly 1-(-1)^(k+l). Formula (3) pays all removed low-factor or large-degree rows. Therefore its full response alternatively equals

    4 M [ (sum_odd I_k(f))(sum_even I_l(g))
          + (sum_even I_k(f))(sum_odd I_l(g)) ] + o(M)

in the unnormalized pairing, and (6) gives exactly (1).

Thus the independent nonliteral C* reproduces even the entire centered half-kernel matrix, its absolute compact bounds, and all earlier ordinary/true single-source comparisons at once. It can forbid the two full high-rough prime-parity source combinations, with shallow errors vanishing in these weighted tests. This does not contradict an additional genuinely fixed-shift **joint** signed constraint; the earlier R138 exact physical low-copy incompatibility still applies only to that simultaneous, different pair requirement. No actual new relative sign, twin lower, or comparison with an exact parent-dependent selection is asserted. The new unconditional actual result in §2 is absolute compactification for both critical-half weights, including the quadratic. The matrix evaluation in §1 is independent model arithmetic.
