# Summable incoming-column defects for prime occupation

Supplement to the actual Green flow and the broad-height drift budget. This gives an independent reduction of the missing broad-box upper to a true duration estimate on an explicitly small signed source. It does not prove that upper.

Use \(w(q)=1/q\) for all primes \(q>3\), and the actual stopped-graph kernel \(K(p,q)=v_q(D(p))\log q/\log D(p)\) at nonterminals, zero at terminals. Define the incoming-column defect
\[
 R(q)=\sum_{p\notin E,\ p>q} w(p)K(p,q)-w(q).
\]
The sum converges absolutely for each q. We claim, under the same R21 rare-tag theorem with its stated external input, that for some fixed \(\beta_1>0\)
\[
 \sum_{Y\le q<2Y}|R(q)|\ll(\log Y)^{-1-\beta_1},\qquad
 \sum_{q\ge Y}|R(q)|\ll(\log Y)^{-\beta_1}.                      \tag{1}
\]
Unlike the direct lower domination of \(\rho\), these are genuine two-sided estimates for a specified reference incoming column.

## Proof of the column estimate

First, for any given q, fixed-power divisibility and Brun--Titchmarsh imply
\[
 \sum_{p>q}w(p)K(p,q)\ll \frac{\log\log(3q)}q .                   \tag{2}
\]
For the first power use the two progressions \(p=\pm2\bmod q\), with the actual extra sign restriction only reducing the bound. From p of order q up to \(q^2\), dyads of left endpoint \(2^j q\) give \(O(1/[q(1+j)])\), adding \(O(\log\log(3q)/q)\). Beyond \(q^2\), each dyad of scale X contributes \(O(\log q/[q(\log X)^2])\), a convergent sum \(O(1/q)\). For the kth prime power \(k\ge2\), the same argument with modulus \(q^k\) gives \(O(\log(k\log(3q))/(kq^k))\): the numerator log weight remains \(\log q\), not \(k\log q\). Summing these bounds costs \(O(\log\log(3q)/q^2)\) for the part of the incoming column due to multiplicity beyond the first. On the q-dyad this is power-small. In what follows discard those powers at this cost. Equation (2) also gives the pointwise positive-defect upper \(R(q)_+\ll w(q)\log\log(3q)\).

Put \(U=\log Y\) and fix \(1/2<\alpha<1\) as in the R21 rare-tag theorem. For any subset T of the true prime dyad \([Y,2Y)\), set \(m_T=\sum_{q\in T}\log q/q=O(1)\). Split the parents at \(Q=Y\exp(C U^\alpha)\) with fixed C sufficiently large.

**Near parents.** Any actual incidence for q in T from parents of size at most \(2Q\) has \(p=a q\pm2\), \(a\le C'\exp(C U^\alpha)\). For each a, the ordinary two-linear-form upper sieve for the simultaneous primes q and \(a q\pm2\) with \(Y\le q<2Y\) gives \(O(YF(a)/U^2)\), where \(F(a)=\prod_{\ell\mid a,\ell>2}(\ell-1)/(\ell-2)\). The standard sieve constants are uniform here: the interval length is Y, the coefficients are at most \(Y^{o(1)}\), and the exceptional primes are just those dividing \(2a\). Use \(w(p)K(p,q)\le w(p)\ll1/(aY)\), discard the T restriction, and sum the convergent-divisor-expansion estimate \(\sum_{a\le M}F(a)/a\ll\log(2M)\). The total near-parent incoming mass is
\[
 O(U^{\alpha-2}).
\]
A pair of actual terminal endpoints contributes nothing when its parent is killed; upper bounds including it remain valid.

**Far parents.** For \(X\ge Q\), every such q is below \(X\exp(-(\log X)^\alpha)\), after enlarging C once, since \(x\mapsto x-x^\alpha\) is increasing at large x. Split T at a fixed \(X^d\), \(0<d<1/2\). Classical BV treats the lower primes, and the two-sided relative-plus-additive R21 rare-tag comparison treats the upper primes. In the lower part the actual coefficient \(1/(q-1)\) differs from \(1/q\) by a power-small weighted amount on the q-dyad. Tags weighted by \(\log q/\log(2Y)\) have modulus at most one. Summing the opposite root signs gives, for arbitrary fixed \(M\) and some fixed \(\delta>0\),
\[
 M_T(X):=\sum_{X<p\le2X}(\log p)
                    \sum_{\substack{q\in T\\ q\mid D(p)}}\log q
 = X m_T+O\!\left(Xm_T(\log X)^{-\delta}+X(\log X)^{-M}\right).
\]
Here p terminal cannot contribute once \(X\ge Q\), and all coefficients and constants are uniform over T. The extra log weight in the additive error is absorbed by increasing its prescribed fixed power.

To convert this to the incoming weight, integrate the actual dyad comparison continuously with \(dX/[X^2(\log X)^2]\) for \(X\ge Q\). This avoids assuming any partial-interval version of the rare-tag theorem. For each p at least \(2Q\) the dyads containing it integrate from p/2 to p and give the factor \((1+O(1/\log p))/(p(\log p)^2)\). After multiplication by the log-prime weight in \(M_T\), this is precisely the required incoming weight \(w(p)\log q/\log D(p)\) up to the indicated relative error. The partially integrated initial parents \(Q<p<2Q\) are covered by the near-parent bound. We obtain
\[
 \sum_{\substack{q\in T\\p>2Q}}w(p)K(p,q)
 = \frac{m_T}{\log Q}
    +O(m_T U^{-1-\delta}+U^{-M}+U^{\alpha-2})
\]
with the same arbitrary fixed additive log saving after reindexing M, and the harmless power-small higher-power correction as above. Since \(\log Q=U+CU^\alpha\), the main differs from \(w(T)\) by \(O(U^{\alpha-2}+U^{-2})\). Adding the near-parent estimate proves
\[
 \left|\sum_{q\in T} R(q)\right|\ll U^{-1-\beta_1}
\]
uniformly over T for \(\beta_1=\min(\delta,1-\alpha)>0\), decreasing the exponent if needed. Taking the subsets where the defects are positive and negative proves the first part of (1); summation over the upper dyads gives the tail assertion.

## Exact source representation of the occupation discrepancy

Assume finite true terminals, and take Y greater than all of them. Let \(B=[Y,Y^A]\) with fixed \(A>1\), and \(n_B(p)=\mathbb E_p[\#\text{ visits in }B]\) on the actual stopped path. There is the exact identity
\[
 \boxed{\quad
    \rho(B)-w(B) = \sum_{p\ge Y} R(p)n_B(p).
       \quad}                                                    \tag{3}
\]
The right side converges absolutely for each fixed Y, since \(n_B(p)\le C_A\log Y\) deterministically and (1) is summable.

Here are the boundary details. At a high cut Z exceeding the box and all terminals define the incoming cut measures on \(q\le Z\) by
\[
 \Phi_{\rho,Z}(q)=\sum_{p>Z}\rho(p)K(p,q),\qquad
 \Phi_{w,Z}(q)=\sum_{p>Z}w(p)K(p,q).
\]
The first has mass one by Round 25 (2). The second has mass \(1+O((\log Z)^{-b})\): use the one-step law of Round 21 in harmonic-root dyads above Z and integrate its target mass \((\log Z)/\log p\) against \(dp/(p\log p)\). Summing the uniform errors costs \(O((\log Z)^{-b})\); incomplete dyad endpoints cost \(O(1/\log Z)\). More directly start dyads exactly at Z. The global one-sided deficit of the broad-height note (1) gives
\((\Phi_{w,Z}-\Phi_{\rho,Z})_+\) total mass \(O((\log Z)^{-\beta})\), by positivity and row sums at most one. Combining the masses shows their L1 distance tends to zero.

On the finite collection of nonterminal primes in \([Y,Z]\), the occupation equation is strictly downward triangular. The actual flow \(\rho\) is the occupation sourced by its incoming cut measure. The reference occupancy w solves the same downward equation with signed source \(\Phi_{w,Z}-R\), by the definition of R. Subtract and use the finite Green sum: the right side is the signed source difference \(\Phi_{\rho,Z}-\Phi_{w,Z}+R\) transported along every actual remaining path. Testing occupation in B evaluates the source at the real reward \(n_B\). The cut-measure difference costs \(O_A(\log Y)\) times its vanishing L1 error, with Y fixed while \(Z\to\infty\). The tail of the signed source sum vanishes by (1) and the same bound. This proves (3) without dropping an arbitrary influx from infinity.

Equations (1)--(3) give a different precise sufficient residual for the missing broad-box upper: one needs a bound on the duration \(n_B(p)\) on the actual small positive defect source \(R_+\), not just typical-root weak convergence. The direct bound \(C_A\log Y\) only gives \(O_A((\log Y)^{1-\beta_1})\). A true upper-tail bound on small-decrement chains under the actual \(w\)-weighted roots, strong enough to combine with (2), could improve this substantially. For example a sufficient (stronger than needed) input would be that for every fixed \(\epsilon,M>0\), all but \(O((\log X)^{-M})\) of the primes in a dyad have genealogy height at most \((\log X)^\epsilon\). One could then truncate the source at \(\log p\le(\log Y)^C\) with \(C\beta_1>1\), pay the remaining tail by (1), bound the good part using \(\epsilon C<\beta_1\), and pay the exceptional part by (2), choosing M large. Such a height theorem is not established here. For comparison, the primary [Ford--Konyagin--Luca, *Prime chains and Pratt trees*, Theorem 4](https://arxiv.org/pdf/0904.0473) proves exponent 0.9503 for almost all primes for the *p-1* tree, not arbitrary epsilon, and not the two-sided complement. It cannot provide this sufficient input.

Thus the incoming defect is summably small, but the exact return/occupation reward transported from it is the unresolved part. This is consistent with the low-drift high-child spine obstruction in the broad-height note. No new terminal-label lower is supplied.
