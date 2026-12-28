# R48: a quadratic-character alignment control for small numerical shift families

The local high-tag fourth moment bounds the number of large singular directions. It cannot by itself guarantee a small largest singular value. There is a concrete finite-field control for a sufficiently small shift family, even with arbitrary numerical shift values. This does not describe the full original marked shift distribution or a physical alpha vector.

Take q odd prime, chi the nonprincipal quadratic character modulo q (extended by zero), and distinct nonzero shifts a_1,...,a_M in F_q. Let T_i be the R47 high-tag operator
\[
 T_i f(z)={\bf1}_{z(z+a_i)(z+3a_i)\ne0}
             \chi((z+3a_i)/z)f(z+a_i).
\]
For nonnegative w_i with sum 1, set T=sum_i w_i T_i. Every T_i is a partial isometry, so ||T||<=1.

Fix integer R>=1, and let B be the additive image modulo q of the box [-R,R]^M under (j_1,...,j_M) -> sum j_i a_i. Let mu be the pushforward of the uniform probability on the box. Translate by -a_i in the box (with zero extension outside it); the l1 difference from the old uniform probability is at most 2/(2R+1). Pushforward and translation commute and cannot increase l1 difference. Thus on F_q the corresponding translated mu differs in l1 by at most 2/(2R+1), without any assumption of injectivity of the additive box.

Let E be the union of B and its translates by -a_i, +2a_i, for all i. We have
\[
               |E|\le (2M+1)(2R+1)^M.
\]
If this quantity is less than c log q for a fixed c<1/(2 log 2), there exists z_0 such that every z_0+e with e in E is a nonzero quadratic residue modulo q. Indeed put t=|E|. Expanding the product of (1+chi(z+e))/2 over the t distinct residues yields constant sum q/2^t plus an error at most O(t sqrt(q)): each nonempty subset has a squarefree polynomial of degree at most t, and the usual complete quadratic character-sum estimate applies. The at most t zero locations may be deleted with an additional cost t. The main dominates the total error under the stated strict c. This is an elementary use of finite-field character sums, not an existence assertion about prime integers.

Define f(z)=sqrt(mu(z-z_0)) on F_q. Its l2 norm is one. Wherever f(z+a_i) is nonzero, z-z_0 is in B-a_i, z+a_i-z_0 in B and z+3a_i-z_0 in B+2a_i. On those coordinates all three values are nonzero and the relevant quotient has character 1. Thus T_i f is exactly the translated f, with no discarded domain mass. Pointwise (sqrt(u)-sqrt(v))^2<=|u-v| for nonnegative u,v gives
\[
               \|T_i f-f\|_2\le (2/(2R+1))^{1/2}.
\]
Averaging by the positive coefficients,
\[
           \boxed{\|T\|\ge 1-(2/(2R+1))^{1/2}.}              \tag{1}
\]
For fixed M, choose R tending to infinity slowly enough that (2M+1)(2R+1)^M<c log q. Then the largest singular value approaches one uniformly over the numerical shift values. The construction also works for growing M whenever one can choose such an R tending to infinity, for example M=o(log log q) (choose log R tending to infinity sufficiently slowly to keep M log(2R+1)=o(log log q)).

The fourth-moment estimate in the companion R48 note remains valid simultaneously; the near-unit vector here can live in a very small exceptional subspace. Thus replacing an actual high-character projection by an unconditional uniformly small norm is not justified even by exact four-cycle rigidity for an arbitrary small positive shift family. On the other hand real graph families can have much larger conditional shift support, varying coefficients, phases of both signs, and actual number-theoretic vectors constrained by the source. Bound (1) neither disproves a small norm for such families nor identifies this aligned vector with the true alpha. It gives an explicit obstruction only in the stated local small-family case. No prime comparison follows.
