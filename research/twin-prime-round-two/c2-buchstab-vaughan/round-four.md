# C2 第四巡 — 共通 W の合同類分布・Vaughan 高積への縮約

2026-12-03 JST。第三巡と同じ担当枝、開始 HEAD 02d43a4d0a0eadf178ab379a40158cbb2ce38673。第四巡固定指示 a5eee93fdb04d6f6ef48e12a4c184eb1e56d6cb2。新規解析は無条件の紙上導出。五仮定を追加・強化していない。条件付き双子素数無限性は未達。

## 0. 入力
- [第四巡 README](https://github.com/tara-sooo/A166944-Lean/blob/a5eee93fdb04d6f6ef48e12a4c184eb1e56d6cb2/research/twin-prime-round-four/README.md), [derivations §1 (A)–(C')](https://github.com/tara-sooo/A166944-Lean/blob/a5eee93fdb04d6f6ef48e12a4c184eb1e56d6cb2/research/twin-prime-round-four/derivations.md).
- [V-III §2 V3.1–2](https://github.com/tara-sooo/A166944-Lean/blob/0e14ba9a1454eed4f3c7287509e543ca9bcfb929/research/twin-prime-round-three-V-audit/README.md), [V-II §1–2](https://github.com/tara-sooo/A166944-Lean/blob/46fcce1d0e15fb03d2aa618b9beb7668557b6229/research/twin-prime-round-two-V-audit/README.md): signed marked main, weighted BV, product BV, actual partial intervals.
- [U1-III](https://github.com/tara-sooo/A166944-Lean/blob/26315e0de188cccb9a492325a18f75866962d941/research/u1-signed-divisor-dispersion/round-three.md): all-divisor finite differences and fixed-factor product BV. [C1-III](https://github.com/tara-sooo/A166944-Lean/blob/c1a68fd64b6145802bd7b13b399ce810c4385462/research/twin-prime-c1-factorable/round-three.md): weighted semiprime upper and rational b3 bound.
- [C2-III](round-three.md) low removal on actual prime partner with fixed short D, and prior [C2-II](README.md) Vaughan. [Third synthesis §1](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/derivations.md): unconditional Type I and full residual identity.
No new external literature search; use published results via the pinned project derivations (ordinary BV, product BV, PNT, fundamental lemma and classical Mertens estimate). No reproof of all general inputs, Lean or independent analytic peer review.

## 1. Real population and one common weight

I=(X,2X], m=n+2, L=log X, U=S X/L², S=twin singular series. theta=1/4, beta=6/25, alpha=3/11, D=X^theta (real cutoff), z=X^beta. Restrict weights to odd m in I+2, extend by zero outside. A_D includes mu²(m); s(m)=number of distinct prime divisors <=z. Define
    f(m)=(1-s(m))A_D(m)/L,
    b(m)=1_{m=qr sf,q<r,z<q<=X^alpha} log min(q,D)/L,
    h(m)=1_{sf m, P^-(m)>X^alpha, Omega(m) in {1,3}},
    w(m)=f(m)-b(m)-h(m).
All are weights on actual integers, not independence predictions. For all sufficiently large X, m with min>X^alpha has at most three factors, A_D=log D, s=0. On low semiprime min<=z the one mark makes f=0, on the narrow remaining semiprime strip f=b. For low sf Omega>=3, f is exactly the normalized J weight. For high prime or high triple, w=1/4-1=-3/4; high semiprime w=1/4. Thus pointwise
    w = J_weight/L + w_M/2,
where w_M=1/2 on high sf semiprime, -3/2 on high prime/triple, zero elsewhere. Consequently W= (1/U) sum_{p∈I prime} w(p+2). Fourth synthesis (B):
    T/U = F/(LU) - W - Z/(LU) - B3/U.
F/(LU)=1+o(1). Sufficient W<29/50 with fixed margin on unbounded scale sequence. Note W is already normalized (not divide by U again).

## 2. NEW: marked A_D has actual half-level AP distribution, even without fixed factor count

Use Q=sqrt X exp(-sqrt L), odd r<=Q, any common interval J⊂I+2 (not r-dependent); residue m=2 mod r, odd m. Let T0<=X^eta, fixed eta<1/4, and arbitrary |b_t|<=tau(t)^a for odd t<=T0 (include t=1), fixed a. Define G(m)=A_D(m) sum_{t|m,t<=T0} b_t. Then for any fixed H,k:
    sum_{r<=Q,odd} tau(r)^k |sum_{m∈J,odd,m≡2 mod r} G(m) - b_1 |J|/phi(r)|
      = O_{H,k,a,eta}(X/L^H).                                  (IV.1)
Here |J| is its real interval length. This is an absolute-discrepancy estimate on actual unshifted signed weights, different from V3.1 which sums against a shifted prime/product sequence. In particular take b_1=1,b_t=-1 for odd primes t<=z: G=L f. No factor-count cutoff or sign truncation is used.

Proof:
1. Replace mu²(m) by sum_{l<=L^B,l²|m}mu(l). Tail supported on O(X/L^B+sqrt X) integers. Summing absolute discrepancies over r can count at most tau(m-2) divisors for each actual m; the extra tau(r)^k is <=tau(m-2)^k. Total error bounded by C L sum_tail tau(m)^{a+3}tau(m-2)^{k+1}. Cauchy and fixed divisor moments at both shifts (another Cauchy) give any fixed log saving for large B. Holds uniformly for all common subintervals J. No pointwise X^o(1) used to estimate a merely log-small tail.
2. For d<=D odd, t odd, l odd, let j=[t,l²], h=[j,d]. If (h,r)>1 there is no solution since 2 is a unit; otherwise CRT gives |J|/(2rh)+O(1) for odd m in the residue. Weighted total rounding <= X^{1/2+theta+eta+eps} L^C=o(X/L^H) (choose eps<1/4-eta). This uses each r,d,t,l once; b_t and tau(r)^k at most X^eps with eps suitably apportioned. At r=1 same formula, oddness accounted by factor 2.
3. For each (j,2r)=1 normalize d main by j. Its Dirichlet series for Re(s)>0 is
    sum_{d odd,(d,r)=1} mu(d) j/[j,d] d^-s
      = H_{j,r}(s)/zeta(1+s),
    H_{j,r}(s)=prod_{p|2r}(1-p^(-1-s))^-1
               prod_{p|j}(1-p^-s)/(1-p^(-1-s)).
All other Euler factors cancel exactly. H(0)=0 for j>1, H_{1,r}(0)=2r/phi(r). Coefficient norms for H=sum h_i i^-s:
    sum |h_i| <= C0^{omega(jr)+1},
    sum |h_i| i^rho <= C0^{omega(jr)+1} j^rho, rho=1/4.
At p|2r, geometric series moment <=(1-p^{rho-1})^-1, at p|j numerator gives factor 1+p^rho; bounds uniform. In particular no polynomial r^rho cost is needed. Convolve with U_*(v)=sum_{i<=v}mu(i)/i log(v/i), bounded for v>=1, zero below 1, U_*(v)=1+O_A(log(2v)^-A) from classical Mertens. Split convolution index at X^((eta+theta)/2). Since j<=X^eta L^(2B), normalized log-cutoff d sum equals H(0)+O_A(C0^{omega(jr)+1} L^-A)+O(C0^{omega(jr)+1} X^-c) for a fixed c>0 (absorb L^(2B)). This uses weighted norm only on tail and the unweighted norm on head.
4. Multiply by |J|/(2rj), sum over l,t,r, using j>=t, omega(jr)<=omega(t)+omega(l)+omega(r), and reciprocal divisor moments. With tau(r)^k and |b_t| all coefficient sums excluding |J| are polylog, so both errors are O_H(X/L^H). The only nonzero H(0) is j=1, i.e. t=l=1, giving exactly b_1 |J|/phi(r). This proves IV.1. At theta=1/4, beta=.24, the slack for G=L f is .01; no beyond-half weighted distribution claimed for generic shifted coefficients.

For b,h, ordinary BV and V product BV (fixed 2 or 3 prime factors), fixed positive factor lower bound, give the same discrepancy bound relative to their actual unshifted mass N_b(J),N_h(J). b's bounded nonnegative log weight depends only on min factor; express by partial summation of its factor-band cutoffs, uniform common product interval and factor cutoffs in the V proof; or fix mesh with arbitrarily small log-power widths and absorb boundary error by divisor moments. Divisor weights in r follow Cauchy as V-II. Thus for w:
    sum_{r<=Q,odd} tau(r)^k |sum_{m∈J,m≡2 mod r} w(m) - N_w(J)/phi(r)|=O_H(X/L^H).  (IV.2)
For w the main is an ACTUAL signed mass. All claims also hold separately for f,b,h. Signed mass of f on J is |J|/L+O_H(X/L^H) by r=1 of IV.1. In particular on I+2,
    N_w=( -j_Z-J3+o(1)) X/L,
    j_Z = int_beta^alpha min(t,theta) dt/[t(1-t)]
         = log((1-beta)/(1-theta))+theta log((alpha/(1-alpha))/(theta/(1-theta)))
         = .0426909856641...,
    J3=.0762014466502..., J_W=-.1188924323144....
N_h=(1+J3+o(1))X/L by PNT and ordered triple integral. N_b=(j_Z+o(1))X/L; j_Z is unshifted density, NOT C1 upper bound for shifted prime Z. The finite log powers and variable endpoint are kept in IV.1–2, not replaced by limiting coefficients.

## 3. NEW: the two Vaughan divisors' product can be restricted above half-level

Take Y=floor X^u, V0=floor X^v, 0<v<u, u+v<1/2 (e.g. u=.2,v=.1). For n in I, Vaughan
    I1(n)=sum_{d|n,d<=Y}mu(d) log(n/d),
    I2(n)=-sum_{dc|n,d<=Y,c<=V0}mu(d)Lambda(c),
    II(n)=sum_{dc|n,d>Y,c>V0}mu(d)Lambda(c),
    Lambda=I1+I2+II.
Use actual prime indicator Lambda(n)/log n, subtract prime powers: w bounded by O(tau(n+2)^2), so composite prime powers n contribute O(X^(1/2+eps))=o(X/L^H) for every fixed H (with eps<1/2). The normalized log weight 1/log n is kept through Abel summation; replacing log n by L termwise in a signed divisor weight is unnecessary.
Using IV.2, the third synthesis §1 Euler coefficient proof gives
    sum_I (I1+I2)(n) w(n+2)/log n
      = S sum_{m∈I+2} w(m)/log(m-2)+O_H(X/L^H).                (IV.3)
Same for f,b,h. Weighted BV absorbs I2 coefficients <=log r; I1 log n has common endpoint for Abel. For w, signed common partial mass of f given by IV.1, so replacing the log in its MAIN by L costs O(X/L³); b,h have nonnegative mass O(X/L). Thus IV.3 /U=J_W+o(1). No estimate of absolute shifted w needed for this step.

Split II into II_lo (dc<=Q) and II_hi (dc>Q). For lo the coefficient a_r=sum_{dc=r,d>Y,c>V0}mu(d)Lambda(c) satisfies |a_r|<=log r. By IV.2 and common partial summation its contribution equals (sum_{odd r<=Q}a_r/phi(r)) sum_m w(m)/log(m-2) plus O_H(X/L^H). The coefficient itself is O_A(L^-A) for each fixed A:
For c=ell^j odd prime power, if Q/c>Y, sum over Y<d<=Q/c, d odd:
    sum mu(d)/phi(dc)
      = [M_ell(Q/c)-M_ell(Y)
        -ell^-1(M_ell(Q/(c ell))-M_ell(Y/ell))]/phi(c).
M_ell(t)=sum_{d<=t,(d,2ell)=1}mu(d)/phi(d), zero for t<1; uniformly bounded, O_A((log(2t))^-A), uniformly ell by third synthesis §1 (classical zero-free region, absolute Euler coefficient norm). The first two args >=Y. For ell<=sqrt Y, other args >=sqrt Y. For ell>sqrt Y use uniform boundedness and ell^-1<=Y^-1/2. Therefore bracket O_A(L^-A) uniformly c; sum Lambda(c)/phi(c)≪L. This proves
    sum_I II_lo(n) w(n+2)/log n=O_H(X/L^H).                    (IV.4)
This removes an entire mixed Type II sector, not just Type I. Holds for f,b,h too, with same weight and complement. No GRH needed.

Define
    B_hi(w)=sum_{n∈I} w(n+2)/log n
              sum_{dc|n,d>Y,c>V0,dc>Q} mu(d)Lambda(c).
Then
    W= -j_Z-J3 + B_hi(w)/U + o(1).                             (IV.5)
Thus liminf B_hi(w)/U < 29/50+j_Z+J3 = .698892432314... (strict fixed margin) is sufficient. This is a high-product restriction in the LEFT Vaughan variables, not right least prime q. Keep exact main of IV.3 for shrinking margins. Since F/(LU) is already known, f's own B_hi is O_H(X/L^H): the actual prime sum of f equals S N_p/L+O_H(X/L^H) by V3.1 and mixed main, and IV.3 for f equals S/L ∫_X^2X dt/log t+O_H(X/L^H), the difference is classical PNT with arbitrary log saving. IV.4 and prime powers negligible. Consequently B_hi(w)=-B_hi(b+h)+O_H(X/L^H). No second improvement to add to this: the b+h formulation and w formulation encode exactly the same residual. This also explains why all unshifted AP rows alone do not force twin existence.

## 4. NEW: marked low least-factor removal, including the high-product residual

Let y=exp(L/(log L)^2). On min(m)<=y<z, the contribution to w is exactly f; primes and high types absent, semiprime with one mark is zero. Strengthen V3.2 to marked f at this y, and to all AP rows of IV.1:
    sum_{r<=Q,odd}tau(r)^k |sum_{m∈J,odd,m≡2 mod r,min(m)<=y} (1-s(m)) A_D(m)|
       =O_H(X/L^H).                                         (IV.6)
Proof: let omega_y count distinct primes <=y. Replace 1_{omega_y>0} by Bonferroni sum up to K=ceil(C_H log L). Difference supported on omega_y>K, bounded by 2 tau(m). By Mertens and count multiples,
    #support ≪ X (sum_{p<=y}1/p)^K/K! + y^K,
so for any chosen A it is O(X/L^A) by C_H large; y^K=X^{o(1)}. Multiply by (1+s)A_D, sum over actual AP hits with tau(r)^k as in IV.1 square-tail estimate. Cauchy and fixed divisor moments give O_H(X/L^H). The truncated product mark is t=[t0,ell], t0>1 product of <=K distinct primes<=y, ell=1 or prime<=z. Its coefficient divisor-bounded (each t0,ell divides t, coefficient +/-1), t>1 and t<=y^K z<=X^eta for any fixed eta between beta and theta eventually. Hence IV.1 gives (IV.6) with b_1=0. No assumption that full polynomial union has a bounded number of marks. The actual prime-weighted low sector is O_H(X/L^H) as well: same truncation and tail, V3.1 with this eta, residue -2. IV.3–4 for the low weight have zero main by IV.6, so its entire B_hi=O_H(X/L^H) by Vaughan and prime-power bound. We can restrict w in IV.5 to min(m)>y AND dc>Q simultaneously, with all errors O_H(X/L^H) except the original fixed-coefficient asymptotic. This is a real reduction of the joint sum. Do not transfer this superlog conclusion to fixed positive-power y.

**Fixed positive exponent low-sector variant (actual prime sum only).** Extend C2-III.1 to the extra mark s. Fix gamma>0 with theta+beta+gamma<1/2 (e.g. .005); delta>0 sufficiently small, y=X^delta<z; E(s) fundamental-lemma relative error. On min(m)>y, d|m and marked prime t|m are y-rough, t=1 or y<t<=z. Drop sf temporarily on rough set, large-square errors O(X/y+sqrt X) times divisor weights, power-small. Put e smooth <=X^gamma, sieve for primes <=y, modulus [t,d]e in ordinary BV for actual p=m-2, residue -2. Apply upper/lower fundamental lemma to positive count for each fixed d,t, take absolute error times log weight. Weighted BV handles repeated moduli by divisor powers. Total normalized error bounded by
    C(theta/delta²)(1+log(beta/delta)) E(gamma/delta).
Indeed V_P(y)≪1/(delta L), sum_{d<=D,y-rough}mu²(d)/phi(d)≪theta/delta, and sum_{y<t<=z prime}1/phi(t)≪1+log(beta/delta). For each prime mark t, sum_d |mu(d)|log(D/d)/phi([t,d]) ≤ 2L/phi(t) sum_{d<=D,y-rough}mu²(d)/phi(d). The signed main for t is
    V_P(y)/phi(t) [C_{y,t}(D)-C_{y,t}(D/t)],
where C_{y,t}(x)=sum_{d<=x,y-rough,(d,t)=1}mu(d) log(x/d)/phi(d). Odd support implicit. The unmarked t=1 term is V_P(y) C_y(D). Apply C2-III.1 Euler-norm proof with extra exclusion t. At rho_y=1/log y the coefficient norm is O(log y) uniformly for t>y, extra factor (1-t^{rho_y}/(t-1))^-1 bounded. Both signed main terms for t converge to the same value S/(1-1/(t-1)) after V_P(y) multiplication; their difference is O_H(L^-H)+O(exp(-(theta-beta)/(2delta))) because D/t>=X^(theta-beta). Unmarked term S plus similar error. Summing reciprocal t weights and subtracting from full marked F gives
    |sum_{p∈I prime, min(p+2)<=X^delta}(1-s)A_D(p+2)|/(LU)
      <= C(1+log(beta/delta))[
          exp(-(theta-beta)/(2delta))+(theta/delta²) E(gamma/delta)] + o_delta(1).   (IV.7)
For each eta>0 choose sufficiently small fixed positive delta so limsup <=eta. No numerical delta promised (E's constants not fixed). Low sector equals J_low, so W with this sector removed has error <=eta. This result keeps actual prime partner, and all marked signs. It does not claim every J_* subcohort cancels; the nonpositive subcohorts were kept during cancellation. IV.6 is the version that combines directly with high-product restriction, IV.7 a separate fixed-factor-count reduction on actual primes.

## 5. Buchstab and high-product switch; actual remaining equation

In IV.5 after IV.6, expose right unique q=P^-(m) for composite m=qk, sf, k>1, P^-(k)>q, q>y. Right prime part has m prime, no such exposure needed. On composite
    A_D(qk)=sum_{e|k}mu(e) min(log q,(log(D/e))_+),
    s(qk)=1_{q<=z}+s(k).
This is third synthesis (5) with same shift and D; right squareful weights zero. In high II we have
    qk-2=d c r, dc>Q, d>Y, c>V0, r<=2X/Q,
    (q,dc)=1.
q can be fixed for each row, k length O(X/q); with fixed d,c, k≡2 q^-1 mod dc. If q,d,c vary, this is a moving modulus. For right prime/triple/semiprime parts, do not replace q or the factors of k by arbitrary residues. For right prime part n+2 is actual prime, same d c r+2 relation. One-variable GRH could estimate a genuine prime AP with one fixed residue and unweighted other integer, or a Möbius progression on a single variable; inserting the shifted w is not allowed. Ordinary fixed affine Elliott cannot control these variable coefficients at U scale. EP/Jacobsthal do not give a relevant mixed row here.

Additional exact reduction: replace Lambda(c) in the high II by log c on true primes c>V0 at O_H(X/L^H) cost. For prime powers c=ell^j>V0,j>=2, count n divisible by c, |w| tau(n) L ≪X^eps; sum_{c>V0 power}(X/c+1)≪X V0^-1/2 L^C+sqrt X L^C by dyadic prime-power count. Strict v>0 yields power saving. Can also discard n with c²|n, c>V0, cost O((X/V0+sqrt X)X^eps). Put b0=n/c (NOT the weight b(m)); b0>Y, c<=2X/Y. Sum over d>max(Y,Q/c) with d|b0:
    K(b0,B)=sum_{d|b0,d>B}mu(d)
           =mu(rad(b0)) sum_{r0|rad(b0), r0<rad(b0)/B}mu(r0),
    B=max(Y,Q/c).
This complement identity is valid also when b0 not sf (only squarefree divisors contribute); r0 distinct from r=n/(dc) if b0 has powers. Consequently high sum can be written
    sum_{V0<c<=2X/Y,c prime} log c
       sum_{b0>Y,X<cb0<=2X} [w(cb0+2) 1_{P^-(cb0+2)>y}/log(cb0)]
          mu(rad b0) sum_{r0|rad b0,r0<rad b0/max(Y,Q/c)}mu(r0).
Optionally restrict (c,b0)=1 after the preceding power-small exclusion. This is a single true prime variable and a sign on the complementary integer, on the actual shift. No fixed-form correlation with that prime weight has been obtained. The high-product condition restricts the original r length to O(sqrt X exp(sqrt L)), and b0>Y prevents trivial prime n. This is the new unresolved mixed residual. For the exact same statistic one may use -B_hi(b+h), as in §3, rather than carrying f; no double counting.

## 6. LP after the new rows; no complete parity certificate

All scalars are normalized by U (F,Z,J by LU). C1 a0=(7/2)log(23/21), a1=10/3, b3 the actual integral upper ≈.25151506, b2≈3.40699, z_hi=integral of 2 min(t,theta)/(h_C1(t)t(1-t)) from beta to alpha; z_hi<=45/272. T,B2,B3,Z nonnegative, A=T+B2+B3, M=B2/2-3(T+B3)/2, W=J+M/2, F=1 in limiting LP. Equality (B) imposes T=1-W-Z-B3. IV.3–4,6 fix known main and low terms, IV.5 fixes B_hi/U=W+j_Z+J3; no independent upper bound on B_hi yet.
For T=0, scalar feasible W range has inf 1-z_hi-b3 and sup 1 (take B3=Z=0,A=a0 for sup, take B3=b3,Z=z_hi,A=a0 for inf; A>=B3 and B2 upper valid, Chen lower respected). Using conservative rational upper b3<=252142114228588/10^15, inf >=.58241670930. For B_hi/U this translates to [1-z_hi-b3+j_Z+J3, 1+j_Z+J3]. The sufficient threshold .69889243 remains below the permitted interval, no contradiction from the zero low rows alone. Equivalently maximum success margin 1-W-Z-B3 under T=0 is exactly zero.
Explicit rational scalar solution, denominator 1600:
    T=0, B2=132, B3=380, A=512, M=-504,
    Z=160, J=1312, W=1060, F=1600.
Thus M=-.315, W=.6625, J=.82, Z=.1, and all equalities and C1 lower/upper constraints hold. For B3 bound, b3>=144/605>.2375 by AM–GM and h_C1<=5/8 (third C2); a0<.32, Chen lower a0-b3<.0825. For Z upper z_hi>=2(theta)(alpha-beta)/[(5/8)(1/4)]? min(t,theta)>=beta, t(1-t)<=1/4, h<=5/8, hence z_hi>=2 beta (alpha-beta)/((5/8)(1/4)) >.1 (strict rational inequality). B_hi variable has required real value .6625+j_Z+J3, low rows zero. For (C') choose J_*=J and discarded rows zero in scalar relaxation; no arithmetic realization asserted. This is a finite scalar LP counterexample, not an extension to every marked actual-integer row or the old full pair hybrid. In particular no claim that the earlier hybrid satisfies IV.1–7 on actual pair labels, or that these relaxed solutions are counterexamples to the five assumptions. Exact integral endpoints, not displayed decimals, determine the thresholds.

## 7. Verification / next work
- round-four-audit.mjs and round-four-audit.json: dependency-free Node entry point, same function executed in V8; Node CLI itself not run. X=2^14,2^16,2^18, exact integer root comparisons for factor cutoffs, real D=X^1/4 log weights. 172,032 odd integer rows pointwise w identity, 74,946 nonzero-weight Vaughan decompositions with low/high product split, 330,496 integer checks of rad complement. Prime-power correction, high-c prime/power split, actual W and budget, low marked J=F and rational LP. Log identities use numerical tolerance, complement uses integers. At X=2^18 Q=512 (finite sqrt X setting, not asymptotic Q), Type I/U=-.51763983, low II/U=.05036764, high II/U=-.07751764, W=-.54459214, prime-power correction/U=-.00019769. Finite values are not evidence of a proven asymptotic threshold. The exact rational LP assertions check algebra, analytic coefficient comparisons are given in §6. New Lean and independent analytic review not done.
- Resume at the high-product sum §5 with dc>Q, true prime c, right min>exp(L/(log L)^2) (or equivalently -B_hi(b+h)). Need a real upper bound <(.6988924323...-eta)U along unbounded scales. For fixed positive-power right min instead use IV.7 and carry eta; cannot silently impose both fixed-power deletion and high-II precision. A partial bound must account for the remaining high-product complement and sign. Low-product and marked low-domain contributions already accounted for; no new peripheral moment without true-shift constraint. GRH only one-variable; no uniform moving Elliott, no prime-conditioned Chowla, no extra assumption. Conditional proof remains open.
