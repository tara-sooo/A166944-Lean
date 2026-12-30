# Prime-scale, finitely certified ordinary targets at both ends of an ATG edge

This note addresses the proposed single goal \(C\lor I\), with \(C\) ordinary Collatz convergence and \(I\) infinitude of twin primes. The result gives a **positive** supply on the literal arithmetic family, and weakens the precision a prospective contrary estimate would need on a *larger* family. It does not supply that estimate.

Write \(L=\log x\), \(I_x=(x,2x]\); logs without a subscript are natural. Let \(R\) be raw ordinary Collatz (an odd step is \(3n+1\)). For fixed odd \(t>0,\ (t,6)=1\), let \(H_t(n)\) mean that the raw path from \(n\) actually hits \(t\) in at most \(10.46\log(n/t)\) steps, including at most \(3.4881\log(n/t)\) odd steps up to that first hit. For odd starting values the latter counts Syracuse steps. This is an exact visit to the specified integer, not just an eventual merge. No clock for visiting every integer is asserted.

Fix an odd \(d>1\) coprime to 6, and the reduced prime progression
\[
 {\cal A}_d=\{p\text{ prime}:p\equiv5\bmod6,\quad
                      p+2\equiv d\bmod d\,\operatorname{rad}d\}.
\]
If the full ATG terminal set \(E\) is finite, take \(d=23\prod_{t\in E}t\). Then **every sufficiently large prime in this progression** has each actual terminal as a direct child exactly once, and has the nonterminal child 23. Indeed \(p+2=da\), \(a\equiv1\bmod\operatorname{rad}d\); there is no terminal outside \(E\). We deliberately **remove** the requirement from the thinner \(S_d\) that all factors of \(a\) exceed the bit length of \(p\). Nothing in the proposed all-terminal-vector test requires it. The new estimate is on \({\cal A}_d\), *not* an improved count on that thinner set.

**Theorem (with the stated inputs).** For every such fixed \(d\) and every two fixed odd unit targets \(t_0,t_1\), there exist \(0<\alpha<\beta<1/20\) and \(c>0\) such that on every sufficiently large dyad at least \(cx/L\) **distinct** actual \(p\in{\cal A}_d\) have a true prime \(x^\alpha<q\le x^\beta\) with \(v_q(p+2)=1\), \(H_{t_0}(p)\), and \(H_{t_1}(q)\). The same parents can be required to have \(p+2\) hit \(t_0\) at exactly the same first raw time and after the same number of odd steps as \(p\). Constants and the onset need not be uniform over the targets or the unknown finite \(E\). No positive fraction of twin primes or of semiprime neighbors is asserted.

We retain [R130's Dirichlet-GRH short-progression estimate and the external finite, balanced binary coalescence estimate of Petojević–Tamura, Thm 13.19](../round-130/components-on-primes-with-a-rough-neighbor.md), and [AxiomMath's fixed-commit positive predecessor theorem](https://github.com/AxiomMath/CollatzPositiveDensity/blob/c2e1f71e5ac8f54292d633cda70d23853c4e2c42/CollatzPosDens/Main/EndpointNotThreeDvd.lean#L45-L60). We rechecked the latter's actual solution declaration (not the challenge template); no new build of the external projects was performed. The pre-existing fixed-progression component comparison is [R130 §2](../round-130/fixed-progressions-and-full-terminal-fingerprint.md); the moving prime child on a fixed-power-rough *different* population is [R131](../round-131/moving-polynomial-child-component-supply.md). What follows retains exact targets and both clocks and obtains the ordinary prime scale without the other rough condition.

## 1. Finite-time mass, not an invariant-set surrogate

The predecessor theorem gives at least \(\lfloor c_t\lfloor x\rfloor\rfloor\) odd \(m<x\) with the stated two clocks simultaneously, for \(c_t>0\). Drop the finitely many \(m<t\). As in [R132's odd lift](../round-132/all-dyad-component-supply-from-odd-predecessors.md), send each \(m\) to the unique \(u=2^jm\in I_x\); odd parts make the map injective. These added halvings use no odd steps, and
\[
     j+10.46\log(m/t)\le10.46\log(u/t)
\]
since \(10.46\log2>1\). Consequently \(x^{-1}\sum_{u\in I_x}1_{H_t(u)}\ge c_t-o(1)\) on every sufficiently large scale. No density limit or information about the future of \(t\) is needed.

For \(p\asymp x,\ 1\le j\le h=o(x)\), take the R130 balanced comparison of \(p\) and \(p-j\) at at most \(s_0=\lfloor(\log_2 x)/4\rfloor\) shortcut steps. On a good binary class these paths meet after the same shortcut time and same number of odd steps; the raw elapsed times therefore coincide and are at most \(2s_0\). **Neither prefix can already have visited the fixed \(t\)**: every raw step decreases by at most a factor two, so its values up to that time are \(\gg x/2^{2s_0}\gg\sqrt x>t\). From the meeting forward the paths are the same. Thus any hit of \(t\) by \(p-j\) becomes a hit of \(t\) by \(p\) at exactly the same raw time and with the same odd-step count, including when \(t\) is transient. Since \(p-j\le p\), membership in \(H_t(p-j)\) implies \(H_t(p)\). This is a **one-sided** timing transfer; the proof does not assert that \(H_t\) is exactly invariant, or charge the rounding of the clock against incorrectly translated paths.

## 2. Pay the prime and moving factor on the correct scale

Put \(Q=6d\,\operatorname{rad}d\), and choose a prime \(q\) in the indicated band with \(q\nmid Q\). The two progressions for \(p\in{\cal A}_d\) and \(p\equiv-2\bmod q\) give one reduced class \(r\bmod Qq\). The normalized one-sided comparison is
\[
 \frac{\varphi(Qq)}x
   \sum_{\substack{p\in I_x\\p\equiv r\ (Qq)}}(\log p)\,1_{H_t(p)}
 \ \ge\ \frac1x\sum_{n\in I_x}1_{H_t(n)}
 -O_Q\!\left(\sqrt{\frac{1+\log(2h)}L}
       +\frac{qL^2}{\sqrt h}+\frac{q hL}{x}\right),                 \tag{1}
\]
for \(h=\lceil (Qq)^4 L^{12}\rceil\), \(Qq\le x^{1/20}\) with strict slack. For the fixed-progression or unpinned case the same proof uses fixed modulus (possibly one), \(h=\lceil L^{12}\rceil\). The constants do not involve the unknown fate of \(t\).

Indeed each good binary class gives the one-sided inequality of §1. PT's exceptional class fraction is \(O(\sqrt{(1+\log(2h))/L})\). In each compatible binary class the true prime count in the combined progression modulo \([Qq,2^{s_0}]\) is \(\ll_Q x/(2^{s_0}\varphi(Qq)L)\) by Brun–Titchmarsh, since this modulus is at most \(x^{1/4+1/20+o(1)}\). Thus the exceptional count is charged *after* keeping the \(q^{-1}L^{-1}\) scale. Average over \(j\le h\) and interchange as in R130. The resulting prime-log short-interval count in the progression has mean \(h/\varphi(Qq)\) and sum of absolute discrepancies \(\ll x\sqrt h\,L^2+hL\), by the referenced GRH estimate for the odd part of the modulus. End strips cost \(O(hL)\) before normalization. Since the test at \(n=p-j\) is bounded and nonnegative, these bounds prove (1); no prime-pair short-interval law and no translation of a divisibility test have been used.

At fixed \(t_0,d\), first pick \(\beta>0\) sufficiently small in (1) to make the term \(O_Q(\sqrt{\beta})\) smaller than \(c_{t_0}/4\); choose \(\alpha=\beta/2\). The other errors are \(o(1)\). So for **each** true \(q\) in this band there are \(\gg_{d,t_0}x/(qL)\) true parents with the stated \(t_0\) clocks. Requiring \(v_q=1\) loses at most \(O(x/q^2+1)=o(x/(qL))\), uniformly. Also remove the bad binary classes for the fixed shift \(+2\), using the same progression prime upper. This costs \(O_Q(x/(qL\sqrt L))\). On the retained rows \(p,p+2\) have equal first raw and odd-step times to \(t_0\), by the prefix argument.

Apply the unpinned version of (1) to \(t_1\) on each dyad \((v,2v]\). It supplies \(\gg_{t_1}v/\log v\) true primes **hitting** \(t_1\) within both clocks. Dropping genuine terminal primes if desired costs only \(O(v/\log^2v)\). Summing \(1/q\) over complete dyads in the polynomial band gives a positive lower constant depending on \(t_1,\beta/\alpha\), as in R132. Hence summing the parent count gives \(\gg_{d,t_0,t_1}x/L\) actual pairs. A given \(p\) has at most \(\log(2x+2)/(\alpha L)\) different such factors. This proves the claimed lower for distinct parents. On the **old** \(S_d\), the R131 rough sieve can instead be retained after the same one-sided transfer, yielding \(\gg x/L^2\) with these logarithmic certificates; the stronger \(x/L\) assertion is on the expanded family only.

## 3. A single finite-palette test at prime scale

Let \(B(n)\in\{0,1\}\) indicate eventual ordinary arrival at 1. A nonconvergent positive start, if one exists, has an odd unit \(t_1\) on its orbit (remove powers of two; if the resulting odd value is divisible by 3, use its odd step and strip twos). Take \(t_0=1\). On the just constructed parents we have **three** true labels: \(B(p)=B(p+2)=1\), but \(B(q)=0\). Their finite paths hit the named seeds; the nonconvergence of the hypothetical seed is *not* certified by a finite computation. The two roles of good and bad targets can also be interchanged. In particular
\[
 \mathcal E_d(x)=
 \sum_{p\in{\cal A}_d\cap I_x}
 \sum_{\substack{q\mid(p+2)/d\\ q\ {\rm prime}}}
 \frac{\log q}{\log(p+2)}\,|B(p)-B(q)|
 \ \gg_{d,t_1} x/L                                                        \tag{2}
\]
on **every** sufficiently large dyad if \(C\) fails. The weight on the exhibited moving edges is at least \(\alpha+o(1)\); counting distinct factors makes the whole weight per parent at most one. A fixed pinned child by itself would only yield logarithmically vanishing weight per parent.

Thus, under the listed inputs, it would suffice to prove, **using the actual hypothesis that no other terminal exists**, that for finite \(E\) and \(d=23\prod E\),
\[
                       \liminf_{x\to\infty} (L/x)\,\mathcal E_d(x)=0.        \tag{3}
\]
The needed contrary estimate on this **full progression** is only little-oh of ordinary prime count, not little-oh of the twin scale on the old fixed-power-rough cohort. This scale gain is real but does not determine the sign or the limit in (3). In fact (2) holds for every fixed \(d\), without finiteness of \(E\); under \(C\) the energy is identically zero. Merely prescribing the finite divisors of \(d\), without exploiting absence of unseen terminals, cannot make (3) an easier consequence of those divisors. Replacing \(B\) with a terminal Markov harmonic observable, or inferring forward convergence from short-time nonarrival, is not justified. The estimates in this note certify coexisting visits to individual targets; they do **not** show that almost every prime in the progression eventually reaches 1, give (3), or on their own prove \(C\lor I\).