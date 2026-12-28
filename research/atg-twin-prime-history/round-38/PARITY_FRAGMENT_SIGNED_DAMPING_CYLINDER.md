# R38: signed primitive CRT cylinders with group damping and parity

The R37 primitive-cylinder formula can be extended to a genuine full group-prime damping weight, **including its actual prime-power parity**, for a growing subpower fragment, and to a finite divisor polynomial for a power fragment. The determinant and specified true prime slots are unchanged. The remaining ordinary integer cofactor is still free, not required to have an arbitrary coefficient or the full original smooth prime-factor allocation.

## 1. Setting and exact conditional scalar cancellation

Retain the cylinder of R37 `PARITY_PRIMITIVE_FRAGMENT_CRT_CYLINDER.md`: a real interval for z with the two actual divisibilities z=m'p_1 u, z+Delta=mp_2 u', specified true prime labels p_1,p_2, fixed m,m', the complementary ratio mask t, and any compatible specified mark pins, combined in z=z_0+Qj. In particular (s,Q)=1. Let N=Z/Q be the length of its interval in j. Keep the exact nonzero ratio-root predicate of that note. The normalized primitive average on the remaining squarefree fragment s is F_s(z)=prod_{p|s}(1_{z=a_p mod p}-(1/p)1_{p∤z}), with a_p nonzero, extended by zero on nonunit z.

For every q coprime to s and every residue c modulo q one has, in the j interval,

    sum_{j=c (q)} F_s(z_0+Qj) = N/(q s^2) + O(2^omega(s)),             (1)
    sum_{j=c (q)} |F_s(z_0+Qj)| <= 2^omega(s) (N/(q s)+O(1)).

Indeed within the progression j=c mod q every z residue mod s occurs N/(qs)+O(1) times. The local signed sum is 1/p and the absolute sum <=2, as proved in R37. This works regardless of the occupied class c or whether its q primes divide the pre-existing pinned Q. In particular any common conditional main scalar for the residue counts is multiplied by 1/s^2, including a common approximation error in that scalar. A residue-*dependent* error is not so multiplied. Equation (1) gives an exact way to ensure a common scalar for a finite expansion.

## 2. Actual group factors in the free coordinate

Take the original group prime sets of #011 (4.1), or their thinned versions disjoint from s: for fixed 0<a<b_*<1/2, every such prime belongs to [exp(L^a),exp(L^b_*)], with total reciprocal mass O(H), H=log L, L=log x. In the actual #011 geometry b_*=2/5 is allowed. We may retain all primes dividing Q or Delta; no extra independence assumption about these primes is necessary. (Any group primes dividing s must first have been removed as in the existing R27 thinning.) Write P for the union of these group primes.

For the fixed mark lists, their normalizers and q_0^{-number of marks} factors are constants. The variable group part of the two-endpoint weight (original (4.2),(4.4),(4.19)) is

    W(j)=prod_{p in P} q_0^{1_{p|z}+1_{p|z+Delta}}
               (-1)^{e(v_p(z)+v_p(z+Delta))},                        (2)

where e=0 or 1 is the common original choice of parity, 0<q_0<1 fixed, and both endpoints are positive. This is the *true* damping/prime-power parity, not a model parity of distinct divisors. 

Let a_p'=v_p(Q) (not the R37 ratio root a_p). A valuation below a_p' is constant throughout the base progression. An active valuation (one whose endpoint is divisible by p^{a_p'}) is a_p' plus the valuation of an affine integer form in j whose coefficient Q/p^{a_p'} is a p-unit. There are at most two active forms. Clip both endpoint valuations at a_p'+h, h=0,1,2,..., and let w_{p,h}(j) denote the resulting local factor in (2). In particular w_{p,0} is a nonzero constant. Set v_{p,h}=w_{p,h}/w_{p,0}; then v_{p,0}=1 and |v_{p,h}|<=1, including the limiting true value v_p(j). The magnitude statement uses q_0<1 and the fact that every already-known positive valuation stays positive; the real parity factor changes only the sign.

The differences v_{p,h}-v_{p,h-1} are supported on at most two residue classes mod p^h, namely the roots of the active affine forms. They are constant on each of those classes: if the two roots coincide they are both clipped, otherwise the other form has a fixed valuation below h there, determined by the difference of the affine forms. Each class coefficient has modulus <=2. Thus each difference is a linear combination of at most two such pins, total absolute coefficient <=4. This includes exact valuation parity, rather than discarding prime-power occurrences at a cost that might be too large at the primitive signed scale.

Put C_0=prod_{p in P} w_{p,0}, M=prod_{p in P} E_p v_p, where E_p is Haar average of the local factor in the free j coordinate over Z_p. At each p, v_p=1 except on at most two classes mod p. Hence E_p v_p=1+O(1/p), is positive for large x, and

    L^{-C} <= M <= 1.                                                (3)

The sign and possible small magnitude of C_0 are kept exactly. This conditional scalar, defined by local means in the same physical cylinder, is not a claimed prime-pair or full history main term.

## 3. A finite level polynomial, with explicit rounding budget

Fix Y=x^beta, beta>0, and a prime-power cutoff Y_0>=max P. Write h_p=floor(log Y_0/log p), use the finite factor v_{p,h_p}=1+sum_{h=1}^{h_p}(v_{p,h}-v_{p,h-1}), and expand its product over p. Retain only monomials whose modulus q=prod p^h is <=Y, obtaining P_Y. Each monomial is a sum of specified classes mod q; its combined absolute coefficient mass is at most 4^omega(q). Since 4^omega(q)<=tau_4(q),

    sum_{q<=D} 4^omega(q) <= O(D(1+log D)^3).                          (4)

Consequently (1) applies termwise, giving for the *actual* polynomial on the integer determinant cylinder

    sum_j F_s(z) P_Y(j)
        = N/s^2 E P_Y + O(2^omega(s) Y (1+log Y)^3).                  (5)

Here E is the finite independent CRT average of precisely that polynomial. It is not an arbitrary function of the remaining cofactor. In particular the allowed level for power s=x^{xi+o(1)}, N>=x^nu, is every fixed beta<nu-2xi, provided the latter is positive. With a positive power margin the rounding saves every fixed log power relative to N/s^2. The exact bookkeeping condition is 2^omega(s)Y(1+log Y)^3=o(N/s^2); for the stated power range 2^omega(s)=x^{o(1)} uniformly by the divisor bound.

Additional actual ordinary prime-slot assignments can be included in the base cylinder, with their genuine prime labels and coefficients. In a fixed list they require the full multiplicative slot moduli, including repetitions as powers; incompatible simultaneous divisibilities are dropped. One must subtract the resulting additional log modulus from nu. Alternatively sum a *finite* family of these cylinders with their given weights. If the sum of absolute list weights is <=x^{lambda+o(1)}, the rounding allowance in (5) is multiplied by that bound, and the level condition for the aggregate error at the original N/s^2 normalization is beta+lambda+2xi<nu (with nu measured before the additional pins). The main term itself still includes each actual pinned modulus cost. For example, on fixed disjoint ordinary bands with bounded slots per band and O(H) bands, each specified product has at most exp(O(H)) label permutations per endpoint; when simultaneous products are coprime across the endpoints, a product bound x^lambda gives this absolute list bound, up to log powers. This does not assert all other ordinary slots are absent, or that all the original residual coefficients c_r have this representation at a usable total height.

## 4. Full damping and parity on a growing subpower fragment

Here is a stronger conclusion for the full weight (2), when N>=x^nu with fixed nu>0 and s is subpower. Choose fixed 0<beta<nu, Y=x^beta, and choose fixed 0<eta<b_*, Y_0=exp(L^{1-b_*+eta}). Since b_*<1/2 the largest group prime is far smaller than Y_0. We show

    sum_j F_s(z) W(j) =
       C_0 (N/s^2) M (1+O_A(L^{-A}))                                (6)

for every fixed A>0, uniformly for log s <= c L^{1-b_*} H, where c>0 is a sufficiently small constant depending only on beta,b_* and the group bounds. No average over fragment characters beyond the exact normalized primitive sum F_s is required. This is a signed result with the possible sign of C_0 retained.

First compare the true product prod v_p with prod v_{p,h_p}. Their difference is bounded in modulus by the sum over p of twice the indicators of the at most two active classes mod p^{h_p+1}; this follows by telescoping products of factors of modulus <=1. These moduli are >Y_0 and <=Y_0 max P. By the absolute form of (1) their total contribution after inserting |F_s| is

    O(2^omega(s) (N #P/(s Y_0)+#P)),                                (7)

and their model scalar cost is O(#P/Y_0). Here #P<=exp(L^{b_*}), so #P/Y_0<=exp(-0.5 L^{1-b_*+eta}) for large x.

Next compare prod v_{p,h_p} with P_Y. Order the primes in any fixed order. In the formal multiplication tree, stop the expansion of a monomial when its selected pin-product q first exceeds Y. Each stopping prefix has Y<q<=YY_0, and all factors at later primes can be left as their full clipped factors of modulus <=1. Thus the difference is bounded pointwise by the sum of absolute stopping-prefix coefficients times their corresponding indicators. For a given q the last selected prime determines the stop, so its total coefficient mass remains <=4^omega(q); there is no factor for the unexpanded suffix. This first-crossing decomposition is a pointwise identity before taking absolute values, not an assertion that the discarded polynomial is nonnegative.

For these prefixes use a Rankin bound. With theta=c_1 H/L^{b_*}, where 0<c_1<1-b_* is fixed, we have p^theta<=L^{c_1} and, using the total reciprocal mass O(H),

    sum_{q>Y, p|q => p in P} 4^omega(q)/q
       <= Y^{-theta} prod_{p in P}(1+4 sum_{h>=1}p^{-h(1-theta)})
       <= exp(-beta c_1 L^{1-b_*}H + O(L^{c_1}H))
       <= exp(-c_2 L^{1-b_*}H) = E_*                                 (8)

with c_2=beta c_1/2 for sufficiently large x. This bound includes arbitrarily high prime powers. The stopped modulus cap YY_0, (4) and the absolute version of (1) now give actual error

    O(2^omega(s) [N E_*/s + YY_0 (1+log(YY_0))^3]).                   (9)

In the independent residue model the scalar error is O(E_*), by the same decomposition and (8). In particular no unknown model tail of size 1 was used. Combining (5),(7),(9) gives the exact signed main C_0 N M/s^2 with absolute error bounded by

    O(|C_0| 2^omega(s) [
         (N/s)( E_* + #P/Y_0 )
           + YY_0(1+log(YY_0))^3 + #P ]).                            (10)

The model replacement error N(E_*+#P/Y_0)/s^2 is absorbed here. Since s 2^omega(s)<=s^2, choosing c<c_2/4 proves (6) from (3),(10), with the rounding relative error exponentially small in L from beta<nu and Y_0=x^{o(1)}. This is an exact full group-damping and prime-power parity comparison on the fixed **real free integer cylinder**. Smooth bounded factors depending on z with fixed logarithmic variation can also be included by partial summation of the interval estimates; their main term is the corresponding integral, and the error has their absolute variation cost. No nonvanishing assertion is made for a separate signed integral or sum of cylinders.

In the adaptive scale Z=xD L^{O(1)}, D~s t, Q=(m'p_1)(mp_2)t M_g, with m,m'<=x^{u+o(1)}, p_1,p_2<=x^{tau+o(1)}, M_g=x^{o(1)}, the subpower s regime permits N>=x^nu for any fixed nu<1-2u-2tau. The same small-factor orientation as in R37 is therefore nonempty. For power s=x^xi, the finite polynomial condition in (5) permits beta<1-2u-2tau-xi (with any other pins paid separately). It is not valid in the original large-factor U^2>Z range just by calling the cylinder free.

## 5. What s averaging does and does not imply

For a polynomial fragment s=x^xi, xi>0 fixed, even the improved exponential tail E_* of (8) is not small enough to absorb the factor s in (10). In fact under the independent CRT measure itself,

    E|F_s| = prod_{p|s} (2-3/p)/p,
    E F_s = 1/s^2.

Their ratio is s prod_{p|s}(2-3/p), >=s for the high-only fragment. If a tail is bounded by an absolute density loss times E|F_s|, averaging this bound with nonnegative weights over a dyad s~S cannot remove the factor S relative to the signed main. Thus averaging alone *after taking absolute values* cannot extend the preceding proof to power fragments. This does not rule out cancellation of the signed tail in a genuine s-average, or cancellation involving the actual moving m,m' and their ordinary slots. Such a cancellation would be an additional theorem, not the direct local identity (1).

In particular (6) is stronger than the finite specified-pin calculation for subpower fragments, but it does not handle the positive-power macro-fragment extracted in R35. For that fragment (5) still applies to a finite truncated polynomial at the explicit height. The result has no claim about the original arbitrary c_r on the free cofactor, or the full switched high-semiprime comparison, and supplies no proof of twin-prime infinitude.
