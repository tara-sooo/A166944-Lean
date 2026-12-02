# C1 independent research — switched prime products and signed complements
2026-12-02 JST. Base 6e108eb75966d99fed1cb3fdb35b0db1675f64a6, independent branch. Paper derivation plus executable finite audit; no Lean formalization or literature novelty claim. Assumptions: Dirichlet GRH only in the switched estimates below; the other four authorized hypotheses are not strengthened or needed for these partial results. Conditional twin-prime proof not completed.

## 1. Fixed population and the first deliverable

Use I=(X,2X], L=log X, alpha=3/11, z=X^alpha, Y=(2X+2)/z², and U=S2 X/L², where S2=2 product_{l>2}(1-1/(l-1)^2). A counts p prime in I, n=p+2 squarefree, P^-(n)>z. For sufficiently large X, n has 1,2,3 factors; denote their counts by T,B2,B3. Three factors are always ordered q<r<s and one n is counted once. Since every product of two exceeds z²>sqrt(2X+2), all three factors are marks <sqrt n. Thus A=T+B2+B3, M1=B2+3B3, M2=3B3, T=A-M1+2B3=A-B2-B3. No both-sides-composite population is added.

Put
\[
J_2=\int_\alpha^{1/2}\frac{dt}{t(1-t)}=\log(8/3),\quad
J_3=\int_\alpha^{1/3}\int_t^{(1-t)/2}\frac{du\,dt}{tu(1-t-u)}
=\int_\alpha^{1/3}\frac{\log((1-2t)/t)}{t(1-t)}dt .
\]
Let J_box use t from .29 to .32 and u from t to .32. These are ordered regions; no 3! or extra mark factors. The derivation below yields the following asymptotic liminf/limsup coefficients, all in U:
- A_lo = a0=(7/2) log(23/21) = .318401223720...
- B2_hi=4J2=3.923317012047...
- B3_hi=4J3=.304805786601...; box B3_hi=4J_box=.049680945111...
- M1_hi=4(J2+3J3)=4.837734371850..., independently upper bounding both types.
- B3_lo=0, including the box: no positive lower coefficient for actual p-prime triples is established.

Separate substitution in (6) gives T/U >= a0-4(J2+3J3)-o(1) = -4.51933314813-o(1). Coupled substitution cancels the same B3 first, giving T/U >= a0-4(J2+J3)-o(1) = -3.90972157493-o(1). These deficits are those of this particular certificate, not negative actual counts or a distance-to-proof metric. A nonnegative trivial bound on T is available. Additional improvement must exceed the corresponding deficit for a fixed positive margin. In the coupled formula improving only the B3 lower bound does not suffice; one must improve the B2+B3 upper bound relative to A, or establish a favorable coupled discrepancy.

A positive collateral result is
\[
A-B_3=T+B_2\ \ge (a_0-4J_3-o(1))U
=(.013595437119\ldots-o(1))U.
\]
This is an explicit Chen-type candidate lower bound via BFI plus GRH product-sieving, not a twin-prime lower bound and not claimed to improve the best existing Chen theorem. The sign is certified rationally by audit.mjs: J3<=76997324069/10^12, a0>=7/22, hence a0-4J3>.01019. The decimals in this note are quadrature approximations, not exact constants.

## 2. Direct vs switched GRH error: real prime p is retained

Let P0(x)=1 if x is a prime, zero otherwise. On the requested positive-width box R, q,r in [X^.29,X^.32], q<r<s, p=qrs-2 in I, s in ((X+2)/(qr),(2X+2)/(qr)] and exponent in [.36,.42]+O(1/L). For the full region s<=Y=O(X^(5/11)), s>(X+2)^(1/3), qr<=O(X^(2/3)). GRH gives the usual uniform unweighted prime AP remainder O(sqrt X L^C). Direct summation over qr in R costs O(X^1.14 L^C); over the full region O(X^(7/6) L^C), using the trivial bound on distinct products. This is already before resolving s primality.

For a comparison with the same candidate and singular-series unit, use W=product of primes <=log log X (or a fixed W and then W→infinity); W=L^{O(1)}, W includes 2 and all factors q,r,s exceed it. For switched fixed s let I_s=((X+2)/s,(2X+2)/s], U_s={a in I_s : gcd(a,W)=1}, N_s=|U_s|. Let H_s(a)=1 exactly when a=qr with q<r<s primes, prescribed box or full region, q,r>z. It is zero outside U_s. Define
\[
\rho_s=N_s^{-1}\sum_{a\in U_s}P_0(sa-2),\qquad
C_R=\sum_s\sum_{a\in U_s}H_s(a)(P_0(sa-2)-\rho_s).
\]
The exact count is B_R=sum_s rho_s sum H_s + C_R. In particular the correlation is not removed by the change of modulus. For each s and unit b mod W, p=sa-2 belongs to a class mod sW. For odd l|W exactly l-2 of its l-1 unit classes allow p prime; for l=2 the unique class does. Nonreduced classes contribute zero for p>X>W. Let h_W=product_{l|W,l>2}(l-2). Then
\[
N_s=X\phi(W)/(sW)+O(W),\qquad
\rho_s N_s=h_W\Delta\operatorname{Li}/((s-1)\phi(W))+O(W\sqrt X L^C).
\]
Thus rho_s's main term is (s/(s-1)) S_W DeltaLi/X, where S_W=W h_W/phi(W)^2 -> S2. Weighted error in B_R is at most the displayed absolute error, since sum H_s/N_s<=1; the denominator endpoint error is O(W) per s (or smaller). Total switched AP remainder is O(X^.92 L^C) in the box and O(X^(21/22) L^C) globally. It is o(U) in both cases. PNT for prime products (§3) gives sum H_s=(J_R+o(1))X/L. Consequently
\[
B_R=(J_R+o(1))U+C_R.
\]
Exactly the same construction with fixed qr and H=1_{s prime} (and ordering) has direct AP error O(X^1.14 L^C), or O(X^(7/6)L^C) globally, and the same predicted constant. Direct GRH's absolute-sum estimate divided by U is O(X^.14 L^C) vs switched O(X^(-.08)L^C); globally O(X^(1/6)L^C) vs O(X^(-1/22)L^C), with log powers absorbed. These are estimates of errors, not actual measured errors.

The switched total error includes C_R. The new switched product sieve below proves 0<=B_R<=(4J_R+o(1))U, and hence
\[
-J_R-o(1)\le C_R/U\le 3J_R+o(1).
\]
In the box these bounds are -.012420236278 and +.037260708833; globally -.076201446650 and +.228604339951. Thus the total error after switching is O(U), not o(U); its lower side can consume the entire positive model term. A strict improvement C_R/U >= -J_R+eta on a nonempty region would give B_R>=eta U there. This is the remaining prime-conditioned correlation, not an authorized hypothesis. The total error from the switched sieve's AP distribution is separately controlled below.

## 3. A switched upper bound by GRH on products (all exponent regions)

Let k=2 or 3. Count ordered distinct primes x_1<...<x_k all >z with n=product x_i in (X+2,2X+2], with optional fixed exponent restrictions R. This is an unshifted product multiset, not the target count until the primality of n-2 is imposed. Standard PNT and partial summation give its cardinality (J_{k,R}+o(1)) X/L, where
\[
J_{k,R}=\int_{\mathcal R}\frac{dt_1\cdots dt_{k-1}}{t_1\cdots t_k},\qquad t_k=1-\sum_{i<k}t_i .
\]
One way to justify the constant: fix the first k-1 primes in their logarithmic ranges and count the final prime in the product interval. Away from ordering/cutoff boundaries, the count is (1+o(1)) X/(x_1...x_{k-1}t_k L); reciprocal prime sums converge to dt_i/t_i. Boundary strips of exponent thickness eta have O(eta) integral mass since every t_i>=alpha; let eta→0. A multiplicative mesh of ratio 1+L^-2 gives the same PNT asymptotic for the union of boxes meeting the exact region, using the uniform classical PNT on such relative intervals. Product endpoints expand by O(X/L²), ordering and exponent endpoints by O(L^-3), and the resulting product tuple count differs by o(X/L). This cover consists of disjoint boxes (in tuple space), includes all original tuples and uses at most L^{O(1)} boxes. It may include repeated or misordered factors on boundary boxes, but those do not affect the leading constant; multiplicities remain <=k!.

Sieve the shifted multiset n-2 for primes with an upper linear sieve, using only odd squarefree moduli d<=D=X^(1/2)/L^B. On each rectangular box with endpoint lengths scales Q_i, product Q_i=O(X), apply character orthogonality to n≡2 mod d (2 is a unit). For every nonprincipal character modulo d the GRH prime sum estimate is
\[
|\sum_{p\in (a_i,b_i]}\chi(p)|\ll \sqrt{Q_i}\log^C(dX).
\]
This follows by partial summation from the GRH explicit formula for primitive characters; omitting prime powers and primes dividing the modulus costs at most the same bound for imprimitive characters. Therefore the product of k such sums is O(sqrt X L^{C'}), independently of the distribution of Q_i. The average over characters contributes no factor phi(d), as the orthogonality normalization cancels it. Sum over boxes and d, giving O(D sqrt X L^{C''}) = O_A(X/L^A) for B sufficiently large. This is the actual switched sieve distribution error, on a sequence of genuine prime products, not a one-variable approximation to the primes in the original qr progression.

Principal term: let N be the count of all covered tuples. It is N/phi(d) except for tuples with a factor dividing d. For l|d, l>=z/(1+o(1)), fixing this factor leaves at most O_k(X/l) tuples (bounded factorization multiplicity). Using sum_{d<=D,l|d}1/phi(d) << (log D)/(l-1), the summed correction is
\[
\ll_k XL\sum_{l\ge z/(1+o(1))} l^{-2}\ll XL/z=o(X/L^A).
\]
Thus total absolute remainder for g(d)=1/phi(d) on odd squarefree d is O_A(X/L^A). This proof does not assume EH, GEH, a mean over increasing Elliott shifts, or a conjecture on products of prime indicators.

Use linear-sieve upper cutoff v=sqrt D, s_sieve=2, F(2)=e^gamma. Mertens gives product_{2<l<v}(1-1/(l-1))=(S2 e^-gamma+o(1))/log v. Every actual prime n-2 in I survives this sieve. With N=(J+o(1))X/L and log v~L/4,
\[
B_{k,R}\le (4J_{k,R}+o(1))U .
\]
This upper bound has the true p prime condition: composites only appear in an upper bounding sum. Replacing the upper sieve by a lower sieve cannot give a prime lower bound: to ensure p prime one must sift up to sqrt(2X), and then s_sieve≈1, where f=0. A lower bound at smaller v counts rough p, not primes. This is the remaining lower-bound obstacle.

For a comparison with the classical fixed-qr two-form Selberg upper sieve, fix q,r. For s in the interval of length N0=X/(qr) the forms s, qr s-2 have 2 roots modulo odd l not dividing qr, 1 at 2. Use Selberg weights supported on d<=R0=sqrt(N0)/L^B, so R0<q,r throughout the triple region. The dimension-two Selberg sum is G(R0)~(log R0)^2/(2 S2), from the Euler product after removing zeta(s+1)^2 (local root count as stated); elementary divisor-bounded remainder O(R0² L^{O(1)}) from interval endpoints is negligible uniformly with B sufficiently large. The upper bound is (8S2+o(1))N0/log²N0. Summing gives upper coefficient
\[
K_R=8\iint_R\frac{dt\,du}{tu(1-t-u)^2}.
\]
For the box K=.254955984143..., versus 4J=.049680945111..., a saving of .205275039032 U on a fixed positive-width region. The full ordered region has K=1.593442871005... versus 4J=.304805786601.... For the full region using the entire N0 interval even at s=r is valid as an upper bound; exponent boundary thickening is negligible. This is a genuine upper-coefficient improvement and yields a better bound on the switched covariance; it does not turn into a positive B3 lower coefficient.

## 4. An explicit A lower bound (unconditional)

Use the *lower* well-factorable version of the linear sieve, not a general distribution assumption beyond half level. Theorem 2.10 of Lichtman, A modification of the linear sieve, and the count of twin primes, Algebra & Number Theory 19 (2025), p.9, states both signs with well-factorable remainders at the given sieve level; Theorem 2.2, p.6, states the BFI 4/7 theorem for well-factorable weights and fixed residue a. Verified both statements in the publisher PDF including page images on 2026-12-02:
https://msp.org/ant/2025/19-1/ant-v19-n1-p01-p.pdf (PDF page indices 7,10).
Theorem 2.10 cites Friedlander–Iwaniec 2010 Thm 12.20; Theorem 2.2 cites Bombieri–Friedlander–Iwaniec 1986 Thm 10. The newer 7/12 or 10/17 general sieve-weight results for upper weights are NOT assumed for the lower weight. Maynard arXiv:2006.07088 Thm 1.2 explicitly concerns upper weights.

Apply to the real sequence p+2 with p prime in (X,2X], odd sieve primes, residue -2. For theta<4/7, D=X^theta, each well-factorable remainder is o(X/L^A) by BFI at both endpoints X and 2X; the finite number of component weights depends on the fixed sieve approximation parameter. One can use those weights with the odd support, as the fixed residue theorem sums (d,2)=1. Main mass is pi(2X)-pi(X)~X/L. Density g(l)=1/(l-1) for odd l. The linear sieve lower function f(s)=2e^gamma log(s-1)/s for 2<s<3. Thus for theta>2alpha,
\[
 A/U\ \ge \frac2\theta\log(\theta/\alpha-1)-o(1)
\]
in the liminf sense: first fix theta and a small sieve approximation parameter, take X→infinity, then let the parameter→0 and theta↑4/7. The subtraction of repeated-prime-square n costs O(X/z+sqrt X)=o(U), and the cutoff endpoint p+2 divisible by z if z happens to be a prime costs O(X/z)=o(U). Consequently liminf A/U >= (7/2)log(23/21)=a0.

Combine this with the switched full triple upper bound §3 to obtain the explicit A-B3 positive margin in §1. This is a derivation of a Chen-type bound with only the allowed GRH input and already proved unconditional sieve results. No sharper general lower-sieve level is assumed.

## 5. One-mark signed complement: independent proof and GRH accounting

Let M_Y=M_{1,<=Y} and S=S_{mu,<=Y}, with marks q prime, q|n, q<sqrt n, q<=Y in the same squarefree population. For n prime there is no mark. For n two primes q<r, the only mark is q if q<=Y and mu(n/q)=-1. For n three primes each factor <=Y and <sqrt n, all three marks have mu(n/q)=+1. Write B2Y for semiprimes with small factor <=Y. Exactly,
\[
M_Y=B_{2Y}+3B_3,\qquad S=-B_{2Y}+3B_3,\qquad M_Y+S=6B_3,
\]
so T=A-M1+(M_Y+S)/3. This applies to sufficiently large X with z^4>2X+2 and z²>sqrt(2X+2), as in the parent plan. All three-factor marks count three, each ordered triple once. Semiprimes with q>Y make zero contribution to the paired sum.

Switch to q and a=n/q: q∈(z,Y], a>q, q a-2∈I prime, a squarefree z-rough, (a,q)=1. The two allowed types of a are prime or product of two distinct primes. On this exact set the sign is respectively -1 or +1. With U_q, rho_q as in §2 (replace s by q) let H_q^± indicate the a of each type, ignoring p primality only in H, not in the actual sum. Both signed and unsigned sums decompose exactly into rho_q times the counts and the corresponding centered prime correlation. The sum of AP errors is O(X^(21/22)L^C)=o(U), since all q<=Y. No same-side pair modulus above half-level is used in this model. The model constants are
\[
J_{2Y}=\int_\alpha^{5/11}\frac{dt}{t(1-t)}=\log(20/9),
\quad M_Y/U=J_{2Y}+3J_3+C_M/U+o(1),\quad
S/U=3J_3-J_{2Y}+C_\mu/U+o(1).
\]
The signed model constant is -.56990335628..., not zero. From §3 applied to semiprime subregions and ordered triples,
\[
 -4J_{2Y}-o(1)\le S/U\le 12J_3+o(1),\qquad
 0\le M_Y+S\le (24J_3+o(1))U .
\]
Numerical S bounds: -3.19403078487 and +.91441735980. Centered signed error C_mu/U is between -3J2Y-3J3 and J2Y+9J3, up to o(1). Combined centered error C_M+C_mu=6 C_full+o(U), where C_full is the §2 largest-factor centered correlation. This follows by subtracting the model constants from the exact count identity; the finite-X centers need not be identical. A strictly better lower bound than -6J3 U for the paired error is equivalent to a positive B3 coefficient. The one-mark formulation removes the large-modulus AP error, not the covariance. Truncation reduces the negative semiprime bound in S alone by 4 log((8/3)/(20/9)) U = 4 log(6/5) U, but M_Y also loses the same tail; it is not a net gain for T.

Cross-use of analytic.md: for squarefree rough a and 1<D<z, A_D(a)=log D. The exact identity P(a)=A_D(a)-G_D(a) therefore gives
\[
 \sum_{q,a\ {\rm marked}} P_0(qa-2)G_D(a)=
 (\log D)M_Y-\sum_{q,a\ {\rm marked},\ a\ prime}P_0(qa-2)\log a .
\]
For a prime, G_D(a)=-log(a/D); for a=rs with r,s>z, G_D(a)=log D, since both factors occur in L_{a/D}(a) and a itself does not (D>1). This connects exactly to the parent signed divisor formulation, but its second term is the prime-conditioned semiprime sum, not an unconditional one-point prime average. Also mu(a)=-mu(n) on the marked population. Ordinary fixed-affine two-point Elliott does not yield o(U) for this growing-q prime-restricted average; fixed-shift Chowla gives neither prime detection nor this scale. Erdős–Pomerance and Jacobsthal likewise have no direct prime-conditioned estimate here. No additional hypotheses have been inserted.

## 6. Continuation targets

The two useful levels of error now have separate units and bounds. On the box the direct AP absolute sum grows relative to U, switched AP error tends to zero, and the switched covariance is bounded in [-J,3J] U by the product sieve. On the full region the same covariance bound and a positive A-B3 certificate survive. Next try a true one-sided estimate on the covariance (or a weighted sieve for A-B2-B3 which directly shares the prime-product remainder), not just distribution of unrestricted a. An estimate for the p-prime density on H_s or H_q that excludes a complete deficit is the precise target. For a full proof a coupled budget must be positive after including all types and endpoint errors, not merely the box. Do not count M2 as B3 or import both-sides-composite families. A better lower bound for the Chen population can be substituted, but a T lower bound still requires comparison against B2.

Reproduction: node audit.mjs, standard Node only. audit.json is the executed output. It checks exact cutoff inequalities using integer powers (finite X=2^16,2^18,2^20), independent SPF factorizations, one-mark enumeration with p prime, and largest-factor enumeration. It also calculates integral coefficients by quadrature and a rational sign certificate for the positive Chen margin. The sign certificate uses that g(t)=log((1-2t)/t)/(t(1-t)) is decreasing on [3/11,1/3]; use 100 left rectangles and log((1+w)/(1-w))<=2(w+w³/[3(1-w²)]) with w=(1-3t)/(1-t), round each rational rectangle upward at 10^-12. a0>=7/22 follows from log((1+w)/(1-w))>=2w with w=1/22. Finite tests do not validate the asymptotic analytic arguments.

Parent pinned sources:
- https://github.com/tara-sooo/A166944-Lean/blob/6e108eb75966d99fed1cb3fdb35b0db1675f64a6/research/twin-prime-proof-redesign/chen.md — definitions, (5),(6), authorized five assumptions.
- same commit analytic.md — exact squarefree signed divisor identity, §1, and residual §3.
- same commit README.md — research plan.
- https://github.com/tara-sooo/ChatGPT-Context/blob/main/context/projects/ai-math-lean--proof-strategy-audit.md — independent audit and scope; read 2026-12-02.
