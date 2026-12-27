# A uniform spectral separation of actual twin edges, including on smaller places

We isolate a positive target for an arithmetic tensor comparison. No positivity at the required scale is proved. The input is the actual set P of primes in [X,2X], with m=|P| ~ X/log X. Let A be the symmetric zero-diagonal matrix on the same physical coordinates with entry 1 at a gap of exactly two. For X>7, it is the adjacency matrix of a matching: among p,p+2,p+4 one is divisible by three. Write t_X for the number of unordered actual twin pairs. The three possible eigenvalues of A are 1,-1,0, with the first two having multiplicity t_X.

For a modulus Q>4 let B_Q put the actual basis element e_p at its residue basis vector e_(p mod Q). On the Q-circle let D_2=I-S_2 with S_2 the shift by two. Define the genuine local Gram defect

    K_Q=2I - B_Q^* D_2^* D_2 B_Q.

Its diagonal is zero. At a nonzero gap g its entry is 1_(Q|g-2)+1_(Q|g+2)-2*1_(Q|g). At every true twin entry it is precisely 1, not an asymptotic mean. If Q is squarefree, B_Q(e_p) identifies by CRT with the shared tensor product of the actual residue vectors e_(p mod ell), ell|Q, and S_2 is the simultaneous shift in all slots. Independent choices of a different physical source at the various primes are not permitted.

## One-place window strictly below the full integer range

Let L=log X, H=log L, 0<alpha<1 fixed, K=L^alpha, Y=X/K. Average K_ell over the primes in [Y,2Y] with weights log ell, divided by their sum Theta~Y. Denote the resulting self-adjoint matrix by G. No single congruence in this window can identify exact gap two over the ambient integer interval merely from the modulus size.

Fix the actual prime p indexing any row. For an ALIAS (neither diagonal nor twin) at one of the three shifts, writing the other prime as p'=p+a+k ell gives a in {0,2,-2}, 0<|k|<=2K+O(1). For each fixed p,a,k, the number of ell in the window for which both ell and p+a+k ell are prime is << Y H^C/L^2. Indeed the two linear forms are distinct over the rationals, since p+a is a nonzero integer of order X. If the second has fixed gcd>1, its value cannot be a prime in the stipulated macro interval (the gcd divides |k|). Otherwise a two-dimensional Selberg upper sieve on this interval has a bounded constant times its local singular product: outside divisors of 2k(p+a) two distinct residues are forbidden, and the product of exceptional factors is O(H^C) uniformly because |k(p+a)|=X^{O(1)}. This is an ordinary upper bound for two prime values, not a conjectural lower asymptotic. Multiplying by the log weights, summing k and dividing by Theta, the absolute row sum of G-A is uniformly

    ||G-A||_infty << K H^C/L = o(1).

Self-adjointness gives the same operator error on l2. Thus for all large X the numbers of eigenvalues of G above 1/2 and below -1/2 BOTH equal exactly t_X. A single actual pair can be separated just as well as many. A slightly stronger consequence pointed out by the research lead: each nonzero g or g+-2 of size <=X+2 has at most one prime divisor in this high band for large X. Hence max|G-A| across individual entries is O(L/Y). If alpha<1/2,

    ||G-A||_F^2 <= m * max_entry|G-A| * ||G-A||_infty
                  << K^2 H^C/L = o(1).

The true and error entries have disjoint support. In particular tr(G^2)=2 t_X + o(1), without an error multiplied by the potentially large t_X.

## A common tensor of genuinely smaller places, with each conductor still below X

There is a particularly simple proof of the Frobenius statement which uses only much smaller prime places for each observation. It also provides an explicit test of how much of it actually depends on P being the primes. Fix 0<alpha<1/2, choose eta>0 with 2alpha+2eta<1, and take

    t=floor(eta H/log H), K=L^alpha, Y=X/K.

There are at least

    M >= Y exp(-2t log t-O(t)) >= Y/L^(2eta+o(1))

distinct squarefree integers Q in [Y,3Y/2] whose prime factors are all at most X^(2/t), and whose total number of prime factors is O(H). In particular the largest prime place is X^o(1) and every Q is strictly below X/2 eventually. To see the count, choose t-1 distinct unordered primes in the band
[Y^(1/t-1/(4t^2)), Y^(1/t)]. Their harmonic sum is asymptotic to 1/(4t), by Mertens with the ordinary PNT remainder (both endpoints tend to infinity extremely rapidly). In successively choosing distinct primes, deleting <=t previous ones costs o(1/t) in this sum. Division by (t-1)! gives reciprocal mass >=exp(-2t log t-O(t)) for their products P0.

For each product multiply by an integer r in [Y/P0, 3Y/(2P0)]. Its scale is between Y^(1/t) and 2Y^(5/(4t)). A positive absolute fraction of this interval is squarefree, is coprime to P0, and has at most C H prime divisors: use the elementary squarefree count, delete at most sum_{p|P0}(O(Y/(P0 p))+1) divisibility hits, then Markov and sum_{n<=u} Omega(n)<<u loglog(3u) with C a large absolute constant. This stays uniform at the minimum residual length. Each resulting Q has at most t prime factors from the chosen band because the product of t+1 of them exceeds 3Y/2 for large X. Thus there are at most t possible choices of the unordered list of t-1 distinguished prime factors of a given Q. The lower count follows. One may average over all Q satisfying the stated conditions, not just a selected factorization of each.

Let G be the *uniform* average of these K_Q. For any 0<|n|<=X+2 the number of admissible Q dividing n is at most K+O(1), since the positive quotient |n|/Q is in [1,K+O(1)] and determines Q. The uniform error in any nontwin, nondiagonal entry of G is at most 4(K+O(1))/M. Therefore

    ||G-A||_F <= 4m(K+O(1))/M
                << L^(2alpha+2eta-1+o(1)) = o(1).

The same exact spectral counts and tr(G^2)=2t_X+o(1) follow. Only the *same* shift choice is taken simultaneously at the small places inside one Q. Testing them as unrelated marginals would not give this theorem. Taking multiple placement observations for the second moment is legitimate, but does not magically produce a lower bound for that moment. A direct CRT modulus larger than X would simply read off the answer; no individual placement here has such a modulus. The aggregate palette as a whole certainly carries a great deal of modular information, and the individual product is close to X on a logarithmic scale. This is not a small-conductor, fixed-degree explanation of twin primes.

**What is genuinely missing.** For either Frobenius average it would suffice to show that limsup tr(G^2)>0 as X tends to infinity. No density-size conjecture, no Hardy-Littlewood constant, and no need to exhibit a particular eigenvector. Bare positivity at each X is not sufficient: aliases can have positive total energy tending to zero. In particular the many-small-place proof works unchanged for ANY set of distinct integers in [X,2X] of cardinality O(X/L), with A its true gap-two adjacency (not necessarily a matching on arbitrary integers). It applies to the almost-full set of actual primes with all twin endpoints removed, where A=0 and the shared Gram is 2I+o(1) in unnormalized Frobenius norm. Thus sparsity, CRT, or merely the existence of a local/global tensor functional does not force the requested excess. One needs an arithmetic property of the actual primes strong enough to force such a positive excess, or a different argument. No proof of infinitely many twins is claimed.
