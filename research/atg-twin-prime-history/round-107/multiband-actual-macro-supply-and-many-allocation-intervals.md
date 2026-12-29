# Uniform multiband actual macro supply and many genuine allocation intervals

This strengthens the polynomial-cutoff exact predecessor Chen source and the subsequent restricted-allocation manuscript. A single winning actual macro profile can be required to contain several distinct genuine prime slots at several separated polynomial heights. The number of requested bands and the number of requested slots in each are arbitrary fixed integers. This gives many disjoint lawful Type II row intervals on one same actual positive profile, rather than one interval selected from the smallest residual factor.

We do not prove that such a carrier allocates all row heights, that its full predecessor parity is even, or that its Chen neighbor is a true prime. The fixed and moving invariant-core assumptions are exactly those of the preceding allocation and group-phase notes.

## 1. Common positive actual source and parameter order

Write L=log x. We use the actual Chen source of polynomial-cutoff-exact-chen-stubs-with-bounded-residual.md, with p==11 (mod 12), u=(p-1)/2 and N=p+2 a true prime or a product of two true primes each >=x^(1/8). The low profile consists of an exact squarefree selected d and the exact absence of every other prime <=x^epsilon in u, including the prescribed moving group counts and retained ordinary slots. The weight of this real root is lambda_d>=0. Put

    H_dens = sum_d lambda_d/phi(d).

The source estimates, without log-prime weights, are

    sum_actual_Chen lambda_d >= c0 x H_dens/(epsilon L^3),     (1)
    log d <= C_Q epsilon L+o(L),  min prime dividing d>=L^20.

Here c0>0 and C_Q are fixed independently of sufficiently small fixed epsilon, once the Chen scalar error margins and the extra-mask accuracy have been chosen. The source has H_dens>=L^-C for an appropriate fixed C, and max lambda_d=x^o. Formula (1) uses P_d asy 1/(epsilon L) uniformly, with absolute constants, exactly as in the preceding positive macro-profile note.

Fix arbitrary positive integers M and r. All of M,r, the requested band ratios and band endpoints below are fixed before x. The cutoff epsilon will eventually be made sufficiently small. We may delete every row on which an untracked prime q>x^epsilon occurs with exponent at least two: the raw number of integers u~x divisible by such a q^2 is

    << x sum_{q>x^epsilon} q^(-2) + sqrt x
    << x^(1-epsilon)+sqrt x.

This remains negligible after the x^o profile weight and relative to (1). Thus actual residual prime factors can be assumed distinct.

## 2. A uniform actual omission bound at polynomial height

There is a fixed small kappa>0 (chosen after r and the scalar source constants) for which the following holds uniformly as epsilon is decreased. Let

    epsilon <= a < b <= kappa,

with a,b fixed positive real numbers. Consider the actual subset of (1) on which the untracked residual m=u/d has fewer than r distinct prime factors in the band

    J(a,b)=(x^a,x^b].

Its mass is bounded by

    C_r x H_dens/(epsilon L^3)
                * (a/b) * (1+log(b/a))^(r-1)               (2)

for all sufficiently large x (whose threshold may depend on the fixed epsilon,a,b). In particular C_r is independent of epsilon,a,b. This is an actual positive upper, not a model estimate or an independence assumption on Chen roots.

To see this, fix d and the set A of the j<r distinct true residual primes in J(a,b), with A now denoting their product. All primes of A exceed x^epsilon. The genuine rows under consideration have

    u=d A v,  p=2dAv+1,  N=2dAv+3.

The variable v ranges in an interval of scale V=x/(dA). Choose kappa small and epsilon small so that log(dA)/L<=1/4 eventually; then V>>x^(3/4). For every prime l>=5 outside dA, test the two roots corresponding to p and N being divisible by l, for l<=x^kappa. We also test the root v==0 for all

    l<=x^epsilon   or   l in J(a,b).

This third root expresses the exact omission of other low primes and other primes in J(a,b). Ignoring any additional square restrictions and allowing primes of dA not to be sifted only enlarge the upper. The three roots are distinct wherever they are tested: the two affine forms differ by 2, their intercepts are 1 and 3, and l>=5. The true p and N are larger than the relevant sifting limit, and the actual Chen N has no factors <=x^kappa, since kappa<1/8. Restricting p to its fixed residue mod 12 can be dropped for this upper.

Use the ordinary fixed-dimensional Selberg upper sieve on this free v interval with sufficiently small fixed power x^kappa. The local root counts are 0,2 or 3 and are bounded in dimension by 3, with the standard uniform product bound from Mertens; hence its constant is independent of the choice of extra prime subset. More explicitly the number of points is at most a fixed constant times V times the product

    prod_{5<=l<=x^kappa, l not|dA}(1-2/l)
    * prod_{l in B, l not|dA}(1-1/(l-2)),

where B is the union of [5,x^epsilon] and J(a,b), restricted to primes. Both products are simply the exact local factors of the upper sieve (3 roots relative to the 2-root factor). The free interval length has a fixed power margin, so the usual elementary residue-counting remainder in this upper is negligible (one may choose the sieve level well below V^(1/2) and then choose kappa sufficiently small). The removed pin-prime factors change the product by 1+o(1) uniformly: the least prime of d is L^20, the number of its prime factors is O(L), and A has fewer than r factors each >x^epsilon. Mertens estimates, uniformly in the fixed exponents as x tends to infinity, give

    prod_{5<=l<=x^kappa}(1-2/l) <<_kappa L^-2,
    prod_{l<=x^epsilon,l>=5}(1-1/(l-2)) asy 1/(epsilon L),
    prod_{x^a<l<=x^b}(1-1/(l-2)) asy a/b.

The constants can all be chosen independently of a,b,epsilon; only the eventual x threshold varies. Thus the upper for fixed d,A is

    << x/(d A epsilon L^3) * a/b.

For j<r, sum over the unordered distinct actual primes forming A, bounded above by the ordered reciprocal sum

    sum_{A=prod of j primes in J} 1/A
         <= (sum_{q in J} 1/q)^j
         <<_r (1+log(b/a))^j.

There is no large-factor or exact-valuation restriction on the remaining v in this upper. Finally sum the fixed positive lambda_d over d, using sum lambda_d/d<=H_dens. This proves (2). In particular neither a conditional lower bound for individual d nor any distribution theorem on the actual Chen roots was used; the aggregate source lower (1) is sufficient.

## 3. Force arbitrarily many separated macro slots on the same actual Chen profile

Fix R>1 so large that

    M C_r R^-1 (1+log R)^(r-1) < c0/4.                    (3)

Choose disjoint bands

    b_i=R a_i,     a_(i+1)=4 b_i,    1<=i<M,

with b_M a sufficiently small fixed positive number below kappa. All their endpoints are positive fixed powers. Now choose epsilon still smaller than a_1 and small enough for the source theorem and every necessary low-support margin. The union bound using (2),(3) discards less than one quarter of (1). After the square deletion, a fixed positive fraction of the same actual source has **at least r distinct macro prime factors in every band J(a_i,b_i)**.

As in the preceding macro-profile proof, the number of remaining macro occurrences is bounded by K0=ceil(1/epsilon)+1. Partition the macro prime exponents into a sufficiently fine finite smooth mesh whose bin width is w, including the band boundaries. Prescribe the number of slots in each bin by positive finite decomposition and pigeonhole on infinitely many actual dyadic slabs. One winning profile retains a fixed fraction of the genuine weighted Chen source just constructed. It has r real slots in each of the M specified separated bands; these are not hypothetical ordinary-prime replacements of the actual macro factors. Label any r such slots in each band and denote their exponent boxes by [c_(i,j),c_(i,j)+w]. The finite macro count and exact group multiplicities fix a parity, which need not be the desired predecessor parity.

The full alternative candidate is now the exact retained low and exact group profile, together with all these winning macro slot counts in their fixed bins. The earlier exact-group Fourier projection shows that its candidate mass satisfies X_cand<<x H_low/L, where H_low is the original ordinary retained harmonic mass; the weighted Chen source is >=c x H_low/L^3 on this profile (fixed constants now depend on the mesh and all preceding parameters). The new deletion only lost a fixed fraction, so its natural-scale actual Chen lower >=c' X_cand/L^2 remains valid. We have forced genuine actual positive macro structure at several scales on the same carrier.

## 4. Many disjoint true row-allocation intervals

Reserve one sufficiently small retained ordinary prime slot for the invariant h-core, and reserve every marked group factor in h. The remaining entire consecutive low ordinary suffix has log capacity at least C_low epsilon L, with C_low>0 fixed. Choose a number w0>0 less than C_low epsilon/100 and a macro mesh width w so small that M r w<w0/10.

For simplicity pick just one labelled actual macro slot q_i from each J(a_i,b_i), with lower exponent endpoint c_i in its mesh bin. For any nonempty subset I of {1,...,M}, put precisely these selected q_i, i in I, into e, and all other macro slots in h. Set c_I=sum_{i in I} c_i. For every target row exponent in

    c_I+2w0 <= u0 <= c_I+3w0,                             (4)

the residual above the preassigned genuine e product in log E0=u0 L-K ell H^2 is between (w0-o(1))L and 3w0 L, since the sum of within-bin errors is at most M w and ell H^2=o(L). The fixed-mark version uses its usual O(H) allocation shift. This residual is positive and safely below the available low suffix capacity.

Apply exactly the smooth original greedy allocation on that suffix as verified in positive-macro-profile-and-restricted-actual-allocation.md. The geometric scale invariant is unchanged: at least r0-1 free slots in every subsequent low band have log capacity exceeding the previous step's maximal positive skip residual, and the last scale is O(H). Thus for every candidate tuple the smooth branch decomposition places e in the required E0 L^-C interval. Fourier separation contributes only one extra multiplicative phase per preassigned macro factor, and the total number is fixed. In the actual invariant h-core, all remaining macro coefficient products are still permitted arbitrary bounded log-power residual coefficients and the designated genuine low prime slot is unchanged. Therefore the same fixed public core theorem, and the moving one under its existing universal-coefficient contract, apply throughout each separate interval (4). Exact group multiplicity phases are handled by the previous Fourier-projection manuscript, not by assuming complex phases in a merely real-sign statement.

The intervals (4) are disjoint. Indeed if I and I' have largest differing index j, the difference of their lower endpoint sums has absolute value at least

    a_j - sum_{i<j} b_i - O(M w)
          >= a_j - (4/3)b_(j-1) - O(M w)
          >= a_j/2,

with the first band handled by a_1 directly. We chose epsilon sufficiently small compared with a_1, and w0=O(epsilon), so this exceeds the entire interval width w0. Consequently a single positive actual Chen macro profile has at least 2^M-1 disjoint fixed positive-length row-exponent windows of legal allocation. All row heights can be kept arbitrarily small fixed by choosing b_M small first. This is a uniform statement about all candidate tuples of that observed profile, not merely a different allocation selected independently for each actual Chen root.

The stronger r-slot count also permits pinning any fixed collection of the labelled low macro primes on either side: preassign the chosen e subset, keep the others in h, and use the same smooth residual interval shifted by the sum of selected exponent bins. The total height of all rM special slots is at most r sum_i b_i<=2r b_M, which can be made a small fixed constant. Additional genuine h-side pins of that total height therefore do not exhaust the large free macro product on h. In a RAW comparison the actual remaining free exponent must of course be used after deducting every selected pin and any other genuine scale constraint; the positive source lemma alone gives no RAW bound beyond its independently established hypotheses.

## 5. What this does and does not remove

The new strength is a same-carrier positive actual Chen source with arbitrarily many genuine separated macro slots, each at a controllable small fixed polynomial height, and many legal separated row intervals. The mass surviving the new force comes from the actual three-root sieve omission upper, not from postulating a random macro-factor point process. The number of windows is fixed before x, and their width is O(epsilon), with epsilon chosen after all band ratios. There is no uniform positive lower bound on their total width as M grows. Wide actual macro bins can still leave gaps in subset sums of the higher factors, and the argument does not ensure allocation at every desired row height, dominant largest factor, or full opposite macro test. Forcing r slots in a band uses log R sufficiently large compared with r; this does not give the r comparable to R needed to bridge every adjacent scale greedily.

Most importantly the entire surviving source is still the true Chen prime-or-balanced-semiprime alternative. Our deletion and pigeonhole do not fix the required global parity, nor do they separate true neighbor primes from the balanced P2 outcomes. Hence no new twin endpoint or solution of ordinary Collatz follows. This positive refinement is complementary to, and does not assume, the separate true-prime signed comparison.

