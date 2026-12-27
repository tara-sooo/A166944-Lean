# A genuine high-composite center: two-sided roughness and one-sided prime extraction

2026-12-27. Paper deductions from the stated analytic inputs of OpenAI's [*Prime Predecessors with an Even Number of Prime Factors*](https://github.com/openai/math/blob/main/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/paper.pdf), 17 September 2026 (45 pp.; [raw original](https://raw.githubusercontent.com/openai/math/main/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/paper.pdf)). The original parity theorem and its graph/proxy inputs are imported, not independently kernel verified. We retain the SAME nonnegative candidate A(u) and never replace the two physical neighbors by independent samples. No lower bound for simultaneous primality is proved.

## 1. The candidate and the new conclusions

Use exactly the geometric ordinary prime bands Q_j, marked groups P_g, smooth cutoff Ψ and A(u) of the source §5, (5.1)–(5.3). Put L=log x, H=log L, W=exp(sqrt L), w(u)=A(u)Ψ(u/x), X_A=sum w(u). All nonzero w occur for x<=u<=2x; all prime factors of u exceed L^20, Ω(u) is odd, and w<=L^{C0}. In source notation

    X_A ≍ x H_Q H_P / L,        X_A ≫ x L^{-C_A},   H_P≥1.     (1)

In particular u is not the exceptional tiny center; its prescribed ordinary part has Θ(log log x) prime slots. Write N_σ=6u+σ, σ∈{-1,+1}. The number of prime factors of u is unrelated to the primality of these two neighboring forms; preserving this population is part of the statements.

We prove the following.

**A.** For every sufficiently small fixed b>0,

    sum_{P^-(N_+),P^-(N_-)>x^b} w(u) ≍_b X_A/L².            (2)

For every fixed small b, the mass in (2) on which some composite neighbor has least prime factor >x^{1/2-κ} is

    O_b((κ+1/L) X_A/L²),                                   (3)

uniformly in fixed sufficiently small 0<κ<1/50, with constant independent of κ. Thus sufficiently small fixed κ leaves strictly positive mass where each neighbor is prime or an **unbalanced** composite, while both are polynomially rough. This is on the highly factored same-center population, not a general unweighted near-square estimate.

**B.** For every fixed a>0 and either sign σ, there is genuinely positive weight

    sum_{N_σ prime, P^-(N_{-σ})>L^a, u squarefree} w(u)
          ≫_a X_A/(L H).                                   (4)

In particular one endpoint is an actual prime and the other is genuinely free of primes up to L^a in this sparse prescribed center population. The assertion holds for each sign separately. Neither (2)–(3) nor (4) asserts the intersection of the two actual prime events. The proof below identifies why the available Type II input stops at a logarithmic-power other-side sieve.

## 2. Upgrade the source congruence distribution to two roots

The proof of source Theorem 7.1, pp. 33–36, is uniform in the choice of unit residue a_d modulo odd squarefree d. The unit root -2^{-1} in its statement is used only as the unit complex phase in the character expansion (7.2). In fact the part of that proof bounding the sums over nonprincipal characters, before the principal correction, gives for each fixed θ0<1/2 and D>0

    sum_{d<=x^{θ0}, d odd sf} E_d^0 ≪_{θ0,D} x L^{-D},
    E_d^0=max_{(r,d)=1} |sum_{u≡r(d)} w(u)
                        - (1/phi(d))sum_{(u,d)=1}w(u)|.      (5)

Indeed the positive majorant is the sum of absolute character sums divided by phi(d), independent of r; source (7.6)–(7.10) bound it by x times an arbitrary negative logarithmic power using the designated Q0 prime slot and the large sieve. The separately identified principal correction is not included in (5).

The simple pointwise bound E_d^0≪x L^{C1}/d follows from d<=x^{θ0}, w<=L^{C0}, X_A<=x L^{C0+O(1)}, and d/phi(d)≪L. Thus Cauchy–Schwarz, (5) with stronger prescribed D, and the fixed divisor-moment bound in source Proposition 2.2 give, for any fixed D,

    sum_{d<=x^{θ0}, d odd sf} 2^{ω(d)} E_d^0 ≪ x L^{-D}.     (6)

In detail the square of the left side is at most (sum E_d^0)(sum τ(d)^2 E_d^0); the second sum is ≪x L^{C2}. This keeps the divisor weight out of the conductor large-sieve estimate and is valid even on d with many prime divisors.

The principal correction P_d=phi(d)^{-1}sum_{(u,d)>1}w(u) satisfies

    sum_{d<=x^{θ0}, d odd sf} 2^{ω(d)} P_d
       ≤ sum_u w(u) sum_{p|u} [2/(p-1)]
                    × sum_{h<=x^{θ0}, h sf} 2^{ω(h)}/phi(h)
       ≪ X_A L^{-17}.                                      (7)

The last Euler-product sum is O(L²), and each supported u has O(L/H) distinct prime factors, all ≥L^20. Define R_d(r)=sum_{u≡r(d)}w(u)-X_A/phi(d). Equations (6)–(7) prove the needed genuinely weighted uniform estimate

    sum_{d<=x^{θ0}, d odd sf} 2^{ω(d)} max_{(r,d)=1}|R_d(r)|
        ≪_{θ0,D} x L^{-D}+X_A L^{-17}.                      (8)

For primes q>=5 the roots of N_+ N_-≡0 modulo q are 6^{-1} and -6^{-1}, both units and distinct. The primes 2,3 never divide either neighbor. Consequently for the simultaneous sieve at q>=5 the local bad density at each q is 2/(q-1), and the absolute sum of remainders at level x^{θ0} is controlled by (8): there are exactly 2^{ω(d)} compatible unit roots. In the imported block sieve Lemma 8.1 (source pp. 36–37), choose fixed b small enough and fixed even h large enough that b(4h+2)<θ0. The main product ∏_{5<=q<=x^b}(1-2/(q-1)) is ≍_b L^-2. The remainders in (8) are o(X_A/L²) for D>C_A+3. This proves (2), including its lower bound on the actual weighted centers.

## 3. A strengthened nonnegative box estimate for balanced composites

Use the source assignment and mask majorant Lemma 8.3 exactly as stated. Select θ>0 and micro-band index j' by (8.12), with 10θ<=1/20. For each ordered assignment, its positive coefficient λ, and the prescribed odd D1 (products with multiplicity), we have

    D1<=x^{1/20},  sum λ/D1≪H_Q,  sum λ≪x^{1/20} H_Q.       (9)

The majorant bans every odd low non-group prime not dividing D1 and independently bans an unmarked group prime with probability 1-q0. No dependence on the primality of N_+ or N_- is used in this assignment inequality. For integers m,n in a dyadic box of sides M1,M2 with M1 M2≍x and Mi≪x^{.54}, represent mn=N_σ. Then D1|u gives mn≡σ mod D1 and there are phi(D1) compatible residue pairs, since σ is a unit. As in the source, dropping unneeded restrictions on u, parity, endpoints yields an upper bound.

Take 0<b≤θ, and consider the positive weight on m,n both prime, with P^-(N_{-σ})>x^b. For sufficiently large x every such m,n in the balanced range [x^{1/2-2κ},x^{1/2+2κ}] exceeds x^θ. Use the h=2 block-sieve upper bound, with small b and fixed θ, imposing at primes q>=5, q∤D1:

    mn≡0 mod q                  for q<=x^θ (because m,n prime),
    mn≡σ mod q                  for q banned by the assignment mask,
    mn≡2σ mod q                 for q<=x^b (opposite neighbor roughness).

The last condition uses N_{-σ}=mn-2σ. The three product residues are distinct modulo these primes. The first has 2q-1 residue pairs, each of the other two has q-1. Thus the numerator ν(q) of the bad density is between 2q-1 and 4q-3, where the upper value occurs only if all three tests are designated. At q=5 the largest bad density is 17/25<1; uniformly g(q)<=4/q and g(q)<=17/25. The primes 2,3 are omitted from the lattice sieve; doing so can only increase this upper bound. Primes dividing D1 are also omitted. All such primes are >=L^20 and their reciprocal sum is o(1), so restoring their Euler factors costs only a bounded factor.

For squarefree d formed from the sieving primes the number of pairs modulo D1 d is phi(D1)ν(d); the lattice argument of source (8.17) gives

    |r_a(d)| ≪ τ(d)^2 {M1+M2+D1 d},
    sum_{d<=D} |r_a(d)| ≪ L^{C3} {(M1+M2)D+D1 D²},
    D=x^{10θ}<=x^{1/20}.                                   (10)

We used ν(q)≤4q, so ν(d)≤d τ(d)^2. These are the identical absolute exponents of the source; in particular the extra root class has not changed the remainder budget. The masked main Euler product is bounded by a constant times

    V(x^θ)^3 V(x^b)
    × product_{q|D1}(1-1/q)^{-4}
    × product_{q group, q∤D1, allowed}(1-1/q)^{-1},           (11)

where V(y)=product_{p<=y}(1-1/p). To check (11), the baseline factors represent two primality tests (m and n), one mask restriction on u, and one extra roughness test until x^b. The actual ν(q)/q² agrees with the corresponding expansion to first order in 1/q. At omitted/allowed primes use the explicit correction products. The ratios of remaining factors are 1+O(q^-2) uniformly, and the small fixed exceptions are absorbed. The D1 correction is uniformly bounded. The mask expectation of the last product is <=H_P by exactly the source's independent-mask computation (8.18). Thus (9)–(11) give per box

    sum_{mn=N_σ, m,n prime, P^-(N_{-σ})>x^b} w(u)
       ≪ x H_Q H_P V(x^θ)^3 V(x^b)
            + O(L^{C3}H_Q (x^{.64}+x^{.20}))
       ≪_b X_A/L³.                                         (12)

Here (1), H_P≥1 and Mertens absorb the error. The constant depends on b,θ and the original weight geometry, not κ. More generally for the opposite threshold z=L^a, a fixed positive a, the identical argument gives O_a(X_A/(L²H)) **per dyad**: simply replace V(x^b) by V(z). This last bound also holds when z varies with x as specified, because the block sieve's level remains x^{10θ}; its local bounds are uniform. All actual prime factors exceed x^θ in these boxes.

A composite N_σ with P^-(N_σ)>x^{1/2-κ} has exactly two prime factors with multiplicity and both in the balanced range for large x; squares are included. There are O(κL+1) contributing first-factor dyads and O(1) second-factor dyads per first factor. Apply (12), count both signs by addition, and obtain (3). For the other threshold z=L^a, the corresponding balanced bad weight is

    O_a((κ+1/L) X_A/(L H)).                                (13)

This upper bound needed no prime proxies or independence assumption between the two neighbors. It is stronger for this purpose than simply counting both large-prime places unrestricted by the candidate A.

## 4. The source Type II theorem extends to fixed 6u±1

We record the exact fixed-coefficient extension because it is not the same as assuming a conditional two-prime theorem. In the source Theorem 6.1 replace mn=2u+1 by mn=c u+σ for a fixed positive integer c and σ=±1. Keep all dyadic exponent margins, rough support, bounded coefficient hypotheses, and the required character–Mellin discrepancy (6.1). Then its bound (6.2) holds with constants allowed to depend on c,σ, assuming the same imported graph Theorem 4.1.

Here is the check on every step in which the linear form occurs. The ordinary prime allocation, designation of the long prime slot, group parity sign, and truncations of source §6 before (6.11) concern u=e h and the dyadic sizes mn≍x, not the value of c. Replacing that equation by mn=c e h+σ preserves these sizes with fixed constants. The diagonal expression (6.14) is bounded in exactly the same way using τ(v) τ(v-σ)^3: divisors of (v-σ)/c are bounded by divisors of v-σ, and the shifted divisor moments are still bounded by Cauchy–Schwarz. The diagonal order and parameter choice remain unchanged.

In the off-diagonal square the two identities are

    mn=c e h+σ,        m'n=c e h'+σ.

Since gcd(n,c e)=1 there is a unique nonzero integer k such that

    m'-m=c e k,        h'-h=k n,
    z=m' h,            z+σ k=m h'.                          (14)

The absolute bound on k still follows from the e support, |k|<=L^{O(1)}. Conversely from the two positive factorizations in (14), with m'≡m mod c|k|, reconstruct

    e=(m'-m)/(c k),     n=(c e h+σ)/m.

The determinant identity is m(h'-h)=k(c e h+σ), so n is an integer because (m,k)=1 by W-roughness. Positivity is imposed by the same smooth cutoffs. The residues of m,m' are units modulo c|k| for large x, again by roughness. Impose their congruence by the normalized character identity (6.19) at modulus c|k|. All frequency and modulus bounds remain fixed logarithmic powers.

The pulled-back expressions (6.20) in the three logarithmic variables are identical except the first denominator 2 changes to c and the final term in n/V changes to σ e^{-t1}/(UV). Thus the same derivative bounds, fixed-dimensional separation, and coefficient bounds hold. The endpoint cores and W1, ε are unchanged: the shift is now σ k in place of k. The source Theorem 4.1 explicitly permits 0<|k|<=L^C of either sign, so it directly gives the required correlation. The parameter order after (6.27) is unchanged. This proves the fixed-c, fixed-sign extension within the source's stated input package. In particular c=6 is permitted. Congruence distribution for 6u±1 is already covered by (8).

There is one further exact transfer of this extension that will be useful. For any fixed C_e we may attach the congruence e|N_{-σ}, e odd squarefree supported on primes >=5 and e<=L^{C_e}, while keeping the same factorization mn=N_σ. It is the condition mn≡2σ mod e, exactly the normalized character expansion

    1_{mn≡2σ(e)} = (1/phi(e)) sum_{chi mod e} conj(chi(2σ)) chi(m)chi(n).    (15)

This holds including nonunits because 2σ is a unit modulo e. Absorb the two factors into the coefficients of Type II. If B is the discrepancy exponent required by the theorem for the original fixed scales and coefficient bound, it suffices to impose on α the stronger original requirement with B+C_e in place of B: all character products have modulus at most L^{B+C_e}. This bound is independent of the proxy mesh chosen later. The sum of absolute Fourier coefficients in (15) is one. Summing over at most L^{C_e} such e with coefficients |λ_e|<=1 costs only another fixed logarithmic power. This does not extend to all e<=x^b with the stated Type II hypotheses.

## 5. Actual prime at one endpoint, polylogarithmic roughness at the other: proof of (4)

Fix a>0 and write z=L^a. (Use z here only for the sieve bound; it is not the endpoint variable in (14).) Define the deterministic products

    V_6(y)= product_{5<=p<=y} (1-1/(p-1)) ≍1/log y,
    B(z)= product_{5<=p<=z} (1-1/(p-2)) ≍_a 1/H.

Their ratio to V(y) is asymptotically a positive constant by Mertens and absolutely convergent local correction products. In particular source (8.4) becomes V_6(y)~S_6 V(y), with S_6=2S from removing the p=3 factor. For p≤z the two-root density gives the exact identity

    1-2/(p-1) = (1-1/(p-1))(1-1/(p-2)).                    (16)

As in the source first select κ>0 sufficiently small, using the uniform constant in (13) and B(z)≍1/H, so its bound is a sufficiently small fraction of S_6 X_A B(z)/L. Then choose the fixed inner presieve exponent b1>0 sufficiently small, with b1<κ and θ0=1/2-κ/2. The source's joint-continuity and integral identities (8.8)–(8.11) give the same finite mesh of (b1,1/2-κ] and

    sum_{bins} sup_{γ<=t<=γ'} D_γ(1-t) log(γ'/γ)
               <= D_{b1}(1)-1+1/10,
    D_{b1}(1) <= (e^{-γ_E}/b1)(1+O(exp(-c0/b1))).            (17)

D here is the source's rough complementary-factor density, not D1 or a sieve modulus. These proxy statements concern one ordinary integer factor at a time. Their fixed cell counts, boundedness by one, and the exponent barriers remain valid for 6u±1 since log(N_σ)/L=1+O(1/L), uniformly in u~x. No new simultaneous proxy law is used.

### Initial conditional sieve

Presieve N_σ to x^{b1} and N_{-σ} to z by a **single** block sieve: at p≤z bad means either of the two roots, above z through x^{b1} only the N_σ root. All roots are units modulo p≥5. Its local product is, by (16), exactly V_6(x^{b1}) B(z). Use the source's fixed even depth h1=2 floor(1/(40 b1)); b1 small gives level exponent b1(4h1+2)<θ0. The local dimension is bounded by two, so the block-lemma relative error is O(exp(-h1)) uniformly in z. Equation (8) gives remainder o(X_A/(LH)). Hence the weight of this simultaneously presieved set is at least

    X_A B(z) V_6(x^{b1})(1-O(exp(-c1/b1)))+o(X_A/(LH)).      (18)

### Conditional unbalanced removal via the actual Type II input

For a bin (γ,γ'] in (17), a presieved unbalanced composite N_σ with least prime factor n in (x^γ,x^γ'] contributes to the nonnegative sum over mn=N_σ with n prime, n in that interval, I_γ(m)=1_{P^-(m)>x^γ}, and N_{-σ} z-rough. This covers every such composite; repeated factors and multiple representations only give an upper bound.

Choose a sufficiently large fixed even h0, after b1, and let U_z(u) be a nonnegative upper block-sieve polynomial for the z-roughness of N_{-σ}. Its coefficients λ_e have |λ_e|<=1, e squarefree, e<=z^{4h0+2}=L^{C_e}, e coprime to 6. In the nonnegative unbalanced sum replace the indicator of the other roughness by U_z(u) as a pointwise upper bound. This is crucial: we do NOT first claim that approximating the rare endpoint by a small sieve has negligible relative error on its prime subset.

Expand U_z(u), apply (15) to each e, and replace I_γ(m) by the ordinary-cell proxy B_γ(m) from source Lemma 8.2 using the fixed-c, signed Type II extension of §4. Prescribe the Type II accuracy D*>C_A+C_e+5 including the dyadic count; select its required B and then increase to B+C_e for (15); select the original proxy precision S1>2(B+C_e)+3 only afterwards. The source's rough support and discrepancy (8.6) apply with this enlarged fixed exponent. Both companion sequences are bounded by one. Summing all expansion errors costs O(x L^{-D*+C_e+1})=o(X_A/(LH)).

Now recombine U_z; the resulting proxy sum is nonnegative. The source bound (8.9) bounds the proxy factor by

    [sup_{γ<=t<=γ'}D_γ(1-t)+o(1)]/(L V(W))
             × 1_{P^-(m)>W}.

As n>x^{b1}>W, this roughness test is equivalent to P^-(N_σ)>W. It remains to evaluate the true prime-divisor incidence with this W presieve and U_z, which still does not require the other neighbor to be prime.

Fix n prime in the bin and e in U_z. In the W-sieve, a prime dividing e cannot divide N_σ since it divides N_{-σ} and the two differ by 2. Thus omit these primes from the N_σ W-sieve. For d squarefree in that remaining sieve, gcd(d,e)=1, n>W,z, and the congruences for u modulo n d e specify a single unit root. Use depth h_W=2⌈H²⌉ as in source Lemma 8.7, so d<=W^{4h_W+2}=x^{o(1)} and n d e<x^{θ0}. By (8) the aggregate absolute remainder over all (n,d,e) is o(X_A/(LH)): n is the unique prime divisor of the modulus >W, and for a given modulus the choices of d and e partition its other prime factors, at most 2^{ω(nd e)} choices. No further divisor multiplicity enters. The signed e coefficients are bounded by one. The relative block-sieve model error is O(exp(-h_W)), summed in absolute value over e with at most polynomial-in-L Euler cost, hence negligible. For this signed expansion, apply upper and lower bounds on the W-roughness for each fixed n,e first; their errors are absolute, so no unjustified multiplication of signed inequalities occurs.

The main term conditional on n,e is

    X_A/(n-1) × (1/phi(e)) × V_6(W)
           × product_{p|e}(1-1/(p-1))^{-1}
       = X_A V_6(W)/(n-1) × product_{p|e} 1/(p-2).           (19)

Thus summing the e-polynomial gives the upper model for the B(z) product, between B(z) and B(z)(1+O(exp(-h0))), by the same block-sieve lemma with local bad densities 1/(p-2). These are uniformly admissible for p≥5. Choose h0 large enough after b1 that this relative error times the fixed unbalanced coefficient from (17) is <1/10. The n reciprocal sum is log(γ'/γ)+o(1) by PNT. The summed proxy upper bound for the unbalanced contribution, showing its true other-side weight, becomes

    (S_6 X_A B(z)/L)
        [(1+O(exp(-h0)))(D_{b1}(1)-1+1/10)+o(1)].         (20)

The other-side low sieve appears with exactly the SAME factor B(z) as in (18). This calculation did not assume independence of the two neighbors; it used their disjoint unit roots, and the actual Type II hypothesis for the one-side factorization with the extra low modulus.

### Subtraction and balanced remainder

Equations (17)–(20), V_6(x^{b1})~S_6 e^{-γ_E}/(b1 L), and sufficiently small fixed b1 show that the remaining prime-plus-balanced-composite weight under other-side z-roughness is at least (say) S_6 X_A B(z)/(2L). More explicitly the leading e^{-γ_E}/b1 cancels D_{b1}(1), the explicit +1 from the source integral identity remains, and the two arbitrarily small fixed errors (initial depth h1 chosen through b1, and opposite depth h0 chosen afterwards) preserve a margin >1/2. No log-saving error is compared with a vanishing main term without this normalization. Remove the balanced composites by (13) and the already chosen κ. This yields ≫X_A B(z)/L≍_a X_A/(L H) of genuine N_σ primes with the other site z-rough. The argument is the same for both signs.

Finally source §5.3 proves the absolute nonsquarefree weight O(x H_Q H_P H L^-20), not just a qualitative o(X_A/L) assertion. By (1) this is O(X_A H L^-19)=o(X_A/L²), so it can be removed even at the sharper scales here. This proves (4). Note that the prime factor parity of u remains exactly the specified one everywhere retained.

## 6. Remaining problem

The extension (14) provides the genuine one-side fixed shift Type II theorem, and (15) handles additional conditions of modulus at most a fixed logarithmic power. The two-root congruence estimate (8) and positive pair bound (12) already work at fixed polynomial roughness on **both** actual neighbors. What has not been supplied is a replacement of the unbalanced-factor indicator conditioned on the other neighbor's polynomial roughness. In that case the block-sieve modulus e must reach x^{positive exponent}; applying (15) then introduces characters of that size, violates the fixed logarithmic-power discrepancy/frequency framework of source Theorem 4.1 and the proof of Theorem 6.1, and also loses the logarithmic error budget when summing. This is an explicit remaining simultaneous distribution estimate. A proof of it at the necessary precision on this same weight could run the subtraction on both sides, but (4) justifies no such substitution. In particular the two separately positive one-prime subsets may be disjoint, so their positivity cannot be asserted as a twin supply.
