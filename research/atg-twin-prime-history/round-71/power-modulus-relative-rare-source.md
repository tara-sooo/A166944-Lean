# R71: uniform small-power-modulus rare-source extraction after an actual forced-factor correction

This extends the R70 polylogarithmic CRT result to every reduced class at a sufficiently small fixed power of the height. The key is not an all-row conditional moment bound in such a class. We remove a genuinely bounded small fraction of very large factor / short-cofactor rows, then prove a conditional moment bound in the remainder. The difficulty of controlling the former rows individually is explicitly retained. The result is a relative tilted lower on actual rare-history prime roots, with each congruence-forced factor charged exactly.

Inputs: R55 fixed moments for a fixed slope-zero compensated history observable \(G\) with bounded terminal reward and bounded shift discrepancy; the actual R67 rare-child tilted source for that \(G\); published Dirichlet GRH (OpenAI/math #384) in its ordinary prime-AP consequence; standard fixed-dimensional upper sieves (equivalently the uniform block sieve [#011 §07](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/07-extraction.tex) on the indicated physical integer interval). No relative prime-pair asymptotic is assumed.

## 1. Actual progressions and the forced part

Write \(v=\log X,H=\log v\). Fix \(0<\theta<1/2\), \(D_0<\infty\), and an even integer \(m\ge2\). A sufficiently small fixed \(\kappa>0\) will be specified depending on these fixed parameters. Let \(d,M\) be six-unit positive integers with
\[
          d\le X^\theta,\quad d/\varphi(d)\le D_0,\quad
          M\le X^\kappa,\quad (d,M)=1
\]
and let \(r\bmod M\) be any reduced residue. Fix \(e=1\) or \(-1\). Test the actual primes
\[
 \mathcal P=\{X<p\le2X:\ p=e\bmod6,\ p=2e\bmod d,\ p=r\bmod M\}.
\]
All classes are reduced, and GRH with a fixed strict half-power margin gives
\[
                       |\mathcal P|\sim X/(2v\varphi(dM))        \tag{1}
\]
uniformly in \(d,M,r,e\). Set
\[
 a=(p-2e)/d,\qquad
 g=(r-2e,M),\qquad M'=M/g,\quad D'=dg,\quad A'=X/D'.
\]
Since \(d\) is a unit modulo \(M\), \(a\equiv a_0=(r-2e)d^{-1}\bmod M\) and \(g=(a_0,M)\). Thus \(a=g n\) with \(n\equiv n_0=a_0/g\bmod M'\), a reduced residue (use the trivial class if \(M'=1\)); \(p=D'n+2e\), \(n\asymp A'\), and \(D'M'=dM\). Each exponent of a prime forced by the factor g is thereby removed. In particular a valuation specified below its full modulus exponent is exact in g, and when the full exponent is forced, extra occurrences are still in n. Complete additivity gives the literal \(G(a)=G(g)+G(n)\); the cost \(G(g)\) may be macroscopic, and we do not assume it is small.

Call a row **good** if for every prime q under the large-factor test in §3 the actual complementary integer \(b=n/q\) satisfies \(b\ge M'\). For convenience we first remove the larger bad event that some prime q divides n with \(b<M'\), without any lower cutoff on q. When \(M'=1\) that bad event is empty. We prove
\[
 \Pr_{\mathcal P}(\text{bad})\ll_\theta
                         (\log(2M'))/v,\qquad
 E_{\mathcal P}[\mathbf1_{\rm good}|G(n)|^m]
                             \ll_{m,\theta,D_0,G}v^{m/2}H^{C_m}
 \tag{2}
\]
for fixed margin and sufficiently small \(\kappa\). In particular the good set has positive proportion, uniformly for every reduced class, by choosing \(\kappa\) small.

## 2. The almost-full prime / short-cofactor rows are a small fraction

For a bad row, \(n=bq\) with \(b<M'\), q genuinely prime, \((b,M')=1\), and \(q=n_0 b^{-1}\bmod M'\). Its containing interval has scale \(Q=A'/b\) and length \(O(Q/M')\) in this reduced progression, with \(Q/M'\gg X^{1-\theta-2\kappa}\). On it both integral affine forms \(q,D'bq+2e\) must be prime. We use the ordinary fixed-dimensional upper sieve for these two forms. Its local singular upper relative to two completely independent prime forms has the factors
\[
 \prod_{\ell\mid M'}(1-1/\ell)^{-2}
 \prod_{\substack{\ell\mid D'b\\\ell\nmid M'}}(1-1/\ell)^{-1}.
 \tag{3}
\]
Indeed for \(\ell>3\) dividing \(M'\) both forms have constant nonzero residue, by the actual reduced class of q and the given reduced parent class. For \(\ell\nmid M'\) dividing \(D'b\), only q has a zero root (the parent constant is \(2e\ne0\)). At every other \(\ell>3\) the two roots are distinct, and the relative local factor \((1-2/\ell)/(1-1/\ell)^2\) is at most one. The fixed primes 2,3 cost only a fixed upper constant.

For precision, the upper can be obtained by applying the fixed-depth block sieve to the *integer variable in the progression* of length \(\asymp Q/M'\), with the designated forbidden classes of the two forms. Use cutoff \(X^{\varepsilon_0}\) for a small fixed \(\varepsilon_0\) depending only on the strict power margins, below the tested prime values. The local densities are at most \(2/\ell\) for \(\ell>3\), the band bound is uniform, and the interval-counting remainders for squarefree products d of sieve primes are \(O(2^{\omega(d)})\). Taking the fixed sieve level to stay well below the square root of the interval length makes their sum a fixed power smaller than that length. It is absorbed by the upper \(O((Q/M')v^{-2})\) times (3), including for coefficients of polynomial height. Mertens gives \(v^{-2}\) at the chosen fixed-power cutoff; multiplying (3) over all its primes, even beyond the cutoff, only enlarges the upper.

Divide this genuine count for fixed b by (1), which is \(\asymp(A'/(vM'))\,(dM)/\varphi(dM)\). One factor from every prime dividing \(D'M'=dM\) cancels: what remains from (3), beyond a uniform constant, is at most
\((M'/\varphi(M'))(b/\varphi(b))\). (Overlap between \(D'\) and \(M'\) causes no difficulty, since the cancellation is by their union of prime support.) Consequently
\[
 \Pr_{\mathcal P}(n=bq,\ q\text{ prime})
        \ll_\theta \frac{1}{bv}\frac{M'}{\varphi(M')}
                                     \frac b{\varphi(b)}
                         \quad (b<M',\ (b,M')=1).              \tag{4}
\]
This keeps the exact congruence's density factor; replacing it by a crude loglog singular maximum would not suffice here.

The needed coprime harmonic average is uniform even for a modulus with many small prime factors:
\[
 \sum_{\substack{b\le m_0\\(b,m_0)=1}}\frac1{\varphi(b)}
       \ll\frac{\varphi(m_0)}{m_0}\log(2m_0)
                    \quad(m_0\ge2).                            \tag{5}
\]
To prove it use \(s=1/\log(2m_0)\) in Rankin: the left side is at most \(e\sum_{(b,m_0)=1}(b/\varphi(b))b^{-1-s}\). For any prime \(\ell\nmid m_0\), its Euler factor is
\((1+\ell^{-1-s}/(\ell-1))/(1-\ell^{-1-s})\). The numerator product is uniformly bounded and the remaining product is \(\zeta(1+s)\prod_{\ell\mid m_0}(1-\ell^{-1-s})\). Here \(\zeta(1+s)\ll\log(2m_0)\). Also
\[
 \prod_{\ell\mid m_0}\frac{1-\ell^{-1-s}}{1-1/\ell}
 \le \exp\!\left(s\sum_{\ell\mid m_0}\frac{\log\ell}{\ell-1}\right)
 \le e,
\]
by \(\sum_{\ell\mid m_0}\log\ell\le\log m_0\). This proves (5). Summing (4) and applying (5) cancels the residual \(M'/\varphi(M')\) exactly in the upper. Thus the first claim of (2) holds for all moduli, not just those with bounded relative totient loss. Choose a fixed upper margin for \(\kappa\), so the sieve constant here is fixed, then take \(\kappa\) sufficiently small that the first bound of (2) is less than \(1/4\) for large X. The case \(M'=1\) required no deletion. We have not asserted that the rare bad rows have small history costs.

## 3. Conditional moments on the remaining rows, not on every row

We take \(\nu>0\) fixed small enough that
\[
 \theta+\kappa+m\nu<1/2,\qquad \nu>\kappa,\qquad
                         3\kappa<1-\theta .                     \tag{6}
\]
For each fixed \(\theta,m\) such parameters exist once \(\kappa\) is small. Every six-unit pin \(\ell\le X^{m\nu}\) coprime to \(M'\) on n corresponds to one reduced parent class modulo \(6dM\ell\); if \((\ell,M')>1\) the event is impossible. Uniform GRH divided by (1) gives
\[
 \Pr_{\mathcal P}(\ell\mid n)
            =\frac{\varphi(dM)}{\varphi(dM\ell)}
                    +O(X^{\theta+\kappa-1/2}v^{C_0})
                                      \quad((\ell,M')=1).
 \tag{7}
\]
The totient ratio is multiplicative by disjoint prime supports and at most \(1/\varphi(q^k)\) at each prime-power pin.

For the first distinct small primes \(q\le X^\nu\), expand the even mth moment of their actual G-sum by equal-label partitions. The number of ordered pin terms is \(\le X^{m\nu}\), weights are \(O(v^m)\), so the margin (6) pays all errors in (7). Its absolute block harmonic sums satisfy \(\sum_{q\le X}|G(q)|^j/q\ll_j v^{j/2}\) by R55 fixed absolute moments and partial summation. Dropping the missing primes \(q\mid M'\) only enlarges these absolute upper sums. Multiplicative pin main terms therefore give \(O_m(v^{m/2})\) for this small-prime moment over the **whole** actual progression.

For extra powers \(q^k\le X^\nu,\ k\ge2\), the same expansion groups by the maximum exponent in each prime block and gives a bounded mth moment by the convergent prime-power lcm series, as in R70. For a larger power \(\ell=q^k>X^\nu\), its event is impossible if \((\ell,M')>1\); otherwise count multiples in \(n=n_0\bmod M'\) by \(O(A'/(M'\ell)+1)\). Normalizing by (1) (at least a constant times \(A'/(M'v)\)) gives \(O(v/\ell+vM'/A')\). The summed probabilities are \(O(v X^{-\nu/4}+v^2 M'/\sqrt{A'})\): the first uses \(\sum_{q,k\ge2}q^{-3k/4}<\infty\), the second counts at most \(O(\sqrt{A'}\log A')\) powers up to the cofactor ceiling. By (6), \(M'/\sqrt{A'}\le X^{(3\kappa+\theta-1)/2}\) is a fixed negative power. The whole extra-copy cost is \(O(v)\) pointwise, so restoration is negligible in the fixed mth moment.

It remains for the good rows to bound the contribution of distinct large q, \(q>X^\nu\), in n. There are only \(O_\nu(1)\) such q in any actual n. Write \(n=bq\) in blocks \(B\le b<2B\), keeping \(b\ge M'\); thus \(B\ge M'/2\) for each block. A good contributing q is in an interval of scale \(Q=A'/B\), \(Q\gg X^\nu\), and \(Q/M'\gg X^{\nu-\kappa}\). For each q, define \(f(q)\) to count the corresponding multipliers b in the block with \(b\ge M'\), \(bq=n_0\bmod M'\), and \(D'bq+2e\) a genuine prime in the containing parent interval. We may enlarge the dyadic endpoint restrictions for an upper.

Expanding \(f(q)^2\), the pair \(b,b'\) contributing at a common q must be units mod \(M'\) and satisfy \(b=b'\bmod M'\), with \(q=n_0/b\bmod M'\). There are \(O(B)\) diagonal pairs and \(O(B^2/M')\) distinct pairs when \(B\ge M'/2\). For a fixed diagonal or distinct pair use, respectively, the two or three actual prime forms
\[
                         q,\ D'bq+2e,\ D'b'q+2e
\]
in the common q progression of step \(M'\). Their rational roots are distinct in the prescribed cases. The same fixed-depth sieve proof as in §2 applies, now with at most three forbidden roots per prime. All interval lengths \(Q/M'\) are fixed-power long, and tested prime values are at least \(X^\nu\) or \(X\). Its singular upper is at most a fixed power of \(H\): all exceptional primes divide the polynomial-height product \(6M'D'bb'(b-b')\) for unequal multipliers (omit the difference for the diagonal), and the local inflation at each such prime is \(\le1+C/\ell\) with fixed C. The elementary reciprocal-prime-divisor bound gives \(H^{O(1)}\) uniformly. We do not need the sharper averaged singular factor for this good-sector estimate. Thus
\[
        \sum_{q\ {\rm prime}}f(q)^2
           \ll \frac{Q}{M'}H^{C_1}
                  \left(\frac{B}{v^2}+\frac{B^2}{M'v^3}\right).
 \tag{8}
\]
Unlike an unrestricted q-progression moment estimate, this upper gains the additional \(1/M'\) in the count of distinct multiplier pairs.

The actual prime \(2m\)th absolute moment in the containing q interval is
\(\sum_{q\asymp Q,\ q\ {\rm prime}}|G(q)|^{2m}\ll Qv^{m-1}\), by the fixed R55 bound and PNT (no conditioning on q residues is assumed). Cauchy with (8), divided by the **whole** parent class count \(\gg A'/(M'v)=QB/(M'v)\), yields the good-row contribution of this block to the conditional \(\sum_{q\mid n}|G(q)|^m\):
\[
 \ll H^{C_2}\left(v^{(m-1)/2}\sqrt{M'/B}+v^{(m-2)/2}\right).
\]
Because \(B\ge M'/2\), the dyadic sum of \(\sqrt{M'/B}\) is bounded, and there are only \(O(v)\) blocks. Hence the total is \(O(v^{m/2}H^{C_2})\). Use the bounded number of large factors to bound the moment of their sum, then the \(L^m\) triangle inequality to restore the small primes and repeated copies. This proves the second assertion in (2).

In particular take \(m=2\) with the fixed parameters just chosen. By Markov and the bad-fraction upper, at least half of the actual prime rows in **every** reduced class satisfy
\[
              |G((p-2e)/d)-G(g)|=|G(n)|
                       \le C_G\sqrt v\,H^{C_3}.                 \tag{9}
\]
The threshold is \(o(v/\ell_j(v))\) for every fixed iterlog order. This is a genuine relative positive cohort in each polynomial-size class. One cannot remove the good indicator from the second bound of (2) on the basis of this argument: for \(B<M'\) the individual-block Cauchy upper has a factor \(\sqrt{M'/B}\), and in that region the very large child q may be in a very restrictive AP. No uniform actual conditional moment of that q (including any forced factors of its own D-neighbor) has been asserted. The point of §2 is to discard that region with a small **actual count fraction**, which is sufficient for the positive source.

## 4. Relative rare-history extraction in every small fixed-power class

Use a fixed compensated R67 observable \(W+b B_{Y_0}=b\log+G\) of slope \(b>0\), or the raw finite-terminal cost \(W=b\log+G\) in that alternative. Assume the fixed G is nondegenerate as in R67. Fix \(\lambda>0,\ j\ge1\), and choose a fixed \(\beta<\theta\). Put \(z=(\log v)^2,\ K=\lfloor\beta v/z\rfloor\). On the true R67 \(j\)-th deficit cohort in the single prime dyad \(e^z<q\le2e^z\) the source bracket is
\[
 -B_j z/\ell_j(z)\le G(q)\le-b_j z/\ell_j(z);
\]
its tilted reciprocal mass is at least \((2z)^{-1}\exp(c_j z/\ell_j(z))\), with all constants fixed for \(\lambda,j,G\). Its ordinary reciprocal mass has the corresponding lower \((2z)^{-1}\exp(-C_j z/\ell_j(z))\). Unlike R70, \(M\le X^\kappa\) may contain some of these high tags. Exclude every q dividing M **before** selection. There are at most \(\kappa v/z\) such q, each with tilted reciprocal mass at most \(\exp(-z+O(z/\ell_j(z)))\); their total is negligible relative to the stated tilted and ordinary mass lower uniformly in M. Thus the actual distinct products \(d\) of K remaining tags, all coprime to M, satisfy
\[
 \sum_d e^{-\lambda G(d)}/d\ge
                      \exp(c'_j v/\ell_{j+1}(v)),
 \qquad
 \sum_d1/d\ge\exp(-C'_j v/\ell_{j+1}(v)).                        \tag{10}
\]
As before each sum uses its own reciprocal weights on the same product family, excludes previously picked q at negligible mass cost, and divides by the exact \(K!\) symmetry. Entropy cost \(O(K\log v)=O(v/H)\) is smaller than the displayed iterlog exponents. Uniformly each product has \(d\le X^{\beta+o(1)}\), \(d/\varphi(d)=1+o(1)\), and \(G(d)\) in the negative bracket of order \(v/\ell_{j+1}(v)\).

For each such d, apply (1),(9) in the actual specified reduced class \(r\bmod M\), with \(p=e\bmod6\). For all these d the forced factor \(g=(r-2e,M)\) is the **same** and independent of the tag selection. The genuine cofactor n after that forced part satisfies (9) on at least a fixed fraction of the true class primes. The stopped root is nonterminal, and the exact additive shift relation up to the bounded local error gives
\[
                  G(p)=G(d)+G(g)+G(n)+O(1).
\]
Thus the true **forced-compensated** value \(G(p)-G(g)\) lies in a two-sided negative bracket \([-B'_j v/\ell_{j+1}(v),-b'_j v/\ell_{j+1}(v)]\) on the retained class cohort. Moreover from (1) and coprimality of d,M, the weighted parent incidence per d is at least
\[
 \frac{c_0 X^{1-\lambda b} e^{-\lambda G(g)}}{v\varphi(M)d}
                     e^{-\lambda G(d)}\exp(-O_\lambda(\sqrt v H^{C_3})).
\]
Here the real parent weight is \(p^{-\lambda b}e^{-\lambda G(p)}\), not a model evaluator. A physical parent contains at most \(O(v/z)\) distinct tags in the chosen band, hence at most \(2^{O(v/z)}\) source products. Sum these genuine incidences using (10) and divide by this upper multiplicity. The losses are negligible in the positive iterlog exponent. We obtain, uniformly over all \(M\le X^\kappa\) coprime to 6 and all reduced r, either sign,
\[
 \boxed{\begin{split}
 &\sum_{\substack{p\in(X,2X]\cap\mathbb P\\p=e\bmod6,\ p=r\bmod M}}
             e^{-\lambda(b\log p+G(p))}\\
 &\hspace{15mm}\ge
   \frac{X^{1-\lambda b}e^{-\lambda G((r-2e,M))}}{\varphi(M)}
                   \exp(c''_j v/\ell_{j+1}(v)).
 \end{split}}                                                   \tag{11}
\]
All constants are fixed before \(X\), including \(\kappa\). The same specified negative-bracket cohort has true cardinality at least \(X/(v\varphi(M))\exp(-C''_j v/\ell_{j+1}(v))\) by the ordinary part of (10) and the same incidence calculation. This is an actual relative lower on each class, not weighted or unweighted equidistribution of the entire rare tail.

At the critical temperature \(\lambda=1/b\), the relative normalization of (11) is \(\varphi(M)\exp(G(g)/b)\) times the actual weighted sum. It gives uniformly a positive iterlog surplus. For polynomial moduli the unnormalized weight in a single class may tend to zero; we therefore claim no absolute divergence separately in every *moving* polynomial-size class. In the finite-terminal situation use the raw leaf cost \(W\) with \(G=W-b\log\); without finiteness the statement is for the specified compensated actual \(W+bB_{Y_0}\) of R67. When a forced divisor g is a product of already known low terminal powers with \(G(g)=-b\log g\), its exponential factor is exactly \(g^{\lambda b}\); in particular at \(g=M,\lambda=1/b\) it cancels the denominator \(\varphi(M)\) up to a factor at least one. That special pin family is not a new terminal source.

This extends R70 to genuine all-class relative extraction at fixed small powers, by a conditional moment on a fixed positive fraction rather than an unjustified full-row moment. It does not reach near-full moduli, eliminate or quantify the costs of the discarded almost-full-child sector, or establish a relative adjacent-prime mask on the thin R65 carrier. Neither (11) nor the forced-factor normalization supplies an independent new terminal lower. This is a paper proof with the stated analytic dependencies, not a separate Lean verification.
