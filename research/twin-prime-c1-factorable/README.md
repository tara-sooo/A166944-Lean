# C1 independent research II — factorable-weight distribution after switching

2026-12-03 JST. Base 6e108eb75966d99fed1cb3fdb35b0db1675f64a6 (parent redesign); independent branch, not an update to C1's earlier branch. Paper derivation using published distribution/sieve inputs, exact finite audit. No conditional proof of twin primes, Lean formalization, or priority claim.

## 1. First deliverable on the original population

I=(X,2X], L=log X, alpha=3/11, z=X^alpha, Y=(2X+2)/z². U=S2 X/L², S2=2 product_{l>2}(1-1/(l-1)^2). A counts p prime in I with n=p+2 squarefree and P^-(n)>z. Let T,B2,B3 count n having 1,2,3 prime factors. For large X, z^4>2X+2 and z²>sqrt(2X+2); all three factors of a triple are marks <sqrt n, and all <=Y. Thus
T=A-M1+2B3=A-B2-B3, M1=B2+3B3, M2=3B3.
A triple q<r<s occurs once in B3, three times in M2. No both-composite family is added to these quantities.

Notation for limiting upper/lower coefficients in units U (all numerical values below are quadrature approximations; exact integral definitions in §3):
a0=(7/2)log(23/21)=.318401223720, a1=10/3=3.333333333333;
b2=3.406992644871; b3=.251515062067; box b3=.040808100919.
The previous C1 half-level bounds were B2/U<=3.923317012047, B3/U<=.304805786600, box<=.049680945111. The new upper bounds use a published fixed-residue weighted convolution estimate, not an additional conjecture. All asymptotic inequalities here have an o(1) error, or equivalently are liminf/limsup statements.
A/U>=a0-o(1), A/U<=a1+o(1), B2/U<=b2+o(1), B3/U<=b3+o(1); B3 lower remains zero.
M1/U<=b2+3b3+o(1)=4.161537831071+o(1).
Also, M1=A-T+2B3<=A+2B3, giving M1/U<=a1+2b3+o(1)=3.836363457466+o(1).
Hence independent formula (6) gives T/U>=a0-b2-3b3-o(1)=-3.843136607351-o(1), or with the improved M1 upper, -3.517962233746-o(1).
Cancel the two copies of B3 first: T/U>=a0-b2-b3-o(1)=-3.340106483218-o(1), improved from -3.9097215749 in the previous C1. Since B2+B3<=A<= (a1+o(1))U, the joint budget is at least a0-a1-o(1)=-3.014932109613-o(1). The latter is a trivial consequence of T>=0 and the upper bound for A, not an independent advance on prime detection. Actual T>=0 is stronger than all negative certificates. These deficits measure only the chosen inequalities, not the difficulty or completion percentage of the conjecture.

A positive collateral result: T+B2=A-B3 >= (.066886161654-o(1))U. This improves the earlier explicit .0135954371 coefficient (not claimed to improve best Chen estimates). A rational check independent of quadrature is given below.

## 2. Factorable-weight convolution after switching

Primary input: Alexandru Pascadi, On the exponents of distribution of primes and smooth numbers, arXiv:2505.00653v2 (2025-06-29), Proposition 4.4, Definition 4.3, printed pp.20–21, inequalities (4.15). Inspected PDF text and page images 2026-12-03; https://arxiv.org/pdf/2505.00653v2 . This is a bilinear convolution theorem, not merely its prime-only corollary. For MN asymp X, 1-bounded alpha_n,beta_m, alpha supported on P^-(n)>=X^(1/(log log X)^3) and satisfying the stated Siegel–Walfisz condition, with 1-bounded weights in q_i~Q_i, (q_i,a)=1, the weighted discrepancy for mn≡a mod q1q2q3 versus 1_(mn,q)=1/phi(q) is O_{eps,A,a}(X/L^A) if
 Q1<=N/X^eps, N² Q2 Q3²<=X^(1-15eps), N² Q2^5 Q3²<=X^(2-40eps).
The fixed residue in our application is a=2, and all sieve moduli are odd. No spectral conjecture is added.

For any well-factorable component of level D=X^theta, choose Q1=N X^(-delta), Q2=D/Q1, Q3=1 (third sequence supported only at 1). Decompose the first two factors dyadically; upper scale bounds with harmless constants are sufficient and are absorbed in strict exponent slack. If N~X^t, then with delta and eps sufficiently small the three inequalities follow from
 theta<min(1-t,(2+3t)/5)=:h(t).
Indeed the two nontrivial left exponents are theta+t+delta and 5theta-3t+5delta. Q2>=1 in the ranges used (at t=1/2 use half-level limiting estimate, or use a fixed small boundary strip and then let its width vanish). This is a two-factor specialization of the triple convolution estimate, so only ordinary well-factorability is required. It works for either sign of the Iwaniec linear sieve weights, not just upper weights. Use the standard well-factorable linear sieve formulation as in Pascadi §5 Def 5.1 and the cited Iwaniec sieve (Friedlander–Iwaniec, Opera de Cribro, Ch.12.7); at each fixed sieve approximation tolerance, the remainder weights are finite sums of well-factorable components, with constants depending on that tolerance. Fixed small-prime factors in the sieve decomposition are accounted for by the same formulation; no arbitrary restriction on a well-factorable sequence is asserted. Restricting to odd moduli is legitimate: q odd iff both factors odd. The extra factor with support {1} meets the convolution hypotheses.

For n a prime indicator on an interval N<n<=N', N'<=2N, SW uniformly with the coprimality condition (n,d)=1 follows from PNT in AP for q<=log^B N, and trivial count N/q+1 for larger q (choose B for desired logarithmic savings; phi(q) lower bound); at most omega(d) primes are excluded. The error is within tau(d)^O(1) N/log^A N. GRH can alternatively give SW. Support is rough enough for every fixed positive t here. For triples choose any one of q,r,s as n, the product of the other two as m; beta_m is the indicator of the two primes in their prescribed ranges and order (unique factorization, so bounded by 1). For semiprimes choose one prime n and the other m. The theorem does not need beta to be prime or SW.

For precise localization, partition each prime coordinate by relative mesh 1+L^-2. There are O(L^3) intervals per coordinate and at most O(L^9) rectangular tuple boxes. Each box fixes prime coordinate intervals; combine the two remaining prime variables into beta_m and partition its support dyadically if necessary. For upper bounds take boxes meeting the target, for lower bounds take boxes inside it. Boundary excess is o(X/L) in the unshifted product count, by PNT and reciprocal-prime sums (product endpoints shift by O(X/L²), and exponent boundaries by O(L^-3); ordered-coordinate boundaries have zero exponent measure). For lower bounds retain only interior boxes with disjoint prime intervals so factors are distinct and each tuple is counted once. Instead of claiming prime boundary error o(U) from unshifted count, use the half-level upper sieve of §4 on boundary regions of arbitrarily small fixed exponent width, and a product endpoint of small relative width, or simply use the inner and outer box mass in the separate lower and upper sieve estimates. The theorem applies to arbitrary subinterval prime indicators and arbitrary bounded beta; each rectangular box has product scale asymp X. A fixed exponent slack suffices uniformly over boxes. Sum the weighted remainders O_A(X/L^A) after increasing A to absorb mesh and dyadic counts; let the sieve tolerance and exponent slack tend to zero after X→∞. This is a signed weighted distribution estimate, not a claim that the sum of absolute AP errors at level X^h is small.

Principal term (mn,d)=1 can be replaced with total tuple count N_R: tuples divisible by a prime ell|d, ell>=z/(1+o(1)), number O(X/ell) by unique factorization with bounded multiplicity. Summing with 1/phi(d) over d<=D, weighted by bounded divisor powers if needed, gives O(X L^C /z)=o(X/L^A) for any fixed A (using the standard divisor-weight Euler-product bound for the reciprocal phi sums). Same for all mesh boxes by multiplying by log powers. This justifies density g(d)=1/phi(d) on odd squarefree sieve moduli. In the lower sieve we count candidates p=n-2 free of odd primes <=z; all p are odd. Repeated prime factors of p in the z-rough set cost O(X/z+sqrt X)=o(U), since ordered n is unique.

Source control: Pascadi Thm 1.3(ii) gives exponent 3/5-eps for the upper linear weights on primes themselves (printed p.2). BFI 4/7-eps for both signs of well-factorable weights is quoted in Pascadi §5.2 and Maynard arXiv:2006.07088 Thm A. For A lower use standard Iwaniec lower linear sieve at that level (same fixed residue -2 as parent C1); for upper use Pascadi Thm 1.3(ii). One must not use the prime-only theorem directly on a prime product. Proposition 4.4 is what permits the transfer in §2. The exploratory Yang 2026 preprint on convolution estimates is not used (the fetched text and PDF screenshots represented different revisions; also the stated unweighted l-variable estimate alone would not justify a prime indicator). No independent reproof of the dispersion theorem or linear sieve is claimed.

## 3. Coefficients and genuine improvement

For ordered exponent variables alpha<t<u<v=1-t-u, the unshifted triple mass is (J_R+o(1)) X/L with J_R=integral_R dt du/(t u v). The full region is alpha<=t<=1/3, t<=u<=(1-t)/2. The box is .29<=t<=.32, t<=u<=.32. Semiprime small factor t is in [alpha,1/2], mass element dt/(t(1-t)).
Choose h3(t,u)=max(h(t),h(u),h(v)), since any of the three primes is an admissible n for Proposition 4.4. The counting order q<r<s is not changed by this analytical choice; each box assigned exactly once. For semiprimes the smaller factor is at least as good as its complement, hence use h(t). In particular this avoids tying the convolution estimate to the smallest factor for all triples. The smallest exponent alone gives h>=31/55 on triples, and the largest factor in the requested box has exponent .36–.42, h>=.58. On any fixed interior box there is strict slack beyond 1/2.

Upper linear sieve with level X^theta and cutoff v0=X^(theta/2) has s_sieve=2 and local product (S2 e^-gamma+o(1))/log v0. Every actual prime p=n-2 in I survives, yielding 2/theta times the unshifted exponent mass in units U. Thus
 b2 = integral_alpha^(1/2) 2 dt/[h(t)t(1-t)] = 3.406992644871...,
 b3_R = integral_R 2 dt du/[h3(t,u)t u v].
 b3_full = .251515062067..., b3_box = .040808100919....
The precise constants are integrals, decimals approximate. The comparison with earlier half-level 4J_R gives a saving .0532907245 U on full triple region, .0088728442 U on box; the B2 saving is .5163243672 U. No positive lower bound on actual prime-p triples has been inferred from these upper bounds.

The A lower from BFI is a0=(2/(4/7))log((4/7)/alpha-1), A upper from level 3/5 is a1=2/(3/5) because the upper linear sieve at z has s=(3/5)/alpha=11/5 in [1,3]. Both subtract or dominate nonsquarefree exceptions; they use the original actual p-prime sequence. In the rational sign audit, J3<=76997324069/10^12 by monotone 100-strip upper rectangles and log((1+w)/(1-w))<=2(w+w³/(3(1-w²))). h3>=31/55, so b3<=(110/31)J3 and a0>=7/22. Their difference is strictly positive by integer arithmetic in audit.mjs. This certifies a positive T+B2 bound independently of numerical quadrature. It is not a twin-prime bound.

## 4. Same-unit GRH error and actual-prime covariance

For q<r<s in R, fix qr and count actual p≡-2 mod qr. Ignoring the additional primality of s, the direct sum of the GRH AP error O(sqrt X L^C) is O(X^1.14 L^C) in the requested box; globally qr=O(X^(2/3)) gives O(X^(7/6)L^C). Switching to s (largest) makes s=O(X^.42) in the box, globally O(X^(5/11)); sum O(X^.92 L^C), globally O(X^(21/22)L^C), both o(U). In U units these are respectively O(X^.14 L^C), O(X^(-.08)L^C), O(X^(1/6)L^C), O(X^(-1/22)L^C) with log powers absorbed.

For the exact model take W the product of primes <=log log X, hW=product_{ell|W,ell>2}(ell-2), a=qr in I_s=((X+2)/s,(2X+2)/s], gcd(a,W)=1. H_s(a) detects the designated pair of distinct primes with ordering and box; a unit mod W automatically. Let rho_s=average of P0(sa-2) over all these units, P0 actual prime indicator. GRH on residue classes mod sW yields
 rho_s N_s = hW DeltaLi/[(s-1)phi(W)] + O(W sqrt X L^C),
 N_s = X phi(W)/(sW)+O(W),
 with nonreduced residues contributing zero. The error weighted by sum H_s/N_s<=1 is as above. W is polylog and W hW/phi(W)^2→S2. By PNT for the prime products,
 B_R=(J_R+o(1))U+C_R,
 C_R=sum_s sum_{a in I_s,(a,W)=1} H_s(a)(P0(sa-2)-rho_s).
This is the switched total error, not just the AP error. With §3,
 -J_R-o(1)<=C_R/U<=b3_R-J_R+o(1).
Box J=.01242023628, C_R/U in [-.01242023628,.02838786468]+o(1).
Full J=.07620144665, C_R/U in [-.07620144665,.17531361593]+o(1).
The weighted distribution theorem controls the upper side further; the lower side can still cancel all of J. A strict gain on the negative side is not yet established.

## 5. New positive lower-sieve supply and its exact contamination budget

Define R_R as the count of the same ordered distinct triple n=qrs in the original window, but with p=n-2 squarefree and P^-(p)>z. Define D_R as the subset of R_R with p composite (therefore two or three prime factors for large X). These are different counts from B_R, and never added to A or B3. Exactly B_R=R_R-D_R, since all p-prime cases belong to R_R. Apply the lower linear sieve with the *same* well-factorable convolution estimate, but cutoff z and level X^theta. Here theta can approach h3 and h3>=31/55>2alpha. Since 2<theta/alpha<3, the lower sieve function is 2e^gamma log(theta/alpha-1)/(theta/alpha). Thus
 R_R/U >= c_R-o(1), c_R=integral_R [2 log(h3/alpha-1)/h3] dt du/(t u v).
Numerically c_box=.008491177640..., c_full=.050085569008....
Both strictly positive without numerical integration because h3>=31/55>2alpha and R has positive exponent area. All square exceptions removed as §2. This is a lower bound for rough p, *not* for prime p. For real primes,
 B_R/U >= max(0,c_R-D_R/U-o(1)).
Thus it suffices on the fixed box to upper-bound the exact both-composite contamination D_box/U below .00849117764 with a fixed margin. On full region the threshold is .05008556901. The only upper bound produced here for D_R is the corresponding R_R upper bound <=b3_R+o(1), insufficient for positivity. The earlier both-composite family cannot serve as a lower-bound contribution; in this formulation it would only be relevant to the quantity subtracted, and its counting domain must be checked.

This lower-sieve derivation is a new explicit region-wise input for C1, but the residual p composite upper bound is not assumed. If one raises the cutoff all the way to sqrt(2X) to force p prime, theta/log_X(sqrt(2X))<2 and the lower sieve function vanishes. The original prime condition is not lost from the final count B_R.

## 6. Signed one-mark complements

Let M_Y=M_{1,<=Y}, S=S_{mu,<=Y}, and B2Y count two-factor n with smaller factor <=Y. On A each prime n has no marks, each two-factor n has one mark (if <=Y) with mu(n/q)=-1, each triple n has three marks <=Y, all with mu(n/q)=+1. Exactly
 M_Y=B2Y+3B3, S=-B2Y+3B3, M_Y+S=6B3,
 T=A-M1+(M_Y+S)/3.
Equivalently in the actual p-prime sum over q prime z<q<=Y, a>q, qa-2 in I, gcd(a,q)=1, a squarefree z-rough, sign mu(a) distinguishes a prime from two primes. Replace largest-factor rho_s in §4 by rho_q. The summed GRH AP error O(X^(21/22)L^C)=o(U) and the centered prime-conditioned errors remain. Model J2Y=log(20/9); model S/U=3J3-J2Y=-.56990335627... (not zero). From §3, b2Y=integral_alpha^(5/11) 2/[h(t)t(1-t)]dt=2.709016197951...
 -b2Y-o(1)<=S/U<=3b3+o(1)=.754545186200+o(1).
This improves earlier bounds [-3.194030785,.914417360]. But the joint M_Y+S=6B3 cancels semiprimes exactly, so individual signed improvements are not a new positive B3 lower bound. For the whole-population parity statistic J=sum_{A} mu(n)=B2-T-B3, 2T=A-J-2B3. The new upper b3 and lower a0 give the explicit sufficient threshold J/U < a0-2b3=-.184628900413... with a fixed margin (previous threshold -.2912103495). Two-point ordinary Chowla/Elliott for fixed affine forms do not give this sparse prime-conditioned estimate. No strengthened hypothesis is used.

Cross-link to analytic.md: for 1<D<z, G_D(a)=mu(a)L_{a/D}(a), equal to -log(a/D) if a prime, log D if a product of two primes. Exactly over marked pairs,
 sum P0(qa-2)G_D(a) = log D M_Y - sum_{marked,a prime} P0(qa-2)log a.
The prime-conditioned second term remains. This is a valid cross-use of the signed divisor identity, not a proof of cancellation. EP for adjacent integer largest factors and Jacobsthal are not used to assert prime-conditioned distributions.

## 7. Verification and continuation

Node audit.mjs reproduces quadratures, the rational positive-margin certificate, and exact finite identities with SPF and independent one-mark enumeration at X=2^16,2^18,2^20. audit.json is executed output. It also checks R_R-D_R=B_R for full and box counts, with real primes. At X=2^20, R_full=909,D_full=466,B3=443; R_box=132,D_box=70,Bbox=62. At X=2^16 box R=2,D=2,B=0: positivity of rough supply does not imply real prime supply. Finite data do not establish asymptotic inequalities.

Prior C1 result: https://github.com/tara-sooo/A166944-Lean/blob/7d7e258385d7083bfea692fa627a1652341e68f5/research/twin-prime-c1-switching/README.md. Parent definitions/constraints: https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/chen.md and analytic.md at same commit; independent V audit read from Context. All conclusions above follow from stated standard sieve and published convolution estimate, and GRH only for the direct/switch AP comparison. Other four authorized hypotheses not strengthened or used for the estimates. Next: try a genuine upper bound for the exact D_R below c_R, or the parity threshold on actual prime population; even a positive B_R lower alone does not establish T>0. More efficient moduli distribution by itself has not removed parity. No claim of proving B3>0 or T>0.
