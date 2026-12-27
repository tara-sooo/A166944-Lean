# Extension: almost H/log H leaves in the reverse-closed all-choice forest

**Paper addendum.** The construction and screens of [REVERSE_CLOSED_FORK_FOREST.md](REVERSE_CLOSED_FORK_FOREST.md) persist with substantially more low branching. No unresolved prime progression estimate is assumed. The only new analytic input is the standard prime number theorem in progressions **with** a possible exceptional zero (which is handled explicitly below). Still not a twin-prime proof.

Let \(f(H)\to\infty\) arbitrarily slowly, with \(H/(f(H)\log H)\to\infty\), and choose the full binary tree's height so that
\[
 E=2^{h+1}-2\asymp \frac{H}{f(H)\log H},\qquad
 \log z=H^{10},\qquad
 W=\prod_{p\le8(E+2)}p .
\]
There are \(m=2^h\asymp E\) leaves. All \(E\) low labels remain distinct primes in \([z,2z]\). Require labels to be \(1\bmod6\), but **do not** require them to be \(1\bmod W\). As before all ordinary vertices are tested at primes through \(4z^2\) (with their designated exceptions), and only the distinguished leaf is additionally \(y=X^{3\delta}\)-rough with two disjoint polynomial high marks.

The root wheel residues remain precisely those of the preceding note, namely zero modulo six, \(2\bmod5\) and \(3\bmod p\) for wheel primes \(p\ge7\). To make the other vertices locally safe, during each greedy edge extension choose the next label so that its new child avoids the four forbidden residues \(\pm1,0,2e(p)\) at every wheel prime \(p\ge5\). This is a product of allowed reduced residue classes for the **label**, not a conditioning on the distribution of the integer root. All offsets continue to be multiples of six; this is enough for the nonzero-difference checks at the pinned primes (none of the arguments requires offsets to be multiples of the larger wheel).

## 1. Abundant primes with the child wheel restrictions

At a fixed previously admissible parent and wheel prime \(p\ge5\), moving a distance \(q-1\) produces child residue \(a-q+1\), where \(a\) is the fixed parent residue mod \(p\). There are \(p-4\) allowed child residues, and excluding the zero label residue loses at most one of them. At least \(p-5\) of the \(p-1\) reduced label classes are available for each \(p\ge7\), and at \(p=5\) the available class \(q=1\) works (it leaves the parent safe). The \(q=1\bmod6\) requirement removes exactly half of the reduced classes modulo 6. Let \(A\subseteq(\mathbb Z/W)^\times\) be the resulting allowed Cartesian product of local classes. Uniformly in all previous choices,
\[
 d_A:=|A|/\varphi(W)\gg\prod_{7\le p\le8(E+2)}(1-4/(p-1))
 \gg (\log(E+2))^{-4}.
\]
The last bound follows from Mertens, since the logarithmic correction beyond the sum of \(4/p\) is summable. The complement at each \(p\ge7\) contains at most four reduced residues; this fact also controls exceptional-zero bias.

Here \(\log W=O(E)\ll H\), much smaller than \(\sqrt{\log z}=H^5\). The Siegel–Walfisz theorem for a prescribed class alone would not justify this larger \(E\), because \(W\) need not be a fixed power of \(\log z\). Instead use Montgomery–Vaughan, *Multiplicative Number Theory I*, [Corollary 11.17, (11.28)–(11.29), printed p.379](https://personal.science.psu.edu/rcv4/personal/Publications/MNTI/15.0_pp_358_396_Primes_in_arithmetic_progressions_II.pdf#page=22). For \(t=z,2z\), sum their prime-progression estimates for \(\psi(t;W,a)\) over \(a\in A\):
\[
 \sum_{a\in A}\psi(t;W,a)
 =d_A t-d_A\,\overline\chi_A\,t^\beta/\beta
   +O(|A|\,t\exp(-c\sqrt{\log t})).
\]
Omit the middle term if there is no exceptional real character. The symbol \(\overline\chi_A\) here denotes the **ordinary mean** of the real character on the allowed product \(A\), not its complex conjugate. The absolute error divided by \(d_A t\) is bounded by \(W\exp(-c H^5)=o(1)\).

The exceptional term cannot cancel this main sum:

* If the real character is nonprincipal at any prime \(p>100\) dividing the squarefree wheel, its sum on all reduced residues modulo \(p\) is zero. The omitted set has at most four residues and its retained set has size \(\ge p-5\). Its normalized retained mean is consequently at most \(4/(p-5)<1/20\) in absolute value. By CRT the full mean is the product of its local means, hence also has magnitude \(<1/20\). This costs at most a small fixed fraction of each endpoint main term (the exceptional zero lies in \((3/4,1)\)).
* Otherwise the conductor divides the **fixed** squarefree product of primes \(\le100\). There are only finitely many such nonprincipal primitive real characters, with no zero at 1. Any exceptional real zero among them is bounded away from 1 by a fixed positive constant, so its contribution is \(o(d_A t)\). Imprimitive Euler factors do not introduce zeros near 1.

These estimates allow different exceptional terms to be used in the two endpoint evaluations. Even if both large-conductor terms have the worst possible signs, their combined absolute size is at most \((1/20)(4/3)d_A(2z+z)<d_A z/4\). Thus after taking the difference \(\psi(2z)-\psi(z)\), and discarding all higher prime powers (their total von Mangoldt weight is \(O(\sqrt z\log^2 z)=o(d_A z)\)), we obtain uniformly
\[
 \#\{q\in[z,2z]\text{ prime}:q\bmod W\in A\}
 \gg \frac{z}{(\log z)(\log(E+2))^4}.
\]
This is strictly an application to a product of reduced residue sets and does not assert a pointwise prime lower bound in every class of the large modulus.

The remaining greedy exclusions are the same as in §1 of the preceding note: previously chosen labels, nonprescribed incidences and the geometric separation of vertices. Only the nonzero multiple-of-six difference property was used there. They remove \(O(Ez^{1/3}+E)=o(z/(\log z)(\log(E+2))^4)\) candidates. In particular the harmonic supply for each next chosen label is uniformly
\[
 \gg \frac1{(\log z)(\log(E+2))^4}.
\]

## 2. All cost and transfer estimates at the new scales

The low sieve and its pinned-prime incidence tests are unchanged. The wheel coordinates at the root constitute one CRT class with density \(1/W\); by the label construction every physical vertex is safe at all its primes, despite the offsets no longer all being zero modulo \(W\). At larger primes the same bound counts the actual forbidden classes. The low local product is still \(\ge\exp[-O(E\log\log z)]\), and the sum of its densities is \(O(E\log\log z)=O(H/f(H))=o(H)\). At orders near \(20H\) the Bonferroni gap is \(\exp(-\Omega(H\log f(H)))=o(L^{-100})\) for sufficiently large \(X\). The number of expanded low classes is \(\exp(O(H\log z))=\exp(O(H^{11}))=X^{o(1)}\), since \(L=e^H\).

Summing all sequential label choices costs only
\[
 \left(\frac{c}{(\log z)(\log(E+2))^4}\right)^E
 =\exp[-O(E\log\log z+E\log\log(E+2))].
\]
The wheel density \(1/W=\exp(-O(E))\), the conditional low roughness product and the \(2^{E/2}\) ordering multiplicity can be included in the same \(O(E\log\log z)=O(H/f(H))\) exponent. The fixed-dimensional high leaf factor remains \(\asymp(\log z/L)^2=H^{20}/L^2\), and the high pins have reciprocal mass bounded below. Thus the retained root supply lower bound on the good cuts is
\[
 n_*\gg \frac{w}{L^2}\exp[-O(H/f(H))]
       =\frac{w}{L^{2+o(1)}}\gg K .
\]

All the preceding reverse-closure and competing-large-first-arrival screens still apply:

* The exact low geometry/parent uniqueness arguments rely on \(q=1\bmod6\), distinct labels, and the greedy separation, all still valid.
* The additional high source roughness interval \(L^3<l\le z^{1/3}\) lies well beyond the wheel and below the label bands, since \(\log z=H^{10}\) while \(\log W=O(H)\) and \(\log L=H\). Its conditional overlap estimate remains \(O(E L/L^3)=o(1)\) even with the larger \(E\).
* The relative bad-tuple estimates \(O(EH^3/(\log z)^2)\) and \(O(EH^4/(\log z)^2)\) both tend to zero, here with \(\log z=H^{10}\) and \(E\le H\). The same-tree pair cost \(O(E^2 H/z^2)\) is negligible. Absolute rounding exponents stay unchanged because \((2z)^E=X^{o(1)}\) and all fixed constants in the high sieve are untouched.

Accordingly the larger branching count comes with the same absolute prohibition on external legal arrivals into the entire forest and the same first-large-arrival protection, not merely with roughness at abstract labels. All future merger or contradictory-choice estimates beyond this proven initial region remain separate unknowns.

For the polynomial-band marks, the low fundamental-lemma weights, and the upper two-large-arrival estimate, the inputs remain exactly those cited in [the parent note](REVERSE_CLOSED_FORK_FOREST.md). This addendum only replaces the prime-choice step and the growth parameters; it has no numerical asymptotic estimate masquerading as a proof.
