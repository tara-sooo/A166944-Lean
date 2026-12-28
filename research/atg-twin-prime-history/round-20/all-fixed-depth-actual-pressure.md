# Sharp first-logarithm pressure exponents at every fixed depth, on actual false rows

Write L=log B and H=log L. All constants, including depths, residue moduli, and prices, are fixed before B tends to infinity. This is a paper argument using [Hughes, Theorems 12 and 36](https://arxiv.org/html/2612.15815v1#S10.Thmthm36); in particular it is not a Lean proof of those analytic inputs. The lower bound uses the second, absolute-cofactor estimate of those theorems, not a fixed-slope prime-pair conjecture.

## 1. Statements for the original physical pair

Use the [Round 14 fixed-five history and its diagonal price](../round-14/fixed-five-soft-pressure.md). For primes q>3 write e(q)=±1 according to residue mod 6, D(q)=q-2e(q); extend q↦D(q) completely multiplicatively to F on integers prime to 6, and set Γ(n)=nF(n). For 0≤a<1 define W_j(n)=a^{v_5(Γ^j(n))}, with 0^0=1. The hard gate f_j is a=0 and its prime support is G_j. The physical positive weight in a row is W_j(n) W_j(n+2), n≡5 (6), n in (B/2,B]; at a=5^{-λ} this is the original fixed positive 5-adic price, not a product of separately reoptimized readings. Put
```
             δ(a)=(1-a)/(4(1-a/5)).
```
Thus δ(0)=1/4, and δ(1/5)=5/24.

**Positive theorem.** Fix j≥1, a, a multiple M of 30, and a sign e. For all large B there is a collection of genuine primes x_0∈(B/2,B], x_0≡e mod M, for which D(x_0) is squarefree composite, with
```
   Σ W_j(x_0) W_j(D(x_0))  ≫   B / [L^(j+δ(a)) H^C],                 (1)
```
for a fixed C. Shifting the dyadic endpoints by at most two to use n=min(x_0,D(x_0)) has no effect on the result. The *entire genuine factor tree* starting at x_0 can be required to contain no actual twin endpoint at levels 0,...,j. This is a property of true rows, not a supposition that twin primes are finite. On these rows there is a path of j successive genuine prime transitions. Its first j prime labels (including x_0) exceed B/L^{C'}; its last prime exceeds B^{0.9}. No uniformity in j is asserted.

For fixed j≥2 the [hard-window upper proof](../round-14/fixed-depth-twin-window.md) and its [soft extension](../round-14/soft-depth-supplement.md), sharpened in §2 below, show
```
  Σ_(B/2<n≤B, n≡5(6)) W_j(n) W_j(n+2)  ≪   B/L^(j+δ(a))            (2)
```
if a fixed power window [B^{c_j},2B] contains no twin endpoint (the exponent may depend also on a). The upper bound of this order for the *constructed subpopulation* requires no twin-free-window assumption: the largest-prime chain for these rows is nonterminal where the window argument needs it. Consequently the power j+δ(a) of the first logarithm is sharp for this actual false population. If twins are finite the same first-logarithm exponent holds for the full physical sum, in the sense -log(sum/B)/log L → j+δ(a). Equality at that exponent does **not** establish twin infinitude: the entire positive lower bound comes from composite neighbours.

## 2. Exact one-level pressure dimension and improved upper bound

For a prime r>5, W_1(r)=a^{v_5(D(r))}. For b≥1 the condition 5^b|D(r) is two reduced classes mod 6·5^b, of total density 1/(4·5^{b-1}). Their prime reciprocal sum through x is (loglog x)/(4·5^{b-1})+O(b+1), uniformly for x≥3. Indeed below exp(6·5^b) both the full reciprocal sum and the relevant predicted term are O(b+1); above that threshold use the fixed Siegel–Walfisz range modulus ≤log t and partial summation, with integrable error. Since
```
  1−a^v=(1−a) Σ_(1≤b≤v) a^(b−1),
```
the weighted errors are summable for fixed a<1, including a=0. Hence
```
  Σ_(r≤x prime, r>5) (1−W_1(r))/r = δ(a) loglog x + O_a(1).          (3)
```
In the soft upper proof the last form D(t) is tested by independent auxiliary masks of inclusion probabilities 1−W_1(r). Replacing its original coarse dimension (1−a)/4 by (3) gives exactly (2); one test per distinct prime is an upper bound for the true power-sensitive weight. The finite reciprocal moment for W_2 needed to sum the singular corrections and the Rankin exceptions still follows from the older positive dimension. The second extra form supplies the full other logarithm since Σ W_j(r)/r is finite for j≥2. The hard case is the original argument. Under the constructed true chains, the same largest-factor proof keeps all intervening cofactors ≥5; even without global absence it applies to their contribution. These assertions are not unconditional upper bounds of order (2) for all accepted or all false pairs.

## 3. The prime chain, markers and induction hypotheses

It is enough to prove the result for any multiple M enlarged by the primes ≤4j+10. Let t>4j+10 be a fresh fixed prime not dividing M. Define e_i=(-1)^i e. Force x_j≡e_j (M), x_j≡2e_j (t). This guarantees the true final prime x_j is nonterminal for large B. For 0≤i≤j-1 use
```
 x_i=b_i x_{i+1}+2e_i.
```
For i<j-1, b_i is the product of exactly one prime from each of a fixed set of separated low-start Hughes bands. Each selected marker is 1 mod Mt, belongs to G_{j-i}, and is drawn from a supply whose whole true tree to depth j-i-1 is nonterminal. The required supply at marker scale Y follows inductively from the **hard** statement (1) at depth j-i-1, for both fixed signs and all fixed moduli: if x and D(x) are both hard accepted at depth h, then x∈G_(h+1). For j=1 no such upper markers are needed. Prime bands (exp(v),exp(c v)] with v a fixed large multiple of log L have normalized total reciprocal mass ≫H^{-C_i} in this supply: sum the dyadic lower bounds throughout a sub-band of proportional log width. The ordinary prime reciprocal mass of each such band is O(1). All upper b_i≤L^{O_j(1)}.

At the last level let b_(j-1)=cA. The marker product c also uses one prime per separated band, but one may start at (log B)^κ/2 in Hughes's log-scale convention for a sufficiently small fixed κ. Use nonterminal primes 1 mod Mt in these last bands. They are in G_1 and have harmonic mass ≫_{j,M}1 in each band (fixed-modulus PNT and the ordinary upper sieve for twin primes). Here c=B^o(1). The auxiliary A is squarefree, avoids the c bands, and all its prime factors exceed *every* Cramér cutoff and avoid Mt. Impose
```
 A≡1 (M),       A≡2 (t),        A≤B^η
```
with, say, η=1/40. The nonterminal prime factors of A have weights W_1(r); at a=0 these are precisely hard G_1 primes. The desired lower bound uses this flexible dense cofactor only at the **bottom**. All upper x_i≡e_i mod M; modulo t the forms before the last step alternate between 2e_j and 4e_j, both nonzero. In detail x_(j-1)≡2·(2e_j)−2e_j=2e_j mod t. There is no local obstruction at the additional prime used to exclude a twin at the bottom.

All the x_i have unique genuine representations in this selected chain. For i<j-1 the next prime is the unique factor of D(x_i) larger than B^{0.9}, the others lying in the stipulated small bands. At the last step x_j is still the unique factor of this size, since c=B^o(1) and A≤B^{1/40}. Membership of A is otherwise fixed once the one c-prime in each of its disjoint bands has been recovered. The head D(x_0) is squarefree composite even when j=1. The same reasoning makes the normalized future prime weights and all nested inner restrictions functions of the next cofactor alone, before transferring the current marked prime. The root and each intermediate x_i are nonterminal by their explicit composite neighbours. The earlier mark subtrees are chosen, by induction, nonterminal down to the required depth; the bottom c,A-primes and x_j are nonterminal as well. This proves the stated nonterminal-tree property, not merely nonterminality along the largest path.

On such a row every occurrence through depth j of x_0 avoids 5, and every child at depth j+1 avoids 5 except possibly the children D(r) of the selected A-primes r. Indeed the earlier hard marks are in G_{j-i}, so their histories remain 5-free to the requisite depth, and c and x_j are hard G_1. As Γ^j(m)=∏_{h=0}^j (F^h(m))^{binom(j,h)}, a loss exclusively at that last depth contributes with coefficient **one**, on the D(x_0) side only. For a finite positive price this gives the exact identity
```
            W_j(x_0) W_j(D(x_0)) = W_1(A).
```
For the hard construction restrict A to support G_1 and both sides equal one. Thus the proposed lower bound is for the original price with its true powers, rather than an unaccounted weight on artificial marks.

## 4. Dense bottom Euler mass

For a small fixed θ>0 take the candidate primes in (L^{C_*},B^θ] other than those in the c bands, the fixed places, and actual twin endpoints; choose C_* larger than every model-cutoff exponent. By (3), the total squarefree reciprocal-weight Euler mass
```
       ∏_r (1+W_1(r)/r)  ≍_{j,a,M}  (L/H)^(1−δ(a)).
```
The omitted bands have bounded reciprocal sum; actual twin endpoints have convergent prime reciprocal sum by Brun's upper bound. The mass is asymptotically equidistributed among unit classes mod Mt. Indeed for any nonprincipal character of that fixed modulus a positive density of hard G_1 residues has character different from 1: the six allowed classes among the eight mod 30, including 1, generate the full unit group, and their entire preimage generates the units of every fixed multiple of 30. This last assertion also follows because the preimage occupies 3/4 of the group. On those classes W_1=1 and the reciprocal sum on the indicated range diverges; the missing c bands have bounded reciprocal sum. Character orthogonality applied to the independent prime factors now gives the claimed equidistribution. Also the Euler probability has E log A≪θ L. Choosing θ sufficiently small compared to η/φ(Mt) and applying Markov retains a fixed positive fraction in the specified residue class with A≤B^η. In particular its total weighted harmonic mass is ≫L^{1−δ(a)} H^{-C}. This intentionally does not optimize powers of H; [the depth-three refinement](dense-inner-marked-supply.md) does so for the hard gate.

## 5. Finite nested transfers; sign of all cutoffs

Use the second estimate of Hughes 12/36 on successively x_0,...,x_(j-1), with the fixed shifts -2e_i (the source convention is b h−ν). For each marker layer the permitted per-prime function is the bounded product of its indicator and any required Dirichlet-character factor. Cofactor restrictions are arbitrary bounded tests on h, by the source's outer absolute value. At bottom h=A x_j: x_j, hence A, is determined by h from the large-factor condition, and W_1(A) is a bounded function of this h. This is why the dense cofactor costs no enumeration of variable moduli in the prime transfer.

Start by weighting **all** x_0,...,x_(j-1) with their prime logarithms on the nonnegative true family. At the end divide by at most (log(3B))^j. Equivalently, normalize the future log weights beforehand to be bounded; there is no signed replacement of log x_i by L inside an error term. At each stage proper prime powers in the von Mangoldt weight cost only B^(1/2+o(1)) times a fixed log power: there are that many possible powers, each has at most B^o(1) possible marker divisors, all already fixed outside prefixes have only B^o(1) choices, and remaining true representations are unique. This reasoning applies after fixing earlier model masks too.

Each comparison replaces the current prime weight by c_(w_i) I_i, where I_i means x_i has no prime factor ≤w_i and c_w=∏_{ℓ≤w}(1−1/ℓ)^(-1). Choose w_i=L^{b_i'} with b_i' a fixed power of 2 satisfying the theorem's lower cutoff requirement. Use a common grid of doubling log endpoints log L, (log L)/2, (log L)/4,..., and their doubles above log L. Small-prime tests at places of Mt already hold. All bands used at a transfer start above the cutoff of that transfer and every earlier one. The start constants may be enlarged by Hughes 36. The finite future bands are chosen globally so as to be valid at every Y_i=B/(2∏_{h<i} b_h), whose logarithm is L+O_j(log L). Moving a dyadic endpoint to this exact scale changes at most O(1) cofactor inputs per fixed prefix: x_0=(∏b_h)x_i+offset, with |offset|/∏b_h bounded by a geometric series. Such endpoint errors, even with all fixed log powers, are B^o(1).

For clarity, here is the signed device allowing any fixed number of these nested comparisons. In each active log block of an indicator I_i use the even Bonferroni upper U≥I≥0, odd lower U−Δ≤I, with Δ≥0. At block number v counted from that test's highest active block, use degrees 2(m_0+v),2(m_0+v)+1, for a fixed large m_0 depending on j. For a collection S of already exposed test-blocks put
```
    V_S=∏_{h∈S}U_h − Σ_{h∈S} Δ_h∏_{k∈S,k≠h}U_k.
```
Then V_S≤∏ I_h and, critically, V_S I_new ≥ V_(S∪{new}). Indeed use I_new≥U_new−Δ_new in the positive first term and I_new≤U_new in each subtracted term. Apply this once per newly exposed block after the relevant Hughes comparison; every future true factor is nonnegative. Previous polynomial congruences in V_S express that x_i occupies at most one residue per squarefree testing modulus, or are incompatible. Translated to a congruence on b_i x_(i+1), the coefficients are units at each prime while that ancestor's test is active: every intervening marker was chosen above that ancestor's cutoff; at bottom A also avoids all cutoffs. Nonunit product residues are empty here. The unit congruence factors by character orthogonality into a product weight on the markers and a bounded cofactor twist (total absolute character coefficients one per class).

The divisor support for each test is ≤w_i^{C_j}: summing each chosen prime log over blocks costs at most a constant times log w_i times Σ_v(m_0+v+1)2^{-v}. Its absolute coefficient cost is a fixed power of w_i times poly(loglog w_i), since the block subsets yielding a squarefree divisor are unique (and the distinguished gap contributes at most the number of blocks). The comparison accuracies and bands are chosen **from outside to inside**: take its error exponent large enough for the already exposed congruence costs, fixed j true weights, and any desired final log saving; only then take its K_0, cutoff and start, and continue. There is no requirement that an error exponent pay for its own future cutoff. For fixed outer prefixes the source error is O(Y_i (log Y_i)^(-A_i)); their summed reciprocal products are bounded because each ordinary prime band has bounded harmonic mass. Future indicators/weights are allowed because they are functions of the remaining cofactor, not a favourable re-choice for the current marker. Boundedly many layers therefore have total comparison error O_D(B/L^D) for a predesignated fixed D. This argument uses full finite-product indicator expansions as in the [signed two-mask prototype](../round-19/fixed-five-g3-extra-and-real-twopoint.md), not an independent-prime model for the true rows.

At the final base fix c,A and all previous marker products. Sum the fully expanded V over the actual prime x_j in its interval and fixed unit classes mod Mt. Its scale is ≫B^{0.9}; each involved modulus is a fixed power of L. Siegel–Walfisz gives the true-prime main term li(interval)/φ(Mt) times the independent uniform *unit* CRT residue probabilities, with arbitrary inverse-log precision. Errors here are proportional to the interval scale B/(cA∏_{i<j-1}b_i) up to the prescribed inverse log and thus safely summable (Σ W_1(A)/A grows at most a fixed power of L). The interval length is comparable to this scale; no uniform estimate for genuinely short prime intervals is required. There is no distribution assumption on multiple prime forms at this step.

In each block on the remaining primes, each of the at most j active forms excludes at most one of ℓ−1 units. Primes ≤4j+10 are already settled. The mean µ of the *union* hit count N is O_j(1) per block and the probability Z_block of no hit is ≥c_j>0. The model is independent across its primes. If a gap of degree R is distinguished in that block, its product with all other uppers is at most binom(N,R) 2^{(j−1)N}. Its expectation is at most exp(O_j(µ))(2^{j−1}µ)^R/R! by expanding over subsets of R independent hits. Dividing by Z_block and summing these errors over block numbers and the fixed j tests costs <1/2 for m_0 sufficiently large. Block independence in the CRT main term therefore gives E V_all ≥ (1/2)∏ Z_block. For ℓ outside Mt the union of active forbidden residues has size at most the number of active forms, so Mertens and the summable squares imply ∏Z_block ≫_j ∏_i(1/log w_i). The factors c_(w_i) exactly restore the logarithmic order lost here.

Collecting the base genuine-prime denominator L, the j normalized true prime logarithms, the low-marker harmonic losses H^{-C}, the last c harmonic supply ≫1, and the dense A mass gives
```
    B L^{-(j+1)} × L^{1−δ(a)} H^{-C'} = B L^{-(j+δ(a))} H^{-C'}.
```
This proves (1) and closes the hard marker induction for both signs. In particular at j=3 and λ=1 the original fixed-place positive reading receives at least B/[L^{77/24}H^C] from actual prime/composite rows, while its full finite-twin upper is O(B/L^{77/24}). This is a match in the exponent of log B, not a strict surplus.

**Boundary of the conclusion.** The construction measures the original fixed-place object and saturates its first-logarithm upper exponent under finitely many twins. Its explicitly built nonterminal population is itself subject to that ceiling. Neither this result nor comparing deep false branches with one another establishes a lower bound that exceeds the ceiling.
