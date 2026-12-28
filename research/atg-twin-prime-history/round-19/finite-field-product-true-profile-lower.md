# One positive ATG product reading on the true F profiles, and its exact zero-content control

Paper source audit and a single candidate, using the fixed true F genealogy. This is not a new twin-prime lower bound.

## The positive theorem

At pinned official OpenAI/math revision 0364b3e06d1c3b91010358658966a9ae79491f15 read [*Simultaneous adelic comparison and arithmetic tensor geometry*, December 14, 2026, §M1, Bounds for a finite-field product](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex#L10218-L10289). Unlike a global comparison upper bound, its result really is a lower bound on a reading increment. In a rescaled local system with b lambda_b=kappa>0, for independent fresh uniform F_q labels tapped at the same floor a on sectors I_1,I_2, their multiplication gate in a strictly intermediate sector J has tap increment C_J at a+h satisfying
```
C_J >= h * (m_1/omega(I_1)+m_2/omega(I_2))^(-1) * (log q-sigma)_+
```
when m_i>0, m_1+m_2=1, m_1 I_1+m_2 I_2 is contained in J, and sigma is at least the extremal share oscillation sigma_* in their definition. These are cone-reading increments, not an arbitrary lower bound on a three-leg tensor's ordinary H.

This theorem is genuinely a finite-field statement. The ring counterparts K1 and L6 require fresh uniform variables on the **whole** R_N of the local limit system (Def. lab, §F4); those rings have increasingly large algebraic residue fields and may include indeterminates. Fixed integer profile congruences mod p^b alone are not those hypotheses.

## One actual profile gate that meets the finite-field hypotheses

Keep the already known true twin pair (5,7), and let Phi(n) count the total occurrences of these two terminal endpoints in the genuine stabilized oriented F history (the symmetric single-colour coordinate). For actual n=5 mod 6 in the dyad define
```
X(n)=Phi(n) mod 5,     Y(n)=Phi(n+2) mod 5    in F_5.
```
The Round 17 symmetric-profile law, with its stated external inputs, gives uniform law of (X,Y) over F_5^2: its nontrivial character has order 5, whereas the symmetric periodic subgroup has order at most 2. Importantly that same theorem proves independence of this pair from the original terminal contents (C(n),C(n+2)). The positive density of C(n)=C(n+2)=1 was proved independently in Round 16.

It follows that for every sufficiently large dyad all 25 residue cells (u,v) occur on actual rows with C(n)=C(n+2)=1. Choose one actual row in each cell (or the same number from each); use its genuine profile residues as the two gate inputs and their field product uv as the value read. No profile is resampled from an unrelated row. After discarding the redundant physical row tags this is exactly the uniform finite-field multiplication assignment on two independent fresh variables, so the positive gate theorem above is applicable to those assignments in its native cone context. This does not assert that the reading increment with additional root labels retained is unchanged.

For a concrete positive value, take the source's three narrow sectors: s=1/4, J=[-s^3,s^3], I_1=J-s, I_2=J+s in the signed-angle coordinate. Take m_1=m_2=1/2. Then every equilibrium share is in [1/2-s^2,1/2+s^2]=[7/16,9/16], hence sigma_* <= log(9/7) < log 5. The theorem supplies the strictly positive reading
```
C_J >= h * ( (1/2)/omega(I_1)+(1/2)/omega(I_2) )^(-1)
           * (log 5-log(9/7)).
```
This is an actual positive lower bound for a nontrivial correlation of two original F-profile labels, with no conjectured new endpoints.

## The decisive limitation for the content objective

Every physical row just used has C(n)=C(n+2)=1. Thus the original Round-16 matrix M(n) on each row has Smith factors (1,1), all its finite-place deficits are exactly zero, and the Round-18 positive critical moment W_B(n) is exactly 1. The independent finite-field positive lower on the profile gate therefore does not transfer to a positive lower of those content deficits. The control uses only one previously known terminal pair and would be unchanged under the finite-terminal hypothesis. It is not a conclusion obtained by increasing the number of endpoint types.

There is also an exact restriction on using the same candidate for prime-only data: at an actual lower prime p the true integer equality E(p+2)=I E(p) forces Phi(p+2)=Phi(p), hence X=Y on the prime sample. The fresh independence condition of the multiplication theorem is then false, even if the single-coordinate marginal is uniform.

This isolates one genuine positive theorem of the official ATG manuscript and one actual arithmetic realization. It supplies no independent strict surplus in the stabilized content moment; no general impossibility for other correlated profiles, higher-order probes, or other ATG geometries is claimed.
