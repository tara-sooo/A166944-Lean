# Two-sided logarithmic distances for relaxed Collatz between high occurrences of an actual prime tree

## Statement and the distinction between directed and undirected moves

The relaxed Collatz digraph on positive integers has U(n)=3n+1 at every vertex and D(n)=n/2 when n is even. Its underlying undirected graph also allows B(n)=2n and V(n)=(n-1)/3 when the result is a positive integer. Distance in the undirected graph counts all four kinds of legal steps; in the directed graph only U,D are allowed. The results of the two independent relaxed-Collatz projects linked below give directed reachability to every destination coprime to 3. They do not say that a directed logarithmic length bound follows just by taking the underlying graph.

For a true prime v>3 write e(v)=1 if v=1 mod 6, and -1 otherwise, and N(v)=v-2e(v). At a nonterminal v its actual children are all prime occurrences of N(v); if N(v) itself is prime, stop. Thus repeated occurrences are a priori different nodes and supplanting a stop by a terminal swap is not the tree below.

**Theorem.** Fix 0<rho<alpha<1. For all sufficiently large X, apart from at most O(X^(1-epsilon)) true roots p in [X,2X], the following holds simultaneously in the entire terminal-stopped tree of p. Around each prime occurrence q>=X^alpha put the integer interval I(q)=[q-X^rho,q+X^rho]. For every two distinct such occurrences q,r and every pair of points m in I(q), n in I(r), the distance in the undirected relaxed Collatz graph satisfies

    c log X <= dist(m,n) <= C log X.                          (1)

In particular the minimum distance between the two whole intervals has the same order. The upper bound is deterministic for all positive m,n<=3X. The lower bound holds even if all legal intermediate heights are unrestricted. The comparison is about actual primes belonging to one and the same tree; the possible ancestor depths, the widths of the translated starting intervals and the numbers of choices of relaxed or inverse moves are not fixed. No GRH, Hughes distribution theorem, unproved prime independence, or ordinary Collatz convergence is used.

More generally, for each fixed finite menu of partial maps (a x+b)/c of the positive integers into themselves, with a,c positive and supported only at primes 2,3 and with fixed integer b, there is a small kappa>0 so that the following holds off the same kind of power-small exceptional set: the sets of all legal outputs from I(q) and I(r), after at most h=floor(kappa log X) independently chosen moves on each side, are disjoint. Include the empty word. Legality only restricts inputs further; the bounds count even word possibilities that are not always legal. Menu parameters, alpha,rho are fixed before X. For a not necessarily inverse-closed menu this is a statement about forward images, not a directed upper bound.

## 1. True genealogical input

The actual R109 paper "All-depth sibling-branch Collatz separation on the actual prime genealogy", sections 1,2,2b, proves these two assertions independently of the choice of dynamical menu.

* On a nonempty downward lineage, an ancestor x and descendant y satisfy x=A y+E, A>=5, (A,6)=1 and |E|<=A/2. Indeed the positive cofactor of every proper edge is at least 5, with additive intercept +2 or -2. The normalized intercept is bounded by 2 sum_{n>=1}5^(-n).
* Given true labels q,r>=Q=X^alpha, not necessarily unequal, the number of roots in [X,2X] possessing them as two incomparable occurrences is at most C_s (X/(qr))^s, for every fixed s>1. The proof uses their single real lowest common ancestor, the three genuine chains and the remaining sibling product. The signed cofactor is uniquely oriented by its class mod 6; the sum of the weights A^(-s) on genuine upward chains of any length is bounded at a fixed sifted-prime modulus (a signed adaptation of the Ford--Konyagin--Luca row bound). The constant may depend badly on s, which is fixed first. This is not independence of two branches or a statement about s=1. Multiplicities at the split are covered.

We use these two assertions exactly in this form; neither requires the new estimates for the dynamics.

## 2. Finite affine words, including genuine inverse choices

Represent each map by the integer matrix [a b; 0 c]. Let H>=2 bound the maximum absolute row sum of every matrix in the menu, and M>=2 its cardinality. The product matrix for any word w of length <=h has positive 2,3-smooth diagonal entries a_w,c_w and all its entries have absolute value <=H^h. This uses submultiplicativity of the row-sum norm. There are <2 M^h word choices, including shorter words. If paths from x+i and y+j meet, |i|,|j|<=R=floor(X^rho), there exist two such words with

    U(x+i)-V(y+j)=E0,
    U=a_w c_v, V=a_v c_w, |E0|<=2 H^(2h), 1<=U,V<=H^(2h).     (2)

Here U,V in (2) are positive integer coefficients, not dynamical instructions. Formula (2) is only necessary, so using all integer solutions as an upper is safe.

For comparable occurrences take x=A y+E from section 1. For y>=Q and X sufficiently large, R=o(y) and x+i>=Ay/2. Equation (2) gives Ay/2<=H^(2h)(y+R+2), hence A<=6 H^(2h). The integer UA-V cannot vanish, since the prime divisors of U,V are only 2 and 3 whereas A>1 is coprime to 6. Consequently

    y <= |UA-V| y <= U(|E|+R)+V R+2H^(2h)
      << H^(4h)+(R+1)H^(2h).                                  (3)

Choose kappa so both terms are o(X^alpha). This rules out every such comparable pair deterministically, irrespective of the total depth.

For incomparable occurrences fix q and two words. Solve (2) for r: as the two integer shifts vary, r belongs to *one real interval* of length at most 2R(1+U/V). Thus there are O((R+1)H^(2h)) possible integers r, rather than O(R^2) independent shift choices. All words together give O((R+1)(MH)^(2h)) possibilities. The fixed-pair root upper now gives

    # exceptional roots <<_s X^s (R+1) (MH)^(2h) Q^(1-2s).     (4)

Indeed use r^(-s)<=Q^(-s) for each candidate and sum q^(-s) over all integers q>=Q; dropping primality is legitimate here. At s=1 the limiting exponent without the word factor is 1+rho-alpha<1. Fix s>1 close enough that the exponent is still strictly below 1 and then choose kappa>0 small enough for (3) and for the extra 2 kappa log(MH) in (4). This gives a fixed epsilon>0. It counts repeated labels at distinct incomparable occurrences too, since the empty words would meet. Both choices are independent of X.

Apply this to U,D,B,V as a single inverse-closed legal menu. A path of length <=2h between any two points of the two intervals could be split at a middle vertex; the second half reversed is a legal word. This contradicts the common-output bound. This proves the lower half of (1). The analogous lower for directed paths of U,D follows since those are a subset, not because directed paths can be reversed.

## 3. Deterministic upper in the undirected graph

There is a particularly short actual route toward 1 which is not a forward-only relaxed argument. For x>1:

* When x=1 mod 3, use V to reach (x-1)/3.
* When x=2 mod 3, use B,V to reach (2x-1)/3.
* When x=3k, k>=1, use U,B,B,V,V,D at the successive vertices

      3k, 9k+1, 18k+2, 36k+4, 12k+1, 4k, 2k.

Every step is a positive integer edge, including each inverse step. In all cases the endpoint is at most 2x/3, after at most six steps. Iteration reaches 1 within 6 ceil(log_(3/2) x) undirected steps. From 1 reverse the same construction for the second vertex. This proves

    dist(x,y) <= 6 ceil(log_(3/2) x)+6 ceil(log_(3/2) y).

All intermediate vertices can even be kept <=12 max(x,y)+4. This proves the upper half of (1). It is not a bound on how quickly the directed relaxed maps, let alone the ordinary deterministic map, reach 1.

The independent Lean file RelaxedUndirectedDistance.lean formalizes the undirected edge and walk relations, the three residue words, the contraction, and the integer logarithmic-length bound: 2^k x<=3^k and 2^j y<=3^j imply an actual walk of length <=6(k+j). It does not formalize (4), the all-depth cofactor estimate, or the directed results of the external authors.

## 4. Interpretations and limits

The root exception in (4) is a power of X smaller than X. Therefore, on any actual root cohort with positive mass >=X/(log X)^C and *pointwise total root weight* <=X^o(1), the exception is negligible. For instance this applies on the genuine Chen aggregate described in the earlier rounds and the unconditional R110 prescribed-least-prime aggregate. It is not an independent relative assertion on every single externally specified rare tuple or every conditional measure. If desired one may intersect with the previously established R113 synchronization inside the much smaller logarithmic neighborhoods under its own separate analytic hypotheses. Separation of the polynomial neighborhoods does **not** say all their points synchronize inside each neighborhood.

For the original directed menu, Price's project proves a path to every positive target not divisible by three, and Crnjak's directed construction also supplies this reachability. Primary sources: https://github.com/Leeham06972452/relaxed-collatz-conjecture/blob/main/paper.tex and https://github.com/lefttosolve2/open-math-agents/pull/368327 (merged commit 33c8b4987b77ccbe08b70c3e78415ac9d6fc7431). Their works are external; they are not independently rebuilt here. Thus directed paths between any two actual distinct high prime labels exist, but in our typical trees they require at least a positive constant times log X. Section 3 upgrades the length comparison to a two-sided one only for the underlying undirected graph. The fixed-word and interval exclusion is a barrier to a uniformly short routing transfer, not evidence against eventual reachability. The estimates neither supply a new twin endpoint nor settle the ordinary Collatz conjecture.
