# R67: genuine many-child deficits at subpower rarity, with a uniform prime-conditioned cofactor variance

This is a positive actual-root construction, not another terminal readout. We select a growing product of genuine prime child labels with negative individual genealogy fluctuation, then use an individual relative parent-progression estimate and a new uniform bound on the **actual conditioned residual cost**. The selected children all occur in the same real root, and the multiplicity of their possible products is controlled. The construction gives sublinear deficits arbitrarily close to linear on subpower-density populations, and a stronger subleading fixed-pressure lower. It does not independently generate new terminal labels.

Inputs: the published Dirichlet GRH theorem of OpenAI/math family 384 in its ordinary individual prime progression consequence; the fixed Gaussian and moment assertions of R55 with their stated Hughes dependencies; classical prime upper sieves. No hypothesis about a continuum independent branching law is used. The finite-terminal-size hypothesis is required only for the *uncompensated* lower-deficit corollary, not the compensated construction.

## 1. Uniform second moment on the true parent progression

Let \(G\) be a fixed completely additive, slope-zero real observable on the units modulo six, satisfying the R55 fixed Gaussian moment hypotheses (bounded terminal values, bounded local shift error, \(|G(q)|\ll\log q\)). In particular the R55 covariance and Gaussian moment results give
\[
  \sum_{q\le e^v}G(q)^2/q\ll v,\qquad
  \sum_{q\le e^v}G(q)/q=O(v^{1/2-\xi}),\qquad
  E_{\pi_v}|G(q)|^4\ll v^2                                  \tag{1}
\]
for some fixed \(\xi>0\), with \(\pi_v\) the reciprocal prime dyad law. All these inputs concern genuine primes and their actual additive counts.

Fix \(0<\theta<1/2\), \(D_0<\infty\), and let \(d\) be any integer coprime to six with \(5\le d\le X^\theta\), \(d/\phi(d)\le D_0\). Restrict to the actual primes
\[
    \mathcal P_d=\{X<p\le2X:p\equiv1\bmod6,\quad p\equiv2\bmod d\}.
\]
Thus \(p=d a+2\), with the actual integer cofactor \(a=(p-2)/d\) automatically a unit modulo six. The residue class modulo \(6d\) is reduced. Write \(L=\log X\), \(A=X/d\). By the published Dirichlet GRH,
\[
                  |\mathcal P_d|\sim \frac{X}{2L\phi(d)}
                                      \asymp_{D_0} A/L           \tag{2}
\]
uniformly in this entire range. We prove the genuine conditional residual bound
\[
                  \boxed{\ E_{p\in\mathcal P_d}
                                 |G((p-2)/d)|^2\ll_{\theta,D_0,G} L.\ } \tag{3}
\]
Unlike the preceding one-pin transport using an ordinary absolute exceptional count, this bound works with a fixed square-root cost threshold, at relative positive probability on each actual prime progression. The proof does not claim uniformity for moduli beyond the stated GRH range.

**Small prime powers.** Choose a fixed \(\nu>0\) with \(\theta+2\nu<1/2\). For any integer \(\ell\le X^{2\nu}\) coprime to six, its actual divisibility event \(\ell\mid a\) is exactly the single reduced progression \(p=2\bmod d\ell,\ p=1\bmod6\). The GRH prime count, normalized by (2), gives
\[
 \Pr_{\mathcal P_d}(\ell\mid a)
      =\frac{\phi(d)}{\phi(d\ell)}
                            +O(X^{\theta-1/2}L^C)                \tag{4}
\]
uniformly. This error bound also accounts for the denominator, since the main ratio is at most one. For distinct prime factors of \(\ell\) the ratio on the right is multiplicative, even if those primes divide d; at a prime q it is \(1/(q-1)\) if \(q\nmid d\), and \(1/q\) otherwise. Use (4) on the first copies \(q\le X^\nu\) and the products of two distinct such primes. Expanding the square with the actual signed G, the total GRH error after the \(O(X^{2\nu})\) pairs and polynomial log-height weights is power-small. The diagonal is \(O(L)\) by (1). The mixed main term is bounded above by the square of the signed harmonic mean with those ratios; changing the ratio \(1/(q-1)\) to \(1/q\) costs the uniform convergent sum \(\sum_q |G(q)|/[q(q-1)]\). Thus the mixed term is \(O(L)\), by the signed mean in (1). This proves the bound for the first-copy sum over small primes. Absolute-value replacement in the mixed main would not give this argument.

Extra repeated powers \(q^j\mid a,\ j\ge2,\ q^j\le X^\nu\) cost uniformly bounded second norm: expand their absolute square and use (4) with the least common multiple, at most \(X^{2\nu}\), of any two selected powers. The local ratio of this modulus is \(O(1/\operatorname{lcm})\) (there are at most two prime bases), and the resulting actual upper is the convergent series
\[
         \sum_{q,r}\ \sum_{j,k\ge2}
       \frac{|G(q)G(r)|}{\operatorname{lcm}(q^j,r^k)}<\infty.
\]
The total GRH error is again negligible by the same margin and the polynomial number of powers. For any higher repeated power \(\ell=q^j>X^\nu,\ j\ge2\), the ordinary integer multiple count in the cofactor interval of scale A, divided by (2), bounds its conditional probability by \(O(L/\ell)\), as long as \(\ell\le2A+O(1)\); otherwise the event is impossible. Summing this upper gives \(O(L X^{-\nu/4})\) by the convergence of \(\sum_{q,j\ge2}(q^j)^{-3/4}\). On any root the whole repeated-factor sum is \(O(L)\) in absolute value, by the logarithmic pointwise bound and the product formula for a. Therefore the higher-power repeated contribution is negligible in second norm. No independent prime-factor model was used.

**Large distinct factors.** There are at most a fixed number \(O_\nu(1)\) of distinct primes \(q>X^\nu\) in a. It suffices to bound the conditional average of their sum of \(|G(q)|^2\), using Cauchy for the square of their sum afterwards.

Write \(a=bq\), and split the possible b into dyadic blocks \(B\le b<2B\), \(B\ge1\). The variable q lies in a containing fixed-ratio interval of scale \(Q=X/(d B)=A/B\), with \(\log Q\asymp_\nu L\) on every contributing block. Define \(f_d(q)\) to count b in that block for which the genuine integer \(d b q+2\) is prime in the parent dyad (we may ignore its exact dyad endpoint constraints for upper bounds). We use the elementary bound
\[
                   \sum_{q\ {\rm prime}} f_d(q)^2
                          \ll Q\left(\frac B{L^2}
                                      +\frac{B^2}{L^3}\right).   \tag{5}
\]
Here the q-sum is over its stated containing interval. To prove this uniformly in d, expand the square. For each diagonal b use the upper sieve for the two prime forms \(q,d b q+2\); for distinct b,b' use the three prime forms \(q,d b q+2,d b' q+2\). Their rational roots \(0,-2/(db),-2/(db')\) are distinct. All tested primes are above a small fixed power of Q; the root-coefficient heights are polynomial in X, and log Q is comparable to L. A fixed-dimensional elementary Selberg upper bounds their counts by \(O(Q L^{-k})\) times the singular factor (k=2 or3), with power-small remainder absorbed since Q is polynomial-long. At primes >3 the singular inflation is at most
\[
         C\,J(d)J(b) \quad\hbox{or}\quad
         C\,J(d)J(b)J(b')J(|b-b'|),\qquad
         J(m)=\prod_{\ell\mid m,\ \ell>3}(1+C_1/\ell)
\]
for a fixed \(C_1\). This follows by inspecting the exceptional slopes and pair determinants, whose prime divisors are contained respectively in \(d b\) or \(d b b'(b-b')\). At primes with no collision, the ordinary dimension-k product has a convergent comparison constant; the finite primes 2,3 can be omitted in this upper. The factor \(J(d)\) is bounded uniformly by \(d/\phi(d)\le D_0\). For each fixed j, the ordinary mean of \(J(m)^j\) through any B is \(O_j(1)\): expand this positive factor over squarefree divisors with local coefficients \(O_j(1/\ell)\) and sum their reciprocals, an absolutely convergent Euler product. Hölder on the ordered pair (b,b') using the three factors \(J(b),J(b'),J(|b-b'|)\) gives total \(O(B^2)\) over distinct pairs; each fixed nonzero difference occurs at most \(O(B)\) times and its third moment mean is bounded. The diagonal sum is \(O(B)\). This proves (5), including very small B. This averaged singular-factor argument is important: a crude log-log power per b would not yield the square-root conditional cost.

The fourth moment in (1) and PNT imply \(\sum_{q\asymp Q,\ q\ {\rm prime}} |G(q)|^4\ll Q L\) (bounded-ratio conversion between reciprocal and uniform root expectations is enough for this upper). Cauchy with (5) gives
\[
 \sum_{q\ {\rm prime}} |G(q)|^2 f_d(q)
             \ll Q(\sqrt{B/L}+B/L).
\]
Normalize by (2), at least a fixed constant times \(A/L=Q B/L\); the cost of this block is \(O(1+\sqrt{L/B})\). There are \(O(L)\) blocks, and the dyadic sum of \(B^{-1/2}\) is bounded. The large-prime-factor contribution to the conditional square is therefore \(O(L)\) as well, including small actual cofactors. Combining the small, large and repeated parts proves (3).

By Markov, for a fixed constant \(C_G\) sufficiently large (depending only on the stated fixed parameters), at least three quarters of the true roots of *every* \(\mathcal P_d\) have
\[
                            |G(a)|\le C_G\sqrt L .                \tag{6}
\]
This bounds both signs of the **actual** conditioned residual even when the source d is selected by an arbitrary very rare event in its own genuine histories. It neither conditions on q being a simulated prime nor assumes the small conditional deviation on the entire progression as an input.

## 2. Many genuinely negative child branches at one common parent

Let \(W=F_{23}\), the literal internal-23 count, or another fixed nonnegative positive-slope observable in the R55 class. Fix a sufficiently large \(Y_0\), use its paired terminal-log cutoff \(B_{Y_0}\) from R56, and put
\[
      a_0=\frac{c_W}{1-b_{Y_0}},\qquad
      G=W-a_0(\log-B_{Y_0}).
\]
Here \(b_{Y_0}=c_{B_{Y_0}}\ll1/\log Y_0\); \(G\) is slope zero, completely additive, uniformly logarithmically bounded, with bounded terminal reward and bounded shift discrepancy. For the specific \(W=F_{23}\) this G is nonzero as \(G(7)=-a_0\log 7\) when \(Y_0\ge7\). The shift discrepancy is \(O(1/q)\) (the fixed seed 23 can be included by increasing the constant); this holds across a terminal pair because the cutoff is paired. Its slope-zero nonzero function is not proportional to log, so R55 positive.md and gaussian.md give a nondegenerate fixed Gaussian limit and all required fixed moments. The same verification applies to the original lower occupation Q and to the envelope defect \(\log(M(p)/p)\): both vanish at the genuine upper terminal 7, have strictly positive slopes by R04/R54, and satisfy the required \(O(1/q)\) local shift bound. Thus (11)--(12) also apply to the original R02--03 physical pressure, with its respective compensated slope. For any other W used here require the same nondegeneracy of G (for example by evaluating a true finite label and the shift relation). F23 alone already suffices for the construction. The construction for this fixed compensation does **not** assume E finite.

Choose fixed \(0<c_1<c_2<\infty\) so that on every sufficiently large actual prime dyad the event
\[
                  -c_2\sqrt{\log q}\le G(q)
                                        \le -c_1\sqrt{\log q}    \tag{7}
\]
has reciprocal prime probability bounded below by a positive constant. This follows from the nondegenerate Gaussian limit at a fixed interval strictly inside its negative half, with the bounded dyad log correction. The upper and lower magnitudes in (7) will let us identify the achieved fluctuation scale, not just an inequality.

Take a growing integer K anywhere in the range
\[
                      K_0\le K\le \frac{L}{C H},
        \qquad H=\log L,\quad C>30\ {\rm fixed},                 \tag{8}
\]
where the fixed lower bound \(K_0\) will be chosen below. Put \(u=L/(10K)\). All primes q used as child tags lie in the common logarithmic band
\[
                    e^u\le q\le e^{2u}
\]
and satisfy (7). In particular \(u\ge C H/10\to\infty\), so the single fixed Gaussian assertion applies uniformly over all dyads in this band; no growing-dimensional CLT has been invoked. Its good-tag reciprocal mass is bounded below by a fixed constant, by summing the reciprocal dyad measures, whose total tends to \(\log 2\). This is a genuine family of primes selected by their **full** histories. For W=F23 and large q a terminal has G(q)=0 and cannot belong to (7); the chosen tags are then all actual nonterminal subtrees. In any case the fixed observable and all actual labels are preserved.

Select K distinct tags and let their product be d. These products are automatically squarefree, and
\[
                         X^{1/10}\le d\le X^{1/5}.
\]
At each sequential tag selection the reciprocal mass of the previously selected primes is at most \(K e^{-u}=o(1)\), uniformly by (8). Thus the weighted sum of the ordered distinct selections is at least \(c_3^K\) for a fixed \(c_3>0\). Each product has exactly \(K!\) ordered representations. Consequently the actual product family satisfies
\[
                 \sum_d\frac1d\ge \frac{c_3^K}{K!},
        \qquad
                 d/\phi(d)\le\exp(O(K e^{-u}))=1+o(1).           \tag{9}
\]
This is not a product law for random siblings; it is a count of proposed, *actual* source-prime products, to which we now attach genuine parents.

For each d, apply (2)--(6) with a fixed \(\theta>1/5\), \(\theta<1/2\). Recover at least a fixed multiple of \(X/(L\phi(d))\) actual prime parents \(p=d a+2,\ p\equiv1\bmod6\), all with the true residual bound (6). Here \(D(p)=d a\) is composite, and all K chosen child primes divide D(p) in the very same parent; no unknown relative lower for a product of simultaneously rare children has been assumed beyond the actual individual GRH AP bound. Each selected tag subtree is retained in the full actual tree with at least its selected multiplicity. Other occurrences, including further copies of tags in a, belong to the genuine residual a. Complete additivity and the genuine local shift relation give
\[
                         G(p)=G(d)+G(a)+O(1).
\]
By (7) and the band choice, \(G(d)\) lies between \(-c_2\sqrt{2 K L/10}\) and \(-c_1\sqrt{K L/10}\). Choose fixed \(K_0\) sufficiently large to absorb the \(C_G\sqrt L\) residual from (6) and the local error. Thus all these actual roots satisfy
\[
                         -C_4\sqrt{K L}\le G(p)
                                         \le -c_4\sqrt{K L}     \tag{10}
\]
with fixed positive constants, uniformly over (8).

It remains to undo the source-product labels without paying a generic divisor function, which would obliterate the smaller rare-source scales. Any actual D(p) of size at most \(2X+2\) has at most \(10K+O(1)\) distinct q in the indicated band, by their minimum log-height u. Thus it has at most \(2^{10K+O(1)}\) labelled K-subproducts from this family. Sum the actual incidences using (9), and divide by this multiplicity. Stirling, or just \(K!\le K^K\), gives the true distinct-root lower
\[
 \boxed{\quad
  \#\{p\in(X,2X]\ {\rm prime}:\ 
      -C_4\sqrt{K L}\le G(p)\le-c_4\sqrt{K L}\}
          \ \ge\ \frac{X}{L}\exp\{-K\log K-O(K)\}
       \quad (K_0\le K\le L/(C H)).
       \quad}                                                     \tag{11}
\]
The implicit constants are fixed before X, and the specified constructed family itself has this count lower. In particular the construction is valid even when its density is below every fixed inverse-log power: (2) is a relative individual progression estimate, and (3) is a uniform **true prime-conditioned** cost control. It is not a use of the fixed-logarithmic absolute error in Hughes on such a rare product family.

One may instead obtain (11) without the conditional lemma (3) for \(K\ge L^\epsilon\), any fixed \(\epsilon>0\), by the all-fixed ordinary integer high moments for the fixed G: the residual error beyond a fraction of \(\sqrt{KL}\) is \(O(K^{-m})\) for arbitrarily fixed m, hence the absolute bad integer count is smaller than its prime AP main by choosing \(m>1/\epsilon\). The new (3) additionally covers every sufficiently large fixed or slowly growing K with the actual square-root residual bound, not only this polynomial range.

If E is finite, choose the fixed \(Y_0\) beyond all terminals. Then \(B_{Y_0}=0\), \(a_0=c_W\), and (10)--(11) are the **uncompensated** real W-deficit lower on the ordinary prime population. Without that hypothesis they are the precisely specified actual compensated deficit, not an assertion that \(W(p)-c_W L\) itself has that sign: \(a_0-c_W\) times L can be linear for a fixed Y0. This distinction is necessary and is not removed by selecting many true children.

## 3. Intermediate scales, a pressure improvement, and the exact limitation of this shape

For \(K=L^\beta\), \(0<\beta<1\) fixed, (10) has deficit of order \(L^{(1+\beta)/2}\) on at least \(X\exp(-O(L^\beta\log L))=X^{1-o(1)}\) real roots. More strongly, set
\[
                       K=\left\lfloor\frac{L}{H\,\omega(H)}\right\rfloor
\]
with \(\omega(H)\to\infty\) sufficiently slowly (say \(\omega(H)\le H\)). Then (10) has deficit of order \(L/\sqrt{H\,\omega(H)}\), and (11) supplies at least \(X\exp(-O(L/\omega(H)))=X^{1-o(1)}\) real roots. This is much deeper than the \(\sqrt{L H}\) inverse-log-density constructions, but it pays a genuine subpower, super-logarithmic root rarity. For the preceding polynomial-K regime \(K=L^\beta\), \(eta<1\), the rate cost \(K\log K=o(\sqrt{K L})\) is substantially better than paying the whole deficit in a single fixed known terminal-power AP. This rate superiority is not asserted for the near-linear choice \(K=L/(H\omega)\): there the ratio of rate cost to deficit can instead be of order \(\sqrt{H/\omega}\). The new feature at that scale is the actual simultaneous negative fluctuation of K distinct high subtrees, not a fixed low-cost pinned terminal factor with otherwise ordinary residual.

There is also a nontrivial improvement of the subleading lower on the actual fixed-temperature pressure of R60. Fix \(\lambda>0\) and choose \(K=\lfloor k L/H^2\rfloor\) with a sufficiently small fixed \(k>0\) depending on \(\lambda,c_4\). Then
\[
              \sqrt{K L}=(\sqrt k+o(1))L/H,\qquad
              K\log K=(k+o(1))L/H.
\]
On (10) the actual compensated nonnegative cost is \(W+a_0 B_{Y_0}=a_0\log p+G(p)\). Combining the count (11) and this weight gives
\[
 \boxed{\quad
       \sum_{X<p\le2X}e^{-\lambda W(p)-\lambda a_0 B_{Y_0}(p)}
            \ge X^{1-\lambda a_0}\exp(c_\lambda L/H)
       \qquad(c_\lambda>0).
       \quad}                                                     \tag{12}
\]
Indeed choose \(k\) with \(\lambda c_4\sqrt k-k>0\); the extra \(1/L\), \(O(K)\) and bounded dyad-log errors in (11) are all \(o(L/H)\) in the exponent. This improves the earlier \(\exp(C\sqrt{LH})\) subleading pressure lower of R59--60 on the same compensated physical weight. Under finite E and cutoff above all terminals, it is the corresponding lower on the uncompensated W-pressure. It still does not improve the leading power \(1-\lambda a_0\). In particular an available fixed Ford-type upper with exponent \(1-\eta\), \(\eta<\lambda a_0\), is not contradicted.

For completeness this also gives a genuinely stronger tilted selection: normalize the actual weight of (12) to a Gibbs probability on the real prime dyad. The total weight of roots with \(G(p)\ge-b_\lambda L/H\) is at most \(O(X^{1-\lambda a_0})\exp(\lambda b_\lambda L/H)\) by the trivial bound on their number. Choose \(0<b_\lambda<c_\lambda/(2\lambda)\). By (12) that event has tilted probability \(\le\exp(-c_\lambda L/(3H))\) for all large X. This is an actual tilt, not an unweighted inverse-log-density event. The unweighted construction (11) is its separate positive arithmetic input.

Finally the logarithmic rarity cost \(K\log K\) is essentially sharp **for this chosen comparable-height star shape**, regardless of the lower-cost genealogy test. Every D(p) with K distinct factors in the band is an integer multiple of one of their distinct products; D is injective on the real units (a bounded preimage count would also suffice). The unrestricted prime harmonic mass of the band is \(O(1)\). Ordinary integer multiples and the K! symmetry therefore give
\[
              \#\{p:\ D(p)\text{ has K distinct band factors}\}
                         \le X\,C_5^K/K! .
\]
All these product moduli are at most \(X^{1/5}\), so integer rounding is covered by the same \(O(X/d)\) bound. By Stirling the logarithm of this upper is \(L-K\log K+O(K)\). Thus the constructed **specified structure**, with (7) and the bounded residual (6), has a matching count exponent \(L-K\log K+O(K+H)\); there is no generic divisor-label overcount hiding its rate. Its possible deficit magnitude is precisely of order \(\sqrt{KL}\) by (7),(6). In particular if one required an inverse-log-density root supply from this one-level comparable-band family, the upper would force \(K\log K=O(H)\), allowing only the order \(\sqrt{L H/\log H}\) through this mechanism. This is neither a claim about unrestricted shapes nor an upper on all genuinely low-history roots. The earlier near-full binary macro tree avoids the one-star factorial loss at inverse-log rarity, but extension to super-logarithmic rarity would need a different relative full-product input; our individual GRH range pins less than half of the log mass.

The R66 one-sided terminal tail at \(W\le c_W L^{1-\kappa}\) requires an almost-complete *linear* deficit on the same ordinary roots. The best near-linear subpower-density sequence above has deficit \(o(L)\) and its density can be smaller than every fixed inverse-log power. Neither (11) nor (12) supplies that gate. It is a rigorous positive advance in the range between previous moderate deficits and the required new-terminal scale, with a concrete rarity deficit still to overcome, not a proof of twin-prime infinitude.

## 4. Fixed-depth nested rare-source amplification to every fixed iterated logarithm

The one-star pressure improvement (12) can be recursively amplified on **genuine** nested subtrees without extrapolating the Hughes fixed-logarithmic absolute remainder to a power-sparse tag family. For each fixed positive integer \(j\), write \(\ell_j(v)=\log^{(j)}v\) (at sufficiently large v). Fix \(\lambda>0\) and the same fixed compensated G of section 2. We prove a family of actual subcohorts \(\mathcal B_j(v)\) of primes \(e^v<p\le2e^v\), for all sufficiently large v, with constants depending on fixed \(j,\lambda,G\), such that all their members satisfy the two-sided true deficit bracket
\[
         -B_j\,v/\ell_j(v)\ \le G(p)
                                  \le -b_j\,v/\ell_j(v),          \tag{13}
\]
where \(0<b_j<B_j<\infty\), and the **same** subcohort has both lower bounds
\[
 \begin{split}
       |\mathcal B_j(v)|&\ge \frac{e^v}{v}
                                 \exp\{-C_j v/\ell_j(v)\},\\
       \sum_{p\in\mathcal B_j(v)}e^{-\lambda G(p)}
                         &\ge \frac{e^v}{v}
                                 \exp\{c_j v/\ell_j(v)\},
                        \qquad c_j>0 .                           \tag{14}
 \end{split}
\]
In particular the weighted positive lower is attached to a known genuinely negative actual support, not to an unlimited high-magnitude weighted label that could spoil distinct-source selection. The case j=1 follows from (10)--(12) with \(K=\lfloor k_\lambda v/(\log v)^2\rfloor\), explicitly keeping the constructed subfamily of roots from section 2. The base pressure proof gives (14) for the \(e^{-\lambda G}\) weight directly; its displayed \(e^{-\lambda a_0\log p}\) factor in (12) is absorbed by the bounded root dyad variation.

For the induction from a fixed j, return to a root log-height \(L=\log X\), \(H=\log L\), and choose
\[
                         u=H^2,\qquad
                    K=\lfloor L/(10u)\rfloor .
\]
Thus a child tag q in the band \(e^u\le q\le e^{2u}\) has log-height \(u+O(u)\), much smaller than the root height, but tending to infinity. All its genuine source dyads exceed the previous fixed-stage starting threshold eventually. In that band take the union of the actual previous-stage subcohorts over complete disjoint ratio-two dyads (ignoring end pieces). By (13), their G is between fixed negative multiples of \(u/\ell_j(u)\): the replacement of v by u across \(u\le v\le2u\) only changes fixed constants. Denote this one tag family by \(\mathcal T\), and its ordinary and weighted harmonic sums by
\[
          M=\sum_{q\in\mathcal T}1/q,\qquad
          M_\lambda=\sum_{q\in\mathcal T}e^{-\lambda G(q)}/q.
\]
On each complete dyad, (14) bounds these respective contributions below by \(c/u\) times \(\exp\{-C u/\ell_j(u)\}\) and \(\exp\{c u/\ell_j(u)\}\), with fixed positive constants. There are \(\asymp u\) such dyads. Consequently
\[
           M\ge c'\exp\{-C' u/\ell_j(u)\},\qquad
           M_\lambda\ge c'\exp\{c'_\lambda u/\ell_j(u)\}.          \tag{15}
\]
Moreover every individual tag contributes at most \(e^{-u}\) to M and at most
\(\exp\{-u+C'_\lambda u/\ell_j(u)\}\) to \(M_\lambda\), by the **two-sided** bracket on that same family. Since \(\log K=O(H)=o(u)\) and \(\ell_j(u)\to\infty\) for this fixed j, even K times either maximum term is \(o(M)\) or \(o(M_\lambda)\), respectively. Thus actual distinct tag selection succeeds for both harmonic weights, despite the very rare unweighted source density. The corresponding unordered products d satisfy simultaneously
\[
 \sum_d1/d\ \ge\ (M/2)^K/K!,\qquad
 \sum_d \frac{e^{-\lambda G(d)}}{d}
                    \ \ge\ (M_\lambda/2)^K/K!.                  \tag{16}
\]
This follows by the same sequential removal and exact K! multiplicity argument as (9), with no assumption that the products favored by the two sums are the same particular products. They are summed over the same admissible family and all meet the deterministic source bracket.

Every such d is at most \(X^{1/5}\), is coprime to six and has \(d/\phi(d)=1+o(1)\). Apply the genuine individual relative GRH parent law and (3),(6) to all these products, keeping the actual roots with residual \(|G(a)|\le C_G\sqrt L\). Their true G now has both signs bounded as required by
\[
       G(p)=\sum_{q\mid d}G(q)+G(a)+O(1)
         \quad\hbox{with}\quad
       -C''\,K u/\ell_j(u)\le\sum_{q\mid d}G(q)
                                   \le -c''\,K u/\ell_j(u).
\]
The residual \(\sqrt L\) is negligible on this scale. Since \(Ku=(1+o(1))L/10\) and \(\ell_j(u)\asymp\ell_{j+1}(L)\), this gives exactly (13) at stage \(j+1\), with new fixed positive constants. The same true root has the same bound on source-product multiplicity \(2^{10K+O(1)}\) as before. Hence its selected family has count lower by the first of (16), namely
\[
 \frac{X}{L}\exp\{-C' K u/\ell_j(u)-K\log K-O(K)\}.
\]
Likewise the sum of real weights \(e^{-\lambda G(p)}\) over that same family is, by (16)'s second inequality, at least
\[
 \frac{X}{L}
       \exp\{c'_\lambda K u/\ell_j(u)-K\log K-O(K+\lambda\sqrt L)\}.
\]
For the latter, each root's true residual weight is at least \(e^{-O(\lambda\sqrt L)}\), and the same label multiplicity is divided out from the weighted incidence sum. The main positive exponent is a fixed multiple of \(L/\ell_{j+1}(L)\), whereas
\[
               K\log K=O(L/H)=o(L/\ell_{j+1}(L))
\]
for each fixed \(j\ge1\). This strict separation is why the logarithmic factorial cost of the top star is harmless in the nested construction. The count lower and the positive weighted lower now prove (14) at stage \(j+1\). All constants and the required starting height are fixed for this stage. In particular the argument does not perpetuate a lower from a rare cohort merely by pretending independently sampled children: the previous families are actual prime labels, their products are pinned below the individual GRH limit, each real AP residual is controlled uniformly, and the entire incidence sum counts original genuine primes.

We have proved for every fixed \(j\) a true deficit of order \(L/\ell_j(L)\) at original count at least
\[
                   X/L\ \exp\{-O_j(L/\ell_j(L))\};
\]
and, returning to the same nonnegative compensated physical cost, the pressure lower
\[
 \boxed{\quad
   \sum_{X<p\le2X}
          e^{-\lambda W(p)-\lambda a_0 B_{Y_0}(p)}
             \ge X^{1-\lambda a_0}
                              \exp\{c_{\lambda,j} L/\ell_j(L)\},
                   \qquad c_{\lambda,j}>0 .
       \quad}                                                     \tag{17}
\]
The bounded root-dyad and \(1/L\) factors are absorbed into the strictly positive subleading exponent as before. The earlier extra \(\exp(c_\lambda L/H)\) is the first stage. The actual parent cohort at each later fixed stage has an iterated-logarithm smaller *denominator* in the magnitude of its negative fluctuation and a correspondingly stronger positive weighted exponent. Under finite E with \(Y_0\) above all terminal labels these are the raw W-deficit and W-pressure statements. With arbitrary E they retain the same fixed compensation and do not presume that \(W-c_W L\) is negative. The tilted concentration consequence of (12) holds likewise at each fixed scale \(L/\ell_j(L)\).

There is no uniformity in \(j\) being asserted. At each aggregation only a fixed fraction of the parent's logarithmic height is explicitly retained by its selected subtrees, and the constants \(b_j,c_j\) may decrease with the stage. Moreover the rarity in (14) is still super-logarithmic and each fixed-\(j\) deficit is \(o(L)\). It is therefore invalid to take an unproved growing-depth limit in (17), assert a fixed-linear deficit of an inverse-log-dense population, or infer a strictly larger leading power in the pressure. This is a hierarchy of genuine increasingly near-linear positive sources, with an explicit retained-log-height and rarity barrier, not independent generation of unknown terminal mass.
