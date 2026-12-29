# R72: genuine relative prime extraction beyond half height, and a near-full single rare child

We prove two positive partial extractions in the **inverse-logarithmically rare** range, with actual selected history labels. The first uses triply well-factorable positive weights and a joint low-pin moment calculation to keep the actual residual under control after a product covering more than half the root's logarithmic height is prescribed. The second uses the low-start marked-cofactor theorem to obtain a single almost-full actual prime child selected for its rare negative history. Neither applies to the deeper subpower-rarity products of R70, and neither proves a fixed linear deficit or new terminal count.

Let \(L=\log X,\ H=\log L\). Use a fixed slope-zero compensated observable \(G\) of R67, with bounded terminal rewards, bounded local shift discrepancy, \(|G(n)|\ll\log n\), and R55 fixed moments/positive variance. In the finite-terminal case we may take the raw centered leaf cost or \(F_{23}-c\log\). Otherwise we use the specified fixed compensated cost as in R67. The external inputs used for the actual tag supply are the R55/R67 inputs, including their stated Hughes assumptions and #384 Dirichlet GRH for R67's actual individual AP construction. For the extraction in §1--3 we use Pascadi's [arXiv:2505.00653v2, Definition 1.1 and Theorem 1.3(i)](https://arxiv.org/html/2505.00653v2), a fixed-residue prime discrepancy theorem for triply well-factorable 1-bounded weights up to level \(X^{5/8-\epsilon}\), with error \(O_{a,A,\epsilon}(X/L^A)\) for each separately fixed \(A,\epsilon\). For §4 use Hughes [arXiv:2612.15815v1, Theorem 36 and Corollary 37](https://arxiv.org/html/2612.15815v1). These statements are used as their primary paper claims, not independently revalidated here.

## 1. Actual moderate rare tags, with optional genuine tilt

Fix \(1/2<\beta<5/8\) and a sufficiently large fixed integer \(K\) so that
\[
                         \beta+2\beta/K<5/8.
\]
Put \(u=\beta L/K,\ P=e^u\). On the actual child prime dyad \(P<q\le2P\), use R67's one-star source (11), with its inner tag number \(\lfloor\log u/\log\log u\rfloor\). It gives a set \(\mathcal T\) of genuine primes in that dyad with
\[
 -C \sqrt{u\log u/\log\log u}\le G(q)\le
                 -c \sqrt{u\log u/\log\log u},\qquad
 \sum_{q\in\mathcal T}1/q\gg L^{-C_1},                            \tag{1}
\]
where all constants are fixed. In fact its count is at least the true prime-scale count times \(\exp(-K_{\rm in}\log K_{\rm in}-O(K_{\rm in}))\), an inverse-log rarity with fixed exponent. We use this actual source, not an ordinary model distribution of tags.

For the unweighted source put \(f(q)=\mathbf1_{\mathcal T}(q)\) and zero elsewhere. For any desired fixed \(\lambda>0\) we can instead keep a genuine tilt **without losing inverse-log normalized mass**: partition the negative bracket (1) into intervals of width \(H\) in the actual charge value. There are \(O(L)\) such bins, so one has reciprocal mass \(\gg L^{-C_2}\). Replace \(\mathcal T\) by this bin, put \(T=\max_{q\in\mathcal T}e^{-\lambda G(q)}\), \(f(q)=\mathbf1_{\mathcal T}(q)e^{-\lambda G(q)}/T\). Then \(0\le f\le1\), and on this support \(f\ge e^{-\lambda H}=L^{-\lambda}\); its harmonic sum is still bounded below by a fixed inverse log-power. The underlying actual negative bracket remains valid.

Define the nonnegative modulus weights
\[
 \lambda_d=f^{*K}(d)/K!,
\]
using ordinary Dirichlet convolution and allowing repeated primes. Then \(\lambda_d=\prod_{q\mid d} f(q)^{v_q(d)}/v_q(d)!\) for products of K factors and is zero elsewhere, so \(0\le\lambda_d\le1\). Its support is \(X^\beta<d\le2^K X^\beta\), with \(d/\varphi(d)=1+o(1)\). We have the exact harmonic identity
\[
 D_\lambda:=\sum_d\lambda_d/\varphi(d)
       \asymp\sum_d\lambda_d/d
       =\frac{(\sum_q f(q)/q)^K}{K!}\gg L^{-C_3}.                \tag{2}
\]
Every d has the specified genuine child labels with their actual additive deficit. The algebraic padding lemma of R70 routing applies also with fixed K and these polynomial-height tags: the sequence is triply well-factorable at level \(Q_0=(2P)^{K+2}\). For an arbitrary split of \(Q_0\), the floors of the log-capacities in units \(\log(2P)\) sum to at least K; assign \(K_i\) slots accordingly. The factors \(f^{*K_i}/K_i!\) are 1-bounded and supported in their specified capacities, and the correction \(\prod K_i!/K!\le1\) is absorbed in one factor. This verifies every tripartition, not merely one particular product splitting.

## 2. Exact sign and joint low-pin factorability

We use Pascadi on p in \((X,2X]\) by differencing endpoints. For \(e=\pm1\) and a six-unit d, the desired sign-corrected count has an exact difference of two fixed-residue counts:
\[
 \#\{X<p\le2X:p\text{ prime},\ p=e\bmod6,\ p=2e\bmod d\}
            =\pi_{(X,2X]}(d,2e)-\pi_{(X,2X]}(3d,2e).          \tag{3}
\]
Indeed the second term is precisely the wrong sign modulo 3; all these primes are odd and not 3. Thus no growing or even fixed-extra-residue version of Pascadi beyond the printed fixed \(a=2e\) is needed. Multiplication of the modulus weights by a fixed modulus 3 (that is, a convolution with a point mass at 3) preserves triply well-factorable weights at padded level \(3Q_0\): for any split a largest slot can carry 3, then split the original sequence at the resulting capacities. The same argument will apply to the joint moduli below. In particular the aggregate sign-correct count weighted by \(\lambda_d\) is
\[
           \mathcal N=\tfrac12 |P_X| D_\lambda
                          +O_A(XL^{-A})
                        \sim \frac{X}{2L}D_\lambda .            \tag{4}
\]
Here \(P_X=(X,2X]\cap\mathbb P\); (2) is what makes this a genuine relative prime comparison.

We need a stronger *joint* pin result to control the actual residual \(a=(p-2e)/d\) on these same weighted incidences. Fix small \(\nu>0\) with \(\nu<\beta/K\), \(2\nu<\beta/3\), and a fixed strict margin
\[
                    Q_0 X^{2\nu}<X^{5/8-\epsilon}.
\]
If \(h_\ell\) is any sequence supported on six-unit \(\ell\le X^{2\nu}\) with all prime factors \(\le X^\nu\) and \(|h_\ell|\le L^J\) for fixed \(J\), then
\[
          \widetilde\lambda =L^{-J}(\lambda*h)
\]
is triply well-factorable of level \(Q_0 X^{2\nu}\) (increase the fixed normalizer by a constant if required). To check **any** split into three capacities, choose a largest capacity, which exceeds \(X^{2\nu}\) by the fixed margin. Reserve \(X^{2\nu}\) of that capacity for the entire short pin, reducing its capacity by this factor. The new capacities multiply to \(Q_0\), so the explicit tag-slot factorization above works. In the reserved slot the added convolution is still 1-bounded: the prime supports of the tag factor and of h are disjoint, so the split of each integer between them is unique. All other factors remain 1-bounded. Multiplying the modulus further by 3 is valid as in (3). This is an exact simultaneous factorability statement, not a claim that a general pointwise product or a squarefree deletion preserves factorability.

Apply Pascadi to these two joint modulus sequences, normalize back by \(L^J\) and difference as in (3). Since \((d,\ell)=1\), the exact sign-corrected formula is
\[
 \begin{split}
 \sum_d\lambda_d
 \sum_{\substack{p\in P_X\\p=e(6),\ p=2e(d)}}
          \sum_{\ell\mid (p-2e)/d}h_\ell
  &=\frac{|P_X|}{2}D_\lambda
                           \sum_\ell h_\ell/\varphi(\ell)
             +O_A(X L^{-A}).
 \tag{5}
 \end{split}
\]
Choose the theorem's fixed precision larger than \(A+J\) for this remainder. This is a joint **actual** low-factor calculation on the same rare-tag incidence as (4).

## 3. Actual residual square control after aggregate extraction

Write \(A_d=X/d\). For every incidence in (4), a is its real six-unit cofactor \(a=(p-2e)/d\), in a containing interval of scale \(A_d\). We prove
\[
 \boxed{\quad \frac1{\mathcal N}
       \sum_d\lambda_d\sum_{\substack{p\in P_X\\p=e(6),\ p=2e(d)}}
                            |G(a)|^2\ll L .\quad}               \tag{6}
\]
This does not use an individual PNT in progression d, which is beyond GRH's half-power range here.

For the first-copy sum \(\sum_{q\le X^\nu,q\mid a}G(q)\), expand its square and let \(h_\ell\) be the grouped coefficients by lcm of the two prime pins. They meet (5), because each is bounded by a fixed power of L. The absolute model main there is
\[
 \ll\sum_{q\le X^\nu}\frac{|G(q)|^2}{q}
       +\left(\sum_{q\le X^\nu}\frac{|G(q)|}{q}\right)^2
       \ll L,
\]
by the fixed slope-zero R55 moment bounds/harmonic dyadic sums. This proves the averaged first-copy second bound relative to (4). For extra powers \(q^j\le X^\nu,j\ge2\), group the square of their absolute sum by lcm as well; the number of exponent representations of each lcm is polynomial in L and all their prime factors are short. The resulting model main is \(O(1)\) by the convergent prime-power lcm series, as in R70. Thus (5) pays all such powers on the genuine incidences.

If a prime power \(q^j>X^\nu,j\ge2\) divides a, ordinary multiples in its actual cofactor interval count \(O(A_d/q^j)\) possible integers a (the rounding is absorbed while \(q^j\le2A_d+O(1)\), otherwise the event is empty). Sum over powers and d with their nonnegative \(\lambda_d\); \(\sum_{q^j>X^\nu,j\ge2}q^{-j}\ll X^{-\nu/4}\). Divide by (4). The actual extra-copy contribution is \(O(L)\) pointwise, so the moment of these omitted repeats is negligible. No conditional distribution of such rare powers is asserted.

For every remaining distinct large factor \(q>X^\nu\) of a, write \(a=bq\) and let \(b\sim B_1\) in dyadic blocks, \(Q=A_d/B_1\) the q scale (polynomial in X on contributing blocks). For each fixed d let \(f_d(q)\) count b in its block with the actual parent \(dbq+2e\) prime in the containing interval, dropping sign/dyad restrictions if needed for an upper. The R67 two-/three-form fixed-dimensional sieve gives
\[
        \sum_{q\ {\rm prime}} f_d(q)^2
             \ll Q\left(B_1/L^2+B_1^2/L^3\right).               \tag{7}
\]
This holds uniformly in the prescribed d: the forms \(q,dbq+2e,db'q+2e\) have distinct rational roots for unequal b,b'. The singular inflation away from 2,3 is bounded by \(J(d)J(b)\) or \(J(d)J(b)J(b')J(|b-b'|)\), respectively, with \(J(n)=\prod_{\ell\mid n}(1+C/\ell)\). The factor \(J(d)=O(1)\) since its tagged primes are polynomially large and K fixed. For any fixed exponent the mean of the other J factors on a dyadic multiplier interval is bounded by the absolutely convergent reciprocal divisor expansion; Hölder on pairs b,b' using also their nonzero difference gives \(O(B_1^2)\) total, and the diagonal similarly \(O(B_1)\). The ordinary fixed-dimensional upper sieve is on a polynomial-long q interval. These are simultaneous prime-form uppers, not a relative lower on d or q. Cauchy with the actual fourth-moment bound \(\sum_{q\asymp Q,q\text{ prime}}|G(q)|^4\ll Q L\) yields raw contribution per block at most
\[
    \sum_q|G(q)|^2 f_d(q)\ll
                  Q(\sqrt{B_1/L}+B_1/L)
       =\frac{A_d}{L}(1+\sqrt{L/B_1})\,O(1).
\]
Summing \(O(L)\) blocks gives \(O(A_d)\). There are at most \(O_\nu(1)\) distinct large prime factors on an actual residual row, so its squared large-factor sum costs at most a fixed multiple of the summed \(|G(q)|^2\). This proves a raw second-moment upper \(O(A_d)\) per d, **without any lower on its own prime progression**. Multiply by \(\lambda_d\), sum, and divide by (4); the result is \(O(L)\). Combining all parts proves (6).

Markov with the threshold \(T_{\rm res}=\sqrt L(H/\log H)^{1/4}\) now retains \(1-o(1)\) of the weighted prime incidences with \(|G(a)|\le T_{\rm res}\). Since \(d>1,\ a>1\), each retained root has actual composite \(D(p)=da\) and \(G(p)=G(d)+G(a)+O(1)\). By (1) and fixed \(K\),
\[
       -C'\sqrt{LH/\log H}\le G(p)\le
                                   -c'\sqrt{LH/\log H}.          \tag{8}
\]
Here \(T_{\rm res}=o(\sqrt{LH/\log H})\), so this is the actual same-parent bracket after the cofactor test. The selected actual prime children, with multiplicity, carry \(\log d=\beta L+O(1)\) of its step product: strictly more than half the logarithmic height. A given physical p has only \(O_{K,\beta}(1)\) occurrences of prime factors from its polynomial-height tag dyad in \(D(p)\). Its possible products d from that band thus also number at most a fixed constant. Since \(\lambda_d\le1\), dividing by this genuine multiplicity in the unweighted or the tilt-normalized case yields at least \(X/L^{C_4}\) **distinct actual parents** obeying (8) and the selected fractional log-height constraint.

With the optional tilt, on each retained incidence \(e^{-\lambda G(p)}\ge e^{-O_\lambda(T_{\rm res})}e^{-\lambda G(d)}\ge e^{-O_\lambda(T_{\rm res})}T^K\lambda_d\), so the actual weighted sum of the distinct constructed roots is at least
\[
                  X\exp(c_\lambda\sqrt{LH/\log H})
\]
after reducing the positive constant to absorb the fixed log losses. This calculation uses the same labelled parents, their true residual, and the actual tilt, not a weight transfer to an unrelated rare set. It improves the feasible retained log-height of a moderate rare source beyond the individual GRH half barrier, up to any fixed fraction below \(5/8\) in this one-prime extraction. It does not give the fixed-linear deficit of R68 nor supplant the deeper R67 tilt lower on super-log sparse roots.

## 4. Almost-full relative extraction for a single actual rare prime child

A different positive partial result reaches nearly the whole logarithmic height with *one* selected prime child. Use the low-start theorem of Hughes, [Theorem 36 and proof of Corollary 37](https://arxiv.org/html/2612.15815v1#S10). Theorem 36 supplies, at arbitrary separately fixed accuracy \(A_1\), the absolute sum over cofactors h of the inner \(\Lambda(ah-\nu)-\Lambda_w(ah-\nu)\) discrepancies, weighted by multiplicative 1-bounded coefficients on a fixed number \(K_0\) of geometric marker bands. It allows start \(w_1=C_\flat\log L\), with \(K_0,B,C_\flat\) fixed after the accuracy, \(w=L^B\). In the Corollary 37 low-start choice \(c=2,\vartheta=1/4,\kappa=1/10\), take the first \(K_0\) bands, \(w_i=16^{i-1}w_1\), one prime from each, with primes above \(w\). The marker product set is denoted \(A_T\). Define exactly as in its proof
\[
       \Sigma'=\sum_{i<K_0}w_i,\qquad
       Y_0=\exp(3(\Sigma'+w_{K_0})/2)=L^{D_0}.
\]
Here \(D_0\) is a large **fixed** constant depending on the chosen accuracy and start. The cofactor interval is \(X/(2Y_0)<h\le X/Y_0\). For \(\nu=-2\) used below the true form is \(ah+2\). We restrict h to actual six-unit primes in that interval.

We will need the following sign-corrected uniform ordinary-model lower for these h:
\[
 \sum_{\substack{a\in A_T,\ X<ah+2\le2X\\ah=5\bmod6}}
                  \Lambda_w(ah+2)\gg Y_0/H.                    \tag{9}
\]
To check it rather than assume a sign proportion of actual roots, fix h and fix \(a'\) as one prime from each of the first \(K_0-1\) bands. The required last marker prime \(\ell=a/a'\) lies in
\[
 I=(P_1,P_1'],\quad
 P_1=(X-2)/(h a'),\quad P_1'=(2X-2)/(h a').
\]
The bounds of the original Corollary 37 proof give \(e^{1.4w_{K_0}}<P_1<P_1'<e^{2w_{K_0}}\), \(P_1'/P_1\ge3/2\), and \(P_1\asymp Y_0/a'\). Impose \(a'\ell h=5\bmod6\); all three numbers are odd six-units, so this is a single fixed reduced class for \(\ell\bmod3\) for this h,a'. The form \(a'\ell h+2\) is then automatically not divisible by 2 or 3. For every other relevant prime \(s\le w\) the forbidden condition on the marker prime \(\ell\) removes one nonzero residue (h is a prime much larger than w, and \(a'\) uses primes above w). The same fundamental-lemma lower on this actual marker-prime interval as in the original Corollary 37 proof, with modulus 3 included in the BV remainder moduli, gives \(\gg (P_1/\log P_1)\prod_{3<s\le w}(1-1/(s-1))\). In detail its base count is \(\pi(I)/2\) now; the reduced residue combining 3 and a squarefree product of the forbidden primes has the same local density \(1/\varphi(d)\). Its fixed fundamental-lemma level \(w^{s_*}=L^{Bs_*}\) is below \(L^{C_\flat/3}\), and \(P_1>L^{1.4 C_\flat}\), so the additional constant 3 is harmless in BV. Enlarge \(C_\flat\) as in that proof after fixing \(B,s_*\). The BV remainder \(O(P_1(\log P_1)^{-5})\) is negligible relative to the lower main, uniformly in h,a'. Multiplication by the model normalizer \(\mathfrak c_w\) cancels the latter sieve product up to an absolute constant. Thus the model contribution for fixed \(a'\) is \(\gg Y_0/(a'H)\). Summing \(1/a'\) over the complete marker bands, whose ordinary reciprocal products are bounded below by a fixed positive constant, proves (9). The sign was imposed on the actual marker variable and required no unknown distribution of the chosen h.

The discrepancy estimate for this sign selection follows from Theorem 36 itself: for odd six-units \(a,h\) the indicator of \(ah=5\bmod6\) is \((1-\chi_3(a)\chi_3(h))/2\), where \(\chi_3\) is the real Dirichlet character of modulus 3. Both \(\xi(a)=1\) and \(\xi(a)=\chi_3(a)\) are allowed multiplicative marker coefficients, and the outer weighting by \(\chi_3(h)\) is bounded by the absolute cofactor discrepancy. Thus the sign-corrected total discrepancy restricted to *any supplied h subset* is \(O(X L^{-A_1})\).

Select the actual h=q prime source of (1), now at the exact dyad \((X/(2Y_0),X/Y_0]\), whose lower log-height is \(L-O(H)\). Its true count is \(\gg (X/Y_0)L^{-C_5}\), all q with \(G(q)\) in the negative bracket of order \(\sqrt{LH/\log H}\). First fix the moderate-source count exponent \(C_5\) using R67, then \(A_1>C_5+3\), and **then** \(K_0,B,C_\flat,D_0\) from Theorem 36 and the above model proof. Their dependence on the accuracy does not change this lower tag exponent: the height \(L-D_0H-\log2\) is asymptotic to \(L\) for any fixed \(D_0\). This order is what allows the fixed-log discrepancy to be relative here. Sum (9) over these actual rare tags and subtract that discrepancy; the true weighted prime-or-prime-power incidence count is
\[
    \gg X L^{-C_5}/H-O(XL^{-A_1})
                  \gg X L^{-C_5}/H .
\]
The contribution from proper prime powers \(ah+2\) is \(O(X^{1/2+o(1)})\), since their number is \(O(X^{1/2}\log X)\), each integer has at most \(X^{o(1)}\) possible divisors h and marker products a, and the logarithmic weight is \(O(L)\). We retain at least \(X/L^{C_6}\) genuine prime parents \(p=aq+2\), \(p=1\bmod6\). All have \(\log q=L-O(H)\) and \(a=L^{O(1)}>1\), so the specified q is the unique largest prime of the actual \(D(p)=aq\) for large X (\(q>\sqrt{2X}\)). Distinct q cannot produce a collision in one parent, and a is then determined. Finally \(|G(a)|\ll\log a=O(H)\) pointwise, so all these actual p obey the same negative bracket (8). Their tilted lower also follows by exponentiating that deterministic bracket. Unlike the many-tag construction in §1--3, this gives a single genuine selected rare subtree retaining **almost the entire** log-height, not just a fixed fraction. It is an application of the established Hughes marked-cofactor theorem to our inverse-log-density actual history source, not a new relative estimate for its exponentially rarer cofactors.

## 4b. Near-full actual products of several children, including a slowly growing number

The preceding model lower (9) and Theorem 36 absolute-cofactor discrepancy in fact apply to an **arbitrary six-unit** integer h in the indicated interval, not just a prime h. The model proof handles primes dividing h by dropping the then-automatic forbidden test (\(\nu=-2\) and \(h\) odd). In the following families even all prime factors of h are polynomial- or larger-than-polylogarithmic in X, so they exceed the model threshold w. This permits a near-full *multi-child* relative extraction at inverse-log rarity.

First fix any \(K\ge2\), let \(V=X/Y_0\) and \(u_0=\log V/K\). Choose \(K-1\) distinct genuine source primes in the dyad \((e^{u_0},2e^{u_0}]\), each satisfying the moderately rare R67 negative bracket of (1). For every prefix product \(B_0\), choose the final actual source prime q in the exact aligning dyad
\[
                         V/(2B_0)<q\le V/B_0 .
\]
Its lower log-height is \(u_0-O(K)\), uniformly over the prefix products, so the same actual source lower and negative bracket apply. Excluding the finitely many prefix labels from this last source costs negligible reciprocal mass. This gives actual products \(h=B_0q\in(V/2,V]\). The harmonic lower for each selection, including the conditionally chosen last dyad, is a fixed inverse power of L, and division by at most \(K!\) for labelled permutations preserves that bound. Since these h lie in the stated interval, their count is \(\gg V L^{-C_K}\), for a fixed exponent \(C_K\). All K true labels are of polynomial size, their actual combined G is negative of order \(\sqrt{K L H/\log H}\) (with fixed-K constants), and the total logarithmic mass is \(\log h=L-O(H)\).

One can also take a **growing** number of children within the inverse-log rarity budget, by using the Gaussian part of the actual R67 source for the prefix. Fix \(k>0\), put \(K=\lfloor kH/\log H\rfloor\) and \(u_1=L/(4K)\). Choose \(K-1\) distinct actual primes \(q\in[e^{u_1},e^{2u_1}]\) whose genuine \(G(q)\) lies between fixed negative multiples of \(\sqrt{u_1}\), using the R55 nondegenerate Gaussian lower on each complete dyad as in R67 §2. Their full reciprocal band mass is at least a fixed \(c>0\). Repeated-label exclusion costs at most \(K e^{-u_1}=o(1)\) of that mass. The prefix product now has log-height between \(L/4-o(L)\) and \(L/2\). For each prefix \(B_0\) choose the last q from its actual negative Gaussian source in the dyad \((V/(2B_0),V/B_0]\), of logarithmic height between \(L/2-O(H)\) and \(3L/4+o(L)\). Its genuine reciprocal mass is \(\gg 1/L\); its \(G(q)\) lies between fixed negative multiples of \(\sqrt L\). It is automatically distinct from, and much larger than, the prefix labels. Division by the exact prefix permutation count gives
\[
                 \sum_h1/h\gg
                      \frac{(c/2)^{K-1}}{(K-1)!\,L}
                           \ge L^{-C_k}.
\]
Here \(K\log K=O(H)\) is the entire factorial rarity budget. The count of these actual products h is \(\gg V L^{-C_k}\), and all their labels have size at least \(e^{u_1}\) (which exceeds every fixed power of L). Their actual combined signed charge is \(-\Theta(\sqrt{K L})=-\Theta(\sqrt{LH/\log H})\) with constants depending on fixed k. The prefix uses the ordinary fixed Gaussian source, not a growing-dimensional Gaussian law or a deep iterlog rare event.

For either construction the fixed exponent of the harmonic/count lower is established before choosing the discrepancy accuracy \(A_1\), then \(K_0,B,C_\flat,Y_0\) in the same order as §4. All dyad log-heights used above remain in their indicated comparability ranges for every sufficiently large X after that choice. Apply (9) and its sign-corrected discrepancy to this actual subset of h: its count \(\gg V L^{-C_K}\) or \(\gg V L^{-C_k}\) gives model mass \(\gg X L^{-C_K}/H\) or \(\gg X L^{-C_k}/H\); the arbitrary fixed-log error is negligible by construction. Proper prime powers are negligible by the same argument as §4. Thus in each case there are at least \(X/L^{C_7}\) true prime parents \(p=ah+2\), \(p=1\bmod6\), after discarding proper powers and the bounded logarithmic weight. There is **no additional loss of physical parent multiplicity**: a contains only polylogarithmic marker primes whereas *all* prime factors of h are larger than every fixed power of L. Consequently h is determined by the actual high-prime part of \(p-2\) and is literally the specified product of K actual children (with the distinct labels just selected), a is then determined, and its own cost is \(O(H)\). The entire negative bracket of h survives in \(G(p)=G(h)+G(a)+O(1)\).

This obtains genuine relative near-full extraction for fixed K moderately rare children, and even a slowly growing K of Gaussian-negative children, with *polylogarithmic* residual and inverse-logarithmic original count rarity. The height of the selected children is \(L-O(H)\), unlike the strict fixed-power product ceilings of earlier relative marked-divisor/individual-AP applications. It does not sample new terminal labels, and its order-\(\sqrt{LH/\log H}\) fluctuation is still sublinear. In the growing case the factorial budget \(K\log K=O(H)\) explicitly separates it from the R70 choice \(K\asymp L/H^2\) with super-logarithmic rarity; no growing-accuracy discrepancy estimate is being used.

## 5. Limits of the two relative extractions; the deep-source barrier

The inverse-logarithmic precision of the source in (1) is indispensable to the present proofs. If the normalized tag product mass is \(\exp(-C L/\ell_j(L))\) or smaller, the error \(XL^{-A}\) for a fixed A in either external theorem can swamp the whole main. The R70 routing padded factorability and its precise smooth-part obstruction are already established: for tags of log-height \(H^2\), polynomial convolution pieces in Pascadi's Proposition 4.4 are entirely \(z_0\)-smooth with \(z_0=X^{1/H^3}\); one cannot retain only its inner power-saving exponential estimate (4.18) while ignoring the preceding smooth-part truncation to \(D\le y_0^2\), \(y_0=X^{1/H}\), and claim an error relative to those actual moduli. Larger tag height \(L/H^\alpha\), \(0<\alpha<1\), removes that particular smooth-part issue, but not the fixed-error and exponent-\(5/8\) limits. We use different moderate tags and prove actual relative extraction only in the stated regime. Similarly a prescribed terminal power of fixed log-mass fraction introduces an \(X^{-\alpha}\) harmonic loss; its insertion is not covered by the same absolute error at the claimed relative precision. No char/zero cancellation estimate at the full product conductor or near-full growing rare product is proved here.

Under finite \(E\) the negative bracket (8) is the actual uncompensated fluctuation after its log slope; without finiteness we retain the fixed compensated G (as in R67). The new positive suppliers have larger retained log-height fractions than individual GRH extraction and count at inverse-log density, but their deficit is still sublinear. They do not force the R66 fixed-linear low tail on that scale, and neither they nor the joint moment calculation remove the distinct thin-carrier adjacent-prime sign problem of R65. All these are paper deductions from the explicitly stated primary analytic inputs, not a new Lean result or a proof of twin-prime infinitude.
