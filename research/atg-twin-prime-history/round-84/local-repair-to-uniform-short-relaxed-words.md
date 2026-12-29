# Round 84: from almost-sure local repair to uniform short relaxed words

This note uses the independently audited R83 paired-affine-confluence theorem of routing. We derive a quantitative global-but-short relaxation consequence and identify the explicit gap to the integer conjecture. The R83 theorem supplies, for Haar m in Z_2, a finite **affine** joining certificate between the actual accelerated Collatz trajectories of m and 6m+1, with failure probability after N synchronous steps

    epsilon_N << sqrt(log(2N)/N).

The finite certificate event is a union of exact parity cylinders modulo 2^N, with a harmless fixed additional bit if needed. It yields an identity of the two actual affine word outputs on the whole cylinder, not just numerical coincidence for a sample 2-adic input. The deterministic ordinary map has the same eventual-orbit equivalence as its one-division accelerated map.

## 1. Measure-theoretic equivalence for all finite relaxed words

On Z_2 the relaxed moves are U(x)=3x+1 for any x and D(x)=x/2 on even x. A prescribed finite legal prefix maps Haar restricted to its admissible cylinder domain onto Haar: every U is a measure-preserving affine bijection on Z_2, and every D conditioned on its even domain maps the normalized half-cylinder to Haar. This follows by induction on the prescribed prefix, including the evolving legal domain. In particular, conditional on any one prefix being legal and on its current endpoint z being even, the quotient m=z/2 is Haar on Z_2.

The even U move from z=2m to 6m+1 is conservative for ordinary eventual-orbit equivalence whenever the R83 local repair holds at m, since the ordinary first step from z is m. Odd U and legal D are ordinary steps and are automatically conservative.

There are countably many finite prescribed relaxed words and their prefixes. On each one, the set of original Haar points having a failed infinite-time local repair at a legal even-U prefix is null by the preceding conditional distribution and the assumed R83 theorem. Taking the countable union shows:

    For Haar-almost every starting x in Z_2, every legal finite
    relaxed word from x ends in the same ordinary eventual-orbit
    equivalence component as x.

The converse inclusion of ordinary forward paths in relaxed paths is immediate. This is an actual measure-theoretic statement about the two maps on Z_2, not an all-positive-integer reachability theorem. The positive integers and the points in the known cycle form Haar-null sets. In particular the published relaxed reachability from positive integers to 1 cannot just be composed with this almost-everywhere statement to settle those integers.

## 2. A uniform finite-word certificate for most actual integers

Fix N and K. For any prescribed prefix of length at most K, the Haar mass on which it is legal, ends at an even state and its ensuing extra U has no R83 finite repair by time N is at most (1/2) 2^{-q} epsilon_N, where q is its number of D moves: the normalized push-forward is Haar after every legal prefix and its admissibility probability is exactly 2^{-q}. Summing over all prescribed prefixes of length j gives (1+1/2)^j rather than 2^j. Summing over j<=K gives an exceptional Haar mass

    O((3/2)^K sqrt(log(2N)/N)).                                (1)

This exceptional event is a finite union of residue classes. Indeed the legality and endpoint of a prefix with at most K divisions, followed by division by 2 to obtain m, determine m modulo 2^N from the original x modulo 2^{N+K+O(1)}: multiply the rational affine identity by its exact power-of-two denominator. The finite R83 repair certificate is then determined from that residue. All words share this upper common residue precision. Hence the corresponding proportion among actual positive integers n<=X is at most the Haar bound in (1) plus

    O(2^{N+K}/X).

Take N=floor((log_2 X)/2). For any fixed epsilon>0 choose K=floor((1/2-epsilon)log_(3/2) N) (or K=0 if exceptionally small X). The resulting bad proportion is

    O(N^-epsilon sqrt(log N) + X^-1/2 polylog X) = o(1).

For every retained actual positive integer n, **all** legal relaxed words of length at most K from n have genuine ordinary-orbit equivalence certificates connecting n with their endpoints. Indeed each nonstandard even U is repaired by a finite R83 joining certificate on the actual integer m, ordinary steps are already legal, and eventual-orbit equivalence is transitive. The actual repair lengths can also be bounded by O(K(N+1)) in the individual accelerated iterates, by aligning the meeting times at each transitivity step (raw steps differ by at most a fixed factor). No assumption is made about the endpoints' later ordinary convergence.

This conclusion is stronger than density-one repair for a single local edge: it is uniform over every finite relaxed choice up to a growing length. It is still a short-window statement.

## 3. Why this does not establish ordinary Collatz

Every relaxed path from n to 1 requires at least log_2 n halvings, since a U step only increases the positive integer, whereas a D step can divide by at most 2. On a typical large dyad, the required relaxed-word length is therefore at least a constant times log X. The uniform repair length in Section 2 is only of order loglog X. Even before knowing how long the particular published relaxed reachability proofs' paths are, this is a rigorous scale gap.

One cannot remove the gap by choosing a successful path after examining the entire initial integer and asserting its successive endpoints remain Haar. Haar preservation in Section 1 applies to each prescribed finite prefix on its admissible domain; an adaptive choice using further residue bits or archimedean information can bias the conditional state. The union bound in Section 2 explicitly pays for all admissible choices, and becomes ineffective for exponentially more possible long words. Improving this to all relevant adaptive paths requires new quantitative information about actual exceptional local repairs or a particular finite certificate's conditional routing law. A density-one local-repair statement, even a quantitative one, is not the missing universal backward-basin closure.

This is a concrete counterpart to the ATG distinction between independently controlled relative marker-join transfers and the entropy cost of an entire rare selected hierarchy. The arithmetic systems remain different: ordinary Collatz must rule out every positive exceptional orbit, while the prime genealogy already descends and must independently supply new terminal colors. No implication between the original conjectures or convergence of all positive integers follows from this short-word bound.
