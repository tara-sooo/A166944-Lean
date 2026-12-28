# Fixed separated denominator slots supplied by actual primes

2026-12-28. Continues the genuine prime clusters of Round 09 (`repetitions.md`, §3), the individual smooth progression estimate of Round 08 (`progressions.md`, (1)), and the balanced exponent counts of Round 07 (`scale.md`). This is a simultaneous single-pivot construction, independent of the repeated-shape count. No new upper twin prime is assumed or produced; all colors belong to an already given list of genuine upper twin primes. It does not prove twin infinitude or an adelic strict excess.

Use Q=6^n, h=Q², B=2^h, L=log B=h log2, and fix 0<τ<5/12. Take a fixed list S of r≥4 distinct already known upper twin primes u (u and u−2 prime, u≥7). The list of 102 verified colors suffices. All constants below, including the number of slots, are fixed before n grows. For integer exponent vectors z indexed by S write

    l(z)=Σ z_u log u,    ||z||=Σ |z_u| log u.

Balanced means Σ z_u=0; homogeneous congruence means ∏ u^z_u=1 mod Q, using units for negative powers. For positive integers supported on S,

    d_B(a,b)=log(lcm(a,b)/gcd(a,b))/L
            = (1/L) Σ_u |v_u(a)−v_u(b)| log u.

## 1. Statement and geometry of the anchored codes

Let m≥2 be any fixed integer (in particular m=99). For every sufficiently large n there are m genuine distinct primes p_0<...<p_(m−1) in a SINGLE Round 09 cluster at numerator height B^τ, such that the reduced ratios (p_i+2)/(p_0+2) have denominators d_i (set d_0=1) and

    d_B(d_i,d_j)≥Δ>0 for all i≠j.                         (P1)

For r≥5 we may use Δ=τ/(80M), M=8·10^4 m (thus τ/633600000 for m=99). For r=4 an explicit possibly smaller Δ depending on S is given in §2. A stronger version, still with all constants fixed, has M=64·10^4 m and guarantees m separate active boxes, each with ≫h^(r−4) log h genuine prime outputs on the SAME parameter t. This holds on a positive proportion of the parameters, and any one choice from each of those m boxes gives (P1) with the indicated M. It is useful when other moment screens need to be applied on the same parameter set.

The underlying robust slot geometry is as follows. Let s be a balanced homogeneous vector, with T/2≤||s||≤T and M|l(s)|≤1/(128Q), where T=τ L/(16M). Let e_i (perturbations, not the excluded exceptional prime) satisfy ||e_i||≤R=T/(100r), and let the center of box j have exponent vector a_*+j s. Charges at two distinct boxes, with any actual pivot in box k, are

    b_i=(a_k−a_i)_+ = ((k−i)s+e_k−e_i)_+,

where positive part is coordinatewise. This is EXACTLY the exponent of the reduced denominator of the ratio of the two products. Put b_k=0 for the pivot itself. The ideal unperturbed vectors are

    b_i^0=(k−i)_+ s_+ + (i−k)_+ s_−,   s_−=(-s)_+ .

Their weighted L1 distances for distinct i,j are at least min(||s_+||,||s_−||)=(||s||−|l(s)|)/2≥T/4−o(1): on one side of the pivot they lie on the same ray with distinct integer parameters; on opposite sides the two supports are disjoint. Positive part is 1-Lipschitz coordinatewise, hence ||b_i−b_i^0||≤2R, and the pair error is at most 4R. Thus ||b_i−b_j||≥T/5 for large n (also when i=k). This argument does not require that the order of box indices coincides with that of the actual products. The pivot can and will be the smallest actual selected prime.

## 2. Producing actual exponent boxes of full candidate size

We construct all the boxes in the SAME degree, congruence class, and narrow logarithmic interval. First produce a macro direction. Put W=max_(u∈S) log u, t_0=T/L. Use all nonnegative exponent vectors of common total degree J=floor(T/(4W)). Their products have log height ≤T/4. The number is binom(J+r−1,r−1)≥J^(r−1)/(r−1)!, and for large n J≥t_0 L/(8W). Divide into residues mod Q (at most Q) and log intervals of width 1/(128Q); there are at most 64 T Q²=64 t_0 L²/log2 cells. Some cell therefore has at least c_0 L^(r−3) vectors, where

    c_0=(t_0/(8W))^(r−1) log2 / [64 t_0 (r−1)!].

Their log values are distinct by unique prime factorization. Take an adjacent pair in log order of minimal gap and subtract their exponents. This yields a nonzero balanced homogeneous vector v with ||v||≤T/2 and

    |l(v)| ≤ C_0/(Q L^(r−3)),     C_0=1/(64 c_0),

for all large n. For r≥5 take s=floor(T/||v||) v. Then T/2≤||s||≤T and M|l(s)|=o(1/Q) since ||v||≥log7. This produces the claimed long slot direction by genuine balanced integer differences, not by picking a real kernel vector unrelated to lattice points.

For r=4 put T'=min(T/2, log7·L/(1000 M C_0)), which is a positive fixed multiple of L. If ||v||≥T', use s=v; otherwise take s=ceil(T'/||v||) v. Now T'≤||s||≤T and M|l(s)|≤1/(1000Q)+o(1/Q) by the bound on v. Use R=T'/(100r) in this case; the geometry of §1 yields ||b_i−b_j||≥T'/5 for large n, so use Δ=T'/(5L). This handles the endpoint r=4 where only ≫h points per small cell are promised. No prime-output assertion is made for r≤3 by this proof.

Next build a common perturbation pool E. Repeat the same-degree pigeonhole with log height ≤R/2 and log bin width 1/(128Q). Subtract one fixed exponent vector of the occupied cell from all its members. The resulting N distinct balanced homogeneous exponents e satisfy ||e||≤R, |l(e)|≤1/(128Q), with N≫_(S,R/L) L^(r−3). This constant can be tiny, but N times the later prime-density scale tends to infinity even for r=4. The same pool is used in every slot, so all boxes have the same size.

Define a nonnegative integral base vector by

    (a_*)_u=M(-s_u)_+ + ceil(R/log u),

and for each j=0,...,M−1 and e∈E use exponent vector a_*+j s+e. All exponents are nonnegative. These products w_(j,e) are distinct across and within boxes: the distance between different unperturbed centers is at least ||s|| and the pair perturbation is ≤2R. All degrees are equal by balancing, all residues mod Q are equal by homogeneity, and their log spread is ≤M|l(s)|+2/(128Q)<1/(4Q) for sufficiently large n. Their log heights are at most M T+r R+O_S(1)<τ L, since |j l(s)| and |l(e)| are negligible. In particular all products are ≤B^τ. This is a full small-box supply of N≳h^(r−3) genuinely allowed candidates IN EACH of the M separated slots.

## 3. Common parameter with many occupied (or active) slots, explicit constants

Apply Round 09's prime-form construction to all the products jointly. Fix τ<σ<5/12, choose the exceptional prime e(B) (or 1) from the individual progression estimate *before* forming the common factor, and put

    y=h/(log h)^2,
    A=25 (∏_{5≤p≤y, p prime, p≠e(B)} p)^2,
    x=floor(B/(60 A min w)),
    P_w(t)=A(6(t+5x)+1)w−2,   x≤t<2x.

Eventually e(B) is either 1 or greater than every fixed color and than 5. Chebyshev gives log A=o(L), and log x≥L/2 since τ<5/12. The slope is a_w=6Aw≤B^σ and smooth as required, and all slopes are coprime to e(B). Each intercept is in a reduced class (as in Round 09). The image interval is inside [B/2,B], of length ≍B. All outputs at a fixed t have the same common shift multiplier A(6(t+5x)+1). Prime outputs lie in the required 23 mod30 class, have Q-contact (the log spread is ≤1/(4Q)), and their true history degree and traces agree by the Round 08 cancellation criterion for same-degree supported products. This last property concerns actual primes, not arbitrary exponent words. Reduced ratio numerators are ≤max w≤B^τ. All original Round 09 cluster constraints hold for every pair in the same output set.

For sufficiently large n every fixed color is ≤y and not e(B), so all slopes have exactly the same prime support. Define

    R_y=∏_{p≤y, p prime, p≠e(B)} (1−1/p)^(-1),    ρ_0=R_y/L.

The uniform individual progression estimate (1) of Round 08 and the actual interval length ≍B imply, for every candidate w, ρ_0/2≤Pr_t(P_w prime)≤2ρ_0. Mertens gives ρ_0≍log h/h. We now verify an explicit joint upper constant C_2=10^4, using an ordinary two-form sieve (no hypothesis of independence).

For two distinct products w,w', ignore primes ≤y and primes >y dividing d=|w−w'|>0. At every other prime both slopes are units and the linear forms exclude exactly two distinct residues: their cross determinant is 12A(w'−w). The total reciprocal mass of the omitted primes above y is o(1) uniformly:

    Σ_{y<p≤h} 1/p=o(1) by Mertens since log y=log h−2loglog h;
    Σ_{p>h, p|d} 1/p≤log d/(h log h)=O(1/log h).

Here log d≤τL; the case d=1 has no such divisors. The omitted Euler correction is therefore 1+o(1). In a Selberg upper sieve take D=x^(1/7), z=x^(1/32), use squarefree products of allowed primes y<p≤z and g(p)=2/(p−2). The optimum quadratic main term is inverse G(D)=Σ_{d'≤D}g(d'); its scalar weights have |λ_{d'}|≤∏_{p|d'}(1−2/p)^(-1)≤d' (these p are large). Exact residue rounding gives O(D^6). For clarity the lower bound for G(D) follows by the elementary Euler-product measure with independent inclusions of probability 2/p: its expected log d' is at most 2Σ_{p≤z}log p/p=(2+o(1)) log z=(1/16+o(1))log x <(1/2)log D. Markov yields at least half its mass at d'≤D. Thus the sifted count divided by x is at most

    2 ∏_{y<p≤z, p∤d}(1−2/p) + O(x^(-1/7)).

Mertens and (1−2/p)≤(1−1/p)^2 bound the first term by (2+o(1))(R_y / (e^γ log z))², since the possible exceptional omitted prime e(B) tends to infinity and the other omitted primes have reciprocal mass o(1). In particular log z=(log x)/32≥L/64 and e^γ>1, hence for all sufficiently large n this probability is ≤10^4 ρ_0², as asserted; x^-1/7=o(ρ_0²). This uses a fixed two-dimensional sieve; its exponent rounding and the uniform singular corrections are explicit. All prime outputs exceed z, so ignoring small prime factors in this upper estimate introduces no exception.

For a random integer t in the common interval let k_j(t) count prime successes in slot j, K(t)=Σ_j k_j(t), and let O(t) be the number of slots with k_j>0. Writing C_2=10^4, the above bounds give

    E K ≥ M N ρ_0/2,
    E Σ_j k_j² ≤ M[2Nρ_0 + C_2 N(N−1)ρ_0²] ≤ 2C_2 M N²ρ_0²,

using Nρ_0→∞. Pointwise K²≤O Σ k_j² by Cauchy. Consequently E O≥(E K)²/(E Σ k_j²)≥M/(8C_2). Taking M=8C_2 m shows that some actual integer t has m occupied boxes. Choose one actual prime from each, and the smallest selected prime as pivot. The denominator of the ratio (P_w(t)+2)/(P_wpiv(t)+2)=w/wpiv has exponent vector (a_piv−a_w)_+, exactly the geometry in §1. Thus (P1) follows with 1 included as the pivot denominator. No simultaneous prime lower estimate for m prescribed linear forms was required.

For the stronger active version put M=64 C_2 m and call a slot active if k_j≥Nρ_0/4. The total successes on inactive slots is at most MNρ_0/4, so the mean of the active success mass is ≥MNρ_0/4. Its square is at most the number of active slots times Σ k_j². Another Cauchy application gives expected active slots ≥M/(32C_2)=2m. Since there are at most M slots, at least a proportion m/M=1/(64C_2) of the t's have at least m active slots. Every such slot has ≥Nρ_0/4 ≫h^(r−4)log h actual prime choices, and any selection of one from each separated slot obeys the same anchored metric bound. Extra screens with total exceptional parameter proportion smaller than this fixed constant can therefore be superposed without losing the conclusion. We do not assert arbitrary prechosen moments are compatible absent such a bound.

**Scope.** The separation is fixed in n, not specified at a macroscopic value independent of m; the displayed constants are deliberately conservative. The proof supplies any fixed finite number of slots from an already existing r≥4 list, including the requested 99-point family from 102 known colors. It neither establishes growing cardinality at a fixed separation nor extends the terminal list. The analytic inputs are those of Round 08's individual progression estimate and the two-form upper sieve; the new finite ingredient is the robust same-pivot denominator geometry. No factor-recovery or cryptographic problem is involved.
