# C2 第五巡 — 小さい相補因子の全 Möbius 集約と大法の実相関の消去

2026-12-04 JST。継続枝開始 HEAD 7a0d17e222b29da9e05bc52cacd9f8d754b25cef。第五巡の実素数右端の主経路に従う。今回の新しい評価は無条件。条件付き双子素数無限性は未達。

## 0. 固定入力、向き、目標

- [第五巡計画](https://github.com/tara-sooo/A166944-Lean/blob/2e4cf772b6374f38c686e184c6d18830b3ba826f/research/twin-prime-round-five/README.md), [論証 §1 (1)–(5)](https://github.com/tara-sooo/A166944-Lean/blob/2e4cf772b6374f38c686e184c6d18830b3ba826f/research/twin-prime-round-five/derivations.md).
- [C2-IV](round-four.md) の (IV.3–4)（半水準までの Type II 消去と共通端点）、[U1-III](https://github.com/tara-sooo/A166944-Lean/blob/26315e0de188cccb9a492325a18f75866962d941/research/u1-signed-divisor-dispersion/round-three.md) の同一整数上の符号集約、第四巡成果の統合表。[C1-III](https://github.com/tara-sooo/A166944-Lean/blob/c1a68fd64b6145802bd7b13b399ce810c4385462/research/twin-prime-c1-factorable/round-three.md) と [V-II](https://github.com/tara-sooo/A166944-Lean/blob/46fcce1d0e15fb03d2aa618b9beb7668557b6229/research/twin-prime-round-two-V-audit/README.md) の prime-product density/upper sieve を既存の帯の費用にのみ使う。
- [第三巡 §1](https://github.com/tara-sooo/A166944-Lean/blob/748dbf1840d5905837550f075e3246d077936ba0/research/twin-prime-round-three/derivations.md) の Mertens 型和 M(t)=Σ_{a<=t,odd} μ(a)/φ(a) の任意固定逆対数冪評価と、Σ μ(a)log a/φ(a)→−S。
- 外部文献の新規検索なし。Maynard の三条件と既存の除去誤差は第五巡固定論証の入力。新しい Maynard 適用や原定理の再証明を主張しない。五仮定の強化なし。

I=(X,2X], L=log X, S=twin singular series, U=S X/L², Y=floor X^(1/5), V0=floor X^(1/20), Q=sqrt X exp(-sqrt L).
Right p'=n+2 prime. Set
  P_X=Σ_{p'∈I+2 prime} 1/log(p'-2),
  E_k=Σ_{p'∈I+2 prime, p'≡2 mod k}1/log(p'-2) − P_X/φ(k),
  a_k=−μ(k) Σ_{ell|k prime,V0<ell<k/Y}log ell
on odd squarefree composite k. All other coefficient errors previously removed, O_A(X/L^A). Let G_rho be fifth synthesis (3), gap B=(2X/3,X]. Existing remainder D sums a_k E_k over Q<k<=2X, odd sf composite, k∉G_rho∪B. Then T=S P_X+D+O_A(X/L^A).
Old terminal cell C0: k=qr∈(X,2X], .30<log q/L<=.31, q<r prime. D0=Σ_C0 a_k E_k, D0/U>=−.17−o(1) by synthesis (5). D_* = D−D0, sufficient limsup D_*/U>−.83. We leave C0 unchanged, no duplication of C1's work.

## 1. NEW full divisor-family cancellation on the same actual n, including all complementary multipliers

Fix 0<epsilon<1/20 (e.g. 1/100). Let b be any odd squarefree integer with at least two prime factors, every prime factor >Y, and X^(1−epsilon)<=b<=X. For this b take **all** odd squarefree a<=2X/b with k=ab not in B; call this set of moduli F_b. These are actual moduli in D_* for sufficiently large X:
- a<=2X^epsilon<V0, so gcd(a,b)=1. The entire b part is uniquely determined by the prime factors >Y of k. Different b families disjoint.
- k>=b>Q. Any s1,s2 satisfying (3) have 7(s1+s2)<=12s1+7s2<=4−rho, so k<=X^((4−rho)/7); no k in F_b can be in G_rho.
- k composite, odd and sf. No gap k. If k>X then a>1 since b<=X, so at least three prime factors; consequently no overlap with old C0.
- For any prime ell|a, ell<=V0, ineligible. Every prime ell|b exceeds V0 and ab/ell>Y because b has another factor >Y. Hence exact coefficient
      a_{ab}=−μ(a)μ(b) log b.                                   (V.1)
No asymptotic replacement of log ell or of a_k.

For any actual n∈I, odd, divisible by b, write n=b r' with r'>1, odd, r'<=2X/b. Summing over the moduli k from F_b dividing n gives
    Σ_{a|r', a sf} a_{ab}=−μ(b) log b Σ_{a|r'} μ(a)=0.           (V.2)
Indeed every such k is allowed: k<=n<=2X; if it belonged to B, n=k times an odd integer could not be in I. Every a|r' is small and coprime to b; nonsquarefree a contribute zero. This keeps each actual p'=n+2 prime and 1/log n unchanged. In particular it also works if r' is not sf. It is the full family, NOT a fixed r' term or a sum of upper sieve bounds. The actual prime-weighted sum over F_b is identically zero. No use of Chowla/Elliott or a transfer between sparse and dense means.

The centered part is not zero. Define for real t>=0 (M(t)=0 if t<1)
    M(t)=Σ_{a<=t,odd} μ(a)/φ(a),
    C(x)=M(2/x)−M(1/x)+M(2/(3x)), 0<x<=1.
The removed gap B corresponds to 2/(3x)<a<=1/x. With x=b/X, (V.1) and φ(ab)=φ(a)φ(b) give exact identity
    D(F_b)=P_X μ(b) log b/φ(b) C(b/X).                         (V.3)
All endpoints use the actual inequalities (a real x); no restored subpart of the deleted gap is secretly counted. C includes the gap subtraction, which is essential. This gives an evaluated contribution for any set of b in the specified range. It can be of either sign.

## 2. NEW large collection of moduli removed at arbitrary inverse-log precision

Fix κ∈(0,1), e.g. κ=1/2. Take all b from §1 with
    X^(1−epsilon)<=b<= X exp(−L^κ).
For these b, all three M arguments in C(b/X) have log ≫ L^κ. The uniform classical bound M(t)≪_A (log(2t))^−A from third synthesis §1 therefore gives C≪_H L^−H for every fixed H. Summing (V.3) and using
    Σ_{b<=X} log b/φ(b) ≪ L²,   P_X≪X/L²
gives
    D_poly := Σ_{b in this range} D(F_b)=O_H(X/L^H).           (V.4)
This evaluates all these actual high-modulus families, without a factorability condition (3). For example epsilon=.01, b exponent between .99 and 1−L^(-1/2), a<=2X^.01. The actual correlation has canceled pointwise, not estimated by a conjectured mean. This includes polynomial-growing r', not just a fixed small r'. It does not delete individual moduli of F_b independently. It leaves families with intermediate primes between the small-a and large-b scales, or core b below X^(1−epsilon), or terminal b>X.

## 3. NEW positive fixed-width cost recovery, with exact rational certificate

Choose b=qr, distinct primes Y<q<r, with 2X/51<b<=X. These b have μ(b)=+1. Keep only b/X in intervals where C(b/X)>0. Let
    I_+ = ∫_{2/51}^1 max(C(x),0) dx/x.
Let D_pos be the sum of their F_b; disjoint from D_poly for large X, since D_poly ends at X exp(−L^κ), and from C0 by §1. Every positive family has actual prime contribution zero. For any fixed 0<l<r<=1 the ordered semiprime density gives
    Σ_{lX<b<=rX, b=qr, Y<q<r} log b/φ(b)
      → J2 log(r/l),  J2=∫_{1/5}^{1/2} dt/[t(1−t)]=log4.      (V.5)
Proof: φ(b)=b(1+O(X^−1/5)), log b=L+O(1). Fix q with log q/L=t strictly between .2 and .5, use PNT/partial summation of primes r∈(lX/q,rX/q] (the letter r at interval endpoint denotes a fixed real endpoint), giving reciprocal mass (log(r/l)+o(1))/((1−t)L). Sum over q by reciprocal-prime partial summation. The narrow exponent strip near .5 (ordering boundary) is bounded using the same positive reciprocal sum with q restricted to that strip; fixed widths then tend to zero. The lower endpoint q>Y changes no limiting mass. No shifted prime distribution or conjectural pair density used. Fixed isolated endpoints of b/X have o(1) effect. P_X/U→1/S, so
    D_pos/U → g = (log4/S) I_+.                               (V.6)

Certificate: C is a rational step function on [2/51,1]; split at 2/a, 1/a, 2/(3a) for odd 1<=a<=51. On each open cell (l,r) calculate C exactly at the midpoint. For positive cells use log(r/l)>=2(r−l)/(r+l). The dependency-free integer-rational audit finds 21 positive cells and
    I_+ >= 62256364957258798363/83899936519579580400.
With log4>=112/81 (first two terms of 4 atanh(1/3)) and S<=3/2 (factor at prime 3),
    g >= 124512729914517596726/182032897984444982475
      = .68401223786... > 17/25=.68.                           (V.7)
All comparisons are exact BigInt rational. The quadrature-free exact expression uses finite logs, I_+≈.7487501944079211, g≈.7861619283929424 if S≈1.32032363169. These decimals are not the proof.
For orientation: on x∈(2/5,2/3] the allowed a are 1,3 only, C=1−1/2=1/2. The only multiplier for k=b is 3 and for k=3b is 1, so actual p'=3b+2 has opposite coefficients, exactly cancels. This single cell gives (log4/(2S))log(5/3)>0. Other cells require all eligible multipliers, not merely 1 and 3.

**New sufficient condition with complete budget.** Define D_new=D_*−D_poly−D_pos, i.e. subtract entire disjoint families from the actual previous remainder. Then
    T/U = 1 + D0/U + g + D_new/U + o(1).
Using D0/U>=−.17−o(1) and g>.68,
    limsup D_new/U > −151/100=−1.51
implies T≫U on an unbounded sequence.                             (V.8)
The exact threshold using (5) and (V.6) is −1+(4−log2/S)log(217/207)−g. The normalized lower bound has a certified positive contribution on this sector. Because the remainder changed, the number −1.51 is NOT a relaxation of −.83 for the SAME statistic. This is a real evaluation/shortening of the original sum, not a proof of a larger total lower bound without a bound on the new complement. The positive contribution comes from center subtraction, not from supplying twins or genuine prime correlations. The actual multipliers were not replaced by a model.

## 4. Optional complete smooth-small-cofactor family removal, alternative to §2–3

The same cancellation allows a somewhat cleaner alternative if all cores b<=X in §1 are removed, including negative center cells. This is an alternative, not an additional gain to (V.8). For each fixed factor count j=2,3,4, define J_j at cutoff 1/5 by ordered simplex density as U1-III §3. j>=5 impossible except a vanishing endpoint: five primes >Y have product >X since >X^.2, and b<=X. Thus
    Σ_{all b in §1, Omega(b)=j} D(F_b)/U
      → (−1)^j (J_j/S) ∫_0^1 C(x) dx/x.                      (V.9)
Uniform tail justification: on a dyadic B<b<=2B with B>=X^(1−epsilon)/2, prime factors >Y, largest factor chosen once, PNT upper bound for its reciprocal sum on its dyadic range is O(1/L), and reciprocal sums for remaining fixed number of primes in (Y,2X] are O(1). Therefore Σ log b/φ(b)≪_j1 uniformly on such intervals. For C(x) use |C(x)|≪_A(log(2/x))^−A. The tails in x→0 are summably bounded by dyadic j-index inverse powers uniformly in X; first fix the lower x endpoint then send it to zero. On every fixed finite x range use (V.5) extended to the fixed ordered j-factor simplex (U1-III §3). At fixed x only finitely many C discontinuities. No passage from a merely pointwise asymptotic to a growing interval without a tail bound.

There is an exact integral identity. From the classical Mertens estimate and the Euler-series derivative at zero,
    ∫_1^∞ M(t) dt/t
      =lim_{R→∞} Σ_{a<=R,odd} μ(a)/φ(a) log(R/a)=S.
M(t)=1 on [1,2] and zero below 1. Change variables t=1/x to get
    ∫_0^1 C(x) dx/x
     = ∫_1^∞ [M(2t)−M(t)+M(2t/3)] dt/t
     =(S−log2)−S+S=S−log2.                                   (V.10)
Each integral is absolutely convergent by the arbitrary inverse-log bound. Consequently **all** §1 families can be removed at once with known net coefficient
    g_all=(1−log2/S)(J2−J3+J4).                              (V.11)
Here J3 at 1/5 is about .40609163349 (not J3 at 3/11), J4 defined by simplex integral. For all semiprime cores alone the coefficient is log4(1−log2/S)≈.65851368313. Removing triples and quadruples changes this, with alternating signs. The exact integrals suffice; no numerical claim for J4 needed. The old C0 is still disjoint. If all §1 families are removed and D_full denotes remaining D_*, the sufficient threshold is −.83−g_all (strict margin). This alternative removes more moduli (including the negative cells) and has a shorter structural description. Do NOT add g_all to g from §3. In particular g_all is smaller than the positive-only contribution in the relevant cases, so the conservative numerical threshold (V.8) pertains only to the selected positive cells and polynomial families.

## 5. Remaining scalar feasibility and conditional inputs

The newly known rows are exact D_poly=0 at U scale and D_pos=g (or alternative D_all=g_all). For old terminal cell D0/U=c0−B0 where c0=(log2/S)log(217/207)>0 and 0<=B0<=4 log(217/207). The T=0 equation gives
    D_new/U = −1−g−c0+B0.
Thus the permitted scalar interval is [−1−g−c0, −1−g+(4−log2/S)log(217/207)]. Its upper endpoint remains strictly below the conservative success threshold −1.51 by (V.7) and old strict .17 bound. Example B0=c0, D0=0, D_new/U=−1−g, satisfies all these constraints with T=0. The previous round-four rational Chen/common-W allocation T=0, B2/U=33/400, B3/U=95/400, A/U=.32, M/U=−.315, Z/(LU)=.1, J/(LU)=.82, W=.6625 is on the opposite orientation and is not contradicted by these new rows: they fix only an aggregate contribution and leave D_new free. It is not proved that all marked distribution constraints admit one such joint arithmetic model. This is a scalar feasibility example, not a counterexample to the five assumptions. There is no independent lower bound on D_new yet.

Where the proof stops: if a prime of the intermediate scale enters a, eligibility ell<k/Y can change with a, so coefficient is not constant times μ(a); if b itself falls below X^(1−epsilon), a can grow past V0; if b>X, n=b (r'=1) remains and Σ μ(a)=1. Dropping one allowed divisor family member also breaks (V.2), e.g. on x∈(2/5,2/3] deleting a=3 leaves the nonzero real p'=3b+2 term. The actual shifted-prime sum on these complements remains. The exact expression in §1 uses all multiples on the same actual n; ordinary Chowla/Elliott are not used and their o(X) does not give an o(U) estimate for the complement. GRH is unnecessary for the new result and an individual GRH prime AP bound does not sum over arbitrary k>X^.5 with a saving; EP/Jacobsthal not applied. No new conditional assumption.

## 6. Verification and resume

[round-five-audit.mjs](round-five-audit.mjs) and [round-five-audit.json](round-five-audit.json). Dependency-free JS; same function executed in V8 (Node CLI itself not run). X=2^20, finite cutoffs Y=64,V0=53 and R=51, chosen so a<=51<V0 and large core primes >Y. These are finite algebra test parameters, not the asymptotic X^.2 and X^.05. Enumerated 54,787 sf cores (54,352 semiprime, 435 triple or more), 116,671 moduli with exact coefficient prime-log exponents, 163,330 actual modulus/multiplier rows and 25,674 actual prime rows. For 74,000 actual n=br' rows, exact integer cancellation per n, max residual exponent zero. All prime condition evaluations retained. Actual absolute weighted mass before cancellation ≈21783.9766, net numerical sum 6.66e−16 (integer identity exactly zero). Gap skipped 37,561; no repeated moduli across cores. 21 positive rational cells, certificate (V.7) verified by exact integer arithmetic. Finite centerSelected/U≈.35861, not the limiting .78616 (different finite cutoffs and scale). Analytic limits are paper derivation, not inferred from finite tests. No new Lean formalization or independent analytic peer review.

Resume: use (V.8) or the structurally cleaner alternative (V.11) with the same D_* definition and disjoint families. Study first the actual complement where the eligible-prime sum changes on a divisor move: expose one intermediate prime ℓ and compare a↔ℓa, keep the entire threshold-crossing band k/Y<ℓ or d>Y, rather than estimating separate terminal counts. In particular all covered families (small cofactor, at least two large primes, b<=X) need not be re-evaluated. For the next round, choose which of the two alternative family removals to adopt before accumulating any new savings. Remaining conditional twin proof open; no claim that a local cancellation by itself gives a positive total twin count.
