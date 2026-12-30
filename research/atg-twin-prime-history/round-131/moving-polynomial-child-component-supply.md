# Uniform natural-scale component transfer to a moving polynomial-size prime child

This supplements the independently checked fixed-child theorem. Use the same R130 paper inputs: Dirichlet GRH for its true-prime short-interval progression mean bound, [PT] for the finite balanced-translation estimate, and [U] for positive upper dyadic mass of each actual component when needed. No unsifted prime TV comparison is applied directly to a fixed-power rough subpopulation.

## 1. Uniform moving-child lower

Suppose C1 has ordinary fraction b_x>=b>0 on the actual dyads (x,2x]. For some fixed 0<eta<alpha_1<alpha_2 depending on b, every actual prime q in [x^alpha_1,x^alpha_2] admits

    >>_b x/(q (log x)^2)                                          (1)

genuine prime parents p in C1, p=5 mod 6, with all of the following simultaneous properties:
- exact v_q(p+2)=1;
- a=(p+2)/q is x^eta-rough, with no factor that is either endpoint of a genuine twin pair;
- the genuine directed proper child is q, and the literal pair p,p+2 has an ordinary balanced merge by floor(log_2 x/4).

All constants and the onset are uniform over q in the indicated band. The residual a has a fixed bounded number of prime factors. The optional condition that q itself be nonterminal makes the entire actual neighbor p+2 terminal-free.

**Proof.** Fix q in the band. Initially impose p=5 mod 6 and just p=-2 mod q, a reduced class modulo Q0=6q. Do not initially pin a unit slot modulo q, which would unnecessarily introduce the density q^-2. Exact valuation will be restored at the end. Put L=log x and

    V_q(z)=product_{3<=ell<=z, ell prime, ell not dividing Q0}
                                         (1-1/(ell-1)),

so V_q(z) is comparable to 1/log(2z) with absolute constants. We will take eta<alpha_1, so q>z, and the residual is automatically coprime to 6. For exact invariant 0<=f<=1, write C_x^q(f,z) for 1/x times the log-weight prime sum on this pinned class, with a=(p+2)/q z-rough and weight f(p).

Use the R130 proof on the moving class, with D=x^delta, h=ceil((Q0 D)^4 L^12), and s=log D/log z. Impose alpha_2+delta<1/20 with strict slack. The combined progression of the pin and any good binary class modulo Q=2^floor(log_2 x/4) has variable interval length comparable to x/(Q Q0) still of positive fixed-power size. For odd primes outside 2,3,q, the two linear forms p and a have distinct roots (a=0 iff p+2=0). Sieve p to the R130 small fixed power and a to z. Omitting the fixed number of primes dividing Q0 has bounded local cost **uniform in q**. The same restricted Euler product and power-small Selberg-square rounding give a per-binary-class upper

    O( x V_q(z)/(Q phi(Q0) L) ).

Consequently [PT]'s bad binary-class fraction for translation j<=h gives the actual pinned-prime log-mass error O(x V_q(z)/phi(Q0) * sqrt((1+log(2h))/L)) when replacing f(p) by its preceding h-site average. No roughness indicator has been translated.

After the interchange, use the upper and lower dimension-one fundamental-lemma divisor weights on the genuine primes in each short interval. For squarefree r from primes <=z coprime to Q0, r|a iff p=-2 mod r. Together with the pin this is one reduced class modulo Q0 r, or equivalently the odd modulus Q0 r/2 since the true primes here are odd. Its phi value is phi(Q0)phi(r). The R130 progression L1 bound applies uniformly as Q0 D<=x^(1/20) for large x. Summing the at most D absolute errors and paying both end strips gives

    | phi(Q0) C_x^q(f,z)/V_q(z) - b_x(f) |
       << sqrt((1+log(2h))/L) + epsilon(s)
          + Q0 D L^2 log(2z)/sqrt(h)
          + Q0(h+D)L log(2z)/x.                                (2)

The third term is explicitly relative: the prime progression L1 error O(x sqrt(h) L^2+h L) is summed over D divisors, divided by xh, and multiplied by phi(Q0)/V_q(z). The end-strip cost O(h L) is divided by the same pinned normalization. The fundamental-lemma error epsilon(s)->0 is uniform since omitting the single q only decreases the dimension product and its Euler factor is bounded. The factor phi(Q0)/Q0 is bounded above and below uniformly.

Choose the fixed s large enough that its error costs <b/8, then choose delta and alpha_2 sufficiently small that the square-root translation error is <b/8 uniformly in q, with the strict modulus slack. Let eta=delta/s; these choices can ensure eta<alpha_2/2 by taking delta still smaller, so choose alpha_1 strictly between eta and alpha_2. The remaining terms in (2) are o(1): sqrt(h) >= (Q0 D)^2 L^6, and Q0(h+D) has exponent less than 1/4+o(1). With f=1_{C1} this yields >>_b x/(q L log z) genuine pinned primes with residual z-rough, z=x^eta.

Now q^2|p+2 occurs on at most O(x/q^2+1) integer positions, which is o(x/(q L^2)) uniformly for x^alpha_1<=q<=x^alpha_2< x^1. Remove all those positions. This restores exact valuation one at a negligible relative cost and ensures q does not divide a.

## 2. Terminal factor and balanced-repair deletions retain the moving-q scale

Write E_all for all actual terminal primes of both signs. Brun gives sum_{t in E_all,t>z}1/t << 1/log z. Only t>z, t!=q can divide the retained a after the repeated-q deletion.

For z<t<=x^(1/4) fix an actual terminal t and write p=q t v-2, with v z-rough. The free interval length is comparable to x/(q t), still a large fixed power of x. The same mixed two-root/one-root Selberg upper on p prime and v rough, omitting 2,3,q,t at bounded cost, gives O(x/(q t L log z)) uniformly. We may omit the original mod-6 pin for this upper. The true harmonic tail makes the total contribution O(x/(q L log^2 z)).

For t>x^(1/4), set a=v t, with v<=3x^(3/4)/q also z-rough. Fix v. The three forms t,t+sigma 2,q v t-2 must all be actual primes, sigma=+1 for a lower terminal and -1 for an upper one. They are pairwise nonproportional (q v>=5 eliminates coincidence even for sigma=-1), and the exceptional primes divide 2 q v (q v +/-1). The ordinary three-root Selberg upper on the actual t interval, of length comparable to x/(q v) >= c x^(1/4), is O(x (log(2L))^C/(q v L^3)). Summing the rough harmonic v mass O(L/log z) gives O(x (log(2L))^C/(q L^2 log z)). Thus both terminal losses together are o(x/(q L log z)), **with the moving q factor retained**, not merely an absolute unpinned estimate.

Finally the fixed displacement +2 binary bad-class fraction O(1/sqrt(L)), times the actual pinned prime/rough-residual upper used in (2), costs O(x/(q L log z sqrt(L))). Removing it gives the literal balanced merge of p,p+2 in C1. The surviving lower is exactly (1), with z=x^eta fixed power and p+2 necessarily composite since a>1 and q>3.

## 3. Natural-scale genuine directed cross-component supply

Suppose the actual primes q in another component C2, excluding all actual terminal primes, have a positive reciprocal supply on the same C1 dyads in the band of Section 1:

    sum_{x^alpha_1<q<=x^alpha_2, q prime nonterminal in C2} 1/q
                               >= b_2>0.                       (3)

This is a legitimate weaker additional assumption for this particular conclusion. One way to obtain it is to take the external natural-density theorem of Leen for invariant sets, [U]'s positive-upper-density result (hence positive natural density d_2), and R130's RH prime component law. Those imply true prime fraction tends to d_2 in all sufficiently large dyads, hence prefix fractions likewise by dyadic summation. Partial summation then gives a harmonic band mass tending to d_2 log(alpha_2/alpha_1). Removing true terminal primes costs o(1) by the classical reciprocal twin tail. If only [U] is assumed, the positive density dyads of the two components need not align, and (3) is not silently inferred. If Leen is added for C1 as well, all sufficiently large parent dyads have its positive mass.

Summing (1) over the actual primes in (3) gives >> x/L^2 **genuine edge incidences** from C1 roots to C2 children on the very same parent dyad. A given p has only O(1/alpha_1) distinct prime factors greater than x^alpha_1 in p+2<=2x+2. Divide by this bound to obtain >>_{b,b_2} x/L^2 distinct actual prime roots with at least one such q child. One can choose one of its actual child edges if a unique marker is wanted. Its literal neighbor is composite, everywhere x^eta-rough, has bounded total factor count and is wholly terminal-free (the chosen q is also nonterminal), while it is in C1 by a finite balanced merge with p.

Under the stated inputs, this supplies a natural-order population of **actual directed polynomial-child transfers** between any two designated components. If the components differ, this is a genuine factor/parent disagreement of component labels even though the additive neighbors share a component. Unlike the fixed-child theorem, it does not rely on a fixed or subpower factor in the parent genealogy. The power margins are still small and component-dependent, however; they are not asserted to meet the particular R124 hard cutoffs or signed weight geometry. No true twin atom or original signed fixed-gap residual is lower bounded by this theorem.
