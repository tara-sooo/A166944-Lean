# Uniform harmonic pins for the full original group weight

R45 addendum. The weighted common-pin and cross-singular arguments in R42/R45 are not confined to the fixed-group exact-count carrier. They apply to the complete original #011 group weight, with its actual growing number of disjoint groups, arbitrary permitted group prime powers, and original parity. The relevant pin inequality follows directly from the defining weight.

For an original prime group g, write V_g=sum_(p in g) 1/p, bounded below by a fixed positive constant, and q_0 in (0,1) the fixed damping. For the g-supported integer r_g, the actual group factor is

    W_g(r_g)=q_0^(omega_g(r_g)-1) omega_g(r_g)/V_g,

with value zero for omega_g=0. Put

    F_g=prod_(p in g) (1+q_0/(p-1)).

Expanding the marked prime in omega_g exactly (before any relaxation of the other factors) gives its full reciprocal mass

    H_g = sum_(r_g) W_g(r_g)/r_g
        = (F_g/V_g) sum_(p in g) 1/(p-1+q_0).                   (1)

Indeed for a fixed mark p its positive exponent contributes 1/(p-1); every other prime contributes the Euler factor 1+q_0/(ell-1). This is the exact defining weight, including multiple possible marks on the same real integer, not a replacement of actual group factors.

Under the probability measure W_g(r_g)/(r_g H_g), first sample the marked p with probabilities proportional to 1/(p-1+q_0). They are <=C/p uniformly because V_g is bounded below. Conditional on the mark, its exponent is positive geometric in reciprocal prime powers, so

    Prob(v_p>=a | mark p)=p^(-(a-1)).

The other exponents are independent under the Euler law with zero-exponent weight 1 and positive-exponent weights q_0 ell^-j. In particular

    Prob(v_ell>=a | mark not ell)
        = [q_0 ell^-a/(1-1/ell)]/[1+q_0/(ell-1)]
        <= C ell^-a.

For a true numerical pin b_g=prod_(p) p^(a_p) supported on g, either the mark lies outside its prime support, or it is one of those primes. In the latter case the mark probability pays the missing factor p^-1 exactly. Sum over these at most 1+omega(b_g) alternatives to get

    sum_(r_g:b_g|r_g) W_g(r_g)/r_g
         <= H_g C_1^Omega(b_g)/b_g.                             (2)

The constant is fixed by the original uniform V_g bounds and q_0; the factor 1+omega(b_g) has been absorbed in C_1^Omega(b_g). This proof handles repeated prime powers.

All original groups are disjoint and their full W_1 factor is the product of W_g. Thus for the full group-supported integer R with original harmonic mass H_P=prod_g H_g (equivalently the exact sum over R in the source),

    sum_(R:b|R) W_1(R)/R <= H_P C_1^Omega(b)/b                   (3)

for every genuine group-supported pin b, with the **same** fixed constant even when the number of groups grows with log log x. If a pin contains a group prime not in the allowed support its contribution is zero. Exact parity and other bounded multipliers can be retained for the absolute upper, since their modulus is at most one. No actual mark is independently reassigned in a row: (3) is a positive harmonic upper obtained by expanding the genuine weight.

For the combined ordinary/group h coefficient of a fixed R40 prefix branch, use the ordinary labelled-slot pin estimate of R42 together with (3). Both parts are disjoint, giving the full pin inequality with reciprocal mass H_h H_P, uniformly over the original source groups. At the designated ordinary prime localization, pins containing a prime of its polynomial-height band still have a power-small divisor tail; the group pin law does not change that argument. In addition every actual h~H is polynomial in x and all its source primes exceed the source large log-power minimum (ordinary L^20, group even larger), so its sum of reciprocal *distinct* primes is o(1) uniformly regardless of its number of prime powers. This justifies the bounded omission cost of the h,h' slope/determinant primes in the R42/R45 upper sieves on the full original group support.

Accordingly the actual common-pin expansions and the cross-collision weighted bound in five-root-class-supported-rough-columns.md apply with the **whole original H_P**, not just to a fixed exact-count group prototype, provided its fixed physical interval margins and bounded coefficient factorization are in force. The source parity is unchanged. No relative estimate of the signed full neighboring F_C mask follows from this positive harmonic inequality.
