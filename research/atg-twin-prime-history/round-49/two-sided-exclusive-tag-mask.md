# R49: exclusive vs common divisor parts in one aggregate Cauchy square

The fixed-high-tag fibre moment concerns a prime q not dividing the determinant shift k. It cannot be substituted for the common-divisor q² mask when a divisor is fixed before Cauchy. Here is an exact way the former can arise in the aggregate two-sided divisor square, with both tag orientations made explicit. Its summed reciprocal-density estimate is not proved.

## 1. Split an actual mixed divisor pair

In the raw physical Cauchy row retain
\[
 mn=2eh+1,\quad m'n=2eh'+1,\quad m'-m=2ek,\quad h'-h=kn,
\qquad N=mn+2,\quad N'=m'n+2.
\]
If the neighboring divisor polynomial is inserted before Cauchy, the inner square contains a term \(\lambda_d\overline{\lambda_{d'}}1_{d|N}1_{d'|N'}\), with real squarefree d,d' coprime to 6. This is a different grouping from bounding a separate square for each single d. On a nonzero physical term each prime dividing dd' is coprime to e,n: if it divides e then the pinned neighbor is 3 mod q, and if it divides n then that neighbor is 2 mod q. Since
\[
                         N'-N=2ekn ,
\]
a prime pinned on both endpoints must divide k. A prime pinned on just one endpoint but dividing k actually divides the other neighbor too, even when that second divisibility is not stipulated by the coefficient.

Let g be the squarefree part of dd' supported on prime divisors of k, and let s_L,s_R consist of the remaining primes of d,d' respectively. The latter are disjoint, and their product s is coprime to k and g. The exact divisibility content of the term is therefore
\[
           g|N,\quad g|N',\quad s_L|N,\quad s_R|N'.
\]
This does not replace the numerical coefficient \(\lambda_d\overline{\lambda_{d'}}\) by a coefficient in g,s_L,s_R: many original coefficient choices may give the same effective masks, and all their actual multiplicities must be retained. The g part belongs to the established common-divisor/cubic primitive-mask problem. The exclusive s part is the new candidate high-tag fibre.

## 2. Exact two orientations on the lifted residue fibre

Adopt the physical lifted positions z=D_R m'h,z'=D_R m h', z'-z=kD_R D_C=delta. Write a=m', b=m for the factor fibre variables. The two homogeneous virtual comparison neighbors are \(N_C=mn+2D_C,N_C'=m'n+2D_C\), specializing to N,N' on raw terms. On compatible rows their physical numerators are
\[
\begin{split}
 k a D_R N_C &=3az'-(2a+b)z,\\
 k b D_R N_C' &=(a+2b)z'-3bz .
\end{split}
\]
For p dividing s, assume the actual unit sector p not dividing kD_R a b z z'. The left-tag congruence p|N_C becomes the already established fibre map
\[
                       b=a(z+3\delta)/z.
\]
The right-tag congruence p|N_C' instead becomes
\[
                       b=a(z+\delta)/(z-2\delta).
\]
The second equation uses its genuine domain z(z+\delta)(z-2\delta) nonzero. Each gives a partial permutation, not a fully mixed incidence. One cannot impose both orientations at a prime p not dividing delta: their equality would imply
\((z+3\delta)(z-2\delta)=z(z+\delta)\), hence \(6\delta^2=0\), impossible for p>=5 and delta a unit. This matches the original disjoint-high-divisor fact. Nonunit exceptions and any prime dividing D_R D_C require separate treatment; for the original high fragments with group primes smaller and disjoint those latter exceptions are excluded.

For composite s, use CRT to assign its prime factors to their prescribed orientation. Fourier in the actual factor fibre reduces it to separate local multiplicative character phases. Along a word with even vertex offset S_0 and odd vertex S_1, the left orientation's affine root is \(3S_1-2S_0\), with exponent positive on forward moves and negative on the actual adjoint. The ordinary base factor at the even vertex cancels cyclically. In the right orientation the forward factor is
\((z+S_1)/(z+3S_0-2S_1)\). Base factors at the odd vertices cancel cyclically, leaving affine root \(3S_0-2S_1\), with the reverse sign. In either orientation the next affine root, conditional on the actual past offset, uniquely specifies the next numerical displacement: its coefficient is one of 2,3,-2,-3. No assumption of independent shifts is needed for this algebra.

Thus the repeated-root atom argument has an appropriate local form for both exclusive tag orientations. In the no-wrap regime any character-power degeneracy has no singleton root and costs many true numerical repetition choices. For composite s without no-wrap one also needs the bad-prime mass bound from integer root differences, separately in the two lists, before using CRT character cancellation. This note does not assert that every component, including principal ones, has the same nonprincipal moment.

## 3. Actual comparison scope

The two-orientation construction identifies a new place for the fixed-tag fibre method: the **exclusive, shift-coprime prime parts of the aggregate mixed divisor pair**, rather than the old common-q square. It does not prove a relative bound for the actual aggregate polynomial. In particular:
- the common g mask still needs its own exact arithmetic evaluation;
- the nonraw homogeneous forms above are not the reconstructed literal mn+2, m'n+2;
- even an arbitrary fixed-log contraction in every fixed exclusive s nonprincipal fibre is much larger than the natural reciprocal s incidence density at fixed-power s;
- summing original d,d' with their true signed coefficients requires a joint harmonic or orthogonality argument. Inserting hard roughness bounds the number of actual divisors per physical row, but does not make their identities fixed along a character moment path or supply the needed full CRT average across changing moduli.

These distinctions keep the new fixed-q/shift-coprime contraction separate from the earlier shared q|k primitive problem. The actual signed mixed comparison and twin-prime infinitude remain unresolved.
