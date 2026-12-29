# R73 lead: near-full direct multi-child source at the optimal previous moderate scale

R58 already proves a genuine binary macro-tree lower of order \(\sqrt{\log X\log\log X}\) at inverse-logarithmic rarity. We do **not** claim a larger order here. The new point is to combine that binary construction at smaller branch sizes with R72's Hughes low-start extraction, so that a *single actual parent* at the same moderate scale has a growing direct selected product retaining all but a polylogarithmic residual of its actual logarithmic mass. The construction is still within a fixed-log discrepancy budget.

Keep the same fixed \(G\) and its assumptions as R58/R72. Put \(v=\log X,\ H=\log v\), and fix positive constants \(k,\gamma\). Fix
\[
 K=\lfloor kH/\log H\rfloor,\qquad
 J=2^{\lfloor\log_2(\gamma\log H)\rfloor},\qquad u=v/(4K).
\]
For all sufficiently large \(X\), there are genuine nonterminal primes \(p\sim X\), of either one specified sign (use \(p\equiv1\bmod6\) below), with count at least \(X/v^C\) for a fixed \(C\), for which:

1. the actual \(D(p)=a h\) has \(a=v^{O(1)}\), and \(h\) is the product of \(K\) specified distinct actual prime children (all exceeding every fixed power of \(v\)), so \(\log h=v-O(H)\);
2. \(K-1\) direct children each carry a selected genuine R58 balanced binary macro-tree with exactly \(J\) Gaussian-negative bottom occurrences and its actual bounded-residual history, at their own heights;
3. the same parents satisfy
\[
       -C_1\sqrt{vH}\ \le G(p)\le -c_1\sqrt{vH},
\tag{1}
\]
for fixed positive constants. Here the count and charge bracket concern the same true cohort; this retains R58's \(\sqrt{vH}\) order while strengthening the near-full direct extraction in R72 section 4b (which used ordinary Gaussian children and reached order \(\sqrt{vH/\log H}\)).

## 1. The smaller R58 tree budget

We use the actual R58 proof, not a Gaussian theorem of growing order. In that proof the number \(B=2^D\) of bottom selected occurrences can be chosen smaller than its original \(\gamma\log w\), where \(w\) is the log-height of a child root. More precisely, uniformly for \(w\in[u,2u]\), choose the common \(B=J\) as above. Then \(J\ll\log w\), \(w/J\to\infty\), and \(\log w=H+O(\log H)\). All lower endpoint heights and the residual fractions \(\delta_j=\epsilon/(j+1)^2\) stay in the strict scale margins used in R58 §§2--4. The source fraction in its induction is \(b_j=c_3\delta_j^2 b_{j-1}^2\), with
\[
          -\log b_j\le C_2\,2^j .
\]
Neither that bound nor the complete actual residual summation of the charge proof depends on using the *largest* allowed depth at the given \(w\). The fixed outer comparison accuracy may be chosen once as in that proof: all proposed source supplies exceed a fixed inverse power of \(w\) uniformly since \(J\ll\log w\). The same model residual second moment, first-marker actual positive comparison and recurrence therefore give a reciprocal-prime fraction at least \(e^{-C_2J}\) in each such child dyad, and
\[
        -C_3\sqrt{Jw}\le G(q)\le -c_3\sqrt{Jw}
\tag{2}
\]
on the same genuine selected child roots. The endpoint shift of log-height from \(w\) to \(\log q\) is bounded and harmless. This is a direct parameter restriction of R58's actual theorem proof with the stated fixed-order hypotheses; it needs no new growing-accuracy input.

Consequently the whole band \(e^u<q\le e^{2u}\), using complete dyads and (2), contains a common actual eligible child family of reciprocal mass at least \(c e^{-C_2J}\gg H^{-C_4}\). Its individual reciprocal atoms are at most \(e^{-u}\).

## 2. Assemble an actual near-full product

As in the audited R72 arithmetic section 4, we will use the Hughes low-start transfer with \(Y_0=v^{D_0}\) and \(V=X/Y_0\), where the fixed \(D_0\) is chosen only after the source count exponent and desired discrepancy accuracy. First select \(K-1\) distinct actual primes from the family in §1. If \(B_0\) is their product, their combined logarithmic height lies between \(v/4-o(v)\) and \(v/2\). Distinctness loses a negligible proportion of the supplied reciprocal mass at each selection, since \(K e^{-u}=o(H^{-C_4})\). After division by \((K-1)!\), the total harmonic sum of these prefix products is at least
\[
       (cH^{-C_4}/2)^{K-1}/(K-1)! .
\]
For each prefix product \(B_0\) select a genuine negative-Gaussian prime label \(q_K\) from the aligned dyad \((V/(2B_0),V/B_0]\), as in R72 §4b. Its log-height is in \([v/2-O(H),3v/4+o(v)]\), so it is distinct from and much larger than all prefix labels for large \(X\). Its harmonic mass is \(\gg v^{-1}\) and its charge lies between fixed negative multiples of \(\sqrt v\). The aligned product \(h=B_0q_K\) is in \((V/2,V]\). The final prime is the unique macro label and the prefix is an unordered set of distinct actual primes, so no further permutation loss occurs. In particular
\[
        \sum_{\text{eligible }h}1/h
            \gg v^{-1}(cH^{-C_4}/2)^{K-1}/(K-1)!
            \ge v^{-C_5}.
\tag{3}
\]
Indeed \(K\log K=O(H)\) and \(K\log H=O(H)\). This fixes a source exponent independently of any later choice of the fixed polylogarithmic residual exponent \(D_0\).

The actual additive charge of the prefix is negative with magnitude comparable to \(K\sqrt{Ju}\asymp\sqrt{KJv}\), by (2) at all its child heights; the final label adds a bounded-standardized negative charge on scale \(\sqrt v\). Since \(KJ\asymp_{k,\gamma}H\), this gives \(G(h)=-\Theta(\sqrt{vH})\).

## 3. The true parent

Choose the fixed Hughes discrepancy accuracy greater than \(C_5+4\), then its marker parameters and \(Y_0=v^{D_0}\). R72's sign-corrected uniform low-start ordinary model lower and absolute-cofactor comparison of Hughes Theorem 36/Corollary 37 apply to this actual integer set \(h\in(V/2,V]\). All factors of \(h\) exceed every fixed power of \(v\), whereas the actual marker \(a\) uses only polylogarithmic primes. Equation (3) gives at least a fixed inverse-log count of the eligible h and the true weighted prime main exceeds the fixed-log error at the required relative scale. Remove proper prime powers as in R72. The actual parents \(p=ah+2\), \(p\equiv1\bmod6\), number at least \(X/v^{C_6}\). The same row contains precisely the chosen high part \(h\) of \(D(p)\), because the actual marker primes are below all the chosen factors. Hence the chosen product is uniquely identified by the true parent, rather than counted via an unrestricted label multiplicity upper. All selected child-root histories persist literally through the actual recurrence, with \(G(a)=O(H)\) by the pointwise log-bound. This is negligible compared with \(\sqrt{vH}\), proving (1).

This construction does not claim that selected high labels from distinct child subtrees are automatically disjoint throughout their genealogies (the R71/R72 nonlocal counting results address that separately). All counts here are for the actual distinct direct tags and the full additive history with literal child multiplicities. The order \(\sqrt{vH}\) is still sublinear; R58/R59 already establish the order-optimal budget of the bounded-standardized-piece specified-shape route. The present gain is the simultaneous nearly complete **direct** log-height retention and moderate deficit at inverse-logarithmic actual density. It does not imply a fixed-fraction deficit or an independent new twin-prime terminal supply.

