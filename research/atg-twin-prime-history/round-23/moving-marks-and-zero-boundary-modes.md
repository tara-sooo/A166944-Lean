# A growing family of almost-harmonic modes with exactly zero true boundary, on the actual prime graph

This is a test of a proposed proof strategy for twin infinitude: can a large Gram matrix of functions with small **one-step** harmonicity errors witness many genuine boundary directions? On the original size-biased prime genealogy, the answer is no, even on true prime sources in a single high dyad. This is not just a finite-matrix or artificially modified graph. The positive comparison below also quantifies when actual marked prime roots retain a prescribed nonterminal profile. We distinguish the inputs for each version.

Use the conventions of [the joint renewal law](poisson-renewal-and-full-itineraries.md). Let \(B<p\le2B,\ L=\log B,\ H=\log L\), \(P_q\) the actual joint law of (steps to the first terminal, terminal prime) from q, \(S\) the time shift by \(+1\), \(Q_B=\operatorname{Pois}(H)\otimes\lambda\). The process is stopped when computing \(P\), but \(K\) denotes the full transition, including the swaps on already terminal primes.

## 1. Uniform transport of moving marks, with *all* time and label information

Fix \(0<s<1/2\). Let \(1<A\le B^s\) be any integer prime to 6, put \(\alpha=\log A/L\) and
\[
 P_A^\flat=\sum_{q^k\parallel A}\frac{k\log q}{\log A}P_q,\qquad
 {\cal C}_A=\{B<p\le2B:\ p\equiv5\bmod6,\ A\mid p+2\}.
\]
Suppose the prime progression count is at least \(c B/(\varphi(A)L)\), with a fixed \(c>0\). [The external Dirichlet GRH theorem](https://github.com/openai/math/blob/main/lean/docs/384.md) gives this **for every such A uniformly**. In §3 we use only selected prime powers, where the indicated count can instead be obtained classically. Then, using the [individual joint law](individual-root-joint-poisson.md), uniformly in these A,
\[
 {\mathbb E}_{p\in{\cal C}_A}
  \big\|P_p-\{\alpha S P_A^\flat+(1-\alpha)Q_B\}\big\|_{\rm TV}
      =o(1).                                                       \tag{1}
\]
The error has no dependence on the number, identity, or repetitions of the prime factors of A. These are actual marked parts of the original neighbour, not additional independent transitions. All these roots are nonterminal since \(1<A<p+2\). Equation (1) concerns the whole probability vector, unlike a test prescribed on a fixed finite list of known terminals.

Indeed write \(p+2=Au\). The initial transition and its time shift split exactly at the levels of multiplicities between A and u, including when a prime divides both. The marked weight \(\log A/\log(p+2)=\alpha+O(1/L)\). The shift of \(Q_B\) differs from itself by \(O(H^{-1/2})\) in TV. By convexity it suffices to bound the weighted residual mean of \(\|P_q-Q_B\|_{\rm TV}\) with weights \(v_q(u)\log q/\log(p+2)\).

Higher prime powers \(q^k\mid u,\ k\ge2\), in the residual sum contribute \(o(1)\) in total. For \(q^k\le B^{(1-s)/2}\), Brun–Titchmarsh on modulus \(6Aq^k\) and our lower normalization give \(O_s(\varphi(A)/\varphi(Aq^k))\ll_s1/\varphi(q^k)\); the weighted convergent series costs \(O_s(1/L)\). Above this cutoff the raw progression count \(O(B/(Aq^k)+1)\) suffices: after weighting, the first part is bounded by \(O_s(B^{-(1-s)/8}\sum_{q,k\ge2}(\log q)q^{-3k/4})=o(1)\); the rounding part is \(O((A/B)^{1/2}L^{O(1)})\) since \(q^k\le3B/A\). For the first powers split into three bands with \(0<d<(1-s)/4\).

- On \(q\le B^d\) the same Brun–Titchmarsh estimate and \(\sum_{q\le x}\log q/(q-1)=\log x+O(1)\) give \(O_s(d)+o(1)\).
- For \(B^d<q\le (B/A)B^{-d}\) the conditional chance of the pin is \(O_{s,c}(1/(dq))\). On every q-dyad here the ordinary mean of \(\|P_q-Q_B\|_{\rm TV}\) is \(o_d(1)\), by the individual joint result, the bounded ratio of log weights, and \(|\log\log q-H|\le|\log d|+O(1)\). For fixed d the corresponding Poisson means have TV difference \(O_d(H^{-1/2})\). Summing the log weights and dividing by L proves \(o_{s,c,d}(1)\) uniformly in A.
- Above \((B/A)B^{-d}\) the factor \(q\) is unique and \(u=aq,\ a\le3B^d\). For each \(a\), the actual forms \(q,Aaq-2\) being prime have the two-form upper-sieve count
\[
 \ll_s \frac{B}{AaL^2}
        \prod_{\ell\mid Aa,\ \ell>2}\frac{\ell-1}{\ell-2}.
\]
The interval has length \(\asymp B/(Aa)\gg B^{1-s-d}\); all nonexceptional odd primes exclude two distinct residues. The independence of constants from the support of \(A\) matters here. In the usual elementary upper sieve one may use a sufficiently small fixed power of the interval length as the sifting cutoff, bound the reciprocal Euler mass from below by a constant times the full product by the elementary divisor-log expectation/Markov argument, and sum the polynomial-power remainder with slack. The factor above is the *actual* ratio between the generic \(1-2/\ell\) and the exceptional \(1-1/\ell\). After division by the progression count,
\[
 \frac{\varphi(A)}A\prod_{\ell\mid A}\frac{\ell-1}{\ell-2}
  =\prod_{\ell\mid A}\left(1+\frac1{\ell(\ell-2)}\right)\le C
\]
since \(A\) is prime to 6. Writing the extra product for \(a\) as \(\prod_{\ell\mid a,\ell>2}(1+1/(\ell-2))\) and summing \(1/a\) shows cost \(O_{s,c}(d+1/L)\), by a convergent squarefree divisor series. The case \(a=1\) is included, with no two-prime lower assumption.

Take \(B\to\infty\) and then \(d\downarrow0\). This proves (1).

## 2. Time windows create false evidence of new harmonic directions

Choose \(W=\sqrt H\log H\), and \(m\asymp\sqrt H/\log H\) centres \(h_i\) in \([H/4,3H/4]\) separated by \(4W\). Take disjoint integer-time tent functions \(0\le f_i\le1\), equal to one when \(|n-h_i|\le W/2\), zero for \(|n-h_i|\ge W\), and of Lipschitz constant at most \(2/W\). On *every* true prime define
\[
        F_i(p)={\mathbb E}_p f_i(\tau).
\]
Here \(\tau\) is the **entire** first-terminal time. All these functions are zero on the **entire actual terminal set**, known or unknown. Nevertheless,
\[
         \|F_i-KF_i\|_\infty\le2/W .
\]
At a nonterminal root compare times \(1+\tau_q\) and \(\tau_q\) after its actual first step; both terminal orientations have value zero. In particular all \(F_i\) have exactly zero harmonic extension from their boundary values.

In the true prime dyad of size \(\exp(\exp h_i)\), the pooled law of steps is near Poisson of mean \(h_i\). True terminal primes have density \(o(1)\), uniformly over these dyads as \(B\to\infty\). By the Poisson tail estimate and Markov's inequality we can select nonterminal primes \(t_i\), from a proportion \(1-o(1)\) of candidates in each dyad, such that the actual distribution of \(1+\tau\) from \(t_i\) gives the i-th plateau probability \(1-o(1)\). One may first use the inner plateau \(W/3\) to absorb the shift. The errors are uniform in \(i\). For \(A_i=t_i^{\lfloor sL/\log t_i\rfloor}\), one has \(\log A_i/L=s+o(1)\) uniformly since \(\log t_i\ll L^{3/4}\).

On the i-th actual source \({\cal C}_{A_i}\), let \(R_{ij}\) denote the average of \(F_j\). By (1) and the disjoint windows,
\[
          R_{ii}=s+o(1),\qquad \sum_{j\ne i}R_{ij}=o(1)
                        \quad\text{uniformly in i}.
\]
Indeed the unmarked universal clock has mean \(H\), far above all these windows, and the i-th marked clock concentrates on its own plateau. If desired, these genuinely nonterminal cohorts can be made disjoint: their intersections require \(A_iA_j\mid p+2\) (distinct bases), so for \(2s<1\) Brun–Titchmarsh bounds the relative total removed by \(O_s(m B^{-s+o(1)})\). No uniform upper bound on the number of already existing twin pairs was used.

Discard columns with off-diagonal column sum \(>1\) and their corresponding rows. At most \(o(m)\) are discarded. The remaining submatrix \(R'\) of order \(m'=(1-o(1))m\) has \(\|R'-sI\|_{\infty}=o(1)\) in maximum absolute row sum and \(\|R'-sI\|_1=O(1)\) in maximum absolute column sum. Hence its **least singular value** is at least \(s-o(1)\). On the single source giving equal mass to each retained cohort, Jensen gives
\[
       {\mathbb E}\,[F(p)F(p)^\top]\succeq \frac{(R')^\top R'}{m'}
                \succeq \frac{(s-o(1))^2}{m'} I_{m'} .           \tag{2}
\]
The vector is of the corresponding retained \(F_j\); subtracting its mean loses at most one dimension. The \(1/m'\) normalization is essential. This is a real growing-rank lower on the *same graph and same root population*. It does not count true harmonics. In fact for each i there is the exact optional telescoping identity
\[
      F_i(p)={\mathbb E}_p\sum_{j<\tau}(F_i-KF_i)(p_j).
\]
It follows simply by conditioning along the finite path and using the zero terminal value. Thus the **cumulative signed residual** already has mean at least \(s-o(1)\) on its own marked cohort. Passing from a uniformly small single-step residual to a small cumulative residual would contradict this identity on these actual prime data.

## 3. Removing dependencies: two distinct options

For arbitrary predetermined A in §1, a sufficient progression input is the indicated Dirichlet GRH. For the *selected* \(t_i\) of §2 at, say, \(s=1/12\), it is not needed. We record the selection argument, a variant of [Round 11, §6](../round-11/ONE_RESIDUAL_TRACE_PIVOT_MASS.md). Among primes \(t>3\) in the indicated bands put \(M_t=6t^{\lfloor sL/\log t\rfloor}\). For any fixed precision (a fixed power of \(1/L\)), all but \(O(L^C)\) choices of \(t\) have an individual prime progression asymptotic for this modulus. Indeed the primitive ancestors of the characters modulo \(M_t\) have either conductor dividing the fixed integer 6 or conductor divisible by \(t\) and no other prime outside 6. Each conductor of the second kind therefore belongs to at most one t, irrespective of its exponent. In the standard smooth explicit formula for the whole dyad, after normalization by \(\varphi(M_t)/B\) their nontrivial zero error up to \(T=B^\nu\) is bounded by the sum of \(B^{\beta-1}\) over these zeros, plus uniformly negligible smoothing tails. Choose fixed \(\nu>0,\epsilon>0\) with \((2s+\nu)(12/5+\epsilon)<1\). [The primitive log-free zero-density estimate, Lemma 7.3](https://arxiv.org/pdf/1909.12280#page=17), summed for all conductors up to \(6B^s\), bounds the sum for \(\beta\ge1/2\) by \(O(1)\), by grouping \(L(1-\beta)\) in unit intervals. The \(\beta<1/2\) sum is \(O(B^{-1/2+2s+\nu}L^{O(1)})\). Each primitive character induces at most one character of any one modulus; no repetition across t was suppressed. Fixed-conductor errors are \(O_C(L^{-C})\) by the PNT. For the truncation one may use a nonnegative, compactly supported fixed smooth weight interior to the dyad (only the lower bound is needed); its transform decays to any fixed power, enough uniformly after summing \(O(B^s)\) characters per modulus. Removed Euler factors and prime powers are negligible since \(s<1/2\). Markov's inequality excludes \(O(L^C)\) prime marks at the chosen precision. Each band in §2 has more true primes than any fixed power of \(L\). We can select all \(t_i\) outside this set, retaining the quantitative \(m\) and (2). This variant still uses the external Hughes input for the joint hitting law.

There is also a **qualitative growing-rank result requiring neither Hughes nor GRH**. For any \(0\le v\le1\) on primes whose dyadic prime mean tends to zero, the ordinary dyadic mean of \(Kv\) tends to zero. Use the same small/middle/large estimates of §1 with \(A=1\), splitting each of the two possible signs; large cofactors use the two forms \(q,aq\pm2\) with the exceptional factors at \(2a\). No root progression asymptotic beyond the ordinary PNT is involved. For fixed middle cutoff, the prime harmonic-log mean of \(v\) there tends to zero by dyadic summation. True terminals have zero density by the elementary two-prime upper sieve. Induction now shows, for each fixed \(k\),
\[
      \operatorname{mean}_{p\asymp X}\Pr_p(\tau\le k)\longrightarrow0
\]
because the next such reward is bounded by the terminal indicator plus K times the previous reward. This does not assert a quantitative rate in growing \(k\).

Given any m fix \(W=m\). Inductively choose well-separated time intervals with margins \(2W+2\): first choose a time lower bound beyond all previous intervals, then choose a sufficiently large nonterminal prime \(t_i\) at which survival past that lower bound plus \(2W\) has probability greater than .99, and close the interval above the deterministic maximum \(C\log t_i+2W+2\). The preceding fixed-\(k\) result permits every choice. Use tents \(f_i\) on these distinct intervals with boundary zero and Lipschitz constant at most \(2/W\), whose interior plateaux contain \(1+\tau_{t_i}\) with probability at least .99. With m and all its marks now fixed, use the [classical smooth prime-progression estimate from Round 08, §1](../round-08/progressions.md) at \(s=1/12\) to obtain many genuine roots in each \({\cal C}_{A_i}\) of a common sufficiently large dyad. The possible excluded prime eventually misses the fixed finite set of bases. All marked contributions are nonnegative, so \(R_{ii}\ge .98s\) without any control on the residual clock. Because the tents have disjoint support, \(\sum_j R_{ij}\le1\). Hence
\[
      .98s\,m\le \operatorname{tr}R\le\sum_j\sigma_j(R),
                 \qquad\sum_j\sigma_j(R)^2=\|R\|_{\rm F}^2\le m .
\]
At least \(c_s m\) singular values exceed \(.49s\), by Cauchy–Schwarz (otherwise the sum from the large ones is at most \(\sqrt{c_s}\,m\)). The same number of Gram directions have eigenvalue \(\gg_s 1/m\) on the equally weighted actual source. Each \(F_i\) still has supremum one-step defect \(O(1/m)\), zero true boundary values, and cumulative defect of fixed positive mean on its marked component. This version has no claim \(m\asymp\sqrt H/\log H\): the root scale for a given m can be arbitrarily large. It shows the obstruction on the true gap-two graph without relying on the external first-passage preprint at all.
