# What an individual starting prime sees: concentration and a limit on resolution

This is a paper deduction from the external [Hughes preprint, Theorem 3](https://arxiv.org/html/2612.15815v1#S1.Thmthm3) and [the full first-passage result of Round 21](../round-21/whole-first-passage.md). Neither conjecture is assumed. The question is different from an average over starting primes: first fix a particular starting prime \(p\), and only then randomize the choice of branches of its actual tree.

Write \(D(p)=p-2e(p)\) for \(e(p)=\pm1\), \(e(p)\equiv p\bmod6\), \(p>3\). The transition selects \(q\) with probability \(v_q(D(p))\log q/\log D(p)\). Let \(\mu_p\) be the conditional law of the first actual twin endpoint reached. Let \(\mu_{p,Y}\) stop instead at the first prime at most \(Y\), or an earlier true endpoint. Write \(\nu_X\) for the log-weighted starting primes in \((X,2X]\), \(L=\log X,\ H=\log L\), and \(b=1/2-\eta\) with fixed \(0<\eta<1/2\). The laws \(\lambda\) and \(\lambda_Y\) are the respective limits of the *averaged* laws as \(X\to\infty\), for an unrestricted journey and for a fixed threshold \(Y\). Existence with \(O_\eta(L^{-b})\) error for \(X\ge Y\), uniform in the reward and threshold, follows by summing Round 21 (3) forward from **X**, not from Y. Also \(\|\lambda_Y-\pi_Y\|_{\rm TV}\ll_\eta(1+\log Y)^{-b}\), where \(\pi_Y(q)\propto\log q/q\) for \(3<q\le Y\).

## 1. Conditional concentration statements

For every real reward \(f\) of modulus at most 1 on the true terminals,
\[
 {\mathbb E}_{p\sim\nu_X}
        |\mu_p(f)-\lambda(f)|^2\ll_\eta L^{-b}.                    \tag{1}
\]
The implied constant is **uniform in the entire reward**; a different reward can be used at every scale. Consequently,
\[
 {\mathbb E}_{p\sim\nu_X}\|\mu_p-\lambda\|_{\rm TV}
           \ll_\eta (\log\log X)^{-b}.                             \tag{2}
\]
In particular the randomness in the choice of a starting prime is not essential for the *final* terminal distribution to be close to \(\lambda\), except on a set of primes of vanishing relative size. As always this is not a claim about every prime or about the individual branches of a fixed root.

For a reward on the threshold exits and \(0<s<1\), uniformly for \(X\ge Y\ge5\),
\[
 {\mathbb E}_{p\sim\nu_X}|\mu_{p,Y}(f)-\lambda_Y(f)|^2
 \ll_{\eta,s} L^{-b}+\big((1+\log Y)/L\big)^s.                    \tag{3}
\]
For each fixed \(0<c\le1/2\), at \(Y=(\log X)^c\),
\[
 {\mathbb E}_{p\sim\nu_X}\|\mu_{p,Y}-\pi_Y\|_{\rm TV}=o_c(1).
                                                                    \tag{4}
\]
The matching statement for **all** growing Y is false. In fact for each individual root in the dyad,
\[
 \|\mu_{p,Y}-\pi_Y\|_{\rm TV}\ \ge\
 1-\min\{1,\,(\log\log X+O(\log\log\log X))/( \log Y+O(1))\}.     \tag{5}
\]
In particular for \(c>1\) the lower bound approaches at least \(1-1/c\); if \(\log Y/\log\log X\to\infty\), the distance approaches its maximal value even though the law *averaged in p* approaches \(\pi_Y\). Statements (4) and (5) do not determine the intermediate range \(1/2<c\le1\). The assertions survive changing from \(\nu_X\) to uniform primes in the dyad.

## 2. Quadratic shifted-prime comparison

For a vector of real numbers \(|u_q|\le2\) on primes \(q>3\), set
\[
 z_q=\log q/q,\quad S_u(T)=\sum_{q\le T}z_qu_q,\quad
 G_X(n)=L^{-1}\sum_{q>3}v_q(n)\log q\,u_q .
\]
Below all sums use \(q,r>3\), and empty low sums are zero. On a doubled interval \(G_X\) is bounded by an absolute constant. Choose a smooth compactly supported function equal to \(x^2\) there. Its Fourier inversion, the two characters selecting the sign classes mod 6, and the bounded-variation weight \(X/p\) transfer \(G_X^2\) to the same sifted Cramér integer model as in Round 21, with error \(O_\eta(L^{-b})\) after normalization. This uses only the **one-function** theorem with \(\exp(itG_X)\); it does not assume a two-shift prime correlation. Changing \(\log D(p)\) in the denominator to \(L\) costs \(O(1/L)\).

Here is the complete product expansion in that model. Replacing all positive multiplicities by 1 costs \(O(H/L)\) even after squaring: use boundedness of both first-degree sums and the bound \(\Lambda_w\ll H\) in the discarded prime-power first moment. Put \(w=(2L)^{B_0+1}\) as in Round 21. The square of the remaining distinct-prime sum has a diagonal term with pin \(d=q\), and ordered off-diagonal terms with pin \(d=qr,\ q\ne r\). For \(d\le Xe^{-H^4}\) sieve the remaining integer in \(n-2e=da\). The sum over both sign classes has main local factor
\[
                 d^{-1}\prod_{\ell\mid d,\ \ell\le w}(1-1/\ell)^{-1}.
\]
The same upper/lower inclusion-exclusion with order \(O(H^2)\), relative error \(O_A(L^{-A})\), and absolute rounding \(e^{O(H^3)}\) applies; the interval length \(X/d\ge e^{H^4}\) absorbs rounding uniformly for this full dyad and its partial sums. For a partial interval the absolute error is \(O_A((X/d)L^{-A})\), sufficient for partial summation. Removing local corrections for the prime(s) dividing d costs \(O(1/L)\) after dividing the weighted sum by \(L^2\): \(\sum z_q/(q-1)<\infty\) and \(\sum_{q\le X}z_q\ll L\); the diagonal series with a further \(1/(q-1)\) likewise converges.

For omitted products \(d>Xe^{-H^4}\), \(a\le3e^{H^4}\). Chebyshev's bound twice gives
\[
 \sum_{qr\le 3X/a}\log q\log r\ll (X/a)\log(3X/a).
\]
The diagonal has \(\sum_{q\le3X/a}\log^2q\ll(X/a)\log(3X/a)\). Thus the whole actual model tail, including the \(O(H)\) sifting normalizer, costs \(O(H^5/L)\) after normalization. The independent main harmonic triangle may be completed up to \(qr\le X\) for \(O((1+H^4)/L)\) by the bounded-error estimate \(\sum_{q\le t}z_q=\log t+O(1)\) and its short multiplicative-interval difference, and similarly for the diagonal. In forming \(S_u(X/q)\), including \(r=q\) changes the unnormalized factorial expression by \(O(1)\), since \(\sum z_q^2<\infty\).

With \((Ku)(p)=\sum_q K(p,q)u_q\) this proves
\[
 {1\over\log2}\sum_{X<p\le2X}{\log p\over p}|(Ku)(p)|^2
 =
 {1\over L^2}\sum_{q\le X}{(\log q)^2\over q}u_q^2
 +{1\over L^2}\sum_{q\le X}z_q u_q S_u(X/q)
 +O_\eta(L^{-b}).                                                 \tag{6}
\]
There is no postulated independence between the two child labels.

## 3. Solving the contraction

First take \(u_p=\mu_{p,Y}(f)-\lambda_Y(f)\), any \(|f|\le1\). At \(p>Y\), the only possible exceptions to \(u=Ku\) are actual terminal primes. Their elementary dyad upper bound \(O(X/L^2)\) permits replacement on the left of (6) for \(O(1/L)\). For \(Z\ge Y\), the uniform Cauchy estimate (3) in Round 21 gives \(|S_u(Z)|\ll_\eta (1+\log Z)^{1-b}\); centering also introduces at most \(O(1)\) from the normalization of \(m_Z\). For \(Z<Y\) use \(|S_u(Z)|\ll1+\log^+ Z\). Therefore the second term on the right of (6) is
\[
 O_\eta\big(L^{-b}+((1+\log Y)/L)^2\big).
\]
Indeed for \(q>X/Y\) the sum of \(z_q\) is \(O(1+\log Y)\) and the inner sum has the same bound. In particular no partial sum cancellation was claimed in the unobserved lower region.

Let \(W(X)=(\log2)^{-1}\sum_{X<p\le2X}(\log p/p)u_p^2\). The diagonal term is a contraction in scale, not a bound by \(1\) per branch. Its primes \(q\le 2Y\) cost \(O(((1+\log Y)/L)^2)\). For the others use dyads with left endpoint \(Z_i=X2^{-i}\), \(i\ge1\), keeping those with \(Z_i\ge Y\); a remaining fragment has \(q\le2Y\). Then the numerator of the diagonal is at most
\[
  \sum_i (\log 2)\log(2Z_i) W(Z_i)
                +O((1+\log Y)^2).
\]
For each fixed \(0<h<1\), inserting \((\log Z_i)^{-h}\) in the full sum with \(Z_i\ge 5\) contributes at most
\((1/(2-h)+o(1))L^{2-h}\).
This is the ordinary decreasing-log dyadic Riemann sum, of mesh \(\log 2\); crucially \(1/(2-h)<1\). Induction on the number of dyads above the base, using \(h=b,s\) respectively and absorbing the strict margins, proves
\[
            W(X)\ll_{\eta,s} L^{-b}+((1+\log Y)/L)^s.
\]
The \(o(1)\) is uniform in Y since the truncated positive sum is at most the full sum down to 5. Bounded initial scales are absorbed in the implied constant; each recursive argument \(Z_i\) is at most \(X/2\). The ratio between the \(\nu_X\)-weights and these \(W\)-weights is bounded uniformly, which proves (3). For \(u_p=\mu_p(f)-\lambda(f)\) the same argument applies down to a fixed base and gives (1) (take \(s>b\)).

For vector-valued laws, test (1) or (3) with independent random signs \(f(t)\) on all possible exit labels and average in those signs. Bounded convergence or direct finite approximation yields (1) or (3) for the expected **squared \(\ell^2\) norm of the entire vector difference**, with the same constants. In (3) the mean mass above Y, for both laws, is \(O_\eta((\log Y)^{-b})\) by Round 21. On the remaining \(\le Y\) labels, Cauchy--Schwarz converts the \(\ell^2\) estimate to an expected \(\ell^1\) bound
\[
 \ll_{\eta,s}\sqrt{Y}\left(L^{-b/2}
                    +((1+\log Y)/L)^{s/2}\right).
\]
Use \(Y=L^c,\ c<b<s<1\), and pay the remaining \(O_\eta((\log Y)^{-b})\) for premature terminals and the difference between \(\lambda_Y\) and \(\pi_Y\). This proves (4) first for c<1/2; the endpoint is addressed below. For the unlimited law in (2), truncate the true terminal labels at \(Y=L^{b/2}\). The high-end mean is \(O_\eta((\log Y)^{-b}+L^{-b})\) for both the actual and limiting laws (a terminal above Y must have been visited before crossing Y). The low-end \(\ell^1\) cost is \(O_\eta(\sqrt Y\,L^{-b/2})\), proving (2).

## 4. A limitation for each root, and what the second moment implies

A threshold frontier has at most as many occurrences as the complete tree has terminal leaves, at most \(C\log p\) (Round 21 §3). Mergers or repeated labels only reduce the support size. The largest possible \(\pi_Y\)-mass of at most \(C\log p\) distinct primes is bounded by the mass of the first \(C\log p\) eligible primes: \(z_q\) decreases for \(q>3\). The prime number theorem bounds the last of these primes by \(O(L\log L)\). Mertens's estimate now gives (5) by testing the complement of the conditional support. This argument concerns labelled points, not coarse intervals of log sizes.

At the critical upper endpoint of (4), and beyond it, use a smaller *label* cutoff inside the original exit law, without changing the stopping time. For fixed c and fixed 0<a<min(b,c), on q up to Z=L^a the expected sum of absolute errors relative to the threshold limiting law tends to zero by (3), choosing s>a. The difference to pi_Y there tends to zero by Round 21. The target mass in this low part is a/c+o(1). Since total variation of probability measures is one minus the sum of their pointwise overlaps, this proves
\[
 \limsup_{X\to\infty}{\mathbb E}_{p\sim\nu_X}\|\mu_{p,L^c}-\pi_{L^c}\|_{\rm TV}
 \le \max(0,1-1/(2c)).
\]
Here one takes the limsup first, then a up to min(b,c), then b up to 1/2. In particular (4) holds at c=1/2, without a claimed uniform rate there.

There is a small but deterministic lower even at c=1. Let Y=L, m_Y=sum of log q/q over the eligible q up to Y, K tend slowly to infinity with log K=o(log H), and let J be the primes in [K L/m_Y,L]. The target mass M of J is (1+o(1)) log H/H. A single actual path ending at q in J contributes at least (1-o(1)) log q/L: the factors log(parent)/log D(parent) telescope up to a product 1+o(1), since all preterminal parents are greater than q, grow at least geometrically going backwards, and the root log is L+O(1). Multiplicities can only increase the mass. Thus at every supported q in J the actual mass is at least (1-o(1))K times its target. If z is the target mass of the supported part of J, the excess there and the missing mass elsewhere yield
\[
 \|\mu_{p,L}-\pi_L\|_{\rm TV}\ge
 \max\{((1-o(1))K-1)z,M-z\}\ge(1-o(1))\log H/H.
\]
This lower tends to zero; it does not determine convergence at c=1.

The literal counts from Round 21 also concentrate **at individual true root primes**, not just in their dyad average: for every fixed real terminal \(t\), writing the same positive \(c_t\) for the limiting mean,
\[
 {\mathbb E}_{p\sim\nu_X}
 \left|N_t(p)/\log p-c_t\right|^2\ll_{t,\eta}L^{-b}.
\]
The variable is bounded, its harmonic sum after centering has the Round 21 bound, and away from true terminal roots its error under K is \(O(1/(p\log p))\), which is negligible in (6). Hence any fixed finite list of existing endpoints each occurs a positive proportion of \(\log p\) times for all but a vanishing relative proportion of root primes. Nothing in this limit implies an additional endpoint exists.

Finally all bounded harmonic functions of the *restored* prime kernel can be nontrivial (there are already, for example, the 5--7 and 11--13 pairs) and yet each converges in mean square over ordinary large prime roots to its own constant. For \(m\) functions of uniform bound 1 the squared Hilbert--Schmidt distance of their columns from a rank-one map in \(L^2(\nu_X)\) is \(O_\eta(mL^{-b})\). This remains \(O_\eta(MmL^{-b})\) after restricting to a source with density at most M relative to \(\nu_X\). Thus a fixed-size system with a second Gram eigenvalue bounded away from 0 cannot live on any cohort of probability \(\gg L^{-b+o(1)}\) with a power margin (precisely: if \(M=o(L^b)\), the second eigenvalue tends to zero). It is exact boundary independence, possibly on rare sources, that is needed for the conjecture; typical near-constancy is a proved property already, not that independence. The forward deterministic Collatz map has a point mass conditional exit at a single starting integer whenever it exits; one must not transfer this particular branching concentration proof to that map.
