# Repeated configurations with separation of the reduced denominators at every pivot

This is a paper result at the height and in the original cluster of [Round 09](../round-09/repetitions.md). It gives *simultaneous* occurrences of many labels from the same actual prime, not separate roots for the different labels.

Put \(Q=6^n,\ h=Q^2,\ B=2^h,\ L=\log B,\ \rho=(\log h)/h\), and fix \(0<\tau<5/12\). The cap on every reduced shifted numerator is \(B^\tau\). For a positive tuple \((x_i)\) of shifted values (the prime itself plus two), define
\[
 u_{ai}=x_a/(x_a,x_i),\quad u_{aa}=1,\qquad
 d_B(u,v)=L^{-1}\log\bigl(\operatorname{lcm}(u,v)/\gcd(u,v)\bigr).
\]
These quantities are unchanged on multiplying *all* entries by the same positive number when both tuples are integral. A tuple is \(\delta\)-separated if
\[
 d_B(u_{ai},u_{aj})\ge\delta\qquad\text{for all }a,\ i\ne j;
 \tag{1}
\]
in particular the actual *smallest* prime may be the pivot, and its own denominator 1 is included. Reversing a ratio at a nonminimum pivot is part of the definition, not an extra allowed increasing edge.

## Result with the known colours

Let \(S\) be a fixed list of \(r\ge7\) different verified upper twin primes, and fix \(s_0\ge2\). Write \(K=K_S^{=}(1)\) for the balanced lattice count of [Round 07](../round-07/scale.md). There exists \(\delta=\delta(\tau,s_0,S)>0\), **independent of \(n\)**, such that for all sufficiently large \(n\) a *single* real prime cluster simultaneously has, for \(2\le s\le s_0\),
\[
 \gg_{S,s_0,\tau} L_s
 \quad\hbox{different increasing, \(\delta\)-separated \(s\)-shapes, each with }
 \gg_{S,s_0,\tau} T_s\quad\hbox{pairwise disjoint occurrences},
\]
where \(L_s=\min(K^{s-1},(K\rho)^s)\), \(T_s=\max(1,K\rho^s)\). Within each of the counted shapes the total occurrence count is also \(O(T_s)\). All labels use \(S\); no new twin pair is assumed or produced. One can also impose the previous threshold on occurrences of each edge label in the whole window.

In particular [the checked 102 colours](../round-07/Colours.lean) and \(s_0=99\) give
\[
 \gg h^{99(s-1)}\ \hbox{such shapes, each with}\ 
 \gg h^{99-s}(\log h)^s\ \hbox{disjoint occurrences},\qquad 2\le s\le99. \tag{2}
\]
Thus for each of \(\gg h^{9702}\) shapes of length 99, the **same 98 increasing labels** occur simultaneously at \(\gg(\log h)^{99}\) distinct starting primes of that cluster. At each such start, all 99 denominators, including 1, are pairwise separated at the stated fixed scale. The disjointness is within a shape; no disjointness between different shapes is asserted. The constants can be small. One cannot take arbitrarily large \(s_0\) **at this same \(\delta\)** from just 102 colours.

## 1. Centres: a finite progression of ratios of macroscopic reduced height

We can choose any fixed number \(M\) of centres and defer choosing its value. Fix \(\eta=\tau/4\). Among the integers of common degree \(J\asymp_S\sqrt h\) supported on seven members of \(S\), there are \(\gg_S h^3\) different products with log height \(O_S(\sqrt h)\). For example, use degree \(J\) and count all compositions of \(J\) into seven nonnegative coordinates. Group them by residue modulo \(Q\) and bins of length \(h^{-3/2}\) in log. There are \(O_S(h^{5/2})\) cells. Two in one cell give, after cancellation and orientation, coprime \(1<u_0<v_0\) of equal positive degree with
\[
 u_0\equiv v_0\pmod Q,\qquad
 0<\log(v_0/u_0)\le h^{-3/2},\qquad \log v_0=O_S(\sqrt h).
\]
The reduced denominator cannot stay bounded, since the positive ratio of distinct integers tends to 1. With \(b=\lfloor\eta L/(M\log v_0)\rfloor\), set \(u=u_0^b,\ v=v_0^b\). Then for fixed \(M\) and \(n\) sufficiently large,
\[
 \eta L/(2M)\le\log u\le\log v\le\eta L/M,\quad
 M\log(v/u)=o(1/Q).
\]
The last estimate follows from \(M b h^{-3/2}\ll 1/(Q\log v_0)\), not from an assumed lower bound of order \(\sqrt h\) on the height of the initial ratio.

Use the centres \(m_i=u^{M-1-i}v^i,\ 0\le i<M\). They have the same degree, same residue modulo \(Q\), log heights at most \(\eta L\), and log spread \(o(1/Q)\). For the increasing bare centres and an *arbitrary* pivot \(m_a\),
\[
  m_a/(m_a,m_i)=u^{(i-a)_+}\,v^{(a-i)_+}.
\]
Coprimality of \(u,v\) gives \(d_B(u_{ai},u_{aj})\ge |i-j|\log u/L\); this remains true when \(a\) is between \(i,j\). In particular the estimate is not lost if a small real perturbation changes their order.

## 2. Attach full-dimensional clouds; keep the separation

Choose fixed \(0<\varepsilon<\min(\tau/16,\eta/(32M))\). The scaling and translation argument of [Round 09, §4](../round-09/repetitions.md#4-one-cluster-for-all-the-moments) gives a set \(\mathcal U_0\) of \(N\asymp_{S,\varepsilon}K\) **distinct products on the same list \(S\)**, all of common degree and in one unit class modulo \(Q\), of log height at most \(\varepsilon L\) and log spread at most \(1/(16Q)\). To see the height issue, shrink both signed heights and signed log window by a constant smaller than \(\min(\varepsilon/(2r+2),1/100)\) before translating exponents by their coordinate upper bounds. The standard finite box cover, followed by subtraction of one reference point in a box, proves the lower comparison with \(K\).

Use the \(M\) sets \(m_i\mathcal U_0\) as slopes. They require no extra palette: they may share prime factors with the markers. To verify (1), give valuation vectors the norm \(\|(e_p)\|=\sum_p|e_p|\log p\), so the unnormalised distance is \(\|v(u)-v(v)\|\). For a base vector \(a\) and a target vector \(b\), the denominator vector is componentwise \((a-b)_+\). The positive-part map is 1-Lipschitz. Perturbing both entries changes this vector by at most \(2\varepsilon L\), and perturbing two such denominator vectors changes their distance by at most \(4\varepsilon L\). Thus for any choices of one element in each of distinct groups, all pivots satisfy (1) with, for example, \(\delta=\eta/(4M)\). Distinct groups have disjoint slope sets; this follows also from their centre distance and the same Lipschitz bound. All complete slopes have common degree, common residue, total log spread below \(1/(4Q)\), and log height \(\le(\eta+\varepsilon)L<\tau L\).

## 3. One parameter puts enough successful primes in many groups

Use precisely the common multiplier and prime forms \(A(6(t+5x)+1)w-2\) of [Round 09, §3](../round-09/repetitions.md#3-common-factor-and-prime-form-moments) for all \(MN\) slopes. For every fixed \(t\) the successful prime outputs form **one** cluster. We use that note's individual progression estimate and upper bounds for simultaneous prime forms; no lower bound for a prescribed tuple of two or more forms is being assumed.

Let \(k_i(t)\) count successes in group \(i\). For all sufficiently large \(n\), the first two moment bounds give
\[
 {\mathbb E} k_i\ge c_1 N\rho,\qquad
 {\mathbb E} k_i^2\le c_2(N\rho)^2.
\]
Here \(N\rho\to\infty\) since \(K\gg_S h^{r-3}\). It is important that \(c_1,c_2\) can be taken independently of the number of groups \(M\). The slopes are below a **fixed** power \(B^\tau\), the logarithm of a pair discriminant is \(O_\tau(h)\), the initial wheel multiplies every slope, and only the eventual lower bound for \(n\) depends on the fixed choices of colours, boxes or \(M\). These are the uniform one- and two-form estimates (4) of the cited note. Cauchy–Schwarz gives a fixed \(c>0\) with
\(\Pr(k_i\ge c_1 N\rho/2)\ge c\).
By summing the indicators, with probability bounded below in terms of \(c\) there are at least \(cM/2\) such groups. No independence of their events is needed. Choose \(M\) fixed with \(cM/2\ge s_0\). On the good event, for **every** \(2\le s\le s_0\) there are \(\gg_{s_0,M}(N\rho)^s\) increasing tuples of prime values from distinct groups. Sorting their actual numerical values does not affect separation from every pivot.

## 4. Many common-start shapes, without dividing by overlaps more than once

All labels belong to the balanced lattice counted by \(K\). There are at most \(K^{s-1}\) shapes, or \(\binom{k(t)}s\) if smaller. We may intersect the positive-probability event above with \(k(t)=O(MN\rho)\) and, for every fixed \(s\le s_0\), with
\[
 E_s(t)=\sum_\sigma r_\sigma(t)^2
 \ll_s (MN)^{s+1}\rho^{2s}+(MN)^s\rho^s .
\]
Indeed the expectation of the right-hand bound for the squared counts follows from the same count of disjoint and overlapping shape copies as [Round 09, (5)](../round-09/repetitions.md#4-one-cluster-for-all-the-moments), before applying Markov; choose all implied constants large enough to retain positive probability. Thus the number of shapes is \(O(L_s)\), the sum of multiplicities **restricted to separated shapes** is \(\gg L_s T_s\), and their sum of squares is \(O(L_sT_s^2)\). Small multiplicities below \(c'T_s\) contribute at most \(O(c' L_sT_s)\); the contribution above \(C'T_s\) is \(O(L_sT_s/C')\). Taking the constants in that order leaves \(\gg L_s\) separated shapes in the asserted two-sided range. Each one has at least \(r_\sigma/s^2\) pairwise disjoint copies, because one copy meets at most \(s^2\) copies including itself: a position in the first and a position in the second determine the dilation. This proves (2) and the general statement. For window-wide popularity, the same exceptional-parameter count as Round 09 costs \(o(x)\), since the slope list is polynomial in \(h\) and its maximal height is bounded by \(B^{\eta+\varepsilon}\) with \(\eta+\varepsilon<\tau\).

This preserves the full logarithmic exponents for the already known finite palette under an additional geometric separation test. The missing implication for infinitude is a lower bound for **unbounded packing at the same fixed separation**, not the existence of arbitrarily many labels when separation is allowed to tend to zero.
