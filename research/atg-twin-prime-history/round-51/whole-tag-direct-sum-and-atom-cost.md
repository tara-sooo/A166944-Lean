# R51: relabel the two own prime tags by a common source tag, with the remaining atom budget

This continues the R50 numerical matching. There is a further exact way to align the two variable tags without fixing e,n. It makes a conditional whole-tag direct sum concrete, but also shows why the fixed-tag repeated-root gain cannot simply be multiplied by the already small matching row weight.

## 1. A target can recover its own tag from the opposite prime

Use the actual raw determinant z=D a h, z'=D b h', z'-z=kD, a-b=2ek, fixed nonzero k, genuine e,n and N=2eh+3 and N'=2eh'+3. Take a high source prime tag q=N. Fix the target numerical position z' and integer row factor b, and this value q. Eliminating h and a gives the **exact integer equation**
\[
       e\big(z'/D-k(q-2)\big)=(q-3)b/2.                     \tag{1}
\]
Indeed \((q-3)aD=2e(z'-kD)\) and \(a=b+2ek\), so \((q-3)bD=2e[z'-k(q-2)D]\). The right side of (1) is integral since q is odd and is nonzero for q>3.

Suppose, as in a genuine fixed-power rough enlargement of the prefix, all prime factors of e exceed x^sigma_e for a fixed sigma_e>0, with e positive and polynomial height. Each compatible e divides the fixed nonzero polynomial-height integer (q-3)b/2. That integer has O_sigma_e(1) possible x^sigma_e-rough divisors: only O_sigma_e(1) prime-factor occurrences can be at that height, including multiplicity. Given e, (1) determines at most one D (the denominator k(q-2)+(q-3)b/(2e) must be nonzero), then a,z,h,h',N' are determined. Thus for fixed z',b,q there are at most a fixed number of possible target's own whole prime tags q'. No bound of this kind is asserted when e is allowed to have arbitrarily many small factors.

On the other hand, a fixed target's **own** high tag q' determines D,e and the numerical source, hence q, uniquely in the size/unit regime of R50. Therefore one can send each eligible target own-tag state (z',b,q') to (z',b,q). The multiplicity of this relabelling is O_sigma_e(1), not the number of all q values. The map is numerical: incompatible mark lists still have to be excluded by the original graph, not guessed from this relabelling.

## 2. What the fixed-tag operator would reproduce on exact raw support

Assume every source and target is on its exact-count raw carrier, and its actual row factors are read as integers a,b. For q>2U their residues determine them uniquely in the dyad. An eligible source tag q=N determines one raw D,e,b across all numerical edges with gcd(e,D)=1, by R50. Even if an alternate numerical raw edge with the same source q-residue condition were to reconstruct a noncoprime e_i,D_i, the integer slope identity gives \(e_i/D_i=e/D\). Since the eligible e,D is reduced, this implies D|D_i. Both actual numerical raw products consist of exactly J distinct primes in each of the disjoint group palettes; divisibility forces D_i=D, and then e_i=e,b_i=b. This check uses the strict q>4UD_max no-wrap slope size bound and the raw product shapes. It is not valid with comparison free counts.

Consequently, under the supplied raw compatibility and unit conditions, eligible source/target whole-tag support isolates the correct numerical edge even when a mark-independent endpoint envelope includes every compatible actual group subset. After relabelling the target by its compatible source tag as in (1), one obtains a candidate direct sum over source q of R48 fixed-q residue operators with these endpoint supports. The compatible opposite prime q' can be included by the eligibility test of the numerical state. One cannot use this identity to introduce the nonraw homogeneous comparison as the same literal prime. If any of the original smoothness/profile or arithmetic integrality conditions has been dropped before using the fixed-q operator, it must be restored in the definition of the admissible endpoint/edge; uniqueness alone does not prove an unqualified identity of all weighted sums.

If different eligible q' map to one source q at the same target, aggregating their values costs at most O_sigma_e(1) in squared norm. Thus this is an explicit way to avoid a **polynomial number of unrelated q labels** in a direct sum at the level of numerical edges. Existence of an endpoint support decomposition is distinct from obtaining its desired small norm.

## 3. Why the current repeated-root bound is not yet the needed relative contraction

For the raw graph the numerical D atom is C_raw/A_omit. On the eligibility-restricted own-tag matching this gives exactly the corresponding positive Schur upper bound (mark multiplicities are still counted). The jointly weighted endpoint count of the R51 profile-recovery route targets a support norm of order
\[
       \sum_q\|F_q\|^2\ \lesssim\
        (A_{\rm omit}/C_{\rm raw})\,\mathcal S_{\rm joint}
\]
(up to its genuine extra singular factors/scale restrictions), and analogously at the target. The positive matching Schur gain then merely returns the natural joint scale. If one proves less support saving the resultant bound is correspondingly worse.

The R48 nonprincipal repeated-root argument gives a fixed-q scalar contraction arising, before the moment root, from a weight roughly \((N/A_{\rm omit})^{N/2}\) times row costs. Its guaranteed Nth-root gain is only of the order of an inverse square root of A_omit (with the other factors accounted for). Increasing J can make this an arbitrarily high fixed inverse logarithm, but A_omit in the new endpoint norms is the **same** omission number that was increased. Thus applying that absolute contraction on each relabelled restricted support and summing its norms cannot automatically improve the positive C_raw/A_omit bound. Nor may one multiply the two independently established bounds. On a genuinely fixed own-tag edge there is just one numerical displacement and no extra generic shift randomness. A new signed arithmetic mechanism, a sharper joint norm, or a more efficient summation than those bounds is required for a small relative margin.

This is a concrete partial repair to the earlier numerical alignment obstruction and an explicit accounting of the remaining cost. No whole-tag signed transfer, uniform full source positivity under true two primes, or twin-prime conclusion is obtained.
