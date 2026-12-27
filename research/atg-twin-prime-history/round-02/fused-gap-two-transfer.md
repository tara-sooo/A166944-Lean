# A fused gap-two tensor with inexpensive transport on genuine short prime cubes

This is a **simultaneous representation**, not a lower bound for twin primes. The inputs are the actual prime / rough almost-prime rows in [the Chen-cube note](chen-hilbert-cube-prime-projector.md).

## One gate, two marked endpoints

On 2-dimensional rational spaces let \(S_{ij}\) swap two legs and \(R_{ij}(z)=zI+S_{ij}\). On two shared auxiliary legs \(a,b\) and a physical leg \(i\), put
\[
E=(I-S_{ab})/2,\qquad Q_i(u)=R_{ai}(u)R_{bi}(u+1).
\]
Then \(EQ_i(u)=u(u+2)E\). This is a quotient; \(Q_i(u)E=u(u+2)E\) is in general false. Directly expand the product: the alternating sum of the six permutations of three legs vanishes in dimension two (some binary letters coincide). Alternatively the rational Yang–Baxter identity
\[
R_{12}(s)R_{13}(s+t)R_{23}(t)=R_{23}(t)R_{13}(s+t)R_{12}(s)
\]
follows on expanding the transposition relations, and its value at \(s=-1,t=u+1\) gives the preservation of the kernel of \(E\); the compressed scalar is as stated.

For \(k\) distinct physical legs use **one** operator \(\mathcal M=Q_1(u_1)\cdots Q_k(u_k)\). Its antisymmetric auxiliary quotient is the scalar \(\prod_i u_i(u_i+2)\); on the wholly symmetric subspace of all \(k+2\) legs the scalar is \(\prod_i(u_i+1)(u_i+2)\). On a three-leg gate of dimension 8,
\[
 \det Q(u)=u^2(u-1)^2(u+1)^6(u+2)^6.
\]
Indeed \(R(u)\) has eigenvalues \(u+1\) on the symmetric 3-space and \(u-1\) on the antisymmetric line. In characteristic greater than 3 the rank at \(u=0\) is 6; at \(u=-2\) it is 2. The two gap-two endpoints are distinguished by the same gate, not by assigning an independent address at every place.

## A common ordering is affordable

For neighboring rows put \(d=u_j-u_i\). Then \(Q_iQ_jR_{ij}(d)=R_{ij}(d)Q_jQ_i\). Commute the disjoint factors and apply Yang–Baxter once with auxiliary \(a\) and once with \(b\); the difference is \(d\) for both. The inverse of \(R(d)\) is \((dI-S)/(d^2-1)\). Distinct integer rows congruent modulo 6 in diameter \(D\) therefore have genuine reorderings by local invertible maps that are units at **all** primes above \(D+1\). The projective heights of the local matrices and their inverses are \(O(\log(2D))\); a description by adjacent swaps costs \(O(k^2\log(2D))\). This is a local-map height estimate, not an unnormalized Frobenius estimate in the full spectator dimension. On separated rows one may also use \(R(d)/d\), within \(1/|d|\) of identity in real operator norm.

A slowly growing number of genuine inputs can pay **all** swaps. Put \(L=\log X,\ H=\log L,\ k=2^{\lfloor\log_2 H\rfloor},\ D=\lfloor\exp(H^3)\rfloor\). By dyadic Chen supply and pigeonhole, one interval of length \(D\) has \(\gg D/L^2\) suitable centers; discard square arms in the full dyad beforehand. Embed that interval in a cyclic group of size \(4D<N<8D\). The cube inequality gives at least \(N^{h+1}(c/L^2)^{2^h}\) cubes of dimension \(h=\log_2 k\) (\(\|1_A\|_{U^h}\ge |A|/N\), for \(h\ge2\)). Tuples with two vertices within \(D^{1/3}\) are at most \(O(3^h D^{1/3}N^h)\): a nonzero difference with coefficients in \(\{-1,0,1\}\) determines any one participating step up to \(O(D^{1/3})\) residues. This is smaller because \(kH\ll\log D\). Every face identity lifts to an integer identity as its defect is at most \(2D<N\). Thus \(k\to\infty\), separation exceeds \(D^{1/3}\), and the reordering cost is \(O(H^5)=o(kL)\). Keeping \(D=X^\delta\) with fixed \(\delta>0\) and \(k\asymp L/H\) would *not* justify this small total cost.

## Exact soft values at the selected places

Take \(u_i=p_i\), the actual left primes. Each prime dividing any \(p_i\) or \(p_i+2\) exceeds \(X^\eta>D+3\) for a fixed suitable \(\eta>0\). At any such place \(\ell\) of row \(i\), all four factors \(p_j-1,p_j,p_j+1,p_j+2\) of every **other** gate are units. Indeed the relevant difference from \(p_i\) or \(p_i+2\) is nonzero (distinct six-lattice rows) and less than \(\ell\) in absolute value. In dimension \(N_0=2^{k+2}\) for this one matrix \(\mathcal M\):

* at the prime \(p_i\), exactly \(N_0/4\) Smith factors have valuation one;
* at **each** prime of the squarefree \(p_i+2\), exactly \(3N_0/4\) factors have valuation one;
* all other Smith factors at these places are units. The stated ranks, determinant valuations, and invertibility of the other gates prove this without adding ranks over different places.

Writing \(f_c(s)=-\log(1-c+ce^{-s})\), the normalized two-leg soft deficiency at a selected place is respectively \(f_{1/4}(\lambda\log p_i)\) or \(f_{3/4}(\lambda\log\ell)\). For \(\lambda=t/L\), \(t>0\) fixed, a false squarefree two-factor arm gives a positive constant more than the comparison \(f_{3/4}(\lambda\log(p_i+2))\). This follows from strict concavity, \(f_c(0)=0\), and the lower bound \(\eta t\) for both individual arguments. A true prime arm attains the comparison exactly. The scalar quotient alone is governed by the product formula. The remaining gates at primes dividing \(p_i-1,p_i+1\), archimedean costs, and possible cancellations at other places cannot be dropped. We have **no** opposing global bound on the excess that would rule out the all-false alternative.

## The very same four-index pencil also carries the actual multiplicative genealogy

This part is not an assumption that the prime factors are independent. Write \(\Pi_\pm=(I\pm S)/2\) on one pair of two-dimensional registers and normalize the same linear span of \(I,S\) by
\[
  G(z)=\Pi_- -\tfrac z2\Pi_+,\qquad
  G(1)^{-1}=\Pi_- -2\Pi_+ .
\]
Three integer inputs have exact, distinct wiring diagrams: \(G(0)=\Pi_-\) pairs the incoming legs and the outgoing legs (each alternating 2-form is nondegenerate); \(G(2)=-S\) interchanges the two wires; \(G(-2)=I\) keeps them straight. For every scalar, with the *same* intervening gate,
\[
 G(z)+G(2-z)=2G(1),\qquad
 G(st)=G(s)\,G(1)^{-1}\,G(t).
\]
The first identity is affine and the second follows from the orthogonal projectors. Thus on the signed actual integers \(z(n)=e(n)n\), or on the whole [prime polynomial deformation](complete-prime-polynomial-deformation.md), the complement across each prime-bearing pair and the multiplication of **every actual child** live on the same four-leg gate, with no choice of basis per prime. This is stronger than encoding only the scalar product \(u(u+2)\). It does not license a zero-cost nonlocal projection on separated legs: if these are used as a spatial tensor, the shared intermediate wires and places remain part of the comparison.

[**Lean 4: six exact coordinate identities**](FusedGapTwo.lean). This small standalone proof gives Yang–Baxter for arbitrary alphabets, the doubled antisymmetric fusion quotient for binary labels, the inverse-up-to-scalar identity, and the complement/product/three special values for the integer gate \(4G(z)\). The explicit fixed integer gate in the product identity is 8 times \((4G(1))^{-1}\). This does not formalize the analytic Chen input, an inequality on adelic prices, or the twin-prime conjecture.
