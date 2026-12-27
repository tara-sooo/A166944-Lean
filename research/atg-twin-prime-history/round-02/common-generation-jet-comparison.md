# One finite-colour jet apparatus for all distinct-place generations

Paper comparison, not Lean formalization or a proof of twin infinitude. Uses the actual hypotheses/proved population of `distinct-place-generations.md` and the same common polynomial line of `common-root-plucker-grid.md`. This treats one fixed genuine tree, not a separate selection at each place. All the conclusions below are conditional on the finite terminal alphabet when that hypothesis is stated.

Put s=j+1. On the frozen depth h frontier let N_h be the product of the actual labels, with multiplicity. Thus N_h=p(1+O(sqrt(L)/Y)), the terminal exponent vector is common, and all q>Y through these s frontiers occur exactly once overall. Their aggregate log mass A_high=(1+o(1))s log p, more precisely A_high=log D-A_low with D=prod_h N_h and A_low<=s sqrt(L) log Y. Under finite twins the high q are outside the one fixed terminal/leading support S for sufficiently large X. Use the common affine integral line of that earlier note, true point 7. Write Q_h for the sign-normalized product of the actual V_q on the frozen frontier, with Q_h(7)=N_h and positive leading coefficient ell, degree d. This works because every root lies in |Z|<4, so sign at 7 equals sign of the leading coefficient. In finite colours ell is supported on the fixed set S; d is comparable to L with constants depending on the finite terminal set (use the genuine upper envelope M(n)>=n, so log p<=d log max upper twin).

## 1. A genuinely common top-jet observation captures all high q at once

For any genuine high nonterminal q, normalize its polynomial to the positive leading sign. In precisely this line the product of its normalized child polynomials is Q_q-2e(q), where e(q)=±1 is the real sign modulo 6. This is an exact polynomial identity, not just equality at 7. Replacing a high frontier factor therefore changes no coefficient in the first d_q descending terms of the product. Since d_q>=log q/log(max upper terminal), the top coefficients c_k=[Z^(d-k)]Q_h, for k<=K0=floor(log Y/log(max upper terminal))-1, are **common across all s frontiers**. Their common leading coefficient is ell. This uses the finite alphabet for a lower degree bound of each high label and the fixed leading support.

In the common rational polynomial

    F(W)=sum_(0<=h< s) Q_h(7+W)/N_h,

its highest coefficient is z=ell sum_h(1/N_h). Every high q divides exactly one N_h to exponent one. Since ell is a q-unit and all other h denominators q-units, v_q(z)=-1 at each such q. This one scalar simultaneously encodes every generation's high labels, without a separate root reordering, and without powering their denominators by a Taylor order. Its arch magnitude satisfies

    log|z|=log ell-log p+log s+O(sqrt(L)/Y)<-d log3+log s+o(1),

because Q_h(7)/ell=product(7-alpha) in absolute value with every |alpha|<4. In particular it is exponentially small in L under the finite alphabet hypothesis. Each other coefficient in the common top-K0 block is identically a fixed common coefficient times sum_h(1/N_h), so that block cannot by itself give a new nonflattening rank. The single scalar nonetheless has genuine high pole mass (1+o(1))s L. Its rational denominator retains this mass. Its small real magnitude is not a small absolute height.

The same result with a lower Taylor observation, without relying on the top coefficient, is available. Take K=17 ceil(log_3(d+1)). At any high q the unique frontier's normalized polynomial series at 7 has a non-q-integral coefficient among the first K, by the private jet lemma on the actual V_q (the other factors divided by their values at 7 give an integral invertible series). In all other frontiers all these normalized coefficients are q-integral. Choose a single vector a in {0,...,R}^K with #high labels<R<Y. The bad choices for each high q, for which its nonzero residue linear form in a is zero, have fraction at most 1/(R+1), since q>R. The union bound gives one simultaneous choice for all high q. Then the rational scalar sum_k a_k [W^k]F(W) has v_q=-1 at every high q; its arch log positive norm is O_B((log L)^2), by the root disk and binom(d,k)3^(-k). This uses common coefficients; the denominator is not q^K. Again no comparison has removed that denominator's full jL cost.

## 2. Nearly saturated rank comparison of a single common integer rectangle

Take the normalized coefficient table C_(h,k)=[Z^(d-k)]Q_h/ell for k=0,...,K with K>K0, allowing subsequent noncommon coefficients. Let m be its actual rank, 1<=m<=s. Its coefficient denominators divide A^K for the one fixed integer A=lcm of all terminal slopes A_k: every degree deficit k omits k leaf linear coefficients (including entire omitted subtrees), whose product divides A^k. The universal root bound gives |C_(h,k)|<=binom(d,k)4^k. Set E=A^K and form the integral rectangle

    M_(h,k)=E (D/N_h) C_(h,k).

This keeps the complete true generation label and the common coefficient index, and has the same rank m. At every high q the unique marked row is nonzero (leading coordinate C_(h,0)=1), while all other rows are divisible by q. Thus among the m nonzero local Smith exponents the first is 0 and all the others >=1. Uniformly in these high places this gives normalized two-leg first-order soft loss at least (1-1/m) v_q(D) log q per unit lambda. The arch log Frobenius norm satisfies

    log||M||_F <= log D-log p+O_B(K log L+log s),

and the fixed-S clearing cost E has been included. Hence for m=s the lower loss and arch budget have exactly the same main term (s-1)log p. This is much closer than a product of independent generation matrices, whose norm pays s log p with each local comparison separately; it still does not give a strict excess.

More quantitatively define surplus E_extra=sum_(q high) sum_(i=2..m) (v_q(s_i(M))-1) log q. Summing min-valuation bounds for any nonzero maximal minor, then its arch Hadamard bound, gives, for m=s,

    E_extra <= (s-1) A_low + O_B(s K log L+s log s+s sqrt(L)/Y).

Here the small root-comparison error can harmlessly be enlarged by a factor s. This bound is o(L) if s K log L=o(L), using s=O(log L/log log L) and the explicit Y. Thus a single **extra** high-q Smith valuation on a first-arm high place with log q comparable to L would have the desired scale. But in the stated modest-top-jet range there is an exact obstruction to simply asserting it: an m-by-m nonzero minor of the integral table E C has log absolute value O_B(m K log L+m log m). For q above this height, in particular root/rough-first-arm p-scale places if m K log L=o(L), that minor is a q-unit, and E C has full rank modulo q. When m=s, unimodular local reduction then gives the **exact** high-q Smith tuple of M, (0,1,...,1), because the row factors D/N_h have valuation 0 in the unique marked row and 1 otherwise. The actual extra valuation is zero in this range and at these places. A comparison using the true evaluation to create an additional independent drop is needed; the top jets alone cannot provide it. This is a conclusion for the specified matrix, not arbitrary multi-leg observables.

## 3. A finite-terminal common algebra which does keep the true evaluation and the factor products

Use the B (finite) actual terminal variables X_t and their actual true values a_t=6t. Let

    J=Z[ξ_1,...,ξ_B]/(ξ_t^(K_t+1) for all t),   X_t=a_t+ξ_t,
    m=dim_Q J_Q=prod_t (K_t+1),
    tr:J→Z,  tr(F)=[ξ_1^K_1 ... ξ_B^K_B] F.

This is a common finite-dimensional Frobenius algebra with an integral nondegenerate trace pairing (monomial basis and its complementary monomials). The actual occurrence-identification by terminal colour is incorporated in its definition. There are no independent leaf-variable gauges. Every actual parent identity U_q=2-product U_child and every frozen multiplicative relation holds identically in this same J. Let R_h=U_Nh/U_Nh(a), so its constant coefficient is 1. Its coefficients are rational with denominator dividing N_h. Multiplication by R_h is a unit operator over Q; in the degree-ordered basis it is triangular with diagonal 1, determinant 1, and eigenvalues 1. The globally integral normalized blocks D R_h retain all generation labels.

At any high q, all blocks but h(q) vanish modulo q. In the marked block the true constant vanishes as well: (D R_h)(a)=D. The reduction of D R_h is therefore in the nilpotent maximal ideal of J_modq. Multiplication by it kills the highest monomial (and, with higher actual multiplicity, further grades). The same operation is a genuine three-leg tensor

    T_h(b,c,e)=tr(D R_h * b * c * e)

with the original row h retained as its common external label. It is symmetric: the marked multiplication can be moved to ANY of its three J legs without changing this tensor. At the high q all other row blocks vanish, and in the surviving row inserting the highest monomial into ANY of the three true legs gives zero. This is a simultaneous extra degeneration beyond deleting the other rows. If the marked polynomial is zero in the chosen jet quotient the whole marked block vanishes instead; the statement remains valid. It does not require a first derivative to be a q-unit or reselect any branch. The linearized genealogy is not merely a list of unrelated matrices: the same actual multiplicative relations remain in J before taking the trace.

For one variable with K=1 the generic trace tensor of a unit is equivalent under an invertible basis change on one leg to the familiar W support (i+j+k=1); a marked element with vanishing constant but nonzero linear coefficient gives the single rank-one term. For general B,K_t the common trace tensor is the product of these truncated one-variable Frobenius trace tensors. It is not justified to replace its actual geometric value by its universal star upper bound.

The ordinary grouped comparison on this *extra* degeneration has an exact compensating cost. The block diagonal multiplication operator diag(m_(D R_h)) has determinant D^(s m) exactly. In particular the sum of its Smith exponents at any high q is s m, including exponents beyond 1 needed for the nilpotent marked block. The first-order normalized weighted-wire loss is therefore precisely log D after summing all places (with general valuations), and at every nonzero lambda Jensen bounds it by that value. At infinity its Frobenius/operator norm is at least D because each multiplication by R_h has eigenvalue 1, and the true evaluation is a fixed algebra character. Thus the useful -log p arch term from section 2 cannot just be asserted for this multiplication quotient. This explains exactly what would be needed in a genuinely nonflattening trace comparison: an independent simultaneous advantage from the multiple spatial legs and common marking, or a representation retaining the true evaluation without this ordinary multiplication-height cost. No claim of a universal no-go for nonflattening functionals is made. The common Frobenius trace model and simultaneous nilpotent degeneration are real, but a strict adelic budget on them is not established.
