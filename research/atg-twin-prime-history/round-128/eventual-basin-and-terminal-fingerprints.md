# Eventual Collatz outcomes versus actual terminal-divisibility queries

This is about the two **particular** structures of [R125](../round-125/README.md). It does not replace the Collatz basin by a generic oracle or the terminal labels by random primes. We prove a restriction for bounded-access tests, not noninterpretability in the full structures and not an implication between the conjectures.

## 1. The observation

Write $T(2n)=n$, $T(2n+1)=3n+2$ for the shortcut. Take **any** exact binary invariant $f$ on the positive integers: $f(Tn)=f(n)$. The main instance is the actual eventual basin $B(n)=1$ if the ordinary orbit reaches 1, zero otherwise. Let $\mathcal L$ consist of the actual small endpoints $t>3$ of twin primes; equivalently $t,t+2$ are prime and $t=5\bmod 6$. The R125 terminal-divisibility relation is exactly $V(m,t)=[t\in\mathcal L,\ t\mid m]$.

At height $X$ choose $n$ uniformly in $[1,X]$. Write $L=\log X,\ H_0=\log L$ and $\kappa=\tfrac12\log_3 2$. Fix $\epsilon\in(0,\kappa)$ and a constant $C\ge1$. A test is allowed:

* the residue of $n$ modulo any $q_0=q_0(X)\le L^{\kappa-\epsilon}$;
* at each of $k_X=o(\log H_0)$ rounds, a choice of an integer affine form $a n+b$, $0<|a|\le C,\ |b|\le CX$. Choices may depend on $X$, the initial residue, all previous replies, and arbitrary data independent of the sampled $n$;
* an oracle reply which gives the **whole set of true labels** $t\in\mathcal L$ dividing $|a n+b|$, not just one divisibility bit. Zero forms at the chosen input may have a distinguished reply. At the end take any score $G_X$ of absolute value at most one computed solely from these inputs.

Then uniformly over these tests (with the displayed bounds)
$$
 \mathbf E_X[f(n)G_X(n)]-\mathbf E_X f\,\mathbf E_X G_X=o(1).       \tag{1}
$$
No density of $B$ is presumed to exist. Infinitely many terminal labels would not bypass the theorem. The mean is over **all integers in the prefix**, not just primes or the hard-rough Chen cohort.

## 2. Proof

[Round 125, repair §2–3](../round-125/repair.md) proves the two-clock upper $N_t(X)\ll X/\sqrt{\log X}$ for $t=\lfloor\tfrac12\log_2 X\rfloor$. Run the defect transfer there with exponent $b=1/2$: the fixed positive-slope affine paths of paper input [F] give $O(X/L^{1/2})$ for the two local discrepancies in its equation (4). Its iteration with $J=\lfloor(\log_3 L)/2\rfloor$ gives
$$
 D_f(X):=\#\{1\le n\le X:f(n)\ne f(n+1)\}\ll X/L^\kappa .       \tag{2}
$$
The summability condition $b>\log_2 3$, which would imply much more, is **not** used. This step relies on the stated external finite-path result [F] and the earlier density-one estimates; it does not require input [U]. All asymptotic ingredients are paper-level.

If $g$ is any function of $n\bmod Q$ with $|g|\le1$, divide the prefix into consecutive blocks of length $Q$. In a block with no adjacent change, $f$ is constant and the average of $g$ is its average on the complete residue set. At most $D_f(X)$ whole blocks fail, while the final incomplete block contributes at most $O(Q/X)$ to a normalized mean. Therefore
$$
 |\mathbf E_X(fg)-\mathbf E_X f\,\mathbf E_X g|
 \ll Q(D_f(X)+1)/X .                                               \tag{3}
$$
Uniformity in $g$ is essential here.

The elementary dimension-two upper sieve gives
$\pi_{\mathcal L}(u)\ll u/\log^2u$, unconditionally. Partial summation hence gives
$$
 \sum_{\substack{t\in\mathcal L\\t>Y}}1/t\ll 1/\log Y,\qquad
 \sum_{\substack{t\in\mathcal L\\t\le Y}}\log t\ll Y/\log Y.       \tag{4}
$$
Take $Y=H_0$ and retain exactly the labels $t\le Y$ and those dividing $q_0$. Put $Q=\operatorname{lcm}(q_0,\prod_{t\in\mathcal L,\ t\le Y}t)$. This is $L^{\kappa-\epsilon+o(1)}$ at most. An algorithm receiving only these truncated replies (ordinary congruence answers on zero too) has a transcript depending only on $n\bmod Q$. A zero at a true query will be treated as exceptional, so no extra zero-equality oracle is needed.

For every class $c\bmod Q$ and a given stage $j$, the form in the truncated transcript is now fixed. A discrepancy on an input whose earlier transcripts agree requires either an exact zero or a missed $t>Y$ dividing the form. The zero occurs at most once per class, as $a\ne0$. For all large $X$, a missed $t$ exceeds $C$ and does not divide $Q$, so there is at most one class modulo $Qt$ and at most $X/(Qt)+1$ candidate inputs in the class. The absolute form is $\le2CX$ on our interval. Summing over the $Q$ classes bounds the failure probability at this stage by
$$
 O\left(\frac1{\log H_0}
       +\frac{Q\,\pi_{\mathcal L}(2CX)}X+\frac QX\right)
 \ll \frac1{\log H_0}+O_C(L^{\kappa-\epsilon+o(1)-2}).
$$
This is a first-disagreement estimate, so only $k_X$ times this quantity is lost, not the number of branching transcripts. Apply (3) to the bounded truncated output, and the elementary total-variation bound to pass to the true one. This proves (1). Randomization independent of $n$ can be conditioned upon.

## 3. What the result says and what it leaves open

For a binary predictor $G_X$ with mean $a_X$ and $b_X=\mathbf E_X f$, (1) implies actual error $b_X(1-a_X)+(1-b_X)a_X+o(1)\ge\min(b_X,1-b_X)-o(1)$. If $f$ is nonconstant, R125's additional paper input [U] gives both color classes positive upper density. Hence the error cannot vanish on all large prefixes: otherwise $\min(b_X,1-b_X)\to0$; since $|b_{X+1}-b_X|\le1/(X+1)$, the means would converge to one endpoint, contrary to those two upper densities. This argument does not promise a fixed advantage on every dyadic slab or resolve whether the actual $B$ is nonconstant.

In particular, checking *all* terminal divisors of a few nearby affine values cannot act as a density-level readout of a nontrivial Collatz destination. Bounded shifts, a few fixed congruences, and a short adaptive list of such queries are covered at once. This differs from the [prime-root theorem](prime-root-joint-tribunal-and-repair-patterns.md) about finite orbit comparisons and prescribed actual terminals, and from R126's finite-clock tests: here the Collatz label is the **eventual** one and all terminal divisors are visible.

A quantifier ranging over unrelated code integers or over an unbounded sequence of residues is not among these tests. R125's multiplication code in the infinite-label case uses precisely such auxiliary integers; it is not contradicted by (1). Nor does (1) assert relative accuracy on a population of size $X/L^2$: an $o(X)$ error is not enough. An implication for the two conjectures must either produce such genuinely nonlocal structure or use an estimate adapted to the actual rare population, not merely rename an unweighted independence statement.
