# R81: exact two-opposite-root rough avoidance on the raw unbalanced mixed sector

This note completes a particular positive gap budget left open in R79–R80. On the actual unbalanced raw live/prime-proxy shifted comparison, the two real opposite integers may now satisfy the **exact** rough avoidance of all primes in a specified set up to a cutoff Y<=W, not just their divisor polynomials. Both opposite upper/lower polynomials are paid on the same physical mixed envelope. We retain their actual small-prime exceptions at the fixed shift. The result still has a genuine prime/rough proxy on one endpoint, and does not give the corresponding live/live covariance or a true Qprime cold lower.

Inputs: R79–R80's exact conditioned all-slot AP estimates, actual prime-proxy smooth profile and universal block polynomial proof; the original #011/companion fixed source 0364b3e06d1c3b91010358658966a9ae79491f15, companion section 01-preliminaries.tex, Lemma lem:sieve (in particular its explicit block correction polynomials); original low-frequency proxy discrepancy with B chosen before the full-cell precision S_1. Dirichlet GRH and the existing source-moment inputs are used only as specified earlier.

## 1. Physical comparison and exact exceptional-prime mask

Retain R80's real raw transformed sector with k a nonzero fixed-log-power shift (even in the original physical odd sector), m,m'~U, h,h'~H_0, z=m'h, z+3k=mh', Z~UH_0, H_0<=Z^{1/2-c} with c>0 fixed. Both polynomial heights remain bounded below by fixed positive powers. The live alpha is the real prime/rough proxy discrepancy; the other coefficient is the original prime proxy B_pr. Both row factors are Wrough when needed, W=exp(sqrt L) or the earlier corresponding superpolylogarithmic rough cutoff with the same subpower sieve-level budget. The exact actual labelled slot h/h' coefficients, their phases, original normalized row congruence and smooth pulled-back cutoffs remain as in R79–R80. We keep the raw identities
\[
          mn=2eh+3,\quad m'n=2eh'+3,\quad m'-m=2ek,\quad
                      P=mn-2,\quad P'=m'n-2.
\]
Formulae for ratios on the Fourier-enlarged grid below are just the literal raw residue functions on the physical tuples. No nonraw homogeneous comparison is identified with them; the original smooth reconstruction cutoffs are retained through their separated phases.

Let the two opposite tests avoid a specified set of primes <=Y, where Y<=W and the two block polynomials' level Y^{4h_1+2}=x^{o(1)} (in the original W=exp(sqrt L) setting, any such Y is permitted with h_1 an even integer of order (log L)^2). In particular Y can be the original w=L^{a_w} if required. The generic selected primes are p>3 not dividing k or the fixed admissible class modulus. The excluded finite/log-power exceptional primes are handled exactly as follows.

For each p|k write k=p^b k_0 (p does not divide k_0; retain the sign of k). The actual row congruence makes (m'-m)/p^b integral. On the actual physical tuple with m' a unit,
\[
            P=1+\frac{((m'-m)/p^b)z}{k_0m'}\pmod p.
\]
The expression is well-defined modulo p; the quotient digit is determined by the row residues modulo p^{b+1}. Also P'=P modulo p, since P'-P=2ekn. Thus avoidance at such a prime is one exact periodic predicate on the two row residues modulo p^{b+1} and the z residue modulo p. No inverse of k modulo p is used. At p=2 the raw odd values pass automatically (the row congruence and integer e give P=2eh+1 odd). At p=3 we can either keep the fixed admissible class which passes the corresponding test, or impose the same finite predicate, using the ordinary ratio formula when 3 does not divide k. Any other fixed class prime uses the exact finite residue rule. The product K of needed prime-power moduli, including 2|k| and fixed factors, is bounded by a fixed power of L (it divides a fixed-class enlargement of (6k)^2). The m,m' row factors are units modulo K, because every such prime is below W.

Inserting these exceptional masks on the **actual signed mixed term** costs only a fixed log power in the finite multiplicative-character/residue expansion, jointly with the original row congruence. The coefficient can depend arbitrarily on the three finite residue coordinates (m,m',z); one may first fix the proxy residue and z residue then Fourier-expand the live row residue. After enlarging the fixed log-power quotient modulus Q_0 of R80 to include K, its t'-reindex, gcd factor and principal-unit bookkeeping are unchanged: primes of K outside 3k are fixed class primes below the actual h palette, and impossible nonunit cases vanish; every other exceptional gcd exponent remains bounded by a fixed log-power modulus. The number of such exceptional coordinates is fixed-log-power, so increase the desired log accuracy before choosing the original B. This does not require summing a large primitive conductor family in the exceptional sector. In the **positive** comparison of an approximation gap we may discard these actual exceptional masks and the finite congruence, since they are bounded by one.

Thus it suffices to solve the exact avoidance of the remaining common set \mathcal P of primes p<=Y, p>3, p not dividing k or the fixed class. If the two endpoints have different subsets, take degree-zero trivial tests in the absent positions; the same proof applies. All selected primes are <=W, which is essential for the nonunit slot allocation below.

## 2. Opposite block polynomials and the reduction to a positive gap

For each endpoint use the same universal block construction of the companion lem:sieve on the selected primes. At each block j the logarithmic prime interval has ratio at most two in log height, with even depth h_j=(j+1)h_1. Write U_A,V_A for the upper and lower on the P test and U_B,V_B on the P' test, and G_A=U_A-V_A, G_B=U_B-V_B. All coefficients are <=1 in absolute value and all squarefree supports s,t are <=D_P=Y^{4h_1+2}=x^{o(1)}. For the exact indicators I_A,I_B, pointwise
\[
       0\le U_AU_B-I_A I_B
                   \le G_AU_B+U_AG_B.                         \tag{1}
\]
This uses U_A>=I_A>=0 and the analogous other inequalities. It remains valid on the bounded raw residue extension of the physical mask, since it is an identity of 0/1 bad conditions there. Thus discarding a finite exceptional mask or congruence only enlarges its positive upper.

R80 already proves the desired signed mixed bound O_D(ZL^{-D}) for U_A U_B, with the actual all-slot coefficients and the compatible finite masks. Shared selected primes of s,t cannot be simultaneously pinned: P'=P+2ekn, and at any prime >3 dividing P the factors e,n are units; it does not divide k. This statement is true even in the Cauchy-enlarged determinant sector, and equivalently follows from the incompatible literal ratio roots. Thus only disjoint s,t contribute. For r=st their ratio Fourier coefficient at each z is that of a unique allowed unit ratio per p when it exists; hence every coefficient is at most 1/phi(r). This remains true for the nonunit z classes of R80 when p<=W.

To bound the difference in (1), dominate the live factor by the positive same-slot \widetilde F of R79–R80, and keep the absolute true proxy-side h' coefficient and nonnegative proxy. The resulting two gap terms are positive. Expand each as a signed sum of actual (s,t) opposite pins, each coefficient bounded by one. Restore the proxy's exact W-rough row condition termwise as follows, using the R80 proof:
* Keep the exact units of m' modulo Q_0 r (Q_0 includes the fixed exceptional moduli), and approximate its remaining W-rough test by an upper universal block polynomial in l<=D_W, where D_W=W^{4h_0+2}=x^{o(1)}, h_0 even of order (log L)^2.
* For the actual prime proxy's coefficient use its smooth 1/(V(W) log m') profile with the arbitrary-log error of R79 (3). R80's genuine positive pin upper and gap bound, at the same normalized 1/phi(r) scale, sum this error over (s,t) without charging their cardinality in the principal term.
* All nonprincipal terms in the live h/g residue calculation are power-small after summing the entire subpower family (s,t,l) and real h', by the fixed unbalanced H_0<sqrt Z margin. Thus it is enough to evaluate the exact remaining fully principal parts. Their exact unit mass must be retained; no approximate principal coprimality estimate is used.

The proxy row W approximation error has already been proved in R80 with relative O(e^-h_0) at each actual compatible pin's positive envelope scale 1/phi(r), plus power-small errors. Summing the errors costs at most fixed log powers by sum_{s,t}1/(phi(s)phi(t)) with subpower support. This is true for the signed coefficients of the gap expansion by taking their absolute values on these **already positive** error estimates; no analogous absolute sum is taken on the principal gap itself.

## 3. Conditional local law in the exact principal model

We now exhibit one common local probability model for the principal contributions of all these actual pin monomials. This is a calculation of the exact residue principal term. It does not assume that the actual live labels or shifted endpoints are independently distributed.

Fix a genuine proxy-side h'. Let g_0=gcd(z,h'Q_0). For each retained t'_0 unit class modulo Q_0 satisfying the R80 base gcd compatibility, retain the actual live positive endpoint weights at z with this g_0. Every nonempty gcd prime is in the original palette, and its shift part has O(1) total multiplicity, as in R80. For a pin modulus r=st, the row-sieve residue reindexing t'=l t_0 in R80 separates the unit t'_0 mod Q_0 and the unit t'_p modulo each p|r, and sets z_0=h't'-3k in the congruence. The exact gcd g is g_0 times the squarefree factors p|r for which z_0 is nonunit. As in R80, q0, r and l are coprime in their prime divisor sets; h' may overlap either product, and g is determined before l is summed. The principal class modulus is h'Q_0 r/g, with the additional l factor and its exact units accounted for by the row-sieve local density.

On the actual live population underlying the principal mass we may represent z=m_1 h_1. Its m_1 is Wrough, so a selected prime p<=W divides z iff it divides h_1. Also if g|z has only such primes, all those factors belong to h_1. Therefore
\[
              \widetilde F_g(z/g)=\widetilde F(z)
               \quad\text{whenever }g\mid z
                     \text{ has all prime factors }\le W .
\]
Indeed m_1 is automatically coprime to g, so each actual term in either sum corresponds exactly to the same (m_1,h_1). Unit conditions after dividing g still specify the exact gcd sector rather than forbidding all further powers of g.

For an untested p<=W outside Q_0, the row-proxy W-rough principal survival factor, as in R80 (9), is
\[
                  s_p(z,h')=
             1-1_{p\nmid z}\frac{\phi(h'Q_0)}{\phi(h'Q_0p)} .
                                                               \tag{2}
\]
For p outside r and Q_0 this is exactly the R80 conditional local factor in z/g and B_g=h'Q_0r/g: here p divides neither g nor r, and p|B_g iff p|h'. Thus (2) depends only on the actual pair z,h', not on which opposite pins are being expanded.

For a selected p|r, we show directly that its principal residue summation under the retained m' unit condition equals the very same factor (2) times a local opposite-pin probability. The actual gcd compatibility between z and h'Q_0r requires t'_p for which z_0=h't'_p-3k has the prescribed unit or nonunit status. Since p does not divide k, the following cases exhaust the nonempty classes.

* If p divides both h_1 and h', the base h' condition z=-3k modulo h' already forbids this common prime: no such principal sector occurs.
* If p divides h_1 and not h', actual z is nonunit at p. There is exactly one *unit* t'_p=3k/h' mod p with z_0=0. The additional p in the modulus r is removed by g, so the totient denominator does not gain a p factor. The unit-sum baseline is therefore one, exactly s_p. The literal opposite P pin is impossible (P=1), and P' pin has one allowed unit ratio rho=2/3.
* If p divides h' and not h_1, actual z is a unit at p and z_0=-3k (unit) for every unit t'_p. The extra modulus p multiplies the totient by p, because p already divides h'. The baseline is (p-1)/p, exactly s_p. The P' pin is impossible; P pin has the unique ratio rho=3/2.
* If p divides neither h_1 nor h', actual z is a unit, so t'_p may be any unit except the one class making z_0=0. There are p-2 such classes, and the extra totient ratio is p-1, giving baseline (p-2)/(p-1), exactly s_p. At each allowed t'_p, each of P and P' has at most one allowed bad ratio from the actual local formulas of R78/R80. The two bad ratios are distinct when both exist.

In all nonempty cases normalize the allowed t'_p set and the full unit ratio rho uniformly. The principal Fourier coefficient of a literal pin is precisely its probability under the latter unit ratio, by actual character orthogonality. Let a_p(z,h'), b_p(z,h') be the resulting probabilities for a P or P' bad pin after averaging t'_p in its allowed set. They satisfy
\[
             0\le a_p,b_p\le1/(p-1),\qquad
                 \Pr(\text{both bad at }p)=0.                  \tag{3}
\]
The probabilities need not be the same for different actual h_1,h' configurations. We only use their uniform upper and exclusivity. If no local pin is imposed its normalized probability is one. By CRT these finite local probabilities are independent across the selected primes **inside the principal model**, with the fixed t'_0 coordinates retained separately. There is no corresponding independence conclusion for the actual prime endpoints.

Equations (2)–(3) show that the principal term for every pin pair s,t, after restoring the row Wrough proxy, has exactly the **same base model factor**
\[
       \frac{\widetilde F(z)\,w_{h'}(z)\,|b_2(h')|}
                 {\phi(h'Q_0/g_0)}
       \prod_{p\le W,\ p\nmid Q_0}s_p(z,h')                    \tag{4}
\]
times the product of a_p over p|s and b_p over p|t, zero on overlaps. Here sum over actual z in the prescribed product interval with gcd(z,h'Q_0)=g_0, over all h' of the given dyad, and over t'_0 in its compatible fixed/shift-prime residue classes. The factor w_{h'} is the nonnegative smooth profile and any retained positive endpoint majorant. A bounded exceptional predicate has been dropped only for this positive upper. The local identity in (4) is exact for the principal **model**: at a selected p not in r, (2) comes from the row universal sieve main product; at a p in r its place is taken by the exactly equal unit t'_p baseline computed above. The exact denominator factors at h' powers, the removed r factors of g, and the true conditioned h slot mass are all included. We are not asserting that the measure (4) is a new physical residue-independent prime population.

Here are two further precision checks on this reorganization.

First, the row Wrough polynomial main at every r differs from the exact product over the primes p outside Q_0r by relative O(e^{-h_0}), uniformly in actual z,h'. This follows from the same universal block lemma in R80 §4 with probabilities 0,1/p,1/(p-1). After the exact baseline identity above, the error per pin monomial is its base model main times O(e^-h_0); summing absolute opposite coefficients costs at most
\[
             \prod_{p\in\mathcal P}(1+a_p+b_p)
                      \ll(\log(2Y))^{O(1)}
\]
by (3). Thus the row-model approximation errors are superlogarithmically small on the total base measure. The actual row-proxy gap itself was already paid separately by the R80 positive estimate, with the harmonic pair normalization. These are different errors.

Second, the unconditioned total mass of (4) is O(Z L^C). The survival product is <=1. For each h' and compatible unit t'_0 there is a fixed base gcd g_0. Its primes lie in a fixed-log-power modulus and in the live palette, so Omega(g_0)=O(1). By the actual conditioned estimate (R80 (2)), the inner live mass is <=Z L^C/g_0. Since phi(h'Q_0/g_0)>=phi(h'Q_0)/g_0, and there are at most phi(Q_0) such unit t'_0, the total after summing the true h' coefficients is bounded by
\[
             Z L^C \sum_{h'\asymp H_0}
                              \frac{|b_2(h')|}{\phi(h')}
                          \ll Z L^{C'} .
\]
No relative mass of an arbitrary real root class was assumed here. The equality of principal factors was derived before this upper, so we have retained their needed joint condition when summing the opposite gap.

## 4. Two jointly exclusive block gaps in the exact model

Fix any actual configuration retained by (4). Over the selected opposite primes, give the two labels A_p,B_p the independent-across-primes probability law of §3; within the same prime they are mutually exclusive, with respective probabilities a_p,b_p bounded by 1/(p-1). This is solely a way of evaluating the exact principal pin products. The ordinary log-size blocks \mathcal B_j of the companion have sums of these probabilities bounded by an absolute constant.

In block j at even depth h_j=(j+1)h_1, write E_{A,j} for the positive sum of all distinct bad monomials of degree h_j+1 in A, and similarly E_{B,j}. For the upper polynomials of this block, the exact universal inequalities give 0<=U_{A,j}<=I_{A,j}+E_{A,j}<=1+E_{A,j}, and similarly for B. Put e_j=C^{h_j+1}/(h_j+1)! with a sufficiently large fixed C. The independent-across-primes law gives
\[
       \mathbf E E_{A,j},\ \mathbf E E_{B,j}\le e_j,\qquad
                  \mathbf E(E_{A,j}E_{B,j})\le e_j^2 .
\]
The last assertion uses the real exclusivity at a selected prime: any overlapping pair of monomials contributes zero, and the disjoint pairs have the product of the corresponding probabilities. Summing all pairs, including the disallowed ones as a nonnegative upper, yields the stated bound. Hence
\[
 \mathbf E(U_{A,j}U_{B,j})\le(1+e_j)^2,\qquad
 \mathbf E(E_{A,j}U_{B,j})\le e_j(1+e_j).
\]
The companion's exact lower polynomial is its block-upper product minus the positive correction over one additional-degree gap block. Thus G_A=sum_j E_{A,j}prod_{i!=j} U_{A,i}. Independence between different prime blocks and the factorial tails show
\[
 \begin{split}
  \mathbf E(G_A U_B)
     &\le\sum_j e_j(1+e_j)\prod_{i\ne j}(1+e_i)^2
       \ll e^{-h_1},\\
  \mathbf E(U_A G_B)&\ll e^{-h_1}.
 \end{split}                                                   \tag{5}
\]
The constants are uniform over all actual configurations in §3, since the probability bound 1/(p-1), not any specific density of them, supplies the block harmonic bound. This is an upper for the actual **two polynomial gaps** in the exact principal model, not a claim of actual independent bad events in the physical graph.

Return to the signed physical mixed comparison. The principal contribution of the positive gap in (1), with the positive live envelope and true proxy row restored, is bounded by (5) integrated against (4), hence O(Z L^{C'} e^-h_1). The row-model approximation errors of §3 are O(Z L^{C''}e^-h_0); the true row proxy gap and profile errors were already paid at the physical harmonic pin scale in §2. The total nonprincipal character and square-root AP error from the complete subpower (s,t,l) family is power-small in Z by the R80 unbalanced margin. Thus the actual positive gap (1) has weighted mixed envelope O_D(ZL^-D) for every specified fixed D, after both h_0,h_1 of order (log L)^2 and the proxy precision are chosen as stated. The polynomial signed mixed sum itself is O_D(ZL^-D) by R80; subtract the actual gap to deduce the same bound for the **exact opposite avoidance**.

All parameter choices are compatible with the original #011 order: fix the unbalanced exponent margin, geometry, exceptional fixed/log-power residue costs and desired error first; choose logarithmic smoothing and frequency precision accordingly; then fix the requisite original live discrepancy exponent B; last choose the original full-cell proxy precision S_1 sufficiently large for both that discrepancy and the profile error. h_0,h_1 can grow as prescribed because their levels remain x^{o(1)}, their bounded coefficient and universal local gap estimates are uniform, and their nonprincipal cost is absorbed by the fixed polynomial unbalanced margin. No step needs an inverse-log accuracy chosen after S_1 at a cost depending on the number of those cells.

## 5. Scope and the outstanding physical covariance

The genuine raw mixed term now supports the exact full avoidance of any selected set of primes <=Y<=W of the two opposite integers P,P', with the exact finite exceptions at shift/class primes. In particular one need not assert that a selected truncated opposite divisor polynomial already equals the roughness indicator on a population with small signed variance: the difference was controlled on the actual positive mixed envelope by (1)–(5), with real live h and proxy h' weights and exact nonunit principal fibres.

The second row is still the genuine prime **proxy**. Its Wrough row indicator and smooth cell density are what permit fixing h' and evaluating the first endpoint in residue classes. The simultaneous live/live term has no such residue-polynomial second row, and this proof does not apply to it. The balanced H_0~sqrt Z cost, nonraw homogeneous comparison edges and selected opposite primes above the row rough cutoff W are also outside scope. This gives no full Type-II prime comparison, no positive polynomial-power opposite-rough true Qprime main, and no twin-prime lower.
