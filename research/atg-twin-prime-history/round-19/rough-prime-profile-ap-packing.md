# Short actual prime progressions with matched private first branches

This note checks the Round-18 balanced thermal tuple construction
against two explicit external analytic inputs and gives a strengthened
packing result. The residual primes are genuine; no factor-search
procedure, heuristic independence, or ideal prime labels enter.

## 1. A polynomially rough cofactor in each balanced thermal tuple

Let P be a supplied fixed finite set of r genuine terminal endpoints,
W=prod P. Fix 0<s<1/2, and let A be one actual P-supported tuple
with all exponents positive and A comparable to B^s. For example use
any one of the balanced tuples from THERMAL-LATTICE-SADDLE, with
s=s_r(d)<1/2. Put L=log B, H=log L, Y=B/A.

Choose fixed theta,xi with
```
0<2 xi<theta<1/2-s.
```
Take u in ((B/2+2)/A,(B+2)/A] and p=Au-2, prescribing
```
u=A^(-1) mod 6,        u=1 mod q for every q in P.
```
These finite conditions are compatible by CRT since A is prime to 6,
and force p=5 mod 6 and exact P-content A in p+2.
Write Q=6WA. The single resulting class p mod Q is a unit:
p=-2 mod every q in P, and p=5 mod 6.

**Prime input:** use Dirichlet GRH, in the form of Montgomery–Vaughan,
*Multiplicative Number Theory I*, Corollary 13.8
([primary book, printed p.426](https://ndl.ethernet.edu.et/bitstream/123456789/23715/1/Hugh%20L.%20Montgomery.pdf#page=445)).
For a unit class mod m with m<=B^eta, eta<1/2, the ordinary prime
count in this dyad is (li(B)-li(B/2))/phi(m)+O(sqrt B L).
The same log-weighted formula has O(sqrt B L^2). These are conditional
on GRH, or on accepting the official December 11 Dedekind-ERH
preprint's Dirichlet case, which is not reproved here.

For each squarefree t<=D=B^theta built from primes ell not dividing Q,
the extra condition t|u is p=-2 mod t. This is another unit class, and
CRT combines it with the chosen class mod Q. The count of actual u
with p prime and t|u is therefore
```
X g(t)+R_t,   X=(li(B)-li(B/2))/phi(Q) asymp_P B/(A L),
g(t)=1/phi(t),    |R_t| << sqrt B L.
```
The modulus is Q t=O_P(B^(s+theta))<B^(1/2-epsilon), with fixed
epsilon>0. For ell outside the fixed primes dividing 6W,
g(ell)=1/(ell-1), and the dimension-one product condition of
[Iwaniec, Rosser's sieve, Acta Arith. 36 (1980), Theorem 1]
(https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf)
follows by Mertens and the bounded product quotient with 1-1/ell.
All excluded primes are fixed, although Q grows.

Apply the ordinary lower linear sieve of level D at z=2 B^xi.
The parameter log D/log z tends to theta/xi>2, above its lower
sieving limit. Its main term is comparable to
X prod_{ell<z,ell not|Q}(1-1/(ell-1)) asymp_P B/(A L^2).
The total remainder is at most O(B^(1/2+theta)L), negligible
since theta+s<1/2. The upper linear sieve gives the reverse
order, with the same error. Thus the actual cohort
```
T_A={u: p=Au-2 prime in the prescribed dyad,
        u satisfies the fixed residues and P^-(u)>B^xi}
```
has size asymp_{P,s,xi,theta} Y/L^2, uniformly over the balanced
tuples A comparable to B^s.

One may require u squarefree. Indeed, the number of integers in its
ambient interval divisible by a square of a prime ell>B^xi is
at most O(Y sum_{m>B^xi}1/m^2)=O(Y/B^xi). This is negligible
even before the prime condition. The surviving u>1 have
```
u=q_1...q_m,       B^xi<q_1<...<q_m,       m<=K,
```
for a fixed K, for example ceil((1-s)/xi)+1, and log u=(1-s)L+O(1).

If forming the tuples for a prescribed thermal level d, the strict
restriction here is d<r f(1/(2r)), not merely d<1/2. For the
204-endpoint list this bound is 0.24984681376383337467... .
The earlier d=1/4 tuple has s>1/2 and is NOT covered by this
individual GRH progression argument. Choosing fixed d inside the
allowed range, all of the >>_P L^((r-1)/2) balanced exponent tuples
from the earlier lower construction can be used. Their actual prime
cohorts are disjoint because the P-content of p+2 is exactly A.
The aggregate genuine prime supply is therefore
```
>>_{P,d,xi} B^(1-s_r(d)) L^((r-1)/2-2).
```

## 2. A quantitative packing, rather than just one progression

**Additive input:** OpenAI family 159, *Quasipolynomial Bounds for
Arithmetic Progressions*, September 23, 2026, Theorem 1.1
([primary TeX introduction](https://raw.githubusercontent.com/openai/math/main/preprints/Quasipolynomial-Bounds-for-Arithmetic-Progressions-September-23-2026/build/sections/00-introduction.tex)).
For every fixed k>=3 there are fixed C_k,c_k,epsilon_k>0 such that the
largest k-AP-free subset of [N] has size <=
C_k N exp(-c_k(log N)^epsilon_k). A nonconstant progression has
positive step and k distinct points. The published
[Lean scope](https://raw.githubusercontent.com/openai/math/main/lean/docs/159.md)
covers the divergent reciprocal sum consequence, **not** this
quantitative bound. We use the quantitative paper theorem as an
external premise, not as a Lean-certified result.

Fix k and an exponent C with C epsilon_k>1. Put
N=floor(exp(H^C)). Then N=B^{o(1)}, N<B^xi for large B, and
r_k(N)=o(N/L^M) for every fixed M. Partition the actual u interval
into consecutive integer boxes of length at most N. The final shorter
box is still bounded by r_k(N) after translation.

Suppose now that the entire actual terminal set S is finite, of
size R, with P contained in S. Write E(v) for the full oriented
stable even-iterate endpoint exponent vector, and U(v) for its
integer product, in the notation of Round 16/17. Since U(v)<=v^alpha,
alpha=log 7/log 4<1.405, every coordinate of E(v) is O(L)
uniformly for all v<=2B. Thus there are O_S((1+L)^R) full vectors.

In each length-N box further partition the surviving actual u by:
* the number m<=K of distinct squarefree residual prime factors;
* the sign e(q_i) of each prime in increasing order;
* the **full** vector E(q_i) in each slot;
* a logarithmic size bin for each q_i.

For fixed log-bin width L^(-M0), M0>=0, the number of bins is
O(L^(M0+1)). The number of colors per box, including m, is at most
```
L^{O_{S,K,M0}(1)}.
```
It is crucial that m is bounded and S is fixed; no simultaneous
growth of k,S or of the number of slots is asserted.

Greedily take disjoint k-APs in each color class (maximal packing
suffices). Its leftover is k-AP-free, so the total number of leftover
u in the whole interval is
```
O((Y/N+1) L^{O_{S,K,M0}(1)} r_k(N))
                     = o(Y/L^2).
```
In particular **1-o(1)** of the actual prime cohort, not just some
positive fraction, belongs to disjoint short k-APs with all the
recorded slot colors identical. The argument makes no claim that
all members of a given color form one progression.

There is a useful further refinement if desired: choose bin width
exp(-H^a) for any fixed a>0 instead of L^(-M0). The number of
color classes is exp(O_{S,K}(H+H^a)); choosing C epsilon_k>
max(1,a) makes the same remainder negligible. Thus corresponding
actual residual primes can be within a relative exp(-H^a) of one
another for any fixed a, while the u-AP remains in a B^{o(1)}
interval. This is still not bounded absolute distance between
corresponding residual primes.

Only the use of the *full* E-vector requires finite S. With an
arbitrary fixed finite projection onto supplied endpoint coordinates
one has the same packing without assuming finite S.

## 3. Exactly what is private and what is matched

Within a packed block u_j=u_0+jh, 0<=j<k, we have
```
0<(k-1)h<N<B^xi.
```
The physical primes p_j=A u_j-2 form the same-length arithmetic
progression with step Ah. Since every divisor prime of every u_j
exceeds B^xi, no two different u_j share one (it would divide
their positive difference, which is smaller). These residual
prime supports are also disjoint from P. Each u_j is of size
comparable to Y, and each original root p_i is larger than every
u_j, because A grows. All root primes are themselves distinct.

Thus **at the first residual branching only** the rows have private
prime supports, each carrying log-mass (1-s)L+O(1), and all k rows
have identical slotwise sign, full stable oriented profiles, and
prescribed narrow logarithmic size bins. It is not claimed that
their later descendant trees never meet.

Equal slot vectors give E(u_j) equal across the block, by complete
additivity. Since p_j is a lower prime and A consists of terminals,
```
U(p_j+2)=A U(u_j),       U(p_j)=F(A) F(U(u_j)).
```
In particular the original stable two-row profiles are exactly
equal across this same AP, not just congruent modulo a finite
quotient. Under finite S and all sufficiently large B, the residual
u_j have no true terminal factor (their primes exceed B^xi and
S is fixed); the roots p_j are nonterminal because p_j+2=A u_j
is composite. Hence the full temperature deficit at each root is
exactly the imposed P-mass contribution D_P(A). These are genuine
nonterminal-prime controls for common-profile arguments.

The packed blocks need not have pairwise disjoint prime supports
**across** blocks. There is nevertheless a smaller polynomial-size
global independent collection, for each A. Form the conflict graph
of the disjoint AP blocks, joining two if any of their first residual
prime labels coincide. A fixed label q>B^xi occurs in at most
O(Y/q+1)=O(Y/B^xi) actual u in the whole interval. Each block uses
at most kK labels. Therefore the maximum degree is O_{k,K}(Y/B^xi).
There are >>Y/(kL^2) blocks, from which the greedy independent-set
bound yields
```
>>_{P,s,xi,k} B^xi/L^2
```
blocks with mutually disjoint first residual supports over ALL
their rows. The same bound holds if the graph is made over all
balanced A simultaneously: each label's occurrence bound and the
total number of blocks both multiply by the number of tuples, up
to fixed constants. This does not assert that almost the entire
cohort is globally label-disjoint.

## 4. Scope for detecting a new terminal

If a residual prime in any such large block is itself a true terminal,
that supplies a new endpoint above B^xi, outside P. But neither the
GRH linear sieve nor the AP extraction implies that event. Indeed,
under the finite-complete-S hypothesis the very same construction
produces the matched, private first-branch blocks in which no residual
label is a terminal. The existence of such blocks, even with exact
per-slot full profiles and arbitrary fixed logarithmic matching
precision, is therefore not an independent contradiction.

The earlier two-row price at p_j sees A alone under finite S.
Consequently identical stable profiles across these prime rows do
not localize A's mass into unknown terminal factors. A proof of a
strict excess would require an additional genuine arithmetic or
adelic inequality connecting the **distinct first labels / actual
joint progression** to new terminal mass, not just equality of
their stable products. The present argument verifies a substantial
positive supply on the fixed physical configuration, and leaves
precisely that additional comparison unproved.

## 5. Two high generations of genuine nonterminals, without finite S

The following additional screen retains the positive prime supply
even if the full terminal set is infinite. It controls actual second
generation occurrences, not just the formal stable profile.

Choose an auxiliary fixed zeta with
```
0<xi<zeta,   2 xi<theta,   s+4 zeta+theta<1/2.
```
The original choices can be made this restrictive. Fix two disjoint
power bands within [B^zeta,B^(2 zeta)], each with positive relative
logarithmic width. For each pair of primes a_1,a_2 in those bands,
require a_1 a_2|u. The base prime modulus in §1 becomes Q a_1 a_2
and the same level B^theta is available by the displayed inequality.
Both primes exceed the sifting limit. GRH and the same linear sieve
give >> B/(A a_1 a_2 L^2) rows. The harmonic sum in each pin band
is bounded below independently of B, by the prime number theorem
and partial summation. Summing all pairs and dividing by at most
K^2, since Omega(u)<=K, gives >>Y/L^2 distinct actual rows with
both pins present. Squarefree removal remains O(Y/B^xi).

In particular Omega(u)>=3, since a_1 a_2<=B^(4 zeta)=o(Y).
Most importantly, the cofactor of **every** prime q|u satisfies
u/q>=B^zeta: if q is a pin the other remains; otherwise both remain.
This property avoids a short-variable obstruction in the transfer
below.

### 5.1. All sufficiently large terminal divisors of D(q) are rare

Let S be the actual terminal set, finite or infinite. Fix a small
gamma>0, and let T be any dyadic scale in the polynomial range
B^xi/2<=T<=2Y. All subsequent estimates are uniform in these T,
with xi,gamma fixed. The standard upper-bound twin sieve gives
```
# {ell in S: ell<=X} << X/(log X)^2,
sum_{ell in S, ell>B^gamma} 1/ell << 1/(gamma L).
```
This does not require the twin conjecture. For primes q in (T,2T]
for which some ell in S with ell>B^gamma divides D(q), split at
ell=sqrt T. Below this split, Brun--Titchmarsh in q=±2 mod ell
costs O(T/(ell log T)) per ell, hence total O_{xi,gamma}(T/L^2).

Above sqrt T write q=b ell+2e(q), b<=O(sqrt T). If b=1 both q and
ell are genuine twin endpoints. Their count is O(T/L^2). Otherwise
b is prime to 6 and b>=5. For each choice of signs, apply a
three-linear-form upper sieve in the variable ell on an interval
of length O(T/b) to the three actual prime conditions
```
ell,     ell-2e(ell),     b ell+2e(q).
```
The forms are distinct. Apart from fixed primes 2,3, exceptional
local coincidences or missing roots can occur only at prime
divisors of 2 b (b e(ell)+e(q)), a nonzero integer for b>=5.
If a small prime forbids all residues, the prime count is zero;
otherwise the upper bound is
```
<< (T/b) L^(-3) prod_{v | 2b(b e(ell)+e(q)), v prime}(1+C/v)
<< (T/b) L^(-3) H^C.
```
To check uniformity, the variable length is polynomial in B,
at least a fixed multiple of sqrt T. Sift to a sufficiently small
fixed power of B, so the ordinary residue-count remainders of
the upper sieve are negligible. For nonexceptional primes the
three distinct bad classes give dimension 3; the displayed
exceptional product is bounded by a power of log log B by
splitting its prime divisors at log(3|2b(b e(ell)+e(q))|).
The singular factor thus introduces only a fixed logarithmic-log
loss. Summing over b by its harmonic sum gives O(T H^C/L^2).

Consequently, uniformly in the T-band, the number of genuine q
with ANY such large terminal child is o(T/log T), and their total
harmonic sum over q in the whole polynomial band is O(H^C/L)=o(1).
Original q themselves in S have harmonic mass O(1/L).
No finiteness of S was used.

High repeated child factors may also be excluded: q with
ell^2|D(q), ell>B^gamma, in the dyad cost at most
O(T/B^gamma+sqrt T) by integer progression counting over
ell<=sqrt(2T+2), even without requiring q prime. Their harmonic
sum over the band tends to zero. Thus all surviving large child
labels occur with multiplicity one at each separate q.

### 5.2. Keep almost all of each residual parent's logarithmic mass

Fix a desired small epsilon>0. For a genuine parent q let
```
M_gamma(q)=sum_{ell<=B^gamma} v_ell(D(q)) log ell.
```
For powers ell^a<=sqrt T, Brun--Titchmarsh on q=±2 mod ell^a
gives the total (over q in a dyad) bound
```
<< T/log T * sum_{ell<=B^gamma,a>=1} log ell/phi(ell^a)
<< T gamma L/log T.
```
For ell^a>sqrt T use the integer upper bound
O(T/ell^a+1). Taking gamma<xi/4 gives total
O(B^gamma sqrt T L+B^gamma L)=o(T), uniformly and with a power
saving. Markov therefore bounds the number of q with
M_gamma(q)>epsilon log q by
O_xi((gamma/epsilon) T/log T)+o(T/log T).
Summing the corresponding reciprocals over all dyads of the
fixed polynomial band gives O_xi(gamma/epsilon)+o(1).

### 5.3. Transfer the exceptional parent sets to the actual prime rows

For any fixed q that divides one of the two-pin residuals, put
a=u/q. Then a has length-scale Y/q>=c B^zeta and is rough to B^xi.
In the same actual prime relation p=Aqa-2, an ordinary upper
two-form sieve on a and Aqa-2 gives, uniformly in q,
```
# such u with q|u <<_{P,xi,zeta} Y/(q L^2).
```
For clarity the small sifting power may be chosen below xi and
sufficiently below zeta. The two roots at primes not dividing
2Aq are distinct; all dividing A are in the fixed P, and q
itself exceeds the sifting limit. Thus no growing bad singular
factor or short-variable loss enters. The ordinary residue
remainders are absorbed as the a-interval is polynomially long.

Summing the exceptional-parent harmonic masses from §§5.1–2,
the lost actual rows are
```
<< Y/L^2 * (O_{P,xi,zeta}(gamma/epsilon)+o(1)).
```
Choose gamma sufficiently small after the fixed parameters,
epsilon, and the positive two-pin lower constant are fixed.
A positive constant fraction of the two-pin lower order remains.
On every surviving real row all residual first primes q are
nonterminal, and every child ell>B^gamma of every such q is
also a genuine nonterminal, with valuation one in that separate
D(q). Their total second-generation logarithmic *occurrence*
mass is at least
```
sum_{q|u} (log D(q)-M_gamma(q))
  >= (1-epsilon)(1-s)L-O(1).
```
The estimate uses log D(q)=log q+O(1/q), and bounded m.
It allows a large child to occur at more than one parent; the
sum is not a distinct-place count.

The short-AP packing of §2 applies after this screen since the
cohort is still >>Y/L^2. With arbitrary finite S projection it
needs no assumption of finite twins, apart from its stated
external GRH and quantitative AP inputs; with finite complete S
the full slot profiles may be synchronized as before. This is
genuine positive supply of two high generations of nonterminals,
rather than a conditional construction that surreptitiously
inserts new terminal labels. It does not force either generation
to contain a new endpoint.

Finally the same greedy global conflict-graph bound has a
two-generation version (only **between** blocks). For a fixed
child ell>B^gamma, any parent q with ell|D(q) has q=b ell±2.
Ignoring the prime and roughness restrictions, the number of
ambient u containing such a parent is bounded by
O(Y sum_{b<=O(Y/ell)}1/(b ell±2))=O(Y L/ell).
A block has O_{k,xi,gamma}(1) high labels over its first two
levels, since their total logarithmic mass is O_k(L). Combining
these with the previous first-label conflict estimate gives
>> B^gamma/L^3 blocks having mutually disjoint high label sets
between blocks. Within a block the high second child labels may
still recur, and this last selection does not assert otherwise.
