# R82: calibrated signed covariance duals, and an actual one-end parity estimate

R81's positive upper dual did not impose the known one-prime corner law of the true common column. Here we calibrate two auxiliary duals to that law, *also* to zero single-row high-parity means, but give them opposite joint prime covariances on the natural scale. We prove the corresponding actual ordinary one-row high-parity estimate under the already used long AP margin. This specifies a stronger possible signed discriminator: a true-prime/other-parity test or a two-high-parity test. It does not claim those tests have the same law on the actual joint prime rows as on either dual.

## 1. Actual signed one-row parity on the long common column

Use the actual R76 common-e column with literal n,h,h',k, Wrough m,m', and both opposite forms rough to any cutoff z<=W. Use only extra low masks with subpower support (or the corresponding paid fixed-level error if one has separately verified it; no improved statement for that error here). All original h/h' ordinary/group/phase coefficients are fixed with respect to the free e parameter. The e coefficient has been removed by the legal Cauchy step, retaining its low necessary masks, not an arbitrary remaining weighted slot array. With m,m'~U=x^u and h,h'~x^(1-u+eps+o(1)), assume the strict R76 prime AP margin

    3u/2-1-eps > c0>0.

Fix any compatible subpower low pins as in R76. Let M_0^+ be its natural positive enclosing interval mass (free length T_D times the exact low CRT product of the genuine m,m',N,N' and old e masks). The ACTUAL signed column sum

    sum_(column) lambda(m_>) 1_(m,m' Wrough)
             1_(N,N' zrough) 1_(old masks)
       = O_A(M_0^+ L^-A)                              (1)

for every fixed A, with the usual smooth physical cutoff variation allowed. Here m_> is the part of m supported on primes >W. On these genuine rows m_>=m, so the signed factor is the usual completely multiplicative Liouville lambda. The same conclusion holds for m' if its corresponding margin holds, as it does on the comparable fixed column.

Proof: replace the finite exact low masks by their bounded subpower block/Bonferroni polynomials of growing depth O(H^2), H=log L; as in R75/R76 their nonnegative pointwise gap has arbitrary-log-small expectation by actual CRT on the power-long interval. Multiplying by the signed lambda costs at most this absolute gap, not a monotonicity comparison of signed terms. For each retained residue class the actual m progresses modulo q0 d, where q0=2h times the fixed low pins, d is x^o(1), and m height U. Even if a term is a nonunit progression (the low polynomial can temporarily pin m itself), divide its exact gcd from m: lambda is completely multiplicative and the remaining class is reduced, with smaller height and modulus. Under the external published Dirichlet GRH the ordinary progression sum of lambda in an interval of height M is O_eta(M^(1/2+eta) x^eta) uniformly for polynomial modulus. This follows by the Dirichlet series L(2s,chi^2)/L(s,chi), analytic on Re s>1/2 under GRH, its standard inverse-L bound on a fixed strip, harmless imprimitive Euler factors, Perron with fixed polynomial truncation, and the normalized character expansion of the reduced class. The case of a principal character is included. Partial summation handles the original smooth weights. The x^o(1) sum of all expansion terms and the strict margin q0/sqrt U=x^-c pay this error relative to T_D times any fixed log-power density. The exact local product of the compatible base has only fixed log loss. This proves (1).

The same proof retains any additional squarefree compatible high colored pin product d<=x^delta_pin in the strict remaining AP margin delta_pin<c0 (omit the same exceptional slope/congruence primes). Each color pin is a literal single class on the free parameter, so the progression modulus is multiplied by d; the power AP error is then negligible relative even to the M_0^+/d scale, for fixed positive margin. Own-row nonunit pins use the same gcd division. The aggregate over paid log/divisor-bounded coefficients is likewise controlled by the single strict AP exponent budget and the reciprocal pin mass. Thus the single parity estimate can itself be tested with generic paid high colored pins, within this stated margin. The positive absolute h,h',n budget of R45, when its actual relation/height hypotheses hold, can sum (1) with the FULL h/h' coefficients. There is no need to decompose those profiles. This is a real signed one-coordinate parity upper on the old rough common column with exact opposite masks. It does NOT add a simultaneous true-prime condition on the other row. That would change the problem to a Liouville correlation conditional on a true affine prime, not an ordinary Liouville progression.

## 2. Odd/even high-part auxiliary laws with exact one-corner calibration

Set L=log x, W=exp(sqrt L), D=x^delta with a fixed strict positive paid level and delta<u. We work at the information level of low colored divisor moments d<=D in the R77 natural positive base; the following auxiliary laws are not actual physical A rows. Put a_i=c_i/(L V(W)) for the two row prime-proxy probabilities, as supplied by the ordinary full-cell calibration; specifically the actual full-cell count ratio has a_i=(1+O(L^-1))/(V(W) log U_i) for U_i comparable to x^u, by the previously established ordinary high-precision rough fundamental lemma, prime PNT in the full cells, and the O(1/L) logarithmic variation across a fixed dyad (R79/R81). One may take their exact positive cell ratios as the target numbers throughout.

For a given auxiliary size Y of polynomial exponent u, take actual ordinary integers n in [Y,2Y], high part v=n_>, and two separate normalized positive weights

    w_o(n)=1-lambda(v),   w_e(n)=1+lambda(v).

By R81's exact convolution lambda(n_>)=lambda*v_W and its uniform one-variable bound, each normalization is Y(1+O(exp(-c sqrt L))). For EVERY squarefree retained d<=D with primes >W, each law separately has moments

    Pr(d|v)=(1+O(exp(-c sqrt L)))/d.                    (2)

The bound holds also for any specified unit copy of the other sign. Indeed d divides the high part iff d divides n, and the signed multiple count uses lambda(d) times the same sum at Y/d and 2Y/d. Since delta<u by a fixed margin, these heights remain polynomial. Even for products beyond D the simple positive upper Pr(l|v)<=C/l applies (zero if the height is impossible), directly from the normalized bounded weights. Both laws keep the literal high parity deterministically odd or even, respectively.

Designate J=1 if the high part v is a TRUE prime >D (not merely if all its observed low labels vanish). Then the even law has J=0 exactly. In the odd law J=1 means n=a q with a W-smooth and q a genuine prime >D, and the weight is exactly 2. The decomposition is unique. The ordinary PNT in [Y/a,2Y/a], for a<=exp(L^(3/4)), and the W-smooth reciprocal Rankin estimate for the remaining a give the UNIFORM estimate

    A_o(Y):=Pr_o(J=1)
       = (2/(V(W) log Y))(1+O(L^-1/4)).               (3)

In detail on the retained a the logarithmic height log(Y/a)=log Y+O(L^(3/4)); every q exceeds D for large x because delta<u. The reciprocal sum of retained a is (1+O(exp(-c L^1/4)))/V(W), and the omitted contribution is bounded by (2Y) times its reciprocal tail (each a has at most 2Y/a eligible integers). The PNT error at the fixed polynomial height can be absorbed into O(L^-1/4). This establishes both sides, not just a prime-atom lower. The high part v has log-height u L+o(L) with overwhelming probability: the W-smooth part a>exp(L^(3/4)) costs at most its unrestricted reciprocal tail times the bounded density. No exact physical row dyad or actual #011 factorization is attributed to this auxiliary measure.

We can calibrate BOTH the known one-corner probability a_i and the parity mean zero, with arbitrary-log accuracy, rather than merely matching their leading constants. For row i choose the two auxiliary sizes

    Y_i^- = U_i exp(-L^(7/8)),   Y_i^+ = U_i exp(L^(7/8)).

They have the same fixed polynomial exponent u_i, within its margin. By (3), the odd probabilities at these sizes bracket 2 a_i for large x, because the relative logarithmic change L^-1/8 dominates the relative L^-1/4 error and the ordinary full-cell approximation to a_i. A convex mixture of the two odd laws therefore has EXACT prime-flag probability 2 a_i. Use either even law (with J=0). Both retain (2) uniformly and the complete high parity sign. In each row give its calibrated odd and even laws probability 1/2 each. Before coupling, its prime flag has probability EXACTLY a_i and its high-parity mean is EXACTLY zero. The use of a convex mixture is important: choosing an uncalibrated odd/even mixture and asserting an arbitrary-log marginal estimate would not be justified.

## 3. Opposite joint covariances with the same one-corner moments

Choose the signs of the two calibrated row laws with either of the following two couplings:

    D_+: signs (odd,odd) or (even,even), each probability 1/2;
    D_-: signs (odd,even) or (even,odd), each probability 1/2.

Conditional on the chosen pair of signs, sample the two auxiliary integers independently from their respective signed-parity POSITIVE laws. The high-part genuine prime flags then satisfy, before any local color adjustment,

    E J_1=a_1,    E J_2=a_2,
    E_D+ J_1 J_2=2 a_1 a_2,
    E_D- J_1 J_2=0.                                  (4)

All one-row high moments are the same to (2), and the joint colored moments of any d<=D compare to the independent 1/p-per-color reference, regardless of the sign coupling, with the uniform error of (2). More importantly, for the OTHER row's tested divisor set S with d=prod S<=D,

    E[J_1 prod_(p in S) X^0_(p,2)]
                 = a_1/d (1+O(eta_L)),              (5)

and likewise with rows reversed, where eta_L=exp(-c sqrt L). This follows by conditional independence given the signs and the UNIFORM estimate (2) for either sign of the other row; the prime flag expectation in the odd law is exactly 2 a_1. Any same-row low label is absent when J_1=1 (its sole high prime exceeds D). Thus (5) already matches the raw one-corner moments, not only the single prime marginal.

We must still enforce the mutually exclusive actual color rule at a given nonexceptional p. Apply the exact R81 local stochastic channel to each p>W up to the maximum auxiliary height: keep states 10 and 01; map 11 to either single color with probability 1/2; map 00 to either color with probability b_p, with

    b_p=[1/(p-1)-1/p+1/(2p^2)]/(1-1/p)^2=O(1/p^2).

Thus the independent-Bernoulli reference becomes exactly the actual high-root reference (one or the other color, marginal 1/(p-1), no double color). At p excluded for actual slope/class exceptions simply omit the label; one may keep its underlying auxiliary factor for parity and prime-flag accounting. Extend the independent channels beyond D only to enforce mutual exclusivity of all large labels, with no moment constraints there. In the auxiliary prime-factor multiset keep unchanged label multiplicities, remove an entire lost label, and add any new label with multiplicity one. A prime flag after adjustment means one actual high-prime label >D with multiplicity one and no other high factors; the auxiliary full multiset defines its literal high parity. If no channel changes the configuration this is exactly the genuine auxiliary high integer flag of §2. The probability that ANY channel changes a configuration is O(1/W): each 00 flip costs O(p^-2), and each 11 state has probability O(p^-2) by the simple divisor upper and conditional independence. The same bound handles repeated high prime powers if one works with squarefree labels instead of keeping multiplicities (they have probability O(sum_{p>W} p^-2)). Changes at excluded exceptional primes can be left entirely unapplied; were they omitted from the prime/parity readout too their effect would be O(L/(W log W)), equally negligible. We make no claim of an exact physical integer-size or dyad support after rare channel changes.

For precision, the mixed-moment perturbation of (5) is not inferred merely from the unweighted O(1/W) total variation. Let S be the other color's tested prime set, with d<=D. Conditional on the input, each output color indicator has the multilinear expansion from R81 with absolute-coefficient reference moment 1/p+O(1/p^2). The absolute expansions on primes in S multiply to O(g_1(d)), g_1(d)=prod_(p|d)1/(p-1), by the uniform (2) or the simple positive divisor upper (only two input products are involved). If a change affecting J_1 occurs at p outside S, a 00 flip costs O(p^-2) independently of the other tested labels, and a conflict change 11 requires two actual input factors p. Including those factors costs O(p^-2) in the same absolute moment upper: for each copy use Pr(l|v)<=C/l even if the enlarged product l exceeds D. Thus its joint cost with the other tests is O(p^-2 g_1(d)). If p lies IN S, the tested factor already contributes a reciprocal p, so the extra relative cost is O(1/p), not O(1/p^2). The same bound applies to the alteration of the tested other-color product itself by telescoping its individual indicator changes (with input or output retained for the other factors). This reasoning does not incorrectly sum one fixed absolute error over all low d.

Consequently after the channel,

    E[J_1 prod_(p|d) X_(p,2)]
        = a_1 g_1(d)(1+O(eta_L))
             + O(g_1(d) L/(W log W)),                (6)

and the symmetric equation holds. The second error is tiny even RELATIVE to a_1 g_1(d), since a_1 asy 1/sqrt L. All low colored moments without J are the same R81 moments to stretched-exponential uniform relative error. The change in the joint flag probability (4) and the single flag probabilities is O(1/W), negligible relative to a_1 a_2 or a_i. The high parity marginal, exactly zero by the half-half sign calibration before the channel, is still O(1/W) after it. In fact multiplying either single parity by any compatible paid colored pin product of modulus d has expectation O((eta_L+L/(W log W))g(d)): before the channel the sign average is zero and conditional pin moments have the same uniform main for either sign, and after the channel the change-event estimate just proved works with tests on either color or both. Thus this dual also matches the preceding one-row signed pin extension where the actual AP margin permits it. Equations (4)-(6) give two explicit positive duals matching:
* the low single/joint colored divisor moments;
* the calibrated one-prime marginal and all its mixed other-row low pin moments;
* the zero single-row complete high-parity mean of (1),

to error sufficient for the usual paid harmonic coefficient norms (fixed log powers, or exp(o(sqrt L))). Yet their centered joint prime expectations differ at the FULL desired scale:

    E[(J_1-a_1)(J_2-a_2)] =
        + a_1 a_2 + o(a_1 a_2) under D_+,
        - a_1 a_2 + o(a_1 a_2) under D_- .             (7)

Multiplying by the actual reference positive column mass M_0^+ puts the separation on exactly the R77 remaining two-prime covariance scale M_0^+/(L V(W))^2, not on a larger unnormalized moment scale. If both mixed corners were exact and all the listed paid local observables known, (7) demonstrates that this information alone still does not supply the sign of the remaining covariance. This is a logical conditional-moment dual, not an assertion that either law satisfies the actual shifted factorization or the full unproved graph correlation.

## 4. Explicit high signed tests that distinguish the calibrated laws

Let Pi_i=(-1)^Omega(high multiset i) be its complete high parity after the local channel. Before the channel the parity is the chosen sign of that row, exactly -1 for odd and +1 for even. The rare channel edits cost O(1/W). Therefore

    E_D+ Pi_1 Pi_2 = +1+O(1/W),
    E_D- Pi_1 Pi_2 = -1+O(1/W),

and, even more directly at the scale of an actual one-prime count,

    E_D+ J_1 Pi_2 = -a_1+O(1/W),
    E_D- J_1 Pi_2 = +a_1+O(1/W).                     (8)

The exchanged test is identical. On actual Wrough rows these would be the signed high-parity correlation lambda(m)lambda(m') and the true-prime/other-Liouville mixed sum I_pr(m)lambda(m'), both with the same physical weights, opposite masks and common column. Their required absolute scales are respectively M_0^+ and M_0^+/(L V(W)). A bound excluding one or both order-one normalized values would discriminate these two particular duals. It does not follow that merely controlling one of these parity tests would force a positive joint prime atom for every other possible law. We do not assert it is a sufficient new criterion.

A parity truncated at only the paid divisor support is not the complete test in (8). In particular the row can contain an actual prime larger than D; dropping it changes high parity. Algebraically the complete parity is a product of (1-2X_p) over all odd-multiplicity high labels; even on squarefree rows it includes products of primes exceeding the entire paid conductor level. None of the polynomial combinations of the retained low moments with the aforementioned coefficient norm separates the two laws, nor do the corresponding one-prime mixed low moments. This exhibits the high signed information missing from that comparison, rather than presuming a particular Fourier primitive is large in the actual graph.

There is a genuine difference from (1): in (1) the OTHER row was Wrough and its residue exclusion could be expanded as a low sieve. For the actual mixed parity test I_pr(m)lambda(m') the other row's TRUE prime flag on the same affine progression is not such a low mask. Conditioning on it and applying ordinary one-variable GRH to lambda(m') would require an estimate for lambda along that very correlated prime sequence. Likewise two Liouville factors on the two affine row forms require a genuine shifted correlation. Fixed-affine ordinary Elliott/Chowla statements cannot be substituted here: the actual coefficients h,h' have growing polynomial height, and the physical weight and interval/cutoff restrictions (or the true first-prime conditioning) have to be retained. No such relative result at the necessary actual weighted scale is supplied by the cited one-variable input.

## 5. Scope of the R81 arithmetic exact mixed rough removal

The independent R81 arithmetic note, *exact-opposite-rough-gap-on-unbalanced-raw-mixed-sector.md*, proves an actual signed mixed live/proxy comparison preserving the exact two opposite rough masks up to W, with finite exceptional shift/class rules. Its principal local model uses actual configurations h_1,h',z with a fixed compatible unit class and per-prime exclusive low bad probabilities. This is substantially more than a bare unconditioned low moment estimate. However the comparison retains a true ordinary Wrough prime proxy on the second row; its own exact normalization explicitly excludes the live/live term in its §5.

The above covariance duals explain a LIMIT of its evaluated moment information: on each fixed compatible low-model configuration, attach the calibrated high-part law conditionally and identically for all its low CRT coordinates. All prescribed low opposite masks, their precise exclusive probabilities, the initial positive model weights and fixed exceptional residue coordinates are unchanged. The high conditional low pin moments, and one-prime mixed high pin moments, are identical between the two couplings to the precision in (6). Hence imposing the evaluated one-corner principal identities and exact low opposite-mask conditions by themselves does not select one of the opposite signs in (7). This does NOT claim that our duals satisfy every nonprincipal raw signed identity for the FULL literal factorization or high residue frequencies. Such additional genuine arithmetic data could exclude them; the row labelled actual live/live correlation has not been inferred from the mixed result. Nor does (1) for ordinary columns mean complete parity is a free endpoint invariant of the shifted graph.

In summary there is a new actual signed one-row high-parity upper on the strict long free-column region, and even adding that single parity mean to the known mixed local laws leaves two calibrated positive duals with opposite joint prime covariance at the required scale. The tests in (8) separate them, but their true physical analogues remain estimates to be proved. Neither dual is a source of new true prime pairs, and no twin-prime lower is established.

Inputs: R76 actual fixed-column GRH ordinary/prime AP margin and exact opposite masks; R77 centered mixed-corner normalization; R81 high-only parity auxiliary and exclusive-color channel; independent arithmetic R81 exact raw mixed opposite mask comparison (its stated mixed scope); published external #384 Dirichlet GRH for the ordinary one-variable Liouville/AP estimate. Paper proof, not fresh Lean verification.
