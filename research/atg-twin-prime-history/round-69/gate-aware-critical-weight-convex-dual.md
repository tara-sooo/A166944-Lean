# R69 addendum: optimize the critical leaf weights for the actual residue gate

This is a convex formulation for the finite monoid grammar of
residue-multiset-comb-and-supersolution.md, not a new assertion
about the terminal slope values. In particular the ordinary
entropy-minimizing total leaf mass need not minimize the growth
of a gated grammar.

Suppose there are finitely many individual terminal labels t,
with their actual nonnegative asymptotic leaf slopes a_t
and signed residues in a fixed test monoid S. Let x_t>0 be their
leaf costs and z_t=exp(-x_t). Consider the critical affine slice

    sum_t a_t x_t=1.

The separate actual prime-series theorem is indispensable for
using any choice of x on this slice: only if actual divergence
is supplied at that choice would upper grammar convergence
give the desired contradiction. No finite sample slopes are
substituted for the asymptotic a_t in this implication.

## 1. Convex comb-growth minimization

Use the exact comb B, not its repeat-majorant derivative. Its
edge labels are the nonempty leaf multisets m=(m_t) of
nonnegative integral multiplicities. From the child state
b in J the edge gives the parent

    r=2-b product_t r(t)^(m_t),

provided r in J; its weight is exp(-sum_t x_t m_t).
There may be many different labels between the same states;
their weights sum to B_(r,b). All these sums converge at
every x_t>0. The reachable support from the seed A is
independent of the positive weights.

On this fixed reachable state set, log spr(B(x)) is convex
in x (with the usual extended value if the matrix is
nilpotent). Indeed the sum of weights of all length-n
combs with arbitrary initial and final states in that set
is the sum of exp(-x dot M) over all actual length-n paths,
where M is the accumulated multiplicity vector. Its
logarithm is convex by Holder, including countably many
leaf multiset choices by monotone limits. The n-th root
growth of this sum is the spectral radius, by finite
matrix norm equivalence and the spectral radius formula.
The pointwise limit of these divided logarithms is convex.
Thus minimizing the accessible comb spectral radius on
the critical slice is a convex optimization in leaf
costs. The minimizer of the ordinary scalar leaf mass
sum exp(-x_t) is not proved to solve it.

## 2. A stationary-flow entropy certificate for ALL critical costs

Take a finite-support stationary probability flow on the
actual comb edges in reachable states, with probability
pi_(b,m) assigned to each leaf-multiset edge. Let
pi_b=sum_m pi_(b,m), require that incoming parent flow
equals pi_b, and define

    h = -sum_(b,m) pi_(b,m) log(pi_(b,m)/pi_b),
    mbar_t = sum_(b,m) pi_(b,m) m_t.

The entropy includes the choice of actual unordered
leaf multiset, not just its parent residue. With
the stationary initial law and transition probabilities
pi_(b,m)/pi_b, the log-sum inequality on length-n
paths gives

    log sum_paths exp(-x dot M)
       >= H(pi_b) + n h - n sum_t x_t mbar_t.

For this inequality restrict the full path sum to the
paths of the stationary flow, then apply Jensen to
the ratio of the path weight to its probability.
Stationarity is why the cost and conditional entropy
per step stay fixed. Dividing by n and taking the limit
proves the exact variational lower

    log spr(B(x)) >= h - sum_t x_t mbar_t.              (1)

In particular if a finite accessible stationary flow
satisfies for some kappa>0

    mbar_t <= kappa a_t for every t,    h>=kappa,

then (1) gives spr(B(x))>=1 for EVERY positive critical
choice of x. Such a certificate excludes convergence
of the residue-comb upper grammar whatever critical
leaf costs one chooses. It does not exclude a finite
terminal palette in the actual prime problem. It is a
candidate rigorous way to recognize failure of the
entire cost optimization for a particular finite
residue model. Neither its existence at the actual
slopes nor an asymptotic supply of these flows is
claimed here.

For comparison, in an irreducible accessible block
with positive left/right Perron vectors u,v scaled
by u^T v=1, the ordinary Gibbs edge law is

    q_(b,m)= exp(-x dot m) u_r/(spr(B) u_b),
    pi_b = u_b v_b.

It is stochastic by the left eigenvector equation
and stationary by the right eigenvector equation.
Since x_t>0, the multiset sums have finite moments
and entropy. In this law (1) is equality, as seen
by inserting log q and cancelling the state
terms by stationarity. The exact derivative in
this irreducible block is

    partial_(x_t) log spr(B) = -mbar_t,

from differentiating the convergent edge sum and
the simple positive Perron eigenvalue. At an
interior minimizer on the critical slice, with
that same differentiable dominant block, the
Lagrange multiplier condition is mbar_t=kappa a_t.
This shows what the scalar entropy optimum
ignores. Reducible blocks or boundary costs need
the corresponding subgradient/limit treatment;
no differentiability across a change of block
is asserted.

## 3. Convex feasibility of a full upper supersolution

There is a similar log-convex formulation for the
nonlinear upper map F_theta, including the state-
dependent maximal internal weights. They are
finite maxima of leaf-weight monomials, by the
height/arity reduction in the preceding note.
Consequently log theta_a(x) is convex (or theta_a
identically zero for an unreachable state).

Take positive candidate internal masses U_a=e^(y_a)
on the relevant unit states. The positive expansion

    F_theta(U)
      = A + Gamma((E_L-delta_1)*U)
          + Gamma(E_L*(D_theta(U)-U))
          + Gamma(E_L*sum_(n>=2) D_theta(U)^( * n)/n!)

has no signed cancellation; every term is a
nonnegative sum, product, positive power, or
maximum of the corresponding monomials in
the leaf and state weights. The apparent
subtractions are harmless here: A omits only
the empty and single-leaf choices, E_L-delta_1
omits the empty choice, and D_theta(U)-U
omits only k=1. The remaining series converge
for positive finite x,y since all theta<=rho^2<1.

It follows that log F_theta(U)_r is convex
jointly in x and y wherever the coordinate is
positive; an identically zero coordinate
imposes no constraint. Therefore all inequalities

    log F_theta(e^y)_r <= y_r,
    sum_t a_t x_t=1,    x_t>0

are convex feasibility constraints. The same
argument works for the simpler uniform rho^2
repeat bound since rho is a maximum of the
leaf weights. One can keep all unit states
positive, or restrict to a closed reachable
support if zero coordinates are desired.
Rational tail certificates for evaluating F
can be obtained as in the previous note.

This does not guarantee feasibility; the
exact comb or lower nonlinear obstruction
may already rule it out. It does give a
specific gate-aware weight search not
restricted to the scalar entropy optimum,
and the stationary-flow dual identifies one
way to certify that no critical weight
selection can make the comb converge.
