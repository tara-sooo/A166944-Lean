# Actual signed transfer for the even/odd block with a rough free cofactor

Keep exactly the R133 wide small-block geometry, the true P/A partner sequence of R124 and both physical orientations of the original dyad. We give a new actual **signed** comparison on a labeled rough-cofactor population. It evaluates the even/odd combination before taking absolute values. A genuine prime free cofactor remains a separate condition; the rough-proxy result is not substituted for it.

Write the K true, distinct small prime labels in (.001,.01] in log-height units, K>=4, as r_1<...<r_K, a=product r_i, t_i=log r_i/L, s=sum t_i<=.02, t=min t_i. Choose the true prime e, of height E, in

    .48-s < E <= .48-s+t.

Put d=ae. This is a unique small-slot product and one large prime per labeled d. Thus d has height in (.48,.49], and its prime factors all exceed x^.001. For actual m in the original dyad divisible by d, write b=m/d and B_0=1-log d/L, so

    .51<=B_0<.52, log b/L = B_0+O(1/L).

When b is a genuine prime, the labeled row is counted exactly once, is a genuine member of D_.001 outside Pcal and U, and has the literal W'' coefficient from the previous exact profile calculation:

    c_A=(-1)^K[-B_0+K-2.5 C(K,2)+30 C(K,3)],
    c_P=(-1)^K[B_0-C(K,2)+6 C(K,3)],

up to the harmless uniform O(1/L) from the actual height of b. Neither side uses a synthetic pairing.

For the additional flat correction variant proposed in R133 (remove only Y/X marks with at least two tiny labels <=.01 while keeping B,Z), the same genuine profile formula instead has

    c_A^flat=(-1)^K(K-B_0), c_P^flat=(-1)^K B_0.

This follows from the exact subset expansion on this region: it removes precisely the lower marked pairs/triples on its K small slots, while the upper pair contribution is zero and all other triples are already inactive. Any statement that the **global** flat correction preserves the old signed total is separate from this pointwise calculation; we do not assume it for the original score.

## 1. A true shifted signed proxy, uniformly at the natural scale

Set h=.001. Instead of the true-prime condition on b, define a labeled rough-cofactor sum Psi for either coefficient pair above:

    Psi = sum_(orientations, a,e, m=d b in the dyad)
        L * [c_A A(y)+c_P P(y)]
             * (e^gamma h / B_0)
             * 1_(P^-(b)>x^h),

where y is the actual opposite integer, m+2 or m-2. The factor e^gamma h/B_0 is an explicit density normalization; it defines the tested weight, not a theorem that primality of b follows from roughness. The proxy has true prime labels a,e, a genuine rough parent m, and the exact opposite partner. If b is composite it may have additional small factors not among the selected r_i or another eligible large divisor; thus Psi is a labeled incidence, not a count of complete original K-factor profiles. Repeated prime factors may be removed at o(H) cost since all primes dividing m exceed x^h, and all coefficients and representation counts are bounded by fixed divisor powers.

For fixed d, every prime p<=x^h is coprime to d. Divisibility of b by p then is equivalent to p|m with d already imposed. Thus the actual progression theorem R121 §3 for P(y) and A(y) applies with modulus d k for a rough-sieve divisor k. Use the dimension-one upper/lower Rosser-Iwaniec sieve at level x^.0099. The largest combined exponent is .4999<1/2. The sieve density on p>=3 is 1/(p-1), and its local product is

    V_h ~ 2 Pi_2 e^(-gamma)/(h L).

The aggregated actual progression error is o(H) even with the two signs, mark product order, weights, and squarefree deletion. Indeed all labeled variables and k divide the progression modulus, so their total representation count is bounded by a fixed divisor power; there are at most 20 small labels. The coefficient signs are determined by the labeled d, and each positive magnitude can be transferred via the upper and lower sieve separately. The coprimality-to-unrestricted principal deletion is justified exactly as in R132, using true y factors >=x^.01 and their reciprocal-square cost. No arithmetic assertion about complete prime factorization of b is used.

For each G(y) in {P(y),A(y)} the actual rough count at d therefore has principal V_h/phi(d) times its actual unrestricted partner total, with the signed-transfer error bounded by the corresponding linear sieve gap times the total absolute principal. At s=.0099/.001=9.9, that gap is at most 4 rho(8.9)/9.9 <6e-10, as proved by the exact rational Dickman grid of R132. All finite prime-label reciprocal sums here are bounded independently of x.

Specifically the small-product absolute reciprocal mass is <=10+o(1) by the Euler product on (x^.001,x^.01], and e has total reciprocal mass <.05 on its range (.46,.48]. Therefore the combined reciprocal mass of d is <=.5+o(1). For the original coefficient, K<=20 gives |c_G/B_0|<70000. The partner A+P total in both orientations is <=(2+o(1))x/L. Since

    L * e^gamma h * V_h -> 2 Pi_2,

the absolute main cap after normalization and division by H is <=140000+o(1). Multiply by 6e-10: the relative remainder in the signed proxy is <.0001H. For the flat coefficient, |c_G/B_0|<40 gives instead a cap 80, and hence error <1e-6H. This very small error is for the **actual rough proxy**, not the true-prime cofactor row.

## 2. Its all-K signed ordinary main is explicitly bounded

The same multiplication by e^gamma h/B_0 converts the rough principal to the ordinary reciprocal integral with the dependent b height in its denominator. The principal for A(y) has ordinary factor alpha_A=log(33/16) in units x/(2L), since its weight is t for v<t<=.48 and 1 thereafter. The prime factor alpha_P is 1. Thus in units H, including BOTH orientations, the actual proxy principal is

    2(alpha_A I_A + I_P),

where I_G is the signed ordinary simplex integral of c_G over the K small-slot geometry of the previous note, with dependent large coordinate B_0, and summed over every K=4,...,20. This is an alternating (not absolute) integral.

We evaluate a rigorous enclosing interval as follows. Partition [.001,.01] into bins of width 1/10000, and use the positive atanh power series and outward rational rounding for each bin's log reciprocal mass (denominator 10^18). For a sorted list of bins, including only those with sum of upper endpoints <=.02 gives a lower for the domain, and including those with sum of lower endpoints <=.02 gives an upper. The e interval has length equal to the least small height. Use its least-bin lower or upper endpoint in the respective two estimates. Divide labeled small-slot integrals by K! exactly, using truncated integer polynomial powers: the difference of the Kth powers of consecutive suffix polynomials selects the least occupied bin. This sums all K up to the geometric cap 20, not just the first few even terms. The e B_0 denominator lies between .46*.51 and .25; the height B_0 lies in [.51,.52]. Use the outward endpoints of the corresponding bracket coefficients. For the signed upper, subtract the lower integrals at odd K from the upper ones at even K; reverse these for the signed lower.

The accompanying exact rational replay gives

| coefficient | I_A lower..upper | I_P lower..upper |
|---|---|---|
| original | .194304759641 .. .462951738829 | .029495092861 .. .077482703305 |
| flat | .012118300009 .. .017668952680 | .001968811925 .. .002772914759 |

It also verifies .72<log(33/16)<.73 by the same log series. Thus the actual rough proxy conclusions, after the proven arithmetic comparison errors in §1, are

    original: liminf Psi/H > .3386,
              limsup Psi/H < .831;

    flat:     liminf Psi_flat/H > .021386,
              limsup Psi_flat/H < .031344.                 (2)

These estimates are on the true partner populations with rough labeled free cofactor, so they demonstrate a real signed cancellation of the positive envelope *on this proxy*. In the flat case the original large binomial spikes have already been removed from the coefficient by the different global correction proposal, explaining the smaller proxy scale. No claim is made here about the validity of that global correction transfer, which is treated separately.

## 3. The specific true-prime residual and existing proof inputs

Let S_G be the real sum using exactly the same a,e and y with b a genuine prime. The exact identity, with the coefficient normalization convention above, is

    S_G - Psi_G =
       sum_(a,e,b, orientations) L c_G G(aeb +/- 2)
           [1_(b prime) - (e^gamma h/B_0)1_(P^-(b)>x^h)]
                                     + o(H).               (3)

For the genuine b-prime rows this is the desired R133 actual sector; the error term concerns only the uniform height normalization or removing squareful terms. The right-hand side is a **specific signed comparison** on the same literal d=a e physical cofactor, not a generic assumed independence of two neighboring primes. A small one-sided bound on (3) would permit using the signed proxy bound (2) in place of a positive-only cost; no lower for both neighbors is silently assumed.

The direct progression/linear-sieve argument proving (2) does not bound (3). A sieve that forces prime b by roughness needs a cutoff just above x^(.26) in this sector. The fixed modulus d consumes height >.48, and near its upper end only .0099 remains for the sieve. The ratio is about .038, below even the linear-sieve positive lower range, whereas the comparison above used s=9.9 at h=.001. Even an ideal level 1 in the original progression variable would leave about .51-.52 for this cofactor, i.e. level ratio <=2 at its square-root forcing cutoff, the ordinary parity boundary. This numerical diagnosis is for this direct sieve replacement; it is not an impossibility theorem for other signed dispersions or for weighted coefficient cancellation.

The primary Hughes preprint [arXiv:2612.15815v1](https://arxiv.org/html/2612.15815v1) does not fill this input. Theorem 7 has error x L^(-1-delta'/2+eta) exp(sum_{q<=x} F(q)/q). A multiplicative majorant supported on the fixed polynomial bands of the literal parent shape has delta'=0 in condition (1.1) for arbitrary fixed E_0, because the entire interval below x^.001 has divergent reciprocal prime mass but zero F. The resulting weighted prime error O(x L^(-1+eta)) exceeds the required H scale (and additional factor-position/prime-cofactor predicates are not automatically multiplicative). More importantly, the arbitrary-log estimate of Theorem 12 and its fixed-band partition Lemma 14 applies only to a product of prescribed prime markers from its subpower bands below exp(L^vartheta), vartheta<1/2. Every designated prime in the present family is >x^.001, so the parent has varpi=0 for all sufficiently large x. No true row here belongs to its marked contribution. The same obstruction remains if one attempts to use the theorem on its true large prime cofactor, and Theorem 12 does not supply the missing opposite semiprime correlation.

Nor do ordinary AP distribution statements with larger well-factorable modulus support by themselves imply a two-prime comparison at d=a e: their progression main is about unrestricted integers in the free cofactor, not about a genuine prime in that cofactor. The present proof uses only unconditional actual AP distribution and the conventional rough sieve. We have no independent estimate of (3) at the required sign/precision. In particular (2) must NOT replace the true sector's existing positive upper when writing the global R124/R132/R133 ledger. Other actual signed sectors and Q_AA remain unchanged.

Replay:

    python signed-even-odd-ordinary-proxy-budget.py

The finite interval estimates are exact rational arithmetic. The new rough-cofactor transfer is a classical paper-level analytic argument on the same true P/A partner; it neither introduces a false primality oracle for b nor settles any twin-prime lower.
