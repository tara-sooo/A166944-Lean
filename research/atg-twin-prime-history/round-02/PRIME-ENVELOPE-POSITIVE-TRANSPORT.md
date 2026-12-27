# Positive envelope-weight transport at many genuine cuts of the same Chen population

Paper deduction from the canonical complete-prime genealogy envelope in `prime-envelope-chen-weight.md`, and the actual boundary upper bounds in `chen-boundary-bridge.md`. It gives a lower bound on a **positive normalized real transport** under finite twins. It neither proves a lower mean of the fixed weight on a dyadic full Chen population of the strength of the false-row error, nor proves twin-prime infinitude. The weights on the births and endpoints are not fitted separately; they are the same canonical h evaluated on the actual integers.

## 1. A weighted capacity of the actual common-cut alphabet

For every n coprime to 6 use the nonnegative completely multiplicative envelope weight

    h(n)=(n/M(n))^β,  β>0 fixed,

where M is the product of upper terminal primes with their full genealogical multiplicities. Thus 0<h(n)≤1, and for every true prime p≥5, `h(p)=(p/(p−2e(p)))^β h(p−2e(p))`. Use the parameter notation and actual least-crossing convention of the Chen bridge: `w asymp sqrt X`, `L=log X`, `H=log log X`, `f(v)=v−d(q(v))` for the actual least label q(v)≤w. Define `B(J)` to be the genuine crossing sources `f(b)≤J<b`, not an arbitrary set of this size. On such an edge assign the **same evaluated weight**

    h_b = min{h(b−1), h(b+1)}.

Both neighbors are coprime to 6. This definition is strictly positive, also at a fully composite crossing. It includes the actual prime value when that side is the smaller weight; it never misclassifies a composite as prime. The following bound averages over the allowed six-lattice macroscopic cuts before any sources or policy are selected:

    mean_J S_h(J) ≪_β w H^C/L⁴,
    S_h(J)=Σ_{b∈B(J)} h_b.                              (1)

To see this, the low-q crossings (`q<w/L`) and the high-q crossings with **both** neighbors composite have average site count O(wH^C/L⁴) by the already proved Chen bridge estimates (including the possible square cases). On these sites use h_b≤1. All remaining high-q crossings have a genuine prime P on one side and a composite share `q u` with u prime on the other, because `(w/L)^3≫X`. They satisfy `P=qu±2` and `q,u≥c w/L`; the two are in polynomial rough bands, and q is the least-label crossing. Thus they are actual rough squarefree or square Chen alternatives, regardless of which side is prime. The positively weighted false-Chen estimate of `prime-envelope-chen-weight.md` gives on the full macroscopic slab

    Σ such sites h(P) ≪_β X H^C/L⁴.

Its proof applies also to P−2=qu: in the fixed-q estimate simply replace the prime form `qu−2` by `qu+2`, and, with e(u)=b, replace the shifted forbidden class `2/q−2b` by `−2/q−2b`; the exceptional prime divisors of `q(q−b)` become those of `q(q+b)`, with the same singular-factor bound and h-harmonic savings. Here the sums of h(q)/q over the fixed polynomial bands are O_β(1/L) exactly as in the cited proof; no lower prime-pair estimate is invoked. On every such site h_b≤h(P). Each site can contribute to at most O(w) actual cuts, hence normal weighted capacity has mean O(wH^C/L⁴). This proves (1). Neither fresh-label exclusions nor low-weight assumptions on absorbed roots enter the argument. True twins do not give outgoing least crossings.

## 2. One dense source population and many common cuts

Assume finitely many twin primes for the following implications. Let B denote the largest upper terminal prime, and let `A_B=max(1, log B/log 4−1)`. The complete genealogy leaf bound gives `M(n)≤B^{g(n)}≤n^{log B/log 4}` for integers n coprime to 6 (use the leaf bound for each prime and multiply). Therefore on all the actual p of a fixed macroscopic slab

    h(p) ≫_β,B X^{−δ},      δ=β A_B.                   (2)

Choose any fixed 0<γ<1/2 and β>0 sufficiently small that δ<γ; this is a fixed β under the finite B hypothesis, not a changing weight or an uncontrolled β→0 limit. Put `W=w X^γ` (rounded if necessary). The genuine unbalanced Chen supply of the Chen bridge gives a set of ≫X/L² actual macroscopic sites x, with `x−1=p` prime and `x+1=s t` semiprime, both factors in polynomial rough bands and t>w. It is the same known Chen input; its interval selection can be repeated on the enlarged width W, without claiming lower supply everywhere. Since W=o(X), each interior root contributes on ≍W choices of translation base J₀ to the upper box `J₀+[2W,3W]`. Hence average count of Chen roots in that box is ≫W/L², and the same fixed-dimensional upper sieve gives a uniform O(W/L²) upper bound on individual counts. A fixed positive proportion of J₀ have ≫W/L² genuine Chen roots in this upper box.

Independently use (1) with a sufficiently large fixed multiple of its mean to make the exceptional cut fraction smaller than a sufficiently small constant. By averaging the number of such exceptional cuts in the lower box `J₀+[0,W]` and Markov, one can choose a J₀ that has both the dense upper Chen box and a large positive proportion (say at least 3/4) of lower cuts satisfying (1) pointwise with that fixed multiple. Discard endpoint bands at macroscale if necessary. Fix this single actual Chen source set C henceforth. Select k≍W/w≍X^γ of the good lower cuts separated by at least 2w, by greedy spacing in the six-lattice lower box. All C-origins lie above all selected cuts; the original q-bound w remains above the least-factor bound for composite v±1 throughout this macro interval, including the landings. Run their **same** least policy down to the lowest chosen cut (or a true stop). Under finite twins, the paths really do cross every cut since the slab is large. Each crossing is performed with its physical edge. Since each legal step has length ≤w+1, the same physical edge cannot cross two of the selected cuts. The source cohort does not change between cuts.

The original positive h-mass of this source cohort is

    U=Σ_{x∈C} h(x−1) ≫ W X^{−δ}/L².                  (3)

This is a lower bound for the **fixed canonical weight on exactly the same actual Chen starts**, not for the unweighted count with h=1 or for a different marked cohort. Although power-small per birth, (3) uses a sufficiently long source box so its positive weight greatly exceeds the total weighted capacity of any one selected physical cut. It does not presume that h is locally conserved as a field on all vertices.

## 3. Positive normalized loads and a simultaneous second moment

For each selected cut J, define the actual incoming h-mass of its physical crossing source b by

    U_b(J)=Σ_{x∈C : actual path crosses at b} h(x−1).

Under finite twins, Σ_b U_b(J)=U exactly, since the birth weight is inherited by its actual history until the crossing. It is not the same quantity as h_b, which is evaluated anew, using the very same multiplicative envelope, on the two genuine endpoint-source neighbors. The **positive normalized amplification** is `A_b=U_b/h_b`. Allow arbitrary real mergers; there is no independence assumption on the roots or paths.

Cauchy–Schwarz on a common physical cut and (1),(3) give the nonzero lower bound

    Σ_{b∈B(J)} U_b(J)²/h_b ≥ U²/S_h(J)
                           ≫ w X^{2γ−2δ}/H^C.        (4)

Since the chosen cuts have distinct physical crossing edges, the sum of (4) over all k cuts is a genuine joint weighted quadratic load on distinct events along the same actual histories:

    Σ_{J selected} Σ_b U_b(J)²/h_b ≫ w X^{3γ−2δ}/H^C. (5)

These are positive contributions to one source-weighted transport matrix with the endpoint weight evaluated from the canonical polynomial envelope. They are not local ranks added across different random cohorts or independent prime incidences.

A positive result along individual histories follows as well. Fix 0<ε<γ−δ and put `Q_amp=X^{γ−δ−ε}`. At any one of the good cuts the total h-mass absorbed by edges with `A_b≤Q_amp` is at most

    Q_amp S_h(J) ≪ X^{−ε} H^C/L² · U = o(U).

On the probability space of the actual original Chen roots weighted by h(x−1)/U, average these exceptional proportions over the k selected cuts. Markov shows that 1−o(1) of that **same weighted root population** visits `(1−o(1)) k` distinct genuine crossing edges with amplification `A_b>Q_amp`. This is a positive simultaneous lower contribution, not an assertion that any particular endpoint still has p(x)=p(b), or that its original least label has never been used. In particular if there were a positive h-mass of the same actual roots with low amplifications on a fixed positive fraction of the selected cuts, infinitely many true twins would follow. The required low-amplification comparison remains unproved; (4)–(5) specify a quantitative upper target for an independent joint polynomial/transport inequality.

For clarity the ratio is itself an exact common-field multiplicative gain. On every physical vertex v set `H(v)=min(h(v−1),h(v+1))`. At a Chen birth x, `h(x−1)=((x−1)/(x+1))^β h(x+1)`, so H(x)=h(x−1). For every original actual internal edge define the positive field ratio `R(v→f(v))=H(v)/H(f(v))`. Then, up to the crossing source b (not taking the crossing edge), telescope gives

    A_b = Σ_{x crossing at b} H(x)/H(b)
        = Σ_{x crossing at b} ∏_{edges x→...→b} R(edge).

One can therefore treat (4)–(5) as a lower bound for common-field history gains summed over the actual root fibers, not as separate arbitrarily chosen gains at each prime or each occurrence. This identity **does not bound** a path gain, since H is not known monotone along legal steps. A one-edge preservation of genealogy on a specific virtual stride does not imply preservation of H on a real history.

A useful further distinction is to separate genuine one-root weight drop from mere multiple arrivals. Let `m_b` be the ordinary number of these C-paths using b, and set `D=X^{γ−δ−2ε}` for ε small enough that the exponent stays positive. At a high-amplification crossing with m_b≤D, the sum of the individual ratios `H(x)/H(b)` is A_b≥Q_amp. Those roots with individual ratio at most `Q_amp/(2D)` contribute at most `Q_amp/2` to that sum. Thus at least half of the actual h-mass at this crossing consists of paths with a **true envelope-weight drop** `H(x)/H(b)>X^ε/2` from the original birth to this very real source. Consequently at every selected cut at least `(1/2-o(1))U` of the positive input h-mass must either use a gate with ordinary C-load >D, or suffer this genuine single-path envelope-weight drop. This is an additional nonnegative alternative on the same histories. Repeated cuts may share the same cumulative drop, so they cannot be charged as independent multiplicative drops to one path. Endpoint weights are positive and computed once per physical integer, not separately for each root.

## 4. Scale and exact first-launch limitations

There is already a positive lower on the canonical weight over a single genuine Chen strip if one allows β to be `b/log X`: by (2) its weighted Chen mass is ≳_B `e^{−A_B b} w/L²`. This is **not** a lower with the fixed-β comparison from `prime-envelope-chen-weight.md`. The dependence on β is essential. Even under finite B, for β→0 the elementary bound `h_β(p)≥p^{−A_B β}` on the complete primes forces

    Σ_p h_β(p)/p ≥ log(1/β)−O_B(1).

For instance split at `exp(1/β)` and subtract `Σ_{p≤exp(1/β)}(1−p^{−A_Bβ})/p=O_B(1)` by `1−e^{−v}≤v` and the prime harmonic log sum. The two-arm Pollack calculation giving the fixed-β false Chen error uses a factor `exp(Σ h_β(p)/p)` on each arm. These factors in the convergent-sum version necessarily grow at least as 1/β apiece. Even if their sums are truncated, for β=b/log X with fixed b>0 the same elementary argument up to X^η for any fixed η>0 gives Σ_{p≤X^η}h_β(p)/p≥log log X−O_{B,b,η}(1). Thus merely substituting β≈1/log X into those very upper bounds consumes the two-log error saving. It would be invalid to claim a contradiction by this substitution without a different estimate retaining a uniform smaller constant. This is a limitation of that particular comparison, not a proved lower on the actual false subset for moving β.

The new real genealogy midpoint from `ALL-PRIME-GENEALOGY-TRANSPORT.md` gives an exact positive identity on a split-only Chen subcohort if it is supplied. With `x−1=st−2` prime, `s,t≡1 mod6`, `t>w`, the unique real initial step removes d(s), and the genealogical anchor `x'=x−2d(s)` has the opposite composite share `x'−1=s(t−2)`. The fixed h satisfies

    h(x−1)=(1−2/(st))^β h(s)h(t),
    h(x'−1)=h(s)h(t−2)=(1−2/t)^β h(s)h(t).

Thus the positive weight of these two specific neighbors is asymptotically the same on the actual same roots. Renormalizing the birth weight by the genuine first-label factor h(s) leaves the genuine cofactor weight h(t) up to a factor 1+o(1). The larger t is above the original legal cutoff w and cannot itself be used as a later label of any original path; the virtual second s-stride is not an original legal action. The midpoint landing's two odd-neighbor weights are uncontrolled by these two identities. Consequently we have a concrete exact anchor comparison but cannot use it to replace the residual h(t) by one or to deduce any per-history h-gain bound.

**Residual.** Under finite twins the same canonical positive h evaluated at genuine births, genuine crossings and actual neighbor integers satisfies the joint lower (4)–(5), with an explicit amplified majority of the same relatively small but polynomially positive weighted cohort. The upper side would need to exploit full polynomial structure or arithmetically controlled real histories, not arbitrary normalization of each individual root. A lower of the fixed-β h-weighted true Chen mean larger than its known false-row error, and a bound contradicting (4) on these actual common histories, are both still open. These distinctions are important: carrying h as birth mass is not a proof that the current vertex's h stays the same, and the lower zero-quotient selector estimate cannot be manufactured by counting weighted arrivals with that unsupported identification.
