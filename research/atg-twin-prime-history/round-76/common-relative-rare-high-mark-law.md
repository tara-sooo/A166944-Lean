# R76 lead: a common relative rare high-mark law for actual prime and ordinary cofactor populations

The growing exact mark-set comparison at strict individual half-power level also yields a useful *direct signed comparison*. Prime conditioning changes the probability of a high child divisor from \(1/q\) to \(1/(q-1)\) (or leaves it \(1/q\) when it already divides the prescribed modulus). On a whole exact rare event with many prescribed high labels, this difference is uniformly relative-small, not merely small in total variation. We give an explicit common-law result for both actual populations. It does not evaluate the remaining full genealogy or the true neighboring-prime endpoint atom.

## 1. Two true populations and the finite model on the same labels

Let \(v=\log X,H=\log v\), and fix \(\theta,\kappa>0\) with \(\theta+\kappa<1/2\). For each fixed six-unit \(d\le X^\theta\), put \(I_d=((X-2)/d,(2X-2)/d]\) and choose its unique reduced class \(a\equiv 5d^{-1}\bmod6\). Compare:

* the actual primes \(p=da+2\sim X,\ p\equiv1\bmod6\), carrying their literal cofactor a;
* all ordinary integers a in the very same \(I_d\) and class modulo 6.

Normalize each by its actual count. These are two actual probability laws, also when the specified d comes from a very sparse genuine label set. Let \(\mathcal J\) be any supplied set of actual primes in \((Y,Q]\), where \(Y=\exp(H^2)\), \(Q\ge Y\), and \(\log Q=o(v)\). For an actual a write \(M(a)=\{q\in\mathcal J:q\mid a\}\), using distinct labels. In the ordinary independent reference model the indicator probability is \(p_q=1/q\). In the prime conditional model it is
\[
       p_{q,d}'=\frac{\varphi(d)}{\varphi(dq)}
           =\begin{cases}1/q,&q\mid d,\\ 1/(q-1),&q\nmid d.\end{cases}
\tag{1}
\]
For any squarefree product h of distinct labels with \(h\le X^\kappa\), all actual integer divisibility pins have probability
\[
         \Pr_A(h\mid a)=h^{-1}+O(X^{\theta-1}),
\]
whereas GRH gives on the actual prime cofactor rows, uniformly,
\[
         \Pr_{P,d}(h\mid a)=\frac{\varphi(d)}{\varphi(dh)}
                             +O(X^{\theta-1/2}v^{C_0}).
\tag{2}
\]
All congruence classes are reduced, since each h is six-unit and the fixed residue is 2. The same exact \(\varphi\)-ratio also accounts for h sharing primes with d. These are normalized counts on the separate true populations, not assumed independent divisibility. Their main terms are the indicated independent product probabilities.

We allow exact families and weight functions on them. Choose integers \(k,j\ge1\) tending with X (fixed cases also follow), with
\[
     (k+j+1)\log Q\le\kappa v,\quad
     k+j=o(v),\quad
     k/Y=o(1),\quad
     e^{2\Lambda}\Lambda^j/j!=o(1),
\]
where \(\Lambda=\sum_{q\in\mathcal J}1/(q-1)\) (at most \(O(H)\) by Mertens). For example a ratio-two band of log-height \(H^2+O(1)\) permits \(k,j\) of fixed positive small multiples of \(v/H^2\), with the strict margin. Let \(F(S)\ge0\) be an arbitrary function of the exact subset, supported on \(|S|\le k\), uniformly bounded by \(X^{o(1)}\). This can be a signed-charge-bracket indicator or a positive tilted reward on a rare prescribed pattern; it is not a restriction that the charge functional itself be nonnegative.

## 2. Relative exact marked comparison

Write \(\mathsf A,\mathsf P_d\) for the two independent models (ordinary and prime parameters respectively), and \(I=\mathbb E_{\mathsf A}F\). If \(I\ge X^{-c}\) for some fixed \(c<1/2-\theta-\kappa\), then the two actual laws satisfy, **uniformly over the specified d and such rare patterns**,
\[
      \mathbb E_{A}F(M)=(1+o(1))I,
      \qquad
      \mathbb E_{P,d}F(M)=(1+o(1))I .
\tag{3}
\]
In particular the signed difference between the actual prime and ordinary cofactor expectations is \(o(I)\) at this very rare scale, not just \(o(1)\).

Here is a proof with the exact positivity/rounding budget. For each \(|S|\le k\), the exact event \(M=S\) equals
\[
        1_{S\subset M}\prod_{q\in\mathcal J\setminus S}
                                      (1-1_{\{q\in M\}}).
\]
Use the two consecutive Bonferroni truncations of the complement product, to degree j and its adjacent degree, so as to enclose this event on every actual row. Multiply by the positive \(F(S)\) and sum. Every resulting tag product has at most \(k+j+1\) factors and height \(\le X^\kappa\). Its total coefficient in each enclosing polynomial is bounded by \(2^{k+j+1}F_{\max}=X^{o(1)}\) because any term can arise only from a subset of its own support. There are at most \(X^\kappa\) distinct monomials (distinct squarefree products). Hence (2) evaluates either polynomial on the actual prime law with error \(X^{\theta+\kappa-1/2+o(1)}=o(I)\), uniformly. The ordinary error is smaller. This comparison can be weighted over arbitrary positive d arrays with a bounded margin by averaging the actual normalized laws with common weights; there is no absolute sparse-source error divided by its rarity.

For a model with parameters \(r_q=p_q\) or \(p_{q,d}'\), the mass of a specified S alone in the product expansion is \(\prod_{q\in S}r_q\), while its true exact model mass is that product times \(\prod_{q\notin S}(1-r_q)\). The reciprocal of this latter factor is at most \(e^{2\Lambda+O(1)}\) (in fact the correction in the logarithmic linearization is \(O(1/Y)\)). The expectation of the two-polynomial gap for each S is at most \(\prod_{q\in S}r_q\cdot\Lambda^j/j!\) up to using the larger adjacent tail order, by the elementary symmetric-function bound. Consequently the summed gap is \(o(1)\) times the exact nonnegative weighted model mass. Both enclosing polynomials thus evaluate that model mass relatively. This proves the actual-to-model part of (3), once the two rare model masses are compared.

For every exact S with \(|S|\le k\), the ratio of its prime-model to ordinary-model probability is
\[
       \prod_{q\in S,\ q\nmid d}\frac{q}{q-1}
       \prod_{q\notin S,\ q\nmid d}\left(1-\frac{1}{(q-1)^2}\right).
\tag{4}
\]
Its logarithm is bounded in absolute value by \(O(k/Y+1/Y)=o(1)\) uniformly, since \(\sum_{n>Y}n^{-2}\ll1/Y\). Equation (4) is a uniform multiplicative bound on **each** exact pattern, including exponentially rare patterns, with no Markov or TV loss divided by \(I\). Nonnegative weighting and summing therefore give \(\mathbb E_{\mathsf P_d}F=(1+o(1))I\). This finishes (3).

The statement is deliberately about patterns of at most k labels. It does not discard all larger marked sets in an arbitrary super-logarithmically rare event using a mere inverse-log count bound. One can choose the desired exact count (or any family inside the support) from the outset. Likewise the statement does not condition on a separate rare genuine two-prime or full ordinary allocation event.

## 3. A fixed small-pin diagnostic

For a fixed squarefree six-unit l supported on primes outside \(\mathcal J\), apply the same proof to the joint event \(l\mid a\), with its extra fixed product factor reserved inside the fixed margin. Given this event, the main parameters on \(\mathcal J\) are unchanged (replace d by dl in the ratio). The ordinary/prime probabilities of the small pin itself have ratio
\[
  \frac{\Pr_{P,d}(l\mid a)}{\Pr_A(l\mid a)}
       =(1+o(1))\,\frac{l\varphi(d)}{\varphi(dl)} .
\]
Consequently even on one of the very rare exact high-mark events the known local small-pin discrepancy is multiplied by the same relative high-mark mass, rather than by a new unknown endpoint factor. This assertion concerns finitely prescribed local divisibility tests, not a high-sieve-level signed comparison.

The result complements the R76 actual deep-tag constructions: arbitrary extremely rare exact high-mark patterns within the strict product budget can be transferred with relative precision, but their signed comparison with the matching ordinary cofactor law has zero leading relative term. The genuinely adjacent-prime question is different. It needs an additional condition sensitive to primality or a full history endpoint, not just the exact specified high-prime divisor set of the one shifted prime. No new terminal supply or finite-terminal contradiction is claimed.


## 4. The same rare pattern and a genuine ordinary/prime residual-charge cutoff

Suppose now \(d/\varphi(d)\) is bounded and the fixed R74 absolute-residual moment estimate and the corresponding ordinary fixed moment estimate are applicable to \(G\). These are upper bounds on actual residual rows, not new independent distribution assumptions. For an exact marked set \(S\), put \(h_S=\prod_{q\in S}q\). On the actual event \(M=S\) the literal remaining cofactor is \(a'=a/h_S\), including any repeated copies not deliberately marked. Drop the absence of other marks for the purpose of an upper moment bound: this keeps the genuine pin \(h_S\mid a\). At \(dh_S\le X^{\theta+\kappa}\) the raw actual prime residual moment theorem of R74 gives for the normalized original prime law, for each fixed even m,
\[
 \mathbb E_{P,d}\bigl[1_{h_S\mid a} A(a/h_S)^m\bigr]
       \ll_m v^{m/2}\prod_{q\in S}p'_{q,d},
 \qquad
 A(n)=\sum_q v_q(n)|G(q)|.
\tag{5}
\]
Indeed \(dh_S/\varphi(dh_S)\) stays bounded because all added q exceed \(Y\), \(|S|\le k\), \(k/Y=o(1)\). The ordinary version replaces \(p'_{q,d}\) by \(1/q\), using the ordinary moment on the one genuine cofactor progression (a fixed six-unit class can be bounded by the entire integer interval). The interval length stays polynomial with a strict margin. The positive proof for ordinary absolute factor moments uses the same fixed-order expansion into prime powers and \(\sum |G(q)|^j/q\ll v^{j/2}\); the large powers' absolute harmonic moment is summable. Alternatively this is the ordinary counterpart of the R74 absolute-residual upper.

Multiply (5) by \(F(S)\) and sum. The exact model normalizing loss between \(\Pr(S\subset M)\) and \(\Pr(M=S)\) is at most \(e^{2\Lambda+O(1)}\). By (3) and positivity we obtain on **both actual weighted rare events**, normalized by their own true \(F\)-mass,
\[
             \mathbb E_{F} A(a/h_M)^m
                   \ll_m v^{m/2} e^{2\Lambda+O(1)} .
\tag{6}
\]
The coefficient \(F(S)\) may vary greatly with the exact actual marked labels; in particular no division by the exponentially small event mass has been inserted into the moment. When \(\Lambda=O(H)\), a sufficiently large fixed m makes \(A(a/h_M)\le v^{3/4}\) on \(1-o(1)\) of each such weighted population. If the exact labels in the event all have \(G(h_S)\) in a negative bracket of magnitude \(\Delta\gg v^{3/4}\), both actual populations retain that bracket, with relative \(o(1)\) mass loss, for the full additive charge \(G(a)\). The actual prime parent also satisfies \(G(p)=G(d)+G(a)+O(1)\) when d and the chosen labels give a nonterminal factorization. Under the smaller high-charge intensity \(\Lambda=O(\log H)\), (6) similarly gives \(A(a/h_M)=o(\sqrt{vH})\) by a fixed moment with an intermediate threshold \(\sqrt v\,H^\gamma,\ 0<\gamma<1/2\).

Thus the precise very rare compound mark mass and the wide genuine residual-good cutoff can be shared by the actual prime and ordinary cofactor laws. The conclusion concerns the mass of this constructed pattern and a bracket of its total charge. It is not a pointwise equality of the full tilted history weights (a residual exponential tilt would not be \(1+o(1)\)), not a global equality of unselected low-tail populations, and not a true two-prime comparison. This distinction matters when trying to derive an endpoint excess from such shared rare structures.


## 5. Common law after the same small-prime avoidance condition

One may also restrict **both** actual cofactor populations to \(P^-(a)>Y_0=v^B\), for a fixed \(B>1\), with all prime labels in \(\mathcal J\) larger than \(Y_0\) and \(k/Y=o(1)\) as above. The result is the same normalized relative law. Here a is the full cofactor before its high tags are removed.

For precision, insert the two consecutive small-prime Bonferroni polynomials for \(P^-(a)>Y_0\), with degree of order \(H^2\), inside each h-pin count. Their divisor products e are \(\le\exp(O(H^3))=X^{o(1)}\); the low-pin supports e and high-label h are disjoint. The exact local main on the ordinary side factors as \(h^{-1}\prod_{\ell\le Y_0,\ell>3}(1-1/\ell)\). On the true prime side it factors as \(\varphi(d)/\varphi(dh)\) times \(\prod_{\ell\le Y_0,\ell>3}(1-g_d(\ell))\), where \(g_d(\ell)=1/\ell\) if \(\ell\mid d\) and \(1/(\ell-1)\) otherwise. In either case the two-polynomial gap is \(O(\exp(-c_0 H^2\log H))\) times the same h pin mass, which is negligible relatively to the low-prime product \(\asymp_B1/H\). For use inside the high-mark expansion this is a relative error on the individual modeled h term: multiplication by its absolute Euler cost \(e^{O(\Lambda)}\) still leaves \(o(1)\). The summed actual GRH and ordinary lattice errors incur only an extra factor \(X^{o(1)}\) from these additional low moduli. Their power exponent remains within the same strict margin as (2). Dividing by the actual low-rough population main, which is comparable to \(1/H\) times the unconditioned population, does not spoil that margin.

Thus on these actual *conditioned* populations the modeled high-label parameters are exactly the same as (1) and (2). Equations (3) and (4) hold as before, including for nonnegative rare signed-charge rewards. In particular the deep positive pressure of R76 tensor arising from its chosen exact high-label pattern also occurs, with the same leading relative marked-weight law, in the ordinary \(Y_0\)-rough cofactor population. The two unnormalized low-prime population densities have their stated different local factors; these are not a new unknown high-mark discrepancy.

For the ordinary residual upper (5), it is enough to ignore the extra low-rough restriction while estimating the positive exceptional numerator, at a cost \(O(H)\) on the normalized moment. The same observation works on the prime rows, or one may use the stronger rough-aware raw moment estimates in their stated regimes. This extra fixed power of H is absorbed by a sufficiently large fixed moment in (6). It does not yield a relative equality of the full residual exponential tilt. No analogous assertion is made here for a fixed-power or independently required genuine opposite-prime condition.

