# R69: exact finite-residue unordered-tree criteria, comb obstruction and refinement

The objects in this note are finite residue-state grammars. The
critical weights for actual prime histories are supplied by the
separate finite-terminal hypothesis and charge-distribution input.
A verified convergent upper grammar at those actual weights would
be useful. The present finite sample does not establish it, and
does not establish the limiting leaf weights of a hypothetical
finite palette.

## 1. The actual carrier and its nonnegative monoid algebra

Suppose the set E of individual terminal primes is finite. For
each t in E let z_t be its positive leaf weight, with rho=max z_t<1.
For an actual prime p>3 write e(p)=+1 or -1 according as p is
1 or 5 mod 6, and r(p)=e(p)p. If p is not terminal and its
eligible neighbor D(p)=p-2e(p) has actual prime factors q counted
with multiplicity, then

    r(p)=2-product_q r(q).

Indeed the product of the signs e(q) is e(D(p))=-e(p).
The tree of p has one leaf t for each terminal occurrence;
its weight is the product of its individual leaf weights.
A nonterminal has at least two children. The actual children
are an unordered multiset of smaller prime labels. The
tree, with its leaf labels, determines r(p), so distinct
actual prime roots inject into such canonical trees.

Choose any finite set of genuine terminal primes as test
moduli, with squarefree product M, and use the finite
multiplicative monoid S=Z/MZ including all zero-divisor
states. Let J=S^* be its units. Every actual nonterminal
root is a unit at these places. One local rule therefore
gives an exact upper grammar: for any multiset of at least
two children of residues a_i, produce the residue
2-product a_i if this is in J. Leaves have their actual
signed residues and may be nonunits. This does NOT assert
that a formally admissible root is prime.

Write delta_a for the monoid basis and * for monoid
convolution. The identity is delta_1. Let Gamma be the
positive linear map

    Gamma(delta_a)=delta_(2-a) if 2-a in J, else 0.

Use the vector L= sum_t z_t delta_(r(t)), and the exact
leaf multiset Euler series

    E_L = product_t (delta_1-z_t delta_(r(t)))^(-1).

The inverse denotes its convergent nonnegative geometric
series, not a passage to the group of units. The total
mass is E0=product_t (1-z_t)^(-1). The all-leaf internal
seed vector is

    A = Gamma(E_L-delta_1-L) >=0.

Distinct leaf labels having the same residue are still
distinct Euler factors. Convolution retains their
multiplicities correctly.

## 2. The exact comb operator gives a necessary test

For v a vector on J extended by zero to S, put

    Bv=Gamma((E_L-delta_1)*v).                         (1)

This is NOT a linearization assumption about generic
trees. It is the exact operator for internal vertices
with exactly one internal child and any nonempty leaf
multiset. A comb is an all-leaf internal root followed
by a chain of such grafts. Because each graft has one
and only one distinguished internal child, the unordered
description is injective: combs at different heights
or with different ordered-by-depth graft multisets are
different trees. The type weights multiply. Consequently
the full admissible internal tree mass is at least

    sum_(n>=0) B^n A                                  (2)

coefficientwise, with all terms nonnegative.

In the exact residue basis there is a convenient formula.
For b,r in J,

    B_(r,b)=(E_L-delta_1)_( (2-r) b^(-1) mod M ).

There is only one residue on the right, since b is a
unit, even if 2-r is a zero divisor. Thus no artificial
choices of inverses at nonunits occur.

Let R(A) be all states reachable from the positive support
of A under this finite directed matrix. The series (2)
converges iff the spectral radius of B restricted to R(A)
is <1 (if A=0 the seed is absent). For the converse use an
accessible irreducible block with spectral radius >=1:
some positive mass reaches it, and its positive left
Perron vector shows that the total mass of subsequent
terms is bounded below at radius one, or grows at radius
greater than one. Periodicity of the block is irrelevant
to this argument. Thus radius >=1 on reachable states
rigorously excludes convergence of the residue grammar,
not convergence of the actual prime series.

Increasing the set of tested residue primes can only
delete combs, not change their weights. In particular
the accessible exponential mass-growth radius
limsup_n ||B^n A||_1^(1/n) is nonincreasing under
refinement of the modulus, even though the state
spaces themselves change. There is no converse
assertion from this monotonicity: a finite list
of large radii cannot justify extrapolation to a
larger residue modulus.

For reference, the uniform average of the column sums
in (1) has a closed exact formula. For a fixed child
product a, the fraction of b uniform in J whose
output 2-ab remains a unit is

    prod_(ell|M, a != 0 mod ell) (1-1/(ell-1)).

In the normalized full leaf Euler law, the occurrence
counts of different actual leaf labels are independent
geometric variables, and a product vanishes modulo
a tested prime ell precisely when its unique leaf
label ell occurs. These zero events are independent
over the tested primes. Hence with
g_ell=1-1/(ell-1),

    |J|^(-1) sum_(r,b in J) B_(r,b)
      = E0 prod_(ell|M) [z_ell+(1-z_ell)g_ell]
                     -prod_(ell|M) g_ell.              (3)

Only the zero events were used, not independence of
the unit residues across places. Formula (3) is
not in general a lower bound on spectral radius:
the gate is non-symmetric and may concentrate
successive mass in different states. The exact
reachable test (2), or a proved Perron/positive
vector inequality, is required.

## 3. Lower nonlinear criterion, even when the comb radius is small

Let x_h be the internal tree mass with internal height
at most h in the admissible grammar, x_0=0. The exact
multiset of internal children, with weights w_tau and
residues a_tau, has Euler logarithm

    sum_(k>=1) (1/k) sum_tau w_tau^k delta_(a_tau^k).

All the terms are nonnegative and the k=1 term is
x_h. It follows that the lower monotone map

    F0(x)=Gamma(E_L*exp_*(x)-delta_1-L-x)

is a lower bound for one grammar step. Its subtraction
can be rewritten positively as

    F0(x)=A+Bx+Gamma(E_L*(exp_*(x)-delta_1-x)).

Starting at zero, its iterates are lower bounds for
the corresponding x_h. If these lower iterates are
unbounded, the grammar diverges. Bounded lower
iterates do not prove convergence of the grammar.

There is also a finite positive-functional
nonlinear obstruction, not requiring extrapolation
of a numerical iteration. Choose a strictly
positive row vector phi on J with phi B>=b phi
componentwise (or a restriction to a forward-closed
state set supporting all iterates). Put

    a=phi A,
    c=min_(r,s in J)
      phi Gamma(E_L*delta_(rs))/(2 phi_r phi_s).

Any finite total grammar mass x, being at least
F0(x), must obey

    y=phi x >= a + b y + c y^2.                        (4)

The quadratic term comes from the k=2 term in
exp_*(x), i.e. unordered internal pairs, not from
counting two different prime selections at a
place. If a>0, b>=1 already contradicts (4).
For b<1 and c>0 the inequality is also impossible
when (1-b)^2<4ac. This provides an exact
divergence certificate using finite matrix
inequalities even if the comb radius is below
one. It does not imply actual prime-tree
divergence beyond the given external input.

## 4. Upper supersolution and state-dependent repeated-child weights

An internal child tree has weight <=rho^2.
For x_h its exact Euler logarithm is at most

    D(x_h)=sum_(k>=1) rho^(2(k-1)) psi_k(x_h)/k,

where psi_k pushes delta_a to delta_(a^k).
All statements are coefficientwise. Then

    F(x)=Gamma(E_L*exp_*(D(x))-delta_1-L-x)

is a valid monotone upper map, because

    F(x)=A+Bx+Gamma(E_L*(exp_*(D(x))-delta_1-x))

and D(x)-x is a positive linear map. A finite
nonnegative supersolution x>=F(x) bounds every
height by induction, and proves convergence
of the upper grammar. In particular the actual
prime-tree mass is at most ||L+x||_1. If the
critical actual prime series is independently
known to diverge, such a supersolution at
THOSE weights would contradict a finite palette.

We can decrease the repeat majorant by a residue-
dependent maximal internal child weight theta_a.
This has a genuinely finite exact definition and
computation for a finite leaf set. For each unit
state a define theta_a to be the maximal weight
of an admissible internal tree at a, or zero if
none exists. A maximum is attained:

* If an internal residue repeats along a root-
  leaf path, replace the ancestor subtree by
  the internal descendant of the same residue.
  This preserves the state at every earlier
  vertex, remains internal there, and strictly
  increases the weight since a proper nonempty
  collection of leaf weights <1 is removed.
* If an internal node has k>|S|+1 children,
  order its multiset arbitrarily and consider
  its first k-2 prefix products together with
  the empty prefix. Two have the same residue.
  Deleting the intervening children preserves
  the final product by associativity, even
  at zero divisors; at least two children
  remain. Again weight strictly increases.

Repeated reductions decrease the number of
leaves, hence terminate. Thus internal height
<=|J| and arity<=|S|+1 suffice for the maximum.
A finite max-times dynamic program computes it:
start with no internal states, at each depth
take the larger of the best actual leaf and
best available internal weight for each child
residue, and maximize the product over lengths
2,...,|S|+1 with prescribed child product 2-a.
Repetitions of a child tree are allowed; the
multiset restriction does not require distinct
children. Keep earlier maxima. At depth |J|
all theta_a are exact. This finite definition
does not need an analytic distribution of the
actual prime labels.

Use theta entrywise on unit states (coordinates
that are never reachable can remain zero) and put

    D_theta(x)=sum_(k>=1)
                  psi_k(theta^(k-1) . x)/k,

with theta^0=1. This is again a positive linear
majorant of the actual internal Euler logarithm,
and <=D since theta_a<=rho^2 at every state.
The upper map F_theta replaces D by D_theta.
Its positive derivative at zero is

    B_theta^* x = Gamma(E_L*D_theta(x)-x)
                = Bx+Gamma(E_L*(D_theta(x)-x)).

If this derivative has accessible radius >=1,
that particular upper supersolution test cannot
succeed from A, because F_theta(x)>=A+B_theta^*x.
This is NOT necessarily a divergence criterion
for the real admissible grammar: the repeat
upper approximation may cause the excess.
The exact comb operator B from Section 2 is
different.

For a fully explicit sufficient test, choose
v>0 on J, R>0, and put

    a0=max A_r/v_r,
    b0=max (B_theta^* v)_r/v_r,
    c0=max Gamma(E_L*(exp_*(R D_theta(v))
                   -delta_1-R D_theta(v)))_r/(R^2 v_r).

For 0<=t<=R, positivity of the exponential
series and (t/R)^n <=(t/R)^2 for n>=2 give

    F_theta(tv) <= (a0+b0 t+c0 t^2) v.

Thus any t in this interval with
a0+b0 t+c0 t^2<=t supplies a rigorous
finite-residue supersolution. Merely having
the derivative radius <1 is insufficient;
a0 and the nonlinear term must also be paid.
A useful refinement is to choose v using a
finite Perron or resolvent positive vector,
rather than a constant across all residues.

## 5. Exact tensor transform including the zero states

For each tested prime ell fix a generator of its
unit group. The ell multiplicative functions
consisting of the global constant 1 on the whole
monoid F_ell and all ell-1 unit characters
extended by zero at 0 form a complex linear
basis of functions on F_ell. All are monoid
characters; the constant 1 is DIFFERENT from
the principal unit character extended by zero.
The associated transform of a coefficient
vector is the global mass followed by the
ordinary discrete Fourier transform of its
nonzero residues in group order. Inversion
recovers the unit coefficients by inverse DFT,
then the zero coefficient by subtracting their
sum from the global mass. Thus the transform
is invertible even with zero divisors.

By CRT take its tensor product over ell|M.
Monoid convolution is diagonalized, hence
exp_* is pointwise exponential in these
coordinates. Under psi_k, each transformed
coordinate indexed by a tuple of multiplicative
functions is replaced by the coordinate
indexed by their k-th powers. The global
constant remains global; the k-th power of
an extended unit character remains an extended
unit character (possibly the principal unit
character, not global). Gamma is the explicit
residue reflection 2-a followed by deletion of
nonunit outputs, applied back in the residue
basis. Entrywise multiplication by theta in
D_theta also occurs in the residue basis.

There are simple rigorous finite truncation
bounds if a numerical certificate is desired.
For the exact finite leaf Euler, truncate every
geometric series at degree K. The result is a
coefficientwise lower bound with L1 tail <=
E0 sum_t z_t^(K+1) <= E0 ||L||_1 rho^K.
For D_theta(x), truncation at k=K has L1 tail
<=||x||_1 rho^(2K)/((K+1)(1-rho^2)).
For exp_*(V) with V>=0 the L1 tail is exactly
bounded by the ordinary scalar exponential
tail at ||V||_1. Thus all vector inequalities
above can in principle be certified by exact
rational interval bounds without treating
floating point output as a proof. The present
sample diagnostics below use floating point
only.

## 6. Finite sample diagnostics, not asymptotic information

For illustration use the lead's rounded finite
leaf occurrence weights from roots in the
dyad X=2^24. There are 187525 labels in this
sample, with total optimized leaf-weight
estimate about 1.010040985 and max weight
about .3154887115. The numerical exact
leaf multiset mass (geometric series
truncated at negligible numerical tail)
is E0 about 3.003229. See
residue_comb_sample.py for the direct
CRT FFT computation using these SAME
sample weights, not newly estimated
independent local weights.

For the indicated tested moduli the power
ratios of the exact comb operator B and
the uniform-rho upper derivative B^*
stabilized numerically as follows:

    M                    B            B^*
    5                 1.760434      1.904195
    7                 1.769385      1.899895
    11                1.831876      1.979719
    35                1.552235      1.667448
    385               1.417929      1.524343
    5005              1.312788      1.413211
    85085             1.235324      1.327567

The lead's independent floating point probe
also obtains B about 1.171170 for M=1616615
and an unbounded-looking lower nonlinear
iteration in this six-gate sample. These are
exploratory finite sample numbers, not certified
spectral inequalities, limiting terminal
slopes, or actual grammar results at the
hypothetical optimized infinite-X weights.
Even in this sample the residue gates reduce
the comb growth substantially but do not
yet suggest a convergent small-gate upper
grammar. For more gates neither the sample
behavior nor (3) alone gives a sign.

The useful rigorous outcomes here are the
exact signed-residue carrier including zero
states, the necessary comb and nonlinear
tests, and the tighter state-dependent
upper supersolution. Whether a supersolution
exists at the actual critical weights, or
whether different arithmetic restrictions
are essential, remains unresolved.
