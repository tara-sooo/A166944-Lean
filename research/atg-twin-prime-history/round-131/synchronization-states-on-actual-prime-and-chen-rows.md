# What an exact intermediate ordinary Collatz state can distinguish

Write \(T(n)=n/2\) for even \(n\) and \((3n+1)/2\) for odd \(n\). Let \(A_s(n)\) count the odd inputs in the first \(s\) steps and
\[
                          K_s(n)=(A_s(n),T^s n).
\]
This is an exact integer state, **not a bounded residue observation and not an invariant**. It retains the whole deterministic future and the total odd branch count up to that time. We distinguish three questions:
1. Can the two ends of the *same* true Chen pair be told apart by this state?
2. Can one tell a single true prime start from an ordinary integer start by observing this state?
3. How does the second answer change if the complete initial parity prefix is also disclosed?

We give genuine fixed-shift bounds for 1, and a mixing time of order \(\log\log x\), at each fixed accuracy, for 2 on RH. In 3 the worst disclosed prefix of length \(\ell\) changes the corresponding *additional* mixing time to order \(\ell+\log\log x\) on Dirichlet GRH. None of these proves a twin-prime lower, the Collatz conjecture, or a sharp cutoff constant.

Throughout \(I=(x,2x]\), \(L=\log x\). Endpoint sums on the original half slab follow after changing the parameter by a factor 2. We use [Petojević–Tamura v1, Theorem 13.19, (13.25)](https://arxiv.org/html/2611.39424v1) (for the standard map, attributed there to Leen): for the translation \(j\ne0\), at most a fraction \(C\sqrt{(1+\log(2+|j|))/(s+1)}\) of classes modulo \(2^s\) fail the same-time equal-odd-count merge certificate by \(s\). Such a merge implies equality of both entries of \(K_s\). We take this finite class bound as a paper-level external input. Use of the current state and arbitrary tests of its integer height in a supremum below is essential; simply invoking a theorem about a fixed orbit-invariant set would not prove these statements.

## 1. The two true endpoints already look the same long before primes look like generic integers

Let \(1\le s\le\frac14\log_2 x\). For any fixed \(\gamma>0\), all integers \(n,n+2\) in a dyad with both least prime factors \(>x^\gamma\) and \(K_s(n)\ne K_s(n+2)\) together number
\[
                            O_\gamma\!\left(\frac{x}{L^2\sqrt s}\right).       \tag{1}
\]
There are \(O(2^s/\sqrt{s})\) exceptional classes for the translation \(2\). On each such class the usual two-root Selberg upper is \(O_\gamma(x/(2^s L^2))\): the free interval has length at least \(x^{3/4}\); sieve both odd linear forms to a fixed power less than \(\min(\gamma,1/500)\), as in [R130 §1](../round-130/components-on-primes-with-a-rough-neighbor.md). Even starting classes have no hard-rough representatives here. Nothing relies on an individual prime-pair distribution estimate. In particular the failure relative to the *genuine* positive rough Chen prime-or-two-prime union is \(O_\gamma(1/\sqrt{s})\), by its classical total lower. One may let \(s\) grow arbitrarily slowly. There is no identical relative assertion for the unknown number of twin primes.

On the fixed R124 rough population both real endpoints satisfy a fixed power roughness condition; the unchanged paper weights \(|W'|,|W''|\) are \(\le C_\delta L\) there, since the number of possible distinct factors is bounded in terms of \(\delta>0\). On any subset and with any bounded further selection, the total **absolute** mass where the two states differ is \(O_\delta(H/\sqrt s)\), \(H=\Pi_2 x/L\). Thus replacing any bounded endpoint score \(g_x(K_s(n+2))\) by \(g_x(K_s(n))\) costs \(o(H)\) for \(s\to\infty\). This statement is uniform even if \(g_x\) reads the entire future from \(T^s n\). It is an endpoint comparison, **not** a claim the common score is independent of the signed weight.

At every time \(j\le s\), \(T^j(n)\ge n/2^j>1\) here. Therefore on an equal-state pair the first time of reaching 1 is identical, as is the total number of odd steps before that hit. If 1 is never reached, give both the common missing-value symbol. The same is true of the first hitting data for a common barrier below the least value permitted before \(s\): e.g. any predetermined subset of \([1,\frac12 x^{3/4}]\). No assumption that either hitting time is finite is needed. In contrast, the ordered **initial** two words need not agree; for example \(n\) and \(n+2\) are never congruent modulo 4.

## 2. An elementary lower bound for how long a sparse starting population remains recognizable

For a nonempty set \(E_x\) of initial integers in \(I\), let \(\mu_E^s\) be the distribution of \(K_s(n)\) when choosing \(n\) uniformly in \(E_x\); \(\mu_I^s\) is the corresponding ordinary distribution. Suppose \(|E_x|\le C x/U_x\), where \(U_x\to\infty\). We use the cases \(U_x=L\) (genuine primes) and \(U_x=L^2\) (genuine rough Chen prime-or-two-prime union). This entire section is unconditional.

Let \(0\le t_1<\cdots<t_k<s\) be the time indices where the odd branch was taken. Finite affine iteration gives
\[
       \frac{2^s T^s n}{3^k}=n+\sum_{i=1}^k \frac{2^{t_i}}{3^i}.             \tag{2}
\]
On a full set of residues modulo \(2^s\) the first \(s\) parities are uniformly distributed among binary words: induction on the length uses the odd slope left after dividing out \(2^s\) on a fixed prefix. For \(s\to\infty,\ 2^s=o(x)\), all but \(o(x)\) of the ordinary starts have \(|A_j(n)-j/2|\le s^{2/3}\) for *every* \(j\le s\), by the binomial Hoeffding bound and a union bound \(O(s e^{-c s^{1/3}})\) on full periods, plus \(O(2^s)\) from truncation. Given such a start, \(i=A_{t_i}+1\), so with \(\lambda=\log(2/\sqrt3)>0\) the correction in (2) is nonnegative and at most
\[
                  W_s=s\exp(\lambda s+(\log 3)s^{2/3}).
\]
For fixed state \((k,y)\), all these typical starts lie in an interval of length \(W_s\) ending at \(2^s y/3^k\). The image of \(E_x\) uses at most \(Cx/U_x\) states. Its ordinary probability is at most \(o(1)+O((1+W_s)/U_x)\). Taking that image as the distinguishing event proves
\[
 \|\mu_E^s-\mu_I^s\|_{\rm TV}\longrightarrow1
 \quad\text{if }\quad
     s\le(1-\varepsilon)\frac{\log U_x}{\lambda}
 \quad(\varepsilon>0\text{ fixed},\ 2^s=o(x)).                            \tag{3}
\]
A bounded \(s\) follows directly since a state has at most \(2^s\) preimages. No independence of primes, no conjectural dynamics and no information-theoretic asymptotics are used. The same proof works with ordinary odd starts as reference. This is an existence statement for a distinguishing event based on the image of the sparse population; it is not a fast classifier or a procedure for producing new primes.

In particular for genuine prime starts (3) applies to \((1-\varepsilon)\log\log x/\log(2/\sqrt3)\); for the unconditional genuine rough Chen union it applies with **twice** this time. The latter can coexist with (1): even when the rare population as a whole remains distinguishable from ordinary integers by its state, its two actual adjacent endpoints already have the same state on a relative \(1-o(1)\) fraction. Recognizing a population versus generic integers is not the same as separating the arithmetic types of its two adjacent members.

## 3. Upper bound and fixed-accuracy mixing time for true prime starts

Assume ordinary RH for this section. Let \(g=g_x\) be any indicator on state space. In the prime smoothing proof of [R130](../round-130/true-prime-sampling-of-ordinary-collatz-components.md), replace the invariant \(f(n)\) by \(g(K_s(n))\) and take \(h=\lceil L^8\rceil\). For a displacement \(1\le j\le h\), apply the finite coalescence input at time \(s\), and the one-root upper \(O(x/(2^s L))\) on each bad prime class, uniformly for \(s\le \frac14\log_2 x\). On good classes the two states are equal, although \(g(K_s(n))\) need not be invariant under \(T\). The cost of moving the prime score to its backward average is at most \(O(x\sqrt{\log(2h)/(s+1)})\) in prime-log units. The short-interval true-prime variance on RH replaces its averaged prime load by the ordinary uniform load at normalized cost \(O(L^2/\sqrt h+h L/x)\). The constants do not depend on \(g\). Dividing by the total prime mass and removing the log weights (which vary by \(O(1/L)\) relatively on a dyad) gives
\[
        \|\mu_{\rm prime}^s-\mu_I^s\|_{\rm TV}
         \ll \sqrt{\frac{\log(2L)}{s+1}} + L^{-1},
                  \qquad 1\le s\le \tfrac14\log_2 x .                       \tag{4}
\]
Here the mean prime normalization can also be obtained by \(g=1\) in the same estimate with zero translation loss. This does not assume the Collatz conjecture.

The law evolves by a *common deterministic map* \((k,y)\mapsto(k+1_{y\ {\rm odd}},T(y))\), so this total variation cannot increase with \(s\). For a fixed desired distance \(0<\epsilon<1\), let \(t_\epsilon(x)\) be the first time the distance is at most \(\epsilon\). Equations (3) and (4) imply
\[
             t_\epsilon(x)=\Theta_\epsilon(\log\log x),\qquad
             \liminf_{x\to\infty}\frac{t_\epsilon(x)}{\log\log x}
                     \ge \frac1{\log(2/\sqrt3)} .
\]
There is no matching leading constant in (4). We have **not** shown a sharp transition at the lower-bound constant. There is no corresponding upper bound on the full state law of the genuine hard Chen family supplied by (4).

## 4. Revealing an entire growing binary prefix

For \(\ell\ge1,\ q=2^\ell,\ c\) any odd reduced class, compare true primes and ordinary integers **both conditioned on** \(n\equiv c\bmod q\). This reveals the identical full initial \(\ell\)-step parity word, with \(a=A_\ell(c)\) odd-branch steps. Assume \(\ell=o(L)\); in particular the increasing-conductor use below is on Dirichlet GRH, not ordinary RH alone. Write \(v=s-\ell\ge1,\ s\le\frac14\log_2 x\).

For \(p\) and \(p-qj\) in this class, after time \(\ell\) their values differ by \(3^a j\). As \(p=c+qu\) moves across the class the \(\ell\)-th iterate is \(y_c+3^a u\), a bijection on residues modulo \(2^v\). The bad fraction among extensions of this *particular* prefix is therefore at most \(O(\sqrt{(1+a+\log(2j))/(v+1)})\). Each full bad class contains \(O(x/(2^s L))\) genuine prime starts. Thus in prime-log units the cost in that prefix of averaging over \(1\le j\le h\) is \(\ll (x/q)\sqrt{(1+a+\log(2h))/(v+1)}\). It would not suffice simply to multiply the unconditional exceptional fraction by \(q\).

Take \(h=\lceil q^4 L^{12}\rceil\) and \(H'=qh=x^{o(1)}<\sqrt x\). With \(g(K_s(n))\) arbitrary, translate \(p\) by \(qj\), so the ordinary starting class is preserved. For each interior \(n\equiv c(q)\) the new prime load is \(\vartheta(n+H';q,c)-\vartheta(n;q,c)\) with expected value \(H'/\varphi(q)\), divided by \(h\). The absolute variance bound of [R130 §2](../round-130/components-on-primes-with-a-rough-neighbor.md) also holds for powers of 2: its proof uses the character formula for every conductor (primes dividing the modulus only change imprimitive Euler factors); if \(q\le x^{o(1)}\) its log costs remain absolute. Before Cauchy it bounds the mean square over all \(n\) by \(O(xH'L^4)+O((H'L)^2)\). Cauchy restricted to the \(O(x/q)\) starts in the chosen class gives a first moment \(O(x\sqrt h\,L^2 + x^{1/2}q^{1/2}hL)\). The relative load error after averaging and normalizing is \(O(qL^2/\sqrt h + q^{3/2}L/\sqrt x)\). A safe endpoint relative bound \(O(q^2hL/x)\) covers both incomplete dyadic strips. The reference term is exactly the conditional ordinary mean up to rounding \(O(q/x)\). For \(g=1\) the translation cost is zero, giving the correct normalization for the actual prime set and ensuring nonemptiness. After again removing log weights,
\[
 \|\mu_{{\rm prime},c}^s-\mu_{I,c}^s\|_{\rm TV}
       \ll \sqrt{\frac{1+\ell+\log(2L)}{v+1}}+o(1)                       \tag{5}
\]
uniformly in the reduced class and \(\ell=o(L)\) along the chosen scales.

For the converse, uniform extensions after the deterministic prefix give the same suffix concentration as in §2, with \(v\) in place of \(s\) and exceptional conditional fraction \(O(v e^{-c_1v^{1/3}}+2^s/x)\). Each full state fixes the suffix branch total, and the regular values \(T^\ell(n)\) in its preimage now lie in an interval of length \(W_v\) **in the one progression \(y_c\bmod 3^a\)**. Hence at most \(1+W_v/3^a\) ordinary typical representatives of a fixed state occur in the prefix. Uniform Brun–Titchmarsh gives \(O(x/(qL))\) true primes there. For \(v\to\infty\), the ordinary conditional mass of the prime image tends to zero whenever
\[
               \lambda v\le(1-\varepsilon)(\log L+a\log 3)
                       \quad(\varepsilon>0).
\]
For bounded \(v\), use the direct \(2^v\) preimage bound in the prefix. Thus (conditional on nonempty prime population for the lower statement) the TV tends to 1 in this range. The lower count upper is unconditional, and nonemptiness throughout the indicated \(q=x^{o(1)}\) range follows on the same Dirichlet GRH. For the maximally odd prefix \(c=-1\bmod 2^\ell\), all of its first \(\ell\) branches are odd because \(T(2^u w-1)=3\,2^{u-1}w-1\). Hence \(a=\ell\). By (5), the lower bound, and deterministic contraction of total variation,
\[
 \max_{c\text{ odd mod }2^\ell}
       \min\{v\ge0:\|\mu_{{\rm prime},c}^{\ell+v}
                          -\mu_{I,c}^{\ell+v}\|_{\rm TV}\le\epsilon\}
                  =\Theta_\epsilon(\ell+\log\log x).
\]
The estimate applies uniformly to the stated sublinear prefixes; for \(\ell=0\) use §3. No asymptotic density of ordinary components and no claim about a hard two-prime gate is needed.

**Why the two conclusions differ.** The true-shift comparison (1) concerns a single adjacent pair and pays only the one fixed translation, at absolute natural scale for any diverging horizon. The discrimination/mixing result (3)–(5) concerns the whole exact state on two different sampling populations and must cover enough inverse images or smooth an entire range of translations. Neither operation evaluates the remaining signed comparison \(R-Q_{AA}\) on its physical support.
