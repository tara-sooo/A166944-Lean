# The full critical-half polynomial comparator in the localized parity measure

We consider the new critical-half protocol, not the fixed u,v of R138/R139 or the old W'' ledger. Let f be a fixed real polynomial with f(0)=1, f(1-t)=-f(t), and a zero of order at least three at t=1/2. Put

    W_f(m)=mu(m)^2 sum_{d|m,d<=sqrt(m)} mu(d) f(log d/log m).
    A_f(qs)=1-f(log q/log(qs)),  q<s true primes,
    P(m)=1_{m prime},  B_f=W_f-P-A_f.

A_f is zero on all other integers. Assume A_f nonnegative when interpreting it as a source; the signed formula below also allows a bounded signed A_f. Work on the same two literal half-slabs of length x/2+O(1) and both orientations, with L=log x, H=Pi_2 x/L, M=H/L. Define

    a_f=int_0^(1/2) [1-f(t)]/[t(1-t)] dt.

The endpoint is integrable since 1-f(t)=O_f(t). We test the R126 C* matched-block countermeasure against this **full half** protocol. We do not assert its exact additive relation, or its simultaneous compatibility with the later exact physical low-union copy rejected in R138.

## 1. Relative conditional law including the shallow smaller prime

Use the original nonnegative block measure C* of R126 §7, with block length ell=x exp(-L^(1/4)), f_x(n)=lambda(n)1_{P^-(n)>z_0}, z_0=exp(L^a), any fixed 1/2<a<1. All coordinates are actual odd integers; all prime labels and W_f are their genuine arithmetic functions.

For y a true prime or squarefree odd semiprime in the source slab, extend the R126 conditional law to

    sum_m C*(m,y)1_{D|m}
         = 1_{(D,y)=1}/phi(D)+O_{N,nu}(1/(D L^N))             (1)

uniformly for odd D<=x^nu, any fixed nu<1. Unlike R138, both prime factors of y need not be above a fixed power of x. To see this, if (D,y)>1 the left side is zero. Otherwise split the at most two factors of y at x^eta with eta=(1-nu)/4. The large ones cost a power-small relative error by the raw multiple count of Dp (zero if Dp>x), times x/ell=x^o(1) and the log-power bounds for the local weights. Their Euler weights equal 1+O(x^-eta). For small factors apply the R126 block laws (2),(8) by inclusion-exclusion; all moduli D times their product are <=x^(nu+2eta)<x with fixed slack. The unsigned main gains prod_{p|y, small}(1-1/(p-1)), which exactly cancels the corresponding multiplier w(y)=prod_{p|y}(p-1)/(p-2). The f_x-weighted signed line has arbitrary-log relative error before y is summed and f_x(y) is bounded by one. This proves (1), including the small q of A_f. It is a law of this synthetic measure, not a claim of actual distribution on arbitrary moduli above the square-root level.

The squarefree parent restriction must not be discarded: it changes the individual main. For squarefree odd d coprime to y put

    kappa_y=prod_{p>2,p not dividing y}(1-1/[p(p-1)]),
    g(p)=1/[p(1-1/[p(p-1)])]=(p-1)/(p^2-p-1).

Expansion of mu(m)^2 by sum_{a^2|m} mu(a), followed by (1), gives the principal

    E_y[mu(m)^2 1_{d|m}]
              = kappa_y prod_{p|d}g(p),                        (2)

and gives zero for (d,y)>1. Indeed without any requirement at p its squarefree probability is 1-1/phi(p^2), while for p|d it is 1/(p-1)-1/[p(p-1)]=1/p. Primes of y are forced absent. Here and below (2) specifies the principal; the error is paid in the full sum, as follows.

Choose any small fixed epsilon>0 with .5+2epsilon<1. For a<=x^epsilon and d<=sqrt(2x), the actual modulus [a^2,d] has strict fixed slack from x. The absolute aggregate relative error from (1) costs only L^C, since for squarefree a,d the local reciprocal alternatives are 1, 1/p, and two choices 1/p^2, and every finite log-weight can be absorbed. The actual omitted square-divisor sum a>x^epsilon, even after multiplying by tau(m) and the bounded f, has C*-mass per fixed y at most

    (x/ell) x^{o(1)} sum_{a>x^epsilon} a^-2 = x^-epsilon+o(1).

We used the full-dyad multiple count (zero if a^2 exceeds the slab), so no unjustified log-scale tail estimate on short blocks is necessary. The extension of the principal Euler sum in a beyond this cutoff is also power-small: insert a^delta, any fixed 0<delta<1, in the same local positive series with the reciprocal totient, giving L^C since its a-dependent terms are O(p^(-2+delta)). Thus the error in the full conditional half-divisor sum is O_N(L^-N) at this stage.

We may freeze log m to log(y-eps_shift) on its matching block (eps_shift=±2). Use f_+(t)=f(t) for t<=1/2 and zero above 1/2 on the nonnegative log range. This is Lipschitz because f(1/2)=0; it includes the **moving square-root cutoff**, without estimating a discontinuous sum at its boundary. Its change in the half-divisor expansion is bounded by O_f(exp(-L^(1/4))/L) times the number of divisors <=sqrt(2x) for each m. Their conditional expected count is O(L^C) by (1). In particular this loss is arbitrary-log small. No pointwise subpower divisor estimate has been multiplied by an inadequate short-block decay here.

## 2. The Euler derivative, and exact compatibility at natural half-level scale

Define the multiplicative g above on odd squarefree d, supported on primes not dividing y. Then

    D_y(s)=sum_d mu(d) g(d)d^-s
          = zeta(1+s)^(-1) E_y(s).

The Euler product E_y has uniformly bounded absolute coefficient power moment for a small fixed exponent >0: g(p)=1/p+O(p^-3), and the missing Euler factors (2 and at most two primes of y) have uniformly bounded power moments on such a line. This follows directly from the quotient of the one-prime geometric series, so no multiplication of conditional asymptotic errors is involved. The ordinary weighted Möbius sum and its finitely many log derivatives at the endpoint D tending polynomially to infinity therefore have arbitrary-log precision, uniformly in y: convolve with these absolutely convergent coefficients, split the convolution variable at sqrt(D), use the classical Mertens PNT estimate on the short factor and the power tail on the rest. The derivatives of E_y near zero are uniformly bounded. At zero,

    kappa_y E_y(0)
       = 2 prod_{p>2,p not dividing y}
               [(1-1/[p(p-1)])(1-g(p))/(1-1/p)]
           prod_{p|y}(1-1/p)^(-1)
       = 2 Pi_2 w(y).                                      (3)

The first local factor is exactly p(p-2)/(p-1)^2. Formula (3) matters: merely multiplying the old unrestricted derivative by an independent squarefree probability would give a wrong constant.

Expand the fixed polynomial f in powers of log d/log(y-eps_shift). The zeroth Möbius sum has zero limiting main. Its first log derivative gives -E_y(0), with the minus from differentiating d^-s. All higher log derivatives contribute O_f(L^-2). Together with §1 this proves

    sum_m C*(m,y) W_f(m)
       = -2 Pi_2 w(y) f'(0)/log(y-eps_shift) + O_f(L^-2)       (4)

uniformly for these actual source integers. In particular (4) covers the FULL half cutoff, not just fixed powers below one half. It does not infer such a conditional law on the real fixed-shift pairs.

The usual genuine prime/product PNT gives bare source masses x/(2L)(1+o(1)) and a_f x/(2L)(1+o(1)) per orientation. Here the small-factor band can be removed by |A_f(t)|<<_f t: its absolute mass for q<=z is O_f(x log z/L^2), by summing x/(qL) times log q/L. Moreover the w(y)-1 correction to the weighted A_f mass is O_f(x/L^2), using w(qs)-1<<1/q and the convergent sum log q/q^2. For the prime partner w(y)=1+O(1/x).

Thus the symmetric two-orientation C* pairing, denoted by C_*, satisfies

    C_*(W_f,P-A_f)/M -> -2 f'(0)(1-a_f).                       (5)

If f(t)=F(1-2t), this is 4F'(1)(1-a_f), precisely the proposed true short half-level constant. We are checking compatibility with that actual protocol, not replacing the actual square-root BV proof by the model. In the physical analysis the log-slack and cubic midpoint deletion must still be paid separately.

On genuine squarefree primes W_f=1, and on squarefree semiprimes W_f=1-f(t)=A_f, as in the new protocol. C_*(P,P)=0 identically because both primes are z_0-rough. C_*(A_f,A_f) need NOT vanish identically: a semiprime with q<=z_0 does not activate the parity factor. Nevertheless C_*(A_f,A_f)=o(M). The total absolute A_f mass of these shallow sources is O_f(x log z_0/L^2)=o(x/L); on every matching block the actual absolute A_f mass is O_f(ell/L), by the ordinary PNT upper for the large prime uniformly on these almost-full intervals (use A_f(t)=O_f(t) for the small slot). Both weights w of a semiprime are bounded, and the parity multiplier is at most two. Therefore all rows with a shallow A_f endpoint have absolute mass o(M) in the paired source. All remaining A_f-A_f rows are killed exactly by parity.

The mixed P-A_f terms cancel exactly over the two transposed orientations. It follows that

    C_*(B_f,P-A_f)/M -> -2 f'(0)(1-a_f).                       (6)

For the intended positive choice f'(0)<0, a_f<1, the entire positive deficit on the right is supplied by the non-twin residual in this nonliteral model. The model respects the actual single-coordinate polynomial identities and their squarefree mask. Thus the whole half-level short comparison, by itself and along with all the old R126 conditional divisor laws, does not give the required opposite signed upper.

## 3. Exact finite-degree simplex and the genuinely new cofactor test

The obstruction has more geometric content than (6). For a fixed h>0 and squarefree h-rough parent with k actual factors, t_i=log p_i/log m, write

    w_k(t)=sum_{S subset [k]} (-1)^|S| f_+(sum_{i in S} t_i),
    sum_i t_i=1.

This is the genuine value of W_f on that row. If k is odd, complementing a subset gives equal summands from the two halves, since f(1-t)=-f(t). Hence w_k is half the FULL polynomial mixed difference and vanishes identically for odd k>deg f. If one factor exceeds 1/2, no subset containing it enters the half sum. The remaining k-1 variables give a polynomial mixed difference, so w_k also vanishes there whenever k-1>deg f, regardless of parity. These are exact finite identities, not asymptotic rank heuristics.

Put, for k>=3,

    I_{k,h} = 1/k! int_{t_i>=h,sum t_i=1}
                              w_k(t) / prod_i t_i dt_1 ... dt_(k-1),
    a_{f,h}=int_h^(1/2) [1-f(t)]/[t(1-t)] dt.

(Empty sectors contribute zero.) Uniform ordinary PNT on the R126 matched blocks gives this exact fixed-h profile law for C*: true k-factor parents have the weighted measure I_{k,h} x/(2L) across the half-slab, and the other source has its respective prime or a_{f,h} mass. One proves the block version by fixing the first k-1 genuine factors in compact exponent boxes, extracting the largest prime in its true interval of length ell divided by their product, and partial summing. The smallest permitted log-height is hL+O(1); the ordinary zero-free-region error is uniformly small relative to the window ell/x. Order multiplicity is k! when integrating the symmetric simplex; repeated primes cost power-small and the continuous boundary at 1/2 has no effect. Refine the fixed boxes after the x limit. Common factors between the two coordinates also cost power-small by the raw multiple or reciprocal-square bound (all such primes exceed a fixed power).

As every such coordinate is z_0-rough, the block parity multiplier is EXACTLY 1-(-1)^{k+l} on degrees k,l. With both endpoints h-rough and both transposed orientations, its normalized residual is consequently

    C_*(B_f,P-A_f ; both h-rough)/M
       -> 4 [ sum_{k even>=4} I_{k,h}
                    - a_{f,h} sum_{3<=k odd<=deg f} I_{k,h} ].   (7)

Only finitely many k can occur for fixed h. The factor 4 consists of two orientations and the surviving parity multiplier two (the normalization and slab length give M for one unmultiplied product profile). There is no assumption of termwise absolute convergence as h decreases to zero. The whole relation (6) was proved independently of such an interchange.

One explicit missing real comparison can be localized **inside** the exact degree-simplex structure, rather than asking to re-evaluate the ordinary half-divisor main. On degree-three parents m=r s p with the largest prime p>sqrt(m), the genuine B_f value is

    b_f(t_r,t_s) = 1-f(t_r)-f(t_s)+f(t_r+t_s).

This cannot be identically zero on the open positive triangle t_r+t_s<1/2: such an identity forces f to be affine there, by mixed differentiation, incompatible with the polynomial midpoint cubic zero and f(0)=1. Thus there is a fixed compact rectangle of distinct positive small-factor exponents, sum <1/2, on which b_f has one strict sign and magnitude bounded below. A true relative cross-cofactor count on this rectangle,

    sum_{r,s in those true prime bands}
      sum_{p in correct dyad cofactor interval, p prime}
                                    1_{rsp+eps_shift prime},

at a positive multiple of M would distinguish C* on the very same signed profile. Its C* counterpart is identically zero: both these degrees (three and one) are odd and all the selected factors have fixed positive log height. The existing ordinary BV moment for the divisor rs of m can pay the progression with modulus rs, but it has no primality condition on the remaining cofactor p. That is the concrete new joint comparison. The model also identifies its complementary even-parent / true-semiprime sector as killed by the same parity rule. A favorable sign or sufficient size of the net comparison must be proved to affect the desired upper; proving just a positive joint count here would exclude this C*, not prove twins. We claim neither that joint prime count nor a new upper, and do not confound it with the R138 exact physical low-copy incompatibility.

The mathematical contribution is the full-half, squarefree-weighted conditional calculation and its exact finite-profile countermeasure accounting. All asymptotics use the earlier R126 block Liouville/ordinary divisor laws and ordinary PNT; no Lean verification or new analytic theorem about the actual shift is claimed.

## 4. Closed odd-degree account and the numerical degree-eleven choice

There is an exact additional simplification of the finite simplex, sufficient to give the model's two separate signed degree accounts. For **every fixed k**, the full simplex I_{k,0} is absolutely integrable. Indeed f_+ is Lipschitz; pairing subsets according to inclusion of the smallest t_i gives

    |w_k(t)| <= 2^(k-1) Lip(f_+) min_i t_i.

This also controls the ordinary weighted integer mass of the discarded shallow strip on each matching block, not just the limiting integral. Remove a largest prime p_k (>= (x/2)^(1/k)); its true interval has length ell/(p_1...p_(k-1)). Ordinary PNT gives uniformly the upper O_k(ell/(L p_1...p_(k-1))), using the fixed k and the subexponential relative length of the block. Choose the smallest prime p_1<=x^h. The weight above supplies O_{f,k}(log p_1/L), and the remaining k-2 reciprocal prime sums are at most O_k((1+log(L/log p_1))^(k-2)). By partial summation and the elementary sum of log p/p, the resulting block mass is at most

    O_{f,k}(ell/L) [int_0^h (1+log(1/t))^(k-2)dt+o(1)]    for k>=2.

The o(1) is for fixed h; the integral tends to zero with h. This proves the endpoint passage for the fixed-degree true ordinary profiles and controls the z_0-shallow rows (take x large first for each fixed h, then h to zero). Degree one is immediate. We do NOT sum this estimate over unbounded k.

Write f(t)=sum_{j=0}^d c_j t^j. On odd k the half identity converts w_k into one-half of the complete mixed difference. For every j>=k its monomials are

    (-1)^k sum_{a_i>=1,sum a_i=j} [j!/prod a_i!] prod t_i^(a_i).

In the simplex integral divided by prod t_i, the elementary beta integral is prod (a_i-1)!/(j-1)! (successive one-variable beta integrals suffice). It follows that for odd k, including the prime case k=1,

    I_{k,0}=(-1)^k/(2 k!)
        sum_{j=k}^d c_j j sum_{a_i>=1,sum a_i=j} 1/prod a_i.    (8)

There are no odd k>d. Sum (8) over all odd k; the generating series for the inner coefficients is T(z)^k, T(z)=-log(1-z), and

    sum_{k odd} T(z)^k/k! = sinh T(z)
                          = ((1-z)^(-1)-(1-z))/2.

The z coefficient is 1, and every coefficient at z^j with j>=2 is 1/2. Since f'(1)=f'(0), we obtain the exact finite polynomial identity

    sum_{k odd>=1} I_{k,0} = -(f'(0)+f'(1))/4 = -f'(0)/2.
    sum_{k odd>=3} I_{k,0} = -f'(0)/2-1,                       (9)

where I_{1,0}=1. If f(t)=F(1-2t), the last value is F'(1)-1. Despite possible signs of individual profiles, (9) is exact.

Let B_odd and B_even be B_f restricted to odd and even Omega(m), respectively. These partition B_f since nonsquarefree B_f vanishes; they do not mean integer parity. Only the finitely many odd k of (9) contribute. By the same block PNT and the just-proved shallow bound, the full ordinary odd account can be taken from fixed-power rough profiles to the subpower parity gate: the discarded odd parents are o(M) in the pairing, as are shallow A_f sources. There is no odd B on a true prime partner in C* except these negligible shallow parents; on a semiprime partner the surviving odd profiles are multiplied by two. Consequently (7) on these finitely many odd degrees extends to

    C_*(B_odd,P-A_f)/M -> 4 a_f(1-F'(1)).

Subtract this from the independently proved whole limit (6), giving without any infinite-even-simplex limit assertion

    C_*(B_even,P-A_f)/M -> 4 (F'(1)-a_f).                       (10)

This is the separate signed accounting for the parity model, not a proof that the even profile contributions individually sum absolutely as k grows.

For the fixed degree-eleven polynomial chosen by the lead,
F'(z)=z^2(1-31z^2/10+9z^4/4)^2/(1781/92400), with F(0)=0 and F(1)=1,
the coefficients supplied by the new protocol are F'(1)=2079/1781 and
a_f=2 log 2-3513/7124. Equations (6),(9),(10) give, in units M,

    odd composite profile sum (before pairing) = 298/1781,
    odd residual pairing  = -0.5977886823098...,
    even residual pairing =  1.0965968396305...,
    net residual pairing  =  0.4988081573207....

These numerical accounts use exactly the same physical degree polynomial evaluated in the nonliteral C* measure; the old R138 retuned u,v/h capacities are NOT imported. Thus a strictly positive net deficit in the proposed degree-eleven comparison is compatible with all its present whole-half and ordinary moment inputs, with an explicit low odd account and a larger even account. The corresponding true shifted signed comparison, including the genuinely coupled prime cofactor discussed in §3, remains unproved.
