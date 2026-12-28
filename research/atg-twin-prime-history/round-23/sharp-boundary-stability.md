# A sharp stability threshold for approximate harmonic functions, and an actual Collatz control

This is a consequence of the [actual stopped prime clock](poisson-renewal-and-full-itineraries.md), not an independent argument for a new twin pair. The deterministic Collatz construction and the optional-stopping inequality below do not require either conjecture or the external prime-correlation theorem.

## 1. What it takes for a local defect to disappear globally

Let \(K\) be a Markov kernel, \(E\) a stopping set, and \(\tau\) its first entrance time (zero if the start is in \(E\)). For real functions with \(|F|\le1\) put \(\epsilon=\sup_{x\notin E}|F(x)-(KF)(x)|\). If \(\tau<\infty\) almost surely from the chosen starting law, its actual boundary extension is \(H_F(x)=\mathbb E_x F(X_\tau)\). For every integer \(T\ge0\),
\[
 |F(x)-H_F(x)|\le \epsilon\,\mathbb E_x[\tau\wedge T]+2\,\mathbb P_x(\tau>T).
 \tag{1}
\]
If \(F=0\) on \(E\), the factor 2 improves to 1. Indeed telescope the conditional one-step differences up to \(\tau\wedge T\); after \(T\) both functions are bounded and the discrepancy vanishes when \(\tau\le T\). In the zero-boundary case the bound \(|F(x)|\le\epsilon\,\mathbb E_x[\tau\wedge T]+\mathbb P_x(\tau>T)\) does not assume eventual absorption. More generally the first term can be replaced by the expected sum of the *actual absolute defects along that stopped path*. Conversely, a large collection of directions with small one-step defects gives no bound on that cumulative quantity without a time estimate.

For use as a new-endpoint test, if \(F=0\) merely on a specified finite set \(S\subset E\), then
\[
 \mathbb E_{\nu_X}|F(p)|\le
 \epsilon T+\mathbb P_{\nu_X}(\tau>T)+\mathbb P_{\nu_X}(X_\tau\in E\setminus S).
 \tag{2}
\]
This follows immediately by stopping, with unit payoff on the unaccounted labels. For the true prime kernel take \(T=\lceil2\log\log X\rceil\). An independent positive lower bound for the left side exceeding the first two terms forces mass outside \(S\). The positive surplus may depend on \(S\): a probability on a countable set has no uniform positive tail over all finite subsets. Formula (2) does **not** supply such a test. Time windows alone yield exactly the zero-boundary examples below.

## 2. Exact asymptotic modulus on ordinary prime roots

Use the actual prime kernel and its genuine first terminal as in the other notes. Set \(H=\log\log X\) and let \(\nu_X\) give prime \(X<p\le2X\) mass proportional to \(\log p\). For a prescribed \(\epsilon_X\ge0\), define
\[
 {\cal B}_X(\epsilon_X)
 =\sup\left\{\mathbb E_{\nu_X}|F(p)|:
 |F|\le1,\quad F|_E=0,\quad
 \sup_{p\notin E}|F(p)-(KF)(p)|\le\epsilon_X\right\}.
\]
Functions may depend on \(X\), but their zero boundary and their defect bound hold on **the entire original graph**.

If \(H\epsilon_X\to c\in[0,\infty]\), then
\[
 \boxed{\displaystyle {\cal B}_X(\epsilon_X)\longrightarrow\min(1,c).}
 \tag{3}
\]
The only analytic input for (3) is \(\tau/H\to1\) in probability for the pooled actual roots, implied by the joint renewal law in this round (external Hughes theorem as there). For the upper bound use (1) with \(T=\lceil(1+\delta)H\rceil\), then let \(X\to\infty\) before \(\delta\downarrow0\); the trivial bound is 1. For the lower bound set \(F(p)=\mathbb E_p\min(1,\epsilon_X\tau)\). At a nonterminal its recurrence uses time \(1+\tau_q\); the truncated ramp changes by at most \(\epsilon_X\) under time translation by one. It vanishes exactly at every terminal. Its pooled mean tends to \(\min(1,c)\) by boundedness and concentration, including \(c=0,\infty\). The [individual joint law](individual-root-joint-poisson.md) gives the same plateau value in probability for this ramp at individual true primes. No assumption on how many terminals exist is used.

Thus a one-step error \(o(1/\log\log X)\) suffices to control the true boundary on ordinary prime roots in mean, but at \(1/\log\log X\) one bounded function vanishing on that boundary already attains limiting mean 1. The [many-mode construction](moving-marks-and-zero-boundary-modes.md) concerns a *different*, much thinner population and can have large simultaneous rank. No uniform bound for a rare marked population follows by dividing the bulk error by an arbitrarily small density.

## 3. The same obstruction on actually returning Collatz orbits

On positive odd integers let \(S(x)=(3x+1)/2^{v_2(3x+1)}\). The following is unconditional and makes no claims about nonreturning inputs. Start with \(y=1\), and thereafter take \(y\) odd and not divisible by 3. Choose arbitrarily large exponents \(a\) satisfying \(2^a y\equiv1\pmod3\) and \(2^a y\not\equiv1\pmod9\). Such exponents exist: the parity is fixed by mod 3, and of the three resulting classes modulo 6 exactly one gives 1 modulo 9. Then \(x=(2^a y-1)/3\) is odd, \(x>y\), \(3\nmid x\), and \(S(x)=y\). Iteration builds a strictly increasing backward path in the actual basin of 1. Its point at depth \(d\) has first hitting time exactly \(d\).

Let \(\tau_1\) be time to 1 and put it equal to \(\infty\) if the point never reaches 1. For arbitrary \(m,W\) take \(m\) disjoint time tents valued in \([0,1]\), slope at most \(1/W\), value 1 at selected distinct positive integer depths, and value 0 both at time 0 and at infinity. Their lifts \(F_i(x)=f_i(\tau_1(x))\) satisfy \(\sup_x|F_i(x)-F_i(S(x))|\le1/W\) and vanish on every periodic orbit (on the fixed point 1, or throughout a disjoint cycle). Yet the matrix of these values on the \(m\) selected actual backward-path inputs is the identity. This does not require any assertion that there are other periodic orbits or divergent inputs. It shows why high rank plus an arbitrarily small single-step error, by itself, cannot determine the dimension of the genuine invariant space for either problem.

The positive estimate (1) applies to a Collatz first passage only under the time or tail information actually available for the chosen target. An almost-all first passage to a growing bound is not a proof of first passage to 1, and the special backward inputs above are not a typical-root assertion.
