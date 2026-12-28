# R40: exact-count group carriers in a real free cylinder

Let x→∞, L=log x, H=log L. Fix real B>A>0, B>=1, and a fixed number G of disjoint sets of primes \(P_i\subset [L^A,L^B]\), with \(V_i=\sum_{q\in P_i}1/q\) between two fixed positive constants. For arbitrary fixed a>0 put \(M=\lfloor H^a\rfloor\). Write P for their union. Each P_i has many more than M primes, since V_i is bounded below and each reciprocal weight is at most L^-A. The exact count event is that one affine integer has exactly M distinct primes from each P_i, all with valuation one. Here we obtain its *normalized* distribution, not merely an absolute error bigger than its tiny total mass. The interval/cofactor must be genuinely free. This will not justify the same formula on an arbitrary true two-prime or factorization-weighted locus.

## 1. Integer and signed primitive cylinder theorem

Use a real interval I of consecutive integers v, length N>=x^nu, 0<nu<=1 fixed. Let u(v)=c v+d be an integer affine form, c and d possibly depending on x. Assume gcd(c,prod P)=1. Let s be squarefree, all its primes at least 5, coprime to P, s<=x^xi. Use the R37/R39 primitive local functions f_p (one good unit value 1-1/p, other unit values -1/p, nonunit value zero), possibly after invertible affine changes modulo p. Let F_s(v)=prod_{p|s}f_p(v). Its period is s, signed sum over a period 1/s, absolute sum
\[
 A_s=\prod_{p\mid s}(2-3/p)\le2^{\omega(s)}=x^{o(1)}.
\]
For s=1 the function is 1. If (t,s)=1 then on any single class of v mod t we have
\[
 \sum_{I,v\equiv r(t)}F_s(v)=N/(t s^2)+O(A_s),
 \qquad
 \sum_{I,v\equiv r(t)}|F_s(v)|=N A_s/(t s)+O(A_s).                 \tag{1}
\]
The implied constant is absolute by counting complete periods plus at most one incomplete period; rounding N to an integer is harmless.

For each tuple of sets S_i⊂P_i with exactly M elements, put S=union S_i, D=prod_{q in S}q. Set E_S to be the **exact** predicate
\[
 v_q(u(v))=1\quad(q\in S),\qquad q\nmid u(v)\quad(q\in P\setminus S).
\]
All designated products satisfy D<=exp(O_{a,B,G}(H^{a+1}))=x^{o(1)} uniformly. We prove, provided (B+2)xi<nu,
\[
 \boxed{\sum_{v\in I}F_s(v)1_{E_S(v)}
 = (1+O(x^{-\delta}))\frac{N}{D s^2}\prod_{q\in P}(1-1/q)}             \tag{2}
\]
for some delta>0 depending on the fixed strict margin, uniformly in every real S and u satisfying the assumptions. The signed error is controlled absolutely relative to the positive right side; no absolute-value substitution for the main is made.

**Proof.** On the pinned class D|u(v), first impose exact valuation one using inclusion-exclusion over j|D: the coefficient supported on Dj is mu(j). The absence of every unselected q is bracketed by the two ordinary Bonferroni polynomials, all coefficients ±1, in the unselected bad indicators, of orders K and K+1 with K even and K~kappa L/H. Choose a fixed kappa with xi<kappa and B kappa+2xi<nu. Use the even polynomial as approximate absence. Its pointwise error in either sign is bounded by the sum over unselected squarefree e with omega(e)=K+1 of 1_{e|u}. In estimating the approximation error after insertion of F_s, retain just the pinned class D|u (the exact selected valuation event is a subset). For a given e this is one class mod De. Equation (1) gives the error
\[
 \ll \frac{NA_s}{Ds}\frac{(\sum_{q\in P}1/q)^{K+1}}{(K+1)!}
       + A_s x^{B\kappa+o(1)}.
\]
Here all e<=L^{B(K+1)}=x^{B\kappa+o(1)} and the factorial tail is x^{-kappa+o(1)} by Stirling. Relative to N/(D s²) both terms have a fixed power saving by the two strict inequalities for kappa. In the approximating polynomial including the selected valuations, CRT gives one class for modulus Dje, coprime to s. The number of terms is at most 2^{GM}x^{B\kappa+o(1)}=x^{B\kappa+o(1)}; each rounding cost A_s. Hence (1) replaces it by the independent uniform residue expectation with the same relative power saving. The independent model Bonferroni error is smaller still, and its exact probability for E_S is
\[
 \prod_{q\in S}(1/q-1/q^2)\prod_{q\notin S}(1-1/q)
 = D^{-1}\prod_{q\in P}(1-1/q).
\]
The common product is bounded below absolutely in x, since the sum of reciprocals is O_G(1) and min q→∞. This completes (2).

The same argument works when v is itself the coordinate of a previously fixed progression: substitute that parametrization at the start and require the new c unit at every group prime, and the primitive local coordinates still invertible modulo their p. It does not cover a progression or factorization depending on the unknown v.

## 2. Rare-event normalization and labels

For each group put \(Z_i=\sum_{|S_i|=M}\prod_{q\in S_i}q^{-1}\). With M samples drawn independently with probabilities (q V_i)^-1, the probability of any collision is at most \(\binom M2/(L^A V_i)=o(1)\). Therefore
\[
 Z_i=\frac{V_i^M}{M!}(1+O(M^2 L^{-A})).
\]
Sum (2), whose error is uniform relative and whose sets E_S are pairwise disjoint. If E is the full exact M-per-group event, the signed total is
\[
 \sum_{I} F_s(v)1_E
   =(1+O(x^{-\delta}))\frac{N}{s^2}\prod_{q\in P}(1-1/q)\prod_i Z_i.       \tag{3}
\]
In particular it is positive. Normalize by this signed total and push forward to the unordered S_i. For all sufficiently large x each constituent signed integral in (2) is itself positive. The resulting probability on labels differs by O(x^-delta) in TV from independent groups with set probabilities \(Z_i^{-1}\prod_{q\in S_i}q^{-1}\). The latter equal independent harmonic samples conditioned on distinctness in every group and forgotten order; the cost to remove conditioning is O_G(M² L^-A). All bounded tests of the labels can be inserted in (2)/(3) without any further loss depending on the number of tests or the number of possible sets: the uniform relative error sums against the positive predicted pin masses. This is a signed distribution on the exact labels **after summing the free interval**; it does not assert positivity of the individual physical v weights.

In particular let \(C_M=\prod_i M! V_i^{-M}\). Then
\[
 C_M \sum_{I}F_s(v)1_E
  =(1+o(1))\frac{N}{s^2}\prod_{q\in P}(1-1/q).                         \tag{4}
\]
The event before multiplication is exp(-G M log M+O(M)) in relative mass and can be smaller than every fixed inverse log power. Equations (2)–(4) explain why it is not legitimate to prove a log-power absolute approximation to the unconditioned row and divide by the count probability. A per-pin relative estimate before normalization does work, including for growing J=M-ell with fixed ell.

## 3. A true single prime on the same free coordinate

Here is a separate positive actual-prime statement; it does not combine primality with the signed F_s. Use v in an interval of length N, p(v)=a_0 v+b_0 positive, a_0>0, gcd(a_0,b_0)=1, all p(v) in [Y,2Y] with Y<=x^C and min p(v)>L^B. Assume N>=sqrt(Y) x^eta with fixed eta>0, and for every q in P both slopes a_0,c are units and the two affine roots modulo q are distinct. This last hypothesis is necessary: otherwise pinning u forces the prime form to be composite. We invoke the standard Dirichlet GRH progression estimate with sqrt(Y) log^C(x) error, for moduli <=x^{O(1)}. Uniformly for each genuine specified S as above, the log-weighted one-prime count is
\[
 \sum_{v\in I}\Lambda(p(v))1_{E_S(v)}
 = \frac{a_0N}{\phi(a_0)}(1+O(x^{-\delta'}))
       \prod_{q\in S}\frac1q\prod_{q\in P\setminus S}(1-1/(q-1))          \tag{5}
\]
for some delta'>0. To see this, use the proof of (2) with kappa>0 so small that 2B kappa<eta, and K~kappa L/H. GRH in a pin progression with modulus a_0 D j e (all group primes are coprime to a_0) gives main equal to the base length a_0 N/phi(a_0) times the exact unit-class density for every elementary congruence. All elementary pinned classes are reduced by the distinct-root hypothesis. Selected q exact exponent 1 has density 1/phi(q)-1/phi(q²)=1/q in the unit measure. Unselected exclusion has density 1-1/(q-1). The predicted mass in (5) is at least a fixed positive constant times N/D. Bonferroni factorial tails in the unit measure, with 1/(q-1) in place of 1/q, are x^{-kappa+o(1)}, and the accumulated GRH errors are <=sqrt(Y)x^{B kappa+o(1)}. Their ratio to N/D is power-small. The same estimates bound total contributions of actual prime powers: within [Y,2Y] their global log-weighted total O(sqrt(Y) log²Y) is negligible even relative to N/D. Thus one may replace Lambda by (log p)1_{p prime} in (5).

Given uniform relative (5), exact valuation label laws have per-prime weights
\[
 \widetilde w(q)=\frac{1/q}{1-1/(q-1)}=\frac1q(1+O(L^{-A})).
\]
Renormalized products differ uniformly relatively by 1+O_G(M L^-A), hence after normalizing exact group counts their TV to the same independent harmonic set model is o(1). In particular the C_M-normalized one-prime carrier is
\[
 (1+o(1))\frac{a_0 N}{\phi(a_0)}\prod_{q\in P}(1-1/(q-1)).
\]
The exact count remains a genuine condition on the factorizations of u(v); no prime index has been fabricated. This statement uses GRH and has an explicit free-interval and unit/noncollision budget.

## 4. Scope and connection

These calculations provide positive exact-count carriers in long free integer and true **one-prime** affine intervals, with independent harmonic label laws *after* the appropriate rare-count normalization. They also give fixed-power signed primitive fragment averages for the integer carrier, including exact-count projection and group prime-square exclusions. They do not establish #011's constant-error graph lemma, its relative joint two-endpoint arithmetic pairing, nor a positive distribution of primes on its entire ordinary-slot-restricted parity candidate. In particular a short physical cofactor interval, a variable progression chosen using its unknown factorization, the presence of two actual unseparated prime forms, or arbitrary deterministic cofactor weights cannot be replaced by (2) or (5). The exact-density normalizer alone supplies no independent two-point comparison. The next required estimate must actually keep those objects, or show that their loss can be controlled by a quantified physical reduction.
