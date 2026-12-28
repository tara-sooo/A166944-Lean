# Collatz periodic coding and actual signed prime paths: two precise one-way comparisons

The twin-prime problem remains the objective. This note gives an actual abundance of prescribed 2-adic prime-path words and a Diophantine obstruction to certain close high mergers. Neither conjecture is made equivalent to the other. The prime-path supply uses the externally stated Hughes marked comparison, not a Collatz conjecture or a new high-prime correlation assumption.

## 1. What the original Collatz periodicity argument uses

For the accelerated odd Collatz map write x_(i+1)=(3x_i+1)/2^{a_i}, a_i=v_2(3x_i+1)≥1. Put A_i=Σ_{j<i}a_j and A=A_k. A proposed positive odd cycle of k such steps must satisfy

    (2^A−3^k)x_0 = Σ_{i=0}^{k−1} 3^{k−1−i} 2^{A_i}.       (1)

This follows by straightforward composition, with the proposed closing equality x_k=x_0 included. In particular each finite valuation word has at most one rational candidate for that closure; it need not be an integer with that word. Also, without imposing closure, the inverse iterates x_i=(2^{a_i}x_(i+1)−1)/3 on odd 2-adic x_k give exactly one residue class mod 2^{A+1} of starts with this exact valuation word. This is the simple local coding behind the more general parity conjugacy of Bernstein–Lagarias, Eqns. (1.3),(1.5). The alternating integer affine-word method of Böhm–Sontacchi is a related fixed-length analysis.

For a positive cycle, multiplying every real ratio instead of composing gives

    0 < A log 2 − k log 3 = Σ_i log(1+1/(3x_i))
                             < k/(3 min_i x_i).            (2)

The two logarithmic bases are fixed. Diophantine lower bounds for a NONZERO linear form in these two logs, combined with further information about hypothetical cycles and continued fractions, underlie the actual cycle restrictions of Simons–de Weger (2005), §§1–6. Their Theorem 3(a),(b) concerns finiteness at fixed number m of local minima and exclusion of nontrivial cycles for the stated finite range of m. We use the primary paper's conclusions in their printed scope, not as an assertion of the latest computational cutoff or an exclusion of every possible cycle. In particular m is not k and these are conditional restrictions on closed orbits, not a source of positive periodic orbits.

For the actual prime history choose a parent p_i prime>3 and one prime child p_(i+1) of D(p_i)=p_i−2e_i, e_i=±1 according to p_i mod6. Then for an actual integer cofactor b_i,

    p_i=b_i p_(i+1)+2e_i,  b_i prime to 6;
    e_(i+1) ≡ −e_i b_i mod6.

Writing z_i=e_i p_i and ε(b)∈{±1} for b mod6, this is z_i=2−ε(b_i)b_i z_(i+1), and z_i≡1 mod6. In particular these signed affine multipliers are all odd and are 2-adic UNITS. Specifying the b-word and the sign of its last vertex gives a single congruence cylinder for p_0 modulo 6∏b_i in the relaxed integer equations, by backwards composition. It does NOT select a unique 2-adic class modulo a growing power of two: the multiplier product is odd. Also the prime-child relation is a branching relation, not a single shift conjugacy; different b-choices can occur at one actual parent. E.g. 853−2=23·37 gives two actual nonterminal children.

If every parent on the path is nonterminal, b_i≥5 and hence p_(i+1)<p_i. Multiplying the actual relations on a closed single-prime path would give ∏b_i=∏(1−2e_i/p_i). The actual strict descent already excludes such a closed nonterminal path. This is not the missing positive twin-cycle existence. In particular (2)'s fixed two logarithmic bases are absent in variable-prime cofactor products. We now make the local distinction quantitatively on real prime words, and identify one case in which a fixed-base Diophantine bound DOES transfer.

## 2. Actual abundance of all growing 2-adic residue words, even closed ones

Use the near-edge actual tagged transfer proved in the separate note **RARE_PRIME_TAG_TRANSFER.md**, equation (3), including its uniform root-class version for Q=3·2^m≤(log X)^γ. It gives a main X/φ(Q) times the actual selected child-prime harmonic tag mass, with relative O((log X)^{-δ}) and additive O_A(X/(log X)^A); the latter can be chosen first at arbitrary fixed A. This uses only the externally stated Hughes comparison and the proven first-mark defect estimates. In particular it is stronger for rare tags than an ordinary fixed-limit entrance distribution, but not an individual polynomial-size tag guarantee.

**Code supply.** Fix k and a fixed β∈(1/2,1). Uniformly for every choice of signs e_0,...,e_k and odd residues r_0,...,r_k mod 2^m, with 2^m≤L^γ, there are at least

    ≫ X / [ L^(k+1) φ(3·2^m)^(k+1) ]                       (4)

distinct actual prime roots p_0∈(X,2X] having one actual prime-child history
p_0,...,p_k, with p_i in (X^{β^i},2 X^{β^i}], sign e_i and residue r_i mod 2^m. Every one of these k+1 actual primes can be required to be nonterminal. At every transition p_(i+1) is the unique largest prime factor of D(p_i).

To prove it let Y_i=X^{β^i} and let R_i be the unit class modulo Q of the prescribed residue and mod3 sign. Start with true primes p_k∈(Y_k,2Y_k], p_k≡R_k(Q), additionally p_k≡2e_k mod t_* for one fixed prime t_*>3. Their count is ≫Y_k/[L φ(Q)] uniformly by Siegel–Walfisz in the fixed-extra multiple of the polylogarithmic modulus. This extra class makes D(p_k) genuinely composite. Induct backwards: use (3) at Y_i with d<β and tag the indicator of exactly the already constructed true p_(i+1) cohort. The whole child dyad is in its allowed near-end range for large X; its harmonic mass is at least its count divided by 2Y_(i+1). It follows that the log-weighted parent incidence count is ≫Y_i/φ(Q) times this harmonic mass, since the tag mass has a fixed inverse-log lower and the arbitrary A in (3) can be chosen beforehand large enough for the fixed k and γ. Each parent counted has a single such child, because the child exceeds the square root of 2Y_i+2. That child is strictly below D(p_i), because β<1, so the parent is genuinely nonterminal. Removing the root log weight proves the claimed induction and (4). In particular the theorem is uniform over the possible residue words at each scale, not a statement about separate selections of roots for different positions.

Take r_k=r_0 (and even e_k=e_0 if desired). There is then a large actual nonterminal population with an EXACT local return mod 2^m, for m growing at least as a fixed small multiple of loglog X, all on the same actual descending paths, while p_k≠p_0. One may also prescribe every successive v_2(p_i−p_(i+1))<m by choosing compatible residues beforehand. These measurements are prime-path residues and differences, NOT Collatz exponents v_2(3x+1), and no conjugacy between the two problems is asserted. The result strengthens the previous near-return comparison to genuine prescribed finite local words, not merely approximate spectral data. It does not produce any actual new terminal.

## 3. A one-direction fixed-log Diophantine restriction that really does transfer

There is a useful positive application of the same kind of fixed-base lower bound as in (2). Fix a finite set of actual primes S and a constant η>0. Suppose two actual nonterminal prime paths from p,p'∈[X,2X], |p−p'|≤X^{1−η}, arrive at the SAME actual high child t≥X^η (their lengths need not be equal or fixed). Let A,A' be the products of their actual complementary cofactors b_i. Assume only that A/A' is an S-unit: the cofactor products' contributions outside S cancel EXACTLY. This permits arbitrary nonterminal offshoot primes if their total products there coincide; it is much weaker than requiring every offshoot to be terminal.

Then for X sufficiently large depending on S,η,

    A=A'.                                                    (5)

Indeed from the affine chain p_i=b_i p_(i+1)+2e_i and b_i≥5, backwards composition gives p/A=t+u, p'/A'=t+u', with |u|,|u'|≤2Σ_{j≥1}5^{-j}=1/2. Also A,A'≪X/t. Hence

    |log(A/A')| ≤ |log(p/p')| + |log(t+u')−log(t+u)|
                 ≪ X^{−η}.

If A/A'≠1, write log(A/A')=Σ_{r∈S} n_r log r with integer n_r of size O_S(log X), since A,A'≪X. The fixed-real-field linear-form theorem of Matveev yields a lower bound ≫_S(log X)^{−C_S} in this nonzero case (equivalently apply its multiplicative form to A/A'−1 and compare near 1). These bounds contradict for large X. This proves (5) without a restriction on path length. It is an actual quantitative prohibition on certain high mergers with *unequal* cofactor products; the hypothesis is not simply equality of final leaf labels.

If the products are equal, the differing signed offsets may still distinguish the two histories. Actual equal-cofactor products, variable ordering, and high-cofactor paths whose S-outside products have NOT been proved equal are explicitly outside the contradiction. In particular finite twins supplies a finite terminal palette but does not imply that the complementary cofactors of a high unfinished prefix are supported on that palette, or cancel outside it upon comparing different roots. Nor does equality of the eventual low terminal profile furnish the high shared child t in this argument. Those are the missing hypotheses for turning this real Diophantine restriction into a twin-prime return theorem. The fixed-log argument excludes a conditional kind of merger; it does not infer that a new cycle occurs.

### Primary source scope

- C. Böhm and G. Sontacchi, *On the existence of cycles of given length in integer sequences ...*, Rend. Accad. Naz. Lincei 64 (1978), 260–264, [original publication record and archived paper](https://www.bdim.eu/item?id=RLINA_1978_8_64_3_260_0). The fixed-length context is from the original archive record; formula (1) was derived here, not attributed to an unchecked theorem number.
- D. J. Bernstein and J. C. Lagarias, *The 3x+1 Conjugacy Map*, §1, equations (1.3),(1.5), [authors' primary full paper](https://websites.umich.edu/~lagarias/doc/bernstein.pdf).
- J. Simons and B. de Weger, *Theoretical and computational bounds for m-cycles of the 3n+1-problem*, Acta Arith. 117 (2005), 51–70, [publisher's original paper](https://www.impan.pl/shop/publication/transaction/download/product/82263?download.pdf=), especially Theorem 3 and §§2–6. Their restrictions concern hypothetical positive cycles and fixed m.
- E. M. Matveev, real-field linear-form theorem in Izv. Math. 64 (2000), Corollary 2.3, [original](https://www.mathnet.ru/links/11696330cc866d273c92c771a63da235/im314_eng.pdf); the fixed-base dependence is the one used here, as previously in Round 16's exact-swaps estimate.
- Scott D. Hughes, *Two-point Chowla and multiplicative functions at shifted primes*, [arXiv:2612.15815v1](https://arxiv.org/html/2612.15815v1), Lemma 14 and Theorem 12. These statements are externally used; this note does not independently certify the preprint.
