# Add the genuine prime/product numerator factors to the adjacent-branch comparison

Companion to `adjacent-two-branch-price.md`. This places the known positive prime-array contribution and the actual residual history on the very same tensor. It gives a nontrivial signed upper and an outside-palette positive lower, but these do not yet contradict a finite palette.

At the same three sites (0,1/2,1) use r_p=(p,M(p)), s_p=(p+2,M(p)), and the adjacent tensor with its **two real numerator scalars**

    Z' = direct sum_p [ p· r_p⊗e_0⊗r_p + (p+2)· s_p⊗e_1⊗s_p ].

The physical index p is disjoint at all sites; no content tag or preselected second prime is used. Both branches are genuine entries of the same history. For a finite q write m=v_q(2M(p)), e=v_q(E(p)), u=v_q(p), v=v_q(p+2). The previous opposite-triangular integral maps on the two primitive outer vectors r_p and q^(-e)s_p, with the actual numerator scalars retained, produce diagonal weights of valuations

    u+m−e,   v+m+e.

Hence for every admissible local functional, with a=lambda log q,

    P(Z'_p) >= log2 − a(m+(u+v)/2)
                    + log cosh(a(e+(v−u)/2)).

The geometric value is still log2 per branch. Apply the exact physical direct sum (overall width 1) and Jensen on the same population of N roots. Summing all finite places gives the relative signed budget

    A_lambda(Z') <= (1/N) sum_p [ log(2M(p))+.5log(p(p+2))
      − (1/lambda) sum_q log cosh(lambda (e+(v−u)/2) log q) ].       (1)

Unlike the raw Frobenius bound, this does not incur a .5log N term or a maximum-height term. Both numerator losses and the history terms occur in the same functional. The scalar factors used for the two branches are genuinely p and p+2; the e appearing in the proof is the actual content, not a coefficient chosen to encode the desired outcome.

Since p and p+2 are coprime, e≤v, and p∤M, we have exactly

    sum_q |e+(v−u)/2| log q = log E(p)+.5log(p(p+2)).

Also log cosh x≥|x|−log2, and the nonzero terms here occur only at primes dividing p(p+2). Thus (1) yields the actual residual-history upper

    A_lambda(Z') <= mean_p log(2M(p)/E(p))
                   + (log2/lambda) mean_p (1+omega(p+2)).            (2)

For fixed lambda, the last mean is O(loglog B). Notice that M(p)/E(p)=M(R(p)), R(p)=(p+2)/E(p): this follows from the real multiplicative envelope, since E is composed of its direct upper factors and those factors are their own upper leaves. This is a signed cancellation of the known numerator height in one table, not an assertion that M(R) is cheap.

## A genuinely positive outside-palette component of the SAME price

Under the finite-palette hypothesis S, for q outside S∪{2} the two actual rows r_p and s_p are integrally independent (determinant -2M is a q-unit), so their local value is the exact binary weighted copy. The physical direct sum then gives exactly

    exp P_q(Z') = 2N
      − sum_(p:q|p)(1−q^(−lambda))
      − sum_(p:q|p+2)(1−q^(−lambda v_q(p+2))).

Thus by −log(1−x)≥x,

    sum_(q outside S∪{2})(H(Z')−P_q(Z'))/lambda
       >= (1/(2lambda N)) sum_p [1−p^(−lambda)
             + sum_(q outside S∪{2}, q|p+2)(1−q^(−lambda v_q(p+2)))].  (3)

This is a **positive** actual numerator contribution. For fixed lambda>0 its RHS is asymptotic to (loglog B)/(2lambda) under finite S. Indeed the usual Bombieri–Vinogradov mean over q≤B^a for fixed a<1/2, retaining the actual prime residue 23 mod30, gives mean number of distinct factors of p+2 in that range loglog B+O(1); the remaining factors are O(1) per root. Removing the fixed S costs O_S(1). The sum of q^(−lambda v) terms has bounded mean by Brun–Titchmarsh for moderately small q and the same bounded number of remaining large factors. One may also use the weaker Ω(loglog B) lower from those small q alone. There is no assumption of independence between shifted prime factor events.

The comparison (2) is unfortunately still dominated by mean log M(R), which is of order log B under finite S: M(R)≥R and mean log E=O_S(1), while log M(p)=O_S(log B). Hence the known positive (3) is too small to contradict (2). The finite palette cannot be excluded merely by discarding the residual-history charge; that charge arises from the actual two rows in the same tensor. A new geometric interaction that cancels or bounds this residual contribution, or a separate positive lower on the content itself, is the remaining step. No claim is made concerning arbitrary nonflattening configurations beyond this explicit adjacent tensor.
