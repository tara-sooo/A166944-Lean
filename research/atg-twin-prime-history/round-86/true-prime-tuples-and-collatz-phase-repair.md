# Round 86: genuine prime-tuple upper bounds for failed Collatz coalescence

We use the independently checked R83 actual synchronous affine repair and R85 log-free translation tail. This note gives a joint assertion about **true twin-prime endpoints and true ordinary Collatz trajectories**. The upper estimate is at the natural twin-prime scale, without requiring a lower estimate for actual twin counts. It should not be read as a relative statement for an arbitrarily sparse set of twin primes, nor as a proof of either conjecture. No prime distribution theorem or GRH is needed for the upper transfer below. The external mathematical input is the R83/R85 actual repair proof, not a conjectural independent parity model on primes.

## 1. A uniform small-cylinder upper transfer for genuine prime tuples

Fix k>=1 and fixed real constants 0<kappa<1 and gamma>0. Consider k nonconstant integer affine forms A_i n+B_i, with A_i nonzero, that are primitive, pairwise nonproportional, and positive of size at least X^gamma throughout the tested part of (X,2X]. They may have coefficients depending on X. Here primitive means gcd(A_i,B_i)=1; a nonprimitive form divisible by a fixed common divisor would be automatically composite once its value is larger than that divisor, and is not included. Write

    D = |product_i A_i product_{i<j}(A_i B_j-A_j B_i)| >0,
    J(D)=product_{p|D, p>2k+2}(1+C_k/p)

with a fixed sufficiently large C_k. Let q=2^N <= X^kappa, and let E be an arbitrary set of residues modulo q; it may itself depend on X. With L=log X we claim

    #{X<n<=2X : n mod q in E, all k forms genuine prime}
                     <<_{k,kappa,gamma} J(D) (|E|/q) X/L^k.          (1)

If the part of the parent interval on which all forms have the stated size is shorter, the count on it is bounded in the same way by enlarging to the whole t interval after removal of small sieve roots. All counted prime values exceed the sieve cutoff below.

Here is a proof with the relative cylinder mass retained, rather than a full-interval estimate followed by conditioning. Fix one residue r mod q and write n=r+qt. Its integer t interval has length Y=X/q+O(1). In the odd primes ell, let nu(ell) be the number of distinct residues of t on which the product of the affine forms vanishes. Since q is an ell-unit, nu(ell) is independent of r and equals k at ell not dividing D, and it is at most k everywhere. If a prime ell in the sieve range has nu(ell)=ell then every t fails, and the genuine prime count is zero there. Otherwise put g(ell)=nu(ell)/ell on the active primes with nu>0. For squarefree d supported on active odd primes, g(d)=product g(ell), h(d)=product (1/g(ell)-1). CRT gives, for any such d, the number satisfying all its divisibility conditions as Y g(d)+O(nu(d)), where nu(d)<=d. The standard Selberg upper square supported on squarefree d<=R has coefficient lambda_1=1 and can be chosen with quadratic main term 1/G(R), where

    G(R)=sum_{d<=R} 1/h(d).

For clarity, if y_r=sum_{r|d} lambda_d g(d), the quadratic form is sum_r h(r)y_r^2 by the gcd identity for g(lcm). The normalization is sum_r mu(r)y_r=1. Taking y_r=mu(r)/(G(R)h(r)) and inverting yields this exact main term and |lambda_d|<=1/(g(d)h(d))=product_{ell|d}(1-g(ell))^-1. These coefficients are bounded by a fixed power of log R uniformly in the forms: omit primes with nu=0, and treat the finitely many ell<=2k+2 using nu<=ell-1. For all remaining primes use nu<=k. The square's total rounding error is therefore O_k(R^4(log R)^C), using nu([d,e])<=[d,e]<=de. It holds for each r separately. Every all-prime integer in the tested part of the interval contributes exactly one to the square, because its forms exceed R.

Choose a fixed small delta>0 with delta<1/10 and delta<gamma/2, and R=Y^delta. Taking z=R^(1/(4k+4)), the product sum over squarefree d with primes<=z is product(1-g(ell))^-1. Under its normalized reciprocal weight law the expected log d = sum_{ell<=z}g(ell)log ell <= k log z+O_k(1); hence a fixed positive fraction of this total weight has d<=R. This proves

    G(R) >>_k product_{ell<=z, ell active, odd}(1-g(ell))^-1
         >>_k (log R)^k / J(D).

The last inequality uses the ordinary prime harmonic product, nu=k off D, and the finite small primes; each omitted large bad factor costs at most 1+C_k/ell. The rounding term is smaller than Y/(log Y)^k uniformly, since J(D)>=1. Also log Y is at least (1-kappa)L+O(1), and R<=X^delta is below all counted forms. Thus the genuine count for each class is << J(D) X/(q L^k). Summing over E proves (1). Empty E gives zero. In particular there is no additive cost of an entire residue dictionary that could swamp a small E.

For fixed forms J(D) is constant. In general J(D)<<_k (1+loglog(3D))^C by the elementary upper reciprocal prime sum: split prime divisors at log(3D); above it their total reciprocal is bounded, below it use Mertens. This is useful for bounded or polylogarithmic actual cofactors; a power-logarithmic loss is not silently paid by a rare event.

## 2. True twin endpoints share the actual Collatz component and phase, apart from an inverse-square-root natural-scale error

For a fixed integer shift c, R85 supplies a finite **affine**, common-time accelerated merge certificate for n,n+c, with failure Haar mass <=C_c/sqrt N. The finite certificate is determined by the first N parity bits of n (a harmless fixed residue refinement may be included); it is therefore a union of bad residue classes modulo 2^(N+O(1)). On its complement every actual integer in the class has the identical affine word outputs at the same accelerated time N, because once merged the subsequent paths coincide. Equality of the two affine slopes also makes their odd-step counts equal. Consequently the two unaccelerated ordinary Collatz paths have a common actual image at the same raw time N+a<=2N. This is stronger than eventual equivalence without synchronized phases.

Take N=floor(kappa' log_2 X) with fixed 0<kappa'<kappa<1. The common sieve modulus is <=X^kappa and the bad residue fraction is O_c(L^-1/2). Apply (1) to the true pair n,n+2 (or n,n-2), which is the actual twin-prime condition, with c=+2 (or -2). We obtain the unconditional, in the stated R83/R85 paper-theorem setting, estimate

    #{X<p<=2X : p and p+2 prime,
       no common-time affine ordinary Collatz certificate by N}
                        << X/L^(5/2).                  (2)

All true pairs not in this exceptional set belong to the very same actual Collatz orbit component, and have the same actual phase whenever their shared orbit enters a cycle. Their values under any bounded raw or accelerated unit-modulus eigenfunction of ordinary Collatz agree exactly, simultaneously for all such functions. This includes all bounded harmonic observables. The conclusion does not require knowing whether the shared orbit ever converges, and no claim about all true twin pairs is made.

The result extends to every fixed distinct shift tuple h_1,...,h_k whose members are simultaneously prime. For each h_i-h_1 take the actual repair event on n+h_1. The union of the finitely many bad residue classes has total fraction O_{h}(N^-1/2). The same sieve transfer proves

    #{X<n<=2X : all n+h_i prime, not all synchronously affine-merged}
                       <<_h X/L^(k+1/2).               (3)

Hence every fixed prime constellation, for example each true twin pair, has a uniform inverse-square-root saving for the actual noncoalesced part on its natural k-prime scale. The simultaneous common meeting of all the raw paths follows since all accelerated affine slopes and lengths agree on a retained cylinder. Excluded positive integers might still merge by a later time or by an isolated non-affine equality.

For a fixed prime constellation with an independently known lower count comparable to X/L^k this does imply density-one coalescence inside the actual constellation. For twins no such lower is currently supplied: an infinitely sparse or finite twin sequence is entirely compatible with (2)-(3). In particular these are true upper tests, not an application of a density-one result on all integers to an uncontrolled rare pair population.

## 3. Joint terminal gates with the original ATG geometry

A true signed terminal label t and its mate t-2e(t) are genuine primes. A fixed chain of actual inverse prime-history edges with six-unit cofactors a_i>=5 has parent forms obtained by composing U -> 2-e(a_i)a_i U in the signed coordinate U=e(t)t. The genuine primality requirements on t, its mate, and k further parents form k+2 affine forms. Their roots are pairwise distinct: for compositions of nonempty length the last largest product dominates all shorter signed products in the translation, so the intervening constant term is nonzero. Evaluating these compositions at U=2 likewise never gives zero since each magnitude increases by at least a_i|U|-2. Thus the mate root U=2 is distinct from all ancestor roots as well. All coefficients and determinants have at most a fixed power of the product of cofactors for fixed depth k. With bounded or polylogarithmic cofactors the actual sizes are at least Y (up to fixed constants) when t is in (Y,2Y]; actual sign/multiplicity requirements can only narrow the set.

Apply (1) to the actual bad repair cylinders of the **terminal pair** in the variable t, keeping the simultaneous actual primality conditions for all ancestors. A fixed cofactor word contributes at most

    J(D) Y/(log Y)^(k+2+1/2)                           (4)

true configurations. This is an extra inverse-square-root saving at the same joint terminal-gate counting scale of R85, not independent labels or a model upper. It also applies to each orientation after possibly exchanging the pair order. With squared Hilbert path weights summable in each cofactor (height-power s>1/2 as in R85), the mild J(D) factor can be summed absolutely; the R85 truncation/tail argument may then be used for a corresponding Hilbert row bound if it retains the chosen bad terminal rows. We do not claim an all-depth signed lower from this upper.

The common dynamical interpretation is concrete. An ATG terminal 2-cycle flips its pair's anti-phase; the same two actual endpoint integers, except for the bound (2), have **identical** ordinary Collatz phases after finite real synchronized repair. Thus uniform common phase observations on the genuine terminal locus are constrained by two genuinely different dynamics. It is not a simultaneous lower-bound principle producing additional cycles. In particular (2) does not identify a previously unseen true terminal and says nothing about endpoint pairs in the special original signed ATG tensor population unless its additional weights and actual incidences are separately controlled.

## 4. A positive population of true near-full nonterminal edges exhibits the opposite finite-time behavior

There is a direct contrast on actual, not artificial, prime-history edges. In this section only we use the prior R80 real near-full single-parent incidence theorem (Hughes v1 Theorem 36 and published Dirichlet GRH, as precisely stated there). Fix any epsilon>0. Use R80 with M=1, an outer dyad h in (V/2,V], marker start (loglog X)^3, and parent scale X=V Y0 where Y0=exp(O((loglog X)^3)). Take its exceptional exponent E>3. The actual ordinary primes q in this h interval number >>V/log V; all but O(V L^-E) retain the true parent incidence lower

    #{a genuine marker product : X<aq+2<=2X, aq+2 prime}
                  >> Y0/(L H^3),          L=log X, H=log L.

This is the lower for the very same literal candidate set from R80 section 2 and its relative transfer, not an independent assumption about shifted prime tuples. The product a is six-unit, greater than one, and comparable to Y0; in particular a is not in 2^Z 3^Z. Each actual parent p=aq+2 is nonterminal, q is a literal prime child larger than every marker prime, and the high q is unique because q>>a. Thus these real incidences are also distinct true parent roots, with count

    >> V Y0/(L^2 H^3)=X/(L^2 H^3).                         (5)

Their selected child has log-height fraction 1-O(H^3/L).

Consider any one fixed integer a in this actual marker range, and the two ordinary accelerated trajectories of n and an+2. Their finite affine words have respective slopes of form 3^u/2^j and a 3^v/2^ell, with u,v nonnegative integers. They cannot be equal since a is six-unit >1. For a given residue class of n modulo 2^N, both length-N actual parity prefixes are fixed (also for an+2), so for each pair of elapsed times j,ell<=N the equation of their affine values has at most one real n, hence at most one positive integer n, regardless of how large the affine offsets are. There are at most (N+1)^2 time pairs. Consequently the integer starts in the entire dyad with *any* ordinary meeting within N accelerated steps on each side are at most

    (N+1)^2 2^N.                                           (6)

This is an exact numeric-meeting upper, not just nonexistence of an affine certificate. If raw trajectories meet within N raw operations then either their meeting is at an accelerated boundary on both sides or one is at the intermediate even state after an odd multiplication: applying at most one further ordinary halving yields a meeting at accelerated boundaries with both accelerated lengths <=N+1. The same bound with harmless constant factors therefore covers that raw event. Indeed every accelerated boundary is a raw vertex, the only omitted raw vertices are even, and from any common even raw vertex the next halving is a boundary on each side (if already a boundary it is an even accelerated step).

Take N=floor((1-epsilon) log_2 V). Summing (6) over O(Y0) possible integers a in the marker interval bounds the exceptional actual genuine incidences from (5) by

    O(Y0 V^(1-epsilon) L^2).

Their proportion among (5) is O(V^-epsilon L^4 H^3)=o(1). Thus there are >> X/(L^2 H^3) genuine nonterminal prime parents with a literal near-full prime child whose respective ordinary Collatz trajectories do not meet within (1-epsilon)log_2 V steps on each side. This positive population is not merely a conjecturally populated fixed prime tuple.

Compare (2): for actual twin terminal edges the count failing a much shorter fixed-fraction-log affine synchronized repair is O(X/L^(5/2)), at natural twin scale. The positive near-full nonterminal edges in (5), by contrast, overwhelmingly fail even the longer fixed-horizon pairwise meeting test. This supplies a real distinction between the two types of edges through ordinary dynamics, at comparable logarithmic child height. It does not force actual ordinary convergence or a positive supply of *rapidly merged* true near-full edges. In particular the ordinary repair for p and p-2 concerns the whole predecessor integer aq, not its large prime child q: the multiplication a is outside the 2,3 slope group and is exactly the obstruction in (6). A claim of rapid repair for all large selected child labels would contradict the actual population (5), not solve the twin conjecture by transferring the translation theorem.
