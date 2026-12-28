# Bradshaw's commutation equation, and signed derivative transport on the actual prime history

Paper proofs and scope audit; no new Lean verification. The only analytic input for the signed transport is the uniform label-test comparison already used in Round 21 (Hughes's Theorem 3 as external input). The counting statements in Sections 1–2 use elementary inequalities and the standard fixed-dimensional upper sieve.

## 1. What the published result says, and a shorter quantitative bound for its compatible family

Primary source: Z. P. Bradshaw, *On a Family of Solutions to Arithmetic Differential Equations Involving the Collatz Map*, J. Integer Sequences 28 (2025), Article 25.1.8, [journal entry](https://cs.uwaterloo.ca/journals/JIS/VOL28/Bradshaw/bradshaw3.html), [published PDF](https://cs.uwaterloo.ca/journals/JIS/VOL28/Bradshaw/bradshaw3.pdf), published February 14, 2025.

Write the ordinary arithmetic derivative as `δ(1)=0, δ(p)=1, δ(ab)=aδ(b)+bδ(a)`, and its normalized value
\[
 A(n)=\frac{\delta(n)}n=\sum_q\frac{v_q(n)}q .
\]
The paper's Collatz map from §2 onward is the reduced map \(C(n)=(3n+1)/2\) on odd n, \(C(n)=n/2\) on even n. Propositions 2–3 exclude **all even numbers and all prime numbers** from the positive solutions of \(\delta C(n)=C\delta(n)\). Proposition 5 and Corollary 6 also exclude, among other cases, the product of two twin primes. Proposition 7 and the following definition give a sufficient class, compatible semiprimes, with actual primes p,q,r,s satisfying
\[
 n=pq,\quad C(n)=rs,\quad 2rs=3pq+1,\quad p+q=2(r+s).       \tag{1}
\]
Their derivative values are \(p+q\) and \(r+s\). Thus \(\delta C(n)=\delta(n)/2=C\delta(n)\). This is a family defined by exact equations; its **infinitude is not proved**. The listed examples, including the exceptional nonsemiprime in Table 1, are not a classification. Conjectures 15–19 ask separately for infinitude of the compatible family, of the half-derivative equation, of arbitrary commuting solutions, and for stronger classification/squarefreeness statements. None is presented as a theorem. In particular this commutation equation is not a positive supply of true prime roots of our history.

Theorem 14 states convergence of the reciprocal sum of the compatible semiprimes. There is a short independent proof with a stronger count, using just (1). It does not require any numerical examples or a search for primes. Order \(q\le p\), \(s\le r\). Eliminating r gives
\[
 sp+sq-3pq=2s^2+1,
 \qquad (s-3p)(s-3q)=-5s^2-3<0.
\]
Consequently \(3q<s<3p\), and \(k=s-3q>0\) satisfies
\[
 p=11q+2k+\frac{15q^2+1}{k}.                               \tag{2}
\]
There is at most one candidate p for each q and positive divisor k of the already specified integer \(15q^2+1\). As \(pq\le X\) forces \(q\le\sqrt X\), the ordinary divisor-count bound \(\tau(m)\ll_\epsilon m^\epsilon\) proves
\[
 \#\{n\le X:n\text{ compatible}\}
 \le \sum_{q\le\sqrt X}\tau(15q^2+1)
 \ll_\epsilon X^{1/2+\epsilon}.                            \tag{3}
\]
The sum on the right may even run over all integers q. Dyadic summation now proves convergence of the reciprocal sum for this family, without assuming it finite or infinite. This is an upper cardinality argument only, not a procedure for recovering factors from inputs.

A specific issue in the printed §4 proof of Theorem 14 is worth separating from the statement. On PDF page headed 12 (zero-based PDF page 11), the intersection count following (4) assumes that distinct semiprime moduli have independent residue choices, and uses their product for the joint density. They can share a prime. For example, for moduli 35 and 55, the two divisibility alternatives are \(n\equiv0\) or \(3n+1\equiv0\) modulo each. They must agree on the alternative modulo their common prime 5. There are two compatible joint classes modulo 385, not four independent classes modulo 1925. The actual density of these classes among all integers is \(2/385\ne4/1925\); restricting to odd n does not restore the independence. This invalidates that displayed intersection formula as a general count. It does **not** refute Theorem 14, whose conclusion for the compatible family follows from (3). We make no conclusion here about the reciprocal sum of *all* commuting solutions.

## 2. A derivative-weighted comparison on the original true-prime population

For a prime \(p>3\) put \(e(p)\in\{1,-1\}\) for its residue mod 6, \(D(p)=p-2e(p)\). This is the signed neighbour in the actual history, *not* Bradshaw's C. Extend \(F(p)=D(p)\) completely multiplicatively on positive integers prime to 6. A true terminal is exactly a prime p with D(p) prime, in which case F swaps it with its twin endpoint.

The ordinary derivative has the exact terminal/nonterminal gap at this same neighbour:
\[
 \delta(D(p))=1\quad(p\text{ terminal}),\qquad
 \delta(D(p))\ge 2\sqrt{D(p)}\quad(p\text{ nonterminal}).   \tag{4}
\]
Indeed, for an integer \(N>1\) with \(k=\Omega(N)\) actual prime factors counted with multiplicity, AM–GM applied to \(A(N)\) gives \(\delta(N)\ge kN^{1-1/k}\). The prime value is 1. On prime inputs \(F(\delta(p))=F(1)=1\), so the vanishing of the commutator \(\delta(F(p))-F(\delta(p))\) is exactly the true terminal test. We do not extend this particular commutator to arbitrary n, since δ(n) need not be prime to 6.

There is a sharper false-mass estimate than just summing (4). Fix \(\beta>0\) independently of X, write \(L=\log X\), and let
\[
 W_\beta(X)=\sum_{X<p\le2X}\delta(D(p))^{-\beta},
 \qquad T(X)=\#\{X<p\le2X:D(p)\text{ prime}\}.
\]
Then
\[
 0\le W_\beta(X)-T(X)\ll_\beta\frac{X^{1-\beta/2}}{L^3}.  \tag{5}
\]
For the composite sector with Ω≥3, the bound \(\delta(D(p))\ge3(X-2)^{2/3}\) gives \(O_\beta(X^{1-2\beta/3}/L)\). For Ω=2, take \(D(p)=qr\) with \(q\le r\) primes (including equality). Then \(q\le\sqrt{2X+2}\), \(r\asymp X/q\), \(\delta(D(p))=q+r\asymp X/q\). For each fixed q and choice of sign, the two actual prime conditions on r and \(qr\pm2\) are bounded by the ordinary two-form upper sieve:
\[
 \#\{r\asymp X/q:r,qr\pm2\text{ prime}\}\ll\frac{X}{qL^2}.
\]
This is uniform in these q: the r interval has length of order X/q, at least a constant times \(\sqrt X\); for every sieve prime ℓ not dividing 2q there are two distinct roots, with the exceptional local factor at q bounded by \((q-1)/(q-2)\le4/3\). All labels are ≥5 here; the condition at 2 is a fixed factor. One can use a small fixed power of the r-interval length as the sieve level, since the two forms on the counted interval exceed the prime sieve cutoff. No lower bound for simultaneous primality of these forms is invoked. The weighted sum is therefore at most
\[
 \frac{X^{1-\beta}}{L^2}
     \sum_{5\le q\le\sqrt{2X+2}\atop q\text{ prime}}q^{\beta-1}
 \ll_\beta \frac{X^{1-\beta/2}}{L^3}.
\]
The last estimate is the dyadic prime upper bound (or partial summation), at fixed β. The Ω≥3 error is smaller, which proves (5).

In particular a lower bound \(W_\beta(X)\gg X/L^A\) on infinitely many dyads, for fixed β and A, would force infinitely many true twins. The lower bound itself is **not** known here. The gain in (5) is two log powers over the immediate use of (4); it is not uniform as β tends to zero. On a false rough Chen cohort \(D(p)=qr\), \(q,r\ge X^\eta\), one has \(\delta(D(p))\ll X^{1-\eta}\). If such a cohort has \(\gg X/L^2\) members (e.g. on the infinite dyads from the previous rough Chen input under finite twins), its own false weight is \(\gg X^{1-\beta(1-\eta)}/L^2\). This lower still lies beneath (5), not on the true sector. The existence of a balanced near-square cohort at the upper scale of (5) has not been assumed.

## 3. Signed first passage: a genuine difference between terminal swap and an unsigned Pratt boundary

Use the notation and the external analytic comparison (2) in [Round 21, whole-first-passage.md](../round-21/whole-first-passage.md). Namely, \(K(p,q)=v_q(D(p))\log q/\log D(p)\), \(\nu_X\) is log-weighted prime input on \(X<p\le2X\), \(\pi_Y(q)=\log q/(q m_Y)\) for \(3<q\le Y\), \(m_Y=\sum_{3<q\le Y}\log q/q=\log Y+O(1)\). For bounded real u set \(S_u(Z)=\sum_{3<q\le Z}(\log q)u_q/q\). Uniformly for \(|u_q|\le1\) and \(g(s)=1\) or \(1/s\), that earlier comparison gives
\[
 \frac1X\sum_{X<p\le2X}\log p\,g(p/X)(Ku)(p)
 =\left(\int_1^2g(s)\,ds\right)\frac{S_u(X)}{\log X}
   +O_\eta((\log X)^{-b}),\quad b=1/2-\eta,               \tag{6}
\]
where \(0<\eta<1/2\). This section uses (6) exactly on the actual labelled prime set, not a fresh independent randomization of subsequent parents.

Stop the actual path at its first label ≤Y or at its first terminal above Y, and let \(\tau,Q\) be the stopping depth and label. For \(X\ge Y\ge5\) define the finite signed measure
\[
 \sigma_{X,Y}(q)=\mathbb E_{\nu_X}[(-1)^\tau 1_{Q=q}].
\]
Then, in the norm of integration against all tests of absolute value ≤1,
\[
 \left\|\sigma_{X,Y}
       +\left(\frac{\log Y}{\log X}\right)^2\pi_Y
 \right\|\ll_\eta(\log X)^{-b}.                           \tag{7}
\]
For an arbitrary such test f, let \(u_p=\mathbb E_p[(-1)^\tau f(Q)]\). Now \(u_p=-Ku(p)\) on every nonterminal p>Y, with \(u_p=f(p)\) on the stopped boundary. True terminal roots above Y cost only \(O(1/\log X)\) in (6), by the true twin upper sieve. Its second weighting therefore gives, with \(c=\log2,L=\log X\),
\[
 S_u(2X)=(1-c/L)S_u(X)+O_\eta(L^{-b}).                     \tag{8}
\]
On dyads \(X_j=2^jY\), \(L_j=\log X_j\), the coefficient telescopes exactly to \((L_0-c)/(L_j-c)\). The accumulated absolute error is
\[
 O_\eta\left(\frac{1}{L_j-c}
              \sum_{i<j}L_i^{1-b}\right)=O_\eta(L_j^{1-b}).
\]
On dividing by \(L_j\), one obtains
\[
 \frac{S_u(X_j)}{L_j}
 =\left(\frac{L_0}{L_j}\right)^2\int f\,d\pi_Y
     +O_\eta(L_j^{-b}).
\]
Here \(S_u(Y)=m_Y\int f\,d\pi_Y\); replacing \(m_Y/L_0\) by 1 and the exact denominator by \(L_j\) costs \(O(1/L_j)\), since \(L_j\ge L_0\). A final fraction of one dyad costs \(O(1/L_j)\) using the elementary harmonic prime bound. Using (6) with its first weighting and \(u=-Ku\) on the actual dyad now gives (7), uniformly in every f, including moving sets of labels. There is no omitted high-terminal boundary mass: such labels are included in the test space and their root effect was paid in (8).

Contrast this with the **unsigned** R21 stopping law whose main term is \(\pi_Y\), independent of X. The two parities of actual first passage consequently have laws with main terms
\[
 \frac{1-(\log Y/\log X)^2}{2}\pi_Y
 \quad\hbox{and}\quad
 \frac{1+(\log Y/\log X)^2}{2}\pi_Y
\]
for even and odd depth respectively, with errors \(O_\eta((\log Y)^{-b})\) from the combined unsigned and signed estimates. The squared ratio in (7) describes actual depth-parity damping, not an increase in the count of boundary states.

## 4. Arithmetic derivative as an oriented integer terminal readout

The same signed recurrence compares genuine **integer multiplicities** rather than just the stopped probability. Let \(U(n)=F^{2h}(n)\) for h large enough that the even history has stabilized on true terminal endpoints, and let \(E_t(n)=v_t(U(n))\). The pair swap gives \(E_t(F(n))=E_{t'}(n)\) if \(t'=t+2\) is the upper mate of the lower endpoint t (and conversely). The exact original normalized arithmetic derivative from §1 supplies
\[
 \begin{split}
 B(n)&= A(U(n))-A(U(F(n)))\\
     &=\sum_{t\text{ lower twin}}
           \underbrace{\frac{2}{t(t+2)}}_{\text{explicit atom weight}}
           (E_t(n)-E_{t+2}(n)),\\
 B(F(n))&=-B(n).                                           \tag{9}
 \end{split}
\]
Each sum for a given input is finite, even without finite twins. The full integer leaf count is \(O(\log n)\): each interior nonterminal occurrence has at least two children, each interior log-change has absolute value at most \(\log(25/23)\), and every literal leaf contributes at least \(\log5\). The usual telescoping then gives the bound. Stable orientation can swap a literal leaf to its mate but does not change its multiplicity count.

Thus \(u_p=B(p)/\log p\) is uniformly bounded and, on *all* prime rows including terminals, obeys
\[
 u_p=-\frac{\log D(p)}{\log p}(Ku)(p).
\]
In the dyad the factor differs from 1 by \(O(1/(X\log X))\). Apply (8) with any fixed baseline Y=5 and the same integrating factor argument (after a fixed scaling of the bounded test). It follows that
\[
 \frac{1}{\#\{X<p\le2X\}}\sum_{X<p\le2X} B(p)
       =O_\eta(L^{1/2+\eta}).                             \tag{10}
\]
For ordinary prime means note that weighting \(u_p\) by \(\log p\) recovers B(p) itself, and the mean of \(\log p\) in the dyad is \(L+O(1)\).

For a fixed actual pair \(t,t+2\) the same proof applies to the unweighted contrast \(E_t-E_{t+2}\). Their sum is the literal count of both terminals combined, so Round 21's count law gives ordinary dyadic means
\[
 \operatorname{mean}(E_t(p))=\operatorname{mean}(E_{t+2}(p))
       +O_\eta(L^{1/2+\eta}),\qquad
 \operatorname{mean}(E_t(p))=\tfrac12 c_{\{t,t+2\}}L
       +O_\eta(L^{1/2+\eta})
\]
with \(c_{\{t,t+2\}}>0\) the limiting count coefficient of their sum. Meanwhile
\[
 A(U(n))+A(U(F(n)))
   = \sum_{t\text{ lower twin}}
       \left(\frac1t+\frac1{t+2}\right)(E_t(n)+E_{t+2}(n)).
\]
This is a nonnegative symmetric leaf reward, with bounded weights and exact additive descent. Applying the plus-sign recurrence of Round 21 to its normalized count gives ordinary dyadic mean \(c_A L+O_\eta(L^{1/2+\eta})\) with \(c_A>0\), since any one existing pair contributes a positive coefficient by that round's theorem. All these statements concern the *same* true-prime roots and their original histories. None transfers the compatible semiprime equation (1) to the history.

## 5. What this comparison does not prove

(7) is a signed finite-cut law; (9)–(10) give a specific derivative comparison at the stable integer leaf boundary. Ordinary Pratt descent \(p\mapsto p-1\) has one endpoint and no nonzero anti-invariant swap line to measure. But merely adjoining a boundary swap does not force arbitrarily many such lines: on the complete rational-prime set use the actual Pratt rule for p≥5 and set 2↔3 as the unique terminal pair. Above any fixed Y≥3 the same one-step harmonic prime comparison as in R21's Pratt control yields (7) with the prime 2 included in \(\pi_Y\). This modified arithmetic example possesses exactly one two-cycle; it is **not** the all-p signed ±2 rule. It refutes only the inference from the parity-damping property and a boundary swap to infinitely many pairs.

For the actual neighbor rule, finite support is fully compatible with (10) and positive symmetric mass at existing terminal pairs. Indeed the deterministic contribution of all lower terminal labels \(t>Y\) to the contrast B(n) is bounded by \(O(\log n/Y^2)\), due to the explicit weights in (9), regardless of whether that terminal tail is empty or infinite. The error in (10) and even the positive first terms of the symmetric law do not yield a positive atom in this tail. A true lower exceeding the false ceiling (5), or an independently positive tail measurement specific to the exact gap-two relation, remains missing. The paper's commutation family is smaller still at the integer count scale of (3), and contains no prime inputs to its own commutation equation.
