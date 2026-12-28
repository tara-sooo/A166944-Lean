# Mixed exclusive tags on a genuine composite residue fibre

R49 addendum to fixed-high-tag-fibre-moment.md. We extend the actual root-path argument to a squarefree high conductor made of smaller primes and to the two different endpoint tag equations needed for cross terms of a proposed signed Selberg polynomial. We also isolate the precisely valid principal harmonic summation. The common k-dividing factor, small nonprincipal cores, and the full weighted aggregate are not paid by this argument.

## 1. Source and target tags are different partial permutations

In the same lifted determinant notation let a=m', b=m, physical positions z,z'=z+delta with delta=kD, D=D_R D_C. For the +1 original product and +2 neighboring tag, on a compatible reconstructed cylinder

    D_R N_C^{hom}  = (a-b) z/(ka) + 3 delta/k,
    D_R N_C'^{hom} = (a-b) z'/(kb) + 3 delta/k.

These are the homogeneous comparison neighbors (raw D_C=1 gives the literal true neighbors). Let q>=5 be a prime not dividing k or any group prime, and restrict to unit factor/position residues. Then the source-only and target-only high tags give respectively

    source: b/a = (z+3 delta)/z,
    target: b/a = (z+delta)/(z-2 delta).

Each is a partial permutation of (a,z) to (b,z+delta), on the unit domain of its own numerator and denominator and of the two positions. Both tags at once are impossible in that domain: equating the two ratios gives 6 delta^2=0 mod q, contrary to q not dividing kD. This matches the genuine arithmetic fact N2'-N2=2 e k n: if a prime divides both neighbors and is a unit on e,n then it divides k. For q|k the displayed source/target residue maps become the identity (delta=0 mod q), and there is no nonprincipal character gain. Moreover the original tag equation divided by k then requires higher-modulus information; these are the common-pin / principal shared factors of the R27-style arithmetic, not a high-tag residue multiplier. One must not apply unit-coprime tag formulas to them.

Let s be squarefree and prime to k and to the entire group palette. Partition its primes into source-only and target-only subsets, according to the actual exclusive pin choices. On (Z/sZ)^* factor fibres insert the product of the appropriate partial permutation on each prime component, with physical position shifting by the same actual delta. CRT makes a single excised-domain partial permutation (not an independent resampling of positions). Unit residues in both factor coordinates are required; for q above the row range this is automatic from size, or for q below the actual strong rough cutoff on m,m' it follows from that cutoff. Other nonunit configurations are not covered.

This mixed incidence is the algebraic form of the **exclusive** pins in cross terms d_1,d_2 after placing a signed divisor polynomial inside one Cauchy square: primes in d_1/d_2 but not the common divisor demand the source or target tag. Exclusive primes dividing k must still be removed from s and handled with the k-dividing/common pin arithmetic. Primes common to d_1,d_2 at unit e,n necessarily divide k. The construction below does not estimate the signed Selberg coefficients, the diagonal, the common divisor contribution, or the aggregation over all pin products.

## 2. Two genuine affine-root words

Index an alternating closed physical path as before, with even vertex offset u and odd vertex offset v on a forward-oriented segment. In the multiplicative Fourier transform of the factor residue, the source-tag phase on each forward edge is chi_q((z+S+3delta)/(z+S)), and its actual adjoint has the reverse phase. On a closed alternating word the base factors at the even vertices cancel, leaving the source root

    L_source=3v-2u

in the numerator for forward edges and denominator for reverse edges.

For the target tag, the forward multiplier is chi_q((z+S+delta)/(z+S-2delta)), with S the starting even position offset. At a reverse edge starting at odd offset S it is chi_q((z+S-3delta)/(z+S)). Now the base factors at the odd vertices cancel, and the target root

    L_target=3u-2v

occurs in the denominator for forward edges and numerator for reverse edges. The orientation signs are genuinely different, but in either family the condition for a character-order power is that every root has signed multiplicity divisible by the character order. In particular a singleton root cannot occur in a degenerate rational word for any nonprincipal character, including quadratic characters.

For a forward or reverse step, after fixing the actual past location, each root family is a linear function of the next numeric dilation delta with coefficient 2 or 3 up to sign. Therefore an exact **integer** repetition of an earlier root in either family fixes the numerical D uniquely. We use the true source and adjoint atom C_0/A_omit of fixed-high-tag-fibre-moment.md, where A_omit=prod_g binom(J+ell,ell), not an independent shift weight.

## 3. Large composite primitive cores instead of individual no-wrap at every prime

Let N=2R be the moment length of the physical graph. In this section assume

    x^rho <= s <= X x^-c,        prime divisors q of s >= L^A,
    gcd(s,k)=1,                  s coprime to the group palette,
    N log(2+N |k| D_max) = o(L),                                 (1)

with rho,c>0 fixed, L=log x and A a sufficiently large fixed exponent compared with log N/log L. The last condition is available for the original fixed-log-power k and the original group heights since N~L^0.52 and log D_max=O_J(L^d log L), d<0.47. It is **not** automatic for polynomial k. For that latter range the earlier fixed-prime argument can instead be used componentwise if every relevant prime is greater than the entire path-root range, but we do not claim (1).

Fourier transform in the unit fibre of s, with character chi=prod chi_q. Denote by s_chi the product of primes at which chi_q is nonprincipal. We prove the moment for the large nonprincipal core s_chi>=x^rho0, rho0>0 fixed, even if some components are principal.

For either integer root family let r=N-#different integer roots be its number of repetitions. If r>=N/4 for either family, choose N/4 repeated positions and one previous root for each. The original numerical D atom bounds the absolute path mass by

    2 C_0^N 2^N (N/A_omit)^(N/4).                                (2)

The initial model list mass is <=1. This is sequential conditioning on the actual states as in the fixed-prime proof, and handles every root multiplicity without needing a new independent-shift distribution. The factor 2 selects the root family; rounding of N/4 is harmless. In the original many-group palette choose fixed J large enough so this is smaller than any desired L^(-D N), notwithstanding the quarter rather than half exponent. For fixed groups the available degree/mark repetition budget must be checked as before.

Otherwise both root families have r<N/4, hence each has at least N/2 integer singleton roots (a nonsingleton cluster of size t accounts for at least t/2 repetitions). Suppose a prime q in s_chi is bad, i.e. its assigned local rational phase becomes a character-order power after reduction modulo q. Every one of the at least N/2 singleton integer roots of the assigned family must collide modulo q with some other **distinct integer root**; otherwise its local signed exponent would be +1 or -1. There are at least N/4 distinct unordered pairs of unequal integer roots in that family whose nonzero difference is divisible by q. Indeed choose a partner for each singleton; each unordered pair can serve at most two singleton roots.

Charge these pairs over all bad q in each family. Since s is squarefree,

    (N/4) sum_(q bad in that family) log q
         <= sum_(unordered unequal root pairs i,j) log|L_i-L_j|
         << N^2 log(2+N |k| D_max).

Thus by (1) the product of bad primes, over both families together, is x^o(1). This charge does not assume no wraparound at a small member q; the integer differences being divisible by q pay each actual collision. It does not use any relation among random shift weights.

On every other nonprincipal component the classical complete multiplicative Weil bound, after deleting the O(N) excluded unit-domain residues, is O(N/sqrt q). Use the distinct-root polynomial version by reducing exponents modulo the order of chi_q; non-power is precisely the required hypothesis. Principal components have complete residue bound at most one in normalized absolute value. By CRT the entire s-residue mean of the genuine path phase therefore has absolute upper

    (C N)^omega(s_chi) * s_chi^(-1/2) * x^o(1)
        <= s_chi^(-1/2+O(1/A)) x^o(1).

Here omega(s_chi)<=log(s_chi)/(A log L); choose A sufficiently large. Since s_chi>=x^rho0 this is a fixed power saving when (1) holds. The absolute weight of all remaining paths is C_0^N=x^o(1), so their total is power-small even after the Nth-root comparison.

The actual group root CRT replacement extends to these s residues by the same absolute-error proof as in the fixed-q note: for each actual compatible history and each finite damping-polynomial term the rounding summed over the s residues is O(s/X); the active group modulus and number of terms are x^o(1), and the unsigned compatible-path group factor has size exp(-o(L)). Thus the strict global s/X margin pays the error even when the complex phase mean is zero. The absolute group path mass is C_0^N. Combining this with (2) proves the same trace target L^(-D N) for the large-core characters, choosing the original repetition budget as indicated.

Unitary Fourier on (Z/sZ)^* and the exact factor-residue endpoint vectors gives the same Holder cardinality cancellation as for q: transform factor phi(s)^(-1/2) in the pointwise sup bound cancels the phi(s)^(1/(2R)) from summing the selected characters. Locality within z mod |k| blocks and global trace summation work just as before. Hence the large-core mixed-exclusive tag operator has the fixed-conductor arithmetic-endpoint log contraction at its natural vector norm scale. This is **not** a separate statement about the matrix ranks of the actual conductor components, and it does not yield a further reciprocal 1/s relative gain. Conductors with small nonprincipal core are not controlled by this moment estimate.

## 4. Precisely valid principal harmonic summation

For one fixed polynomial-height prime q>2U (so the contributing row factors are units), the principal Fourier coefficient of the actual a-fibre is exactly F_0(z)/sqrt(q-1), where F_0 is the original unsplit endpoint core. If m is uniquely determined by the physical position (as in the strong rough-row near-disjoint setup), this also gives exactly norm-squared ||F_0||^2/(q-1) relative to the fibre norm. The first identity follows by summing the actual a coefficients, not by a uniform residue assumption. The corresponding target identity is the same.

Suppose the original **signed raw-plus-comparison physical operator** A0 has its usual root moment and pairing estimate (in particular in the fixed-log-power k range with the source ideal theorem and its original hypotheses). For a principal character the only new local multiplier is the unit-domain deletion defining the tag partial permutation. On any closed actual path the deleted residue set has at most O(N) roots modulo q. In the global root CRT model of the fixed-q proof, restricting to its complement changes the averaged signed root moment by at most O(C_0^N N/q) plus the power-small CRT errors. This is power-small for polynomial high q and the source N log-scale. Thus the principal **domain-restricted** operator has the same log-small root moment and pairing estimate. Inserting the two exact principal endpoint factors gives

    |principal contribution for q|
       << L^-D/(q-1) * common endpoint norm product.            (4)

For q ranging over a polynomial-height prime interval, sum 1/(q-1)<<1 (one fixed-ratio dyad even costs O(1/L)). With the same genuine endpoint bounds the whole principal sector can therefore be summed harmonically with its relative log saving. This is not a generic Schur multiplication estimate and does not use the scalar fourth moment. The original signed pairing is essential for the log gain here; raw alone gives the principal 1/q normalization, not necessarily the signed saving. Polynomial k is allowed for the separate nonprincipal absolute moment only under its conditions, and needs an independently verified extension of the original signed graph statement for use in (4).

Likewise for a composite modulus s with **every prime polynomial-high**, actual unit-factor fibres and an already valid original signed pairing, the deleted q domains cost O(N sum_(q|s)1/q) in the original root average. This is power-small, so the principal normalization 1/phi(s) enjoys the same relative logarithmic gain. Summation over specified s then costs exactly the corresponding harmonic coefficient sum sum |weight_s|/phi(s), which has to be verified for the proposed signed polynomial. For a product of compact log-power primes, s may itself be polynomial-height but the union domain deletion is merely log-small, not power-small, and the crude absolute path mass cannot absorb it. No extension of (4) to that mixed principal/small-core situation is asserted.

The remaining nonprincipal sectors, including the large-core contraction of section 3, do not carry the relative reciprocal 1/q or 1/s saving merely from these arguments. The summation of all high prime tags or all exclusive pin products in a raw or signed polynomial comparison remains a genuine arithmetic task. The homogeneous comparison neighbors are not the literal neighbors on nonraw patterns. Twin-prime infinitude remains unproved.
