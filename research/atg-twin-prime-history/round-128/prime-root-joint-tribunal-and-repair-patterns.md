# Actual prime roots with joint terminal incidence and finite Collatz repair patterns

**Scope.** An unconditional classical prime-distribution result combined with the finite-grid constructions already established in R125. This is a genuinely joint statement on the same physical prime roots, not an implication between Collatz convergence and twin-prime infinitude. It proves a precise limit to attempts to infer new ATG terminals from finite ordinary-Collatz repair observations. No unknown terminal is used as an input.

## 1. Named labels and finite repair words

In the R125 notation, let

    Lset = {s>3 : s and s+2 are prime, s=5 mod 6}.

For p prime, p>t, p=5 mod 6, and t in Lset, the oriented one-step terminal incidence is R(p,t) = [t divides p+2]. This is the exact R125 relation, not an artificial factor graph.

Fix a finite nonempty grid I and the even shifts y_i (sum of the component offsets) given by R125 grids.md, together with its common K and positive odd row constants a_S for S subset I. For a deadline d, write F_d(m) for failure of the ordinary shortcut Collatz trajectories of m and 6m+1 to have a common value using separate times each at most d. On the row

    p = 2^K v + a_S,

let E_{S,d}(v) be the actual event that F_d(p+y_i) = [i belongs to S] on every grid cell. All starts are positive for sufficiently large v.

There exists a set J_{S,d} of residues modulo 2^d such that E_{S,d}(v) agrees with [v mod 2^d in J_{S,d}] except at O_I((d+1)^2 2^d) isolated integer v. To see this, each trajectory through its first d steps has a fixed parity word on a residue class of v modulo 2^d (the starting integer variables are affine in v with integer coefficients). At each date its value is an affine function of v with denominator a power of 2. For a pair of dates, equality of these two functions is either an identity, impossible, or holds at at most one v. On each residue class discard those exceptional single v values across all cells and all pairs of times. Then the entire vector of repair outcomes is the finite vector of affine identities on that class. This is an exact finite symbolic classifier, not conditional independence of trajectories.

For nonempty S and all sufficiently large integer d,

    |J_{S,d}| / 2^d  asymp_I  d^(-1/2).                           (1)

Indeed apply R125 grids.md item 2 at delta=1/2 to the integer dyad Y <= v < 2Y with Y=2^(2d), which gives count asymp_I Y/sqrt(d). Each residue class occurs exactly Y/2^d times; the exceptional bound is o(Y/sqrt(d)). This proves both directions of (1), independently of later prime selection. When S is empty, every arm has the symbolic common meeting by K+1, so J_{empty,d} is the full residue set for d>=K+1. The set can be computed from finitely many exact affine forms; it does not test infinitely delayed convergence.

## 2. Exact common-root prime asymptotic

Fix B,c>0. Write L=log X and let d=floor(c log_2 L). For each X, let T be **any** finite collection of distinct known actual labels from Lset with P=product_{t in T} t <= L^B. The collection may vary with X and may be empty (P=1). No assumption concerning the number of available labels is made.

For A subset T define

    mu_T(A) = product_{t in A} 1/(t-1)
              * product_{t in T outside A} (t-2)/(t-1).

These numbers sum to one. For a fixed grid row S, count primes p in the physical dyad X<=p<2X such that simultaneously:
- p=2^K v+a_S for some integer v;
- p=5 mod 6;
- the actual repair vector F_d(p+y_i) is [i in S];
- the actual terminal incidence vector R(p,t) is [t in A] for all t in T.

Denote this number by N_{S,A}(X). For every fixed D>0 one has, uniformly over the indicated palettes A,T and fixed rows S,

    N_{S,A}(X)
      = (li(2X)-li(X)) * |J_{S,d}| / phi(3*2^(K+d)) * mu_T(A)
          + O_{I,B,c,D}(X/L^D).                                  (2)

**Proof.** All labels t>=5 are odd and coprime to 3. For large X they are smaller than p. Each j in J_{S,d} gives the one odd residue p=a_S+2^K j mod 2^(K+d). Imposing p=5 mod 6 fixes its reduced residue modulo 3. For each t in A, choose the unique reduced residue -2 mod t. For each t outside A, choose any of the t-2 reduced residues except -2. All choices combine with the binary residue by the Chinese remainder theorem, giving exactly

    |J_{S,d}| * product_{t outside A}(t-2)

distinct reduced classes modulo Q=3*2^(K+d)*P. The primes on these classes are genuine roots and satisfy all the actual R conditions. The product expression also shows directly why the all-positive row involves the entire prescribed divisor product, not a randomized surrogate.

Since Q <= C_I L^(B+c), classical Siegel-Walfisz for prime counts in any reduced class gives the main term in (2) by summing over these classes. The total number of reduced classes is <= Q. Take the arbitrary logarithmic error exponent in Siegel-Walfisz larger than D+B+c+O(1) to pay their sum. The exact classifier from Section 1 disagrees with the physical repair event on at most O_I((d+1)^2 2^d) integer v, hence on at most that many primes. This error is smaller than X/L^D for every fixed D. Finally phi(Q)=phi(3*2^(K+d))*product(t-1), giving (2). End proof.

In particular all joint patterns have a strictly positive prime main term. In the empty repair pattern row this uses |J|=2^d. In the nonempty repair row it uses (1). Even the rarest terminal pattern has mu_T(A)>=1/P>=L^-B. Thus the error in (2) is uniformly a relative o(1), and more strongly can be made an arbitrary fixed inverse-logarithmic relative error, by choosing D after B,c and the desired power.

## 3. Genuine joint law and scope of nonimplication

Let p be uniform over the actual primes X<=p<2X meeting the row, orientation and repair vector above, with no terminal restrictions. The same proof, or summation of (2) over all bit patterns, shows that its terminal incidence vector has total variation distance O_{I,B,c,D}(L^-D) from the independent Bernoulli law with success probabilities 1/(t-1). The sum of errors across bit patterns is legitimate because there are <=P<=L^B patterns, and the denominator is asymp_I X/(L sqrt(d)) in the nonempty S case, or asymp_I X/L in the empty S case. No independence of primality at multiple parallel affine starts is invoked: only the one row's physical p is constrained to be prime.

This establishes an arithmetic product law joining the R125 Collatz grid and the R125 ATG prime incidence on a common true prime root, including any moving palette of polylogarithmic total modulus. In particular every finite prescribed actual terminal incidence pattern coexists with every finite prescribed actual repair pattern (with its prescribed R125 row) at infinitely many genuine primes, as X grows. The same theorem shows that no such finite grid can distinguish a prescribed terminal-divisibility pattern beyond the ordinary CRT restrictions.

The other starts p+y_i, 6(p+y_i)+1 are integers, not assumed prime. Demanding all translated starts prime at once would assert an additional parallel-prime problem absent from (2). Likewise (2) concerns one-step terminal incidence for already supplied true labels, not whether a given p and p+2 are both prime. It gives no new terminal and no positive gap-two main term. The eventual labels F_infty/B are not finite residue predicates and cannot replace F_d in this proof. Merely knowing that a finite deadline tends to infinity does not permit interchange with the growing prime dyad or uniform relative estimate on all eventual failures.

The exact barrier is particularly sharp in (2): all Collatz repair-pattern information has the same conditional law of the genuine terminal labels, on the same arithmetic root population, before the prime-parent source is replaced or a model approximant is introduced. Any use of a local repair statistic to force a new true terminal must go beyond this product law (for example by proving an eventual nonlocal correlation, or an actual supply estimate for the label set). R126's localized Chen ledger is compatible with this result.
