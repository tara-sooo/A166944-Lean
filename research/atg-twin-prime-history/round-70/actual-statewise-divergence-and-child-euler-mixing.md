# R70: statewise divergence, admissible contexts, and actual-child adelic mixing

This separates a new use of actual weighted divergence in
prime progression states from two limitations of the
finite-residue upper grammar. It uses the same signed prime
history r(p)=e(p)p and internal relation r=2-product of
actual child residues as R69. No prime-root supply is
inferred from a merely admissible product of children.

Throughout suppose the individual terminal set E is finite
for the purpose of testing that hypothesis and all leaf
weights z_t lie strictly between zero and one. Write
w(p)=product of the z_t along the leaves of the actual
tree of p. Internal prime weights satisfy 0<w(p)<=rho^2
with rho=max z_t<1. When using actual statewise weighted
divergence, take it as the separately established or
stated external input for the chosen critical weights.
No finite-sample slopes are used.

## 1. Exact contexts make full grammar convergence all-or-none

Take M a finite product of powers ell^a of genuine terminal
primes (ell>3). Root states are units J of its residue
monoid; leaves have the actual signed terminal residues
and may be nonunits. Only the actual terminal leaf ell
has nonunit residue at the coordinate ell^a; all
internal states are units there.

There is a fixed reset context for a hole of ANY
unit state. Make the hole an internal child along with
a copies of the genuine terminal leaf ell for each
ell^a dividing M. The child product is zero modulo
M, hence the resulting root state is 2, a unit.
There are at least two children and the weight
multiplier is a fixed positive product of leaf weights.
With the hole restricted to an internal child, the
substitution is injective in the unordered multiset
grammar: there is exactly one internal child besides
these fixed leaves.

From a hole of state 2 one can reach ANY prescribed unit
state r by another fixed context. For each ell^a||M let
k_ell=min(v_ell(2-r),a). Attach exactly k_ell copies
of terminal ell as additional direct leaves, with product
A. On every coordinate where k_ell<a, the congruence

    2 A q = 2-r mod ell^a

reduces after dividing by ell^k_ell to a prescribed
unit residue of q modulo ell^(a-k_ell). If k_ell=a,
the congruence is automatic and one may choose any
unit q there. Lift to units at the full prime powers
and combine by CRT. A unit signed residue q mod M
has a fixed actual prime tree: choose a sufficiently
large genuine prime p=1 mod6, p=q modM by Dirichlet.
It is nonterminal under the finite-E hypothesis.
Its actual signed residue is q and its tree is
admissible for our monoid. Include that single fixed
internal tree as another child of the hole and of
the chosen direct leaves. The parent then has
precisely the desired unit residue r.

This second context is again injective on holes:
if two unordered child multisets containing the same
fixed leaves and fixed internal tree are equal,
multiset cancellation makes the two hole trees equal.
No size assumption or distinction between two
factor labels is necessary. Both constructions use
true terminal leaves and one fixed genuine prime
tree; they do not assert the new parent itself is prime.

Consequently for any two unit states b,r the full
admissible grammar mass in r is at least a fixed
positive constant times its internal mass in b.
The constant depends on the finite modulus,
the weights and the chosen contexts, not on the
varying inserted tree. The entire admissible grammar
converges iff any one state has finite internal
mass. Its divergence is therefore homogeneous
across unit states under these hypotheses. This
continues to hold for the exact residue/valuation
flags at fixed prime powers: the second context
imposes k_ell direct copies, with exact k when
k<a and at least a when k=a. In particular
statewise actual weighted divergence does not
by itself generate a stronger partial upper
grammar criterion than global convergence.

## 2. Why simply choosing different critical costs per state fails

Let a_t>0 denote the actual leaf slopes (when the
separate slope theorem supplies their positivity).
One might try to exploit critical divergence at
each residue using a different positive leaf
cost vector c_r at every state, satisfying
sum_t a_t c_(r,t)=1 for every r.

There is an exact algebraic obstruction to the
usual uniformly multiplicative upper proof in
this grammar. For each terminal t and each unit
state b, there are admissible internal trees in
state b with leaf count vectors

    N=m e_t + gamma_b,       m=1,2,...

for one fixed vector gamma_b (depending on t is
allowed). To construct them, use an all-leaf
root with the fixed reset guard and m copies
of t. Its state is 2. Attach the fixed target
context of Section 1 to reach b. Thus the
leaf-count cone of each state contains every
coordinate axis in its asymptotic directions.

Suppose a production wants to charge its parent
with cost c_r and its child tree of state b with
cost c_b. A uniform one-child multiplication
bound even with a fixed prefactor C_(r,b)>0

    exp(-c_r dot N(T)) <= C_(r,b) exp(-c_b dot N(T))

on the admissible child trees would require

    (c_r-c_b) dot N(T) >= -log C_(r,b).

The above axis sequences force c_(r,t)>=c_(b,t)
for every terminal t. The common critical
equality and positive slopes then force c_r=c_b.
The reset and target productions connect the
entire unit carrier, so such a statewise uniformly
multiplicative comparison returns to common leaf
costs. If some slope vanishes, equality is
forced only on the positive-slope coordinates.
If stronger bounds on the leaf-count cones of
ACTUAL prime trees permit other comparisons,
that is additional arithmetic, not a result
from the finite residue grammar. This argument
does not rule out a genuinely coupled or
nonmultiplicative state functional.

## 3. A positive mixing consequence of actual weighted divergence

Here there is a genuine use of the stronger arithmetic
input. Fix M (it can now have arbitrary finitely many
prime factors >3, not necessarily terminals). Assume

    sum_(p prime, p>3, p coprime M, r(p)=b mod M) w(p)=infinity

for every b in J. These are actual prime weights, not
the weights of simulated grammar trees. For primes
p<=Y coprime to M form the actual unordered child
multiset Euler series

    E_Y=prod_p (delta_1-w(p)delta_(r(p)))^(-1)

on the group J and normalize it by its total E0,Y.
Equivalently each actual prime label p has independent
geometric occurrence count with mass
(1-w(p)) w(p)^k for k>=0, in this deliberately
unrestricted multiset measure. This is a definition of
this Euler law, not a hypothesis about the siblings
in a true prime tree. Let mu_Y be the resulting
probability law of the product residue.

For any unit character chi,

    muhat_Y(chi)=prod_p (1-w(p))/(1-w(p) chi(r(p))).

For chi nonprincipal select a unit state b with
g=1-Re chi(b)>0. At p in that actual state

    |1-w chi(b)|^2=(1-w)^2+2w g.

Hence the logarithm of the modulus of its factor
is at most -c_g w for a positive constant c_g.
For example log(1+t)>=t/(1+t) gives a bound
with c_g uniformly positive for fixed g and
0<w<1. Other factors have modulus <=1.
The given divergence in state b therefore forces
muhat_Y(chi)->0. By the finite group Fourier
inversion, mu_Y tends to the uniform law on J.

This conclusion does not follow merely from
the divergence of a relaxed grammar at some
state; it uses the actual weights in each
genuine prime progression. No independence
of actual prime-root residue frequencies has
been assumed or needed. It is the characteristic
function of the newly defined unordered
Euler child measure that is multiplicative.

There is also a quantitative version for a possibly
growing finite M. Put

    S_min(Y,M) = min_(b in J)
       sum_(p<=Y, p prime, p>3, p coprime M, r(p)=b) w(p).

The image of any nonprincipal character is a
finite cyclic group of order at least two.
It contains an element with nonpositive real
part, and hence some unit state b with
1-Re chi(b)>=1. The preceding factor bound
can therefore be taken uniform independently
of M: log(1+2w)>=2w/3 for 0<w<1 suffices.
Fourier inversion gives

    ||mu_Y-Unif(J)||_TV
       <= (|J|/2) exp(-S_min(Y,M)/3).                  (1)

For a growing M this yields mixing whenever
S_min(Y,M) overwhelms log |J|. In particular
a separately proved per-unit residue mass
lower S_min>=phi(M)^(-1) exp(c_j v/ell_j(v)),
v=log Y, M<=v^C, c_j>0, fixed C,j, gives
a superfast error <= (phi(M)/2) exp(
                 -exp(c_j v/ell_j(v))/(3 phi(M))).
The uniformity of that actual arithmetic
lower is an input, not a consequence of
the Euler formula.

## 4. Explicit output submeasure, including actual local direct valuations

Adjoin to the normalized child Euler law the finitely
many exact atoms p=ell for ell|M, omitted in Section 3.
Their independent geometric occurrence counts K_ell
have parameter w(ell). The atom ell has signed residue
e(ell)ell: it is a unit at all other tested prime
powers. Write M=product ell^a.

Replace the nearly uniform unit-product law mu_Y
by the exact uniform law, carrying the total
variation error (1); adjoining the independent
atoms and any deterministic gate do not increase
that error. Conditional on the entire atom-count
vector, multiplication by the uniform unit
product makes each coordinate uniform on its
appropriate valuation class. These coordinates
are independent under uniform CRT units, even
though the fixed atom products have correlated
residues across the primes. Their conditional
distributions depend only on the respective
K_ell and not on the other atom counts.

For the output r=2-product, retain only unit
outputs. The following is the exact resulting
local *subprobability* on unit r mod ell^a in
the uniform comparison. Put

    k=min(v_ell(2-r),a).

If 0<=k<a, the count K_ell must be exactly k.
The product is uniform over elements with exact
valuation k (including the ordinary units
when k=0). Thus the subprobability of that
specific unit r is

    (1-w(ell)) w(ell)^k / phi(ell^(a-k)).

If k=a, the product is zero modulo ell^a;
the output r=2 occurs with probability

    w(ell)^a.

The case k=0 excludes nonunit outputs of the
reflection, which are simply discarded. For
k>=1 the reflected output is automatically
a unit. The total local surviving mass is
therefore

    w(ell)+(1-w(ell)) (1-1/(ell-1)).

The full output submeasure is the tensor
product of these local submeasures, to error
at most (1) in total variation for the gated
actual unrestricted child Euler law. When the
tested primes are genuine terminals, K_ell
is exactly the number of direct copies of
that terminal leaf in the child multiset,
not its total genealogical count. This is
a true residue-state readout on one actual
Euler carrier, with all CRT coordinates
kept together; the same labels are not
independently reselected at different places.

## 5. Positive height-capped source-state flow on real parent progressions

There is a constructive way around the product-height obstacle
for a SELECTED block of true child primes, without claiming
mixing of the full height-conditioned Euler measure. Use the
actual R67 iterlog subcohorts and the R70 uniform unit-state
version at one critical positive cost vector. Let G be its
actual zero-slope charge so that w(q)=q^(-1) exp(-G(q)).
For a fixed stage j>=1 assume on each sufficiently large true
child prime dyad (e^u,2e^u] the separately proved R70 input
in each unit state b mod M: there is a genuine subcohort
T_b, with the same negative bracket

    -B_j u/ell_j(u) <= G(q) <= -b_j u/ell_j(u),

and actual weighted mass

    S_b=sum_(q in T_b) w(q)
                     >= |J|^(-1) exp(c_j u/ell_j(u)),

where b_j,B_j,c_j>0 are fixed and ell_j is the j-th
iterated log. Any fixed polynomial log-factor in this lower
can be absorbed by decreasing c_j at this fixed stage.
Use only fixed M, or M<=u^C for a separately uniform
version of that input (fixed C); the child-scale modulus
bound is important. Every q used is coprime to M.

Equalize the source-state weights without changing any
labels: T=min_b S_b, and for every actual q in T_b put

    wtilde(q)=w(q) T/S_b <= w(q),    W=sum_q wtilde(q)=|J| T.

Then W>=exp(c_j u/ell_j(u)). A single artificial draw
from these genuine child labels with probabilities
wtilde(q)/W has exactly uniform state b. K independent
draws in THIS proposed source-product measure have exactly
uniform product residue, with no claim of independence
for the full true prime histories. The chance of any
repeated prime label is at most

    binom(K,2) max_q wtilde(q)/W.

All q are in the actual dyad and obey the two-sided
deficit bracket, so max wtilde(q)<=exp(-u+O(u/ell_j(u))).
Now put L=log X, H=log L, u=H^2 and
K=floor(L/(10u)). The collision bound is exp(-u+o(u))
and hence o(1/|J|), since log K=O(H)=o(u) and M<=u^C.
Thus for every prescribed product state b the probability
of K distinct actual prime labels with signed product
state b is at least 1/(2|J|) for all large X.

Forget their artificial order. Every distinct actual
squarefree product d of K such primes has exactly K!
ordered representations, each with the same weight.
The signed state is the genuine multiplicative signed
residue r(d)=e(d)d. Since the truncated weights are
bounded by the original ones, we have the actual
weighted source lower

    sum_(d:r(d)=b) w(d) >= W^K/(2 |J| K!).            (2)

Every such d stays in the real height range
exp(Ku)<d<=(2e^u)^K<=X^(1/8) for large X, and
d/phi(d)=1+o(1) uniformly by the child lower height.
All child labels are distinct and their additive
G(d) is between fixed negative multiples of
L/ell_j(u). This is a height-capped, state-specific
positive source constructed directly, not obtained
by conditioning the unrestricted Euler law of Section 3.

Now fix any actual requested parent unit residue r mod M
and the product state b. For every source d in (2) use
the genuine parent progression

    X<p<=2X, p prime, p=1 mod6, p=2 modd, p=r mod M.

Its modulus 6dM is reduced and below a fixed half-power
by a margin. The coprimality (d,M)=1 holds because the
true tags are larger than M. The published Dirichlet
GRH prime progression estimate gives a count
asymptotic to X/(2 L phi(d) phi(M)) uniformly over
these d. This is the usual real AP, not a count of
formal grammar roots.

Write a=(p-2)/d for the actual residual integer.
The R68 uniform fixed even moment bound for G(a) on
the entire true parent progression p=2 modd,
p=1 mod6 gives E|G(a)|^m <<_m L^(m/2).
Take fixed 0<epsilon<1/2 and choose an even fixed
m large enough if needed after the modulus exponent.
The bad proportion with |G(a)|>L^(1/2+epsilon)
is O_m(L^(-m epsilon)). The refined residue
class p=r modM has relative density asymptotic
to 1/phi(M); the bad absolute count on the entire
progression is o of this refined count because
phi(M)<=u^C. Hence a 1-o(1) fraction of the
refined true parents have the SAME residual bound,
without any claimed independence of G(a) and the
residue refinement. As D(p)=d a is composite,
the exact prime-history relation yields
w(p)=w(d)w(a). On these good parents

    w(a)=a^(-1) exp(-G(a))
                   >= (d/(2X)) exp(-L^(1/2+epsilon)).

Multiplying by their count yields for each d a mass
>> w(d) exp(-L^(1/2+epsilon))/(L phi(M));
we used d/phi(d)>=1, and all constants are uniform.
The parent G(p)=G(d)+G(a)+O(1/p) keeps the genuine
two-sided negative bracket at order L/ell_j(u),
since the ordinary residual error is smaller.

Some true parent p may have more than one proposed
source product d. Since each tag q>e^u, the number
of distinct tag primes dividing D(p)<=2X+2 is
at most L/u+O(1)=O(K), and the number of their
K-subproducts is bounded by exp(O(K)). Consequently
the weighted lower after removing all labels counts
genuine distinct root primes, each with at least
one source of the specified state b:

    sum_(p in P_(r,b)) w(p)
       >> [W^K/(K! |J| L phi(M))]
                        exp(-O(K)-L^(1/2+epsilon)).    (3)

The implicit constant does not depend on the chosen
r,b. As log W>=c_j u/ell_j(u), while K log K
is O(L/H)=o(L/ell_j(u)), this is the same positive
iterlog exponent lower exp(c'_j L/ell_(j+1)(L))
after absorbing all displayed logarithmic factors
and decreasing c'_j>0. The subset P_(r,b) depends
on the chosen states, and separate such lower
bounds are not disjoint mass statements across b.

For these very actual parent rows, the signed
residual state is determined exactly:

    r(a) = (2-r) b^(-1) mod M,

because r(a) r(d) is the signed neighbor
r(D(p))=2-r(p). If 2-r is a unit modulo M
this gives a prescribed unit residual state.
If 2-r is a nonunit, a is instead an actual
integer in that nonunit state, not a prime
in a unit progression; the conditional G(a)
estimate still applies to it. At prime powers
the congruence records actual direct valuations
there. This supplies joint genuine parent
state and high-child product state at the
iterlog pressure scale. It does not supply
a prescribed factorization of the residual a,
let alone show that it is a genuine prime.
The positive weights were only thinned in
the proposed child source; both the parent
w(p) and the residual cost on the proven
parents are the original actual ones.

## 6. Precise remaining gap

Sections 3--4 provide an actual-weighted
positive unit-mixing limit from statewise
divergence. Their child measure allows
unrestricted products and arbitrary numbers
of children, with weights given by its
Euler normalization. In particular almost
all its mass may lie at products much
higher than an intended parent dyad. The
unit gate does NOT assert primality of the
reflected product. The number or weight of
genuine prime parents is not the gated mass.

For a concrete height obstacle, restrict the
Euler law to a single child dyad Y<p<=2Y
and put S=sum w(p) on that dyad, C the
total geometric child occurrence count.
Product height <=X forces C<=K=log X/log Y.
For 0<t<1 the elementary geometric
probability generating function gives

    Pr(C<=K) <= t^(-K) product_p (1-w(p))/(1-t w(p))
               <= exp(K log(1/t)-(1-t)S).

If K=o(S), choose t=K/S (with K>=1); the
upper is exp(-S+K+K log(S/K))=exp(-(1-o(1))S).
In the R67 nested source scale log Y=(log
log X)^2, K is of order log X/log Y and
a dyad S>=exp(c log Y/ell_j(log Y)) with
fixed j gives K=o(S). Thus the necessary
product-height event in the unrestricted
Euler law is extremely rare. The available
unconditional Fourier upper cannot be
transferred to this event just by dividing
by its probability; its error bound is
exp(-S_min/3) with S_min<=S/|J|, whereas
the event has the preceding much smaller
probability bound. A height-capped source
must instead be constructed or estimated
directly.

Multiplying the survival factor by the
full Euler normalizer can still give a
very large mass: the latter grows with
the divergent actual prime mass. No
height-restricted relative upper or lower
for the genuine prime-parent map follows
from (1) alone. Section 5 constructs height-capped selected
source blocks and actual parents with
controlled residual charge, but not a
full prescribed residual factorization.
Either a new arithmetic comparison of
the full height-conditioned child law with
actual prime parents, or
a rigorous common-state upper supersolution
at the actual critical weights, would be
needed to force the desired contradiction.
The former is distinct from all fixed-state
divergence and the latter still has the
comb/nonlinear restrictions of R69. This
note proves neither a finite-palette
contradiction nor new twin-prime supply.
