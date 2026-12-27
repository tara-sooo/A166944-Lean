# A monic unit with a private prime norm, color-separated reduction, and the exact upper-envelope weight

These are simultaneous statements about the same genuine prime histories. The operator constructed here has bounded entries. The degree is at most a fixed multiple of log p **if there are only finitely many twin pairs**. There is no proof of twin infinitude here.

## The terminal prime supplies its own cyclotomic chart

For a genuine twin pair (u_i-2,u_i) write u_i=6k_i+1, itself a prime. Denote the cyclotomic polynomial for this prime by C_i(Z)=1+Z+...+Z^{u_i-1}. In the signed universal family U take

    X_i(Z)=C_i(Z)-1,        P_n(Z)=e(n) U_n((X_i(Z))_i).

For a terminal upper endpoint, P_{u_i}=C_i; for its lower endpoint P_{u_i-2}=C_i-2. Both are monic units at zero. At each actual nonterminal p, and multiplicatively on forests, we have

    P_p=product_child P_q + 2e(p),    P_n(0)=e(n),   P_n(1)=n,
    deg P_n = D_n = sum_i (u_i-1) f_i(n),

where f_i is the actual terminal multiplicity and d_n=sum_i f_i(n). These claims follow by induction since e(D(p))=-e(p) for the genuine neighboring composite. There is no interpolation fitted separately to a prime place. With finite terminal maximum B, D_p ≤(B-1)d_p=O_B(log p). Without that assumption each individual polynomial remains defined, but a uniform degree bound of this size is not claimed.

Write m(P) for the logarithmic Mahler measure. The formal signed polynomial U_n has constant 1 in the terminal variables. Its absolute coefficients are majorized coefficientwise by product_i(1+X_i)^{f_i(n)} with nonnegative formal variables: at a nonterminal 2-product reverses only the signs on the nonconstant coefficients, and multiplication obeys the majorant. Write Z=exp(iθ), b=|sin(θ/2)| and a_i=|sin((u_i−1)θ/2)|. Then |X_i(Z)|=a_i/b away from the removable exceptional points. Both a_i and b have circle mean 2/π; the mean of log b is −log 2. Jensen on log(a_i+b) therefore gives

    m(P_p) ≤ sum_i f_i mean log(1+a_i/b) ≤ d_p log(8/π).

To convert genuine leaf counts to prime size without losing the internal signs, set t↦A(t)=arcosh(t/2). The identity (2cosh x)(2cosh y)−2≥2cosh(x+y) for x,y≥0, followed by induction over at least two factors, implies A(v)≥sum_child A(q) for each true nonterminal v, since v≥product q−2. Consequently

    m(P_p) ≤ c₀ log p,     c₀=log(8/π)/arcosh(5/2)<0.597.               (1)

Indeed A(p)≥sum_leaf A(t)≥d_p A(5), and A(p)<log p. These inequalities use no asymptotic genericity. The two sharpenings (circle mean of the numerator, exact hyperbolic lower for tree growth) are independent.

The monic primitive integer P_p has a unique monic irreducible factor E (one occurrence) with |E(1)|=p; every other factor takes a unit value there. All such factors have unit constant, and nonnegative Mahler measure. For a root β of E this gives, simultaneously,

* β is an algebraic integer unit;
* (1−β) generates one prime ideal of norm p and has no other nonunit finite places;
* [Q(β):Q] h(β)=m(E)≤c₀ log p;
* deg E≥(log p−m(E))/log2 by |E(1)|≤2^{deg E} exp(m(E)), and deg E≤D_p.

In particular under finite twins the true prime-bearing algebraic unit has degree comparable to log p. The fixed fractional saving in (1) refers to β, not to 1−β: the latter has normalized total archimedean height at least log p divided by its degree. Do not compare two different marks as if their infinity cost were identical. These units alone, with no actual multiplicative recursion, cannot imply a contradiction, even if 0.597 is improved to 1/2. Writing the binary digits b_j of p−1, the monic polynomial 1+Z sum_j b_j(1+Z)^j has value p at 1, unit constant, and degree O(log p). If n is its largest binary index, its Mahler measure is at most log(n+2)+n I, where I=(2/π)∫_0^{π/3} log(2cos t) dt ≤ (2/3)log2−π²/81 < (1/2)log2 (use log cos t≤−t²/2). Its prime-bearing irreducible factor again has degree O(log p) and Mahler measure <(1/2)log p for all large p. This general construction does NOT satisfy the actual recursive parent or child conditions; those cannot be dropped.

## All finite colors on one fixed rational prime, and true child units

Every whole polynomial in the genealogy satisfies the exact identity

    P_n mod 2 = product_i (C_i mod 2)^{f_i(n)}.                        (2)

The factors for distinct upper terminal primes are coprime in F₂[Z] and separable, since their roots have the distinct odd orders u_i. Each C_i has (u_i-1)/ord_{u_i}(2) irreducible factors of common degree ord_{u_i}(2). In particular the distinct actual colors, not just their aggregate degree, are read at the SAME rational place 2.

More precisely, suppose a nonterminal p has, for every color i present, at least two child occurrences carrying that color. At a primitive u_i-th root ζ in the unramified extension of Q₂, P_q(ζ) has valuation at least 1 for each i-bearing child, and is a unit for nonbearing children. From P_p=product P_q+2e(p) we get v₂(P_p(ζ))=1. The monic local factor of P_p centered at the residue ζ has degree f_i(p) over the unramified field and all roots of its translate by ζ have valuation 1/f_i(p): the residue is a pure power, the leading coefficient of its first residual unit occurs in degree f_i(p), and the constant valuation is exactly 1. This is one Eisenstein factor after the shift; the other residue factors are units in the local power series at ζ. Over Q₂ this gives, for each irreducible residual factor of C_i, a component of ramification f_i(p) and residue degree ord_{u_i}(2). On that component every child P_q(β) has normalized valuation f_i(q)/f_i(p): if f_i(q)=0 its residue is a unit; otherwise the leading term of degree f_i(q) is the unique valuation minimum because 0<f_i(q)<f_i(p). The statement concerns the **full algebra** Q[Z]/P_p or the applicable components of a particular irreducible factor. We do not assume the one prime-bearing E contains all these components.

The assumption is an actual shared-cohort condition. For fixed finite terminal colors, the [two-edge transfer from real primes](complete-prime-genealogy.md) supplies each fixed color on each of the two large arms of all but o_B,η(X/log²X) genuine false polynomially rough Chen rows with D(p)=qr (fixed rough exponent η). This is a bound on real false rows, not on an independent model and not a lower bound for their number. At all other rational primes every immediate child operator has no denominator or exceptional support: monicity and the fixed additive shift give Res(P_p,P_q)=±2^{D_q} exactly.

There is a bounded-entry unimodular matrix realizing all the polynomials, color facts and norms at once. For each terminal use the upper-Hessenberg companion with unit superdiagonal of C_i or C_i-2. Concatenate these companion blocks in leaf order and connect each consecutive pair by the same unit superdiagonal; for each internal interval add the last-to-first entry -2e(v), now on the combined polynomial-degree indices. The [unit corner-cofactor proof](monic-laminar-prime-matrix.md) yields charpoly A[I_v,I_v]=P_v for *all* the nodes, with det(I-A[I_v,I_v])=v. On the entire module det A=±1. The number of unit terminal-companion coefficients is O(D_p), the number of bounded closure coefficients is O(d_p), and all entries have absolute value ≤2. Thus log||A||_F ≤ (1/2)log D_p+O(1), with an absolute O(1). Under finite twins this is at most (1/2)loglog p+O_B(1). This matrix and the linear terminal version should not be conflated: here the prime is in det(I-A), not det A.

## One nonzero low-place comparison for the exact weight

The canonical upper-terminal envelope is M(p)=product_i u_i^{f_i(p)}. The following monic, zero-Mahler-measure polynomial represents the full envelope with the *same* terminal exponents:

    E⁺_p(Z)=product_i C_i(Z)^{f_i(p)},   E⁺_p(1)=M(p),    E⁺_p(0)=1.

The rational function G_p=P_p/E⁺_p now has its poles only at the actual upper-terminal roots of unity. It satisfies G_p(1)=p/M(p), |G_p(0)|=1, G_p(infinity)=1, and its boundary log mean is m(P_p)≥0. Thus the exact positive weight entering [the all-prime lower-bound criterion](prime-envelope-chen-weight.md) is represented in the *same* deformation, not by a separately chosen numerical parameter. A nonnegative mean over the circle gives no lower bound at the special point 1.

For each present color choose once and for all ξ_i a primitive 4u_i-th root of unity. Every conjugate over any place above 2 reduces to a primitive u_i-th root. With v₂(2)=1, v₂(C_i(ξ_i))=1/2: the numerator 1−ξ_i^{u_i} is 1 minus a primitive fourth root, the denominator 1−ξ_i is a unit at 2. More strongly 1−ξ_i is an algebraic unit globally (4u_i is not a prime power). For j≠i, C_j(ξ_i)=(1−ξ_i^{u_j})/(1−ξ_i) is a global unit by the same observation and gcd(u_j,4u_i)=1. It follows that E⁺_p(ξ_i) has **no nonunit finite places outside 2**, and at every 2-adic embedding its normalized valuation is f_i(p)/2. The full norm has the corresponding exponent with no omitted places.

For the true numerator the terminal values C_i(ξ_i), C_i(ξ_i)-2 both have valuation 1/2, and both terminal values of every other color are units. At every internal vertex the ultrametric recursion gives

    v₂(P_v(ξ_i)) ≥ min(1,f_i(v)/2).

Indeed min(1,sum_child min(1,f_i(q)/2))=min(1,f_i(v)/2). If two distinct children of p both have f_i≥2, their product has valuation at least 2, and consequently v₂(P_p(ξ_i))=1 **exactly**. On the same actual false Chen rows described above the two-edge transfer supplies at least two occurrences per fixed color on each arm. Thus here P_p(ξ_i) is nonzero and

    v₂(G_p(ξ_i)) = 1 − f_i(p)/2                                    (3)

at each of these fixed auxiliary roots, not just for a separately chosen conjugate. Norms and denominators are retained. With r finite colors, some i has f_i(p)≥d_p/r, so (3) is an order-log-p pole at one of a **fixed finite family** of charts under finite twins. It is a pole, not a free positive price loss; (3) alone does not bound G_p(1) from below. Arithmetic at 1, the simultaneous true color components at 2, and a strict endpoint inequality cannot simply be added across different functions. No strict global inequality forcing a new terminal, no inverse-log lower bound for the positive weight, and no solution of the conjecture is claimed.
