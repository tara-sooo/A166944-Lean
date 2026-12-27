# Independent verification: maximum geometric square value from one positive algebraic contact

2026-12-27. This concerns the actual geometric functional supplied by the simultaneous adelic theorem, **not** every geometric flat. It does not prove twin-prime infinitude. We verify the extension of Eto's grid argument needed by the common seven-line Plücker construction.

Primary sources:
- Tokuhiro Eto, arXiv:2612.39031v1, Appendix D (in particular the grid, word expansion, grouping, and estimates in Theorem D.1): https://arxiv.org/html/2612.39031v1
- OpenAI, Simultaneous adelic comparison and arithmetic tensor geometry, 2026-12-14, Theorem A3 and the simultaneous support statement: https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex

Use the common geometric H and local P_lambda on the support of A3. Let A be the tensor of two crossing opposite-diagonal EPR wires on the square with vertices (+/-1,0),(0,+/-1), each leg with alphabet Q of size q>=2. Write u=log q. Thus H(A)=4u. Let a nonzero algebraic tensor U in exactly the same format have

    A = U + x Z,

where all coefficients of U,Z are integral at one finite place v of a number field K containing the data, and c=-log|x|_v>0. No integral hypothesis at other places, or minimum uniform in the degree of K, is needed. Claim: H(U)=4u.

First note a local extension of A3 domination. If W has coefficients integral at v, use the Chinese remainder theorem for ideals of O_K to choose a nonzero scalar a in O_K clearing the denominators at every other finite place, with a=1 modulo the maximal ideal of v. The tensor aW is globally integral; H(aW)=H(W) and P_lambda(aW)=P_lambda(W) at v. Therefore P_lambda(W)<=H(W) on the entire corresponding support. The same argument applies to each of countably many W and scales, since A3 uses a common H and simultaneous support. We never assume domination of a nonintegral tensor before scalar correction.

Suppose delta=4u-H(U)>0; movement to the centre gives H(U)<=4u. Use exactly the g x g square grid of Eto D.1, joining the horizontal and vertical opposite wires across seams and contracting the interior seam alphabets. The resulting rational tensor S_g is a product of 2g wires of length 2g, with all interior seam legs trivial, so

    H(S_g)=4g^2 u,    h_infinity(S_g)=g u.

In S_g^(tensor n) expand each cell's A^(tensor n) from U+xZ and group by the number mu_s of Z factors at that cell. Define Y_n to be the sum of these grouped contracted grid terms with total |mu|<r n, where r=floor(c_delta g^2) and c_delta>0 will be fixed sufficiently small. If Z=0 the claim is immediate. The grid maps have entries 0 or 1; every term is integral at v. The complementary error

    E_n = S_g^(tensor n) - Y_n

has E_n / x^(r n) integral at v. Here r is an integer, chosen positive once g is sufficiently large.

For completeness the geometric type estimate is exactly the one in Eto, with log binomial multiplied by half-perimeter 2sqrt(2) or conservatively 4. Take t in (0,1] with 4t<=delta/3, set L0=log(1/t). For each cell,

    H(Sym_mu) <= (n-mu)H(U)+4u mu+4 log binom(n,mu)
               <= n(H(U)+4t)+4(L0+u)mu,

using binom(n,mu)t^mu<=exp(nt). Scalar x does not change H. The tensor product over cells and the seam contractions give

    H(each retained nonzero grid term)
       <= n g^2 (4u-2delta/3) + 4(L0+u)|mu|.

Choose c_delta so that 4(L0+u)c_delta<=delta/3. There are at most (n+1)^(g^2) types. Binary addition (or direct soft sum) adds O_g(log n) to their maximum H, since g is fixed before n tends to infinity. Thus whenever Y_n is nonzero, for n sufficiently large,

    H(Y_n) <= n(4g^2u-delta g^2/6).

The error E_n / x^(rn) has exactly the same boundary tensor format as S_g^(tensor n): at each of the 4g boundary seams alphabet Q^n, all interior legs trivial. Moving every boundary leg to the grid centre costs at most C g^2 n u for an absolute C. Consequently, with the just-established local domination,

    P_lambda(E_n) <= C g^2 n u - lambda c r n

if E_n is nonzero. Choose lambda uniformly in g sufficiently large (depending on fixed U,v,delta,q): for all large g, r>=c_delta g^2/2, so it suffices that lambda>=2C u/(c_delta c). Then P_lambda(E_n)<=0. We do not require lambda uniform over varying algebraic input degrees. If either summand is zero the same subsequent upper bound is immediate.

Apply the local sum bound to S_g^(tensor n)=Y_n+E_n) at this realization of v. Additivity, domination for Y_n, and the error bound give

    n P_lambda(S_g)
       <= max(n(4g^2u-delta g^2/6),0) + W(grid) log 2.

The added width term is fixed in n. Divide by n then let n tend to infinity. This holds for every realization at the selected place v, and yields a defect at least delta g^2/6. Now A3 applied to the globally integral rational S_g has nonnegative deficits at every place in its support. For the fixed rational prime below v the weight of this one place is n_v=[K_v:Q_p]/[K:Q]>0. Therefore

    n_v delta g^2/6 <= lambda h_infinity(S_g)=lambda g u.

This contradicts g tending to infinity. Hence H(U)=4u, as claimed. One finite place suffices, even if its residue-degree weight is small. Neither different/discriminant nor uniform degree bounds are hidden in the argument; it uses algebraic integers over the fixed field after the explicitly described local-unit correction.

## Application and limitation

For the actual seven-line roots x=alpha/7, y=1-x, use the binary Pluecker affine pencil whose three specializations are the three opposite-pair EPR products, up to invertible one-leg sign changes. Arrange any one of these pairings on the crossing diagonals. At v above 2, x has positive valuation (and y is a unit), giving the first pairing as the local contact. At a private large prime of the actual row, some place has y of positive valuation, giving the second pairing. At a denominator place above 7, 1/x has positive valuation: after multiplying the whole tensor by 1/x (which leaves its geometric H unchanged), its pole pairing is the third contact. Thus the above claim gives exact maximal H in all three square placements of the *same actual algebraic input*.

This is stronger than the unconditional five-copy geometric restriction in the unequal-axis rhombus. They are different statements, and the rhombus proof needs no arithmetic contact.

The theorem fixes a geometric baseline, not a positive global excess. At a finite place the local weighted tensor can have strict gain if the actual contact degenerates to the short pairing; the pole and arch costs must still be included with actual local-degree weights. A simple one-formal-variable Gauss comparison has a convex H_t by A4: when H_0 is maximal the negative-weight pole increment is at least the corresponding positive-weight contact decrement. Hence an argument that uses only this paired directional cost rather than the actual local functional cannot manufacture a strict excess from it. An actual quantitative nonflattening or joint comparison is still needed. No twin-prime lower bound is asserted.

## Shorter direct proof, also giving the exact local value

The grid proof above can be dispensed with because A3 supplies the **same local** functional with a soft sum law and domination, not just an arithmetic property on H as in Eto's general setting. The stronger statement is that P_lambda(U)=H(U)=4u for every lambda>0 and every realization over the selected place v.

Fix that realization and scale, and suppose P_lambda(U)=4u-delta with delta>0. Use one cell and expand

    A^(tensor n) = sum_(m=0)^n x^m C_(n,m),

where C_(n,m) is the sum of all binom(n,m) words with m copies of Z and n-m of U (in their actual slots). Each nonzero C_(n,m) is integral at v, in the original square format with alphabets Q^n. Thus the geometric movement bound and local integral domination give P_lambda(C_(n,m))<=4nu. Multiplying by x^m subtracts lambda c m.

For m>=epsilon n this gives a defect at least lambda c epsilon n. For m<epsilon n use the local direct-sum soft bound and the integral maps adding the words, with the width W of the fixed square, to get

    P_lambda(x^m C_(n,m))
      <= (n-m)(4u-delta) + m(4u)
         + W log binom(n,m) - lambda c m.

Choose epsilon in (0,1/2) so small that (1-epsilon)delta-W h(epsilon)>delta/2, with h the binary entropy. Then this second bound gives a defect delta n/2, uniformly on the low types. Summing the n+1 types costs at most W log(n+1), with vanishing per-copy cost. Hence for large n, P_lambda(A^(tensor n))<4nu. But A is exactly the product of two unit EPR wires, so its local price is 4u, a contradiction.

This argument works at one place after the same local-unit scalar correction, and uses neither a lower bound on the place's weight n_v nor any grid limit. As a result the three square placements in the previous application have not only the exact maximal H but also the exact maximal P_lambda at their own long-contact place. The other two placements at that same place need not have maximal local P_lambda.

Again this is a maximum-price stability result, not a strict adelic gain estimate. Geometric maximum plus one locally maximal value is compatible with the product inequality. The useful simplification is that the shared global maximum and its long-contact local values no longer require the grid argument at all.
