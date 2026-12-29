# Round 79: uniform conditional singular factor for near-full real joins

This is a signed comparison on a very particular genuine population, not the two true adjacent-prime comparison. It sharpens the R78 near-full prime-join certificate by explicitly comparing the count of actual prime parents with the count of all integer-parent candidates made from the *same genuine marker products*. The inputs are the previously scoped external Hughes Theorem 36 absolute cofactor discrepancy (arXiv:2612.15815v1) and Dirichlet GRH, with the R72/R78 model-sieve argument. The marker setup will depend on a requested fixed relative tolerance.

Let h be a six-unit product of distinct true prime endpoint labels, all exceeding every fixed polylogarithmic cutoff at scale V, with h in a product dyad (V/2,V]. One may also allow any six-unit h with this large-prime support; no statistical independence of the selected labels is imposed. Fix C3, let M<=(log V)^C3, (M,6)=1, and r a reduced class modulo M. Set g=(r-2,M), m=M/g and h0=gh. Choose the low-start marker setup from R78 after fixing its accuracy and model sieve margin, and choose X/(log X)^D0=gV. Write L=log X, H=log L, Y0=L^D0, w=L^B. The marker products a consist of one prime from each of the fixed K0 disjoint small-prime bands, each larger than w and M. Define the exact counts
    A(h)=#{a: X<ah0+2<=2X, ah0=5 mod6, ah0+2=r mod M},
    P(h)=#{a counted by A(h): ah0+2 is a true prime}.
These use actual primes as all marker labels. In particular A(h) is not the full ordinary-integer cofactor population. The congruence on a is its reduced class modulo m, as in R78 §3c.

Define
    K(M)=3 product_{p>3}(1-1/(p-1)^2)
                product_{p|M, p>3}(1-1/(p-1))^(-1).           (1)

The infinite product converges to a positive number; the finite factor is from the automatically passed class conditions. The factor 3 is the usual local survival normalization at 2 and 3 after the sign has already been imposed.

**Proposition.** Fix a relative tolerance epsilon>0 and any fixed A1. There is a fixed marker setup for which, uniformly on the above genuine h and all the indicated states, the model weighted count satisfies

    sum_{a counted by A(h)} Lambda_w(ah0+2)
                   = K(M) A(h) (1+O(epsilon)+o(1)).          (2)

Moreover, for all but

    O(g V H phi(m) L^(-A1)) + V^(1/2+o(1))                  (3)

of the underlying h in the dyad (with constants depending on the fixed epsilon), the **true** conditional comparison is

    P(h) = (K(M)/L) A(h) (1+O(epsilon)+o(1)).                (4)

The o(1) holds with the selected setup fixed; obtaining arbitrarily small fixed epsilon uses the allowable successive choice of the marker constants. Since g phi(m)<=M, the exceptional count in (3) can be made smaller than every specified fixed inverse-log proportion of an arbitrary supplied inverse-log-density set of genuine h. The same applies to the product-tuples with the exact multiplicity budgets from R78/R79 and simultaneously to all the prescribed polylogarithmic states, by the previous union bound.

### Proof of the model and actual comparison

Fix the product a' of the first K0-1 marker primes. The last marker prime ell ranges over its actual interval I, with length comparable to P1 roughly Y0/a', exactly as in R72 (9); the endpoints are in the allowed last marker band. Its prescribed residue modulo 3m is reduced because h is coprime to M, and the sign condition is a reduced class modulo 3. There is no p|M obstruction to P= a' ell h0+2, because its residue r is already reduced (if a prime divides g the value is automatically 2 modulo it). At 2,3 likewise the value is already a unit.

For each other prime p<=w, p>3, the slope a'h0 is a unit modulo p, since a' and h have only primes larger than w and g divides M. The condition P not divisible by p removes exactly one nonzero residue for ell modulo p. Relative to the indicated actual prime interval and prescribed residue modulo 3m, the sieve density is 1/(p-1), without any assumption about the distribution of h. The local product of survivors is therefore

    V'(w;M)=product_{3<p<=w, p not dividing M} (1-1/(p-1)).

Apply the upper and lower fundamental lemma to this fixed dimension-one prime-variable sieve, with relative error at most epsilon by choosing a sufficiently large **fixed** sieve-depth parameter s_*. The progression errors for squarefree test moduli d<=w^{s_*} and fixed extra modulus 3m must be paid before dividing by the main. Dirichlet GRH supplies uniform interval prime count errors O(sqrt(P1) polylog(P1*3m*d)); the number and absolute coefficient weights of the required test moduli are bounded by a fixed power of L. Increase the low-start constant after s_*, B, C3 and the Hughes accuracy are chosen so the lower bound P1>exp(1.4 w_K0) makes that total error negligible even relative to the raw prime class count times V'(w;M). This is the same low-start flexibility used for the inspected original Corollary 37. The raw class count itself has the expected li interval main with relative power-of-L error by this GRH estimate. All data varying with h enter only as reduced residues, for which the error is uniform.

Thus the actual last-marker count surviving the small-prime tests is its **actual** count before those tests times V'(w;M)(1+O(epsilon)+o(1)). This holds separately for every actual a', including the h-dependent interval I. Multiply by the Cramér model normalizer c_w=product_{p<=w}(1-1/p)^(-1). The product is

    c_w V'(w;M)=
       3 product_{3<p<=w}(1-1/(p-1)^2)
         product_{p|M,3<p<=w}(1-1/(p-1))^(-1).

It is K(M)(1+o(1)) uniformly, since the infinite-product tail is O(1/w) and omitted M primes above w contribute O(log M/w)=o(1) to the logarithm. Sum over the actual prefixes a', preserving their actual interval counts. This proves (2); the corresponding elementary count with no small-prime test also gives A(h) >> Y0/(H phi(m)), as in R78.

Now the Hughes absolute error sum restricted to the sign and residue class of each h0 remains O(X L^-A), for A fixed arbitrarily in advance. The character average proving this fact was recorded exactly in R78 §3c: the reduced marker class may depend on h, since the outer factor is bounded and one first takes the absolute cofactor sum. In (2), K(M) is uniformly bounded below by a positive constant. Markov with tolerance a fixed small multiple of epsilon Y0/(H phi(m)) therefore gives at most O(g V H phi(m)L^-A) bad products. Taking A at least A1 plus a harmless fixed surplus yields (3). Proper prime powers have negligible total weighted incidence O(X^(1/2+o(1))) over all h, so delete the h where they exceed this same tolerance, exactly as in R78. Every remaining h's weight Lambda is the sum of log p over true primes in the fixed dyad, and log p=L+O(1) gives (4).

### Consequence for two-ended distributions

For a given state, (4) says that on the retained true high-product labels the kernel sending h to its number of true prime parents is, to arbitrarily small fixed relative tolerance, **proportional to the ordinary marker-candidate kernel**, with a common singular factor (1) independent of the high labels and their history. With M fixed this factor is the literal local arithmetic constant; for M varying its explicit class-normalizer factor is retained. Parent count rather than Lambda is used in (4), and the two populations use literally identical marker supports and h.

For example, choose any weights on the retained source and normalize each h by A(h). The total true prime-parent incidence weight then equals K(M)/L times the total source weight up to the same fixed relative tolerance. Without first controlling the exceptional products this is not true for arbitrary highly concentrated weights. Nor is A(h) interchangeable with the count of all ordinary residual cofactors. The proof uses the complete low marker stage, and its singular factor includes the genuine last-marker primality condition. It shows that the near-full join certificate has an actual common conditional distributional main, not merely a positive aggregate count. In particular high-label selection alone in this regime supplies no leading h-dependent signed excess after matching the common normalization. The unresolved fixed-linear rare source, unknown terminal supply, and original adjacent-prime short-column covariance are not solved by (4).

### Extension: genuine low divisibility carried by the outer cofactor

For the incidence comparison (not the injective high-tree labeling) it is unnecessary to require h to consist only of high primes. Let instead h be any actual six-unit integer in the outer dyad, coprime to M. It may have arbitrary repeated small prime factors. Keep the same genuine marker set, with B>1, and the same state congruence. Then uniformly the model main and the true comparison outside the same absolute exceptional set hold with

    K(h,M)=3 product_{p>3}(1-1/(p-1)^2)
                  product_{p|h M,p>3}(1-1/(p-1))^(-1)

in place of K(M). Indeed every prime p|h supplies another automatic no-zero local test in the last marker variable. All remaining p>3 still have two genuinely distinct constraints (the last marker itself is prime, and the parent is not divisible by p). Fixed small p shared with M are counted once, not twice. The omitted product over p|hM, p>w contributes O(log X/(w log w))=o(1) to its logarithm uniformly, since h has polynomial height and w=L^B with B>1. The actual marker count lower is unchanged, and K(h,M) is still uniformly bounded below. Thus the same Markov and proper-power arguments apply.

This gives an explicit real dependence on the low prime support of h at this relative resolution. In particular the constant is greater when more small prime factors of h are forced, with all other fixed local factors equal; it is not a signed fixed-linear full-history comparison. If h overlaps the marker palette, the incidence is still an actual pair (h,a), but multiple h can correspond to the same p. Only the earlier high-support subcase justifies decoding a prescribed high part uniquely from a parent.

### A common conditional law on the full actual cofactor population

Take M=1, with h uniformly sampled from the actual six-units in the outer dyad. For each h, give each valid integer marker-parent candidate (h,a) weight 1/A(h). Thus the ordinary candidate incidence projects exactly to the uniform law of h. Keep the same weights but retain only the genuine prime parents. Their projection to h, once normalized, is within O(epsilon)+o(1) in total variation of the explicit law proportional to K(h,1).

To verify the exceptional contribution, each h contributes at most 1 before prime normalization, and the absolute excluded count is o(V/L) by taking a sufficiently large fixed A1. The main contribution is of order V/L since K(h,1) is positive and has bounded mean. For its own weighted exceptional count, the crude Euler bound K(h,1)<<polylog V suffices, again by increasing the fixed accuracy before setting up the markers. On the retained h use (4) uniformly. All weights 1/A(h) are legitimate incidence weights on the same marker support, not an assertion about the uniformly sampled physical prime root population.

Indeed the normalized K law has a particularly simple check. For p>3 let c_p=(p-1)/(p-2). The nonconstant part K(h,1)/K(1) expands as sum_{d|h}j(d), with j squarefree and j(p)=1/(p-2). The series sum j(d)/d converges. In a six-unit dyad the average divisibility count for each fixed coprime d tends to 1/d, and the tail is controlled by the same summable coefficients: the integer count is O(V/d) for d<=V and is zero beyond its support. Hence

    mean_h K(h,1) -> K(1) product_{p>3}(1+1/(p(p-2))) = 3.

The last equality is the exact factor cancellation against the product in (1). The joint distribution of any fixed collection of p-adic valuations under this explicit weighted law also factors, by the same expansion or CRT and dominated tail. The one-prime distribution is

    Pr(v_p(h)=0)=(p-2)/(p-1),      Pr(v_p(h)=j)=p^(-j), j>=1.

For comparison the ordinary six-unit law has Pr(v_p(h)=j)=(1-1/p)p^(-j), j>=0. Thus Pr(v_p>=j)=1/phi(p^j) in the normalized prime-marker law, exactly the conventional local shifted-prime distribution. This is a genuine incidence-law realization to arbitrary fixed total-variation precision (and, by a slowly chosen sequence of setups, to o(1) precision); it is not a claim that the original unweighted true prime-history distribution agrees in total variation with such a model at natural twin scale. It explains why the new near-full mechanism preserves the established local arithmetic biases rather than by itself creating a new leading signed high-history advantage.
