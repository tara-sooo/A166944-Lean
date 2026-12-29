# R61: growing root-of-unity rank gate and an actual mixed prime-source block

The new precise improvements are (i) a uniform higher-character
version of R57, giving a much smaller finite-terminal false range
and composite collision energy; and (ii) a mixed true-prime/conjugate
Type II block with the favorable incidence budget that an
exponent-one-only argument could use. The existing comparison does
not reduce its squared error to this mixed block. We separate these
statements.

## 1. Same actual finite-rank source, higher prime characteristic

Use the actual R56 truncation B=(2X+2)/5 for genuine dyadic roots,
adjusted harmlessly to contain the full actual Q range. In the
shift +1 physical Type II convention let

    P=mn=2eh+1, Q=P+2=2eh+3,
    P'=m'n=2eh'+1, Q'=P'+2.

All relevant integers are units of six. Let E denote the actual
terminal prime endpoint set; in the estimates below assume E finite.
For an integer ell>=2 (prime when interpreting field rank) put

    K_ell(N)=prod_(q<=B, q nonterminal) q^(v_q(N) mod ell),
    f_ell(N)=1_(K_ell(N)=1).

Thus the kernel here remembers all residues of the exponents, not
just their nonzero-prime support. On an actual composite Q in the
dyad every prime factor is <=B, because its complementary integer
unit is at least 5. A prime Q in the dyad is >B and has empty typed
kernel. On the genuine prime-source p, Q=D(p), the triangular
integer inverse of R56 proves exactly the same identity with the
internal occurrence vector: the two-row carrier with rows
(1,0),(1,C_B(p)) has rank one over F_ell iff f_ell(D(p))=1
for prime ell. If D(p) itself is prime >B the terminal row has zero
vector, as before.

For finite E, a composite Q passing f_ell can be written

    Q=s r^ell, s=prod_(t in E) t^j_t, 0<=j_t<ell.

The number of such Q~X is at most

    C X^(1/ell) sum_s s^(-1/ell)
         <= C X^(1/ell) ell^|E|.                         (1)

This bound holds uniformly in ell; the elementary sum bounds the
number of integer r and includes r=1. If ell>log(2X+O(1))/log 5,
all nonterminal exponents in a composite Q are less than ell,
so the gate is exactly the characteristic-zero terminal-support
gate. Then the stronger elementary bound for these composite Q is

    prod_(t in E) (1+log(2X+O(1))/log t) <<_E L^|E|.        (2)

The mapping p -> D(p) on units of six is injective. Therefore on
the actual prime-source, f_ell counts the genuine terminal roots
plus at most the false count (1) or (2). This is about the exact
internal vector of R56, not the R58 F23-zero gate; the latter may
have a much larger, power-sparse false population even under
finite E. For twin infinitude alone, a rank-one lower X^epsilon
with any fixed epsilon>0 would now suffice at any fixed prime
ell>1/epsilon. With a moving prime ell comparable to L and chosen
above the exponent threshold, even a lower exp((log L)^2) along
unbounded dyads would exceed every finite-paletted bound (2).
These are useful weaker targets, not established lower estimates.

## 2. Uniform actual Cauchy pruning at characteristic ell

Assign independent uniform random elements xi_q of the complex
ell-th roots of unity to the actual colored primes q<=B; use
value 1 at all other primes. Let chi be their completely
multiplicative extension. Then

    E chi(N) = f_ell(N),
    E [chi(Q) conjugate(chi(Q'))]
       = 1_(K_ell(Q)=K_ell(Q')).                          (3)

In the genuine R57 allocation take expectation BEFORE the
nonnegative Cauchy quadratic; (3) is its literal off-diagonal
multiplier. No new coefficient for a virtual high slot is
introduced. The physical relation for distinct m,m' gives

    m'-m=2ek, h'-h=kn, Q'-Q=2ekn, k!=0,
    gcd(Q,2en)=1, hence gcd(Q,Q') divides k.

Thus if the collision in (3) occurs, its common kernel c is an
actual positive divisor of k (possibly with prime powers). If
at least one row Q is composite, it has the representation

    Q=c s r^ell, s=prod_(t in E)t^j_t, 0<=j_t<ell.

For fixed k the number of such Q is O(X^(1/ell) tau(|k|)
ell^|E|). This follows by summing the uniform bound
O((X/(cs))^(1/ell)) over the divisors c of k and the finite
terminal residue choices s. Although c and r may share primes,
the representation is an exact parity-of-exponent decomposition
and the upper count needs no uniqueness beyond these choices.
If Q' is the composite row instead, exchange the roles.

For each fixed Q,k the actual P=Q-2 factorization into m,n,
the actual e divisor of (Q-3)/2, and possible d divisors of Q
give only X^o(1) possibilities; h,h',m' are then determined.
All physical branch/slot weights are their already established
divisor-size bounded coefficients (as in R57). This bound is
independent of ell; no factorization into ell colored virtual slots
is being counted. With K0 the actual k range, summing gives

    composite-involved off-diagonal collision energy
      <<_E K0 X^(1/ell) ell^|E| X^o(1).                   (4)

In the R32 unweighted normalization K0~D S with its fixed
log factors and energy scale X S. The ratio of (4) to that
scale is at most

    D X^(1/ell-1) ell^|E| X^o(1).                        (5)

The R45 de-weighted version multiplies both sides by the same
U/S (up to its fixed log factors) and has natural energy X U,
so the ratio is exactly the same. For ell fixed this allows the
power-saving condition D<X^(1-1/ell) with a fixed margin.
For ell comparable to L the composite count is nearly only
K0 times X^o(1). This is an improvement of the actual collision
upper, not a claim that the original allocation supports every
larger D. If the hard gate is applied directly and not via sign
averaging, both kernels must be 1 and c=1 in the above proof.

The old diagonal still survives and needs its own R32 allocation
payment. The surviving both-Q,Q'-prime off-diagonal also still
survives with multiplier one for EVERY ell. In that prime block
d=1, but P,P' are composite Type II row products with both
factors greater than 1, not genuine prime-source twin roots.
Nothing in (4) bounds that signed block.

A soft finite weight is obtained by setting each xi_q to 1
with probability eta in [0,1] and drawing a uniform ell-th root
otherwise, independently. Then f_ell,eta(N)=E chi(N) is

    eta^(#{q colored : v_q(N) not divisible by ell})

and the collision multiplier in (3) is eta to the number of
colored primes at which the two exponent residues differ.
This is an exact simultaneous character average on the same
data; the pointwise excess over the hard gate is at most eta.
On the actual prime-source its total outside the hard gate is
at most eta |P_X|. In an already proved absolute physical-energy
upper the extra unequal-kernel contribution is at most eta
times that same absolute energy. The both-true-prime block remains
unchanged. A soft bias cannot by itself produce its contraction.

## 3. A real true-prime anchor mixed with a composite Type II column

There is a favorable mixed-block count even without graph
contraction. We state exactly what it evaluates. Work in d=1,
fix one eligible separated e dyad of the physical smooth allocation,
and put n=1 on the first end, so P=p=2eh+1 is a genuine PRIME.
Retain the same actual h profile and hard gate f_ell(Q), Q=p+2,
and take its nonnegative input weight. Write A_e for their sum.
The sum over e of these weights is at most X^o(1) T, where T is
the corresponding true prime-source hard mass: the positive
allocation has branch total one per original tuple (or its
already proved divisor-size bounded profile weight). In particular
A_e is not an artificially selected independent virtual mark.

At the other end let B_e be a signed sum over ACTUAL composite
P'=m'n'=2eh'+1 in the same dyad and original full profile,
including its recorded coefficients and hard or soft Q' gate
or a bounded rough comparator. Here n' is NOT fixed equal to 1
and both m',n'>1. The integer P' has at most tau(P') choices
of this divisor split and h' is then fixed by P',e. Its allowable
h' interval has size O(X/e); for each h' the actual remaining
allocation weight is X^o(1) by the same divisor/branch bound.
Consequently, uniformly in the column,

    e |B_e| <= X^(1+o(1)).

It follows that the actual e-weighted mixed block satisfies

    |sum_e e A_e conjugate(B_e)| <= X^(1+o(1)) T.          (6)

Additional true prime masks and fixed class restrictions at the
second end can only reduce this positive upper. This estimate
has the full actual first-end prime-source gate and no low-pin
replacement. Its physical meaning is simpler than the old
n-fixed off-diagonal: only the actual e congruence is shared,
and n' may vary. The price of combining all n' is paid by the
true divisor multiplicity, not by assigning independent full
row/column alphabets. Equation (6) is a mixed-block UPPER;
there is no positive lower for T implicit in it.

## 4. How much weaker the required comparison could be

Suppose an independent actual-model construction gives a positive
mass M=X^(1-o(1)) and the signed comparison on that SAME source
could be expressed, instead of an absolute log-precise error,
as

    (M-T)^2 <= C_X M T + E_X,
    C_X=X^o(1), E_X=o(M^2).                              (7)

Then T>=M/2 or T>=M/(8 C_X) for sufficiently large X, by
subtracting E_X from (M-T)^2>=M^2/4 in the second case.
Thus T=X^(1-o(1)) would follow. A known fixed positive power
bound under finite E could be contradicted with even a fixed
power C_X smaller than the corresponding exponent gap;
for the fixed-ell rank source use (1). The higher-ell version
(2) permits smaller actual lower targets still. One need not
obtain a strict norm contraction approaching one minus an
arbitrarily high inverse log power: a mixed comparison of this
kind would be enough. Equation (6) fits precisely the MT
budget of (7), up to X^o(1), if M has that size.

But the present Type II proof does NOT establish (7).
The original #011/R57 Cauchy fixes the same n in both rows
after the decomposition into the two composite factors m,n.
The n=1 genuine P-prime atom is kept outside that composite
Type II block in the prime-versus-proxy decomposition.
Thus the actual old surviving Q,Q'-prime off-diagonal contains
NO factor of the true P-prime hard-gate mass T: both relevant
P values are composite. Reordering the Cauchy to fix only e
can bring in the mixed block (6), but the expanded square is

    sum_e e |A_e-B_e|^2
      = sum_e e |A_e|^2 + sum_e e |B_e|^2
                    - 2 Re sum_e e A_e conjugate(B_e).

The pure composite/model block |B_e|^2 remains, and the upper
bound (6) on the mixed term is not an upper on that block
(the mixed term even has negative sign in the error expansion).
Dropping the n-fixing also loses the old simple translate relation
m'-m=2ek, h'-h=kn for two composite rows. The uniform collision
proof of section 2 must NOT be reused for that changed square.
Thus this separate, mathematically valid true-prime mixed
incidence does not by itself yield a one-sided comparison.

If at n=1 the Q hard gate is relaxed to small-power roughness,
one can use the single-prime AP plus fundamental-lemma proof
of R59 in its low-pin long-free-margin geometry to obtain
positive prime P and rough Q. If instead Q is required to pass
the present actual hard gate, (1),(2) handle its rare composite
part under finite E, and its true-prime part is exactly the
adjacent prime-pair problem at that end. The GRH AP only
controls prime P; there is no second true-prime lower theorem
in that step. Neither shared marks on h nor a fixed bounded
class mask makes this condition a low-period coefficient.

Finally a subpower-loss target M=X exp(-L^b), 0<b<1,
does not make an independent absolute error O_A(X L^-A)
small for any fixed A. A restricted-cohort relative estimate,
or an actual mixed comparison of the type (7), must still
be furnished on that same source. For the R58 F23 no-terminal
descent count one can broaden the source to F23=o(L) by
R59's fixed-temperature power estimate under power-sparse E,
but the actual low-F cofactor in a marked product is itself
power sparse under that hypothesis. The old absolute sum
over arbitrary cofactors (Hughes Theorem 12) gives no relative
control on that sparse set. These are support/normalization
issues, not the demand for an unnecessarily precise natural
main term.

The new estimates (1)--(6) are exact finite-character and
integer counting statements. The prime-pair comparison (7),
or any independent rank-source positive lower sufficient for
infinitude, remains unproved.
