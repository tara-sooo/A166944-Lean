# Round 82: a large genuine unmarked nullspace even after low-congruence data

R78--81 established very precise actual prime-parent comparisons when an admissible product of real marker primes occurs in the predecessor D(p). They did not touch the unmarked terminal atom. This note gives an exact true-prime-supported reweighting control, invisible simultaneously to **every** such sign-matched marker-incidence statistic and to every low root congruence with modulus up to a small constant times log X. This is a limitation on what those specified data determine, not a counterexample to the unweighted prime law.

We use the published Dirichlet GRH for actual prime AP counts and the ordinary dimension-two Selberg upper sieve. No full-profile #011 carrier result is assumed here.

## 1. Uniform actual unmarked nonterminal reservoir in low congruence classes

Write L=log X, H=log L. Fix a small constant 0<c<1/2, put

    D0=floor(c L),   M=lcm(1,2,...,D0),   z=exp(sqrt L).

By the prime number theorem, log M=(c+o(1))L (or a sufficiently smaller c with the elementary Chebyshev bound works). Thus M stays below X^{1/2-delta} with fixed positive delta. It includes 6. For a reduced residue a modulo M, let e=a mod6 interpreted as +1 or -1. Restrict to classes in which a-2e is also a unit modulo M. These are exactly the relevant type of classes for a terminal prime p in the dyad, since p and p-2e would be genuine primes much larger than D0.

Let U_a be the actual true primes p in (X,2X], p=a mod M, for which D(p)=p-2e has no prime factor <=z. Then, uniformly in these classes,

    #U_a = (1+o(1)) [Li(2X)-Li(X)]/phi(M)
             * product_{3<q<=z, q not dividing M}(1-1/(q-1))
          ≫ X/(phi(M)L) * H/sqrt L.                       (1)

To prove this, the residue class fixes the sign and automatically passes the test primes dividing M. For each other q<=z, the forbidden predecessor root p=2e modulo q is reduced. Joint pins d supported on these primes give an actual reduced class modulo Md, whose GRH prime count is Li-difference divided by phi(M)phi(d) plus O(sqrt X polylog X) uniformly in the class and such d. Use even/odd Bonferroni truncations of fixed large constant times H. The harmonic density sum of q tested is O(H), so the local elementary-symmetric tail after J=C_J H is at most (C H)^{J+1}/(J+1)!, which is <=L^-A for any specified fixed A by increasing C_J. Every d used is at most z^{J+1}=exp(O(H sqrt L))=X^o(1), and the number of moduli and total absolute coefficient weight are also X^o(1). The summed GRH error X^{1/2+o(1)} is negligible relative to the main since M<X^{1/2-delta}. The product of local survivors is comparable to log D0/log z=H/sqrt L, by the ordinary Mertens product and the convergent p^-2 correction. This proves (1), including a relative error tending to zero with the constants fixed.

All primes p in U_a avoid **every** marker prime of the sign-matched R72--81 constructions and, more generally, any bands allowed by the specified Hughes start with total upper log-height <=L^vartheta for a fixed vartheta<1/2. This uses only the z cutoff: every such marker prime is <=z. In particular any incidence D(p)=a_marker h using even one of these primes is impossible on U_a.

Let E_a be the actual terminal primes in the same residue class and dyad. A standard two-form upper sieve for the affine root pair p=a+M j and D(p)=a+M j-2e gives

    #E_a ≪ X/(M L^2) * (M/phi(M))^2.                     (2)

Here the free j interval has length comparable to X/M>=X^{1/2+delta}, and at every odd prime q not dividing M its two roots are distinct. At primes dividing M the two forms are automatically units by the class hypothesis. The uniform progression-root rounding is elementary and independent of the size of M, so a modest fixed-power-of-(X/M) Selberg level pays the errors. The local singular enlargement from primes dividing M is bounded by constant times (M/phi(M))^2; the logarithms of X/M and X are comparable. This proves (2), regardless of the existence of twins.

Since M/phi(M) is of order log D0, the ratio of (2) to the lower bound (1) is O(1/sqrt L). Thus, for every admissible a, uniformly,

    # (U_a minus E_a) >> #E_a

whenever E_a is nonempty, and in all cases there is a large genuine nonterminal reservoir. Every terminal p in E_a is itself in U_a for large X, since D(p) is a prime of size comparable to X and hence exceeds z.

### Fixed-power strengthening

The reservoir can even be required to have no prime divisor of D(p) up to X^eta for a sufficiently small **fixed** eta>0, not merely up to exp(sqrt L). Fix a strictly positive delta_1 with c+delta_1<1/2. Use the dimension-one lower fundamental lemma on the actual prime variable in the prescribed M class, with level X^delta_1 and s_*=delta_1/eta sufficiently large. The local root density is still 1/(q-1) at each tested q not dividing M, and each reduced CRT modulus Md is supplied by GRH. The summed remainder is at most X^(1/2+delta_1+o(1)) (ordinary admissible sieve coefficient bounds suffice), negligible relative to X/(phi(M)L^2) times H by the strict margin. The lower fundamental lemma gives at least a fixed positive fraction of the local survivor main, where now

    product_{3<q<=X^eta, q not dividing M}(1-1/(q-1))
                         asy log D0/(eta L).

Thus the stronger actual rough reservoir has cardinality at least

    c_0 X/(phi(M)L^2) * H/eta

with c_0 bounded below uniformly when eta is sufficiently small (eta chosen after the fixed lower-sieve accuracy). By (2), the ratio of all terminal roots in that same class to this lower bound is O(eta (M/phi(M))/H)=O(eta). Choose eta sufficiently small after c,delta_1 and the fixed sieve constants. There are again more nonterminal rough roots than terminal roots in **every** admissible class, uniformly for large X. The conclusion requires a lower bound only, not a fixed-power rough asymptotic.

Accordingly all the reweighting conclusions below can use the stronger reservoir, if desired. The affected predecessors agree exactly on the entire vector of divisibility tests by primes <=X^eta (all zero), well beyond the marker cutoff. This is an exact control for those low predecessor masks in addition to the root-state and marker-incidence information. Its existence is a positive actual rough-composite supply, not a new twin lower.

## 2. Exact control on the genuine prime support

On the actual primes in (X,2X] let the unweighted count be the measure with weight 1 at every root. For each residue class a which contains an actual terminal, select an injection from E_a into U_a minus E_a (possible by (1)--(2)). All selected target roots may be chosen distinct within and across classes. Define an alternative measure **on exactly the same actual prime-label universe** by assigning weight zero to all actual terminal roots, weight two to the selected nonterminal images, and weight one to every other prime root.

This alternative nonnegative 0-to-2 bounded measure has the following exact properties.

1. Its total weight is unchanged, and indeed its total weight in every residue class modulo M is unchanged. Consequently every root congruence count modulo any divisor of M is unchanged, including every integer modulus <=D0. Any class-dependent sign and bounded test of such a root state are also unchanged, and the corresponding D(p) congruences agree because the sign is fixed modulo 6. With the fixed-power reservoir the entire low predecessor divisibility vector up to X^eta is unchanged as well.
2. Every sign-matched actual marker-incidence weighted sum based on D(p)=a_marker h with at least one prime factor of a_marker <=z whose membership is mandatory is unchanged: neither the removed terminal roots nor their new nonterminal targets admit any such incidence. In particular all the R78--81 selected-band sums with their actual h weights, Fourier history tests, state restrictions, and allowed marker-slot functions are **identical** under the two root measures. This is equality of summands on the affected labels (they are zero), not merely a low-precision approximation. The same conclusion holds for any number of marker schemes whose marker primes are within the indicated cutoff.
3. The terminal mass of the alternative measure is zero, while the original measure has its true terminal mass.

If the original dyad has no terminals, the two measures need not differ; the claim is conditional only in the obvious sense that existing mass can be moved. There are genuine nonterminal elements of U_a irrespective of that existence. The construction uses actual prime roots and genuine predecessor factorizations, not a fake primality labelling or an artificial CRT population.

Therefore complete knowledge of the indicated marked data and low root congruence data, even exact, would not determine the terminal atom among all bounded nonnegative measures on the genuine prime labels. A proof using the fact that the root weights are individually one, or additional unmarked tests, or genuine joint prime arithmetic can certainly distinguish these measures. We do not claim a counterexample to such a proof or to the twin conjecture. We also do not preserve arbitrary wrong-sign shifted counts, the complete raw unmarked history statistics, or the original whole #011 special slot-profile weight A(u). Those are outside this explicitly stated control.

## 3. Interpretation

This reinforces the distinction from relaxed Collatz: very accurate arithmetic-route information about an allowed class of auxiliary-prime moves does not supply a missing primality terminal condition for the unrelaxed ATG process. Even augmenting those marked route statistics with all low root CRT marginals up to a linear logarithmic level leaves an exact terminal nullspace in the above sense; the unseen true-prime reservoir is much larger than its sieve upper terminal mass in each relevant class. The new near-full reachability and full-vector marker laws are valid and useful, but an independent signed **unmarked** comparison, a genuine coupled prime-pair input or a different deterministic terminal forcing mechanism remains necessary. This is a paper argument, not a twin-prime existence result.
