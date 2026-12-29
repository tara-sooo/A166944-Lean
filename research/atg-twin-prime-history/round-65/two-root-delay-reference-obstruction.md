# Round 65: the correctly rescaled two-root delay fails before the boundary argument

This is an explicit diagnostic for adapting the one-root quadratic Jacobsthal result (public OpenAI/math #021, `build/sections/tree.tex` and `functions.tex`) to the twin sieve. It concerns a particular reference/admission method, not an impossibility theorem for twin primes or every two-root sieve. Round 64 already supplied a positive actual two-root tagged stop for a restricted progression range; the question here is whether that stop can simply be inserted into the source's continuous reference tree.

## 1. Correct delay equations, keeping the source's admission threshold

The source gives reference values f_i(r/b)/b, reciprocal harmonic child measure dx/x, and ordinary admission of a lower child only when its ratio is >=2. For a dimension-kappa reference, use child measure kappa dx/x and values f_i(r/b)/b^kappa. Differentiation in the cutoff b of the reference recurrence forces, on the ordinary domains,

    s f'(s)+kappa f(s)=kappa F(s-1),
    s F'(s)+kappa F(s)=kappa f(s-1).                       (1)

Indeed d/db [b^(-kappa) f(r/b)] = -b^(-kappa-1)[kappa f(s)+s f'(s)], while the child on the cutoff contributes -kappa b^(-kappa-1)F(s-1). A lower child omitted by admission has reference zero. Keep the same cutoff beta=2 (or temporarily a general beta>1). Therefore f(s)=0 for s<=beta, and F(s)=A/s^kappa for 1<=s<=beta+1, with positive A; this is forced by the upper equation with the omitted lower children. Continue using (1) above these intervals, as in the source. The normalization A is immaterial to all the following sign comparisons.

For the twin two-root sieve kappa=2, the exact solution on beta<=s<=beta+2 is

    s^2 f(s)/A = 2[log((s-1)/(beta-1)) + 1/(beta-1)-1/(s-1)].       (2)

This follows by integrating (s^2 f(s))'=2s A/(s-1)^2 from beta. In particular with the original beta=2, at s=3 the lower reference and upper reference are

    f(3)=(2A/9)(log 2+1/2),         F(3)=A/9.

Thus f(3)>F(3) by A(2 log 2)/9. This is an outright reversal of a lower/upper benchmark, even after replacing the dimension-one equations by the correct dimension-two equations. It is not just the already observed failure of inserting the old functions into (1).

The derivative sign also fails. For beta=2 at s=3, (1) gives

    f'(3)/A = 1/6 - (4/27)(log 2+1/2) < 0,

because log 2>5/8. For example the strict inequality follows by summing the first four terms 1/2+1/8+1/24+1/64 of -log(1-1/2), whose sum exceeds 5/8. The original positive derivative path process consequently cannot be built from the correctly rescaled reference with unchanged admission.

## 2. Explicit admission cost for this particular reference family

Already at s=beta+1, f(s)<=F(s) would require

    G(beta):=2[log(beta/(beta-1))+1/(beta-1)-1/beta] <= 1.           (3)

G decreases strictly on beta>1 (both log(beta/(beta-1)) and 1/[beta(beta-1)] decrease), with limits infinity and zero. At beta=3, G(3)>1, since log(3/2)>1/3 and the inequality is strict (integrate 1/t between 1 and 3/2). Thus any beta in this unchanged constant-admission family admitting ordered lower/upper benchmarks must be >3. More precisely the unique root of G(beta)=1 lies in (3,4). This is a necessary check only; it does not supply a sufficient admission value, and is not a derivation of the classical optimum beta-sieve threshold.

For comparison, differentiating (1) leads to the source-shaped derivative kernels with changed powers. Put phi_e(s)=s^(kappa+1)f'(s), phi_o(s)=-s^(kappa+1)F'(s). On the ordinary intervals

    phi_e'(s)=-kappa s^kappa/(s-1)^(kappa+1) phi_o(s-1),
    phi_o'(s)=-kappa s^kappa/(s-1)^(kappa+1) phi_e(s-1).

The positive derivative normalization of #021 depends on more than these formal identities: both signed derivative weights must be nonnegative and the corresponding future integrals must yield a probability transition. At kappa=2,beta=2 the explicit negative phi_e(3) prevents that. A change in the stop rule alone (retaining this reference) cannot justify the original regeneration argument. A different reference/admission or a genuinely signed alternative would be needed.

## 3. Scope relative to Round 64's real stop

The Round 64 actual tagged stop is a positive local estimate at residual exponent roughly 2, with both owner products retained when the opposite product is in the tag prime's AP counting range. Such actual local positivity is compatible with this reference failure. The present calculation does not say that positive local stop contributions cannot be combined by a new method. It says that the #021 positive derivative process and ordered lower/upper benchmark at the unchanged critical threshold cannot be imported merely by changing 1/p to 2/p and replacing b^(-1) by b^(-2). In particular it cannot yet make the real mixed stop yield a global two-root bound at the sqrt-height cutoff, where primality of both integer endpoints would follow. No new twin-prime supply is claimed.

## 4. A separate owner-label coverage bound (independent auditor observation)

Fix any selected tuple of distinct primes at a nonempty node. Put v_i=log q_i, A_tot=sum_i v_i, V=max_i v_i. The unconditioned two-owner *reference* labels each selected prime independently and fairly by the two forbidden roots; this follows exactly from the equal CRT masses of all 2^r hit classes, before testing any actual survivors. Let S be the sum of v_i assigned the first owner. If any tag prime in the tuple could satisfy the R64 GRH-level opposite-owner constraint d2<=p^(1/2-epsilon), then necessarily min(S,A_tot-S)<=V/2. Hoeffding's inequality gives, for A_tot>V,

    Pr(reference owner labels have any such possible tag)
       <= min(1, 2 exp(-(A_tot-V)^2/(2 sum_i v_i^2)))
       <= min(1, 2 exp(-(A_tot/V-1)^2/(2 A_tot/V))).             (4)

Equally, if m of the selected primes have log q_i>V/2, all m must share the tag's owner in an admissible labeling, yielding the upper bound 2^(1-m). These estimates are uniform in the number of candidate tags; they do not multiply by a tag-count union bound. They show that the restricted actual stop need not cover a fixed fraction of reference labels at every tuple: an otherwise available node with many comparable selected large factors, or log-product much larger than its largest log-prime, may have very small label coverage. The estimates do not assert the existence or relative mass of such nodes among particular admitted stops, nor describe the distribution of actual survivors. A proof of sufficient total coverage must account for the joint selected-prime geometry, the owner labels, and the signed reference margin. Local positivity alone is insufficient.

## 5. A quantitative budget for below-admission stops

The independent auditor also pointed out a minimal quantitative repair test. Maintain beta=2, f(2)=0, and F(s)=A/s^2 on [1,2], but now attempt to insert a genuine new lower-reference stop profile L(u)>=0 at child ratios 1<=u<=2, where the old upper recursion had omitted those children. In this proposed modified model, on 2<s<3 write s F'(s)+2F(s)=2 L(s-1). The lower equation on 2<s<3 still sees only F on [1,2], so its f(3) is unchanged. Integration gives

    9 F(3)=A+2 integral_1^2 (u+1)L(u) du,
    9 f(3)=2A(log 2+1/2).

A necessary condition for ordered references at s=3 is therefore

    integral_1^2 (u+1)L(u) du >= A log 2.                          (5)

For example, if the supplied profile is bounded above by c A/u^2 throughout this whole range, then (5) requires c>=log 2/(log 2+1/2), approximately .581. The bound is a necessary integral budget for this specific repair, not a sufficient analytic theorem or an assertion that L arises from an actual stop. R64's tagged estimate has its own physical normalization V2(P) and only covers a restricted set of owner products at any ratio; neither its coefficient nor the existence of individual stops establishes (5) in these reference units. A useful future comparison must keep the entire stop-family weight and upper benchmark normalization when evaluating this budget.
Even an L profile large enough to meet (5) leaves f on [2,3] and hence f'(3-) unchanged if F on [1,2] and the lower initial value f(2) are kept fixed. Thus adding only these omitted lower-stop contributions cannot restore the old positive derivative chain; its initial reference data would also need alteration.
