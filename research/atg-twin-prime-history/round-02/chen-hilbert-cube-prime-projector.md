# Many physical Chen primes on one additive cube, with two exact place readouts

**Question.** Can a comparison on one arithmetic object, rather than using different starts at different primes, distinguish an actual twin from a sum of nonzero congruence aliases? This note gives such readouts on structured genuine inputs. It does **not** prove that the readout is positive on arbitrarily large inputs.

## 1. Simultaneous arithmetic input

Put \(L=\log X,\ H=\log L\), with \(X\to\infty\). [Green and Tao, Restriction theory of the Selberg sieve, Theorem 6.1 and the immediately preceding definition](https://www.numdam.org/article/JTNB_2006__18_1_147_0.pdf#page=20) quote the dyadic Chen theorem with the smaller factor greater than \(p^{3/11}\). Thus \(\gg X/L^2\) centers \(n=p+1\in[X,2X]\) satisfy: \(p=n-1\) is prime and \(n+1\) is either a prime or a product of two primes, each \(\ge cX^{3/11}\). Shifting the interval endpoints by one costs \(O(1)\). All centers are \(0\bmod6\). Alternatively, [Lewulis, Theorem 1.3](https://arxiv.org/pdf/1601.02873#page=1) in a fixed admissible progression supplies the same input with exponent \(1/8\). Discard all squares on the plus side, costing \(O(\sqrt X)\). Fix any \(\eta<3/11\) (or \(\eta<1/8\) for the alternative). Actual factors then exceed \(X^\eta\). This is a statement about a supply of **one prime and one almost prime at difference two**.

Choose \(0<\delta'<\delta<\eta\), \(\zeta>0\) with \(\delta+\zeta<\eta\), and \(D=\lfloor X^\delta\rfloor\). Optionally insist on a separated first move of the original least-label policy at every composite member. Namely, write \(r_x\) for its smaller prime, \(y_x=x-r_x+e(r_x)\), \(e(r)=1\) or \(-1\) according to its six-lattice sign. Discard any composite center in a pair \(x\ne x'\) of composite centers with \(|x'-x|\le D\) for which \(|r_x-r_{x'}|\le X^\zeta\) or \(|y_x-y_{x'}|\le X^\zeta\). The two labels cannot be the same: both divide the corresponding plus neighbor, so a shared label would divide \(0<|x-x'|<X^\eta\). For a fixed signed displacement and a smaller label \(r\), either bad condition leaves \(O(1+X^\zeta)\) choices for \(r'\), each comparable to \(r\) and \(\ll\sqrt X\). The two genuine pins cost at most \(1+O(X/(rr'))\) by ordinary CRT. Summing over labels even as integers and using \(\sum_{r>X^\eta}r^{-2}\ll X^{-\eta}\) costs
\[
 O\big((X^{1-\eta}+\sqrt X)D(1+X^\zeta)\big)=o(X/L^2).
\]
This separates the indicated **real first moves**; not all subsequent moves. If the branch cutoff \(w\asymp\sqrt X\) requires uniqueness among *all* first moves, use the actual unbalanced positive cohort in [Chen boundary bridge §2](chen-boundary-bridge.md) under finitely many twins: removal of the \(O(\varepsilon)\)-relative near-square range leaves \(r\le X^{1/2-\varepsilon}\) and the other factor exceeds \(w\). No uniqueness is needed for the cube below. No search for hidden factors is involved in these counting statements.

### The same growing cube shape at many bases

Take \(k=2^d\) the largest power of two at most \(cL/H\), for a sufficiently small fixed \(c>0\), say \(4c<\delta-\delta'\). The following conclusions are simultaneous:

* The \(k\) offsets form an actual integer cube \(S=\{\sum_{i=1}^d v_i h_i:v\in\{0,1\}^d\}\) of diameter at most \(D\). Its vertices are pairwise separated by \(X^{\delta'}\), each \(h_i\in6\mathbb Z\), and all increments can be taken positive after translation.
* The **same** \(S\) has at least \(X^{1-2c-o(1)}\) translations into the surviving actual Chen centers on the full dyadic interval. In one short box there are at least \(X^{\delta-2c-o(1)}\) physically disjoint such rows. The bound does not suppose a Chen lower bound in each short interval.
* In that box, all prime labels at the two neighboring integers are private to the physical cell: if a label \(>X^\eta\) were shared, it would divide a nonzero difference of size at most \(D+2\). A zero difference between opposite sides is impossible on the six-lattice. Under finite twins every minus cell is one true prime; every plus cell has two distinct private primes. Least first landings of distinct cells are separated as above.

Proof. Partition into length-\(D\) intervals; remove a final incomplete interval if necessary. Embed each box in a cyclic group of order \(N=3D+O(1)\). If its surviving density in the group is \(\rho_j\), iterated Cauchy--Schwarz gives at least \(N^{d+1}\rho_j^{2^d}\) homomorphic cubes. Explicitly the unnormalized-to-probability recursion is \(\mathbb E_h\|f(\cdot)f(\cdot+h)\|_{U^{d-1}}^{2^{d-1}}\); the bound follows inductively by Jensen from \(\mathbb E_h\mathbb E_x f(x)f(x+h)=(\mathbb E f)^2\). The mean of \(\rho_j\) is \(\gg L^{-2}\), so summing and using Jensen again suffices. For each signed difference pattern in \(\{-1,0,1\}^d\setminus\{0\}\), one coefficient is \(1\) or \(-1\); the fraction of cubes with that offset of circular absolute value \(<X^{\delta'}\) is at most \((2X^{\delta'}+1)/N\). The total cost \(3^d(2X^{\delta'}+1)/N\) is \(o((c_0/L^2)^k)\) for any fixed \(c_0>0\) by the choice of \(c\). Every surviving edge in direction \(i\) has the same integer lift \(h_i\): its two endpoints are in a box of length \(D<N/2\). Edge-by-edge path addition rectifies the full cube without a wrap, even when \(d\) grows.

There are at most \((2D+1)^d\) common signed direction vectors, so averaging gives one with at least \(X^{1-2c-o(1)}\) actual bases. Reversing signs does not change the number of bases after translation. Pigeonhole the boxes. Within the selected box, two bases share a site only if their difference belongs to \(S-S\), of size at most \(3^d\). Greedy packing loses at most this polylogarithmic factor. In particular one actually has a rank-two pencil with many rows:
\[
       A^\pm_{uv}=u+s_v\pm1,\qquad u\in U,\quad s_v\in S.
\]
All two-by-two minors are the same for both signs; they are \((u-u')(s_{v'}-s_v)\). No private large place divides them. All second face differences vanish on the cube. The two real arrays differ entrywise by two. For an individual row and either sign, integration of the \(d\)-th derivative of the logarithm gives
\[
 \left|\sum_{v}(-1)^{|v|}\log(u+s_v\pm1)\right|
 \le (d-1)!\prod_i |h_i|/(X-2)^d.
\]
This strong archimedean cancellation compares sums of logs, **not** the number of prime divisors.

## 2. A nonlinear ATG observable, including single-twin resolution

On any one of the packed arrays, select \(m\) distinct cells in that box, e.g. the \(k\) cells of one physical row. Flatten to the two actual diagonal maps whose diagonal entries are \(n_i\pm1\). For normalized matrix soft size at a finite prime \(q\) at parameter \(\lambda>0\), use \(\log\sum_{j=1}^m q^{-\lambda \nu_q(d_j)}\), with \(d_j\) the Smith entries at \(q\) (equivalently the valuation multiset for these diagonal matrices). The gain relative to the identity is \(\log m\) minus that quantity. One and the same map and parameter are used at every place. Its sum \(G_\pm(\lambda)\) has a term
\[
    \ell_{m,q}=\log\frac{m}{m-1+q^{-\lambda}}
\]
exactly once for each prime dividing a selected coefficient, and none for the others. This simplicity comes from squarefreeness and the proven privacy, not an assumption of independent place-functions.

For \(m\to\infty\), fixed \(t>0\) and \(\lambda=t/L\), \(G_-=1-e^{-t}+o(1)\). Under finite twins, a split plus cell with factors \(X^{a+o(1)},X^{1-a+o(1)}\) contributes to the **excess** \(G_+-G_-\), after multiplying its term by \(m\), at least
\[
    (1-e^{-t\eta})(1-e^{-t(1-\eta)})+o(1)>0 .
\]
Indeed the exact limiting expression is \((1-e^{-ta})(1-e^{-t(1-a)})\), smallest at the ends of \([\eta,1-\eta]\). The log-linear term alone had no such sensitivity.

Even one twin in a large row is recorded. Set \(\ell_m=\log(m/(m-1))\) and \(\lambda=(1+\epsilon)\log m/(\eta L)\). For every private \(q\), \(q^{-\lambda}\le m^{-1-\epsilon}\) and
\(0\le\ell_m-\ell_{m,q}\le m^{-1-\epsilon}/(m-1)\). If \(t_m\) of the \(m\) cells have a prime plus side, then respectively \(m\) and \(2m-t_m\) places contribute. Thus
\[
              \frac{2G_-(\lambda)-G_+(\lambda)}{\ell_m}
                    =t_m+O(m^{-\epsilon}).
\]
For a single row \(\lambda\to0\); no positive density of twins is required. This is rigorous recovery of an *aggregate prime-pair count from a specified all-place observable*. It is not a positive lower estimate for that observable. Replacing a signed difference of two genuine costs by the cost of a tensor quotient is not valid; expanding the poles of the inverse costs extra already at quadratic order. The affine rank of the unflattened pencil does not by itself supply the missing positive bound.

## 3. An exact nonnegative selector in one fixed quadratic field

The rational residue \(n+1\equiv1\bmod3\) makes every true plus prime split in the **same** imaginary quadratic field \(K=\mathbb Q(\sqrt{-3})\). Let \(\chi\) be the nonprincipal character modulo three, and
\[
 b(m)=(1*\chi)(m)=\sum_{d\mid m}\chi(d).
\]
This is the coefficient of the Dedekind zeta function \(\zeta_K=\zeta L(s,\chi)\). Equivalently \(6b(m)\) counts all integer pairs \((a,c)\) with \(a^2-ac+c^2=m\), using that the Eisenstein integers are Euclidean and have six units.

If \(m=n+1\) is prime, \(b(m)=2\). If \(m=qr\) with distinct primes, both are \(1\bmod3\) or both are \(2\bmod3\), so \(b(m)=4\) or \(0\). On the exact squarefree Chen support the following is a **pointwise nonnegative** identity, not a one-sided probabilistic heuristic:
\[
 \mathbf1_{\{n-1,n+1\ {\rm prime}\}}
          ={b(n+1)(4-b(n+1))\over 4}.
\]
No new field needs to be chosen for different vertices and no character independence, GRH or new factorization procedure is required. In particular under eventual absence of twins, the coefficient identity \(b(n+1)^2=4b(n+1)\) holds at **every** one of the structured sites, not just on average. Outside the two-factor support the same quadratic need not be nonnegative. On all squarefree \(m>1\) coprime to three with \(m\equiv1\bmod3\) one still has the exact test \(b(m)\equiv2\bmod4\iff m\) is prime (if any prime is inert the value is zero, otherwise it is \(2^{\omega(m)}\)).

The actual gap in a norm-counting approach is positive excess \(4\sum b-\sum b^2>0\) on a **common** large-shift prime/Chen support. One count measures representations; the second counts pairs of representations of the *same* shifted integer. A first-moment estimate for norms at shifted primes, a supply of split primes in a fixed class, or an independently unconditioned collision count does not prove this strict sign. Recovering it at even one site for arbitrarily large \(X\) is sufficient. The cube and finite-place computation expose the target from two sides and do not assert the sign.
