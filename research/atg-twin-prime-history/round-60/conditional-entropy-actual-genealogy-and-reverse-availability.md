# R60: exact conditional cloud entropy, the real reverse kernel, and a discounted pressure lower

This is a paper supplement to R56, R58–59 and the general weighted terminal-pressure theorem of R60. It uses the stated external Hughes inputs for the actual high-root occupation/CLT results and the stated primitive-root input for the weighted Ford contraction. We retain the same true primes, all actual multiplicities, and the same fixed pressure throughout. The positive conclusion is a subpower pressure correction for a particular high-terminal-discounted weight, without a finite-terminal-size hypothesis. The entropy calculation identifies a separate prime-realization loss in inverse routing and does not supply a rare linear low-history population.

## 1. Fixed positive penalty on the complete actual tree

Fix the nonterminal mark \(t=23\), and a terminal cut \(Y_0\ge23\) using the paired convention of R56. Let \(T_{Y_0}\) be the actual terminal endpoints whose upper partner exceeds \(Y_0\). Write \(F_t(p)\) for the literal count of internal label t, and
\[
 B(p)=B_{Y_0}(p)=\sum_{q\in T_{Y_0}}N_q(p)\log q .
\]
Use any fixed \(\lambda,\beta>0\), and define the actual completely additive penalty and completely multiplicative pressure on units modulo six by
\[
                h(p)=\lambda F_t(p)+\beta B(p),\qquad f(p)=e^{-h(p)} .
\]
No contribution of a residual integer is dropped. On nonterminals its exact signed-neighbor recurrence is
\[
 h(p)=h(D(p))+\lambda 1_{p=t},\qquad D(p)=p-2e(p).                 \tag{1}
\]
On high terminal primes \(h(p)=\beta\log p\), on low terminal primes it is zero. In particular \(f\) is strictly positive, at most one, and satisfies the hypotheses of the new R60 weighted Ford theorem: at least the fixed label t is penalized, and the weighted terminal sum converges at some exponent \(s_0<1\) even when the unweighted terminal set is not power-sparse. That theorem yields a fixed \(s<1\) with
\[
               \sum_{n\ge1,(n,6)=1} f(n)n^{-s}<\infty              \tag{2}
\]
(by its prime convergence and the actual Euler product). Its fixed finite congruence matrix \(M_y\) has spectral radius below one. All symbols f,h and the matrix in the next sections use this same fixed penalty.

## 2. An exact Poisson cloud representation on each real genealogy

For a fixed prime root p, consider the genuine log-size-biased downward path law \(P_p\) on **literal child occurrences**, choosing an individual occurrence of prime q among the children of v with probability \(\log q/\log D(v)\). Stop at actual terminals. For an occurrence \(w\) in the full stopped tree let \(\pi_w\) be the probability that this specific occurrence belongs to the path. Thus
\[
 \pi_w=\frac{\log w}{\log p}
                \prod_{v\text{ strictly preceding }w}
                             \frac{\log v}{\log D(v)}.             \tag{3}
\]
Here the path prefix specifies occurrences even if some labels elsewhere repeat. Nonterminals descend geometrically by the factorization rule, so the product is bounded above and below by universal positive constants, uniformly in every root and occurrence (and is \(1+O(1/(w\log w))\) as w grows). In particular \(\pi_w>0\).

Define the following nonnegative score on an individual literal path \(\gamma\):
\[
 g_p(\gamma)=
       \sum_{w\in\gamma,\ w=t}\frac{\lambda}{\pi_w}
       +\sum_{w\in\gamma,\ w\in T_{Y_0}}
                            \frac{\beta\log w}{\pi_w}.
\]
A single descending path visits label t at most once and ends at exactly one terminal; here a visit to t even precludes high-terminal stopping by the chosen cut, but disjointness is not needed. Formula (3) gives a uniform bound \(g_p(\gamma)\le C\log p/2\) for a fixed C depending on the penalty. Summing occurrence probabilities shows
\[
                     E_{P_p}g_p=h(p)                              \tag{4}
\]
**exactly**, not up to a size-biased log factor.

Now sample a Poisson number of independent paths with mean \(C\log p\), all on this *same actual tree*. For each sampled path independently place a mark with probability \(g_p(\gamma)/(C\log p)\). More explicitly one can give the mark the label of the visited literal occurrence w which contributed its term in the sum defining g: assign disjoint mark options with probabilities equal to the corresponding term divided by \(C\log p\), and otherwise leave the path unmarked. Poisson thinning and splitting imply that the marked counts at separate literal occurrences are independent Poisson variables of means \(\lambda\) at each counted t occurrence and \(\beta\log w\) at each high-terminal occurrence. This independence is a consequence of an auxiliary cloud construction *conditional on the fixed actual root*, not an assertion of independent arithmetic subtrees. Its total mark count is Poisson with mean h(p). Consequently
\[
                 \boxed{P_p^{\rm cloud}(\text{no marks})=f(p).}    \tag{5}
\]
The cloud is not a resampled prime population; each path is supported on the original arithmetic tree of the given p.

By the exact variational property of conditioning, the minimum relative entropy of any alternative probability on this cloud supported on the no-mark event, relative to its original law, is precisely \(-\log f(p)=h(p)\). The minimizer is the cloud law conditioned on no marks. In concrete terms its surviving paths form a Poisson cloud of mean \(C\log p-h(p)\), with individual path law
\[
                   \frac{C\log p-g_p(\gamma)}
                        {C\log p-h(p)}\,P_p(d\gamma).
\]
This is an actual conditional path selection principle: it does not change the prime root or generate a new arithmetic edge.

Let \(\nu_X\) be the original reciprocal probability on the ordinary actual prime dyad, and put \(Z_X=E_{\nu_X} f(p)\). In the joint law of the true prime root and its conditional cloud, the event no marks has probability \(Z_X\). The new root law conditioned on that event is the genuine Gibbs tilt
\[
               \nu_{X,f}(p)=\nu_X(p)f(p)/Z_X .
\]
The relative-entropy chain rule yields the exact complete-tree free-energy identity
\[
 \boxed{\quad -\log Z_X
           =D_{\rm KL}(\nu_{X,f}\Vert\nu_X)+E_{\nu_{X,f}}h(p).\quad} \tag{6}
\]
More generally every choice of an alternative root law \(\mu\) on those actual primes and a conditional cloud law supported on no marks has total entropy at least \(D_{\rm KL}(\mu\Vert\nu_X)+E_\mu h\). The minimum is attained by the above tilt and the conditional no-mark cloud. This retains both the literal high-terminal mass and the internal visit count simultaneously.

There is a genuine quantitative scale gap on this same graph. By (2) and the reciprocal prime dyad normalization, \(Z_X\ll L X^{s-1}\), \(L=\log X\), whence (6) is at least \((1-s)L-O(\log L)\). On the other hand a **single** path has probability at least \(1/2\) of remaining unmarked at each root, by the choice of C. For a cloud with any smaller mean \(m=o(L)\) and the *same per-path mark rule*, the no-mark probability at each prime root is at least \(e^{-m/2}\); averaging gives a subpower lower regardless of terminal supply. That is not a lower for (5), whose required mean is of order L. One-lineage first-passage laws, or transfers of fixed numbers of paths, therefore cannot be turned into a positive pressure estimate by conditioning paths alone. They can give a large avoidance probability for the much smaller cloud even while the full no-mark probability, averaged over those same true primes, is power-small. An inverse-log approximation of a fixed path law does not estimate the exponentially small event for the size-\(\asymp L\) cloud.

## 3. Actual weighted inverse-parent availability loses mass even in a valid residue cohort

Normalize a prime q by \(z(q)=e(q)q\equiv1\bmod6\). Every positive unit a has its unique signed representative \(\widetilde a\equiv1\bmod6\) of absolute value a. A candidate normalized parent of q is \(b=2-\widetilde a\,z(q)\). For \(a>1\) its absolute value is \(aq\pm2>q\); if prime, it is a genuine nonterminal parent with \(D(|b|)=a q\), and every real parent of q has exactly this form. The pressure of the sibling cofactor is \(f(a)\), from its complete arithmetic subtree list.

For an actual prime q define its total *actual* weighted reverse availability
\[
 {\mathcal A}_f(q)=\sum_{\substack{a>1,(a,6)=1\\
                              |2-\widetilde a z(q)|\ {\rm prime}}}
                                      \frac{f(a)}a .
\]
Equation (2) implies the uniform ordinary-prime dyad estimate
\[
       \boxed{\quad
       E_{q\ {\rm prime}\in[Z,2Z]}{\mathcal A}_f(q)
                                                \ll_f1/\log Z.\quad} \tag{7}
\]
Indeed for \(a\le Z\) fixed in a sum, the ordinary two-form upper sieve for the genuine primes q and \(aq\pm2\) in the q interval gives \(O(Z\,\mathfrak S(a)/\log^2 Z)\), uniformly for these coefficients; we may overcount both signs. The rational roots are distinct and the singular inflation \(\mathfrak S(a)\ll(\log\log(3a))^C\) is integrable against \(f(a)/a\) by (2). For \(a>Z\), even ignoring the prime condition, the total weight per q is \(O(Z^{s-1})\) by (2). Summing and normalizing by the ordinary prime count proves (7). The same estimate holds under reciprocal probability, up to an absolute factor. No Hardy–Littlewood lower or other simultaneous-primality input is used here.

Compare this with the fixed congruence graph supplied by the R60 weighted Ford theorem. Fix its modulus Q and unit state matrix with entries
\[
 M(z,b)=\sum_{\substack{a>1,(a,6)=1\\
                         b=2-\widetilde a z\bmod Q}}\frac{f(a)}a,
 \qquad z,b\in(\mathbb Z/Q\mathbb Z)^\times .
\]
This is written with child state as row and prospective parent as column, just as the forward arithmetic weight in R59–60. Choose \(r\) with \(\rho_{\rm spec}(M)<r<1\), and a positive finite vector u with \(M u\le r u\); for example \(u=(I-M/r)^{-1}\mathbf 1\). For a valid multiplier draw define the normalized subprobability weight
\[
 m_z(a)=\frac{f(a)}a\frac{u(2-\widetilde a z)}{u(z)}
          1_{\{2-\widetilde a z\text{ unit mod }Q\}},
 \qquad \sum_a m_z(a)\le r .
                                                                    \tag{8}
\]
The vector is fixed, not a height-dependent primality weight.

There is a positive-proportion actual prime residue cohort on which the model has a uniformly positive available mass. For example choose \(a_*=7\), \(f(7)>0\), and a unit z modulo Q for which \(2-7z\) is a unit: at each prime dividing Q avoid zero and, when relevant, the single residue \(2/7\). Such a class exists at every prime above 3. Fix q in this class with \(q\equiv1\bmod6\); its prime proportion is a positive constant by PNT in the fixed progression. The model mass \(\sum_a m_{z(q)}(a)\) is at least the fixed \(m_{z(q)}(7)>0\).

But for every fixed \(0<\varepsilon<1\), (7) and Markov imply
\[
 {\mathcal A}_f(q)\le(\log Z)^{-1+\varepsilon}
\]
except for an ordinary prime fraction \(O_f((\log Z)^{-\varepsilon})\). Thus this holds on almost every actual q in the preceding fixed residue cohort. Because u is a fixed positive finite vector, the (8) mass of multipliers that lead to a genuine prime parent is at most \(C_u{\mathcal A}_f(q)\). If we normalize (8) to the probability of a valid residue multiplier on that cohort, the probability of producing a **true prime parent** is therefore \(O_{f,Q}((\log Z)^{-1+\varepsilon})\). The minimum KL cost of conditioning the normalized model on a true parent, when possible, is at least
\[
                         (1-\varepsilon)\log\log Z-O_{f,Q}(1).    \tag{9}
\]
If none exists in a specified support, the cost is infinite. This is a measured arithmetic-realization loss, not just the abstract observation that congruences need not force primality. The model has a positive valid mass on an actual reduced prime cohort, whereas its weighted true parent availability tends to zero there.

Equation (9) is also relevant to the actual high-root occupation distribution. By R28, the restriction of \(\rho(q)\) to \([Z,2Z]\) differs from \(1/q\) in total mass by \(O((\log Z)^{-1-r_0})\), and its mass in the dyad is \(\asymp1/\log Z\). Hence the normalized true occupation distribution on the dyad differs in total variation by \(o(1)\) from the reciprocal-prime dyad law. The just proved good availability-upper event and positive model-valid cohort persist in that actual occupation distribution. We have not converted an ordinary dyad average into a uniform statement about every conditioned path history.

## 4. Exact connection to the genuine reverse occupation kernel

Use the real limiting visit weights \(\rho(q)\) of R25. Its exact Green balance is
\[
                   \rho(q)=\sum_{p>q}\rho(p) K(p,q),
\]
where \(K(p,q)=v_q(D(p))\log q/\log D(p)\) on nonterminals and zero on terminals. The fixed genuine-label lower ensures \(0<\rho(q)\). Thus the actual reverse row
\[
                         K^*(q,p)=\rho(p)K(p,q)/\rho(q)
\]
is a probability, supported on the genuine prime parents p of q. The multiplicity in K aggregates the literal sibling choices at this point. For fixed q each parent p corresponds to its unique a as used in (8). Every actual high parent is also a unit state modulo Q.

Relative to the subprobability weights (8), the real reverse-row entropy is
\[
 {\mathcal H}(q)=
    \sum_{p:K^*(q,p)>0} K^*(q,p)
          \log\frac{K^*(q,p)}{m_{z(q)}(a(p,q))}.
\]
This relative entropy is well-defined in the extended sense: add the missing model mass as a cemetery event, to which the actual row gives probability zero. Since the model total is at most r it has \({\mathcal H}(q)\ge-\log r\). More strongly the entropy of a probability supported on the true parent set is at least the negative logarithm of the model mass of that set, so (7) and (8) imply \({\mathcal H}(q)\ge(1-\varepsilon)\log\log Z-O(1)\) on almost every q in an ordinary prime dyad, and in its normalized actual occupation law. This entropy assertion doesn't require the positive model-mass residue class of §3; the latter was used to describe explicit loss relative to an otherwise available normalized row.

For every **actual edge** from q upwards to its genuine parent p in the retained unit-state sector (in particular q,p>y, as in the high-dyad use above), the algebra has an exact coboundary form. Write \(a=D(p)/q>1\), and use h from (1), including both penalties. Then
\[
 \begin{split}
 \log\frac{K^*(q,p)}{m_{z(q)}(a)}
    &= h(a)+\log K(p,q)
       +\log\frac{p\rho(p)}{q\rho(q)}
       +\log\frac{u(z(q))}{u(z(p))}
       +\log\frac{D(p)}p\\
    &= {\cal V}(p)-{\cal V}(q)
       +\log K(p,q)+\log\frac{D(p)}p-\lambda1_{p=t},
 \end{split}                                                       \tag{10}
\]
where
\[
                     {\cal V}(p)=h(p)+\log(p\rho(p))-\log u(z(p)).
\]
For the first line, the otherwise large \(\log a\) is canceled by the harmonic factor in \(K^*\): \(a q=D(p)\). For the second line use the actual additive recurrence (1) with its sibling cofactor h(a). This is a direct algebraic connection of the real occupation flow, the full sibling penalty and the Ford residue potential.

Summing (10) along any finite true reverse path gives the difference of \({\cal V}\) at its ends, plus the actual negative log-path weights, the signed log displacements and its at most one local t charge. The displacement sum is absolutely small on paths starting high, by geometric increase of the reverse labels. In particular even a loop in **residue states** does not cancel the actual \(h(p)+\log(p\rho(p))\) potential along the path: the real prime labels increase strictly and do not form a closed walk. Equation (10) is pointwise and can safely be summed on finite realized paths. One must not separate arbitrary infinite expectations of its individual possibly unbounded terms; the entropy inequality uses the whole relative logarithm. At finite path length its usual entropy chain rule can equivalently be applied to the model with a cemetery state, yielding a nonnegative expected conditional cost at each step.

This explains the precise difference from the Collatz inverse-word entropy route considered in R56. There an exact congruence condition certifies validity of the chosen inverse word as a positive integer path. Here finite residue validity and even the spectral trace contraction of its weighted graph supply no true-prime parent lower. Equations (7)–(10) show the additional arithmetic-realization cost on the same weighted graph and true prime occupation law. They are not an obstruction to all possible new methods of obtaining real parent primes; they disallow taking a positive congruence-valid entropy/mass as a comparable true weighted lifting mass.

## 5. A genuine pressure lower without a finite unweighted terminal palette

Choose now the high-terminal coefficient using the actual R56 slopes. Take the fixed sufficiently large cutoff \(Y_0\) with \(b_{Y_0}=c_B<1/2\), write \(a_{Y_0}=c_{F_t}/(1-b_{Y_0})>0\), and specialize the fixed positive penalty to
\[
 \beta=\lambda a_{Y_0},\qquad
            G=F_t-a_{Y_0}(\log-B),\qquad
            h(p)=\lambda a_{Y_0}\log p+\lambda G(p).
\]
This retains the nonnegative monotone local reward (1). The centered G has slope zero, bounded true-terminal values and positive R55 Gaussian variance, by R56–58 (in particular \(G(5)=-a_{Y_0}\log5\ne0\), so it is not a zero-slope multiple of log). These properties do **not** require a finite unweighted terminal set.

Apply R58's actual growing binary selected cohort to this fixed G. It provides the genuinely simultaneous major-branch and complete residual bound \(G(p)\le-c\sqrt{\gamma L H}\), where \(L=\log X\), \(H=\log L\), with actual prime count \(\gg X L^{-1}e^{-C_G\gamma H}\), for any fixed \(\gamma>0\) (constants in the deficit may be fixed independently of \(\gamma\), as audited in R59). Therefore for every fixed \(C>0\), choosing a large enough fixed \(\gamma\) first and then all sufficiently large X gives
\[
 \boxed{\quad
       \sum_{X<p\le2X}e^{-\lambda F_t(p)-\lambda a_{Y_0} B(p)}
                      \ge X^{1-\lambda a_{Y_0}}
                                      \exp(C\sqrt{LH}) .\quad}       \tag{11}
\]
This is a positive fixed-penalty lower for the *same* weighted Ford pressure to which (2) applies, unconditionally in the size or sparsity of the unweighted terminal palette, using the stated analytic inputs. In particular a valid power-saving upper \(O(X^{1-\eta})\) for this pressure must satisfy the strict inequality \(\eta<\lambda a_{Y_0}\); equality with an additional fixed log-power loss is also excluded. The available R60 general Ford proof yields some \(\eta>0\), not one known to compete with this inequality.

There is a direct conclusion for the genuine root entropy tilt. Divide (11) by the dyad prime probability normalization, using the bounded comparison of reciprocal and uniform probabilities within the fixed dyad. Then \(Z_X=E_{\nu_X} f(p)\) satisfies
\[
 Z_X\ge X^{-\lambda a_{Y_0}}\exp(C\sqrt{LH})
\]
for every fixed C and sufficiently large X, with the harmless polynomial-log factors absorbed by producing a slightly larger C in (11). Accordingly for every fixed \(B_1>0\),
\[
 \nu_{X,f}\{p:G(p)\ge-B_1\sqrt{LH}\}
             \le \exp(-C_1\sqrt{LH})
\]
for every separately fixed \(C_1>0\) at sufficiently large X: the numerator is at most \(X^{-\lambda a_{Y_0}}\exp(\lambda B_1\sqrt{LH})\), whereas the denominator lower has arbitrary fixed C. Thus the exact Gibbs root law selects genuinely super-moderate negative centered counts beyond every fixed multiple of \(\sqrt{LH}\), even though the specified positive shape constructions in R58–59 reach that scale. This is a statement on the strongly tilted actual root measure, **not** an independent density lower for those more extreme primes in the original measure. Its entropy cost relative to \(\nu_X\) may still be of order L by (6); (11) only gives a subpower improvement at the specified log-slope exponent.

**Status.** The conditional full-tree entropy identity (5)–(6), true inverse-parent realization loss (7)–(10) and discounted pressure lower (11) use the same fixed arithmetic pressure and actual tree. They expose the missing step between congruence/first-passage transport and substantially low whole-history cost. Neither the tilted measure's lower-tail bias nor a positive inverse residue capacity gives the unweighted rare-root linear deficit or sufficient strict pressure exponent needed for a new terminal. The finite-palette alternative remains compatible with all these estimates.
