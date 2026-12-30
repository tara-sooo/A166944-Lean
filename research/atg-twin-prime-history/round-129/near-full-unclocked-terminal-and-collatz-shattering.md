# Near-minimal genuine parents simultaneously shatter whole-history terminal reach and finite Collatz repairs

**Conditional supply theorem.** This result uses the paper-level external Hughes and GRH inputs in the already established R78 Section 3b,c and an explicit quantitative supply hypothesis on *actual* twin-prime terminal labels. It does not prove that hypothesis, and does not infer it from ordinary Collatz. It strengthens the R125 direct-incidence calculation in a different direction: the ATG predicate below is the entire unclocked, specified-terminal reach predicate G, and all other branches of each witnessing true parent are made harmless to the named high terminals.

## 1. Set-up

The graph has primes p>3, with D(p)=p-2 epsilon(p), epsilon=+1 on 1 mod 6 and -1 on 5 mod 6. At a nonterminal prime, its children are the prime factors of D(p), with multiplicity harmless for existential reach. They strictly decrease the labels. A terminal prime swaps with its genuine twin, and no other children occur. Let G(p,t) mean that some directed path from the actual prime p reaches the actual specified terminal prime t, allowing zero steps and the terminal swap.

Use only lower endpoints t=5 mod 6 of twin pairs; thus distinct chosen labels t cannot be each other's terminal mates. Assume there is a fixed C>0 and arbitrarily large Y for which the actual set

    T_Y = { Y<t<=2Y : t=5 mod 6, t and t+2 are prime }

satisfies |T_Y| >= Y/(log Y)^C. This is an additional supply hypothesis, weaker than a natural-density twin asymptotic, but not implied by bare infinitude.

Fix k>=1 and a finite ordinary-Collatz grid I from R125 grids.md. Keep its fixed even shifts y_i, common K and odd row constants a_S for every S subset I. Put d=floor(c log_2 log Y), c>0 fixed. Let J_{S,d} be the symbolic repair pattern classes of the separate paper prime-root-joint-tribunal-and-repair-patterns.md: when v is in such a residue class, the actual finite repair vector F_d(2^K v+a_S+y_i) is [i belongs to S] with at most O_I((d+1)^2 2^d) isolated integer exceptions. The grid classes satisfy |J_{S,d}| asymp_I 2^d/sqrt(d) for S nonempty, and are all classes for S empty. In particular choose any one residue j_S in J_{S,d} and let

    r_S = a_S+2^K j_S mod M,     M=2^(K+d).

The residue r_S is odd, and M is bounded by a fixed power of log Y.

## 2. Binary-state version of the existing near-full true-prime join

R78 Sections 3b,c guarantee, using the absolute summed cofactor discrepancy for the bounded multiplicative coefficients of Hughes Theorem 36, that almost all ordered distinct actual prime tuples with polynomially comparable coordinate heights and cardinality at least their product scale times a fixed inverse log power have true common parents

    p=a h+2,   p=1 mod 6,   h=product of the chosen prime labels,

where a>1 and a is at most a fixed power of the logarithm of the product scale. Section 3c incorporates all reduced odd-modulus states coprime to 6. The same argument permits **all binary residue states**, p=b mod 2^m with b odd and 2^m at most a fixed power of the logarithm of the product scale.

Here is the required extension, not an assumption about uniformity beyond R78. All h in question are odd. Prescribe the reduced class

    a = (b-2) h^(-1) mod 2^m

as well as the original Ah=5 mod 6 (where A here denotes the same cofactor a). The latter is an independent unit condition modulo 3; parity is already forced by the odd chosen marker primes. In the R78 discrepancy sum expand the prescribed cofactor class by characters modulo 2^m. Each coefficient is multiplicative, bounded by one, with the possible mod-3 character multiplied in exactly as in Section 3c. The h-dependent outer factor is a phase of absolute value one. The absolute sum in h permits the same triangle inequality over characters divided by phi(2^m). Thus the log-saving discrepancy is preserved for each state.

For the model lower bound, fix all marker primes except the last and prescribe its resulting reduced class modulo 3*2^m. On this genuine last-prime variable, for the odd small primes the permitted sieve exclusions are unchanged except for the already separated mod-3 condition. The prime 2 contributes no forbidden extra class because both h and a are odd and p=ah+2 is odd. The existing last-marker individual GRH argument applies to the combined modulus 3*2^m times an odd squarefree sieve modulus. These have fixed logarithmic size in the product scale. Choose the low-start constants (as in R78 Section 3c) after the required accuracy and binary modulus exponent so that the last marker is large enough to make all these absolute errors negligible relative to the new main factor 1/phi(2^m). This proves the same positive model bound c Y0/(H phi(2^m)) of Section 3c. No extra primality is required of h beyond the supplied genuine prime tuple.

The Markov/prime-power removal and dyad partition in R78 Section 3b consequently give arbitrary fixed inverse-log-relative bad-tuple error. Sum that error over every odd b and each binary modulus in the stated polylogarithmic range, choosing the initial available logarithmic exponent larger before constructing the markers, just as the polynomial logarithmic union in R78 Section 3c. Therefore the same retained tuple population has a genuine parent for every prescribed odd binary state, with the height p<=h (log Y)^C' for a fixed C' depending on the fixed accuracy, tuple length and modulus exponent. In particular a is polylogarithmic. The sign is fixed to p=1 mod 6 throughout.

## 3. Main joint result

For every fixed k and grid I, on all sufficiently large supplied scales Y there are k distinct actual labels t_1,...,t_k in T_Y, such that for **every** pair (A,S), A subset {1,...,k} and S subset I, there exists an actual prime p_{A,S}>3 with

    G(p_{A,S},t_j) = [j belongs to A]     for every j=1,...,k,
    F_d(p_{A,S}+y_i) = [i belongs to S]  for every i in I.          (3)

For A nonempty the parent can be taken as

    p_{A,S} = 2+a_{A,S} product_{j in A} t_j,
    1<a_{A,S}<=(log Y)^C',   p_{A,S}=1 mod 6,

with no other children having prime label >=Y. For A empty a parent prime p_{empty,S} in [sqrt(Y),2 sqrt(Y)] can be used. Different root heights for different A are allowed. There is no assertion that p_{A,S}+y_i is prime.

**Proof.** For r=1,...,k, draw r ordered distinct labels from T_Y on the same height interval. Their total number is asymp_k |T_Y|^r >=_k Y^r / (log Y)^(Cr), so the R78 theorem and Section 2 apply, with each coordinate Y at a fixed fraction 1/r of the logarithmic product scale. Use a count exponent slightly bigger than Cr to absorb fixed constants and choose accuracy after all fixed k,I,c. For all but o(1) of these ordered r-tuples, every prescribed residue r_S modulo M is available with a true parent. The error is arbitrarily log-small; all states can be included in the same retained population.

There are also only O_I((d+1)^2 2^d) isolated bad positive roots p among all grid rows, corrupting the passage from the symbolic to actual repair test. On a near-full parent height for an r-tuple, p<=Y^r (log Y)^O(1), each such p has only O_k(1) distinct prime factors of p-2 in (Y,2Y] (indeed at most r+1 for large Y). Consequently it is a parent of at most O_k(1) ordered distinct r-tuples of these high labels. Delete the r-tuples of every such isolated exceptional p in the permitted parent height intervals. This costs only a fixed power of log Y, negligible compared to the actual r-tuple population. All remaining good r-tuples therefore have a true parent in each specified r_S state with the **actual** repair vector.

Select now k distinct ordered labels from T_Y. For any fixed nonempty subset A of indices, its marginal tuple is uniform on the corresponding ordered distinct r-tuples, because the number of completions to an ordered k-tuple is the same falling factorial (|T_Y|-r)_{k-r}. Thus the proportion failing the required good-r-tuple condition on the A projection is o(1). A union over the fixed 2^k-1 nonempty subsets proves existence of one k-tuple with every projection good. For every S, choose the prime parent promised by that projected tuple and state r_S.

It remains to verify the first equality in (3), which concerns **whole actual history** not one-step CRT divisibility. For A nonempty, a>1 and the chosen product is >1, so D(p)=ah is composite: p is a genuine nonterminal. Each t_j in h is a genuine terminal; its entire descendant component consists only of itself and its mate t_j+2. Other children, the prime factors of a, have value <=a<Y-2 for large Y. Their descendants cannot reach any label >Y, since proper descendant steps at nonterminals strictly decrease, and a terminal's possible upward swap is exactly +2 and is then trapped in that terminal pair. No selected t_j is the upper mate of a different selected or unselected lower label. Thus the only named high terminals reached from p are exactly the selected t_j.

For A empty, choose a genuine prime in [sqrt(Y),2 sqrt(Y)] with p=r_S mod M and p=1 mod 6. The class is reduced, and Siegel-Walfisz gives a positive count much greater than the fixed-power-log number of possible isolated exceptions. Such p therefore exists with the actual repair vector S. Its whole directed history has maximum label <=p+2<Y. Hence every G(p,t_j) is false. This completes (3). End proof.

## 4. What is new, and what is not

The R125 direct-incidence dichotomy used known terminal labels and did not recover the direct incidence from unclocked G. Here the entire G relation itself shatters arbitrarily large *actual* palettes under the quantitative terminal supply hypothesis and stated external genuine-parent construction. This distinguishes the whole-history relation from merely stipulating first-step divisibility. And (3) realizes the complete product of this high-terminal support table and the ordinary finite-Collatz repair table on the same true prime root witnesses, with all high false terminal branches excluded by their actual label size.

Without the quantitative supply hypothesis, R78's absolute bad-tuple estimate need not be small relative to |T_Y|^r. Bare infinitude does not suffice for this proof. For finite palette the VC dimension of the G formula is at most the number of available terminal labels by definition; the result does not establish a converse under arbitrary sparse infinitude. Unbounded VC alone does not define multiplication, and no extraction of individual divisibility from arbitrary G queries is claimed. Already chosen true terminal pairs remain the only endpoints used, so this is not a new twin-prime lower bound.

The Collatz grid tests finite repair clocks, not eventual basin membership. No ordinary Collatz convergence premise is needed for this finite part, and no conclusion on actual convergence follows from it. Neither direction of implication between the two original conjectures is established.
