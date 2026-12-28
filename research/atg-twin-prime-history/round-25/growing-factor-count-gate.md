# Large moduli of factor counts at subpower derivative temperatures

Continue the notation of [Round 24](../round-24/derivative-subpower-and-critical-window.md) and the fixed-order gate in [higher-root-derivative-signed-window.md](higher-root-derivative-signed-window.md). Thus \(p\) is an actual prime in \((X,2X]\), \(n=p+2\), \(L=\log X,\ H=\log L\), \(E_X\) includes the weight \((\log p)/X\), and \(g_z(n)=\exp(-z\sum_{q}v_q(n)/q)\).

We now allow the integer parameter \(k=k(X)\to\infty\), \(k=o(L/H)\). Fix \(B>0\) and put
\[
 z=X^{1/k}(2BH+2k)/k,\quad m=k-1,\quad \omega=e^{2\pi i/m},
 \quad S_r=E_X[g_z(n)\omega^{r\Omega(n)}].
\]
The order of magnitude of the parameter is \(\log z\sim L/k\), in the subpower range. In particular \(z>L^C\) and \(z<X^\epsilon\) eventually for every fixed \(C,\epsilon>0\). All results below except the last comparison use classical prime distribution and sieving.

## 1. Positive actual supply and a projector with arbitrary log-power false error

The unsigned asymptotic of R24 gives exactly the same actual inputs
\[
 S_0\sim (2e^{-\gamma}C_2) k/L.                                      \tag{1}
\]
For every composite selected by \(\Omega(n)\equiv1\pmod m\), its multiplicity is at least \(k\). The elementary arithmetic-geometric mean bound \(A(n)\ge\Omega(n)n^{-1/\Omega(n)}\), monotone in the multiplicity for \(n>1\), gives
\[
 z A(n)\ \ge (2BH+2k)(2+2/X)^{-1/k}\ \ge BH.
\]
Thus, using the prime number theorem for the total mass,
\[
 \frac1m\sum_{r=0}^{m-1}\omega^{-r}S_r
 = E_X[g_z(n)1_{\Omega(n)\equiv1\ (m)}]
 = T_X+O_B(L^{-B}+z T_X/X).                                       \tag{2}
\]
The term \(zT_X/X\) is the attenuation on genuine twin rows, where \(A(n)=1/n\) and \(T_X\ll L^{-1}\). This separates the positive unsigned supply and the false bound without needing a square-root temperature. It would suffice to get an independent lower at scale \(1/L\), or any power of \(1/L\) larger than the false error in (2). It is not claimed that the moving phases have equal mean.

In fact uniform cancellation of all nonzero modes is false. Let \(\mathbb P_z\) be the actual distribution of \(p\) weighted by \(g_z(p+2)\log p\) and normalized by its sum. For every fixed \(s>1\),
\[
 \mathbb E_z s^{\Omega(n)}\ll_s k^{s+1},\quad
 \mathbb E_z\Omega(n)\ll\log k,\quad
 S_r/S_0\longrightarrow 1
 \text{ if } |r|\log k/k\longrightarrow0.                           \tag{3}
\]
Here indices \(r\) near zero are represented by signed integers.

For the moment bound set \(y=z/L^2\). If \(P^-(n)\le y\), the weight is at most \(e^{-L^2}\), which dominates \(s^{\Omega(n)}\le(3X)^{\log s/\log2}\). Otherwise peel off the largest prime factor \(q\) of \(n=a q\), so \(q>y\), and for each fixed \(a\) count \(q, a q-2\) both prime. Since \(X/a\gg y\), a fixed-power two-form upper sieve has a logarithm \(\gg L/k\) and gives \(O(X k^2 F(a)/(aL^2))\) actual roots, with \(F(a)=\prod_{\ell\mid a,\ell>2}(1+C/\ell)\). Here \(F(a)\ll1\) uniformly since all factors exceed \(y=X^{1/k+o(1/k)}\) in logarithmic scale and their number is \(O(k)\); \(y\) exceeds every fixed log power. By the geometric Euler product,
\[
 \sum_{a:\, P^-(a)>y,\ a\le 3X}\frac{s^{\Omega(a)}}{a}
 \le\prod_{y<q\le3X}(1-s/q)^{-1}\ll_s k^s.
\]
Restoring the log weight gives \(E_X[g_z s^{\Omega}]\ll_s k^{s+2}/L\). Divide by (1), use Jensen for the first moment and \(|e^{iv}-1|\le|v|\) to get (3). In particular the inequality in (2), not a blanket vanishing assertion for the individual \(S_r\), is the actual missing comparison.

## 2. A full joint low-factor law for this same positive sample

In fact its small-prime occurrence pattern is accessible in total variation. Put
\[
 u=(\log k)^4,\quad t=X^{1/u},\quad M=\lceil(\log k)^2\rceil.
\]
Let \(\mathcal S(p)=\{q:\ z<q\le t,\ q\mid p+2\}\) on the actual weighted sample. Its law under \(\mathbb P_z\) is \(o(1)\) in total variation from the independent Bernoulli subset of the actual primes in this interval with inclusion probabilities \(1/(q-1)\). This is a statement about the *whole* finite subset, not merely its fixed marginals.

First work on the hard \(z\)-rough actual sample. Put \(V(v)=\prod_{2<q\le v}(1-1/(q-1))\). Its total log weight is \((1+o(1))XV(z)\) by the fundamental lemma and Bombieri–Vinogradov, as in R24. For an exact included set \(S\) of size at most \(M\) let \(d=\prod_{q\in S}q\). Then \(d\le X^{M/u}=X^{o(1)}\). Prescribe \(p\equiv-2\bmod d\) and sieve out all other odd primes at most \(t\) from \(p+2\). At sieve level \(D=X^{0.4}\) the remaining density for primes not dividing \(d\) is \(1/(q-1)\). The fundamental lemma, with \(s=\log D/\log t=0.4u\to\infty\), gives upper and lower main terms with uniform relative error \(o(1)\):
\[
 \frac{X}{\varphi(d)}
       \prod_{\substack{2<q\le t\\q\nmid d}}(1-1/(q-1)).
                                                                    \tag{4}
\]
The uniformity in \(d\) follows from the ordinary dimension-one product bound: deleting primes from the sieving set only improves that upper density bound. The sieve terms besides the main term are remainders in the single reduced class \(-2\bmod de\) for \(e\le D,\ (d,e)=1\).

Here all configurations can genuinely be summed: each modulus \(de\le X^{0.45}\) eventually occurs at most \(\tau(de)\) times, since every \(d\) is a divisor and uniquely specifies its included set. The total absolute weighted remainder is \(O_A(X/L^A)\) for every fixed \(A\). To obtain this weighted version of Bombieri–Vinogradov, apply Cauchy–Schwarz to the unweighted absolute errors and the same errors multiplied by \(\tau(v)^2\). The latter sum is \(O(X\operatorname{polylog}X)\) by Brun–Titchmarsh, the reduced classes, and the elementary divisor Euler sum \(\sum_{v\le X^{0.45}}\tau(v)^2/\varphi(v)\ll L^C\). The standard lower and upper fundamental-lemma weights are bounded.

Dividing (4) by the total weight \(X V(z)\) gives exactly the probability of the included set in the independent Bernoulli model on \(z<q\le t\). That model has expected set size
\[
 \sum_{z<q\le t}1/(q-1)=\log(k/u)+o(1);
\]
hence its mass on \(|S|>M\) is \(o(1)\). Sum the absolute errors for all \(|S|\le M\), and use total normalization for the omitted tail of both distributions. This proves TV convergence on the actual hard-filtered sample. Multiplicities of primes \(>z\) may also be added to the model by taking count one at included primes: the total weight of repeated such prime factors is
\(O(L/z+L^2/\sqrt X)\) before normalizing, by integer counts of \(q^a\mid p+2,\ a\ge2\). This is negligible relative to \(k/L\).

Finally replace the hard sample by the soft one. The two cutoffs \(z/(\log z)^2,\ z(\log z)^2\) used in R24 sandwich both, except for weight error \(o(k/L)\). Their hard-sieve masses have the same asymptotic. Thus the absolute \(L^1(E_X)\) difference between \(g_z\) and \(1_{P^-(n)>z}\) is \(o(k/L)\). Their normalized measures on the original actual primes differ by \(o(1)\) in TV. In particular the entire factor-mask law transfers to \(\mathbb P_z\).

## 3. A Gaussian law for the full number of prime factors

The previous full subset law implies that under the hard weighted sample
\[
 \frac{\Omega(p+2)-\log k}{\sqrt{\log k}}
     \ \Longrightarrow\ \mathcal N(0,1).                             \tag{5}
\]
It holds under the soft weighted sample as well. The Bernoulli count in §2 has mean and variance \(\log(k/u)+O(1)=\log k-O(\log\log k)\). It obeys the elementary independent Bernoulli CLT (the summands are bounded and total variance tends to infinity). Its actual counterpart has the same limiting law by TV.

It remains to account for primes \(>t\). There are deterministically at most two factors above \(\sqrt X\), counted with multiplicity. For \(t<q\le\sqrt X\), count \(n=q a\) given \(q\) prime. Here \(X/q\gg\sqrt X\) and \(a\) is \(z\)-rough. The ordinary upper sieve on \(a\) imposes two distinct forbidden classes at each \(2<\ell\le z\) apart from the fixed exceptional divisor \(q\), and one class on the form \(q a-2\) above \(z\) up to a fixed small power of \(X/q\). Its uniform density product is \(O(1/(L\log z))\); the actual number of roots is at most \(O(X/(q L\log z))\). Consequently, after log weighting and conditioning on the hard sample, this range contributes expected \(O(\sum_{t<q\le\sqrt X}1/q)=O(1+\log u)=O(\log\log k)\) factors. Higher powers are negligible as before. Markov gives an error \(o_{\mathbb P}(\sqrt{\log k})\) in the omitted count, which suffices for (5). The TV soft-to-hard transfer completes the proof.

Even (5) and the full low-pattern law do not determine the rare atom \(\Omega=1\). For example (as an abstract information check, not an actual arithmetic construction), one additional high factor chosen according to the parity of the lower count could fix the total parity, preserving both the low-mask law and the normalized Gaussian law. A limiting normal law or fixed collection of its moments cannot be substituted for (2).

## 4. An external full factor-count comparison also stops short of the atom

Take \(k=\lfloor L^\beta\rfloor\), with fixed \(1/2<\beta<1\). With [Hughes, Theorem 3](https://arxiv.org/html/2612.15815v1#S1.Thmthm3) as external paper input, the Cramér-weighted model for \(n=p+2\) compares the unnormalized means \(S_r\) of the bounded multiplicative functions \(g_z\omega^{r\Omega}\), uniformly in \(r\), with error \(O_\eta(L^{-1/2+\eta})\) on this dyad. Use a common fixed log-power cutoff \(w\) valid for both endpoints. The \(r=0\) case and (1) show both normalization constants are asymptotically equal.

After normalizing to probabilities, every residue mod \(m\) therefore has absolute difference \(O_\eta(L^{1/2+\eta}/k)\), by the finite Fourier identity. By (3) the true weighted distribution is supported up to \(O(k^{-C})\) exceptional mass on \(O_C(\log k)\) multiplicities, for each fixed \(C\). Sum the residue errors there and use normalization for the remaining probabilities. The full TV error is at most
\[
 O_{C,\eta}(\log k\,L^{1/2+\eta}/k+k^{-C})=o(1)
 \quad(\eta<\beta-1/2,\ C>0).
\]
Both measures negligibly weight \(\Omega\ge k\) by the AM–GM suppression (choose \(B\) sufficiently large in the parameter; the physical Cramér weight is \(O(\log w)=O(H)\)). Thus the assertion also applies to the full ordinary factor count at this choice of \(B\).

The model's unnormalized selected mean in (2) is \((2C_2+o(1))/L\): on actual prime \(n=p+2\) the filter is \(1-o(1)\) and the remaining Cramér sieve on \(n-2\) is the classical one-dimensional calculation in Round 24 and Round 23; the model's selected composite mass is \(O(HL^{-B})\). Its probability at count one is consequently of order \(1/k\). The displayed full TV estimate, although tending to zero, does not have precision \(o(1/k)\); the exact atom remains unmarked and untransferred. No claim of independence of the count from the event that the other arithmetic value is prime is made here.
