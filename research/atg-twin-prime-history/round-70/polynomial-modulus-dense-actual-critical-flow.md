# R70 lead: polynomial-modulus dense actual critical flow

A uniform all-class estimate for an individual progression of polynomial modulus does not follow from R68's conditional moments. However those moments and uniform GRH counts give a different, substantial extension of R70's polylog all-class theorem: for **each** polynomial-size modulus, almost all reduced classes carry the same genuine rare-source lower, with any prescribed fixed inverse-log bound on the exceptional fraction. There is no claim that a preassigned exceptional class (e.g. the twin-prime class) is good.

## 1. Dense classes at a polynomial modulus

Write (v=\log X), (e=\pm1), and take a fixed R55 nondegenerate slope-zero compensated observable (G), with its corresponding positive cost slope (b). Under the finite-terminal hypothesis the critical weight is (p^{-1}e^{-G(p)/b}); the fixed compensated weight has exactly the same expression without that hypothesis. Keep fixed (j\ge1), ($0<\kappa<1/2$), (A>0). For some strictly positive constants depending on the fixed data, the following holds uniformly for every six-unit modulus (M\le X^\kappa). Except for at most (O_A(\varphi(M)v^{-A})) of its reduced classes (r), the **same genuine subcohort** of primes (p\sim X), (p\equiv e\pmod6), (p\equiv r\pmod M), with
\[
 -B_j\frac{v}{\ell_{j+1}(v)}
  \le G(p)\le -b_j\frac{v}{\ell_{j+1}(v)},
\]
has count at least
\[
 \frac{X}{v\varphi(M)}\exp\{-C_jv/\ell_{j+1}(v)\}
\]
and critical weighted mass at least
\[
 \frac1{\varphi(M)}\exp\{c_jv/\ell_{j+1}(v)\}.
\tag{1}
\]
Here the same exceptional-set estimate is valid for both signs (take their union if desired). The exponent index is fixed; all constants are independent of the moving (M).

Choose a fixed (0<\beta<1/2-\kappa); put (u=(\log v)^2), (K=\lfloor\beta v/u\rfloor). The actual R67 tilted source in the child dyad ((e^u,2e^u]) supplies a common bracket of negative values (G(q)\asymp_j-u/\ell_j(u)), unweighted harmonic mass (\ge\exp(-C u/\ell_j(u))) and tilted harmonic mass (\ge\exp(c u/\ell_j(u))) after absorbing (u^{-1}). Remove every (q\mid M) from the source. There are (O(v/u)) such labels; their total mass even for the tilted sum is (O((v/u)\exp(-u+O_j(u/\ell_j(u))))). This is negligible relative to **both** source masses, including after (K) selections. For each allowable set of (K) distinct labels let (d) be their actual product. As in R67–R70, selecting successively, excluding collisions using the same maximal atom, and dividing by (K!) gives one common set of products (\mathcal D), with
\[
 M_0=\sum_{d\in\mathcal D}d^{-1}\ge e^{-C'v/\ell_{j+1}(v)},\quad
 M_1=\sum_{d\in\mathcal D}d^{-1}e^{-G(d)/b}
      \ge e^{c'v/\ell_{j+1}(v)}.
\tag{2}
\]
Indeed (\log K!=O(v/\log v)=o(v/\ell_{j+1}(v))). All (d\le X^{\beta+o(1)}), (d/\varphi(d)=1+o(1)), ((d,M)=1), (G(d)) in the negative bracket on the asserted scale. The lower constants may depend on the positive margin (1/2-\kappa-\beta).

For each (d), let (\mathcal P_d) be the genuine prime parents satisfying (p\equiv e\pmod6) and (p\equiv2e\pmod d). The cofactor (a=(p-2e)/d) is a six-unit. We use the R68 fixed even moment theorem on this **base** AP, not estimated conditional moments on the finer modulus (dM). For any fixed (B>0), the exceptional fraction with (|G(a)|>v^{3/4}) is (O_B(v^{-B})), by taking a sufficiently large fixed moment. The published GRH AP count, with the strict fixed margin on (dM), gives uniformly
\[
 |\mathcal P_d|=(1+o(1))\frac X{2v\varphi(d)},\qquad
 |\{p\in\mathcal P_d:p\equiv r\pmod M\}|
       =(1+o(1))\frac X{2v\varphi(d)\varphi(M)}
\tag{3}
\]
for **every** reduced (r). No assumption is made that the bad cofactor events are equidistributed in (r).

Put (W_0(d)=1), (W_1(d)=e^{-G(d)/b}), and define the bad incidence sums
\[
 B_i(r)=\sum_{d\in\mathcal D} W_i(d)
   \#\{p\in\mathcal P_d:p\equiv r\pmod M, |G(a)|>v^{3/4}\}.
\]
All are nonnegative. Their sum over reduced (r) is at most (O_B(v^{-B})(X/v)M_i) by the base AP moments. By (3), the total unrestricted incidence mass at **each** reduced (r) is ((1+o(1))XM_i/(2v\varphi(M))). Markov's inequality shows that at most (O_B(v^{-B}\varphi(M))) classes can lose as much as a fixed quarter of that scale, separately for each (i). Take their union and take (B>A). This works for arbitrary moving moduli without spending a factor (M) in an individual bad-row estimate. In particular, the exceptional bound concerns each modulus separately, not a single set of primes valid for all moduli simultaneously.

On the retained incidences, the actual nonterminal recurrence gives (G(p)=G(d)+G(a)+O(1)), so the bracket is preserved (and d has many genuine prime factors). The critical prime weight is at least ((2X)^{-1}W_1(d)\exp(-O(v^{3/4}))). Each physical prime has at most (2^{O(v/u)}) possible tagged products (d), by its actual factorization. Divide both retained positive incidence sums by this upper multiplicity. Combining with (2), (log v), (v^{3/4}), and (v/u) are negligible on the positive iterlog exponent scale. This proves (1), on one common bracket/cohort of actual primes.

The dependencies are the fixed-order R55/R68 theorem, the genuine R67 fixed-j source, and published Dirichlet GRH. We used no moving-order Gaussian approximation. This is a lower on dense residue classes, not a relative asymptotic for that cohort.

## 2. Actual selected-product mixing at polynomial-size moduli

Here is a consequence independent of any assumption of weighted equidistribution on the full rare cohort. At a child height (Y), apply (1) with a fixed (0<\kappa<1/2) and a required small exceptional fraction, and restrict to a single sign. For each good residue (s\in J=(\mathbb Z/M\mathbb Z)^\times) the selected actual child primes have critical mass at least (T=\varphi(M)^{-1}\exp(c\log Y/\ell_k(\log Y))) and a fixed negative-history bracket. Fix exact proportional trimming of each good class to total mass (T); this only decreases the weights of real child labels. For every product residue (z\in J), the number of pairs of good classes ((s,zs^{-1})) is at least ((1-2\eta)|J|), where the bad fraction is at most \(\eta\). Hence the trimmed sum of ordered actual two-child prime-product weights in residue (z) is at least ((1-2\eta)|J|T^2). The diagonal repetition loss for this residue is at most (O(\max w(q)\,|J|T)), where each trimmed weight (w(q)\le Y^{-1}\exp(O(\log Y/\ell_k(\log Y)))). Relative to (|J|T^2), this is (O(\max w/T)=o(1)) uniformly since (M\le Y^\kappa). Divide by 2 for unordered distinct labels. All products have genuine height $\asymp Y^2$, and their additive negative-history bracket is preserved. Thus **every** prescribed product residue has actual distinct two-prime source mass at least a fixed multiple of $\varphi(M)T^2$, despite the lack of individual-class control for the corresponding child primes.

This is a finite-height product result on selected real prime labels, not a claim of a prime at their signed parent (2-\prod U_q). It can be attached to a prime parent using a legitimate AP when the product fits below the GRH relative level, with the residual cofactor moment cutoff on the base AP as in §1. Additional polynomial-size parent-state conditions are guaranteed only on dense classes by the incidence averaging argument, not at every specified class. It does not attach a prescribed full sibling collection with no residual, or supply a prime parent at the near-full product height of R70 routing.

In particular, none of these density or two-product estimates establishes positivity at the specific residue/sign/height required to make a new true twin-prime terminal.
