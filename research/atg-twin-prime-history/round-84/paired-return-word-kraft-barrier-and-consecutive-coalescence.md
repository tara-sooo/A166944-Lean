# R84: paired-return word Kraft deficit, no density amplification by their inverses, and actual consecutive coalescence

Pure arithmetic Collatz comparison, based on the independently audited R83 Haar affine-confluence theorem (latest R83 manuscript SHA256 0c3219ac061b53978cc4b9e0a6da2f0757e836b1ed9301c2a2d9fecbeca69551). We make its use explicit. The question is whether one hypothetical exceptional local repair m not eventually orbit-equivalent to 6m+1 can be multiplied by genuine paired inverse-return words to contradict the density-one theorem. There is a precise strict Kraft deficit for this family, and the resulting inverse closure of any density-zero seed set is still density zero. Separately, the R83 quantitative repair proof gives a positive consecutive-block coalescence statement. Neither result proves that an exceptional positive integer exists or does not exist; neither settles original Collatz or the twin-prime conjecture.

## 1. Paired returns are actual arithmetic cylinders

Write T(n)=n/2 for even n, T(n)=(3n+1)/2 for odd n. As in R83, synchronize the pair by starting

    x_0=m,   y_0=T(6m+1)=9m+2.

For each fixed parity prefix of m the synchronized iterates x_j=T^j(x_0), y_j=T^j(y_0) are actual affine functions on its residue cylinder. Write y_j=3^d x_j+r, with the R83 relation state z=(d,r). Define the two target return states and the absorbing join state by

    z_+=(2,2),       z_-=(-2,-2/9),       z_A=(0,0).

At z_+ take the canonical coordinate u=x_j. Then y_j=9u+2=T(6u+1). At z_- take u=y_j, so x_j=9u+2=T(6u+1). In either case genuine eventual orbit equivalence satisfies

    m ~ 6m+1    if and only if    u ~ 6u+1.                 (1)

This follows by advancing both original deterministic orbits to their current actual points, and by transitivity/symmetry of eventual orbit intersection. It preserves both success and hypothetical failure. It is not a claim that the trajectory of u is an actual inverse trajectory of m by a single usual branch.

The specific paired-return word proposed in the research discussion uses two length-n accelerated parity words with the same odd count a, respectively on m and 6m+1. Write their constants as C_w,C_v. Their exact endpoint relation

    T^n(6m+1)=6 T^n(m)+1

on a common parity cylinder holds if the affine coefficients satisfy

    C_v = 6 C_w + 2^n - 3^a.                               (2)

Indeed substitute the two actual affine word formulas. This certainly gives a synchronized return to z_+ at time n. The converse need not hold: T is not injective, so y_n=9x_n+2 can have arisen via the even predecessor 2(9x_n+2) instead of the odd predecessor 6x_n+1. We will prove the no-amplification theorem for the **larger** family of all synchronized returns to either state.

There is a corresponding genuine swapped asynchronous word family: if the exact affine identity instead asks for T^s(m)=6 T^t(6m+1)+1, slope comparison forces a_s=a_t+2 and t=s+2. Applying one more T to the left side gives T^(s+1)(m)=9 T^(s+2)(6m+1)+2, which is z_- at synchronized time s+1. This is also covered, rather than being tacitly excluded as an extra inverse branch.

### An explicit true return progression

A finite true example, with n=12,a=4, is

    m=4096 k+2830,   T^12(m)=81 k+56,
    T^12(6m+1)=486 k+337=6(81 k+56)+1,                    (3)

for all nonnegative integers k. The parity words (0=even,1=odd) on m and 6m+1 are 011101000000 and 100000001110, with C_w=146,C_v=4891 as in (2). These words really occur on that progression. For example the left trajectory's constant terms at k=0 are

    2830,1415,2123,3185,4778,2389,3584,1792,
    896,448,224,112,56,

and on the right they are

    16981,25472,12736,6368,3184,1592,796,
    398,199,299,449,674,337.

Their linear coefficients update by the same parity formulas, remaining even until the end of the respective length-12 word, so the entire congruence cylinder is certified, not just k=0. In the inverse direction (3) gives an actual paired inverse for u only if u=56 mod 81 with u>=56, namely m=(4096u-146)/81. It is a real inverse branch on a reduced progression, not a branch available for every seed.

There is an arithmetic obstruction even to iterating this single word indefinitely from a fixed integer. More generally for any original oriented return word (2) with n>=1, one has a>=1 since the starting right value 6m+1 is odd and the counts agree. Its inverse on the valid image progression is

    R(u)=(2^n u-C_w)/3^a.

The rational fixed point is u_* = C_w/(2^n-3^a), whose denominator is a 3-adic unit. The algebraic k-fold inverse satisfies exactly

    R^k(u)=u_* + (2^n/3^a)^k (u-u_*).

If all k steps are genuinely integral (indeed even if only the last is integral), then v_3(u-u_*)>=a k. Infinite repetition of this fixed word from one integer seed therefore requires u=u_* as a rational number; if that is an admissible integer fixed point, the inverse sequence is constant, not an amplification. For the actual branch (3), u_*=146/4015 is not an integer. This 3-adic obstruction alone says nothing about varying the inverse word at every generation. The next theorem covers that much larger construction using actual confluence and prefix entropy.

## 2. Strict Kraft bound for all first returns to either orientation

Call the first time j>=1 at which the relation state enters either z_+ or z_- a canonical return, if it occurs before absorption. At that time pick u as in Section 1 and, if needed, interchange the coordinates. This restores the initial relation y=9u+2 exactly. Continue with the same first-return rule from this state. The canonical return, whenever it exists, retains (1).

The admissible first-return words are the finite parity prefixes of the initial x cylinder which specify first return to one of the two orientations without any earlier return or absorption. This family is prefix-free: a longer first-return word cannot extend a shorter first-return word, since their common earlier state history is determined by the prefix. Each length-n cylinder has Haar probability 2^(-n). Let

    rho = sum_{first-return words w} 2^(-|w|).

This is exactly the Haar probability of returning before absorption. There is a uniform strict bound independent of the difficult tail theorem:

    rho <= 63/64.                                           (4)

Indeed the explicit R83 repair cylinder m=46 mod 64 absorbs at synchronized time 6. The successive relation pairs (3^d,r) on that cylinder are exactly

    (9,2), (9,1), (3,-1), (1,-1),
    (1/3,-2/3), (1/3,-1/3), (1,0).

They can be computed from the legal parity words EOOOEE and OEEEEEO of R83, dropping the initial right odd step for synchronization. No positive-time relation before absorption is either (9,2) or (1/9,-2/9). Thus the entire measure-1/64 cylinder is disjoint from the first-return event. This verifies a genuine Kraft gap for the full two-orientation family, not merely a computed finite truncation of selected return words.

Conditional on every actual finite first-return prefix, the canonical integer-coordinate variable u is Haar in the conditional 2-adic probability. For a z_+ return it is the output of T^n on the prefix cylinder; for z_- it is the other actual affine coordinate, differing by an odd 2-adic unit affine map. In either case it is an affine bijection of the rescaled cylinder onto Z_2. Consequently the canonicalized future has the same first-return law. Strong Markov, or inductively summing over all finite return cylinders, proves

    Haar{at least k canonical returns before absorption}
                    = rho^k <= (63/64)^k.                 (5)

We do not need to posit independent deterministic orbits; each reset is the conditional Haar law on its actual prefix.

For a positive integer cutoff X we also have a corresponding uniform bound on actual inputs, including arbitrarily late returns:

    (1/X) #{1<=m<=X: at least k canonical returns ever}
      <= (63/64)^k+O(sqrt(loglog X/log X))                   (6)

for every k>=1. This uses the genuine R83 quantitative theorem, not just a formal Haar-to-integer limit for an infinite union. Fix N=floor((log_2 X)/2). An input having at least k returns ever either already has that many by synchronized time N, or is not absorbed by that time. Both events are determined by the finite residue m mod 2^N. The Haar proportion of the first is at most rho^k, that of the second is O(sqrt(log N/N)) by R83 (15). The normalized integer-versus-Haar rounding for their union is at most 2^N/X, proving (6). This reasoning also gives the qualitative upper density bound rho^k by first fixing N and letting X increase, then N increase. In particular (5) is not used without controlling the infinite-cylinder tail on actual integers.

## 3. The inverse closure of every density-zero seed remains density zero

Let S be an arbitrary set of positive integers of natural density zero; an example of interest is one hypothetical exceptional local-repair base. Define Rinv(S) to be the set of positive integers m whose first canonical return occurs and whose returned canonical coordinate u lies in S. Iteration gives the inverse generations Rinv^j(S), including j=0 as S.

**No density amplification theorem.** Assuming the independently audited R83 finite-time affine confluence theorem, the full inverse closure

    Closure(S)=union_{j>=0} Rinv^j(S)                         (7)

has natural density zero. This includes allowing all genuine original oriented return words (2), all swapped asynchronous return words just described, and arbitrary compositions of them. A return at any later time is simply a finite concatenation of first returns to the two orientations; thus the family is larger than a fixed finite inverse menu.

**Proof for one generation.** Fix N. A first-return word of length n<=N specifies one residue class modulo 2^n and has an affine, injective positive-integer output u on that class. In fact writing m=m_w+2^n l yields u=b_w+a_w l with a_w a positive integer power of 3, since the returned coordinate is an actual orbit value of either m or 6m+1. Thus for this fixed word, as X increases, the number of m<=X with u in S is at most the number of elements of S in [1,C_w X+O_w(1)], namely o_w(X). There are only finitely many words of length at most N, so their aggregate is o_N(X). A first return after N can occur only if the original pair is not absorbed by N (the absorbing relation stays absorbed and differs from both return states). By R83 (15) this finite-cylinder event has Haar mass O(sqrt(log N/N)) and hence the same natural density. Taking upper density and then letting N go to infinity proves that Rinv(S) has density zero. Induction proves this for every finite generation.

To handle the infinite union, for any fixed k split (7) into the first k generations and those of index at least k. The first finite union has density zero just proved. Every element of the remaining union has at least k actual successive canonical returns before absorption. By (6) its upper density is at most rho^k. Let k increase to infinity using the strict gap (4). This proves (7) as an actual-integer assertion, not merely a measure statement about Haar-valued seeds. No independence statement about the arithmetic locations of the seed values is needed.

There is also a simple quantitative version for a finite seed set S. The inputs reaching S at any return of total synchronous time <=N are at most |S| sum_{n<=N}2^n, since each length-n parity cylinder maps injectively to one of the two possible canonical coordinates, fixed by its relation state. The later return inputs cannot yet be absorbed at N. Including S itself and using the same finite-cylinder bound gives

    # (Closure(S) intersect [1,X])
       << |S| (1+2^N) + X sqrt(log N/N)+2^N.                (8)

For N=floor((log_2 X)/2) this is O(|S| sqrt(X)+X sqrt(loglog X/log X)) for each fixed finite S. The density conclusion for arbitrary sparse S is stronger than just this finite seed bound; its proof controls both the unbounded first-return word lengths and the unbounded number of returns.

If S is a set of genuinely failing bases m not~6m+1, (1) shows that (7) really consists of failing bases. The theorem therefore identifies a **structural failure of this entire inverse-amplification strategy**, not a contradiction asserting such a seed exists. A hypothetical single exception could have many distinct genuine inverse predecessors, but cannot be amplified to a positive density through these paired returns. The argument also works for an arbitrary seed set unrelated to Collatz failure. This is why one cannot fix the issue by choosing return words after seeing the seed or by using arbitrarily many return-word depths.

The standard countable Hamming or Kraft bound alone would not imply this integer zero-density conclusion for a countable union of cylinders. The key additional input is the genuine finite-time absorption tail from R83, which controls unbounded yet finite return words on positive inputs. In particular the natural density conclusion is not being inferred from a Haar-null set without this argument.

## 4. Positive local confluence of many consecutive actual positive integers

There is a separate positive consequence of the precise R83 return proof, confirming substantial genuine deterministic coalescence even though the inverse-amplification route just analyzed cannot exclude individual exceptions.

For any fixed integer c, begin directly with x and y=x+c, so d=0. The R83 drift and compact-state trials prove that the expected number J of embedded return transitions to absorption is O(1+log(1+|c|)), with a uniform absolute constant: the first entry cost is bounded by V(c) divided by the Foster drift margin, and the remaining cost from the finite set is uniformly bounded. The uniform tail of each odd-offset excursion, and length one of an even-offset transition, yield conditional truncated expected duration O(sqrt(N log(2+N))). Summing this bound over existing transitions up to J, as in R83 Section 5d, now gives uniformly in c

    Haar{no finite affine synchronous merge of x and x+c by N}
       << (1+log(1+|c|)) sqrt(log(2+N)/N).                 (9)

There is no initial slope-alignment phase in this case. If c=0 the actual probability is zero. For translation states an absorbed pair has exactly the same accelerated value at the same time, which then stays equal at all later common times.

Choose integers K>=1 and N=floor((log_2 X)/2). Apply (9) simultaneously for all integers c with |c|<=K. The union of exceptional finite-prefix events is again a single union of residue classes of x modulo 2^N, so integer rounding is paid **once**, not once per c. Discard m<=K to keep every translated starting point positive. Therefore except for at most

    O(K+ X K log(2K) sqrt(loglog X/log X) + sqrt X)         (10)

positive integers m<=X, the entire integer block [m-K,m+K] satisfies the actual synchronous identity

    T^N(m+c)=T^N(m)    for every integer |c|<=K.            (11)

In particular all ordinary orbits of those consecutive positive integers intersect. This is a stronger constructive local conclusion than separate asynchronous eventual equivalences: on a good block **one common deterministic image at a prescribed finite time** has been certified by the real affine words. Taking K=(log X)^(1/2-epsilon) with fixed epsilon>0 yields blocks of growing length around a density-one set of centers. All probability bounds are uniform in the specified shifts; the union is not based on independent translated orbits.

As an elementary further consequence, partition [1,X] into consecutive intervals of length K (and a last shorter block). A block containing a center satisfying (11) has one image under T^N; the all-bad blocks account for at most the number of bad integers in (10). Thus

    |T^N({1,...,floor X})|
       <= O(X/K + K + X K log(2K) sqrt(loglog X/log X) + sqrt X).

For instance K comparable to (log X)^(1/4)/(loglog X)^(3/4) gives the upper O(X ((loglog X)^3/log X)^(1/4)). This is one elementary range-compression consequence; no claim of optimal cardinality reduction against standard drift-based bounds is made. The useful point is (11), the actual local constancy over long consecutive blocks.

Every invariant of genuine eventual orbit classes is therefore simultaneously constant on such blocks, independently of how many classes may exist. But this is still a density assertion: a specific exceptional positive input and its special ancestors can fall outside every good block used in this estimate. For example the unbounded dyadic inverse sequence 2^j m stays in the same actual orbit class as m, yet is itself of density zero, so (10) does not guarantee that sequence intersects a good block. Neither (9) nor (11) supplies a positive-density inverse basin for every possible exception. In the R83 relaxed-to-original criterion one still needs a genuine repair of the specific exceptional bases used by a path from a given starting integer to 1. The strict Kraft theorem shows why repeatedly using the paired return architecture to manufacture many exceptions does not supply that missing step. This is also the common lesson for the prime-history problem: strong average local coalescence or relative source transfers need not control a prescribed arithmetic atom or a full branching terminal profile. No claim of new true twin endpoints or a solution of classical Collatz follows.

## 5. Independent finite verification in Lean

The companion PairedReturnExample.lean was replayed in Lean 4.33.1 (819816b2e0a3, release), with -DwarningAsError=true, exit 0. Its paired_return theorem proves both endpoints of the explicit progression (3), uniformly in its natural-number parameter. Its repair_cylinder_witness verifies on the representative 46 that the two synchronous trajectories merge at time 6 and that none of times 1,...,6 satisfies either return-state equation y=9x+2 or x=9y+2. The latter computation excludes any earlier affine return identity on the full certified R83 residue cylinder, since such an identity would hold at 46. Both printed axiom sets are [propext, Quot.sound], without sorryAx. File SHA256 8b44e7ff870a732307de5b44a651db4af2ec8a97b303557b83aa3b2aabafdaa9. The probabilistic Kraft and inverse-closure theorems above are paper deductions using R83, not covered by this finite Lean check.
