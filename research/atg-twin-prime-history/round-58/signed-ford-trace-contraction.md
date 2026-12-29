# Signed Ford contraction from missing primitive-root places

## 1. Statement and inputs

Let e(p)∈{±1} represent p modulo 6, D(p)=p−2e(p) for primes p>3. Stop the history at both endpoints E of every true twin-prime pair, and otherwise descend to the prime factors of D(p), with multiplicity. Write F=F_23 for the count of internal occurrences of 23. Set Z={p>3 prime:F(p)=0}, S the positive integer monoid of Z, and T={∏(e(p)p)^a_p : p∈Z} the corresponding signed monoid. Absolute value bijects T to S. Every factor of D(p) for p∈Z belongs to Z, including at terminal roots. The terminal set E is contained in Z. In nonterminal descent all children are smaller than the parent (D(p)/5<p), and D is an involution on the positive integers coprime to 6 where both members exceed 3. In particular p↦D(p) is injective here.

We use the classical results of rounds 56–57: for Y large, Z(Y,2Y]≪Y/log²Y, the nonterminal subset of Z is O(Y/log³Y), ∑_{p∈Z}1/p<∞, and S has finite reciprocal sum. These inputs use the largest-child upper sieve, not the Hughes comparison. T_2(X) counts lower twin endpoints in (X,2X]. The round-57 adjacent gate A(X)=#{X<n≤2X:n≡5 mod 6,n,n+2∈S} satisfies T_2(X)≤A(X)=T_2(X)+O(X/log³X).

**Theorem.** Assume the actual terminal set E is power-sparse, in the precise sense ∑_{p∈E}p^{-s0}<∞ for some 0<s0<1. Then there is s<1 with ∑_{p∈Z}p^{-s}<∞. Consequently #{n≤X:n∈S}≪X^s and A(X)≪X^s. In particular the result holds if E is finite. No quantitative value of s independent of E is claimed.

External input: the official OpenAI/math paper “Primitive roots for every admissible integer base” (4 October 2026, overview item 029), source in openai/math at preprints/Primitive-roots-for-every-admissible-integer-base-October-4-2026/build/sections/01-introduction.tex, blob d3ed0c86e7524058a601145a4863acdb89d576e7, theorem labels thm:primitive-root and thm:main: each fixed admissible integer a (neither −1 nor a square) is a primitive root at ≫_a Y/log²Y primes in (Y,2Y] for sufficiently large Y. We use that published paper as an external theorem; no independent Lean kernel replay or public Lean scope for item 029 was established here (the queried lean/docs/029.md path returned 404). Under the power-sparse E hypothesis, Z(Y,2Y]≪Y/log³Y, so for every fixed p∈Z, the admissible signed integer e(p)p is a primitive root at some omitted prime ℓ_p∉Z, ℓ_p>3. Only these finitely many witnesses at any fixed cutoff are needed. The matrix and height bootstrap below are inspired by Ford, “Sieving very thin sets of primes, and Pratt trees with missing primes,” arXiv:1212.3498v2, §§3–4; its p−1 closure is not directly applied to the signed relation here.

## 2. A reverse sub-Markov matrix

Normalize primes by t=e(p)p≡1 mod 6. For a nonterminal p with normalized child t and signed cofactor a∈T\{1}, the exact normalized relation is b=2−at, b=e(p)p. Indeed the signed product of the children is −e(p)D(p)=2−b.

For fixed y let Q=∏_{5≤ℓ≤y}ℓ over primes and U consist of residue classes b mod Q with (b,Q)=1 and b≠2 mod ℓ at every ℓ|Q outside Z. Every normalized p∈Z above y belongs to U. Define the nonnegative forward matrix

M_y(t,b)=∑_{a∈T\{1}, 2−at≡b (Q)}1/|a|,  t,b∈U.

All entries converge. Put T_y=∏_{p∈Z,p>y}(1−1/p)^{-1}→1. The reverse matrix P_y(b,t)=M_y(t,b)/T_y is substochastic, as the following literal sampling rule shows. For a source b∈U define d=(2−b,Q), supported on Z. Write signed d̃=∏_{p|d} e(p)p. If t is a unit, any a must have precisely the prime support d within Q (arbitrary positive exponents there); write a=d̃k where k∈T and (|k|,Q/d)=1. Draw k with probability 1/(W(d)|k|), where W(d)=T_y d/φ(d). At each p|d choose t mod p uniformly among the p−1 units; at p|Q/d its value is uniquely determined by the affine equation. Reject if t∉U or a=1. The probability of each retained candidate is 1/(T_y|a|) since W(d)φ(d)=T_y d. This proves substochasticity and C(M_y)≤T_y, where C is maximum column sum.

## 3. Uniform spectral gap by closed-path sampling

Choose a fixed Y0 so that H_*=∏_{p∈Z,p>Y0}(1+1/(p−1))−1<1/4. Write P_0=Z∩[5,Y0]. Enlarge y beyond Y0 and beyond the fixed omitted primitive-root witnesses ℓ_p for all p∈P_0. Take T_y≤2 and 1−1/T_y<1/4. Call a source b good if its d meets P_0.

Good states have a uniform killing probability δ>0. Choose p|d from P_0. At ℓ_p, c=(2−b)/d̃ is a unit (division is mod ℓ_p). Since e(p)p is primitive at ℓ_p, some j∈[0,ℓ_p−2] gives (e(p)p)^j≡c/2. The admissible draw k=(e(p)p)^j forces t≡2 mod the omitted ℓ_p, so is rejected. Its probability is at least [∏_{r∈Z}(1−1/r)]/(2p^{ℓ_p−2}); take the minimum over fixed P_0. If P_0 were empty, use only the few-good estimate below.

Consider the trace of P_y^n for integer n≥1, i.e. total weighted closed surviving paths of length n. Fix ε>0 sufficiently small later. Those with at least εn good source steps have total weight at most |U|(1−δ)^{⌈εn⌉}: for each initial state, the first ⌈εn⌉ good visits are stopping times; survival at each has conditional probability ≤1−δ, including when subsequent visits never happen. There is no binomial penalty.

For the remaining paths fix the entire cyclic schedule d_0,...,d_{n−1} and k_0,...,k_{n−1}. Write ν_p=#{i:p|d_i}. If ν_p>0, at every occurrence the source residue is 2. Between cyclic occurrences the affine updates at p are invertible, since their multipliers are units there. Thus the free unit immediately after any occurrence is uniquely determined by the next occurrence's residue 2 (or is impossible), including consecutive occurrences. This consumes probability (p−1)^{-ν_p}; there is no initial p−1 factor needed on that coordinate. If ν_p=0, there are at most p−1 initial choices and the updates are deterministic. Dropping all other admissibility conditions, the total trace contribution for this schedule and its harmonic draws is bounded by φ(Q) times ∏_i[∏_{p|d_i}(p−1)^{-1}]/∏_i[W(d_i)|k_i|]. Summing k_i gives at most 1 at each step, or 1−1/T_y at d_i=1 because a=1 is deleted.

Consequently each high-only source step (d_i has no factor in P_0) has summed schedule weight ≤H_*+(1−1/T_y)<1/2; each good source step has summed schedule weight ≤C_*=∏_{p∈Z}(1+1/(p−1))<∞. For ε>0 sufficiently small, entropy h(ε)+(1−ε)log(1/2)+εlog C_*<0. Summing all schedules with at most εn good steps is therefore O(φ(Q)e^{-c n}) for a fixed c>0, by the binomial bound. Combining both classes, tr(P_y^n)≪Q e^{-c' n}, uniformly in sufficiently large y, with c'>0 depending on Z and the fixed witness choices.

For each fixed finite nonnegative P_y, limsup_n (tr(P_y^n))^{1/n}=ρ(P_y): the upper bound follows from the finite eigenvalue sum, and along a period subsequence a maximal Perron block contributes the rate ρ(P_y). Accordingly ρ(P_y)≤e^{-c'} uniformly in sufficiently large y. Because T_y→1, fix one sufficiently large y with ρ(M_y)<1. This is not a dimension-uniform fixed-power bound on columns; the trace prefactor Q is allowed to grow with y. Limits were taken first in n for each fixed y.

## 4. Finite-height bootstrap to an abscissa below one

Use full maximal tree height H(p), equal to zero on terminal primes and otherwise 1+max child height. All actual roots have finite height. Put Z_h={p∈Z:H(p)≤h}, T_h its signed monoid, and V_h(s)=∑_{p∈Z_h}p^{-s}. For each finite h and s>s0, V_h(s) converges by induction: for every nonterminal p∈Z_h, D(p) belongs to the monoid on Z_{h−1}, and p↦D(p) is injective, p^{-s}≤C_s D(p)^{-s}. The Euler product converges under the induction hypothesis. V_h is continuous near 1 by dominance at a fixed s<1 above s0; the truncated matrices below are continuous by the same Euler-product domination. Uniformly for s≥.9 the corresponding monoid sum is bounded by exp(C V_h(s)), for an absolute constant C.

Fix the Q from Section 3. Let M_{s,j−1,Q} be the same forward matrix restricted to a∈T_{j−1}\{1}, with |a|^{-s} in place of |a|^{-1}. Let R denote maximum row sum. Choose a fixed n with R(M_y^n)<1/8. Write D_0=V_∞(1)<∞ and choose ε>0 sufficiently small below depending on n,D_0 only. Then choose j>n large, so V_j(1)−V_{j−n}(1)<ε/2 and Z_{j−n} contains every actual Z prime below both y and a sufficiently large fixed numerical threshold. For every p outside Z_{j−n} we have p^{-s}≤Λ D(p)^{-s} for s∈[.9,1], with Λ^n≤2 upon enlarging this threshold.

To bound p∈Z_h\Z_j, h>j, descend along the unique high child when there is precisely one occurrence of a child outside Z_{j−1}. Its cofactor lies in T_{j−1}\{1}. Continue n times, lowering both height cutoffs at each step. At step i, any first branch with ≥2 occurrences of children outside Z_{j−i−1} contributes at most Λ times (V_{h−1}(s)−V_{j−n}(s))² exp(C V_{h−1}(s)) by extracting the two high prime occurrences and overcounting the remaining monoid via its Euler product. This includes repeated high children, and injectivity p↦D(p) permits summing by the child products. The preceding i≤n−1 unique-child prefix contributes at most Λ^{n}exp(Cn V_{h−1}(s)) by enlarging its cofactor range to T_{h−1} and dropping constraints; the predecessor for a fixed child and signed cofactor is uniquely specified. All such errors sum to at most C_n exp(C_n V_{h−1}(s))(V_{h−1}(s)−V_{j−n}(s))².

If every one of the n steps has a unique high child, the last q belongs to Z_{h−n}\Z_{j−n}. All these high primes are above y and have normalized residues in U. For each last q, the sum of predecessor weights is bounded by Λ^n R(M_{s,j−1,Q}^n), using the actual relation b=2−at at each step and dropping primality of intermediate reconstructed values in the matrix. Thus

V_h(s)−V_j(s) ≤ Λ^n R(M_{s,j−1,Q}^n)(V_{h−n}(s)−V_{j−n}(s)) + C_n exp(C_n V_{h−1}(s))(V_{h−1}(s)−V_{j−n}(s))².

At s=1 the truncated matrix is bounded entrywise by M_y. Now choose s<1 sufficiently close to 1 and above max(.9,s0), using the finite-j continuity, so Λ^n R(M_{s,j−1,Q}^n)≤1/3, V_j(s)≤D_0+1, and V_j(s)−V_{j−n}(s)≤ε. For x_h=V_h(s)−V_j(s), h≥j, the preceding inequality gives

x_h ≤ (x_{h−1}+ε)/3 + C_n exp(C_n(D_0+1+x_{h−1}))(x_{h−1}+ε)².

Choose ε small enough initially that the right side at x_{h−1}≤ε is at most ε. Since x_j=0, induction proves V_∞(s)≤V_j(s)+ε. The Euler product for S at s now converges; Rankin's bound proves all conclusions of the theorem.

## 5. Scope of the power threshold

A power-sparse terminal set in counting form #E∩[1,X]≪X^{1−η} for some η>0 implies the stated summability input by partial summation, as does a uniform dyadic power bound (sum geometric dyads). Conversely summability implies power-sparse counting. Both endpoints per twin differ only by the fixed shift 2, so the same property is equivalent for lower twin endpoints alone. Because all true twin rows belong to A, the theorem implies equivalence of *power-sparseness* of the exact adjacent gate and that of true twin rows. In particular

limsup_{X→∞} log(1+A(X))/log X=1  iff  limsup_{X→∞} log(1+T_2(X))/log X=1.

The same equivalence holds for the prefix counts. A prefix upper power bound follows from all sufficiently large dyadic upper power bounds, and a prefix exponent-one lower along a sequence forces dyadic exponent one by contrapositive. Neither equality of general lesser abscissas nor a fixed dyadic lower on the same sequence is claimed. A lower A(X)≥X^{1−o(1)} along unbounded dyads would now imply much more than twin infinitude: terminal counting exponent one. Such a lower is not established by this argument. In particular the round-57 false truncated gates do not yield it.

## 6. The fixed-step maximum-column obstruction persists

If Z is infinite, for each fixed N≥1, lim_{y→∞} C(M_y^N)=1, even though the spectral argument above gives a gap where the primitive-root witnesses exist. Here is a construction. Choose pairwise coprime squarefree d_1,...,d_N supported on very large Z primes, with signed values a_i=d̃_i≡1 modulo every prime 5≤p≤2(N+1)+3. Infinite pigeonhole in the finite unit group of this fixed small modulus produces each block with bounded prime count (the order of a common class). Choose the blocks successively so every prime of d_i avoids the preceding blocks and the nonzero exceptional integers needed for backward reconstruction from the residue 2 via the preceding maps x↦2−a_j x, j=i−1,...,1. All reconstructed integer values before that 2 are different from 0 and 2 by strict absolute growth, since |a_j|≥5; only finitely many primes are forbidden.

For Q_y containing all block primes, choose initial b by CRT. At p|d_i, prescribe source residue 2 at step i and reconstruct earlier residues by the preceding affine invertible maps; earlier residues avoid 0,2 by the choices above. The free unit immediately after step i can be any except the at most 2(N+1) residue values forcing 0 or 2 at a later step, since later maps are invertible at p. At p|Q_y outside all blocks, choose b to avoid 0,2 throughout: there are at most 2(N+1) forbidden initial residues if p exceeds the fixed small bound, while at small p every map is the involution x↦2−x and any initial residue outside {0,2} works. These requirements ensure d at step i is exactly d_i, so the harmonic draw k_i=1 is always legal. Every such row path is counted in the maximum reverse column sum of M_y^N.

Their combined M-weight is at least ∏_i φ(d_i)/d_i times ∏_{p|∏d_i}(1−2(N+1)/(p−1)). This tends to 1 as the smallest chosen block prime increases: the total number of block primes is bounded solely by N. For an arbitrary fixed error choose the blocks once, then the construction works for all larger y. The upper C(M_y^N)≤T_y^N→1 proves the claimed limit. The spectral gap changes order: first n→∞ at each fixed y in the trace argument; this example takes y→∞ with N fixed. It is therefore not a contradiction.
