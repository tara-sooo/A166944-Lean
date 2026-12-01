# Expanded-hypothesis lane XXIV — multiplicative signed lift extraction and separated-scale joint valuation law
2026-12-02 JST. Continues XXIII, 98563a5fdc15a0c41051f30e53f433defb472796. Authorized hypotheses remain Dirichlet GRH, ordinary two-point Chowla, corrected ordinary two-point Elliott under uniform nonpretentiousness, consecutive-integer joint Dickman, specified Jacobsthal upper bound. No EH/GEH, higher Chowla or extra conjecture. New work: a same-band signed multiplicative character filter replaces the independent arbitrary-label colors of XXIII, including a two-real-function exact primality representation and quantitative false-match removal at the pin scale. Separately a GRH circle-method calculation gives a complete joint valuation law for prime-core lifts when the averaged prime shift is sufficiently larger than the cofactor scale, including shifts multiplied by arbitrary small smooth multipliers. The new positive relative estimates use GRH and known sieve results; the allowed ordinary correlation conjectures have not furnished the remaining relative pin bound. Paper derivations, not Lean checked; no twin theorem or novelty claim.

## 1. Inputs
- Tao, The logarithmically averaged Chowla and Elliott conjectures for two-point correlations, arXiv:1509.05422v4, https://arxiv.org/pdf/1509.05422 , Theorem 1.3, printed p.5 (PDF index 4), full statement and page image rechecked 2026-12-02. For fixed nonproportional affine forms, arbitrary varying 1-bounded multiplicative functions, one function satisfies pretentious distance sum >=A against characters of period <=A and |t|<=Ax, then log average on (x/omega,x], omega>=A, is <=epsilon log omega. A depends on the fixed forms and epsilon. We use only its actual logarithmic form; not an estimate in dyadic intervals, an ordinary uniform moving-functions assertion, or a uniform growing-shift result.
- Goldston–Yildirim, Canadian J. Math. 50 (1998), 563–580, doi:10.4153/CJM-1998-031-9, https://www.cambridge.org/core/services/aop-cambridge-core/content/view/2A642B29431D84EB19FB1FD635998E51/S0008414X00019465a.pdf/div-class-title-primes-in-short-segments-of-arithmetic-progressions-div.pdf ; equations (1.1)-(1.4) on p.563 rechecked in page image 2026-12-02. Use only Prachar's GRH upper bound I(x,h,q)<<h x log²(qx), 1<=q,h<=x, summed over reduced residues. No twin-conjecture-dependent theorem.
- Classical Vinogradov–Vaughan bound as in XXII and XXIII (verified previously in theorem 4.1 of https://kokunoyumeto.github.io/open-math-courses-public/courses/NT-DIRL/NT-DIRL-14.html ), usual GRH prime AP error, ordinary fixed-dimensional upper sieve and Rankin estimate from previous lanes. Read actual XXIII note at pinned commit before derivation. No additional external correlation theorem claimed.

## 2. A multiplicative signed color filter at the actual pin scale
Let L=log X, I=(X,2X], P an arbitrary set of primes in (L^a,L^b] for fixed 0<a<b. In same-band use choose a=12 and b sufficiently large, and P contains the band P_H={p prime:H<p<=2H}, H=L^A, 12<=A<b. Write d(n)=prod_{s in P} s^v_s(n), c(n)=n/d(n). Define the truncated prime-core support B_D(n)=1_{d(n)<=D,c(n) prime>max P}, D=X^.2. Each support element has unique decomposition n=dQ. The prime Q>=X^.8 is outside P. On all supported pairs n,n+2p in I, g=gcd(d(n),d(n+2p)) divides 2p and is odd. Since p in P and the prime cores are >p, g=p on the actual pin p|n and g=1 off it. This does not require any distribution assumption.

Fix a prime integer J>=2, independent of X. Assign independent uniform xi_s in Z/JZ to the primes s in P, and define additive color c_xi(d)=sum_s xi_s v_s(d) mod J. The associated phase chi_xi(n)=exp(2pi i c_xi(d(n))/J) is completely multiplicative on ALL positive integers (value 1 at primes not in P). For labels d,e the SIGNED equality filter is
    K_J(d,e) = (J 1_{c_xi(d)=c_xi(e)}-1)/(J-1)
             = (1/(J-1)) sum_{k=1}^{J-1} chi_xi(d)^k conjugate(chi_xi(e)^k).
It has absolute value <=1 and
    E_xi K_J(d,e) = 1_{v_s(d)=v_s(e) mod J for every s in P}.    (24.1)
Proof: for a nonzero difference vector over the field Z/JZ its inner product with the uniform xi is uniform. If the vector is zero the colors always coincide. Equivalently average the characters using orthogonality. No arbitrary independently assigned label colors or 1/J residual collision baseline is left.

Because the reduced labels d/g and e/g are coprime, the event in (24.1) means exactly d/g=A^J, e/g=C^J, where A,C are P-smooth, coprime. The genuine diagonal is A=C=1, giving d=e=1 off pin, or d=e=p on pin. On the diagonal the pair of prime cores is respectively an ordinary prime pair at gap 2p or a genuine twin pair at gap 2.

The false matches on this filtered support have negligible relative capacity. Fix a p in P_H. For g=1 or p and coprime A,C with d=g A^J, e=g C^J <=D, the CRT conditions n=dQ,n+2p=eR give a free progression for n of step lcm(d,e)=g A^J C^J. On it Q and R are nonproportional prime forms with determinant 2p/g and coprime reduced slopes. The interval for the free variable has length as order at most Xg/(de), and the full congruence progression in the slab has length as order Xg/(de)>=X^.6. An ordinary upper sieve for the two forms, through a sufficiently small fixed polynomial cutoff, gives
    # supported pairs at these labels <<_{a,b} X/(g A^J C^J L²).
If local residues forbid all prime values the count is zero. Otherwise the variable singular factors are at primes dividing de or 2p, with product bounded by O_{a,b}(1) since sum_{s in P}1/s is bounded. This upper bound applies to all repetitions of P-primes in the labels. The quotient prime values are >=X^.8 so none of the small sieving primes are actual endpoint prime values.
Now sum over A,C, excluding A=C=1. The Euler product sum_{A P-smooth} A^-J=prod_{s in P}(1-s^-J)^-1 = 1+O_J(L^{-a(J-1)}), using sum_{s>L^a} s^-J<=sum_{n>L^a} n^-J. Thus uniformly in p,
    false_off(p) << X L^{-a(J-1)}/L²,
    false_pin(p) << X L^{-a(J-1)}/(p L²).                 (24.2)
The matching-color average is therefore a relative approximation to the actual diagonal, even with fixed J=2. Unlike the independent-label construction of XXIII, the functions used to produce the colors are completely multiplicative. For general bounded weights on supported pairs the same absolute false-match bound holds.

## 3. Just two real completely multiplicative functions suffice; exact pin rotation disappears
Use J=2 from now on, so the independent phases are signs epsilon_s=+/-1. Let z=X^(2/5). For large X all P-primes are below z. Define two real completely multiplicative functions g_+,g_- by their prime values:
    if s in P:             g_+(s)=g_-(s)=epsilon_s;
    if s<=z, s not in P:   g_+(s)=g_-(s)=0;
    if s>z:               g_+(s)=1, g_-(s)=-1.
Put B(n)=1_{c(n) prime>z}. On all 1<=n<=2X the identity
    G(n):=(g_+(n)-g_-(n))/2 = chi_epsilon(d(n)) B(n)     (24.3)
is exact. Indeed the zero mask forces every factor of the core to exceed z; a core with three factors would exceed X^(6/5)>2X. For c=1 both functions agree, for a two-factor core the Liouville sign is +1, and only a prime core has sign -1. This uses no lower sieve at z=X^.4 and no near-quarter exception: actual prime cores are already the target of the lift, so a higher cutoff is possible here. On d<=D and n in I, B agrees with B_D. More generally the truncation is removable at the twin scale. The number of integers <=2X whose P-part exceeds D is <=2X sum_{d>D, P-smooth}1/d. For theta=1/(b log L), Rankin bounds this sum by O_{a,b}(exp(-c L/log L)), since prod_{s in P}(1-s^(-1+theta))^-1=O_{a,b}(1). Endpoint shifts remain within I. Even multiplied by the polylogarithmic number of p and normalized at the pin scale this is negligible, smaller than any fixed inverse log power.

For two functions f,g set the signed divisor discrepancy
    S(f,g)=sum_{p in P_H} sum_{n,n+2p in I}
              (1_{p|n}-1/p) f(n)g(n+2p).
For each sign assignment define D_epsilon=S(G,G). This is the combination
    D_epsilon = (S(g_+,g_+) + S(g_-,g_-)
                       - S(g_+,g_-) - S(g_-,g_+))/4.      (24.4)
In particular only TWO globally defined real completely multiplicative 1-bounded functions are needed; the same pair of functions is used for every p, and on both sides of the pin comparison. At p in P_H both g_+(p) and g_-(p) equal epsilon_p, so f(p)g(p)=1 for all four terms. Complete multiplicativity gives the exact identity
    S(f,g)=sum_{p in P_H}[
         sum_{a,a+2 in I/p} f(a)g(a+2)
              - (1/p) sum_{n,n+2p in I} f(n)g(n+2p)] .   (24.5)
Thus there is no p-dependent Fourier rotation and no separate rough mask on the pin quotients.

Let T_p^0 count actual prime pairs n,n+2p in I, T_p^1 actual twins a,a+2 in I/p, and W=X/L² sum_{p in P_H}1/p. By XXIII (23.1) and its global reciprocal-weight consequence,
    sum_p T_p^0/p=(2 C2+o(1)) W .
On the truncated support average D_epsilon over all signs. By (24.1)-(24.2) this extracts exactly the diagonal up to O(W L^-a), with pin coefficient 1-1/p and offpin coefficient -1/p. The untruncated difference is negligible by the Rankin bound above. Hence
    E_epsilon D_epsilon
      = sum_p[(1-1/p)T_p^1 - T_p^0/p] + O(W L^-a)+o(W).
The elementary two-prime upper sieve gives T_p^1<<X/(pL²), uniformly, so sum_p T_p^1/p=O(W/H). Consequently
    sum_p T_p^1 = E_epsilon D_epsilon + (2 C2+o(1)) W.   (24.6)
This is a multiplicative reformulation of (23.4), with an explicit power-log false-match error and no arbitrary cofactor color map. A lower E_epsilon D_epsilon>=-C2 W along unbounded scales would give >>X/(H L²) distinct twin left endpoints in [X/(2H),2X/H], since each can appear at most #P_H times. Finite twins instead imply E_epsilon D_epsilon=-(2C2+o(1))W. Neither a lower bound on (24.4) nor a proof of twins is established.

Applicability of Elliott: the squared pretentious distance of BOTH g_+,g_- is at least sum_{s<=z, s not in P, s<=x}1/s, which tends to infinity uniformly in all signs for x of order X or X/H. Indeed P has bounded prime harmonic mass. Thus Tao's nonasymptotic logarithmic theorem is available for all four terms on any fixed affine pair, uniformly in the sign assignment, on windows with omega tending to infinity. However it gives only o(log omega) before normalization, whereas the corresponding prime-core pair log mass is of order at most log omega/L² on near-scale windows. The theorem does not give dyadic ordinary sums, uniformity over the moving gaps 2p, or a relative bound on the differences (24.5). The permitted ordinary Elliott on FIXED functions also does not automatically apply uniformly to the X-dependent masks g_+,g_-. If P and z are frozen, g_- is a finite perturbation of Liouville and the ordinary hypothesis applies to its correlations against g_+ or g_- on fixed forms; but (24.3) then ceases to be a prime detector for arbitrarily large n. The required relative estimate remains open. This specifies the analytic gap using only real functions with precisely the multiplicativity needed in a dilation argument.

## 4. Separate regime: uniformly evaluate the two-lift matrix at well-separated shift scales
Use the same general P contained in (L^a,L^b], not necessarily containing any new large shift primes. Set
    V=exp((log L)^3), H_big=ceil(V^200), Q=V^12,
    M=2 V Q, R=V^40, S_big=sum_{H_big<p<=2H_big} 1/p,
    L_*=log(3X).
All these size parameters other than X are X^o(1); the shift primes p>H_big are outside P. This choice is deliberately generous to give super-logarithmic precision. It is NOT the same-band H used in sections 2-3.
For P-smooth u<=V, consider the averaged positive prime shifts 2u p. For P-smooth d,e<=D=X^.2 let
    K_u(d,e)=sum_{H_big<p<=2H_big} (1/p)
       sum_{n,n+2up in I, n=dQ1, n+2up=eQ2, Q1,Q2 prime}
                log(Q1)log(Q2)/L_*² .
The prime cores are >max P and the labels unique. Define g=gcd(d,e), d'=d/g, e'=e/g. A pair is COMPATIBLE if g|u and gcd(u/g,d'e')=1. For incompatible pairs K=0 exactly for large X: g divides the shift and all its primes belong to P, so g|u; after dividing by g, a prime dividing both u/g and one reduced slope would divide the opposite prime core, impossible. For compatible pairs put
    w_u(d,e)=g/(de) * prod_{s | (u/g)d'e'} (s-1)/(s-2),
and w=0 on incompatible pairs.

New uniform relative formula: for EVERY u,d,e P-smooth with u,d,e<=V,
    K_u(d,e) = (2 C2 + O_{a,b}(V^-2)) X S_big w_u(d,e)/L_*².  (24.7)
For incompatible pairs both sides zero. It is useful that the error is uniform in individual labels and the coefficient u, not a bound only for a sum over all labels.

Proof in compatible case. Write Y=X/g, v=u/g, a1=d', a2=e', so a1,a2 coprime, both <=V, and the reduced relation is a2 Q2-a1 Q1=2v p with both scaled endpoints in (Y,2Y]. All of a1,a2,v are P-smooth. Let e(t)=exp(2pi i t) and define
    A_j(alpha)=sum_{Y<a_j m<=2Y} Lambda(m)e(a_j m alpha),
    B_t(alpha)=sum_{H_big<p<=t} log p e(2v p alpha), H_big<=t<=2H_big.
The integral A_1 conjugate(A_2) B_t counts the desired Mangoldt-weighted triples. Use major arcs centered at reduced a/q, q<=M, |beta|<=2Q/H_big. The arcs are disjoint since H_big>>M²Q. On the complement Dirichlet approximation of 2v alpha to reduced denominator <=floor(H_big/Q) gives Q<q<=H_big/Q, error <=q^-2: otherwise division by 2v places alpha on a major arc of denominator <=2vQ<=M. Vaughan bounds B_t there by O((H_big/sqrt Q+H_big^.8+sqrt(H_big)) log^C H_big). Parseval gives int |A_j|² << (Y/a_j)L. Cauchy therefore bounds the minor contribution relative to H_big Y/(a1 a2) by O(V L Q^-1/2 log^C H_big+V L H_big^(-.2) log^C H_big)=O(V^-4), since log H_big and L are smaller than any fixed power of V.

On the major arc a/q set q_j=q/gcd(q,a_j), c_j=mu(q_j)/phi(q_j), V_j(beta)=sum_{Y<a_j m<=2Y}e(a_j m beta). Use h=floor(H_big/(20Q)) in the interval convolution method of XXII. In the m-variable the window length is h/a_j, at height Y/a_j. Cauchy over reduced residue classes and Prachar's bound give an interior squared error, before division by h², of O(q_j h Y L²/a_j). The change of continuous start variable from n to m contributes factor a_j. Nonreduced prime powers and rounding cost O(Y L^4); on any window the total Mangoldt mass of powers of primes dividing q_j is at most omega(q_j) log(3X), and a real-to-integer window change is bounded by O(L). The two boundary intervals contribute O(h³ L²/a_j²), since h/a_j>>1. Plancherel for the h-interval and its Fourier transform bounded below by a constant times h on the arc yields
    int_arc |A_j(a/q+beta)-c_j V_j(beta)|²
       << q_j Y L²/(a_j h) + Y L^4/h² + h L²/a_j² .
The applicable quotient height Y/a_j >=X/V² greatly exceeds q_j,h/a_j. Summing the O(M²) arcs gives
    E_j << Y M³ Q L²/(a_j H_big)
              + Y M² Q² L^4/H_big² + M² H_big L²/(Q a_j²).
Every error is negligible with our chosen powers: E_j/Y=O(V^-140) for large X (the boundary term divided by Y is X^-1+o(1)). The proposed major main squared norm is at most O(M²Y/a_j) by Parseval on each arc. Cauchy replaces A_1 conjugate(A_2) by c_1 c_2 V_1 conjugate(V_2) with total integrated absolute error O(Y/(a1 a2) V^-10), using a1,a2<=V and M=2V^13. Since |B_t|<<H_big the replacement is valid at our target precision.

For |beta|>R/Y in the major arcs use |V_j(beta)|<<min(Y/a_j,1/(a_j |beta|)), valid because a_j|beta|<<1. The summed omitted main integral times B_t is O(H_big Y M²/(a1 a2 R))=O(H_big Y/(a1 a2) V^-14). On the retained |beta|<=R/Y, standard GRH AP at height H_big gives, uniformly in t and reduced a/q,
    B_t(a/q+beta) = (t-H_big) mu(q_s)/phi(q_s)
        + O(M sqrt(H_big) log^C H_big + V H_big² R/Y),
    q_s=q/gcd(q,2v).
Indeed 2va/q reduces to denominator q_s; the prime phase displacement is bounded by O(v H_big² |beta|). Multiplying this error by the total main cross norm O(M²Y/sqrt(a1 a2)) yields error O(H_big Y/(a1 a2) V^-10). For V_j(beta), summation by parts of the O(1) rounding discrepancy for counting multiples gives
    V_j(beta)=V_0(beta)/a_j + O(1+Y|beta|),
    V_0(beta)=sum_{Y<n<=2Y}e(n beta).
The error after integration over the narrow arcs, times B_t, is X^-1+o(1) relative to the main; all powers of V,R,M are X^o(1). Integrating |V_0|² on this window gives Y+O(1+Y/R).

Therefore the main is (t-H_big)Y/(a1 a2) times the singular sum
    sum_{q<=M} phi(q) mu(q_1)/phi(q_1)
                       * mu(q_2)/phi(q_2) * mu(q_s)/phi(q_s).
For any q divisible by a square of a prime, one of a1,a2 is not divisible by that prime, so at least one of the first two Mobius factors is zero. Only squarefree q contribute. The factor at 2 is 2 (a1,a2,v odd). For an odd prime s not dividing v a1 a2, the Euler factor is 1-1/(s-1)^2. By compatibility, s dividing v a1 a2 divides exactly one of a1,a2,v. At such a prime the factor is 1+1/(s-1), a correction of (s-1)/(s-2) relative to baseline. Thus the infinite sum equals
    2 C2 prod_{s|v a1 a2} (s-1)/(s-2).
Uniform tail: write squarefree q as product of its prime factors in 2v a1 a2 and a coprime residual m. The former product is <=2V³, and the sum of its absolute coefficient weights is O_{a,b}(1) because sum_{s in P}1/s is bounded. If q>M then m>M/(2V³), and the absolute residual tail is O((M/V³)^-1/2)=O(V^-5), by convergence of sum_m mu²(m) sqrt(m)/phi(m)². This also bounds the total absolute coefficients. It proves the uniform weighted prefix formula
    sum_{H_big<p<=t} log p sum_{n=dQ1,n+2up=eQ2 in I}
                             log Q1 log Q2
      = [2 C2 (t-H_big) prod_{s|v a1 a2}(s-1)/(s-2)
                     + O_{a,b}(H_big V^-2)] Xg/(de).
Here we removed nonprime powers from the two Lambda sums: for each p the number of possibilities with a prime-power core on either side is O(sqrt(X) log X), the weights are O(L²), and Xg/(de)>=X/V², so the relative error after the p sum is X^-1/2+o(1). Partial summation with weight 1/(p log p), using uniformity in t and S_big as order 1/log H_big, proves (24.7).

## 5. Extend to every label up to X^.2: a complete valuation law, not just the prime marginals
For compatible d,e<=D without requiring d,e<=V, the same CRT upper sieve as in section 2 gives
    K_u(d,e) <<_{a,b} (X S_big/L_*²) g/(de)
               <= C_{a,b} (X S_big/L_*²) w_u(d,e).      (24.8)
Here determinant after reducing g is 2(u/g)p, slopes are coprime, free interval length >=constant X^.6 (since shift 2u p is X^o(1) and slab length X). Variable singular factors belong to P or to p, hence uniformly bounded; quotient primes >=X^.8. Incompatible cells remain zero. No relative asymptotic claimed per heavy label.

There is an EXACT normalization of the matrix w_u on all P-smooth d,e (untruncated). For each s in P put i=v_s(d), j=v_s(e), t=v_s(u). Compatibility permits precisely i=j=k<t, i=j=t, or min(i,j)=t<max(i,j). At that prime the unnormalized local weight is
    (s-1)/(s-2) * s^-k     if i=j=k<t,
    s^-t                   if i=j=t,
    (s-1)/(s-2) * s^-k     if min(i,j)=t<max(i,j)=k,
    0                      otherwise.
Its total sum equals s/(s-2), independently of t: sum the geometric progression in k<t, the central term, and two tails k>t. Thus Z_P=sum_{d,e} w_u(d,e)=prod_{s in P} s/(s-2)=O_{a,b}(1), and Pi_u(d,e)=w_u/Z_P is a probability law. Dividing the local weight by s/(s-2) gives exactly
    (1-1/s) s^-k          if i=j=k<t,
    (1-2/s) s^-t          if i=j=t,
    (1-1/s) s^-k          if min(i,j)=t<max(i,j)=k.
These are precisely the probabilities of the two valuations of an integer chosen uniformly s-adically and its translate by any integer of s-valuation t. Distinct s are independent in this reference measure. The one-site exponent marginal is the geometric law Pr(i=k)=(1-1/s)s^-k, independent of u. This is a consequence of the explicit local singular series, not a new hypothesis of independence for actual prime cores.

Use the marginal Rankin bound with theta=1/(b log L) to get
    Pi_u(d>V or e>V) <<_{a,b} exp(-c_b (log L)²).
Indeed E d^theta=prod_{s in P}(1-1/s)/(1-s^(-1+theta))=O_{a,b}(1), and V^-theta=exp(-(log L)²/b); same for e. Combine (24.7) summed over light cells, (24.8) on heavy actual cells, and the reference tail. Uniformly for EVERY P-smooth u<=V, extending K by zero for d>D or e>D,
    sum_{d,e} |K_u(d,e) - (2 C2 X S_big/L_*²) w_u(d,e)|
       <<_{a,b} (X S_big/L_*²) exp(-c_b (log L)²).      (24.9)
The O(V^-2) error sums to O(V^-2 Z_P); it does not multiply the number of cells. Normalizing by total K mass gives total variation from Pi_u of O_{a,b}(exp(-c_b (log L)²)). This gives the joint law of the entire two smooth-part labels for arbitrary growing label counts, any bounded X-dependent test of the pair, and all low-prime valuation patterns, under the averaged separated prime shift. All errors are smaller than every fixed inverse log power. We use log-prime-core weights in K to retain that precision; a direct replacement of weights by 1 would incur a larger relative error, so no super-logarithmic unweighted statement made.

Example: the event u|n (with n represented by the lift) corresponds to d and e both divisible by u, since cores exceed all P-primes and shift divisible by u. Its reference probability is 1/u. The equal-label event d=e=u has reference probability 1/(u Z_P). For any fixed K_0 and u<=L^K_0, dividing the total variation error by 1/u still gives super-log precision in the conditional law given u|n. In particular the expected joint prime-core match on this pin has the calibrated relative size; (24.7) directly gives K_u(u,u)=(2 C2+O(V^-2)) X S_big/(u L_*²) for u<=V. This can be used with arbitrary low-prime CRT valuation tests, not only single p conditions. It proves the de-pinning comparison for shifts with a much larger independent averaged prime component, not the fixed gap 2 obtained after dividing out ALL of a same-band shift. Even d=e=u leaves gap 2p between the cores, not gap 2. The calculation cannot be applied to (24.5) by equating the large shift prime p with a cofactor; if a_j becomes comparable to H_big, the quotient short interval h/a_j is no longer >=1 and the estimates used in the proof break down. This distinguishes a genuinely established relative two-site law from the still missing same-band law.

## 6. Finite verification, scope, and continuation
[multiplicative-lift-phase-audit.mjs](multiplicative-lift-phase-audit.mjs), final commit 1850bf9952abfdf477c9d0a3545c87635007348b, blob a192f6397fd373224a6189c4cbe59694fc051567, exact committed readback. Run node research/grh-prime-leaves/multiplicative-lift-phase-audit.mjs. Executed final source in chat ECMAScript runtime, not Node or Lean. Finite X=200000,600000,1200000, P=[5,7,11,13], [7,11,13,17,19], [11,13,17,19,23], D=1000,2000,3000. 2,000,003 exact core parity gate checks and independent prime-value product reconstructions; 182,294 supported pairs, 79,691 true matching labels (7,533 pins,72,158 offpin; multiplicities across shifts), 828 false square-ratio pins and 6,837 false square-ratio offpins checked. 384 exhaustive binary sign assignments across 14 multiplier cases,192,384 signed two-mode gate evaluations,14 signed transfer/independent true-diagonal identities. General J=2,3,5 filter: 20,088 exponent-vector comparisons,1,071,360 exact phase assignments; 15,795 local nonzero-residue triple cases verifying singular factors. 500 exact local valuation cells,200 geometric marginal checks,20 normalizations. Separate finite X=120000,P=[5,7,11],H_big=101,u=1,5,25,35,D=150,20 large shift primes,11 cofactor labels:9,680 CRT matrix cell reconstructions including6,520 incompatible cases,271,494 actual pair incidences verified against independent CRT prime tests. These finite sizes do not satisfy the asymptotic scale separation chosen in section 4; they verify exact arithmetic and local factors, NOT convergence of (24.7)-(24.9), GRH, or Elliott. All checks passed. No Lean verification.
The most useful new exact target is (24.4)-(24.6) with only two real multiplicative functions and a single mask shared across all shifts. The genuinely evaluated joint law (24.9) settles a separate well-separated regime, including relative small divisibility pins; it cannot be extrapolated to the same-band pin. Need a new estimate specifically bridging that missing scale, or a different proof strategy. In particular additional Chowla/Elliott assumptions have not given the required moving-function relative estimate; do not treat it as authorized. Consider using the other hypotheses in a substantially different actual dynamical or analytic route if this relative pin route continues to fail. No changes to main/unconditional branches.
