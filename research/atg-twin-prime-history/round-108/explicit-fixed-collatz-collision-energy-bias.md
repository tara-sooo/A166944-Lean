# The fixed Collatz collision-energy bias is an independently convergent arithmetic constant

This is a separate strengthening of the fixed-time part of R107, actual-collatz-pushforward-energy-and-local-covariance.md. It calculates the **whole** distinct-child collision bias up to any fixed inverse power of the logarithm, not just its upper scale O(L^-2). It neither estimates the terminal term independently nor improves the separate R55 covariance-transfer error. The coefficients are genuine prime-label sums with elementary convergent tails. We use ordinary Siegel–Walfisz for the fixed logarithmic modulus ranges below (the user's external Dirichlet GRH also suffices).

Notation is that of R107: actual prime kernel P with pi_p(q)=v_q(D(p))log q/log D(p), E_X uniform genuine prime root expectation on X<p<=2X, N its cardinality and L=log X. For fixed nonnegative integers h,t, the distinct-child collision term is

    K_{h,t}(p) = sum_{q != r} pi_p(q)pi_p(r)
                                   1_{T^h(q+t)=T^h(r+t)}.

Write c(q)=q log q/(q-1)^2 for each actual prime q>3 and define the (ordered-pair) constant

    kappa_{h,t} = sum_{q != r genuine primes >3,
                       T^h(q+t)=T^h(r+t)} c(q)c(r).            (1)

The equality of the finite actual Collatz images is the only dynamical test in this constant. It is not a count of terminal edges or an assumption of eventual Collatz convergence.

For each fixed h,t there are finitely many affine relations 3^a q−3^b r=C, |C|<=C_{h,t}, containing all these linked pairs, by the finite genuine word formulas as in R105/R107. Each q has only O_{h,t}(1) possible r along the links, and r is comparable to q outside finitely many bounded exceptions. Consequently (1) converges positively, and truncating to q,r<=Y misses at most

                       O_{h,t}((log Y)^2/Y).                  (2)

It can thus be bounded/computed to any prescribed accuracy by genuine finite prime and word data, with no reference to an unknown endpoint palette. In particular for fixed h=4 and every odd translation t in 0,...,15 it is strictly positive: known genuine small twin pairs have all odd lower residues modulo16, for example the lower primes 5,11,17,29,41,71,179,191. For the lower prime q congruent to 8−t mod16, its actual prime mate r=q+2 meets it in exactly the four-step test of R105. Their positive two ordered summands in (1) suffice. This says nothing about later twin supply.

## 1. Computation of the true mean collision correction

Let

                  M_X = E_X [(log D(p))^-2].

We prove, for every prescribed fixed A and fixed h,t,

             E_X K_{h,t}(p) = kappa_{h,t} M_X
                                   +O_{A,h,t}(L^-A).          (3)

Choose Y=L^B with B a sufficiently large fixed constant after A,h,t. By the large linked-child raw multiple argument of R107 §1, the total collision contribution from max(q,r)>Y is O_{h,t}(L/Y). This uses only the actual common-parent divisibility qr|D(p) for distinct children and the bound O(L/(qr)) on its probability. Likewise, if some q<=Y has q^a|D(p) with q^a>Y², then its first such power divides D(p). These rows have union probability O(L/Y), by the same raw multiple bound and at most Y prime choices, and the total collision term is at most one. Therefore both tails are <L^-A by choosing B large. On the rest the exact child multiplicities can be expanded through powers <=Y².

For distinct primes q,r<=Y and powers q^a,r^b<=Y², put m=q^a r^b. This is the literal lcm of the two divisibility conditions. With the sign e fixed, the true prime roots obey p=e mod6 and the additional event is p=2e mod m. It is a reduced class modulo 6m because all primes here exceed3. For each sign use ordinary Siegel–Walfisz uniformly at modulus <=6Y^4=6L^{4B}, weighted by the smooth genuine factor (log(p-2e))^-2 on the dyad. Its magnitude is O(L^-2) and total variation is O(L^-3). Partial summation and comparison to the same sign class modulo6 yields, after summing signs,

    E_X[1_{q^a r^b|D(p)} (log D(p))^-2]
               = M_X/phi(q^a r^b) + O_{A',B}(L^-A')          (4)

for arbitrarily large fixed A'. This is an actual prime-root progression estimate; no prime-pair asymptotic occurs. The normalization by N asymp X/L is absorbed by increasing the fixed requested SW exponent. The sign classes need not be assigned artificial equal size; (4) compares each to its own exact sign-weighted total first.

Expand K_{h,t} into its actual q,r power occurrences and insert (4), with the factors log q log r. There are only O_{h,t}(Y) linked ordered prime pairs and each power exponent has O(log Y) possibilities. Their total polynomial-log coefficient/error cost is absorbed by choosing A' sufficiently large after B. Completing the power sums costs a negligible tail: the first omitted power >Y² has reciprocal totient O(Y^-2) and the remaining tail is geometric. For fixed linked q,r<=Y, each other prime's full reciprocal-power sum is O(1/q) or O(1/r). Summing these omitted weighted tails over the O(Y) links gives O_{h,t}((log Y)^2/Y). The full power sums satisfy exactly

    sum_{a>=1}1/phi(q^a)=q/(q-1)^2.

Hence the completed coefficient is (1) truncated at q,r<=Y. Extending it by (2) proves (3), with the raw high-child and repeated-power errors already paid above. One can choose B anew for each fixed A. There is no uniform assertion when h,t grow.

## 2. Debiased actual four-shift terminal energy, with arbitrary fixed logarithmic accuracy

In R107 define the actual signed energy comparison

    D_{4,t}(X)=E_X[1+||P e_p||²-||C_{4,t}(P-I)e_p||²].

The exact finite column identity and genuine four-step no-false-positive test of R105 give, at all sufficiently large X,

    D_{4,t}(X)=2 E_X[actual matching terminal channel t]
                                     - E_X K_{4,t}(p).        (5)

For a=8-t mod16 the first term is 4 T_{2,a}(X)/N+O(1/N), where lower true twins in the dyad are counted and the upper endpoints paired (with the at most O(1) dyad crossing error). Thus (3) proves the strengthened true spectral-energy readout

    T_{2,a}(X) =
       (N/4) [ D_{4,t}(X) + kappa_{4,t} M_X ]
                                    + O_{A,t}(X/L^A)          (6)

for every fixed A (rename the requested logarithmic exponent after multiplying by N). The coefficient M_X is the actual ordinary prime-root logarithmic mean, and kappa_{4,t} is the independent convergent prime/Collatz constant of (1). Either can be evaluated without estimating the number of true terminal roots in the dyad. Equation (6) removes the entire signed-energy distinct-child bias, not just its leading-order upper estimate. Since the kappa tails are controlled by (2), one may use a finite sum cutoff chosen sufficiently large for the prescribed error; no efficiency claim is made.

The same exact relation explains the negative bias under a fixed finite terminal palette: for all sufficiently large X there are no such endpoint rows, and (5) becomes

    D_{4,t}(X)=-kappa_{4,t} M_X+O_A(L^-A).

For odd t the leading constant is positive by the known finite pairs above, so the unde-biased energy is negative at its true L^-2 scale (M_X asymp L^-2). Subtracting a signed proxy's known bias is not by itself a lower bound for the corrected energy. Equation (6) is an independent quantitative separation of actual child-collision effects from genuine endpoints. It does not imply a positive corrected value at any new height, solve twin primes or Collatz, or sharpen the distinct arithmetic error in R55's covariance transfer.

