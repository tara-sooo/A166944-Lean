# R56: compensation of a one-label deficit by actual high-terminal frontier mass

This is a paper consequence of R55's fixed-moment theorem, R21's stopped actual path law and R28's terminal-tail comparison, hence uses their stated external Hughes analytic inputs. It does not assert the independent positive supply of rare low-count roots, nor prove twin-prime infinitude. The prime root and all its literal branches stay the same throughout.

## 1. The high-terminal compensation

For primes $p>3$ let $e(p)=\pm1$ denote their unit residue modulo 6 and put $D(p)=p-2e(p)$. The real stopped genealogy branches at nonterminals into all prime factors of $D(p)$, counting multiplicity, and stops precisely at true twin endpoints $E$. Write $t^+=\max(t,D(t))$ for the upper partner of $t\in E$.

Fix a height $Y\ge7$ and use the actual terminal subset
\[
 T_Y=\{t\in E:t^+>Y\}.
\]
The cut uses both endpoints of each pair simultaneously. On the complete actual tree of a prime root $p$, let $N_t(p)$ count the occurrences of terminal $t$. Define the literal high-terminal leaf log mass and its complement by
\[
 B_Y(p)=\sum_{t\in T_Y}N_t(p)\log t,\qquad C_Y(p)=\log p-B_Y(p).
\]
Extend both completely additively on integers coprime to six. These are not the number of distinct terminals, nor the result of independently resampling child labels. In particular $B_Y(p)\ge0$, while $C_Y(p)$ need not be nonnegative due to the true signed log shifts.

Let $h_Y(p)$ be the probability of hitting $T_Y$ for the real log-size-biased one-lineage kernel, choosing each prime child occurrence of $v$ with probability $\log q/\log D(v)$. For an occurrence at the end of a path $p=v_0,\ldots,v_j=t$, the probability of the literal path is
\[
 {\log t\over\log p}\prod_{i<j}{\log v_i\over\log D(v_i)}.
\]
If $t\in T_Y$, then $t>Y-2$. Along ancestors of such a leaf the labels increase geometrically backwards because each child at a genuine composite shift is at most $(v_i+2)/5$. Each factor in the product is $1+O(1/(v_i\log v_i))$. Summing these errors over one descending path, including an empty path if the root is terminal, and then summing the disjoint literal leaf-path events, proves
\[
 {B_Y(p)\over\log p}=\bigl(1+O(1/(Y\log Y))\bigr)h_Y(p).             \tag{1}
\]
This is a relative bound on the nonnegative mass, also when it is zero. In particular $B_Y,C_Y\ll\log p$ in absolute value. No assertion that the bare log mass is exactly conserved at each nonterminal is needed.

For a nonterminal root, $B_Y(p)=B_Y(D(p))$ by the full branching rule. At a true terminal, both members of the pair are either in $T_Y$, with $B_Y(p)=\log p$, or outside, with $B_Y(p)=0$. Consequently $C_Y$ satisfies the actual shift relation $C_Y(p)-C_Y(D(p))=O(1/p)$ for all primes $p>3$; it is identically zero on $T_Y$, and bounded by $\log Y$ on the other terminals. This last property enables the R55 high-moment theorem even if infinitely many true terminals exist.

Write $b_Y=c_{B_Y}$ for the linear R04 log slope; the slope of $C_Y$ is $1-b_Y$, by Mertens and slope linearity. R04 normal order and the pointwise log bound give
\[
 \lim_{X\to\infty} E_{p\sim\nu_X}{B_Y(p)\over\log p}=b_Y,
\]
where $\nu_X$ is the reciprocal prime probability on $(X,2X]$. Hence (1) and the R21 full stopped terminal law imply
\[
 b_Y=\bigl(1+O(1/(Y\log Y))\bigr)\lambda(T_Y).
\]
The R28 terminal-tail estimate (11) and the ordinary two-form upper sieve give
\[
 \boxed{\quad
       b_Y=\sum_{t\in T_Y}{1\over t}
               +O((\log Y)^{-1-r}(\log\log Y)^C),
       \qquad 0\le b_Y\ll 1/\log Y .\quad}                       \tag{2}
\]
Here the subset at the pair boundary can be handled by the R28 dyadic subset statement; $T_Y$ differs from the numerical tail $t>Y$ by at most the boundary pair. The estimate is valid even if that pair straddles the cut. The parameter $Y$ in the next section is fixed sufficiently large that $b_Y<1/2$.

## 2. Arbitrary fixed inverse-log rare classes of the same genuine roots

Let $F$ be any fixed nonnegative completely additive genealogy observable in R55's class with $F(p)\ll\log p$, $F(p)-F(D(p))=O(1)$, uniformly bounded terminal values, and strictly positive R04 slope $c_F$. The actual count of the interior label 23 is an example by R55's variance-gap note. Define
\[
       a_Y={c_F\over1-b_Y},\qquad
       G_Y=F-a_Y C_Y=F+a_Y B_Y-a_Y\log .
\]
Its slope is exactly zero. It is completely additive, $O(\log p)$, has bounded local shift discrepancy, and on genuine terminals its values are bounded by a constant depending only on $F,Y$. Thus it lies in the scope of R55's zero-slope Gaussian/moment theorem (the terminal boundedness condition is satisfied unconditionally, not on a conjectural subset of terminals).

For every fixed integer $m\ge1$, R55 gives
\[
 E_{\nu_X}|G_Y(p)|^{2m}\ll_{F,Y,m} L^m,\qquad L=\log X .
\]
Apply Markov and the bounded density ratio between uniform and reciprocal prime laws on the dyad. For every fixed $\eta>0,J>0$, choosing a fixed $m>J/(2\eta)$, the exceptional set has uniform prime probability $O_{F,Y,\eta,J}(L^{-J})$. We obtain the **centered actual terminal compensation**
\[
 \boxed{\quad
 \left|F(p)-c_F\log p+
      a_Y\{B_Y(p)-b_Y\log p\}\right|
      \le L^{1/2+\eta}
 \quad}                                                        \tag{3}
\]
except for $O_{F,Y,\eta,J}(X/L^{J+1})$ actual primes $p\in(X,2X]$. All parameters, including moment order, are fixed before $X\to\infty$.

Consequently (3) is valid on almost every member of *any* actual selected cohort of at least $\gg X/L^A$ roots for a fixed $A$, without assumptions on what conditions define that cohort: request $J>A$. It likewise transfers by Hölder to a weighted probability on the real prime dyad whose Radon--Nikodym density with respect to the prime probability has $L^r$ norm $\ll L^A$ for some fixed $r>1,A$; request sufficiently large fixed $J$. No such norm bound is assumed for an arbitrary #011 small-product weighted population. A subpower-density cohort with super-logarithmic loss need not preserve (3). This is a deterministic exceptional-set transfer, not a conditional independence argument.

The same result holds simultaneously for any fixed finite list of observables by union bounding the exceptional counts. The common high-terminal mass $B_Y$ is literal and independent of which observable is used.

In particular if $F(p)=0$ on an actual inverse-log-dense cohort, then for any fixed $0<\eta<1/2$, except on a negligible fraction of that cohort,
\[
          B_Y(p)=\log p+O_{F,Y}(L^{1/2+\eta}).                  \tag{4}
\]
More generally $F(p)\le L^\theta$, $1/2<\theta<1$, forces $B_Y(p)=\log p+O_{F,Y}(L^\theta)$ there (take $\eta<\theta-1/2$). Formula (4) locates the *whole* literal log frontier in actual high twin endpoints, not just one path towards a known terminal. By (1) the true high-terminal hitting probability is $1-O(L^{\theta-1}+1/(Y\log Y))$. One can take arbitrary large fixed $Y$ after the parameters of the cohort lower bound are fixed. If a cohort lower only holds along some unbounded sequence, select a sufficiently slow diagonal sequence of heights $Y\to\infty$ along it; no uniformity in a moving $Y$ or growing moment order is implicit.

Even a fixed relative one-label deficit, instead of near-zero count, provides nonzero high-terminal mass: on $F(p)\le(c_F-\epsilon)\log p$, equation (3) with $\eta<1/2$ gives $B_Y(p)\ge(b_Y+\epsilon/(2a_Y))\log p$ for all but the stated inverse-log exceptional roots, for all large $X$. Since $b_Y\ge0$, this is a fixed positive fraction of the literal log frontier. It would produce at least one actual new terminal beyond any fixed list if the deficit cohort has the given inverse-log density.

There is also an **unconditional in the twin-set size** one-sided large-deviation estimate for such $F$. For every fixed $\epsilon,J>0$, choose a sufficiently large fixed $Y$ so that $a_Y<c_F+\epsilon/2$, using (2). Take $0<\eta<1/2$. Since $B_Y\ge0$, (3) implies
\[
   \#\{X<p\le2X:F(p)\ge(c_F+\epsilon)\log p\}
                \ll_{F,\epsilon,J}X/L^{J+1}.                  \tag{5}
\]
In the other direction, a fixed lower departure from the usual slope can only have inverse-log mass if it is borne by genuine high-terminal leaf mass, as above. The raw fixed-coordinate R55 moment theorem without this compensation would not apply to the nonzero-slope centered count when high terminals are present (their centered values are unbounded). Thus (3)--(5) transfer the bounded-terminal, zero-slope theorem to the actual nonnegative terminal signal and reveal its asymmetry.

## 3. Comparison with the all-low-charge and reverse-routing approaches

The construction requires neither $Q=o(L)$ nor small total signed defect. It uses any one positive-slope bounded-terminal label count and thus separates that test from the much stronger R03 low-charge target. It does **not** establish the required positive deficit cohort. The R54 power prescription with $M=7^j$ reduces typical cofactor slope by a fixed fraction only if $\log M$ is a fixed fraction of $L$, at population cost $1/M$. Its subpower-loss example with $\log M=L/\sqrt{\log L}$ remains smaller than every fixed inverse-log density and cannot be intersected using the exceptional-set bound (3). R55's fixed Gaussian limit concerns deviations of order $\sqrt L$; neither it nor its fixed moment bounds gives positive supply at $L^\theta$ or a fixed fractional slope reduction with the required probability. Under finite terminals $Y$ larger than the whole terminal palette gives $B_Y=0$, and the entire lower-tail assertion is then consistent with the finite alternative.

Ford's *Sieving very thin sets of primes, and Pratt trees with missing primes* (arXiv:1212.3498, Theorem 1 and §§3--4) gives a power upper for a proper set of primes closed under all factors of $p-1$, not a lower for roots avoiding a prescribed label. Its inverse column argument uses the always-present factor 2 of odd $p-1$ and obtains a strict mass loss by removing a multiplier in an excluded residue class. Here all prime children exceed 3, the signed inverse relation is $z(p)=2-\prod z(q_i)$, $z(q)=e(q)q$, and terminal rows are exempt. Ford's fixed factor 2 is absent. R03 instead supplies an actual finite-palette signed contraction for its own small source penalty. Neither upper contraction certifies positive supply of the corresponding avoidance roots.

For comparison, we retrieved and read Rahil Banthia's two supplied December 2026 PDFs, *Counting fast Collatz trajectories in an open interval* (https://github.com/anotb/collatz-density/blob/main/k4/interval.pdf, §2.4 and Propositions 2--4) and *Fourier cancellation and entropy in the Collatz inverse tree* (https://github.com/anotb/collatz-density/blob/1fb8079c66c481a9bf5c12752032a470bc1f2d21/additive-routing/collatz-routing.pdf, Lemma 2 and Theorem 3). These assert formalized explicit positive-density lower bounds for fast Collatz starts, not convergence for all integers. Their valid inverse binary word condition is exactly one congruence modulo $3^d$, and the last high odd visit of a forward orbit identifies its junction, controlling multiplicities. The second note proves Fourier cancellation uniformly with a bounded mark on the total waiting time. The first note uses the distribution of last-high sources in residue classes and short inverse prefixes to enter a passing residue, then counts valid inverse continuations at the needed height. We did not independently replay either Lean proof. In the present prime tree strict descent already identifies the first high-to-low cut, and (1) is a whole-frontier mass transfer with no independent words. However, the exact inverse formulas here produce an actual *candidate* parent $2-\prod z(q_i)$; prime admissibility is not equivalent to a finite sequence of local congruences. Even a single line of genuine cheap inverse multipliers therefore has a simultaneous affine prime-value condition. A Fourier mixing or entropy argument for the congruence-valid candidate words alone cannot replace a genuine-prime lower bound. The concrete contribution here is instead (3), a uniformly transferable high-terminal compensation at fixed inverse-log rare-root scales, retaining the real branching and terminal conditions.

**Status.** This closes an actual terminal-localization step at polynomial-log rarity, including near-total high-terminal log mass on the same roots with very low one-label count. It neither assumes nor supplies a cohort lower for the one-label deficit; in particular it is not a claim that arbitrary low-charge or label avoidance follows from the Collatz source construction, the R55 Gaussian limit or Ford inverse-tree bounds.
