# A fully terminal shallow tree and its classical leaf-mass exponent

R39 supplement to [the restricted-depth classical result](classical-shallow-halving-tree-multiplicity.md). A slight enlargement of the retained-child cutoff removes **every artificial leaf** while preserving the logarithmic depth bound and all preceding multiplicity lower bounds. We also obtain a sharp log-exponent for the average number and mass of the actual terminal leaves of this tree. Everything below uses only the actual factor recursion, classical BV, Brun--Titchmarsh, PNT/Mertens and an ordinary two-form upper sieve. No Hughes input, GRH or new true terminal supply is assumed.

For each true prime \(p>3\), let \(\mathcal T_+(p)\) be its genuine full factor tree, stopped at actual twin endpoints, pruned by retaining at a nonterminal vertex x exactly those literal child occurrences with label
\[
                           q\le\sqrt{x+2}.                    \tag{1}
\]
An omitted occurrence is simply not part of this retained subtree. Write \(B(p)\) for its number of leaf occurrences and \(A(p)\) for its total number of vertices. All multiplicities in these counts are literal.

### Exact depth and all-terminal property

At any actual nonterminal x the eligible \(D(x)=x-2e(x)\) is composite, with all prime factors at least 5. Its least actual factor is at most \(\sqrt{D(x)}\le\sqrt{x+2}\), so (1) retains at least one child. Therefore every leaf of \(\mathcal T_+(p)\) is a genuine terminal. In particular **every actual prime root has a true terminal descendant in this retained tree**, whether or not its terminal label was known beforehand. This is an existence statement within an existing factor recursion, not a supply of distinct new terminals.

For any retained edge x to q, since \(q\ge5\),
\[
            (q-2)^2\le x+2-4q+4\le x-2 .
\]
Thus the shifted log-height \(\log(x-2)\) is halved **exactly** at every step. Every vertex with label t at depth h obeys
\[
 h\le\frac{\log(\log(p-2)/\log(t-2))}{\log2}
       \le\frac{\log\log p}{\log2}+O(1).                         \tag{2}
\]
This avoids accumulating local approximation errors from \(\sqrt{x+2}\). In particular for \(p\in(X,2X]\), with \(L=\log X,H=\log L\), the entire retained tree has depth at most \(H/\log2+O(1)\), and a fixed universal \(2H\) bound for all large X.

The R39 older tree retaining \(q\le\sqrt x\) is a literal subtree of this new tree, with all its occurrences and paths preserved. The difference at this small boundary is real: for instance \(x=23\) has \(D(x)=25=5^2\), so the old cutoff retains neither factor 5 while the new one retains both. The new cutoff makes every old artificial stop impossible.

Consequently all classical R36--39 support and literal multiplicity bounds hold in \(\mathcal T_+(p)\) by containment. In particular for every \(c<\beta_*=0.6411857445\ldots\) and \(0<\delta<1-c/\beta_*\) there is \(\zeta>0\) such that uniformly for true \(5\le t\le2L^c\), the number of retained literal t occurrences is at least \(C H L^\zeta\) outside root measure \(O(L^{-\delta})\) in each actual large prime dyad. For terminal t these occurrences are **actual leaves** of the complete retained-to-termination tree. The common-root all-label result for \(c<\beta_* /(1+\beta_*)\), and the most-label result for \(c<\beta_*\), hold unchanged. The bounds remain independent of any new terminal supply.

## 1. An exact shifted-log budget

Define the genuine leaf mass
\[
             W(p)=\sum_{\substack{t\text{ literal leaf}\\
                                      \text{of }\mathcal T_+(p)}}\log(t-2).
\]
For an internal x list every prime factor of \(D(x)\) with multiplicity as \(q_1,\ldots,q_n\), \(n\ge2\). Then
\[
 \prod_{i=1}^n(q_i-2)
     \le (q_1-2)\prod_{i>1}q_i
     =D(x)-2\prod_{i>1}q_i
     \le D(x)-10\le x-8.
\]
Each omitted factor \(q_i-2>1\), so this also bounds the product restricted to the retained children. Thus the real nonterminal deficit
\[
               \Delta(x)=\log(x-2)
                     -\sum_{q\text{ retained child of }x}\log(q-2)
\]
is strictly positive. Telescoping over the literal finite tree gives the exact budget
\[
 \boxed{\qquad
      W(p)+\sum_{x\text{ literal internal node}}\Delta(x)=\log(p-2).
 \qquad}                                                       \tag{3}
\]
No independent-child model is involved. It proves \(B(p)\le W(p)/\log3\le\log(p-2)/\log3\). Also at a unary internal node its sole retained child has shifted log-height at most half the parent's, so its deficit is at least \(\frac12\log3\). The number of unary internal occurrences is therefore at most \(2\log(p-2)/\log3\); the number of branching internal occurrences is at most \(B(p)-1\), by the ordinary edge count in a tree with no artificial leaves. Hence
\[
                     A(p)\le4\log(p-2)/\log3.                 \tag{4}
\]
At most one genuine prime-factor occurrence of an internal vertex can be omitted by (1): two omitted factors would have product \(>x+2\ge D(x)\). The budget (3) does not imply that this omitted large factor has any particular terminal descendant.

## 2. Actual averaged terminal mass: the sharp log-exponent

Let E be the genuine terminal set. Choose any fixed terminal reward
\[
         0\le f(t)\le C_f\log(t-2)\quad(t\in E)
\]
which is positive on at least one fixed already existing terminal \(t_0\). Define the actual leaf reward
\[
 W_f(p)=\sum_{t\text{ literal leaf of }\mathcal T_+(p)} f(t).
\]
Thus \(W_f(p)\le C_f W(p)\le C_f\log(p-2)\), and it satisfies the genuine recursion
\[
 \begin{cases}
 W_f(p)=f(p),&p\in E,\\
 W_f(p)=\displaystyle\sum_{q\le\sqrt{p+2}}v_q(D(p))W_f(q),&p\notin E .
 \end{cases}                                                   \tag{5}
\]
Here sums use true prime factors q only. Put \(\beta_*=0.6411857445\ldots\), the solution \(\beta_*2^{\beta_*}=1\).

**Theorem.** For every fixed \(\epsilon>0\), for all large X,
\[
 \boxed{\quad
    L^{\beta_*-\epsilon}\ll_{\epsilon,f}
                \mathbb E_{p\sim\nu_X}W_f(p)
       \ll_{\epsilon,C_f} L^{\beta_*+\epsilon},
 \quad}                                                        \tag{6}
\]
where \(\nu_X\) is the original true log-weighted prime root law on \((X,2X]\). In particular the exact average log-exponent, not a claimed limiting coefficient, is \(\beta_*\). The same lower exponent already holds for the indicator reward of a single fixed known endpoint.

We give the details of the classical upper and lower, since retaining the coefficient one, rather than a crude dyadic normalization constant, is essential here.

### 2.1 Actual one-step averaged recursion

Use the slightly different positive dyad functional
\[
 J_f(X)=\frac1{\log2}\sum_{X<p\le2X}\frac{\log p}{p}W_f(p).
\]
The ratio between this measure and \(\nu_X\) is bounded above and below uniformly for all large X by PNT. It is convenient because a complete lower-scale dyad of label q satisfies
\[
 \frac{\log2}{\log(2Y)}J_f(Y)
      \le\sum_{Y<q\le2Y}\frac{W_f(q)}q
      \le\frac{\log2}{\log Y}J_f(Y).                            \tag{7}
\]

Fix \(0<\theta<1/2\). For \(q\le X^\theta\) all prime-divisor occurrences in any eligible root are retained by (1). Keeping only first powers, the two true unit classes modulo \(6q\) have combined prime main coefficient \(1/(q-1)\). Classical BV with its maximum partial-interval errors, followed by partial summation in the weight \(1/p\), gives
\[
 J_f(X)\ge \sum_{q\le X^\theta}\frac{W_f(q)}{q-1}
                              -O_{J,\theta,C_f}(L^{-J})        \tag{8}
\]
for arbitrary prescribed fixed J. In detail, summing \(\log p/p\) in the two classes has main \(\log2/(q-1)\); division by \(\log2\) yields the displayed coefficient. The extra \(W_f(q)\ll C_f L\) is paid by a stronger fixed BV saving. Prime powers in the von Mangoldt sums cost only a power of X below the fixed half-level. A terminal parent has no small prime divisor of its eligible prime neighbor, so its nonnegative reward may be ignored in this lower.

For the upper, every retained q is at most \(\sqrt{2X+2}\). The first powers in the tail \(X^\theta<q\le\sqrt{2X+2}\) obey the classical BT bound for the two unit classes, whose log denominator is at least \(\frac12 L-O(1)\). The corresponding contribution is at most a fixed absolute constant C times \(\sum_{\rm tail} W_f(q)/(q-1)\). The upper weight uses \(\log p/p\ll L/X\), sufficient for this tail whose width in log-height will be chosen small.

Higher prime powers contribute \(O_{C_f}(1)\). For \(q^k\le X^{3/4}\), \(k\ge2\), BT with the modulus \(6q^k\) gives after normalization \(O(1/q^k)\), and \(\sum_{q,k\ge2}\log q/q^k<\infty\). For \(X^{3/4}<q^k\le2X+2\), the trivial integer count per progression is \(O(X/q^k+1)=O(X^{1/4})\). There are \(O(\sqrt X L)\) possible pairs \((q,k)\) here, and each contributes at most \(O_{C_f}(L^2 X^{-3/4})\) by \(W_f(q)\ll C_f\log q\). This part is negligible. The argument overcounts unretained divisors only upwards. The term from terminal roots themselves is also \(O_{C_f}(1)\): the usual two-prime upper sieve counts \(O(X/L^2)\) such roots, each with weighted summand \(O(C_f L^2/X)\). Finally replacing \(1/(q-1)\) by \(1/q\) costs \(O_{C_f}(1)\) by the same weight bound. Thus
\[
 J_f(X)\le
       \sum_{q\le X^\theta}\frac{W_f(q)}q+
       C\sum_{X^\theta<q\le\sqrt{2X+2}}\frac{W_f(q)}q+
                                           O_{\theta,C_f}(1). \tag{9}
\]
The constant C in front of the tail is absolute, so it is harmless when taking a sufficiently small **fixed** width \(1/2-\theta\). We need no BV result at the exact half-level. The elementary two-form sieve here is the same uniform Selberg upper bound proved in R32 §2, with the two forbidden residues for p and its true eligible neighbor.

### 2.2 Sharp mean upper exponent

Let \(\beta\in(\beta_*,1)\) be fixed. We prove \(J_f(X)\le K L^\beta\) by induction over dyadic scale intervals, for K sufficiently large. Choose fixed \(\theta<1/2\) sufficiently close to one half that
\[
         \frac{\theta^\beta+
                   C((1/2)^\beta-\theta^\beta)}{\beta}<1.     \tag{10}
\]
This is possible because the limit of the left side is \((1/2)^\beta/\beta<1\).

Under the inductive bound on all younger dyads \((Y,2Y]\), put \(v=\log Y\) in (7). The upper contribution of that dyad to a reciprocal W-sum is at most \(K(\log2)v^{\beta-1}\). Partitioning the two q-ranges in (9) into these actual dyads, enlarging boundary dyads upwards, gives the respective upper sums
\[
 \begin{split}
 &K\,\frac{(\theta L)^\beta}{\beta}+o(KL^\beta)+O_{C_f}(1),\\
 &K\,\frac{((1/2)L)^\beta-(\theta L)^\beta}{\beta}
                                                +o(KL^\beta).
 \end{split}
\]
These are Riemann sums in log-height with mesh \(\log2\); the low finite base fragment in the first sum is bounded, and the \(O(1)\) log-endpoint enlargement contributes only \(O(K L^{\beta-1})\) at the high endpoints. All label dyads used have left endpoint \(<X/2\) for large X because the largest q is \(O(\sqrt X)\). Hence they are covered by induction on the intervals \([2^j X_0,2^{j+1}X_0)\). The o-terms are uniform once the fixed base is large. Equations (9),(10) close the induction, first choosing that base large and then K large enough for its bounded initial scales and the absolute additive term. If \(\beta\ge1\) the upper already follows from (3). Thus the upper in (6) holds.

### 2.3 Sharp mean lower exponent from any one existing terminal

Let \(0<\beta<\beta_*\). Choose fixed \(\theta<1/2\) close enough to one half that \(\theta^\beta/\beta>1\). The reward at the fixed terminal \(t_0\) is positive, so the q-sum in (8) is bounded below by a positive constant once \(X^\theta\ge t_0\). Thus after going to sufficiently large X, its additive error can be absorbed at any fixed small relative penalty \(\eta>0\):
\[
                  J_f(X)\ge(1-\eta)
                             \sum_{q\le X^\theta}W_f(q)/q .
\]
Choose \(\eta\) with \((1-\eta)\theta^\beta/\beta>1\). There is also a fixed positive dyad lower \(J_f(Y)\gg_f1\) for all sufficiently large Y: the fixed reduced class \(p\equiv1\bmod6,\ p\equiv2\bmod t_0\) has its ordinary PNT main term, and \(t_0\mid D(p)\) is a retained actual child for \(p>t_0^2\). Its subtree already has the reward \(f(t_0)\). This verifies the needed base using existing primes, not a hypothetical high terminal.

Under the inductive lower \(J_f(Y)\ge k(\log Y)^\beta\), keep only whole younger dyads below \(X^\theta\). By the lower in (7), the log-variable Riemann sum gives
\[
           \sum_{q\le X^\theta}W_f(q)/q
              \ge k\,\frac{(\theta L)^\beta}{\beta}
                                                 -o(kL^\beta).
\]
Indeed its dyad weight is at least \(k(\log2)v^\beta/(v+\log2)\); the removed lower fragment and the partial top dyad cost a negligible fraction for fixed large base and high L. The strict coefficient margin then closes the dyadic induction, with k chosen small to fit the initial compact scale range using the fixed positive dyad lower. The preliminary additive absorption above used the existing terminal's own positive weight, so no circular dependence on this small k is necessary. This proves the lower in (6).

## 3. Consequences and the remaining terminal-supply gap

Taking \(f=1\) on all true terminal endpoints gives the actual number \(B(p)\) of leaves. Taking \(f(t)=\log(t-2)\) gives the exact budget mass \(W(p)\) of (3). Both rewards are positive on a known terminal (e.g. 5). Hence by (6)
\[
          \mathbb E_{\nu_X}B(p)=L^{\beta_*+o(1)},\qquad
          \mathbb E_{\nu_X}W(p)=L^{\beta_*+o(1)} .
\]
The total vertex count \(A(p)\) is between B(p) and a constant times \((H+1)B(p)\), since every vertex lies on some path to a real terminal leaf and the depth is uniformly bounded by (2). Thus \(A(p)\) has the same average log-exponent \(\beta_*\). In particular for every fixed \(\epsilon>0\) the full shallow-to-real-terminal tree has \(A(p)\le L^{\beta_*+\epsilon}\) except on root measure \(O_\epsilon(L^{-\epsilon/2})\), by its average upper with exponent \(\beta_*+\epsilon/2\). R37--39 separately give positive-power typical lower multiplicities of existing actual labels; (6) alone is an average, not a matching typical lower for the whole exponent.

The same comparison (6) also applies to \(f={\bf1}_{\{5\}}\) or to any fixed nonempty set of already existing terminals. Thus even the contribution of **one fixed known terminal label alone** has the same mean log-exponent as the entire all-terminal shallow tree. This is a precise limitation of the new size comparison: a total size with exponent \(\beta_*\), or even a large literal multiplicity within a logarithmic-depth all-terminal tree, cannot by that exponent distinguish the contributions of an already existing finite palette from a genuinely new endpoint. Neither a positive lower for the reward of unknown high leaves nor a strict residual after subtracting the known terminal contributions has been obtained. The all-leaf and sharp-size results therefore advance the structure of the actual tree, but do not prove a new twin prime.
