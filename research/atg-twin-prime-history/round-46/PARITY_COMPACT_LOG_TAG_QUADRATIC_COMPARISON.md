# R46: a compact-log-tag reduction for the actual neighboring Selberg square

Use the same full #011 weight a_x(u)=A(u)Psi(u/x) and fixed class Q=6M, as in R44/R45. N=2u+3, P=N-2=2u+1; both are units at Q. Fix w=L^A, L=log x, H=log L, with A a sufficiently large fixed constant when required below. Let the true weight be

    dT(u) = a_x(u) 1_class 1_{N prime} 1_{P^-(P)>w}.

Its total B_T is comparable to B_* = X_A S_Q K_Q(w)/(phi(Q)L), and R45 proves B_T~B_* with the adapted extraction inputs. The exact Cramér integer model used in this note is

    dM(u) = a_x(u) 1_class [1_{P^-(N)>w}/(L V(w))] 1_{P^-(P)>w}.

Its total B_M~B_* by R44 with the two log cutoffs equal. We use this log level, rather than the original W=exp(sqrt L) macro rough cutoff, when we need a genuine positive model prime-P atom on the same weight. All actual shifted-prime lower inputs here refer to the already audited +3 or original +1 fixed-class log-rough extraction, not to a two-prime result.

Keep the unchanged model-optimal Selberg square on the primes not dividing Q, p>=5:

    g(p)=1/(p-2), h(p)=1/(p-3), G_Q(R)=sum_{d<=R} h(d),
    rho_e=mu(e) h(e)/g(e) G_{Q,e}(R/e)/G_Q(R),
    S_R(P)=sum_{e<=R, P^-(e)>w, e|P} rho_e,       U_R(P)=|S_R(P)|^2.

All divisors are squarefree on this prime set, G_{Q,e} restricts the sum to d coprime to e, and R=x^b sufficiently small fixed for the positive progression-sieve level of R45. Put K_hi=K_Q(R)/K_Q(w) asy H/L for fixed b,A. The natural energy scale is B_* K_hi asy X_A/(phi(Q)L^2).

## 1. Actual q-pin energy when the forced prime occurs in the square

R45's smaller-radius conditional upper used pins disjoint from its smaller square. A corresponding upper is valid with one prime **in** the square. For q>w, q<=R and q^j<=x^{delta_0} (delta_0 the sufficiently small fixed R45 pin budget), the same actual one-slot progression sieve gives

    (1/B_*) sum dT(u) 1_{q^j|P} U_R(P)
           << q^{-j} K_hi (1+log q)/log R.                            (1)

Here and below all constants can depend on the fixed geometry and b,A. To verify this, fix the real remaining slots V_0 and their nonnegative coefficient, leaving the actual ordinary prime r in u=V_0 r. The q^j pin and fixed class determine one reduced r progression (if q|V_0, impossible). Upper-bound r and N by roughness up to the small fixed-power z_0 of R45 and P by its low w-roughness. The total expanded level for the upper block polynomial times U_R is at most z_0^{O(1)} R^2, within the earlier strict power rounding budget; choose b small enough. The only difference from R45's conditional square proof is that the high bad indicator at q is now prescribed to be one. Both old prime tests are already passed at this pin. All other old bad events and high P bad events are disjoint at a common prime, and conditioning on any high bad pattern bounds the upper block expectation by a fixed multiple of its exact survival, as before. Given old survival, high local densities are the independent g law except the impossible P hits at factors of V_0, whose likelihood correction is 1+o(1). The pinned bad q stays forced.

In the full independent g model the exact conditional diagonal calculation of R30 (its conditional Selberg identity) is

    E[U_full | q bad]
       = G_Q(R)^(-2) sum_{R/q<d<=R, (d,q)=1} h(d)
       << (1+log q)/(log R)^2.

The same formula holds on the fixed omitted-prime set here. Condition additionally on all low bad indicators being zero: the nonnegative square restricted to that event is U_R, and dividing an upper bound by its independent probability K_Q(w) is legitimate. This gives the RHS of (1) after multiplication by the actual pin factor q^{-j}, old Euler density, and the harmonic V_0 mass. The true N-prime property has been used only for this positive upper sieve and its cohort scale, not for any equality of high local marginals. All expansion coefficients/rounding are handled in that one actual progression.

Exactly the same upper (1) holds for dM. In that model the actual slot r remains prime, and the other old test on N is only its w-roughness, with the explicit normalizer 1/(L V(w)). For high p>w the conditional P density is then 1/(p-1), rather than g(p), when p does not divide V_0. Its likelihood relative to g at a hit is <=1, and at a miss differs by a factor 1+O(1/p^2). Their product is bounded, as is the zero-hit correction at V_0 primes. Thus the same conditional model square upper is valid. The old local product contributes 1/(L (log w)^2), and the Cramér normalizer restores the same 1/(L^2 log w) scale per actual V_0 progression as in the true-prime proof. No true N primality is assumed in this model.

Now give each occurrence of a prime divisor of P its exact logarithmic weight log q/log P (including each power q^j|P once). For 0<delta<b fixed sufficiently small, the entire **quadratic-weighted small-label contribution** on either dT or dM satisfies

    sum dT U_R(P) sum_{q<=x^delta} v_q(P) log q/log P
                      <<_b B_* K_hi delta^2 + o(B_* K_hi),           (2)

and likewise for dM. For the powers q^j<=x^{delta_0}, this follows from (1) and sum_{q<=x^delta} (log q)(1+log q)/(q-1) << delta^2 L^2+O(L) with b fixed. For the remaining powers choose their minimal crossing of x^{delta_0/2}, so it lies <=x^{delta_0} when delta<=delta_0/2. The row contains that pin, which is counted by (1); the reciprocal sum of all crossing prime powers with exponent at least two is O(x^{-delta_0/4}). The total logarithmic weight of any row is exactly one, so all contributions from these rows are negligible. This handles higher powers without requiring w to grow to absorb the original pointwise weight.

## 2. A more accurate ordinary Selberg coefficient expansion

The near-size prime label range requires a real cancellation *within* the original signed square, not a new majorant. Here is a useful uniform expansion. Fix epsilon<b/2. For every squarefree e<=4x^epsilon on the high prime support, there is a fixed constant kappa_Q such that

    rho_e = mu(e) [1 - sum_{p|e}(1-g(p)) log p/(log R+kappa_Q)]
                       + O(x^{-c})                                  (3)

for some fixed c>0 (after possibly decreasing c). The error holds uniformly on this range.

Proof: factor the Dirichlet series for h on primes outside Q into zeta(1+s) times an absolutely convergent Euler factor B_Q(s) near s=0; the local remaining factor at allowed p is (1+h(p)p^{-s})(1-p^{-1-s}), with coefficients O(p^-2) at p and p^2 and zero higher. On additionally removing p|e this factor is replaced by 1-p^{-1-s}. Write b_e(n) for the resulting coefficient sequence. For any fixed 0<eta<1/2,

    sum_n |b_e(n)| n^eta <= C_{Q,eta} prod_{p|e}(1+p^{-1+eta})
                          <= exp(O(L^eta)) = x^{o(1)}.

Split p|e at L for the last bound, using the elementary sum over p<=L and the inequality p^{-1+eta}/log p <= L^{-1+eta}/log L for p>L, together with log e=O(L). The coefficients at the fixed excluded Q primes present only a fixed factor. Convolution with the harmonic sum now gives, uniformly for T>=x^{b-epsilon}/4,

    G_{Q,e}(T)= C_e log T + C_e kappa_e + O(x^{-c}),

where C_e=B_Q(0) prod_{p|e}(1+h(p))^-1 and

    kappa_e=gamma_E+B_Q'(0)/B_Q(0)+sum_{p|e}g(p)log p.

Indeed insert the ordinary harmonic formula H_{T/n}=log(T/n)+gamma_E+O(n/T), extend the absolutely summable b_e main and log moment to infinity, and bound tails by T^{-eta} times the displayed absolute eta-moment (or reduce eta for a log factor). The constant follows by logarithmic differentiation of B_Q(s) prod_{p|e}(1+h(p)p^{-s})^-1. Here C_e is within a fixed factor of C=B_Q(0) for the wrough e in question, by the reciprocal-divisor bound of R45; x^{o(1)} would suffice for the power error. In particular kappa_Q=gamma_E+B_Q'/B_Q at zero. Substituting T=R/e in the exact rho formula, the factor prod h(p)/g(p) cancels C_e/C exactly, since h/g=1+h and h/(1+h)=g. This proves (3). Retaining that exact constant cancellation is stronger than the cruder uniform O(H/L) coefficient estimate, whose additive divisor errors would not suffice below.

For any wrough integer 1<a<=4x^epsilon all its squarefree divisors are in the radius R. Summing (3) over its divisors, the constant and additive-prime terms cancel whenever a has at least two distinct prime factors. For a prime power a=p^j, only 1,p occur. Thus

    S_R(1)=1,
    S_R(p^j)=(1-g(p))log p/(log R+kappa_Q)+O(x^{-c}),
    S_R(a)=O(x^{-c+o(1)}) if omega(a)>=2.                             (4)

The divisor function of a contributes only x^{o(1)} to the last error. These cancellations are exact Mobius identities plus the power-small ordinary coefficient error; they are not an assumed arithmetic independence of q and a.

## 3. Near-size prime labels on the actual and model composite populations

Suppose a genuine prime q|P exceeds x^{1-epsilon} with epsilon<1/2. Write P=q a, a<=4x^epsilon. It is its only such large prime and occurs to power one. For the composite sector a>1. Since q>R, U_R(P)=U_R(a).

As in R45's compact-label note, fix a and the remaining true ordinary/group-slot product V_0, so u=V_0 r with r the actual designated prime. In a reduced progression modulo Qa impose a|2V_0r+1. In the true cohort the three prime predicates r, N=2V_0r+3, q=(2V_0r+1)/a give three distinct sieve roots outside QaV_0, all other local corrections being bounded by F(a)=prod_{p|a}(1+C/p). The free interval is power-long for epsilon sufficiently small. The elementary dimension-three upper sieve and the original harmonic sum over V_0 give the actual count for this fixed cofactor at most

    C X_A F(a)/(phi(Q) a L^2) <= C' B_* K_hi F(a)/a,                 (5)

where constants may depend on b,A. In dM the analogous count uses r,q true prime and N wrough; its two large-prime Euler factors plus 1/log w cancel the low Cramér normalizer in the same way, giving the identical order (5). The roots of q are understood on the actual quotient progression, not on an independent q sample. Both bounds follow from the same small-power sieve rounding margin of R45.

Now insert (4) before summing a. The harmonic sum of F(a)/a over wrough a<=4x^epsilon is O(epsilon L/log w). All cases omega(a)>=2 thus give power-small total relative to B_* K_hi. Prime-power a=p^j contribute at most

    << B_* K_hi sum_{w<p, p^j<=4x^epsilon}
                         F(p^j) (log p)^2/(p^j (log R)^2)
       <<_b B_* K_hi epsilon^2+o(B_* K_hi).

Thus on either measure

    sum_{P composite, some q|P prime >x^(1-epsilon)} U_R(P) dT
                <<_b (epsilon^2+o(1)) B_* K_hi,                      (6)

and similarly for dM. The a=1 prime atom is not discarded; (6) is explicitly composite-only. This improves the unweighted near-top deletion O(epsilon B_*) to a genuine quadratic deletion at the hard-neighbor natural scale. It holds without imposing an unproved hard positive-power roughness lower, and without replacing the signed coefficients by absolute ones.

## 4. Exact compact-tag reduction and a positive model prime atom

Define the real and model full-square scalars T_T=sum dT U_R, T_M=sum dM U_R. Define their **same compact tagged** scalars

    C_T = sum dT U_R(P) sum_{q prime|P, x^delta<q<=x^(1-epsilon)}
                                v_q(P) log q/log P,
    C_M = the identical expression with dM.

Put Pi_T=sum_{P prime}dT, Pi_M=sum_{P prime}dM. By exact prime-factor log conservation, since U_R=1 on a prime P~x and this prime label lies near-size, (2),(6) show

    T_T = Pi_T + C_T + E_T,
    T_M = Pi_M + C_M + E_M,
    0<=E_T,E_M <<_b (delta^2+epsilon^2+o(1)) B_* K_hi.               (7)

All weights in the omitted tails are nonnegative. Compact q powers of exponent >=2 can additionally be discarded with o(B_* K_hi) cost by the actual integer square-divisor count O(x^{1-delta}+sqrt x) times the original fixed-log-power weight and |S_R|^2<=tau(P)^2=x^{o(1)}. Thus the compact tag can be taken as a single occurrence of an actual prime factor in a fixed compact exponent interval. The same conclusion follows for dM since its additional normalizing factor is only log-power size. This is a reduction of the **quadratic-weighted comparison**, not just the unweighted compact-label positive cohort from R45.

The model prime atom Pi_M is genuinely positive at this scale. It counts P=2u+1 prime with its true N=2u+3 log-rough and fixed class and original A. This is the original shift +1 extraction with the fixed Q class (unit roots 1 and -2 for the balanced product restrictions, and the same two-root local factors as R44). The log-rough mask uses only the original Type-II plus finite polylogarithmic twists; the fixed class is a unit product class and handled likewise. The R44 congruence, upper box and unbalanced extraction arguments therefore apply with those actual roots swapped back to the original shift; no new power mask is required. The resulting positive mass before the normalizer is >>X_A K_Q(w)/(phi(Q)L). Multiplying by 1/(L V(w)) and using K_Q(w)/V(w) bounded above/below gives

    Pi_M >> X_A/(phi(Q)L^2) asy B_* K_hi.                             (8)

This is only one true prime (the P endpoint), the other endpoint carrying its actual integer log-rough model. Keeping the larger W-rough condition instead would not justify (8) from the known log-cutoff extraction. This is the reason for using C_w model in this comparison. 

Choose delta,epsilon small after the constants in (7),(8). A sufficient single adverse signed comparison is then

    (T_T-T_M) - (C_T-C_M) > -Pi_M + margin,                            (9)

where the positive margin exceeds the absolute bound for the omitted tails in (7). Equivalently one can seek a lower comparison for the full square and an upper comparison for the compact tagged square, with total error below Pi_M minus that tail margin. The full scope of q in C_T is only the fixed compact band [x^delta,x^(1-epsilon)], not all prime-size tags or the near-prime label. If (9) held with that margin, Pi_T would be positive, a genuine twin atom on A; under finite twins it cannot hold. This is a precise weighted residual, not an achieved comparison. Its usefulness is the proof that the **actual** small/near-size nonprime tags have quadratic error O((delta^2+epsilon^2)B_*K_hi), rather than merely O(B_*), and that the remaining model prime atom is positive at the same scale. We have not proved either full-square lower or compact-tag upper comparison.

## 5. Exact model full-square scalar at power level

The model T_M itself is computable without a power-level true-prime estimate. More generally for squarefree d<=x^theta, all primes>w, with sufficiently small fixed theta<vartheta<1/2, the model pin main is B_*g_1(d), g_1(p)=1/(p-1), since these primes are above the two w-cutoffs. Both endpoint roughness tests are on the actual integer forms with the fixed class. Expand their two-sided Bonferroni polynomials at growing degree O(H^2): their total extra support is w^{O(H^2)}=x^{o(1)}, disjoint from the high pin d. Each combined modulus has at most tau classes from the distinct low bad roots. For the Selberg lcm absolute coefficient |lambda_d|<=3^omega(d), the total multiplicity is at most 6^omega of the combined modulus.

The weighted congruence proof of R44 applies with 6^omega in place of tau: its complementary harmonic sum is O(L^6) and the principal correction O(X_A L^{-13}/phi(Q)), while on primitive conductor dyads this fixed factor is absorbed by f^eta with eta arbitrarily small and the same strict large-sieve power margins. The Bonferroni factorial error exp(-c H^2 log H) absorbs the Euler harmonic sum of the pin weights. Multiplication by 1/(L V(w)) preserves a power of L strictly stronger than the target X_A/(phi(Q)L^2). Also the finite ratio V_1^Q(w)/V(w) differs from S_Q by O(1/w). Hence the signed model lcm sum at radius R (with 2b<theta) is its independent g_1 model up to o(B_* K_hi).

For A sufficiently large fixed in w=L^A, that model can be changed to the chosen g(p)=1/(p-2) high law at the same error scale: pointwise g_1(d)/g(d)=prod_{p|d}(1-1/(p-1)) differs from one by O(L/(w log w)) uniformly in the power-level d, and sum_{d<=R^2}3^omega(d)g(d) << L^3. Taking A>6, for example, makes this cost o(K_hi). Thus

    T_M = (e^{gamma_E}+o(1)) B_* K_hi                               (10)

by the original low-conditioned Selberg identity R30/R31. For a smaller fixed A this proof still gives the exact g_1 scalar, without silently replacing it by g. A W-level Cramér model would give g(p) exactly at p<=W and g_1(p) above W, with exponentially small model error in the replacement; it would not supply the positive prime atom (8) by the presently known extraction.

All parts of (1)--(10) use the true full carrier and bounded actual label support where explicitly stated. None is a proof of the missing signed comparison on the true N-prime population with positive-power neighbor pins. Twin-prime infinitude remains open.
