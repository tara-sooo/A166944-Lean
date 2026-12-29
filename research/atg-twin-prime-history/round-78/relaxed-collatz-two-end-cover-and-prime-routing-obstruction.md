# R78: relaxed Collatz two-end covering and an actual prime-routing obstruction

This note reads the supplied December relaxed-Collatz references and tests their two-end finite-strip induction against genuine prime genealogies. We give a positive relaxed prime-genealogy reachability theorem, a quantitative obstruction to transferring a finite or slowly growing menu of prime-only two-end moves, and the actual side-branch cost of the positive construction. The prime predicate and the original stopped directed genealogy remain distinct. No independent low-history source at natural twin density or new twin endpoint is claimed.

## 1. Scope of the cited relaxed theorem

We examined:

- Valentin Strach, *Syracuse relâchée : quand on a le choix, on atteint toujours 1*, [25 December 2026 article](https://progresser-en-maths.com/conjecture-de-syracuse-relachee/), especially the changed rule, offset sum, and two-end cutting sections.
- The accessible repository [Leeham06972452/relaxed-collatz-conjecture](https://github.com/Leeham06972452/relaxed-collatz-conjecture), its [paper.tex](https://raw.githubusercontent.com/Leeham06972452/relaxed-collatz-conjecture/main/paper.tex), [main Lean statement file](https://github.com/Leeham06972452/relaxed-collatz-conjecture/blob/main/lean/RelaxedCollatz.lean), [Path.lean](https://raw.githubusercontent.com/Leeham06972452/relaxed-collatz-conjecture/main/lean/RelaxedCollatz/Path.lean), and [Lean README](https://raw.githubusercontent.com/Leeham06972452/relaxed-collatz-conjecture/main/lean/README.md). Its Lean documentation identifies the paper from commit 189787878d2ee7be52b8c8bfd7e0cccffb268001. The manuscript attributes the proof to GPT-6.3 Astra; the repository is maintained under Liam Price's account.

The allowed relaxed steps are the affine increase \(U(x)=3x+1\) at **either parity** and halving \(D(x)=x/2\) at an even input. The increase at even inputs is the additional operation relative to the ordinary Collatz iteration. The paper's Theorem 1.1 is reachability from every positive integer \(n\) to every positive target \(w\) coprime to 3, not convergence of the classical deterministic iteration. Proposition 1.2 is a counted-word assertion. The Lean Step, Reach and Runs in Path.lean express those legal natural-number steps and their closures/counts. In RelaxedCollatz.lean, prescribed_counts supplies the counted-word assertion, reach_coprime asserts Reach n w under positivity and Nat.Coprime w 3, and relaxed_collatz specializes to target 1. The repository documents a Lean/mathlib 4.28.0 build and kernel replay including the finite covering without sorry or native_decide, and states dependence only on the three usual axioms. We inspected the public statements and method, but did not independently run that large build or its 37-module replay.

The French article also discusses the \(3n-1\) relaxation. The public Price paper and checked natural-number Lean statements above are the **positive \(3n+1\)** reachability result. We do not attribute that additional negative-sign or \(3n-1\) assertion to this checked formalization. The original conjecture likewise remains distinct.

### The two-end arithmetic criterion

For counts \(a\) of \(U\) and \(b\) of \(D\), the end-to-end rational map of any fixed word is
\[
 y=\frac{3^a x+C}{2^b},\qquad
   C=\sum_{\nu=1}^a3^{a-\nu}2^{f_\nu},
                 \quad 0\le f_1\le\cdots\le f_a\le b .
\]
The crucial fact in the paper's Section 2 is **integrality at the endpoint is enough** for the counted word between positive integer endpoints. A reduced fraction whose denominator has positive power of 2 cannot return to an integer: the multiplier 3 is odd, so \(U\) preserves the positive 2-denominator exponent, while \(D\) increases it. Thus a rational word meeting the offset equality automatically never made an illegal odd halving. The corresponding formal wordAux_sound/word_sound reasoning is visible in Path.lean (oddness of \(3^a\) is used in the halving branch).

The continuous coordinates are \(r=2^b/3^a\), \(d=ry-x-1/2\), and \(\rho=133/200\). The criterion uses \(r\ge\rho\) and the specified interval union \(\mathcal W_x\) determined by \(x\bmod128\). Once \(x\ge w\), irrationality of \(\log_2 3\) gives arbitrarily accurate \(r\) fitting an open component of that window.

The arithmetic proof removes a short prefix and a short suffix. If their offsets and counts are \(c,e\) and \((i,k),(j,w_0)\), respectively, the new endpoints and coordinates are
\[
 X=(3^i x+c)/2^k,\qquad Y=(2^{w_0}y-e)/3^j,\qquad
 r'=r\,3^{i+j}/2^{k+w_0},
\]
\[
  d'=\frac{3^i}{2^k}(d-A-rB),\quad
  A=\frac{c+2^k/2}{3^i}-\frac12,\quad B=e/2^{w_0}.
\]
Legality of the removed words, integer endpoints, the unit target condition and the new window are checked via finite binary/ternary residues and strip inequalities. Strong induction pays \(i+j\ge1\) of the original \(U\) count; extra terminal halvings normalize \(r\in[\rho,2\rho)\), and small remaining counts are handled directly. Lemma 2.2 is the finite-cover input. The paper reports explicit verification of 71,958 block pairs with a finite strip decomposition, and the Lean documentation explains its certificate reconstruction. Crucially the finite certificate concerns actual legal relaxed words on integers. It is not a rule saying arbitrary rational affine prime endpoints automatically have prime intermediate values.

## 2. A finite (indeed growing) menu cannot guarantee analogous prime moves

Keep the original genuine stopped prime genealogy: for true prime \(p>3\), \(e(p)=1\) or \(-1\) according as \(p\equiv1\) or \(-1\bmod6\), and \(D(p)=p-2e(p)\). A true twin terminal stops. A nonterminal has every true prime factor of its composite \(D(p)\) as a child, with literal multiplicity. A prospective forward step with chosen integer cofactor \(m\) replaces \(p\) by \((p-2e(p))/m\), which must be an integer **prime**. A prospective reverse step at prime label \(x\) proposes \(m x+2s\), \(s\in\{1,-1\}\); it must be prime, have eligible sign \(s\), and have a genuine child edge to \(x\). We allow these reverse candidates in the following relaxed routing test, not as original directed genealogy steps.

A concrete obstruction is visible before any inequalities: the integer identity \(247-2=5\cdot7^2\) would give the algebraic two-step route \(5\to247\to7\), first with cofactor 49 and then with cofactor 35. Both endpoints are true primes, all displayed numbers and divisibilities are integral, and the middle sign is \(+1\). But \(247=13\cdot19\) is composite. This is not a genuine prime route. Unlike a positive power of 2 in a rational Collatz denominator, compositeness of an intermediate integer is not an absorbing obstruction under integer divisions.

The following quantitative theorem explains why a finite strip menu with prescribed cofactor formulas cannot fix that problem merely by testing additional fixed endpoint residues.

**Bounded-cofactor obstruction.** Fix a positive integer \(M_0\) and any reduced endpoint residue class modulo \(M_0\), together with any compatible prime sign modulo six. Let \(L=\log X,H=\log L\). For some absolute sufficiently small fixed \(c>0\), put \(K=\lfloor cL/H\rfloor\). Under the published Dirichlet GRH input used in previous rounds, there are arbitrarily large true primes \(x\) (indeed a positive AP population in any prescribed fixed-proportion subinterval of \([X,2X]\) for sufficiently large \(X\)) in that original endpoint residue/sign class such that, simultaneously for every integer \(1\le m\le K\) and \(s=\pm1\):

1. \(m x+2s\) is composite;
2. whenever \((x-2s)/m\) is integral, it is composite.

In particular such a prime has no genuine first forward or reverse prime-edge step using any of these bounded cofactors, even if we allow the undesired sign candidates as an enlargement. For a fixed finite menu only, ordinary Dirichlet's theorem gives arbitrarily large such primes without GRH.

**Proof.** Incorporate the prescribed endpoint residue and sign into a single reduced class modulo \(M_*=\operatorname{lcm}(6,M_0)\). For every pair \(m,s\) in the menu choose a separate fresh prime \(\ell_{m,s}>K\) not dividing \(M_*\). Also choose two more separate fresh primes \(\ell_s>K\) for the forward tests. By PNT all these \(2K+2\) primes may be chosen at most \(C K\log(2K)\) for fixed \(C\) and sufficiently large \(K\), after avoiding the fixed primes of \(M_*\).

Impose the additional congruences
\[
            x\equiv-2s\,m^{-1}\pmod{\ell_{m,s}},\qquad
            x\equiv2s\pmod{\ell_s}.
\]
Here \(m^{-1}\) exists since \(\ell_{m,s}>K\ge m\). Every prescribed residue is reduced. CRT gives one reduced class modulo
\[
          Q=M_*\prod_{m,s}\ell_{m,s}\prod_s\ell_s,\qquad
              \log Q\le(2c+o(1))L .
\]
Take \(c\) sufficiently small that \(Q\le X^{1/4}\) for large \(X\). In any fixed-proportion subinterval of the stated \(X\)-dyad the GRH prime main is of order \(X/(L\phi(Q))\), which dominates its \(O(\sqrt X L^{O(1)})\) error by a fixed power margin. There are genuine primes \(x\) in the combined class, with this same quantitative lower. If \(K\) is fixed instead, \(Q\) is fixed and the ordinary prime AP theorem suffices.

Each \(m x+2s\) is divisible by \(\ell_{m,s}\), and it is larger than that prime on the large interval; hence composite. If \((x-2s)/m\) is integral, then \(\ell_s\) divides its value because \(\ell_s\nmid m\), and its positive value is at least \((X-2)/K\gg\ell_s\), hence composite. This proves all assertions. In particular \(x\pm2\) are composite, so these source primes are not an inadvertent supply of new twin endpoints. The obstruction leaves the genuine ordinary child factors with unbounded cofactors intact. End proof.

For a prime-path analogue of the Price construction, any fixed finite list of short words in these endpoint factor maps requires a first nontrivial forward or reverse step at one endpoint, using some bounded cofactor. The theorem produces actual true endpoints for which every such first step is unavailable. The menu can in fact be enlarged to all cofactors up to the growing \(K\) just proved. Endpoint movement through a different global operation, or a cofactor selected from an unbounded actual factorization, is not covered by the theorem.

The obstruction remains even if one retains the form of the continuous strip coordinates. Choose two distinct genuine large primes \(x,y\) from their respective combined CRT APs, in fixed small subintervals of the same \(X\)-dyad whose ratio is close to one. The GRH count just proved permits independent choices in these two subintervals and with any original compatible endpoint residues. In particular \(x/y\) lies well inside \((\rho,2\rho)\). The original \(x\bmod128\) can be prescribed as any compatible odd residue. Every Price window for that residue contains a nondegenerate open component. The positive real interval of \(r\)'s putting \(ry-x-1/2\) in that component is nonempty, lies inside \((\rho,2\rho)\) for large \(X\), and contains \(2^b/3^a\) for some arbitrarily large \(a\ge2,b\ge0\), by exactly the irrational-rotation argument. Both true prime endpoints have the required local classes and continuous window coordinates; yet no bounded first prime move is possible from either end. This does not challenge the original Collatz covering, whose state predicate and operations are different. It challenges a transplant in which the finitely many local endpoint formulas were asked to ensure genuine prime intermediate steps without new primality input.

This connects to R69--71. R69 excludes much of the originally specified low-history tag correspondence under rough-composite substitution; R71 preserves all proper tag AP marginals while eliminating the final joint tagged event in nonnegative controls. Here even the original genuine prime endpoints themselves can be chosen to defeat every one of a bounded family of proposed local prime moves. Neither finite residue coverage nor endpoint composition of affine identities substitutes for a true prime intermediate.

## 3. Positive relaxed prime-genealogy reachability and its actual side cost

If we instead permit reverse traversal of **genuine** prime-child edges without a bounded cofactor restriction, the analogue of relaxed reachability is simple and true.

**Common actual ancestor.** For any two distinct genuine primes \(x,y>3\) there exist infinitely many true prime nonterminals \(P\) having both \(x\) and \(y\) as genuine literal children. Indeed take
\[
                      P\equiv1\bmod6,\qquad P\equiv2\bmod xy .
\]
This is a reduced CRT class. Ordinary Dirichlet gives infinitely many actual primes therein. For all sufficiently large such primes, \(D(P)=P-2=xy a\) is composite, and both genuine factors are children. Thus permitting reverse traversal of true edges yields \(x\to P\to y\); identical endpoints require no move. This is relaxed reachability on the true prime genealogy, not reachability in its original decreasing directed graph. Terminal nodes may be reached through reverse edges without adding a new terminal label. This property holds independently of whether the twin endpoints are finite or infinite.

There is a quantitative side-history version using the existing inputs rather than forgetting the other children of the common ancestor. Fix \(\epsilon>0\), put \(M=xy,\ Z=M^{2+\epsilon}\) for \(M\to\infty\). On the actual primes \(P\in(Z,2Z]\) in the above class, the modulus \(M\le Z^{1/(2+\epsilon)}\) is strictly below one half, and published Dirichlet GRH gives
\[
            B(M)\sim \frac{Z}{2\phi(M)\log Z}.
\]
The true cofactor is \(a=(P-2)/M\). For the fixed compensated \(G\) of R67--76, R74's raw positive absolute-charge estimate (or the earlier strict-sub-half version) applies at \(d=M\), uniformly since \(M/\phi(M)\) is bounded for the product of two primes greater than three. The actual square of the residual literal absolute charge
\[
                         A(a)=\sum_{q\mid a}v_q(a)|G(q)|
\]
has sum \(O((Z/(\phi(M)\log Z))\log Z)\) on this same AP. Its true relative lower above and Markov give \(A(a)\le C_G\sqrt{\log Z}\) on a fixed positive fraction of the actual parents, for a sufficiently large constant. On those genuine paths \(x\to P\to y\) with the true side branches retained,
\[
                   G(P)=G(x)+G(y)+O_G(\sqrt{\log Z}),\qquad
                   \log P=(2+\epsilon)\log M+O(1).
\]
This is a real prime-supported controlled-cost two-arm construction. If both endpoint histories are fixed-proportion low, the source deficit is preserved additively but its height fraction is diluted by \(1/(2+\epsilon)<1/2\). It is exactly the kind of multiple-source true-root mixture controlled by R75, rather than a way to improve its leading rate. The incidence \(x\to P\) is still upward and so is not an allowed original prime-history descent.

A terminating/returning low-cost whole-prime-tree protocol does not follow from this relaxed path property. The extra factors \(a\) may contain other true primes and their full histories. Even with the square-root absolute charge upper, they are not turned into prescribed new terminal labels. The original graph strictly decreases along its nonterminal child edges. Its genuine terminal pairs are determined by the primality of the eligible neighbor, not by relaxed connectivity.

## 4. Consequence for the attempted two-end transfer

The Price two-end induction proves a result in a graph of affine integer moves, where endpoint integrality certifies intermediate legality and the two end blocks belong to a finite universally adequate menu. The growing-menu obstruction above shows that the analogous premise is false for actual prime-only child edges and their reverses, already at the first nontrivial step. The common-ancestor construction shows that dropping the bounded-menu demand and allowing arbitrarily large actual reverse moves can restore reachability, but the arithmetic price is a larger genuine prime AP, with side branches and a controlled log-height fraction strictly below one half in the uniform GRH realization. It does not bypass the prior actual rare-source rate ceiling.

A productive analogue would have to supply true intermediate prime birth (for instance a suitable relative AP or multi-source cofactor selector with growing multipliers), together with the cost of every remaining side branch. Continuous strip geometry and congruence legality may still organize such a selection, but cannot by themselves provide its prime availability. The new obstruction proves this for a bounded or slowly growing local-menu architecture, not for every possible analytic mechanism using adaptive genuine prime factors. No new independent fixed-linear low-history source, twin endpoint or classical Collatz result is claimed.
