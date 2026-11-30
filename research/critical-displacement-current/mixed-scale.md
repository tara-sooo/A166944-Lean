# Mixed-scale discovery scores, product-stopped prefixes and averaged boundary tolls

2026-12-01 JST. Continuation of 2555e8eeee77a831ff2d8e3df943b59ecc1fa5c3 on research/min-critical-displacement-current. Clock-reset greedy map, NOT chronological MIN. Extends chain-shadow.md with a variable-dimensional sieve on overlapping prime pools, a tilted discovery tree and a uniform interval/scale-boundary argument. Paper deductions and executed finite V8 diagnostics, no Lean kernel verification, no literature priority assertion or twin-prime proof.

## 1. Definitions and scope

As before X=6 floor(w^2/48), N=X/6+1, L=log X, ell=log L. At a positive multiple-of-6 center x, p(x)=min(lpf(x-1),lpf(x+1)), d(p)=p-epsilon_p, epsilon_p=1 if p=1 mod6 and -1 if p=5 mod6. Actual active edge x->x-d(p) for p<=w; zero and p>w are terminal. Every original tag a in [0,X] cap 6Z has a strictly decreasing physical trajectory; total lifetime drift at most a. D=sum lifetime drifts <=NX/2, with equality under complete zero collapse.

Fix 0<b<1. Let V=floor(L^b) and P=6 prod_{5<=r<=V} r. All primes <=V are allowed in the low map T_V. The exact conductor barrier gives every low segment width <=P-6 and P=exp(O(L^b))=X^o(1), by Chebyshev. Fixing s mod P determines every such low segment after any specified high shift; periodic extension to all integer 6-centers is allowed for upper envelopes. Actual nonnegative paths coincide with the extension. In this checkpoint no maximum low firing count or selected low support is imposed. The entire low primorial is small because V is polylogarithmic.

For an upper cutoff Z<=w, call every p in (V,Z] a nonbase label; unlike previous work, there is NO missing intermediate band. A k-block consists of k such actual edges, each preceded by a complete T_V low segment; no label >Z intervenes. Include the last nonbase edge. It may repeat labels and mix any scales in (V,Z]. Max span H_k=k(P+Z+1). A terminal after a low run does not execute a nonbase edge.

Choose U=L^4, z=exp(L^eta), with fixed 0<eta<1, and define the per-visit roughness score
    lambda(p) = sum_{U<r<=z, r<p; r prime} 1/r,
    Phi=sum_{visits i} lambda(p_i),
    S=sum_{DISTINCT nonbase labels p used} log p.              (1)
These are exact finite sums; lambda is nondecreasing, zero for p<=U. The identity
    Phi=sum_{U<r<=z} (# visits with p_i>r)/r                   (2)
is a layer-count formula across ALL thresholds, even if the high labels repeat. In contrast to the previous uniform 2k-form sieve, each source contributes its own depth of roughness. A high discovery increases S only once, but every visit contributes to Phi.

We will use block counts K<=L and log Z=u<=L, with K log K and K ell log z suitably small for interval transfer. For the tilted support bound below require u>=L^g0 for some fixed g0>0. All main theorems use these explicit regimes.

## 2. Positive-only discovery envelope and bounded weighted branching

For each lattice phase s mod P (weight 6/P), reconstruct exact low T_V segments. At the next nonbase source x=s-D_i, a discovered label p has fixed positive pin c_p=s mod p. There is at most one possible known-repeat child: the least p among known eligible c_p-D_i=+-1 mod p. Permit every new p in (V,Z] with either sign pin s=D_i+-1 mod p, even if a smaller known prime was eligible (a relaxation). A repeat leaves the raw cylinder weight unchanged, a new child multiplies it by 1/p. Append the selected jump -d(p), then reconstruct the next low segment from the fixed phase. Unknown nonbase negative conditions are not retained. The envelope's sibling cylinders can overlap; every actual block in the stated spectrum has a branch by the least-prime rule. The exact raw leaf weight on full CRT conditioned on 6|s is
    mu=(6/P) prod_{distinct nonbase labels p} (1/p).
No probability of an actual transported internal start being uniform is asserted.

The improvement is to WEIGHT EACH TRANSITION by exp(-lambda(p)), including repeats. The sum of weighted child factors is at most
    C_1=1+2 sum_{V<p<=Z} exp(-lambda(p))/p = O_b(1).
In fact the larger sum with exp(-lambda(p)/2) is bounded uniformly for all Z<=w. For V<p<=U use Mertens, sum=log(4/b)+O(1). For U<p<=z, lambda(p) is the cumulative reciprocal sum before p in that ordered pool. Integrating exp(-t/2) over consecutive increments 1/p shows sum <=2 exp(1/(2U)); there is no large logarithmic factor. For p>z, exp(-lambda(p)/2) << (log U/log z)^(1/2), and sum_{z<p<=w}1/p=O(ell), so the tail is o(1). Thus there exists a fixed C>1 (enlarge below), independent of X, Z and K, with
    sum_{depth k leaves} mu exp(-Phi) <= C^k.                 (3)
Here the split of the eventual two-form roughness exp(-2Phi) into two factors is crucial: use one factor to pay branching, keep the other for rarity. Using raw branching B=1+2sum 1/p would give B=O(ell) and an extra log ell cost per visit.

There is also a tilt in the DISTINCT positive log-product S. For u>=L^g0 let
    c0=min(g0/2,eta)/2, theta=c0/4>0.
For log p<=L^(g0/2), theta ell log p/u=o(1). For larger p, lambda(p)>=c0 ell for large X by Mertens, whereas theta ell log p/u<=theta ell<=lambda(p)/2. Hence uniformly
    exp(-lambda(p)+theta ell log p/u)
                       <= exp(o(1)) exp(-lambda(p)/2).
Multiply NEW children only by this extra exp(theta ell log p/u). Repeat factors remain <=1. The same fixed C, chosen sufficiently large, gives
    sum_{depth k leaves} mu exp(-Phi+theta ell S/u) <= C^k.    (4)
Dropping children for deterministic stopping, conductor cap, or incomplete chains only reduces the weighted sum. For variable stopping at depths 1,...,K, sum bounds by O_C(C^K), from the geometric series. This weighted-tree inequality applies across the whole nonbase spectrum, with no separation among its discovered primes. The tilt does NOT charge globally new information for a repeat or for a new local start.

## 3. Roughness with a sieve pool overlapping discovered labels

For a leaf with k<=K, source offsets D_i are strictly increasing multiples of 6. There are 2k distinct forms s-D_i+-1. Their pairwise difference product Delta is nonzero, and
    log |Delta|=O(K^2 log(H_K+2)).
Use primes U<r<=z except those dividing Delta or pinned among this leaf's DISTINCT nonbase labels. Exclude pinned r even if some later source has p_i>r: otherwise the CRT product would not factor. Unlike chain-shadow.md the sieve pool can lie INSIDE the interval of permitted nonbase labels; this deletion is what makes mixed scales possible.

At retained r impose roughness only on sources with p_i>r. The forbidden density is exactly
    g_r=2 #{i:p_i>r}/r.
This is <1 for large X. Every actual least-factor path in the leaf satisfies these conditions. They need not suffice to make a relaxed branch actual. Their sum over the GOOD pool equals 2Phi-o(1) uniformly for K<=L: the loss from removed r dividing Delta is <=2K log|Delta|/(U log U), and from discovered pins <=2K^2/U. With log H_K=O(L), U=L^4, the combined loss is O(1/log L)=o(1). Also sum g_r^2<=4K^2 sum_{n>U}n^-2=o(1). Therefore the exact independent residue factor on unpinned good primes satisfies
    rho=prod_good(1-g_r) = exp(-2Phi+o(1)).                   (5)
No independence of actual firing choices is assumed; (5) is an exact product-cylinder calculation. In particular repeat visits are as expensive in roughness as new visits at the same scale.

For a finite interval I, choose the nonnegative even Bonferroni upper polynomial on this leaf with degree the smallest even integer >=C0(K+1)ell, C0 a sufficiently large fixed constant. At m violations sum_{j<=degree}(-1)^j binom(m,j) is >= the all-veto indicator and nonnegative. Under CRT, the error beyond rho is bounded by Lambda^(degree+1)/(degree+1)!, Lambda=sum g_r=O(K ell). Since rho>=exp(-O(K ell)), this gives upper expectation (1+o(1))rho uniformly by the factorial bound. The maximal expansion modulus has log
    O((K+1)ell log z)=O((K+1)ell L^eta).                      (6)
The fixed phase and high pins give a single AP modulo P times their distinct prime product. The expansion primes are coprime to this pin modulus. Counting any of the added residue classes in an arbitrary real interval gives length divided by modulus plus O(1), uniformly in endpoints. Each expansion modulus occurs once, coefficients +/-1, number of forbidden residue classes <=modulus. Summing AP rounding over the expansion gives error exp(O((K+1)ell L^eta)) per leaf.

## 4. Product budget instead of maximum-label times discovery count

If S<=A (or if stopped at its first crossing S>=A, where S<=A+u), encode the high discoveries by their squarefree product n, ordered visit indices of its distinct factors, and signs. For fixed n, with h<=K factors, at most binomial(K,h) h! 2^h <=(2K)^h <=(2K)^K records. At every unlisted high visit the repeat is uniquely the least eligible known p, and the low phase determines the next source; impossible records discarded. Include phase and final depth/stop type. There are <=exp(A) possible n, or <=exp(A+u) at the first crossing. Thus the complete-leaf and crossing-leaf counts respectively are
    <= P (K+1) exp(A) (2K)^K,
    <= P (K+1) exp(A+u) (2K)^K.                              (7)
This handles many distinct smaller primes within a block at larger maximum scale Z; charging h log Z is unnecessary. No encoding of a long repeat word or low firing counts.

Define
    F(A,K)=exp(O(log P + K log(2K+2)+(K+1)ell L^eta)) exp(A).
The O constant is absolute for the rounding/enumeration bounds (fixed b,eta); a crossing bound uses F(A+u,K). For a family of complete k<=K leaves with S<=A, Phi>=T, sum main terms by (3),(5):
    mu rho <= (1+o(1)) [mu exp(-Phi)] exp(-T).
Hence for any interval I subset [0,X] and fixed k=K (or union over k<=K, using geometric sum)
    # roots of such actual prefixes
          << (|I|+1) C^K exp(-T) + F(A,K).                   (8)
For actual first crossing of S>=A at some k<=K, use (4),(5):
    mu rho <= (1+o(1)) [mu exp(-Phi+theta ell S/u)]
                                      exp(-theta ell A/u),
where the leftover exp(-Phi)<=1. This gives
    # roots of first crossing within K visits
          << (|I|+1) C^K exp(-theta ell A/u) + F(A+u,K).       (9)
This bound is unconditional on any previous original trajectory: the roots are integer positions with the stated local prefix property. To use it for arbitrary weighted internal starts requires a spatial argument; simply counting such roots does not bound their incoming mass. All allowed primes in (V,Z] are included, not merely a designated high band.

## 5. Long mixed-scale blocks and their full spatial shadows

Fix 0<b<gamma<1, 0<beta<gamma, and set Y=exp(L^beta). Choose fixed eta<1-gamma. Choose a fixed c in (0,1), e.g. c=1/2, and let u=log Z range over [c L^gamma,L^gamma]. Let t=sqrt(log ell), which tends to infinity with t=o(ell); let K=ceil(u/t). Use a uniform product budget:
- for gamma<=1/2 take A=K u (all blocks satisfy S<=A);
- for gamma>1/2 take A=L^(1-epsilon) for a fixed 0<epsilon<1-gamma. This is a cap on actual log product, not on number of labels; an entire K-block can have distinct labels at much smaller scales and still fit.
For either regime log P=O(L^b)=o(u), H=K(P+Z+1)=Z^(1+o(1)). We have A=o(L) (for gamma<=.5 use K u=O(L^(2gamma)/t)), K log(2K)=o(L), and (K+1)ell L^eta=o(L). These hold uniformly over the stated u interval. In (8) take
    T=K log C+8u.
Call a complete K-block exceptional if S<=A and Phi>=T, dense if S>A, and ordinary otherwise (S<=A,Phi<T). No intervening medium-label condition; every p in (V,Z] is permitted. Uniform interval census for exceptional roots E_Z:
    # (E_Z intersect I) << (|I|+1) Z^-8 + F_X,
    F_X=X^o(1) uniformly over these upper cutoffs.            (10)
Whole-block shadow Omega_Z=union_{s in E_Z}[max(0,s-H),s] includes every high edge and all preceding low segments. As before
    |Omega_Z intersect I| <= O(H Z^-8) |I| + G_X,
    G_X=O(H F_X+H(H+1)Z^-8)=X^o(1).
Thus |Omega_Z|=o(X), and all actual exceptional complete block transports on arbitrary paths sum to <=N|Omega_Z|=o(NX) by strict descent. No bound on ancestry mass or path count is used. For a mesh of O(L^gamma) cutoffs, sum their shadow lengths: main O(X sum K Z^-7), error sum X^o(1). Since the smallest Z=exp(cL^gamma), their UNION Omega_* has length o(X); all choices of cutoff from this predetermined mesh, even based on actual histories, are valid in the deterministic shadow bound.

## 6. Middle-label toll in ordinary blocks, no middle gap

At an ordinary K-block, sum lambda(p)<T. Since lambda(Y)=(min(beta,eta)+o(1))ell by Mertens (Y may exceed the sieve cap), the number m of visits with p>=Y satisfies
    m<=M_Z=floor(T/lambda(Y))=O(u/ell),
    M_Z/K=O(t/ell)=o(1).
Every other visit has V<p<Y. Denoting their count n_mid, one obtains
    m <= tau_Z n_mid, tau_Z=M_Z/(K-M_Z)=O(t/ell).
The actual elementary current of marked high edges in the block obeys
    D_[Y,Z](block) <= (Z+1) tau_Z n_mid(block).                (11)
Alternatively use the exact layer-count relation (2) to bound all thresholds simultaneously: over ordinary complete blocks the sum of reciprocal-prime-weighted tail counts is <=(T/K) times the total nonbase visit count. This is a new hierarchy across mixed labels, not a fixed-band path exclusion. A high visit can be paid by a certain number of middle visits rather than forcing the whole block to be discarded. The cost per middle visit in (11) can still be much larger than its own elementary distance; this is not yet a contraction for total displacement.

Partition each entire physical path into runs whose labels are <=Z, separated by individual edges p>Z. Within each run compress all <=V portions exactly by T_V. Split the nonbase visits into complete consecutive K-blocks and a remainder of <K; the final low tail has no marked high current. There are <=1+n_>(a;Z) runs for each tag, where n_> counts actual p>Z edges. For the remainder high current we need only K(Z+1), not H, since the low pieces are not counted in D_[Y,Z]. Let D_dense,[Y,Z] be actual marked high current in dense complete blocks. Exact deterministic partition gives for total current across ALL original tags
    D_[Y,Z] <= N|Omega_Z|
              +(Z+1)tau_Z sum_tags n_(V,Y)
              +K(Z+1)(N+sum_tags n_>(a;Z))
              +D_dense,[Y,Z].                                (12)
For gamma<=1/2 no dense term. The middle count in (12) can be taken over whole paths, since each ordinary block charges disjoint actual visits. Dense blocks are not assumed sparse by definition; their S>A is a remaining channel at gamma>.5. The ordinary bound does NOT imply all ordinary small movement is negligible.

## 7. Average the upper cutoff to remove adjacent-upper-band endpoint tolls

A major obstruction in the old fixed-spectrum inequality was the factor B_X (uniform run width) on every interrupting medium label. The new block partition charges at most K(Z+1) for high transport at a boundary and can average this cost over upper cutoffs, without a gap above Z.

Take integer j in J=[ceil(cL^gamma),floor(L^gamma)], Z_j=exp(j), K_j=ceil(j/t). M=|J| asymptotic to (1-c)L^gamma, Kmax=O(L^gamma/t). For each actual elementary edge label p, summing the boundary charge over all j with Z_j<p gives
    sum_{j in J: exp(j)<p} K_j(exp(j)+1)
        <= C2 Kmax p <= C3 Kmax d(p).                       (13)
The first inequality is the geometric series, including the +1 terms since exp(j)>=1. This holds for every p, even polynomial p or one just above a cutoff. Sum with true ancestry multiplicity at each edge, or equivalently over every original path. Divide by M:
    (1/M) sum_j K_j(Z_j+1) sum_tags n_>(a;Z_j)
                      << D/t = o(NX).                       (14)
Also N max_j K_j(Z_j+1)=o(NX). Thus a single cutoff j* exists for the whole actual forest whose upper interruption toll is o(NX). No assumption that the selection of j* is independent of the paths: all the mesh shadows were counted in advance. The same per-path averaging is valid if desired (use Omega_* to pay any selected cutoff's exceptional intervals). This is a genuine inter-scale boundary estimate, not an upper sieve count transferred to a high mass.

For fixed Y=exp(L^beta), beta<gamma, define Z_min=exp(ceil(cL^gamma)), Z_max=exp(floor(L^gamma)). Every chosen band [Y,Z_j] contains [Y,Z_min] for large X. Combining (12)-(14) and |Omega_*|=o(X) yields
    D_[Y,Z_min]
       <= o(NX) + C4 (Z_max+1)(t/ell) sum_tags n_(V,Y)
                       + D_dense,[Y,Z_j*].                   (15)
For gamma<=1/2, dense term identically zero. If D_[Y,Z_min] is a positive fraction of NX, the necessary number of lower nonbase visits is at least order NX ell/(Z_max t). Thus at these scales macroscopic high transport requires a quantitatively larger number of intervening lower visits, even without a forbidden middle or upper gap. The factor ell/t diverges. For gamma>.5, a large dense term is another possibility, with actual distinct positive log product >A in each such block.

This does not control the total low/intermediate transport or the full polynomial transport. In particular replacing n_(V,Y) by D_(V,Y)/(V-1) makes the coefficient (Z_max/V)t/ell, which is huge. There is no justified sum over adjacent tiers turning (15) into D=o(NX). The averaging only removes the upper endpoint costs, not the lower-event toll. The result controls mixed-scale high current conditional on either the number of lower events or the dense contribution; it does not require a fixed forbidden band in the actual paths.


### 7.1 Finite hierarchy without gaps in the target subexponential spectrum

Fix a finite increasing exponent list 0<beta_0<gamma_1<...<gamma_m<1 and use one common base V=L^b with 0<b<beta_0. At tier i choose the mesh of section 7 with upper exponent gamma_i and c=1/2, minimum Z_i^- and maximum Z_i^+. Set Y_1=exp(L^beta_0) and for i>=2 set Y_i=Z_{i-1}^- (use half-open target bands to avoid double counting exact endpoints). This constant factor in log Y_i does not change lambda(Y_i)=(min(gamma_{i-1},eta_i)+o(1))ell. Choose fixed eta_i<1-gamma_i, and product budget of section 5 at each tier. All individual meshes have union shadows o(X); their finite combined union is o(X). Each tier can select its own upper cutoff Z_i^* by (14) for the SAME actual full forest. The target bands [Y_i,Z_i^-) now cover one continuous subexponential spectrum [Y_1,Z_m^-) with NO gaps. Summing (15) yields the joint necessary transport inequality

    D_[Y_1,Z_m^-)
       <= o(NX) + C sum_{i=1}^m (Z_i^++1)(t/ell) sum_tags n_(V,Y_i)
                + sum_{i:gamma_i>1/2} D_dense,[Y_i,Z_i^*].

For gamma_i<=1/2 the corresponding dense term is absent. All n_(V,Y_i) count actual elementary nonbase events, not hypothetical independent histories. Under complete collapse the complementary current outside this continuous spectrum plus the displayed middle-event toll and dense terms must be >=(1/2-o(1))NX. This makes the inter-tier connection explicit, but the lower-count tolls are cumulative and need not be small in actual distance units. The inequality is not a global contraction.

The geometric endpoint estimate itself does not depend on the subexponential regime: for any mesh of integer log cutoffs j and any K_j<=Kmax, its mean upper-interruption toll is O(Kmax D/|J|) by (13). For a polynomial log-cutoff mesh [alpha L, alpha' L] with fixed 0<alpha<alpha'<1/2 and Kmax=O(ell), the mean is o(NX). Thus endpoint costs are not the obstruction to concatenating short polynomial blocks. The missing estimate is the full-edge current within such blocks, not their boundary remainder. This last observation does NOT extend the full-shadow theorem to polynomial cutoffs.

## 8. Dense discovery first-passage bounds at the higher subexponential scales

For gamma>1/2 choose the previous A=L^(1-epsilon), 0<epsilon<1-gamma, u in [cL^gamma,L^gamma], and g0<gamma fixed in the tilt (4). Choose eta<min(1-gamma,gamma) as above. Let
    K_d=floor(theta ell A/(4u log C)).
Then K_d asymptotic in order to L^(1-epsilon-gamma) ell, tending to infinity. The first-crossing error F(A+u,K_d)=X^o(1), because A,u=o(L), K_d log K_d=o(L), and K_d ell L^eta=o(L). Apply (9):
    # local starts whose S first crosses A within K_d visits
       << (|I|+1) exp(-c5 ell A/u) + X^o(1), c5>0.           (16)
All nonbase labels in (V,Z] are admitted, even repeated labels and dense mixed spectra. This bounds rapid conductor expansion in terms of actual sum log p, not the largest-label estimate times discovery count. In particular among original roots such a short dense prefix is o(N); mark those original tags and bound their WHOLE future displacement by X times the marked count, o(NX).

For arbitrary internal starts the full width of this prefix can be K_d Z. When gamma>1/2, the exponent ell A/u=O(L^(1-epsilon-gamma)ell) is smaller than u~L^gamma. Thus the rare-start bound in (16) does NOT pay the width Z and does not bound weighted dense-block current in (15). The actual crossing could also happen after K_d but before K of section 5. This is an early expansion bound, not a suppression of all dense blocks.

## 9. Polynomial scale: a gapless first-life latency theorem

The same tilt and product-stopped enumeration apply with Z=w=O(sqrt X), u=log w~L/2, and ALL p in (V,w] included. Fix any 0<delta<1/4, A=delta L, g0=1/2 and eta=1/4 (or any suitable fixed eta<1), theta,C from section 2. Set
    K_p=floor(theta delta ell/(4 log C)).
Then K_p~c_delta loglog X tends to infinity. At a first crossing S>=A, the overshoot is at most u. The leaf error in (9) is
    F(A+u,K_p)=X^(delta+1/2+o(1))=o(X).
Here K_p log(2K_p)=o(L), log P=o(L), K_p ell L^eta=o(L). There is NO need to pin an arbitrary number of polynomial labels, use a high-dimensional hyperbola with product >X, or suppose intervening medium labels absent. The actual squarefree product at the first crossing is bounded by exp(A+u)<X^(3/4+o(1)). Hence (9) gives the unconditional root bound
    # roots reaching S>=delta L within first K_p nonbase moves
           << N L^(-c6 delta)+X^(delta+1/2+o(1))=o(N),        (17)
with c6>0 fixed (e.g. theta/2 is safe). We have used u<=L and K_p log C<=theta delta ell/4. A root encountering ANY active label p>=X^delta in its first K_p moves above V must belong to this rare set: that prime's first discovery alone causes S>=A. If it was already discovered earlier, that earlier discovery caused the crossing. All intermediate primes <=w and all low runs are admitted, not just a separated spectrum.

One can also mark early prefixes with S<A and Phi>=T_p=K_p log C+3 log ell. Equation (8), allowing variable depths <=K_p, gives total o(N) such roots (main O(N ell^-3), error X^(delta+o(1))). For all remaining original tags, throughout their first K_p nonbase moves (or until termination):
- every active nonbase label is <X^delta and the distinct label product is <X^delta;
- total Phi<T_p=O_delta(ell);
- any fixed beta>0 gives at most O_{beta,delta}(1) labels >=exp(L^beta), since each such lambda >=c_beta ell (c_beta>0); in particular taking Y0=exp(ell^2) gives lambda(Y0)=log ell+O(1) and at most O(ell/log ell)=o(K_p) visits >=Y0.
The prefix span, including at most one final low-only tail, is <=K_p(X^delta+1+P)+P=X^(delta+o(1)). All estimates are statements about first-life prefixes of original tags, or an unweighted census of possible internal starts; not conditional laws at a mass-weighted vertex.

Under complete zero collapse, original tags a>=X^(2delta) outside the two rare sets cannot terminate before K_p nonbase moves, because the above span is too short. Thus for all but o(N) original tags complete collapse REQUIRES at least c_delta loglog X nonbase moves before reaching any p>=X^delta, and almost all of these first K_p labels are below exp((loglog X)^2). This is a gapless early-time necessary condition for collapse over the full polynomial range. The rare cohorts' entire subsequent contribution is o(NX), by X times their count. No guarantee that later polynomial edges have small current; the initial nonexceptional cohort can still evolve a long time, and the rare prefix set at an internal start may attract much mass.

A direct uniform full-edge shadow based on (17) would multiply its logarithmic rarity by a polynomial jump width. That is invalid as a small-current bound. More generally, the original positive-pin plus roughness proof for k dense visits near upper Z would need k ell >= c log Z to pay full width, and if almost every visit discovers a label of size comparable in log to Z then S~k log Z >= c(log Z)^2/ell. For gamma>.5 this exceeds L, and at polynomial Z it is order L^2/ell. This is the explicit parameter obstruction for this particular AP-cylinder method in the worst dense case. The new weighted product budget and tilt improve mixed discovery costs and short first passage but do not by themselves remove that obstruction. A later multilinear finite-interval count of dense polynomial chains, or a different true-current argument, remains necessary.

## 10. Executed finite diagnostics and preservation

Run node mixed-scale-audit.mjs. Actual V8 execution in this session; source generated directly from executed functions and read back exactly at commit 31d5d3d57fc4677af681d5bdd0292b38ed007608, blob 66187d329cc7462f57da4ccee4e96181553f2371; results blob 15501f029353a26f077d1b48f51525382dab8791 at 04354be36370e345f200d5ab34526caafb519042, exact readback. No claim of a separate Node runtime execution; the script is Node-compatible.

Four full finite CRT controls with N=85085 lattice phases each. The roughness pool overlaps the allowed high labels, and pinned primes are deleted per leaf. Finite weighted-branch mass bound includes distinct-product tilt. Fixed k=3, base {5}, nonbase {7,11,13,17}, pool {7,11,13}: 1022 complete relaxed leaves, exact overlapping-pool rough membership count18009 (multiplicities), brute enumeration18009, actual roots12458 including8564 repeats. First crossing of product120 in <=4 visits:832 leaves, exact/brute13108, actual8538 including1436 repeat histories. Base {5,7}, high {11,13,17}, k4: exact/brute729, actual583 with repeats. Product400 crossing <=5: exact/brute1910, actual1476. All weighted mass sums below respective C^k or geometric-depth sums. These checks test finite overlap deletion, branch/stop identities; finite r may collide, so exact forbidden sets were counted, not assumed to have asymptotic cardinality.

Three actual SPF slabs X=240000,960000,6000000, all medium labels V<p<Y allowed. Largest N1000001,V29,Y101,Z1009,K6: 199833 complete mixed-spectrum starts, 103217 exceptional-by-score/budget, 80216 dense,16400 ordinary, 103129 exceptional starts with at least one label below Y (may include no marked high); 1198998 pin/priority checks. Max actual low span342, block4494, log product37.3626. Exact selected full-block shadow width4243602, full exceptional block drift169675152. Actual marked high current617231178 decomposes exactly into exceptional111312906 + dense172244400 + ordinary4437906 + remainder329235966. All ordinary middle-toll, per-tag shadow, partition, remainder, 4500 local shadow checks and reverse mass-current identities pass; total D1279153332. Finite mesh j3..8: exact sum boundary toll3308358525, minimum7607512, max per-edge geometric ratio1.51025 relative to Kmax*d(p) (bound4). Prefix product1000,K0=6:665521 first crossings,84111 with label>=1000 before/at stop,5924 crossings after some repeated labels; every crossing on a new label, no overflow-free prefix exceeds its deterministic span. Deliberately tight finite thresholds (all noncrossing prefixes terminated before K0 here) are NOT the asymptotic parameter regime. A supplementary actual mixed example checked separately at X960000,V17,Y67,Z607: root7992 ->7602, word61,89,41,23,59,19, low gaps0,12,0,36,0,48, score0.93006285716, log product22.47055294, span390; 24967 exceptional blocks in that slab contain both a label >=Y and one <Y. This supplemental count is not part of the saved main JSON.

No numerical extrapolation, no formal Lean verification or external literature search. Previous paper chain-shadow.md remains valid in its specified separated-band settings; this checkpoint is an extension, not a solution of the residual all-scale transport. Prior critical U+E<1/2 target still open. Future targets: (i) turn lower-event toll into an actual displacement contraction, perhaps using a multiscale lower-prefix transport estimate rather than a raw event count; (ii) dense polynomial-chain counting beyond full pin product, (iii) relate first-passage cohort bounds to actual large-mass component formation without treating internal starts as independent uniform roots.
