# Round 81: conditional genuine history-vector law and uncorrected marker tilt

We retain the actual near-full marker incidence population of R80, and the explicit external Hughes Theorem 36 start range with w_1=(loglog X)^3. This note compares the actual prime-parent law with the **Cramér-weighted actual-marker model**, not the uniform ordinary marker law of R79--80's common singular constant. The distinction permits the entire actual marker history to be retained, with arbitrary fixed logarithmic precision. No new analytic assertion about the ordinary model's conditional high-factor moments is assumed.

Set L=log X, H=log L, Y0=exp(O(H^3)), and choose the exact sign and reduced parent residue state as in R80: h0=g h, g=(r-2,M), m=M/g, h coprime to M, M<=L^C, and A(h) the genuinely prime-slot marker products a for which X<ah0+2<=2X, ah0=5 mod6 and ah0+2=r mod M. The outer h dyad scale is V=X/(gY0). Write p_a=ah0+2. We may select actual high-prime endpoint tuples, or general six-unit h viewed as incidences. The latter need not permit unique decoding of the marker factors.

## 1. A growing-dimensional discrete marker-history distribution

Let U(n) be a vector of completely additive integer-valued statistics with d=d(X) coordinates. For all its prime arguments assume

    max_j |U_j(q)| <= C_U log q

uniformly. Relevant examples are literal history visit counts of specified internal labels, terminal counts for specified terminal colours, or finite mixtures of these. The bound is uniform for literal visit coordinates, since the complete actual tree has O(log n) nodes by the standard log-potential inequality. Assume d<=C_4 H/log H with C_4 fixed; in particular d may be fixed. Coordinates may be specified differently at different X. The proof uses just the actual additive statistics on the prime slots.

For each h define two nonnegative finite measures on exact marker vectors v:

    P_h(v)=#{a in A(h): p_a is a genuine prime, U(a)=v},
    M_h(v)=sum_{a in A(h), U(a)=v} Lambda_w(p_a)/log p_a.

Here all marker factors are actual prime labels in their specified bands, and U(a) is computed on those actual labels, not on an independent model of their trees.

**Theorem.** For any fixed D,E>0, the marker setup may be chosen so that, apart from O(V L^-E) exceptional h, one has

    sum_v |P_h(v)-M_h(v)| <= L^-D sum_v M_h(v).            (1)

Uniformity includes the union of all indicated polylogarithmic modulus/residue states, and arbitrary supplied high-tuple populations with the fixed inverse-log rarity and ordering multiplicity allowances from R78--79. Thus normalized conditional laws of the actual discrete marker history vector have total variation distance O(L^-D). The weights in M_h and the observed exact marker vector are kept together.

**Proof.** Every marker product has log a<=C_A H^3 with C_A fixed depending on the fixed external parameters. Hence each coordinate |U_j(a)|<=C_U C_A H^3. Choose an integer cyclic modulus n0>2C_U C_A H^3+1 in each coordinate. The vector residues identify every possible marker history vector uniquely. The number N of Fourier characters is at most

    (C'_A H^3)^d = exp((3C_4+o(1))H)=L^(3C_4+o(1)).

This estimate remains valid when the required K0 and marker-span constant C_A are chosen after the accuracy A: C_A is fixed and d log C_A=O(H/log H)=o(H). There is no circular rarity budget.

For each such character, the corresponding weight on a is the exact multiplicative function exp(2 pi i <j,U(a)>/n0). Its band-prime factors have modulus one. Combine it with the exact state/sign character coefficients (modulo m and 3), and use the R80 reciprocal-log Laplace integration with a^-t to convert the uniform absolute-cofactor discrepancy. For any one character, the absolute Fourier-discrepancy sum over h between the true count and the Cramér reciprocal-log measure is O(X L^-A-1), plus negligible weight errors and proper prime powers. Before excluding proper powers the exact weighted comparison is linear in these characters. Removing them in the physical history-vector measures costs only their total weighted incidence O(X^(1/2+o(1))), not a separate loss for every possible history vector.

For the remaining signed measure difference Delta_h on the finite group, Fourier inversion gives

    sum_v |Delta_h(v)| <= sum_{j} |hat Delta_h(j)|.

Consequently

    sum_h sum_v |P_h(v)-M_h(v)| 
        <= N O(X L^-A-1) + X^(1/2+o(1)).

The total model mass per h is at least cY0/(L H^3 phi(m)) by R80. Markov with threshold in (1) therefore excludes at most

    O(g V H^3 phi(m) L^(D-A+3C_4+o(1))) + V^(1/2+o(1)).

Choose A>D+E+3C_4 plus the fixed state-union and desired source-rarity exponents before setting the marker parameters. This proves (1). For a good h the total P_h mass differs from the total M_h mass by the same relative error, so the normalized total-variation statement follows. QED.

If U records actual history counts, then at all the large **nonterminal** parents in this construction the full terminal-colour coordinates and internal-label coordinates marked strictly below the parent dyad are U(h0)+U(a), because the former have no terminal root term and the latter have no newly marked root occurrence. An arbitrary coordinate that marks a possible parent itself would require an additional a-dependent test; it is not covered by simply translating the marker vector. Hence the complete selected integer root-statistic distribution, including the untouched marker side histories, is compared to the literal Cramér candidate distribution conditional on h. Under a finite terminal-palette assumption the entire finite terminal count vector fits this statement. It does not produce a new terminal colour or conclude anything about a root that is itself terminal (every p considered has composite D(p)).

## 2. The continuous compensated charge: direct exponential test

For the fixed real additive G used in the earlier rounds, consider moving real temperatures lambda with

    |lambda| H^2 -> 0.

This covers lambda=O(H/L) and the moderate moving scales in the previous discussions. Use the weight exp(-lambda G(a)) on the marker product. Because |G(q)|<<log q, normalize each marker-band prime coefficient by exp(C |lambda| * 2w_i). The normalized coefficients have modulus at most one, are multiplicative on the products, and the product of their normalization factors is

    exp(O(|lambda| H^3))=L^o(1)

for every allowed moving sequence, with all external constants fixed after the required accuracy. This avoids a coefficient loss with an exponent depending on the chosen K0. The Cramér marker-weighted main is bounded above and below by L^o(1) times its ordinary Cramér total, since the marker log height is O(H^3).

Apply the very same allowed coefficient in the reciprocal-log Laplace integral and state/sign character expansion. Restoring its product normalization costs L^o(1). Consequently for all but O(V L^-E) h, after a sufficiently large fixed accuracy,

    sum_{a in A(h), p_a prime} exp(-lambda G(a))
      = (1+O(L^-D))
           sum_{a in A(h)} Lambda_w(p_a)/log p_a exp(-lambda G(a)).    (2)

The comparison is with the genuine **weighted** Cramér model, not K(h,M) times the unweighted ordinary marker mass. It need not assume lambda times the conditional marker first moment is negligible.

For the actual compensated F23 or fixed leaf-history charge minus the log slope and fixed high-terminal compensation, the large nonterminal local correction is exactly O(1/p_a), as specified in R80. Thus the full uncorrected G(p_a)=G(h0)+G(a)+O(1/p_a) on the true side is compared by multiplying (2) by exp(-lambda G(h0)) and using the same computed history charge of h0,a in the Cramér model. When |lambda|<=C_5 H/L the extra h0 weight and its inverse are bounded by a fixed power of L. Then the exception mass can also be paid globally on a supplied inverse-log-density outer population. For colder compensated Gibbs populations the per-h statement still applies at allowed marker temperatures, but the outer exception may carry concentrated Gibbs mass; R79--80's actual entropy bounds show why that separate relative budget cannot be omitted.

This gives arbitrary-log accurate transfer of the **unsubtracted** marker-history Gibbs factor to the Cramér marker law. Obtaining the same comparison to the unweighted ordinary marker kernel needs a further evaluation of the dependence of G(a) on its local sieve tests. That is distinct from (1) and (2): the companion R81 routing investigation uses a different free marker slot to pay proper-slot tests and achieves a solution for the specified polynomially small temperatures. The vector comparison here does not by itself perform that evaluation, and should not be read as a transfer for arbitrary tests of all the marker slots in the ordinary model. In particular one cannot use the fixed common singular constant for unweighted markers as if it supplied every conditional marker-history moment.

## 3. Fine-marker entropy remains, even when the full monitored history vector cannot see it

On each good h, normalize the actual-prime count to a probability P on the distinct marker candidate identities a, and the Cramér reciprocal-log weights to a probability M on the same identities. Write Ptot and Mtot for their unnormalized masses. R80 gives Ptot/Mtot=1+O(L^-D), and for every true prime candidate the model weight is exactly c_w/log p_a, where c_w=product_{p<=w}(1-1/p)^(-1). Hence on the support of P,

    P(a)/M(a) = (Mtot/Ptot) log p_a/c_w.

In the parent dyad log p_a=L+O(1), so with natural logarithms,

    D_KL(P || M) = log(L/c_w)+O(L^-1)+O(L^-D),
    M(support P) = (c_w/L)(1+O(L^-1)+O(L^-D)).

Mertens gives c_w asymptotic to e^gamma log w, and w=L^B with B fixed. Thus the true prime support is a fraction of order H/L of the normalized Cramér marker measure, its total variation distance from that measure tends to one, and the fine identity entropy cost is H-log H-O(1). This is an equality on the actual selected parent identities, not a generic information-theoretic model.

Let P_U,M_U be the distributions pushed forward by the exact monitored marker history vector. Their total variation is O(L^-D) by (1). Moreover every point in the support of P_U corresponds to at least one genuine prime candidate and so has M_U mass at least c_w/(2L Mtot). Since the whole marker identity count and Mtot are exp(O(H^3)), this implies log(1/min_{P_U>0} M_U)=O(H^3). The finite group of possible vectors has size L^O(1) as above. Standard finite-alphabet entropy continuity, or the following direct bound, then gives

    D_KL(P_U || M_U) = O(L^-D (H^3+H+D H)) = O(L^-D H^3).

For the direct bound, restrict the positive part of P_U-M_U to its mass delta=TV(P_U,M_U). In the cross-entropy term only its positive contribution can increase -sum q log M_U, and this costs at most delta log(1/min_{P_U>0}M_U). The entropy difference is bounded by delta log(N-1) plus the binary entropy of delta. No lower bound on M_U states outside the support of P_U is required. All relevant supports are finite and P is absolutely continuous with respect to M.

The relative-entropy chain rule by the deterministic map a -> U(a) therefore gives

    E_{v~P_U} D_KL(P(.|v) || M(.|v))
       = log(L/c_w)+O(L^-1)+O(L^-D H^3).

In other words almost the whole logarithmic entropy cost of the actual prime selection survives **within exact history-vector fibres**. If the terminal palette is finite, U can contain the entire finite terminal table, as well as any additional permitted coordinates, and the same result holds on this actual nonterminal incidence population. It is not evidence that the original full prime-history law has the same entropy, nor a proof about the terminal atom. It quantifies the precise loss of information when a valid near-full prime-reaching certificate is compressed to monitored genealogy states.

## 4. Limitation at the terminal atom

The model comparisons here are made after mandatorily selecting K0 actual marker primes. All p_a-2=ah0 are composite, with exactly the real selected marker factorization on the incidences under study. Fourier inversion over their history vectors or taking temperature limits cannot restore an omitted unmarked terminal atom by a mathematical identity. The external theorem's error and the common local main (R80) have thus removed precision and large-vector obstacles **inside this actual near-full population**, but not the central full adjacent-prime signed comparison. No infinitude or fixed-linear low-history lower is claimed.
