# Root-weighted transfer through an arbitrary-length low least-factor phase

**Paper result.** This uses the actual unbalanced Chen roots and original least-factor moves of [chen-boundary-bridge.md](chen-boundary-bridge.md). It is a different use of the low prime field from the artificial six-step scan. Low physical path length is not bounded, nor are any prior low moves enumerated. Repeated high labels are allowed. The estimates are upper bounds on **marked origins**, with the same gate readout allowed to occur for arbitrarily many origins. Thus they genuinely count root weight rather than just rare endpoint locations. A limitation is that only a specified continuation horizon is covered, not every complete boundary history.

Write \(L=\log X,H=\log L\). As in the parent, assume that the actual Chen centers in the macro slab are written \(x=st-1\in6\mathbb Z\), with \(st-2\) prime, both \(s,t\) prime, and
\[
 c X^{3/11}\le s\le X^{1/2-\epsilon},\qquad
 t\gg X^{1/2+\epsilon}.
\]
Here \(\epsilon>0\) is fixed small; the positive lower-density supply of these false roots under the finiteness hypothesis is the one established in the parent. The larger cofactor and the prime neighbor are greater than \(w\); hence the first legal move is forced and its landing is \(a=x-d(s)\).

Choose fixed small positive \(\kappa,\lambda,\zeta\) with
\(\kappa+\lambda+\zeta<\epsilon\), and also \(\lambda<3/11\). Put
\[
 T=\kappa L/3,\qquad M=6\prod_{5\le p\le T}p\le X^\kappa
\]
for all sufficiently large \(X\), by the prime Chebyshev bound (or PNT). All logarithms below are natural. Let \(k=k(X)\to\infty\) with \(k=o(H/\log H)\).

## 1. Exact periodic compression of real least histories

Define \(F_T\) on integer multiples of six as follows. Repeatedly take the actual least-factor move, provided its least factor is \(\le T\); when there is no such factor, stop and return the site. On positive large sites we are only using actual legal moves. For purposes of periodicity one may define the low move on all lattice integers from the residue test alone (take the least prime \(5\le p\le T\) dividing one of the two neighbors, if present). On the real strips these definitions agree.

Every move in this computation stays inside its current half-open \(M\)-block. Indeed a label \(p\mid M\) and a lattice residue \(r\) in that block with \(r\equiv\pm1\bmod p\) must satisfy \(r\ge d(p)\); otherwise the only candidates \(1\) and \(p-1\), in the relevant range, are excluded by the lattice and the sign-dependent displacement. At the bottom of a block all residues modulo primes \(5\le p\le T\) are zero, so no further low move exists. Strict descent in a finite block proves termination. In particular
\[
 0\le a-F_T(a)<M,\qquad F_T(a+M)=F_T(a)+M .
\]
This is an exact deterministic function of a single residue class, not an independence approximation to the low history.

After the forced first landing \(a\), run \(F_T\) to the first gate \(b_0\) with \(p(b_0)>T\). If not stopped, take the genuine least-factor label \(p_1>T\) there, then apply \(F_T\) again, and so on. After \(j\) such high jumps the next gate is
\[
 b_j=F_T(b_{j-1}-d(p_j)).
\]
Given \(a\bmod M\) and the word \(p_1,\ldots,p_j\), every gate offset \(b_i-a\) is fixed. The low histories between these sites may involve any number of least steps. Each has displacement at most \(M\), so
\[
 a-b_j < (j+1)M+\sum_{i=1}^j d(p_i).
\]
In particular for the horizons below all these sites are actually above the boundary region (even under the earlier stop-at-any-crossing convention), since the whole displacement including the original \(s\)-jump is \(o(w)\). No return to a hypothetical terminal is used.

### Distinctness, hits, and stopping at a gate

The root is \(x>a\). Every executed positive low move descends strictly, and every specified high jump strictly descends even if the following low phase is empty. Thus all high decision/readout sites \(b_0,\ldots,b_j\) are pairwise distinct and distinct from \(x\); the sole possible coincidence \(a=b_0\) is permitted (an empty initial low phase), and \(a\) is not counted as a separate roughness center. This is enough for the two-center sieve below. Other low physical sites are not used as extra pins or extra statistical samples.

In a word, each high test's sign is the specified actual congruence \(b_i=+1\) or \(-1\bmod p_{i+1}\). Once \(a\bmod M\) and the word are fixed these give congruence classes in \(a\). Test the consistency of all such classes at a repeated label, keeping only one pin there if they agree and giving zero contribution if inconsistent. Dropping high-prime *negative* tests then only enlarges the count. The initial label \(s\) is pinned with \(x=-1\bmod s\); it exceeds \(T\) and the support cap \(X^\lambda\), hence none of these high pins coincides with it. The initial cofactor \(t\) and actual prime neighbor \(x-1\) both exceed \(w\) and are never queried legal labels here. For a first readout with \(p(b_j)\ge U\), all previously executed high labels are \(<U\); therefore any final composite divisor \(\ell\ge U\) is a new pin, also different from \(s\) by its unbalanced upper bound. There are no omitted duplicate-prime charges in the main estimates.

A gate is tested **before** taking its next jump. In the general upper count a true terminal is an allowed rough readout but cannot supply a further high letter. In the first-threshold test it is archived immediately because \(p(b_j)>w\) implies both thresholds \(U,B\) for large \(X\); it is not counted as a false pinned readout. For unarchived gates before \(U\) or \(B\), the least factor is below \(w\) and the least move exists. The displacement bound above applies before every readout with its stated cap, so no boundary crossing or alternative-edge stop could have intervened: the actual origin is in the top strip, the first jump has length \(o(w)\), and the specified subsequent high and low displacements total \(o(w)\). The low phase never crosses its \(M\)-block. We never continue a real path beyond a true or physical boundary stop.

## 2. Weighted first high readouts

Consider all roots that reach a specified readout gate \(b=b_j\) after at most \(k\) high jumps whose labels have product of **distinct members**
\[
 C(p_1,\ldots,p_j)=\prod_{p\text{ used}}p\le X^\lambda.
\]
Require \(b\) to be \(X^c\)-rough, for a sufficiently small fixed \(c>0\) relative to \(\zeta\), or any stronger roughness. Then the **macroscopic root count** is
\[
 O(X H^2 L^{-4+o(1)}).
\]
If the readout is the first gate with \(p(b)\ge U=\sqrt X/10\) and it is not a twin center, the bound improves to
\[
 O(XH^2 L^{-5+o(1)}).
\]
The corresponding bounds on positive-proportion good cuts replace \(X\) by \(w\) in these numerators. They count multiplicity by roots, even if many roots pass into the same gate.

The following is a direct fixed-record proof.

1. Fix the initial \(s\), a residue class for the first landing \(a\bmod M\), and a word of \(j\le k\) high labels with the indicated support cap. At every earlier gate retain only the positive hit of its specified label, summing both hit signs. Drop high-prime minimality tests for this upper bound. Repetitions are charged once per distinct label, after the pinned congruence compatibility check above. Any inconsistent record can be assigned zero; the omitted high negative tests are not needed for this upper bound. All offsets remain determined by the exact low map. Because \(\lambda<3/11\), the high words contain no initial prime \(s\). The progression pins are consequently \(M,s\) and one pin per distinct high label.

2. The true root is \(X^c\)-rough, since both its neighbors have no small prime factors (one is prime, the other the specified polynomial semiprime). In the low field this requires that \(x=a+d(s)\) avoid the two hit classes at every prime \(5\le p\le T\). Regardless of which gates are read, the number of eligible \(a\)-classes is therefore \(\ll M/H^2\) by Mertens. At the readout \(b\), low roughness is already automatic by the map; high roughness is a new necessary requirement.

3. On the rest of the primes through \(X^c\), impose roughness at both the root and the readout. Omit the positive pins. The two pairs of exclusions overlap only at primes dividing the nonzero integers
\(x-b,\ x-b-2,\ x-b+2\).
They really are nonzero: \(x-b\) is at least the first forced polynomial jump and is a nonzero multiple of six. Uniformly for fixed words and residues their magnitudes are \(O(X)\); for a nonzero integer of magnitude \(O(X)\) there are at most \(O(L/\log T)\) prime divisors above \(T\), hence their reciprocal sum is \(O(L/(T\log T))\), in particular \(O(L/T)=O_\kappa(1)\). Thus the singular factors caused by the overlaps have bounded product. Omitting at most \(k\) pins \(>T\) costs at most \(\exp(O(k/T))\). The fixed-dimensional upper fundamental lemma, at level \(X^\zeta\) and with \(c\) sufficiently small, bounds the model proportion in this outer range by
\[
 \ll (\log T/\log X)^4 \ll H^4/L^4 .
\]
There is no growing-dimensional sieve over the intervening low moves.

4. The resulting main term for one record and signs is at most a constant times
\[
 \frac{X}{M s C(p_1,\ldots,p_j)}\frac{H^4}{L^4}.
\]
Summing the \(O(M/H^2)\) eligible classes and the bounded harmonic sum over initial primes \(s\) gives \(O(XH^2/L^4)\) times the support-word weight. This weight, summed over \(j\le k\) and all signs, is at most
\[
 \sum_{j\le k}\ \sum_{\text{words }p_i>T,\ C\le X^\lambda}
 \frac{2^j}{C(p_1,\ldots,p_j)}
 \ \ll \exp(O(k\log(k+H)))=L^{o(1)}.
\]
Indeed choose the equality pattern of a word (at most \(j^j\) choices), then sum independently over the distinct primes by \(\sum_{T<p\le w}1/p=O(H)\); removing the inequality cap only enlarges this weight. In particular the product bound on distinct labels is not secretly being used as a bound on the number of queries to repeated primes, and no repeat must be rare.

5. For the false \(U\)-rough first readout, some composite neighbor of \(b\) has a prime divisor \(\ell\in[U,C_0\sqrt X]\). It is different from the initial \(s\), and also from every word label, since the preceding gates were below the archive threshold \(U\). Pin this additional hit. It is outside the external sieve range and costs \(\sum_\ell1/\ell=O(1/L)\) in the main term. This includes both the prime–semiprime and the two-semiprime false alternatives, with no Liouville assumption or primality lower sieve.

Absolute rounding is harmless. The number of raw words with the support cap is at most \(X^\lambda L^{o(1)}\), by multiplying the preceding reciprocal sum by \(X^\lambda\). Expand the fixed-dimension outer upper sieve into residue classes up to \(X^\zeta\), at total cost \(X^{\zeta+o(1)}\) absolute coefficients/classes; each progression rounded has error \(O(1)\). The choices of initial \(s\) cost at most \(X^{1/2-\epsilon}\), the exact low classes at most \(X^\kappa\), and the optional final \(\ell\) at most \(O(X^{1/2})\). With the final pin the total error is
\[
 O(X^{1-\epsilon+\kappa+\lambda+\zeta+o(1)})=o(X/L^A)
\]
for every fixed \(A\). Without that pin there is still more slack. In particular the estimate is valid on the macro slab before cut selection; the unbalanced initial Chen factor, rather than a termwise CRT of two unconstrained balanced prime pairs, is what leaves rounding room. Each root can belong to \(O(w)\) cuts out of order \(X\), so Markov gives the stated good-cut upper bounds simultaneously with the positive-proportion good-cut Chen population from the parent. This argument never assumes that the gate's inverse image under \(F_T\) is small.

## 3. A growing-horizon statement without a prescribed product cap

For every fixed \(0<\alpha<1\), put \(B=\exp(L^\alpha)\). Count roots whose first gate with \(p(b)\ge B\) is among the first \(k+1\) gate queries. All their earlier high labels are \(<B\), so the support product cap is automatic, since \(B^k=X^{o(1)}\). In the outer sieve retain \(X^c\)-roughness at the root and just \(B^{c'}\)-roughness at the readout, for any small fixed \(c'>0\). The respective products, with the same uniformly bounded overlap correction, now give
\[
 O\big(H^4/(L^2(\log B)^2)\big)
\]
in place of the \(H^4/L^4\) factor. Every counting step above holds identically. Consequently the first-\(B\)-gate **root weight** is
\[
 O\left(\frac{XH^2}{L^{2+2\alpha-o(1)}}\right)
 =o(X/L^2).
\]
For the word-count estimate one may also take \(k=\lfloor\eta H/\log H\rfloor\) with any sufficiently small fixed \(\eta>0\) depending on \(\alpha\), because \(\exp(O(k\log(k+H)))\) is then only a prescribed small power of \(L\), absorbable by \(L^{-2\alpha}\). The stated little-oh version avoids specifying those constants.

Thus on a positive proportion of the same real Chen cuts, all but \(o(N)\) of the actual roots run through at least \(k\to\infty\) genuine high least-factor jumps \(>T=\kappa L/3\) after the forced reset, none as large as \(\exp(L^\alpha)\). Between those high moves the actual low dynamics can run for any length. The total real displacement from their forced landing is at most \((k+1)M+k(B+1)=o(w)\). No true terminal or original boundary stop has yet been reached in those histories, which is the precise unconditional content of this long initial-horizon result (under continued availability of the false Chen population).

Neither this nor §2 bounds how much eventual root mass reaches a near-square boundary after a word of arbitrary conductor, nor does it bound coalescence among the low exit maps for different roots. Both are essential remaining issues. The new estimates do remove early, arbitrarily low-length-delayed near-square readouts from the high-roughness transfer problem, without the previous artificial scanning restriction.

The only external inputs are the parent's actual Chen population, the ordinary Mertens/Chebyshev bounds, the fixed-dimensional upper fundamental lemma (e.g. [Tao, 254A Notes 4, lemma 17](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/)) and the elementary primorial-slab observation already checked in the parent. All new estimates are paper proofs.
