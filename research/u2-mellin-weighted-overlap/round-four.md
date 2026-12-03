# U2 round four — expanded forced-semiprime band and physical pair-residue capacity

2026-12-03 JST. Continue the same U2 branch, starting HEAD e11dc256d8e5d2d3477827ddbe8dcb7a858fa016 (verified identical before writes). Follow the fourth-round [instructions](https://github.com/tara-sooo/A166944-Lean/blob/a5eee93fdb04d6f6ef48e12a4c184eb1e56d6cb2/research/twin-prime-round-four/README.md), especially U2 and [derivations §2 (D)–(F)](https://github.com/tara-sooo/A166944-Lean/blob/a5eee93fdb04d6f6ef48e12a4c184eb1e56d6cb2/research/twin-prime-round-four/derivations.md). Use the established prime-product distribution and both-sign factorable sieve with V's squarefree repair. No conjectural input, no proof of twin infinitude, no new Lean or priority claim. Published distribution inputs are inherited from the pinned C1/V/synthesis proofs, not independently re-inspected from external PDFs in this round.

## 1. Expand (F) by using both local levels

Let L=log X, S be the twin singular series, I=(J,J+H] subset [X,2X], U_H=S H/L². First take a full dyad (X,2X]. Later allow H>=X/L^K for any fixed K. The new fixed exponents are
$$
 a=251/1000,\quad b=69/200=0.345,\quad c=1-2a=249/500=0.498.
$$
For each orientation e in {+1,-1}, select the actual semiprimes
$$
x+e=qr,\quad X^b<q\le X^c,\quad q<r,\quad q,r\text{ prime},\qquad P^-(x-e)>X^a .
\tag{R4.1}
$$
Here x is on the physical 6-lattice. q,r in disjoint exponent ranges for large X, so each product is unique. The shift is qr-2e, fixed congruence 2e, odd primes only. Surviving both sides avoid 3, so x in 6Z automatically. Neither the q/r ordering nor actual minimum of the opposite side is a modeled event.

Put h(t)=min(1-t,(2+3t)/5), with break at 3/8. The fourth-round synthesis (D) applies at every interior fixed t-band of q. Use strict levels sigma<h(t), sigma>2a and sigma>t. For a fixed small band the two nontrivial Pascadi Prop.4.4 inequalities become sigma+t<1 and 5sigma-3t<2, with fixed power slack for Q1=N X^-delta and Q2=X^sigma/Q1, Q3=1. In particular h(c)=2a, so stop slightly before c and then take the limiting integral; do not apply f(2)>0. The actual lower sieve uses a fixed tolerance and its core level below sigma, V's slot decomposition and repeated-large-prime-square correction, not an arbitrary mask on a factorable sequence. The source mass is X dt/[L t(1-t)] on a dyad, local density 1/(ell-1) for odd primes. Since a<t, no source prime is removed by a small divisor. The lower coefficient is
$$
C_2(a,b)=\int_b^c \frac{2\log(h(t)/a-1)}{h(t)t(1-t)}\,dt .
\tag{R4.2}
$$
The same linear sieve f(s)=2 exp(gamma_E) log(s-1)/s (2<s<4) as (D) applies. All these s are below 4.

For the contamination with Omega(x-e)=3, switch to the actual ordered three-prime product m=x-e and upper-sieve m+2e at X^(1/4). This is necessary for the selected (R4.1) semiprime, since q>X^b. Every source prime >X^a>X^(1/4), so the local density is again 1/(ell-1). Repeated prime factors (including squares and cubes) can be bounded on the underlying integers by O(X^(1-a)+sqrt X), o(U_H) even in log-short intervals. With smallest-factor exponent t in [a,1/3], and second-factor exponent s in [t,(1-t)/2], use levels arbitrarily close to h(t), not the fixed 11/20 of synthesis (E). On each fixed exponent box sigma<h(t), sigma>t and sigma>1/2, so the same two factor inequalities hold with strict slack. The larger two factors form an unshifted bounded prime-product coefficient; their unordered product has a unique sorted factorization. The linear upper sieve ratio sigma/(1/4) is in [1,3] and F_sieve=2 exp(gamma_E)/(sigma/(1/4)). Thus the upper coefficient is
$$
C_3(a)=\int_a^{1/3}\frac{2}{h(t)}
\int_t^{(1-t)/2}\frac{ds\,dt}{ts(1-t-s)}
=\int_a^{1/3}\frac{2\log((1-2t)/t)}{h(t)t(1-t)}\,dt.
\tag{R4.3}
$$
This is the contamination on the SAME actual selected-side sample, bounded from above by dropping the semiprimality condition after switching; no upper bound conditioned on a prime opposite side is reused. The equality follows by integrating in s. Because 4a>1, all sufficiently large endpoints with least factor >X^a in question have at most three factors, multiplicities counted. Subtract square-containing cases and this upper bound to get a lower bound for selected semiprime centers with other side prime or product of two distinct primes. Prime-power errors are counted, not silently included in the two-prime population.

### Rigorous rational gap

For 0<=z<1 use
$$
\log((1+z)/(1-z))=2\sum_{j=0}^\infty z^{2j+1}/(2j+1).
$$
Retain j=0..4 for lower bound; add 2z^11/[11(1-z²)] for upper. On each of 512 equal cells [l,r] in each of [b,3/8], [3/8,c], use g_min=min(h(l),h(r)), g_max=max(h(l),h(r)), z=(g_min-2a)/g_min for the lower integrand 2 log_lower/(g_max r(1-l)). On each of 512 cells [l,r] in [a,1/3], h increasing and the log numerator decreasing; use z=(1-3l)/(1-l), denominator h(l)l(1-r), twice log_upper. Multiply by cell lengths and round each cell OUTWARD to 10^-10. Exact BigInt rational code yields
$$
C_2\ge5284778524/10^{10},\quad C_3\le5079374772/10^{10},
$$
$$
C_2-C_3\ge205403752/10^{10}=0.0205403752>1/50 .
\tag{R4.4}
$$
There is a strictly positive numerical margin to 1/50, so the fixed exponent band/level/tolerance approximations can be chosen sufficiently fine before X tends to infinity. This is not floating quadrature or an assumed Hardy–Littlewood main term.

Consequently each sufficiently large dyad has, in EACH orientation, more than U_H/50 distinct centers in (R4.1) with opposite side prime or product of two distinct primes. On an interval entirely before M_rec(w), if w<=X^b, the selected qr is w-rough, and the prime opposite-side class and semiprime opposite-side class with u>w are impossible. Thus the whole lower supply must be actual pairs
$$
qr-uv=2e,\quad X^a<u\le w,\quad u<q<r<v,\quad u,v,q,r\text{ distinct primes}.
\tag{R4.5}
$$
v>r follows from u(v-r)=(q-u)r-2e>0 (u<q, r large). Distinctness across sides follows from gcd(qr,uv)=1. This extends fourth-round (F)'s coverage band from w<=X^(1/3) to w<=X^(.345), or from X>=w^3 to X>=w^(200/69) (dyadic base X, not M_rec exactly). A pair is forced only under complete coverage. Without that premise both (2,1) and (2,2) with other min>w are actual possible survivors, which at X>w² are generally NOT twins. The two orientations' compulsory populations are disjoint under coverage: each has exactly one w-rough side.

## 2. Extend the SAME constants to log-short intervals

Use V round-three §1's relative-mesh construction on I subset [X,2X], H>=X/L^K. Details for this extension of (D)–(E):
- For semiprimes, sum over q with fixed exponent band. For each q the other prime interval has length (H+O(1))/q and endpoints polynomially large, so PNT in relative inverse-log-power intervals gives its count (1+o(1)) H/[q(1-t)L], uniformly for the allowed q, t=log q/L. The q<r condition is automatic away from the exponent endpoint because c<1/2. Summing reciprocal primes gives H/L times the same t-density.
- For triples, for each two smaller primes p,s, the largest prime interval has length at most (H+O(1))/(ps) with polynomial endpoints. In the fixed exponent interior satisfying ordering, use PNT in that interval, then Mertens for p,s; obtain H/L times dt ds/[ts(1-t-s)]. For upper estimate relax the ordering boundary by fixed exponent boxes: choose the smallest-factor band and the two other primes at least the lower exponent endpoint of that band, ordered relative to each other. Overcount only tuples in a thin fixed exponent strip around equality of smallest and second factor; its exponent measure tends to zero, and the same upper sieve with bounded factors applies to it. Similarly enlarge the second-largest ordering boundary by thin strips when integrating. Repeated factors bounded separately as in §1. For bounds in boundary strips PNT for the full length H/(ps) suffices, even if only a subinterval satisfies the ordering. Do not discard a fixed-width strip of unsifted triples as o(H/L²).
- For each fixed exponent box and strict level, relative mesh 1+L^-F with F>K+4 in the two variables of the distribution theorem (small prime and remaining prime/product) gives a union of rectangles wholly inside the product interval for lower sieve and all intersecting rectangles for upper sieve. Boundary products lie in O(X/L^F+1) integers, with bounded multiplicity (at most 3 choices of a singled-out prime for distinct triples). This is o(H/L²). The prime coefficient is Siegel–Walfisz in the same sense as V3: classical AP SW at both interval endpoints and trivial bound for larger moduli, removing primes dividing d costs at most omega(d). The remaining product coefficient is bounded because sorted two-prime factorization is unique. Relative boxes can be subdivided dyadically, number polylog in X, with unchanged strict exponent slack. Each distribution error is O_A(X/L^A), choose A large enough to absorb the number of boxes and H/X. The V §6 large-prime-square correction is power-small at fixed tolerances, also o(H/L²) after summation. The fixed level and approximation tolerance can depend on the fixed exponent box; there are finitely many before the relative mesh. PNT and Mertens replacement errors are uniform in I. Finally refine the fixed exponent partition/tolerance/endpoint margins. The resulting liminf/limsup constants are (R4.2),(R4.3), now with U_H in place of U.
Thus for every fixed K, uniformly in such I, the strict 1/50 lower holds for sufficiently large X. This is a new log-short extension of (F) using V's actual interval method; it does not transfer to intervals of power-short length, clock-selected points, or arbitrary thin subsets. For all subsequent estimates below in this regime the physical interval is exactly the same I.

## 3. Actual pair capacity, arbitrary supports and top-band removal

Assume w<=X^b. For each ordered pair (q,u) in Q x U, Q={primes X^b<q<=X^c}, U={primes X^a<u<=w}, impose the actual congruences for orientation e:
$$
x=6k,\quad
k\equiv-e\,6^{-1}\pmod q,\qquad k\equiv e\,6^{-1}\pmod u .
\tag{R4.6}
$$
They fix a unique k0 mod qu. Along k=k0+qu j the actual cofactors r=(x+e)/q, v=(x-e)/u are two affine forms in j, slopes 6u,6q and determinant -12e (up to column convention). Every prime ell>=5 with ell<=X^tau, tau<a, gives two distinct forbidden residues because q,u>ell and ell does not divide 12. Both r,v in (R4.5) are primes >X^tau, so avoid these residues.

Choose D=X^(1/20), and sufficiently small fixed tau>0 for the upper fundamental lemma with s=log D/log(X^tau) large; use dimension 2 and sum remainders O(D log D) per pair. The progression length is H/(6qu)+O(1) in the same physical interval. The sieve product is O_tau(L^-2) by Mertens. It follows for an absolute fixed C_tau that the actual number n_e(q,u;I) in (R4.5) is
$$
n_e(q,u;I)\le C_\tau H/(qu L²)+O(D\log D).
\tag{R4.7}
$$
No factorability assumption about the pair support is needed. For ANY subset E of Q x U, possibly selected using the record, sum (R4.7). Total error O(X^(b+c+1/20)L)=O(X^.893 L)=o(H/L²) for every fixed K. Hence
$$
\sum_{(q,u)\in E}n_e(q,u;I)
\le C_\tau (H/L²)\sum_{(q,u)\in E}\frac1{qu}+o(H/L²).
\tag{R4.8}
$$
This is a joint bound with actual r,v prime and actual u the minimum. It is not the preceding one-variable margin transfer. The error is uniform over all E and intervals of the stated length. This gives the required same-population capacity for any proposed arithmetic exclusion on pairs.

In particular for kappa=L^C, C>0 fixed, the top witness u in (w/kappa,w] costs o(H/L²). Indeed w>=X^a if the band is nonempty, sum_{w/kappa<u<=w,u>X^a}1/u=O((1+log kappa)/L) by the elementary Chebyshev prime bound on dyadic bands, while sum_{q in Q}1/q=O(1). Thus under full coverage the entire top-band deletion leaves at least (1/50-o(1))U_H in each orientation, with X^a<u<=w/kappa. If w/kappa<=X^a, this would itself contradict the lower supply, but the inherited first-record range w>X^.31 excludes that case for large X. No unproved distribution for minimum u was needed, and no previous LL/LH overlap is counted.

The same bound implies that an edge set of vanishing reciprocal mass cannot support the forced population. Define E_e(I,w) to consist of the ACTUAL pairs of minima (q,u) occurring after top deletion. Then
$$
\sum_{(q,u)\in E_e}\frac1{qu}\gg1
\tag{R4.9}
$$
in every such fully covered interval, separately for e=±1. The constants depend on fixed cutoffs but not X or the chosen interval. This forces nonconcentration of BOTH exponent coordinates. For example, a set of q or u lying in any exponent interval of width o(1) has o(1) reciprocal mass, by Mertens and the positive lower endpoint of the band. It cannot contain all the pairs in one orientation. More quantitatively, if only X^(a+epsilon) distinct witness primes u are used, their harmonic mass is at most log((a+2epsilon)/a)+o(1) by separating u<=X^(a+2epsilon) and the rest, so for sufficiently small fixed epsilon this contradicts (R4.9). Analogous statement for q with lower exponent b. This is not a fixed density condition on twins.

## 4. New simultaneous congruence requirement for full coverage

Choose a sufficiently small fixed rho>0 so b+rho<c. By (R4.8) and sum_{X^b<q<=X^(b+rho)}1/q=log((b+rho)/b)+o(1), the entire cost of these smallest q labels can be made less than U_H/200, uniformly in w<=X^b. Delete them as well as the top-u band, and retain a positive fixed multiple of U_H in each orientation. Denote the retained actual edge support E'_e. It still satisfies (R4.9), now with q>X^(b+rho) and q/u>=X^rho.

For each actual u define
$$
\mathcal C_e(u)=\{q\bmod u:(q,u)\in E'_e\}.
$$
This is a set of reduced residues, since q>u are primes. For any single such residue a0, uniformly in prime u<=X^b, the harmonic prime sum over X^(b+rho)<q<=X^c, q=a0 mod u, is O_rho(1/u). One elementary proof: on a dyadic q block [Y,2Y] of size Y>=X^(b+rho)/2, the AP length is O(Y/u), at least a constant times X^rho. Sift the AP at z=X^(rho/10) with level X^(rho/2); ell<=z are all coprime to u since u>X^a and rho chosen small. Dimension 1, upper fundamental lemma with fixed s=5 gives count O(Y/(u L)+X^(rho/2)) (or choose still smaller z for larger s). Divide by Y and sum O(L) dyadic blocks. The total remainder O(L X^(rho/2-b-rho))=o(1/u), uniformly. This proof does not need BV for moduli u near X^b.

It follows from (R4.9) that full coverage on I requires
$$
\boxed{\quad
 \sum_{X^a<u\le w/\kappa}\frac{|\mathcal C_e(u)|}{u^2}\gg1,\qquad e=\pm1 .
 \quad}
\tag{R4.10}
$$
In fact there are fixed c1,c2>0 such that the set of u with |C_e(u)|>=c1 u has sum 1/u>=c2, for both orientations separately. To see this, the full prime harmonic mass of U is bounded by a constant M; choose c1 below half the lower constant in (R4.10) divided by M, and use |C_e(u)|<=u-1. Thus the residue variety is necessary on a positive harmonic mass of the actual witnesses, not just one exceptional u. Also r mod u=2e (q mod u)^(-1) is a bijective transform of these residues by the exact difference equation. The same requirement holds for r residues at these u.

This is the new simultaneous arithmetic requirement: any record-specific constraint restricting the possible q (or r) residues to o(u) for all actual u, or except for a set of u of vanishing harmonic mass, contradicts full coverage in this range. The permitted residues may depend on w, the record and the interval; (R4.8) was uniform over arbitrary supports. No such record-driven restriction has been established; the equation alone allows all reduced residues. This gives G/next U2 a concrete exclusion target more informative than just total pair counts. We do not assert that the fixed-clock path visits all these actual centers.

## 5. Larger w and joint use of the prime-selected population

For X^b<w<=sqrt(2X+1) use the third-round U2 prime-side supply (23), rather than extrapolate (R4.1) to selected q<=w. On I of the same log-short length, fix small beta>0 and T=X^beta. Prime selected side n=x+e with other side T-rough has count >> H/L²: PNT for primes in I+e, lattice n=e mod6, opposite shift n-2e, ordinary maximal BV with level X^c0 (e.g. c0=1/4) and lower fundamental lemma for fixed sufficiently small beta. The local prime density is 1/(ell-1); the total BV error is O_A(X/L^A)=o(H/L²). This works in each orientation for ALL w<=sqrt(2X+1), including the range of §1. On full coverage, n>w and other side has actual min u in (T,w], other side =uv (v>=u, all factors >=u, not assumed prime). The physical difference is
$$
n=uv+2e,\qquad uv=x-e .
$$
Pin u and count v in a reduced class modulo6, with n prime. For primes 5<=ell<=X^tau, tau<beta, both v and uv+2e avoid divisibility, two distinct residues, slopes 1,u before the 6 restriction. Exactly the same dimension-2 upper sieve with level D=X^(1/20) gives O(H/(u L²)+D log D) per u. Summing errors over u<=sqrt(2X+1) is o(H/L²). Therefore any set P_e of true minimum labels supporting this prime-selected population must satisfy sum_{u in P_e}1/u >>1. Top band w/kappa<u<=w costs o(H/L²) when w is polynomial (as in first-record range); the same necessity holds after removal. No composite cofactor is misclassified as prime. This is a fallback with no three-factor restriction on the nonselected side beyond the actual minimum.

In the overlapping range w<=X^b use the two populations jointly on the SAME interval: selected side prime and selected side specified semiprime are disjoint; opposite orientations cannot intersect under complete coverage (otherwise both sides w-rough). The sum of the four supplies is bounded by the sum of their respective actual-support capacities from (R4.8) and this per-u upper, with their errors summed only once for each disjoint population. It gives simultaneous necessary supports, not a contradiction (all supports can be large). The prime-vs-semiprime opposite side of (R4.1) has been accounted for by exact exclusion under coverage, not assumed away before applying the lower sieve.

## 6. Physical short windows: exact endpoint and record exclusion, no supply transfer

For a specified window V=(J,J+H] intersect 6Z, even H much smaller than X/L^K, use (R4.6) exactly. The unsieved integer capacity of one pair in orientation e is
$$
B_e(q,u;V)=
\left\lfloor\frac{(J+H)/6-k_0^{(e)}}{qu}\right\rfloor-
\left\lfloor\frac{J/6-k_0^{(e)}}{qu}\right\rfloor .
\tag{R4.11}
$$
The actual pair count is at most B_e. Opposite signs have k0^(-)=-k0^(+) mod qu, so if both actual signs occur for the SAME pair in V, their center sum is 0 mod 6qu. In particular if H<6qu, at most one per orientation, and if (2J,2J+2H] contains no multiple of 6qu then at most ONE across both signs. This is a simultaneous physical exclusion, not independent period averages. Also, as in G3, for u>H/2+1, no two distinct centers in V can have the same u as witness even on opposite sides: same-side differences are multiples of 6u, opposite-side differences are ±2 mod u and even, so their positive magnitude is at least 2u-2 (difference 2 is excluded by 6-lattice). Applies across prime and semiprime selected populations. For a window before the actual record M, write x=M-d. Any witness u<=w satisfies d=M-e mod u, nonzero since M-e is w-rough, and q pin requires d=M+e mod q. Thus any proposed witness dividing d is excluded, and the actual record's factors can restrict the latter congruence; retain both if testing a record-specific admissible set. None of these congruences provides actual supply in a small window. To use a lower bound there, repeat the distribution/rounding analysis at that H or use an independently supplied actual set as in G. In particular (R4.10) only applies on log-short macroscopic intervals with the proven supply.

## 7. Finite audit and concrete control

Run node round-four-audit.js (no dependencies); the identical functions were executed in V8. Exact BigInt rational interval proof (1536 cells) verifies (R4.4). Finite scales X=10000,100000,1000000 use exact integer comparisons for thresholds a,b,c by rational powers (BigInt), w=floor X^b. Enumerate actual selected (2,1)/(2,2) supply for each sign, split by actual opposite minimum <=w vs >w; independently enumerate every CRT pair progression and test actual prime cofactors. Checks include exact count equality, four-prime ordering, actual shift, integer raw capacity, and reflected center sums for pairs appearing in both orientations.

| X | supply e=+/- | opposite prime e=+/- | covered (2,2) e=+/- | pair CRT checks per sign |
|---:|---:|---:|---:|---:|
|10000|145/148|76/73|30/40|80|
|100000|1052/1069|526/521|192/226|423|
|1000000|7728/7673|3711/3720|1556/1519|2546|

At largest scale distinct used q,u pairs 1130/1122, distinct u 19 per sign; max multiplicity 5/6, reflected sum checks 1358 (14 and 119 at smaller scales). The full dyads are not completely covered; prime-opposite and w-rough semiprime-opposite survivors are tracked separately. The top-band finite example with kappa=log X contains all u because at these tiny scales w/log X<X^a; no asymptotic top-band check is claimed.

There are fully covered short windows containing actual compulsory-type pairs in BOTH orientations at all three scales. At X=10^6, w=117, V=(1011348,1011468] (H=120) every one of its 20 lattice points has an actual witness <=117, and both
$$
1011421=827\cdot1223,\quad1011419=97\cdot10427,
$$
$$
1011467=823\cdot1229,\quad1011469=37\cdot27337
$$
occur. e=+1 and e=-1 respectively; selected minima >w, opposite true minima 97,37 are <=117 and >X^a. Three T0-rough coordinates for T0=floor X^a=32, no w-rough center in window. All 20 factor lists and witnesses in output. This refutes a local implication from two real opposite-orientation pairs and distinct witnesses to a survivor. It is not an example of a non-twin first record or a full covered macroscopic dyad. It does not refute the necessary harmonic-residue dispersion (which requires long intervals), and does not say anything about infinitude.

## 8. Resume / scope

The extended (F) band and improved gap are unconditional using the audited third-round distribution inputs: X>=w^(200/69) instead of X>=w^3, >U_H/50 in each orientation, log-short intervals, plus top-u deletion. New joint capacity (R4.8) is on the same physical population and holds for arbitrary pair supports, not just complete rectangles. Its full unrestricted value can exceed the forced supply; no global contradictory upper bound obtained. New necessary exclusion target (R4.10) is positive residue variety on a positive harmonic mass of actual u. Next try to use the *actual* first-record factorization and order of all earlier centers to force a smaller simultaneous residue support, or combine exact short-window capacity (R4.11) with genuinely supplied candidates/Hall deficit. Do not repeat total marginal counts, assume a fixed positive twin density, or extrapolate log-short supply to a clock path. For w>X^.345 use §5 or square-root route of G. No connection to actual clock proven. No fixed-width repair or basin bound, no new Lean or literature novelty. The new results are necessary consequences of hypothetical full coverage, not its impossibility.

## Fixed dependencies

- [Fourth-round synthesis, derivations §2 (D)–(F)](https://github.com/tara-sooo/A166944-Lean/blob/a5eee93fdb04d6f6ef48e12a4c184eb1e56d6cb2/research/twin-prime-round-four/derivations.md), inspected this round. Supports linear-sieve formulas, exact shift, h(t) levels, triple upper and same-population subtraction.
- [V third-round audit §§1,6](https://github.com/tara-sooo/A166944-Lean/blob/0e14ba9a1454eed4f3c7287509e543ca9bcfb929/research/twin-prime-round-three-V-audit/README.md), inspected this round. Supports log-short product rectangle mesh, SW, both signs, factorable squarefree-modulus repair; original Pascadi arXiv:2505.00653v2 Prop.4.4 and Lichtman arXiv:2109.02851v2 Thm.2.10/Prop.5.1 were audited there. Use fixed strict exponent slack and tolerance, not growing tolerance or arbitrary signed weights.
- [U2 third-round §§2,5](https://github.com/tara-sooo/A166944-Lean/blob/e11dc256d8e5d2d3477827ddbe8dcb7a858fa016/research/u2-mellin-weighted-overlap/round-three.md) for prime supply, physical population, and ordinary BV/fundamental lemma (Ford Sieve Methods Spring 2023 Thm3.6); same elementary sieve used in §§3–5 with explicit levels. Mertens, PNT in inverse-log-power intervals and CRT are classical. No new external source search in this round.
- [G third round](https://github.com/tara-sooo/A166944-Lean/blob/28925a237067ee0f5df52623386b930659100631/research/g-cofactor-hall/round-three.md) as summarized in pinned fourth-round plan: short-window late label injectivity. Re-derived its elementary inequality in §6, no assumed clock transfer.
