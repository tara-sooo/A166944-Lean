# Long intervals in the actual mixed destination/terminal sequence

Use exactly [R128's mixed predicate](../round-128/mixed-predicate-periods.md). On positive integers put
\[
B(m)=1_{\text{ordinary Collatz reaches }1},\quad
D(m)=1_{\exists t\in\mathcal L,\ t\mid m+1},\qquad S(m)=B(m)D(m),
\]
where \(\mathcal L=\{t>3:t,t+2\ {\rm prime}\}\) (thus \(t=5\bmod6\)). Write \(C\) for the ordinary Collatz conjecture and \(I\) for infinitude of twins. The dimension-two upper sieve gives \(\pi_{\mathcal L}(x)\ll x/\log^2x\); in particular \(\sum_{t\in\mathcal L}1/t<\infty\). Set
\[
 d=\prod_{t\in\mathcal L}(1-1/t)>0,\qquad \theta=1-d\in[1/5,1).
\]
Neither constant is a numerical estimate of the unknown infinite set. The ordinary natural density of \(D\) is \(\theta\): for \(t\le Y\) this is CRT, and the remaining divisors of \(m+1\) for \(m\le X\) cover at most \(X\sum_{t>Y}1/t+O(\pi_{\mathcal L}(X+1))\) sites.

## 1. Two different extremal densities in the same word

For a set indicator \(s\), let \(d^*(s)\), \(d_*(s)\) be its upper and lower Banach densities: respectively the limiting supremum and infimum of its average over the location of an interval of length \(k\), as \(k\to\infty\). Supremum is taken over every positive-integer location (not prefix sampling); one can equally request starts arbitrarily far in our conclusions. The limits exist by sub/superadditivity. Then
\[
\begin{array}{ll}
d_*(S)=\theta\quad(C\ {\rm true}), & d_*(S)=0\quad(C\ {\rm false}),\\
d^*(S)=1\quad(I\ {\rm true}),&d^*(S)=\theta\quad(I\ {\rm false}).
\end{array}                                                        \tag{1}
\]

We use a specific paper-level local input: the [R86 affine joining lemma, §1](../round-86/affine-confluence-classification-and-dense-inverse-basins.md), just for slope one and finitely many integer translates. For each fixed \(i\), almost every 2-adic \(m\) has a finite pair of **identically equal affine** Collatz iterates of \(m,m+i\). Intersect these probability-one events for \(0\le i<k\). Some point of the intersection and its finitely many parity words therefore provide a *single binary residue class* on which all corresponding positive integer orbits merge. This use of finite valid identities on the entire class, not Haar measure alone applied to the ordinary integers, is essential. For any additional mutually compatible odd congruences, intersect the class with them. By [Kenneth M. Monks, Theorem 1.1](https://monks.scranton.edu/content/pubs/SufficiencyRev4.pdf#page=2), every tail of the resulting progression has a member in the merging component of any prescribed positive seed. Thus one can choose all \(k\) starts in the component of 1; and, **if** a nonconverging seed exists, all \(k\) in its component as well. No statement about primes in a Collatz component is used.

If \(C\) then \(S=D\). Every sufficiently long interval contains, uniformly in its location, at least the fraction \(\theta_Y-o_{k\to\infty}(1)\) covered by the finitely many \(t\le Y\), with \(\theta_Y=1-\prod_{t\le Y}(1-1/t)\). Let \(Y\to\infty\). The natural density gives the opposite inequality for the lower Banach density: otherwise all long blocks, and hence the prefix, would have mean strictly above \(\theta\). If \(C\) is false, the common-component progression constructed above gives arbitrarily long all-zero blocks.

If \(I\) is false the factor mask \(D\) is periodic with density \(\theta\), so all sufficiently long blocks have \(S\)-density at most \(\theta+o(1)\). On the arbitrarily long all-convergent blocks constructed above one has \(S=D\), so this is sharp. If \(I\) holds, for \(0\le i<k\) choose distinct actual labels \(t_i\), impose \(m+i+1=0\bmod t_i\) and then use the common-component binary progression and Monks with the seed 1. This produces arbitrarily late all-one blocks of length \(k\). It uses the supply of the \(t_i\), not a method of obtaining it.

In particular **all-one blocks of unbounded length are equivalent to \(I\)**. A strictly positive gap \(d^*(S)-d_*(S)\) is equivalent to \(\neg C\lor I\), i.e. to the truth of \(C\Rightarrow I\) in the standard integers. If positive, the gap is at least \(\min(d,1/5)>0\). But a gain caused solely by the *lower* density falling to zero is compatible with finitely many twins. Only an *upper* excess above \(\theta\) forces new terminal labels. No such gain is proved here.

## 2. An absolute price for an upper excess at finite height

Uniformly in the location \(N\ge1\), the number of sites in \(N\le m<N+k\) for which some \(t\in\mathcal L,\ t\le k\) divides \(m+1\) is
\[
                         \theta k+o(k).                              \tag{2}
\]
Indeed the contribution of \(t\le Y\) is uniformly \(\theta_Y k+O_Y(1)\). The number of additional sites is at most \(k\sum_{t>Y}1/t+\pi_{\mathcal L}(k)\). First take \(k\to\infty\), then \(Y\to\infty\). Distinct locations of the interval make no change to these bounds.

Every site with \(S=1\) not accounted for by (2) has a true terminal divisor \(t>k\), and a single such divisor cannot cover two of these sites. Consequently the number of **distinct** true labels \(k<t\le N+k\) found on that interval is at least
\[
             \big[\sum_{j=0}^{k-1}S(N+j)-(\theta+o(1))k\big]_+.      \tag{3}
\]
The \(o(1)\) depends on \(k\) only. For example, witnesses exceeding \(\theta+\eta\) for some fixed \(\eta>0\), with \(N+k\le C_0 k^A\) on unbounded lengths, would force \(\pi_{\mathcal L}(X)\gg_{\eta,C_0,A}X^{1/A}\) at the corresponding heights \(X=N+k\). This is strictly less demanding than finding all-one blocks if one looks just at the interval mean. [The uniform arithmetic obstruction](terminal-divisor-short-intervals.md) excludes constant-fraction upward gains at \(k\ge X^{1/3+\epsilon}\), whether or not \(C,I\) hold. Thus if such polynomial-height witnesses exist one must have \(A\ge3\); no converse or optimality of 3 is claimed.

## 3. A sharp five-symbol test that does not use R86, [F], [U] or [D]

The word 00000 never occurs in \(S\) if \(C\) is true: among any five consecutive \(m+1\), one is divisible by the known true label 5. If \(C\) fails, choose a nonconverging component. With the usual shortcut \(T\), the five affine starts have the exact identity
\[
           T^8(256j+98+i)=27j+11\qquad (j\ge0,\;0\le i<5).          \tag{4}
\]
Indeed at \(j=0\) each first eight steps has three odd steps and endpoint 11; the 8-bit parity cylinder lifts them all identically. [The Lean kernel](FiveStarts.lean) checks the complete infinite-in-\(j\) affine identity and its consequence for any exact invariant. Monks supplies arbitrarily large \(256j+98\) in the nonconverging component; hence (4) gives arbitrarily late five-zero words. There is no need to decide nonconvergence of an individual sampled orbit.

This length is sharp. For \(1\le k\le4\) the set of \(m\) with *none* of the \(k\) successive values \(m+i+1\) having any terminal divisor has density \(\prod_{t\in\mathcal L}(1-k/t)>0\), since every \(t\ge5\). Finite CRT and the same tail bound as above prove the formula. Such a block is all zero irrespective of Collatz; this is a positive lower density for that word in \(S\), not necessarily its complete density.

We have therefore recovered the two **individual** truths by two different tests of the very same sequence: \(C\) is absence of a five-zero word; \(I\) is the existence of arbitrarily long one-words. The implication from the former to the latter is not a general combinatorial principle (periodic 10000 is an immediate counterexample), and it is not established for \(S\). Ordinary asymptotics, the 2-adic confluence input, prime counting, and Monks are paper inputs; no conjecture is declared Lean-verified.
