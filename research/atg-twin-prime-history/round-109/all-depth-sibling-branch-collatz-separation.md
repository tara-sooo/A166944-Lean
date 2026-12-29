# All-depth sibling-branch Collatz separation on the actual prime genealogy

We prove a power-saving bound for actual prime roots whose complete descendant tree contains two incomparable high prime occurrences that meet under ordinary Collatz in a short logarithmic time window. The bound has no depth cutoff, and uses only counting of actual arithmetic cofactor paths. An elementary direct bound already separates all nodes at any fixed height exponent alpha>1/6; a signed adaptation of the classical Ford--Konyagin--Luca sifted-chain row estimate removes that threshold and proves the same for every alpha>0. It also applies to repeated prime labels at distinct incomparable occurrences. Together with the independently developed same-lineage pointwise obstruction, it separates all high occurrences in a typical actual tree. No GRH, Hughes theorem, probabilistic model of primes, or the ordinary Collatz conjecture is needed.

The same complete-tree count implies a negligible exceptional weighted mass on the new positive actual Chen carriers. It is a common-theory separation statement, not supply of new true terminal endpoints.

## 1. Actual tree and the unique unit-six inverse sign

For every true prime v>3, let e(v)=1 for v==1(mod6) and e(v)=-1 for v==5(mod6). Put D(v)=v-2e(v). The complete prime genealogy stops at a terminal v (D(v) is prime); otherwise its children are every true prime factor occurrence of D(v), with multiplicity. These are literal occurrences in a rooted tree, not a set of labels; two distinct occurrences can have the same value. The map is strictly decreasing along nonterminal child edges, since D(v) is a unit modulo 6 and a composite proper factor q of it satisfies v<=a q+2 with a=D(v)/q>=5, and q<= (v+2)/5<v. Thus the complete tree is finite. No deterministic swap edges at its terminal leaves are included in this tree.

Write any such directed parent relation as

    v=a q+delta,      a>=5, (a,6)=1, delta=+2 or -2.        (1)

For given a,q (units modulo 6), the possible parent v in our relation is uniquely determined: among a q±2, exactly one is a unit modulo 6, and this is also the one with D(v)=a q. Explicitly if a q==1(mod6) the sign is minus, and if a q==5(mod6) the sign is plus. The other value is divisible by 3. This uniqueness is essential; no independent factor of 2 per level of a long path is necessary.

Along an actual path with cofactor sequence a_1,...,a_h the ancestor x and descendant y satisfy

    x=A(y+theta),       A=prod a_i,       |theta|<=1/2.      (2)

Indeed the normalized intercept is a sum of signed terms of magnitude at most 2 divided by successive products of suffix cofactor factors, each at least 5. Its absolute value is at most the geometric sum 2 sum_{k>=1}5^(-k)=1/2. For an empty path take A=1,theta=0. The bound is independent of depth. For a specified child y and entire cofactor sequence the actual possible ancestor x is unique by (1), though it may fail true primality; allowing such a sequence in an upper only enlarges the count.

## 2. A fixed-pair root upper over arbitrary depth

Suppose q,r are values of two actual incomparable prime occurrences descending from a root p in [X,2X]. They need not have distinct prime values. Let v be their lowest common ancestor as literal occurrences and let u,w be the two distinct child occurrences of v on the two paths. At the actual split,

    D(v)=h u w,       h>=1 a unit modulo 6.                 (3)

Here h is the actual product of all other sibling prime occurrences; if u and w have the same label then their two occurrences still both divide D(v), so that (3) includes the corresponding square factor and is equally valid.

There are three genuine cofactor sequences: from p down to v, from u down to q, and from w down to r, with products A0,A1,A2 respectively. All three may have arbitrary length, including zero. By (2) and the unique parent sign at (3), the root has the form

    p=A0 [h A1 A2 (q+theta1)(r+theta2)+delta+theta0],
    |theta1|,|theta2|,|theta0|<=1/2,       |delta|=2.

For both q,r>=Q with Q tending to infinity this gives

    A0 A1 A2 h <= 4X/(qr),                                 (4)

uniformly in all three path lengths and in h. For example the bracket after division by h A1 A2 is at least (q-1/2)(r-1/2)-5/2 >= qr/2 for all large Q. In particular this is a real multiplicative restriction on the cofactor choices, not independent per-generation height limits.

For fixed q,r, the three ordered sequences and h determine **at most one** possible integer root p: reconstruct the path ancestors from q,r via (1), form h u w and its unique parent v, then reconstruct p by the above-v inverse sequence. We need not test which intermediate values are actual primes for the upper.

Define

    A_s = sum_{a>=5, (a,6)=1} a^(-s),
    Z_s = sum_{h>=1,(h,6)=1} h^(-s).

For any fixed s>1 with A_s<1, the positive Dirichlet sum over all the structures in (4), with arbitrary full depths, is exactly

    Z_s (1-A_s)^(-3).                                      (5)

In fact each ordered sequence of length l has weight sum A_s^l, and summing all lengths gives the geometric series, independently in the three positions. Rankin's positive upper in (4) now proves

    # possible roots for fixed q,r
             <<_s (X/(qr))^s,                             (6)

or zero if (4) is impossible. This bound concerns real root integers possessing the specified occurrence paths; it is not a random genealogy model. Counting structures rather than unique roots safely overcounts.

We may take s=5/4. For clarity a rigorous elementary numerical bound for (5) is included. The possible a are 6k-1 or 6k+1, k>=1. Monotone integral comparison gives, for N0=16,

    A_(5/4) <= sum_{k=1..N0}[(6k-1)^(-5/4)+(6k+1)^(-5/4)]
               +(2/3)[(6N0-1)^(-1/4)+(6N0+1)^(-1/4)]
             < 0.992 <1.

The final inequality can be checked by a small entirely rational certificate. Set B=10^6 and U(m)=ceil(B m^(-1/4))/B, obtaining the numerator by the smallest integer j with m*j^4>=B^4. Then replace every m^(-1/4) by U(m) in the displayed upper, and m^(-5/4) by U(m)/m. The resulting exact rational is

    5358141561741775364554845613308805630069
    /5401986794623988811511485818490525000000 < 124/125.

This is a positive exact bound, not an assumption about a zeta root or a floating comparison.

## 2b. Remove the threshold: a classical signed sifted-chain bound for every s>1

The original Ford--Konyagin--Luca, *Prime chains and Pratt trees*, Theorem 1 and Section 2, uses a contracting finite residue matrix to count all upward Pratt chains with bounded height ratio. Primary source: https://www.ford126.web.illinois.edu/wwwpapers/chains.pdf, printed pages 6--8 (especially the row sum calculation on page 7). For our different actual signed neighbor rule the rows change in one useful point: the cofactor is a unit modulo six, but **a=1 is not a proper nonterminal edge**. We verify the exact changed matrix rather than apply their theorem verbatim. At s>1 this gives unconditional contraction by elementary row sums, without the weighted s<=1 critical primitive-root input used in our earlier R58--R60 work.

For a positive unit-six integer m put m_tilde=e(m)m, with e(m)=1 or -1 according to m mod6. This normalization is completely multiplicative and m_tilde==1 mod6. The actual proper parent relation (1) becomes exactly

    v_tilde=2-a_tilde q_tilde,

because D(v) has the opposite sign residue to v. In particular there is one signed cofactor per positive magnitude a, not two independent sign choices.

Fix an arbitrary real s>1. Choose a sufficiently large *fixed* y and let P be the product of primes 5<=l<=y, U the unit group modulo P. The finite nonnegative matrix for possible genuine high upward chains is

    M(b,t)=sum_{a>1,(a,6)=1, a_tilde t==2-b (mod P)} a^(-s),
              b,t in U.

Every actual prime chain whose labels exceed y has all its signed states in U. We are allowing extra sifted integer links and not assuming they are genuine primes. The sum of their path weights is an upper on actual chains.

For row b write d=gcd(2-b,P). In a contributing term necessarily gcd(a,P)=d, so a=d k with gcd(k,P/d)=1, (k,6)=1 and a_tilde=d_tilde k_tilde. Modulo P/d there is one possible t; modulo the prime factors of d there are phi(d) free unit choices. Therefore for d>1 the exact row sum is

    phi(d) d^(-s) sum_{k>=1,(k,6P/d)=1} k^(-s)
      = T_y(s) prod_{l|d} (l-1)/(l^s-1),

where

    T_y(s)=prod_{l>y prime} (1-l^(-s))^(-1).

For d=1 this same unrestricted a>=1 formula gives T_y(s). But a=1 has exactly one unit t, since 2-b is a unit in this row. Removing this illegal terminal-swap link subtracts exactly one, so the row sum is T_y(s)-1. This subtraction is essential for our all-unit matrix.

For every l>=5 the elementary convexity inequality l^s-1>=s(l-1) gives (l-1)/(l^s-1)<=1/s<1. The convergent Euler tail T_y(s) tends to 1 for fixed s>1. Choose y so T_y(s)<min(s,2). We obtain the strict uniform row bound

    R(M)<=max(T_y(s)-1, T_y(s)/s) = rho <1.

Thus the total weighted mass of all actual upward chains from any fixed true starting prime q>y, including length zero, obeys

    sum_actual chains from q A^(-s)
       <= sum_{j>=0} 1^T M^j e_(q_tilde)
       <= |U|/(1-rho) = C_s.

Each genuine upward path contributes its product A of positive cofactors. Distinct literal multiplicity choices do not need to be counted for a root existence upper: repeated occurrences with the same path values are covered by the same cofactor word, and the two occurrence split in (3) still demands h u w as an actual product.

Return to the genuine LCA configuration of section 2, now with q,r sufficiently high to exceed the fixed y. Sum first the true chains from q and r (determining u,w); their independent *upper* harmonic sums are each at most C_s. Sum the residual h with positive weight h^(-s) over the unit-six monoid, with finite total Z_s. For each such triple the split parent v is uniquely determined; if it is not an actual valid high prime split discard it. If it is actual, its above-v true chain weight sum is again at most C_s, uniformly in that v. Thus the weighted sum over the three genuine sequences and the common split product is <= C_s^3 Z_s. By (4), the root upper (6) follows for **every fixed s>1**, without the restriction A_s<1 and without a depth cutoff.

This improvement uses the actual primality of all intermediate labels only to place them in the fixed sifted prime-unit states; it is not an assertion of independence of real branches. The common root still has to be reconstructed via its one genuine split integer. The constants may grow as s decreases toward 1, so s is fixed first and X is then sufficiently large. No conclusion at s=1 is claimed.

## 3. Ordinary short joins between incomparable high occurrences

Let T be the accelerated ordinary Collatz map. For fixed positive q, fixed i,j<=K, the equation T^i(q)=T^j(r) has at most 2^j possible positive integer r, since each actual ordinary step has at most two inverse branches. Hence for fixed q there are at most (K+1)^2 2^K values r that meet its ordinary orbit at some pair of times in [0,K]^2. We may ignore primality and relative ordering of these r for an upper.

Sum (6) over all such q,r>=Q. For each fixed q the weighted sum of candidate r^(-s) is at most (K+1)^2 2^K Q^(-s), whereas sum_{q>=Q} q^(-s)<<_s Q^(1-s). We obtain

    # roots p in [X,2X] with a pair of incomparable
      high actual occurrences meeting in [0,K]^2

        <<_s X^s (K+1)^2 2^K Q^(1-2s).                   (7)

The count includes every possible real tree depth, every actual lowest common ancestor and all repetitions between incomparable branches. No dependency between actual paths is suppressed: the single-variable integer reconstruction of the common ancestor in (3),(4) is vital. It would be invalid to count two arbitrary independent prime sequences and presume a common root exists.

With s=5/4, Q=X^alpha and K=floor(kappa log_2 X),

    (7) << X^(5/4-(3/2)alpha+kappa) (log X)^2.              (8)

Thus even the unconditional direct elementary cofactor estimate saves a fixed power for alpha>1/6. With section 2b, (7) is valid for every fixed s>1. For arbitrary fixed alpha>0, choose 0<kappa<alpha/2, and then choose s>1 sufficiently close to 1 so that s+(1-2s)alpha+kappa<1. It follows that (7) saves a fixed power of X for **every prescribed fixed polynomial height Q=X^alpha**. This works on all real prime roots (which are a subset of the counted integer candidates), so in particular its relative exceptional fraction among the true primes in the dyad tends to zero by the ordinary prime number theorem. The same count also treats identical q=r at distinct incomparable occurrences, since time i=j=0 is among the compared pairs. It polynomially strengthens mere weak convergence of a single random genealogy lineage.

The direct argument of sections 1--2 by itself has threshold alpha>(s-1)/(2s-1) with A_s<1, before the chosen positive kappa. The sifted-chain argument of section 2b genuinely removes this restriction by taking any s>1. No uniform bound as alpha tends to zero is needed or asserted.

## 4. Along-chain completion and the true weighted source

For completeness, on the terminal-stopped tree considered here, the independently developed same-lineage finite-word obstruction is particularly simple with (2). Suppose distinct comparable occurrences have larger value x and smaller y>=Q. Then x=A y+C with A>1 a unit modulo 6 and |C|<=A/2. The exact ordinary affine formulas imply that if T^i(x)=T^j(y) for i,j<=K then x<=(|C|+3)9^K: multiply by 2^K, use the nonvanishing integer slope difference since A is not a product of powers of 2 and 3, bound the intercept by (|C|+2)3^K, and use x<=3^K(y+1). Together with x>=A(y-1/2) this gives y<=2*9^K (for A>=5). Hence choosing kappa also so that 2*9^K<Q deterministically rules out comparable high occurrences meeting in this time window. This is only the terminal-stopped case; any separately allowed terminal swaps would require their own path convention and are not part of (1)--(8).

Combining this pointwise chain statement with the strengthened (7) from section 2b, for each fixed alpha>0 and some fixed kappa(alpha)>0, all distinct literal high occurrences >=X^alpha in the complete actual tree of a typical true prime p~X have pairwise disjoint ordinary Collatz orbit segments up to time K. In particular their prime labels are distinct. There is no restriction on the length of the actual factor genealogy. Repetitions within a branch are already impossible by strict descent.

The new actual positive Chen predecessor carriers assign weights bounded by X^o, and their natural genuine positive mass is >=X/(log X)^C for a fixed C. The strengthened exceptional root count (7), times this maximum weight, is power-small relative to that mass. Consequently the complete high descendant-tree separation just proved also holds after discarding o(1) of that actual weighted positive Chen mass. This does not require any separate distribution theorem for the conditional Chen descendants, nor does it sample a different root population. The direct three-star proof at the first Chen generation additionally addresses the growing local neighborhoods and can use its own explicitly chosen time horizon. The sifted-chain improvement itself now covers all polynomial heights, including every balanced first-generation factor.

## 5. Optional bounded-depth contrast

If one only considers incomparable occurrences whose three connecting cofactor paths have each at most a fixed depth h (or at most O(log log X)), the restriction A_s<1 can be dropped at the expense of a subpower factor. With product cutoff Y, the weight sum at s=1 of each path of length l is at most (sum_{a<=Y}1/a)^l<< (1+log Y)^l. The factor h in (3) costs another ordinary harmonic log. Summing up to h gives total X^o when h=O(log log X). The fixed q,r root upper is then X^(1+o(1))/(qr), and the short-join count is

    << X^(1+o(1)) (K+1)^2 2^K / Q

using sum_{q<=2X}1/q<<L. This saves a fixed power whenever Q=X^alpha with any fixed alpha>0 and kappa<alpha. The direct all-depth theorem (8) is different: it absorbs every allowed path length into a convergent cofactor series, not a growing-depth harmonic truncation. Section 2b attains arbitrary positive polynomial height without even this depth restriction by the signed sifted-chain row sum.

## 6. Scope

This is a true simultaneous multiplicative-tree versus ordinary-orbit result: one actual root's whole high occurrence tree has no short physical cross-meets with high probability, and comparable nodes have the exact pointwise delay. Its proof does not use merely single-lineage first-passage/clock distribution, an averaged local repair conjecture or independence of siblings.

Ordinary Collatz could still hold for every positive integer. All these distinct segments could eventually meet after the indicated logarithmic time window, and our theorem gives no later stopping-time upper. Neither does the high-node separation produce a true terminal on a previously unknown prime value: under finite twin endpoints the high occurrences can all be nonterminal, and their low terminal tails are not addressed here. The bound supplies no independent positive lower on the genuine prime alternative of the weighted Chen source. No proof of either conjecture is claimed.

