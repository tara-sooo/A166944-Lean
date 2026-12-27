# Green transfer on the original forest: exact residual cost, and a compatible additive channel

Paper theorem and exact finite checks, not an unbounded twin-prime conclusion. Setup: actual protected/marked origins, two legal post-mark starts s_i0,s_i1, and one descending suffix policy and one physical stop mask, unchanged from the original graph. U is their union, C its number of distinct genuine end coordinates. Under complete absorption every end must be paid and C≤B; in finite controls we report the actual ends, not an absorption assumption. Control forks below are legal finite arithmetic examples, not claims of the asymptotic protected-band statistics. No formal Lean verification is asserted.

## 1. Exact common-filter Green identity

Give each physical edge e=(x→y) a fixed positive integer multiplier t_e (originally its label q, or the same capped actual-label rule on the whole forest). For a start s with end τ let P_s be its path product. Let P_{s:e} be the product through e, **including that edge**, where e lies on the path from s. Put D_τ=lcm_{s→τ}P_s and J[i,:]=(D_{τ0}/P_{s0})e_{τ0}−(D_{τ1}/P_{s1})e_{τ1}. End coordinates are not cloned when the two choices agree or multiple roots use one end.

Let F_v be one row vector per *physical vertex*, with the same values across all paths and all sites of comparison, and let F_T be its terminal rows. Define R_e=F_y−t_e F_x and A_i=F_{s_i0}−F_{s_i1}. Over Q exactly
  A = J diag(D_τ^{-1}) F_T + K R,
  K[i,e] = −1_{e∈P(i0)}/P_{s_i0:e} + 1_{e∈P(i1)}/P_{s_i1:e},
with each absent summand interpreted as zero (no undefined division). Indeed F_x=(F_y−R_e)/t_e; iteration gives F_s=F_τ/P_s−Σ_{e∈P_s}R_e/P_{s:e}. Subtract. In particular rank_Q(A)≤rank_Q(J)+rank_Q(R)≤C+rank_Q(R). This is a bound on actual vertex observations, not the sum of unrelated local ranks.

A single D=lcm_τ D_τ clears **every denominator** in the formula. If q∈S is retained on at most the last c_q occurrences toward the terminal on a physical path, with other multipliers 1, then D divides ∏_{q∈S}q^{c_q}. Thus a prescribed precision of the scalar-cleared expression loses at most c_p digits at p (zero for p outside S). Do not first reduce 1/P_{s:e} modulo a dividing prime. If characteristic-p solutions not lifting integrally are wanted, use the original incidence and difference maps instead:

**Minimum shared error over any field k.** Let H:k^U→k^E be (Hf)_e=f_y−t_e f_x, and δ:k^U→k^n be the two-arm difference. For a matrix of prescribed observable columns A in im δ put V₀=δ(ker H). Then
  min_{δF=A} rank_k(HF) = dim_k((col A+V₀)/V₀).
Proof: the map Hf↦δf+V₀ on im H is well-defined linear and gives the lower bound. Lift an independent basis of col(A) modulo V₀ with vertex vectors; represent every remaining column using these lifts plus a homogeneous vector realizing its difference in V₀. The error columns are then in the span of those basis errors. It is important to compute the actual V₀ in characteristic p: it need not always be the reduction of the rational saturated boundary.

## 2. One rational physical source suffices, but one mode does not work integrally or at two actual primes

Use w=78, cut J=360 and roots 516,528,534,576 with the two extreme real legal marks and greatest legal suffix. In terminal order 462,522,570 (each label-free), with t_e=q on the actual edges, the following are the shared boundary and observed matrices:
  J = [ -186    0   0 ]       A=Δ(ν,x)=[   7     6 ]
      [-1054    0   0 ]                 [  12    12 ]
      [   35  -29   0 ]                 [  67     6 ]
      [    0   -1   1 ]                 [ -29    18 ] .
Here ν_τ=0, ν_x=ν_y+q, and x is the real integer site itself, so Δx=d(r_i)−d(q_i) is exactly the true first-mark displacement difference. The primitive C=3 matrix uses D=(220255,29,1). The shared primitive relation l=(17,−3,0,0) annihilates J but lA=(83,66). Hence the two requested observables cannot be inferred from these terminals alone.

* **Fixed physical fields, no re-fitting:** the row errors on 504→498 (label 5) and 510→504 (label 7) are (−169,−2022) and (−295,−3066). Their determinant is −78336≠0. The raw two-column edge residual has rational rank 2.
* **Only the two observed difference columns prescribed, lifts allowed over Q:** the minimum joint rank is 1, and even a *single real edge* 504→498 suffices. Its K column is (6/35,−1/35,0,0), with lK=3. Put residual (83/3,22) on that edge and 0 elsewhere. The remaining two columns satisfy l(A−KR)=0, hence are in col_Q J (rank 3). Set terminal values via J and lift backwards on each physical edge. The exact rational parameters and reconstructed observations are checked in the JSON. Rank zero is excluded by lA≠0. This statement is not a change of the actual values of ν,x: it is the optimal cost among all surrogate vertex fields with their *same exposed differences*.
* **Over each of F_29 and F_31:** the actual incidence H has kernel dimension 3, as independently checked by row reduction. Its observed image V₀ equals the span of the reduced J, of rank 2. Equivalently, neither prime adds a positive multiplicative interior Smith exponent in this forest, so the integral homogeneous solutions span the mod-p homogeneous solutions. The augmented rank is 3 with either column individually, but 4 with both columns together at either prime. The minimum error rank is therefore **1 each alone, 2 jointly**, directly from the field theorem, without illegal division by an edge label.
* **Over Z, Z_(29), or Z_(31), rank measured over the fraction field but all vertex values required integral in the given ring:** the joint minimum is 2. Indeed, any hypothetical one-dimensional residual row space must contain lA=(83,66) by the rational identity, hence is precisely that line. Applying the functional (66,−83) would make a genuinely homogeneous vertex solution h, with differences (−36,−204,3924,−3408). The unique primitive terminal parameters solving Jh=these differences are
  (6/31, −121434/899, −3185226/899).
The denominators at 31 and 29 are genuine. Every homogeneous integral field on the physical tree has integral primitive parameters: its terminal value must be divisible in the ring by the lcm of the path products. Contradiction in each stated ring; the actual two fields provide the upper bound.

There is also a gain-independent restriction *for this use*. The first two roots both have their two arms at the same physical end 462. Under **any** one-dimensional scalar fiber per physical terminal, with the *same* scalar row observation for both columns, those first two observed vectors would both be scalar multiples of the one hidden two-coordinate vector at 462. Their actual determinant is 12, nonzero over Q, F_29 and F_31. Reweighting scalar edges without a new observation/direction cannot represent both; this is not an impossibility claim about higher-state models, nonlinear maps, or other observed columns.

## 3. A different true transport carries ν exactly with one physical terminal scalar

There is a constructive alternative for ν alone, avoiding multiplicative denominator cost. Along every original edge x→y of label q, transport the two internal coordinates by
  z_x=z_y,      a_x=a_y+q z_y;
at each true physical stopping coordinate τ impose a_τ=z_τ. These transfers are integral unimodular matrices [[1,q],[0,1]], with no extra modes in any residue characteristic. Every solution over every coefficient ring is exactly
  a_v=(1+ν_v)z_τ,    z_v=z_τ .
There is just **one** free scalar per true end, not two. In particular q really identifies the adjacent a-values at its own prime before or at a deep merge. The same two-arm observable at all roots is now the single integral matrix
  J_+[i,:]=(1+ν_{s0}) e_{τ0} − (1+ν_{s1}) e_{τ1}.
Its fixed terminal test z=(1,…,1) realizes Δν=J_+z identically, at once over Z and at every prime. Since q≤(7/6)d(q), ν_v≤(7/6)(v−τ)=O(w) on the original interval; log||J_+||_F≤(1/2)log(2n)+log(1+O(w)). None of this presumes fresh independent coordinates for the paths once they physically meet.

A concurrent two-place control uses w=90, cut 444, six distinct actual roots 630,636,648,666,690,714, their smallest/largest distinct legal first labels, and then the common greatest continuation. The 25 actual vertices reach five label-free ends 462,522,618,642,660. The actual 6×5 matrix is
  [  148   -70    0    0   0 ]
  [    0   107   -8    0   0 ]
  [ -127     0   21    0   0 ]
  [    0     0    0   -1   1 ]
  [  216     0  -21    0   0 ]
  [    0     0  -74   68   0 ] .
No two rows are proportional; all exposed star-coordinate columns before differencing are primitive (gcd=1 in each basin). Its Smith list is (1,1,1,1,476), 476=4·7·17. Over Q the rank is 5; at both 7 and 17 it is 4, with the mod-7 nullspace supported at 522,618,642,660 and the mod-17 nullspace supported at 642,660. Both primes occur on the used original suffixes. Δν=(78,99,−106,0,195,−6) is exactly the sum of this same matrix's five columns. The additional mark-displacement column is **not** free: the primitive left null vector (28569,18690,−30228,0,−37348,0) annihilates Δν but gives −2393178 on the mark-displacement column. Consequently no simultaneous one-functional identification of both columns was smuggled into this exhibit.

The positive example transmits one physical potential, bounded height, true shared terminals and nonidentical local kernels across the *original* graph. It does not create more rank than there are terminal variables, force unbounded true stops, or prove an asymptotic lower bound. A sufficient new step for the residual framework is a family of genuinely independent exposed tests with rank exceeding B plus the common residual rank, verified on all actual edges/places in scope. This remains open.

**Replay:** python3 -B green_boundary.py /path/to/pinned/repo, with fork_boundary.py and shared_boundary.py in the same directory. Reference commit ac1fe6e3c88105112850aedb57e1742155d7f254. Assertions verify the telescope on the actual fields and the rational one-source lift, compute mod-p nullspaces before any projection, compare augmented ranks, and enumerate all determinantal divisors in the 6×5 example.
