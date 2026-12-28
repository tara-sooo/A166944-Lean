# R44: a positive cyclic signed comparator on the full real parity carrier

This is the consequence of joining the R43 full-carrier **relative omission** estimate to the R44 shift +3 **positive prime extraction**. This is a paper-level result using the analytic inputs of the official #011 and its companion as in their proofs; those external results have not been independently rebuilt as formal Lean theorems here. The modifications and their local hypotheses have been audited separately. No twin-prime lower bound follows without the remaining actual-versus-model comparison.

## 1. Fix the genuinely shared carrier

Use exactly the A(u)Psi(u/x) of official [#011 §04](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/04-weights.tex), including all its ordinary labelled slots, group factor W_1, and true odd group-factor parity. Let X_A=sum_u A(u)Psi(u/x), so X_A asy x H_Q H_P/L, L=log x. Let
\[
 p=2u+1,\qquad N=p+2=2u+3.
\]
Use the original R26 cyclic modulus M sufficiently large fixed prime, m=M-1, a primitive class a mod M excluding 2,3. Q=6M. Select **only** N≡1 mod6 and N≡a mod M. Then both p,N are units at Q, and u is a reduced class modulo Q (already odd, u≡2 mod3, u≡(a-3)/2 mod M). Write C={q>3 prime:q≡a mod M}, F_C(N) for its complete-support indicator, I(N) for the exact C-prime rough gate up to X^rho, where X=2x and
\[
 B=e^{\sqrt m},\quad \rho=(1+B^{-1})/(m+1),\quad
 \theta_m=(1+O(e^{-\sqrt m}))/(m+1).
\]
Use the R26 signed lower polynomial P_X(N)≤I(N), absolute coefficients ≤1, with pin support X^{theta_m+o(1)}. Its actual positive omission expansion has the same height. On the fixed class F_C(N)I(N) equals **exact** true-prime indicator of N. Indeed a primitive class forces Ω(N)≡1 mod m, and X^{rho(m+1)}>2X+2 for sufficiently large X. A composite in this class with all its primes above X^rho is impossible. The harmless fixed endpoint conventions from u support (p∈[2x+1,4x+1]) can be absorbed in the large-x margin and smooth support.

Let w=L^c be the fixed log-power p-model cutoff and Lambda_w(p)=V(w)^-1 1_{P^-(p)>w}. Also allow the genuine gate J_tau(N)=1_{P^-(N)>X^tau}, for any fixed sufficiently small tau>0 compatible with the later application. It is 1 on all true N-prime atoms, and on this gate |P_X(N)|≤2^{2/tau} by R42, so F_C(N)P_X(N) with the gate is a genuinely bounded **coupled** weight.

## 2. The full weight actually has the needed positive model prime atom

The original #011 theorem concerns 2u+1 prime. We use the audited modified argument, not a silent invocation at the new shift:

1. [Shift-three fixed-residue correlation audit](shift-three-fixed-residue-correlation-audit.md) checks the original §03/companion on the actual nonzero log-power shift 3k; fixed unit product classes use pre-Cauchy character twists. It also records the finite additive gauge for more general periodic endpoint test data.
2. [Shift-three Type-II and logrough gate](shift-three-type-ii-and-logrough-gate.md) checks original §05 with mn=2eh+3, including the exact 3-unit restriction on e after enlargement. The true offdiagonal is z+3k=mh', not z+k. The unit restriction is handled by the difference of the two actual congruence/character expansions modulo 2|k| and 6|k|. Fixed log-power pins d|p=N-2 are unit-product conditions on N outside Q, and enter the same adapted Type II by factor characters with discrepancy exponent chosen after the pin budget.
3. [Fixed-class congruence model](PARITY_PLUS3_FIXED_CLASS_CONGRUENCE_MODEL.md) extends the original §06 (fixed Q, all reduced classes, weighted maximum remainder for theta<1/2), with true distinct unit roots -3/2,-1/2. The weaker independent free-Q0-slot initial law is also in [full candidate local law](full-candidate-class-and-negative-neighbor-local-law.md).
4. [Fixed-class extraction](shift-three-fixed-class-extraction-audit.md) adapts §07 on this same A(u). Initial joint sieve has exactly V_{1,Q}(z_1)K_Q(w); unbalanced subtraction uses nonnegative fixed-depth U_p and the now-valid Type II pin twists; balanced actual CRT box uses products 0,3,2, Q class cost and the candidate's original assignment mask. The positive residual constants are fixed in the same order as the source (geometry, balanced margin, b1, fixed mesh, logrough depth, discrepancy, precision), with uniform main constants in sufficiently large fixed M; thresholds may depend on M. In particular one need not infer a prime lower from the ordinary local table alone.

Their combination gives, as a consequence of the cited analytic inputs and the checked modifications,
\[
 T_{B}:=\sum_{u\,\mathrm{class},\ N\ \mathrm{prime}}
             A(u)\Psi(u/x)\Lambda_w(p)\ge c_0\frac{X_A}{\varphi(Q)L}             \tag{1}
\]
for all sufficiently large x after M and constants are fixed, with c_0>0 independent of sufficiently large fixed M. The extraction may even retain 2u squarefree (the original candidate's parity is Ω(2u) even), but we need no squarefree restriction here. The p weight in (1) is a model roughness weight, emphatically not a p-prime indicator.

## 3. Positive same-polynomial model main, on the actual whole carrier

Define for W_A(p)=(log p)1_{p prime} and W_B(p)=Lambda_w(p)
\[
 \mathcal C_i(x)=\sum_{u\,\mathrm{class}} A(u)\Psi(u/x)W_i(p)
                       J_\tau(N)F_C(N)P_X(N),
                    \qquad i=A,B .
\]
There is no resampling of u, removal of a group, substitution of a finite marker event, or artificial factorization in these sums. R43's [full-carrier relative cyclic omission](../round-43/full-candidate-relative-cyclic-omission.md) proved in both the actual and model measures
\[
 0\le \sum_{u\,\mathrm{class},\,N\ \mathrm{prime}}A(u)\Psi(u/x)W_i(p)
           -\mathcal C_i(x)
 \le C_1 m^{-1/2}\frac{X_A}{\varphi(Q)L}.                                  \tag{2}
\]
The additional gate J_tau does not alter the exact N-prime atom and can only decrease the positive omission. C_1 is independent of sufficiently large fixed M after the source geometry, Psi are fixed. Choose M large enough to make C_1 m^-1/2<c_0/2 (also large enough for the R43 fixed-power pin/sieve budgets; theta_m→0). Then fix it, and finally take x large with all the fixed class and accuracy parameters chosen as required in the extraction. Thus
\[
                    \boxed{\mathcal C_B(x)\ge
                        \frac{c_0}{2}\frac{X_A}{\varphi(Q)L}} .              \tag{3}
\]
This is a genuine positive **same signed polynomial** model main on the **whole original #011** ordinary/group/parity candidate. It is new relative to the R26 model comparison and the finite/exact external marker positive atoms of R42/R43: no last ordinary prime slot or complete carrier condition has been removed. Its analytic dependencies are explicitly the preceding modified extraction and R43 ordinary-slot upper sieve.

On the other hand if there are only finitely many true twin primes, then for all sufficiently large x there is no u in support with both p,N prime, so (2) gives
\[
                               \mathcal C_A(x)\le0 .                           \tag{4}
\]
Hence the following fixed-carrier, fixed-small-power, **one-sided comparison** would prove twin-prime infinitude:
\[
 \boxed{\mathcal C_A(x)\ge\mathcal C_B(x)
                        -\eta\frac{X_A}{\varphi(Q)L}
        \quad\text{for arbitrarily large }x,
                     \qquad 0<\eta<c_0/2 .}                                 \tag{5}
\]
All geometry, M, tau and the small-power polynomial schedule are fixed before these x. Equations (3),(4) prove this sufficiency; (5) itself is not proved. An actual infinite twin supply need not visit this exact support, so we assert a sufficient condition, not an equivalence.

## 4. Why the remaining comparison is genuine

The positive class and shifted model support problem is now settled at the paper level specified above. The two sums in (5) however compare true p primes to their rough model with the coupled **all-prime-factor** function F_C(N) and the real signed divisor polynomial at fixed small-power level. Plain fixed/log-power unit-pin Type II at shift +3 is used for the model extraction only; it does not establish (5). Neither the R44 weighted reduced-class law for bare A(u) nor the already-modelled negative-neighbor mask supplies a fixed-power divisor table after this coupled mask has been inserted on p's prime/composite subtraction. Further Type-I/conditional masked information and the actual signed high-order Type-II comparison may still be needed; in particular no unjustified reduction of (5) to *only* one high relative-conductor block is made.

The R41–43 tested-energy results apply to the same bounded coupled mask on **already compatible actual columns of the subtraction** (R42 external-marker transfer, R43 refined Parseval). They pay the complete character diagonal and specified relative-conductor families, even at a sufficiently small fixed-power fragment budget given their strict exponents. They do not pay the full large-relative-conductor mixed energy or the independent power-relative primitive comparison. The real joint one-prime/rough windows and e/n positive column enlargement give additional specific model counts, not that missing two-prime comparison. Thus (5) is now a concrete positive-model comparison in genuine source geometry, but remains a substantial unresolved arithmetic theorem. Twin-prime infinitude is not proved.
