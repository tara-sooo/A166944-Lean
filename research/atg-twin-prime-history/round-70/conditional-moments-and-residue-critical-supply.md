# R70: actual conditional higher moments and uniform residue-class critical weighted supply

We strengthen the R67 true prime-conditioned cofactor square bound to every fixed even moment. With the genuine tilted rare-child source, this supplies critical weighted prime roots in every fixed reduced residue class (indeed uniformly at every fixed polynomial-logarithmic modulus). This is an actual weighted lower on a specific negative-history cohort, not an equidistribution statement for all rare tails. We connect it to the R69 residue-gated grammar and distinguish new actual-root information from syntax reachability.

## 1. Input and genuine conditional higher moment bound

Let \(G\) be a fixed completely additive slope-zero real log-bounded observable of the true stopped histories satisfying R55's fixed Gaussian-moment hypotheses: bounded terminal rewards and bounded local shift discrepancy. The required nondegenerate Gaussian lower for the source will be used below; the upper here only needs the fixed absolute moments. In particular
\[
 E_{\pi_s}|G|^j\ll_{j,G}s^{j/2},\qquad
 \sum_{5\le q\le e^s}\frac{|G(q)|^j}{q}\ll_{j,G}s^{j/2}
                           \quad(j\ge1\text{ fixed}).            \tag{1}
\]
The second follows by ordinary reciprocal dyadic summation; odd absolute orders follow by interpolation. These are the R55 finite-terminal or fixed compensated slope-zero conclusions, using their stated Hughes inputs.

Fix \(0<\theta<1/2,\ D_0<\infty\), and put \(v=\log X\), \(A_0=X/d\). For a six-unit \(d\le X^\theta\) with \(d/\varphi(d)\le D_0\), and \(e=1\) or \(-1\), let \(\mathcal P_{d,e}\) be the actual \(X<p\le2X\) primes with
\[
 p\equiv e\pmod6,\qquad p\equiv 2e\pmod d,\qquad
 a=(p-2e)/d .
\]
The cofactor is a six-unit (the bounded endpoint changes to its interval are harmless). Published Dirichlet GRH (OpenAI/math family #384) gives the uniform genuine AP count \(|\mathcal P_{d,e}|\sim X/(2v\varphi(d))\asymp A_0/v\). For \(e=1\) R67 routing's relative-many-child-deficits-and-conditional-cofactor-variance proof establishes this and the conditional square bound. We claim the following uniform extension to each fixed even \(m\ge2\):
\[
 \boxed{\qquad
 E_{\mathcal P_{d,e}}|G(a)|^m\ll_{m,\theta,D_0,G} v^{m/2}.
 \qquad}                                                        \tag{2}
\]
The sign change \(e=-1\) only changes the fixed affine constant from \(+2\) to \(-2\) in the genuine parent form. All congruences remain reduced and the distinct-root sieve below remains valid.

For the proof choose a small fixed \(\nu>0\) with \(\theta+m\nu<1/2\). For any six-unit \(\ell\le X^{m\nu}\), the true event \(\ell\mid a\) is the reduced prime progression with modulus \(6d\ell\) and residue \(2e\bmod d\ell,\ e\bmod6\). Dividing its GRH count by the true parent count gives
\[
 \Pr_{\mathcal P_{d,e}}(\ell\mid a)
       =\frac{\varphi(d)}{\varphi(d\ell)}
                          +O(X^{\theta-1/2}v^{C_0}),
 \tag{3}
\]
uniformly. The ratio of totients is multiplicative over coprime parts of \(\ell\), and for each prime power in \(\ell\) is at most \(1/\varphi(q^k)\), even when \(q\mid d\).

First keep just the first occurrences of actual primes \(q\le X^\nu\) in \(a\). Expand the even \(m\)-th power of their signed sum by partitions of equal-prime labels, and upper bound absolute coefficients in the expansion. Product moduli of all retained terms are \(\le X^{m\nu}\); the number of ordered terms is \(\le X^{m\nu}\) and each coefficient is \(O(v^m)\). The total error in (3) is a fixed negative power of \(X\) after the strict exponent margin. For a block of size \(j\), its absolute harmonic main sum is bounded by \(O(\sum_q |G(q)|^j/q)\ll_j v^{j/2}\) by (1). Multiplicative factorization at distinct labels therefore gives \(O_m(v^{m/2})\) for each partition; there are only a fixed number. This bounds the genuine even moment of the small first-copy sum. No Gaussian hypothesis with dimension or order growing in \(X\) is used.

For extra prime powers \(q^k\mid a,\ k\ge2,\ q^k\le X^\nu\), perform the same \(m\)-way expansion with absolute values. Each lcm is \(\le X^{m\nu}\). For a given prime block the ratio is \(O(1/q^{k_{\max}})\); the number of exponent tuples with given maximum is polynomial in it, so the sum over \(q,k_{\max}\ge2\) times the fixed power of \(\log q\) converges. This gives a bounded \(m\)-moment for the retained extra-copy contribution, with the same GRH error argument. Any omitted power \(q^k>X^\nu,\ k\ge2\) appears in the actual cofactor with conditional probability at most \(O(v/q^k)\) by counting ordinary multiples in the cofactor interval, using the true lower \(|\mathcal P_{d,e}|\gg A_0/v\); powers exceeding \(2A_0+O(1)\) are impossible. Summation of these probabilities costs \(O(v X^{-\nu/4})\), by \(\sum_{q,k\ge2}q^{-3k/4}<\infty\). The absolute whole extra-copy cost is \(O(v)\) on each row; the omitted repeated-power moment is therefore negligible.

For the remaining large distinct factors \(q>X^\nu\), their number in \(a\) is bounded by a fixed constant. Write \(a=bq\) and split the cofactor \(b\) into dyadic blocks \(B_1\le b<2B_1\). The variable \(q\) is in a containing fixed-ratio interval of scale \(Q=X/(dB_1)=A_0/B_1\). Each contributing \(Q\) has \(\log Q\asymp_\nu v\). Define \(f_{d,e}(q)\) as the count of b in that block such that the actual \(dbq+2e\) is prime in the parent interval (ignore the exact endpoint constraints for the upper). R67 routing's elementary second-moment sieve gives, uniformly in \(d,e\),
\[
 \sum_{q\ {\rm prime}} f_{d,e}(q)^2
       \ll Q\left(B_1/v^2+B_1^2/v^3\right).                      \tag{4}
\]
For clarity the proof works with \(e=-1\) also: expand in \(b,b'\), use the two or three distinct prime forms \(q,dbq+2e,db'q+2e\). Their rational roots are distinct for unequal \(b,b'\). Away from the fixed 2,3, exceptional poles divide \(dbb'(b-b')\) in the three-form case. The singular factor at \(d\) is bounded by \(d/\varphi(d)\le D_0\), and the remaining factors in each multiplier and their nonzero difference have all fixed bounded moments when averaged (expand \(\prod_{\ell\mid n,\ell>3}(1+C/\ell)\) over squarefree divisors; the expected reciprocal series converges). Fixed-dimensional upper sieve, Hölder for the multiplier averages, and \(Q\) polynomial-long give exactly (4), including the diagonal. These are fixed two- or three-form **uppers**, not a new prime-pair distribution theorem.

By the actual prime bound (1) at order \(2m\), and PNT at \(Q\),
\[
 \sum_{q\ {\rm prime}\asymp Q}|G(q)|^{2m}\ll_m Q v^{m-1}.
\]
Cauchy with (4), divided by the true count \(|\mathcal P_{d,e}|\gg Q B_1/v\), bounds the contribution of this block to the conditional sum of \(|G(q)|^m\) by
\[
 O_m\left(v^{(m-1)/2}/\sqrt{B_1}+v^{(m-2)/2}\right).
\]
There are \(O(v)\) blocks and the dyadic sum of \(B_1^{-1/2}\) is bounded. The sum is \(O_m(v^{m/2})\). The bounded number of large distinct factors allows the same estimate for the \(m\)th power of their sum by the usual finite-sum Hölder inequality. Combine all parts by the \(L^m\) triangle inequality to prove (2). Constants depend on the fixed exponent margin and order; no uniform growing-moment statement is intended.

## 2. Critical pressure in every actual reduced residue class, uniformly to any fixed log power

For now assume finite \(E\), and take any fixed positive terminal leaf cost \(F_w=\sum_{t\in E}w_tN_t\), with slope \(b=\sum c_t w_t>0\). Use \(G=F_w-b\log\). It has bounded true terminal values and is nonzero modulo log: the nonterminal shift equality on all large roots rules out a nonzero multiple of log, while each terminal cost is positive. The R55 positive variance/Gaussian conclusions therefore give the nondegenerate fixed-cohort source needed in R67 routing. More generally the following proof applies to the actual fixed compensated cost \(F_w+b B_{Y_0}=b\log+G\) of R67 with its fixed slope \(b\) and nondegenerate Gaussian hypothesis, without assuming \(E\) finite. It is only in the finite-terminal/raw case that we identify this as the critical leaf weight of R69.

Fix \(C>0\) (arbitrarily large but fixed), \(j\ge1\) fixed, and allow any modulus \(M\) coprime to 6 with \(M\le v^C\), any reduced class \(r\bmod M\), and either sign \(e=\pm1\). We claim a positive constant \(\kappa\), with fixed data allowed in it, such that for all sufficiently large \(X\), uniformly over these moduli/classes,
\[
 \boxed{\quad
 \sum_{\substack{X<p\le2X\\p=e\bmod6,\ p=r\bmod M}}
          e^{-F_w(p)/b}
     \ \ge\ \frac{1}{\varphi(M)}
                \exp\!\left(\kappa v/\ell_{j+1}(v)\right).
 \quad}                                                         \tag{5}
\]
In the fixed compensated version use \(e^{-(F_w(p)+b B_{Y_0}(p))/b}\) instead. More precisely the lower is attained on an actual subcohort with \(G(p)\) between fixed negative multiples of \(v/\ell_{j+1}(v)\). Here \(\ell_j(s)=\log^{(j)}s\). This assertion does not compare the cohort weight to the possibly much larger weight in all other residues.

Proof: take \(z=(\log v)^2\), \(K=\lfloor\beta v/z\rfloor\) with a fixed \(0<\beta<1/4\). Apply the true R67 fixed \(j\) iterlog source at temperature \(\lambda=1/b\) in the single prime dyad \(e^z<q\le2e^z\). Its actual negative \(G\) bracket is \([-B_j z/\ell_j(z),-b_j z/\ell_j(z)]\), and the tilted reciprocal mass is at least \((2z)^{-1}\exp(\gamma_j z/\ell_j(z))\). Select \(K\) distinct such prime labels to form \(d\). As in R68, because the maximum atom is \(\exp(-z+O(z/\ell_j(z)))\) and \(K\) times this is negligible compared with the tilted mass, sequential selection and division by the exact \(K!\) multiplicity prove
\[
 \sum_d e^{-G(d)/b}/d
                   \ge \exp(\gamma'_j v/\ell_{j+1}(v)).           \tag{6}
\]
The entropy cost \(O(K\log v)=O(v/\log v)\) is smaller than the main exponent; the same unweighted reciprocal count has lower \(\exp(-O_j(v/\ell_{j+1}(v)))\) by R67. All products satisfy \(d\le X^{\beta+o(1)}\), \(d/\varphi(d)=1+o(1)\), and \(G(d)\) lies in the indicated negative bracket at the scale \(v/\ell_{j+1}(v)\). Every q in d exceeds \(v^C\) at large height, so \((d,M)=1\) automatically, uniformly over the allowed M.

In the actual prime progression \(\mathcal P_{d,e}\), impose the additional reduced residue \(p=r\bmod M\). GRH with the strict fixed power margin for \(d M\) gives its true count \(\sim X/(2v\varphi(d)\varphi(M))\) uniformly in d,M,r. In particular the actual subclass proportion in the base progression is \((1+o(1))/\varphi(M)\). Choose a fixed even \(m>2C+2\) and a fixed exponent \(\varepsilon\) with \(C/m<\varepsilon<1/2\). By (2),
\[
 \Pr_{\mathcal P_{d,e}}(|G(a)|>v^{1/2+\varepsilon})
                 \ll v^{-m\varepsilon}
                       =o(1/\varphi(M)).
\]
Thus at least a fixed proportion of the required reduced subclass survives the **actual** conditional cutoff, even when selected d is extremely rare. This step does not replace prime conditioning by an independent ordinary integer model. Its growing cutoff is \(o(v/\ell_{j+1}(v))\) for each fixed \(j\), so on retained parents the true nonterminal recurrence \(G(p)=G(d)+G(a)+O(1)\) preserves the two-sided negative bracket.

The real weight is \(e^{-F_w(p)/b}=p^{-1}e^{-G(p)/b}\) in the finite-terminal case, and the same identity holds for the compensated weight in the other version. For each d the retained prime weighted incidence contributes at least
\[
 \frac{c_0}{v\,\varphi(M)d}
                   e^{-G(d)/b}\exp(-O(v^{1/2+\varepsilon})).
\]
Every physical parent has at most \(O(v/z)\) distinct prime factors in the chosen band in its true \(D(p)\), hence at most \(2^{O(v/z)}\) labelled source products. Divide the sum of genuine incidences by this upper multiplicity, use (6), and absorb the factors \(v^{-1}\) and exponential losses into the strictly positive leading iterlog exponent. This proves (5). Using the unweighted reciprocal source count instead gives, on the very same selected cohort, a distinct actual prime count lower of order \(X/(v\varphi(M))\exp(-O_j(v/\ell_{j+1}(v)))\); this is not a residue equidistribution claim and its rarity may still exceed every fixed inverse-log loss. All constants and the moment order are fixed for the chosen C,j before \(v\to\infty\); no uniformity in a growing log-power exponent C is claimed. The fixed-M case requires only the second moment of R67, but (2) is what gives arbitrary fixed polynomial-log moduli.

## 3. Consequences for direct terminal exponents and local critical tests

For R69's critical weights \(0<z_t<1\), take \(w_t=-\log z_t\) and \(\sum c_t w_t=1\), so \(b=1\). The weight in (5) is exactly the original leaf weight \(\prod z_t^{N_t(p)}\). At modulus a fixed product of known terminal primes \(M\), the normalized signed residue is \(U_p=e p\). For any unit \(s\bmod M\), use \(r=e s\bmod M\); both signs occur by (5). Thus the critical weighted sum of actual internal prime roots diverges separately in **every fixed unit state** of this residue grammar. This is stronger actual information than divergence of the unconditioned total; it has been obtained by supplying the same weighted source on each genuine reduced progression, not by inferring weighted equidistribution from PNT.

More generally fix any finite list of distinct terminal gates \(t_i>3\), prescribed direct-child exponents \(k_i\ge0\), and a sign e. For actual large nonterminal roots the multiplicity of the direct leaf child \(t_i\) is exactly \(v_{t_i}(D(p))\). The conditions can be imposed by reduced progressions:
\[
 p\equiv 2e+t_i^{k_i}b_i\pmod{t_i^{k_i+1}},\qquad (b_i,t_i)=1 .
\]
If \(k_i>0\) the class is automatically reduced at \(t_i\); if \(k_i=0\) choose \(b_i\) also avoiding \(-2e\bmod t_i\), possible since \(t_i>3\). Any extra residue condition consistent with the exact exponent pattern can be combined by CRT. Even if the extra modulus contains higher gate powers, the compatible reduced classes have the same interpretation; use a single such class. Thus (5) yields divergent critical weight for every such compatible fixed direct-leaf pattern, and uniformly for patterns fixed within the stated polynomial-log modulus bound. It follows in particular that a fixed nonnegative weight depending only on finitely many parent residues and/or these finitely many direct-child valuations, positive at one compatible pattern, cannot make the critical leaf sum converge. The same holds for a moving such local test retaining at least one reduced class of modulus at most \(v^C\) with weight bounded below by a fixed inverse log-power, by the uniform lower (5). This is about local positive masks, not arbitrary signed weights whose positive and negative classes might cancel.

## 4. Why coordinatewise actual divergence is not automatically a new entropy contradiction

There is a distinction between actual prime-root divergence and **syntax** divergence of the residue-gated grammar. In the latter some seemingly stronger coordinate constraints already follow from reachability.

For example let \(M\) be squarefree, a product of fixed known terminal gates as in R69. Under the hypothetical finite terminal palette every unit normalized state \(u\bmod M\) has some actual nonterminal prime root of that state, by Dirichlet in \(p=1\bmod6,\ p=u\bmod M\) above the largest terminal. Fix one of its actual trees, of positive weight. Suppose internal syntax trees of state \(r\) have divergent total weight. To propagate this syntax divergence to any other unit state \(s\), choose a fixed auxiliary multiset of children whose residue product is \(b=(2-s)r^{-1}\bmod M\). Such a multiset is obtained by taking each gate leaf associated with a zero coordinate of b once, then multiplying by a fixed unit-state actual tree: the product of those gate leaves is zero exactly at the required coordinates and invertible at the other coordinates, so a unit residue can adjust all the nonzero coordinates by CRT. The extra unit tree ensures at least two children including the original tree. The map sending an arbitrary divergent r-tree to the root obtained by appending this fixed multiset is injective on unordered syntax types (remove its known copies); its weight is multiplied by a fixed positive constant and its root passes the gate into s. Thus syntax divergence of state r implies syntax divergence of every unit state.

The same padding argument works for a compatible **exact** direct-terminal-leaf exponent pattern: put precisely its required gate-leaf copies among the auxiliary children, with no others directly present, and solve the unit multiplier congruence on the coordinates where the product has not vanished (including modulo the higher powers of gate primes if these are used). The original divergent tree and adjuster can be internal unit-state trees. Under a compatible valuation pattern the residue after removing the prescribed powers is a unit on the remaining coordinates. This is exactly the CRT condition; Dirichlet supplies a fixed nonterminal tree at that adjuster unit state. Consequently syntax-only divergence also propagates to every such compatible direct pattern. It does **not** mean these artificially padded roots evaluate to prime numbers; the genuine prime supply (5) is needed for that stronger statement.

In particular, a proposed syntax upper bound proving finiteness of just one unit-state component, or just one such fixed direct pattern, already conflicts with total syntax divergence through this injection. The new true-prime lower is valuable for controlling actual coordinatewise comparisons and excludes local regularizing masks as described above. It does not create a new scalar entropy contradiction or supply a uniform Gram/finite-state contraction in R69.

All analytic dependencies here are the precise R55 fixed-moment/slope inputs, the original GRH AP and actual R67 tilt sources, and the explicit extension (2). No assertion of weighted equidistribution or new endpoint supply is made; the negative-history cohorts can have subpower but super-logarithmic rarity, consistent with the finite-terminal alternative. The result is on paper, not a new Lean replay.

## 5. Capacity growth by leaf budget, and a strict radius consequence

The true critical residue sources constrain not just whether a syntax sum is infinite, but its truncated growth. There is a fixed deterministic \(C_N\) with every actual prime history having at most \(C_N\log p\) leaves. For example if its leaf count is \(N\), its number of internal nodes is at most \(N-1\), since every internal node branches into at least two child occurrences. Telescoping the exact log identities gives
\[
 \log p=\sum_{\text{leaf }t}\log t+
         \sum_{\text{internal }q}\log(q/D(q))
        \ \ge\ N\log5-(N-1)\log(7/5).
\]
Thus \(C_N=1/\log(25/7)\) suffices. This uses no mean-height estimate.

For any fixed residue grammar containing all actual histories at critical weights \(\mathbf z\), let \(S_s(n)\) be the sum of its syntax weights in unit state \(s\) with at most \(n\) leaves. This sum is finite for each given n with a finite leaf dictionary (bounded arity by leaf count and no unary node). Choose \(v\) large enough proportional to \(n\) but with \(C_N(v+\log2)\le n\). Actual roots in (5) then inject into this truncated grammar. For all sufficiently large \(n\), for each fixed \(j\),
\[
 \boxed{\qquad
    \log S_s(n)\gg_{j,\mathbf z,M} n/\ell_{j+1}(n).
 \qquad}                                                       \tag{6}
\]
Consequently even a polynomial growth upper, or an upper \(\exp(O(n/\ell_k(n)))\) for any fixed \(k\), on one such state's leaf-budget mass would contradict finite terminals (take \(j+1>k\) in (6)). The same observation applies to an architecture imposing a fixed compatible direct-leaf pattern from §3. It is not a growth bound with \(j\) depending on \(n\).

For the **full** R69 residue-gated syntax (with a finite set of terminal gates), one can additionally exclude a critical radius exactly equal to one, by a simple guarded-multiset argument. Scale all critical leaf weights by a common \(t\in(0,1]\). Suppose for contradiction that the total syntax mass is finite at every \(t<1\). For the unordered syntax let \(J(t)\) be its aggregate internal-tree mass and \(Z(t)=tZ\) its leaf mass. If at least two distinct gates are present, an internal tree can be built by taking a fixed extra leaf of each gate label and appending an arbitrary multiset of allowed syntax subtrees (every parent so produced has product residue zero and hence unit residue 2). This injects the extra multiset into distinct root types, even with repeated children. The same guard argument as R69 §5 gives
\[
 J(t)\ge C_M(t)L_0(t)e^{J(t)},\qquad
 C_M(t)=t^{\#\{\ell\mid M\}}\prod_{\ell\mid M}z_\ell>0,\quad
 L_0(t)=\prod_{u\in E}(1-tz_u)^{-1}\ge1 .
\]
With one gate \(\ell\) take just the mandatory \(\ell\) leaf and an arbitrary **nonempty** extra multiset; then \(J(t)\ge t z_\ell(L_0(t)e^{J(t)}-1)\). In either case, for \(1/2\le t<1\) the positive guard factor is uniformly bounded below. The linear left-hand side cannot dominate these exponential right-hand sides at arbitrarily large \(J(t)\), so the total mass is bounded uniformly as \(t\uparrow1\). Monotone convergence would give a finite critical total mass at \(t=1\), contradicting the actual prime divergence. For the ordered syntax, the same mandatory guards followed by arbitrary ordered suffixes show that whenever its total mass is finite it is strictly less than one (a finite mass at least one would already make the suffix geometric series divergent). This again gives a bounded limit as \(t\uparrow1\) and the same contradiction.

Hence for either full grammar there must exist a common shrink factor \(0<t_*<1\) at which the syntax already diverges; its power series in the number of leaves has radius **strictly below one** at the original critical weights. The padding injection of §4 also propagates this divergence to every unit state at that shrink factor (the finitely many fixed padding trees simply acquire fixed positive additional powers of \(t_*\)). This is a stronger qualitative capacity necessity than mere divergence at critical weights, without needing an algebraic-generating-series assumption for unordered multisets. It does not assert divergence of the actual *prime* sum after shrinking the weights, nor give a quantitative radius gap or determine the unknown critical weights. The leaf-budget growth result (6) remains applicable to restricted architectures that contain the actual constrained histories even when the guard injection is not available.
