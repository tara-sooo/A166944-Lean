# Round 64: a positive two-root aligned stop, with a mixed-owner extension

This is a paper-level result, not a lower bound for twin primes. The public OpenAI/math #021 source `preprints/A-quadratic-bound-for-Jacobsthals-function-September-25-2026/build/sections/stops.tex` (blob `abcd8a18bb7a270ceb5385cb8f2f1eb420763426`) uses a particular *one-root* aligned stop: the reference prefix has a single rational owner, a tag prime varies, and a remaining cofactor is supplied using prime counting. Its local size parameter is around 2.03--2.19. Here is a genuine two-root counterpart for an explicitly restricted stopping family, including mixed ownership as long as the other-side product stays within the tag's progression-counting range. No inference of a two-root Jacobsthal theorem is made.

## 1. A real tagged stop

Let P tend to infinity, R tend to infinity with P <= (log R)^C for fixed C, and let I be an interval of tag primes p in [R,(1+eta)R], of length >= R/(log R)^C (a narrower subinterval is allowed). Fix coprime odd positive integers d0,d2, neither divisible by a prime <P. Assume all their prime factors are >=P, all tag primes are >P, and discard tags dividing d0d2. Assume log(d0d2)=R^{o(1)}. Set J_p=X/(p d0 d2), with P^{s0}<=J_p<=P^{s1}, fixed 1<s0<=s1. Count actual pairs (p,n) with

    X<n<=2X, n=p d0 m, m free positive integer,
    d2 | n+2,
    gcd(n(n+2), product_{t<P, t prime} t)=1.

Assume d2<= (log R)^B for some fixed B, or, using the public #384 Dirichlet GRH specialization, d2<=R^{1/2-epsilon} for fixed epsilon>0. The case d2=1 is the single-owner stop. For every fixed sufficiently small eta, the count is at least

    (c0-O(eta)-o(1)) V2(P) sum_{p in I prime} J_p,                     (1)

where c0=e^gamma/2>.89 and V2(P)=(1/2) product_{3<=t<P, t prime}(1-2/t). In particular a .75 reference fraction is available. The lower bound counts actual pairs in a stopped configuration, not just CRT classes or independent local events. The prime tag is part of the node being averaged; if one drops the tag from the count, its multiplicity must be accounted for separately. For each fixed tag p the map m -> n is injective.

Proof. Let p_- and p_+ be the endpoints of I. Use the common interval

    X/(p_- d0)<m<=2X/(p_+ d0).

Its length M is (1-O(eta)) X/(R d0), equivalently (1-O(eta)) d2 J_p uniformly for p in I; the endpoints are comparable with M. Its left endpoint is >=(1-O(eta))P^{s0}. Restrict to m with all prime factors >=P and gcd(m,d2)=1. We first show a uniform lower bound for the number of such m in this interval:

    count >= (c0-o(1)) M * phi(d2)/d2 * V1(P),                       (2)

where V1(P)=product_{t<P}(1-1/t)~e^(-gamma)/log P. Fix a sufficiently large constant K (depending only on desired fixed tolerance). Split into two ranges.

* If d2<=P^{2K}, log M/log P is in a fixed compact interval inside (1,infinity). The ordinary Buchstab density in an interval of fixed relative width is (omega(log M/log P)+o(1))/log P, uniformly on this compact interval. For clarity, this standard fixed-exponent use needs only PNT and finitely many factor strata: isolate the least prime t>=P, count the remaining t-rough cofactor on its corresponding interval, and iterate with the least factor strictly increasing (repeated factors contribute O(M/P+sqrt M)). At each step convert the prime harmonic sum by PNT to its log-exponent integral, with the one-prime count at the endpoint. The normalized density is omega(u)=1/u for 1<u<=2 and u omega(u)=1+integral_2^u omega(v-1) dv for u>=2. The finite iteration, or a finite log mesh followed by mesh ->0, gives the stated uniform asymptotic for fixed u in compact subsets of (1,infinity); the factor-birth boundaries u=2,3,... have continuous integrals. Induction on unit intervals gives omega(u)>=1/2 for every u>1. At most 2K prime factors divide d2, all >=P, so removing m sharing such a factor costs O_K(M/P+1)=o(M/log P). This yields (2), since phi(d2)/d2<=1.

* If d2>P^{2K}, use the exact count for each squarefree l supported on primes <P:

      #{m in the interval : l|m, (m,d2)=1}
        = M/l * phi(d2)/d2 + O(2^{omega(d2)}).

  This is inclusion-exclusion in the actual interval; gcd(l,d2)=1. Here omega(d2) denotes the number of distinct prime factors, not Buchstab's function. Apply a dimension-one fundamental-lemma lower sieve at level P^K. Its coefficients have absolute value <=1 (or a fixed divisor power, with arbitrary fixed additional logarithmic cost); the sum of remainders is O(P^K poly(log P) 2^{omega(d2)}). Since all primes of d2 are >=P, 2^{omega(d2)}/phi(d2)<=d2^{-1+O(1/log P)}. Relative to the main mass M phi(d2)/(d2 log P) ~ phi(d2) J_R/log P, J_R=X/(R d0 d2), the remainder is o(1). Choose the fixed K large enough that the fundamental-lemma coefficient exceeds c0. This proves (2) in the large-minority range as well. Using the m-prime count alone here would lose log P/log(d2 J); actual rough cofactors avoid that loss.

For every retained m there is one reduced tag class p=-2(d0 m)^(-1) mod d2. For t<P, n is automatically t-free, including t=2. For each odd t<P there is just one forbidden **unit** tag class p=-2(d0 m)^(-1) mod t; its density among primes is 1/(t-1), including the single forbidden unit when t=3.

Apply the dimension-one fundamental lemma to these tag conditions at level P^{K'}, K' a sufficiently large fixed constant, in that single reduced class modulo d2. Write

    W(P)=product_{3<=t<P}(1-1/(t-1)).

Under the stated polylogarithmic bound on d2, Siegel--Walfisz gives negligible total discrepancy over l<=P^{K'}, since every modulus d2 l is polylogarithmic in R. In the GRH case the individual progression error is O(sqrt R poly(log R)); summing P^{K'} terms is still o(|I intersect primes|/(phi(d2) log P)) by the fixed epsilon margin. In both cases use the difference of the two endpoint counts for I. Thus the lower count, uniformly in m, is (1-epsilon_K'-o(1)) |I intersect primes| W(P)/phi(d2). The discarded tags dividing d0d2 cost R^{o(1)}, negligible at this scale. Choose K' arbitrarily large after the desired fixed tolerance. Sum over the actual m from (2): phi(d2) cancels, V1 W=V2, and I's relative width costs only O(eta). This proves (1), with the o(1) interpreted through arbitrarily small fixed sieve tolerance (or a sufficiently slow diagonal choice of K'). The same proof works with n+2=p d0 m, reversing the class sign and shifting the common interval endpoints by O(1).

## 2. Why this is not the full two-root stopping theorem

For a general descending selected set of prime factors q', a prime hit can belong to either n or n+2. The reference root densities alone do not control the joint stopped actual count. A tagged prime on n's side has n=p d0 m, while hits on the other side force the exact condition p d0 m=-2 mod d2. Treating all hits as divisibility on one side discards this constraint. The construction above accounts for it without an extra logarithmic loss when the tag progression is in range. But when d2 is larger than the allowed progression modulus, ordinary SW/GRH does not give a relative prime-tag count; an additional result for coupled tag/cofactor sums is needed. Even for a valid local stop the global two-root reference density and distribution of stop types must be established independently.

The source #021 exact tree bookkeeping has reference child mass 1/t; two roots have child mass 2/t for odd t. The source's dimension-one boundary comparison cannot be reused with the same delayed functions. Even a complete version of (1) concerns an early stopped branch: it ensures only absence of primes below P, and the constructed n commonly has forced factors. It is not true-pair extraction at the sqrt(X) cutoff. The actual Jacobsthal proof cannot be inferred to prove twin primes by replacing one forbidden residue by two. The contribution here is the positive physical two-root stop in the stated region, not a global bound or a new terminal supply.
