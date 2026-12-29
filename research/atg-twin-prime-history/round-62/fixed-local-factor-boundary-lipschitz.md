# R62: Lipschitz boundary continuity for fixed local genealogy factors

This is a fixed-parameter extension of R61's terminal perturbation compactness. The R62 sieve note independently proves a quantitative moving-temperature result by a closely related direct error argument. The present version records the general fixed local-factor hypothesis under which the modulus of continuity is linear. It does not assert a new rare-root lower.

## 1. Setup and result

Let p>3 range over actual primes, E over the actual terminal set, D(p) over the actual signed eligible neighbor, and H(p) over the finite stopped-tree height. Fix a completely multiplicative f_* on positive units of six, with values in [0,1], at least one f_*(t)<1, and fix local factors theta(p) in [0,1] on nonterminals such that

    f_*(p)=theta(p) f_*(D(p)).

Assume the fixed harmonic signed forward matrix for f_* has spectral radius <1 at some fixed finite squarefree modulus Q on primes >=5, as supplied by R60--61 in their contracting alternative. If that proof's required primitive-root witness fails, its stated external #029 and actual nonterminal upper already give the natural-order true-twin lower instead. These are the same hypotheses and external dependency as R61. In the contracting alternative put

    g_*(p)=f_*(p)/p,   D_*=sum_p g_*(p)<infinity,
    Z_*=product_p (1-g_*(p))^(-1)<infinity.

The harmonic finiteness is R60's two-stage weighted upper sieve. Let f be another completely multiplicative function on the units, with values in [0,1], satisfying the SAME local factors on actual nonterminal primes:

    f(p)=theta(p) f(D(p)).

Its terminal boundary is arbitrary. Let s be real with |s-1| sufficiently small (in particular s>=.9), put g(p)=f(p)p^(-s), and define

    T=sum_(p in E) |g(p)-g_*(p)|,   Delta=T+|s-1|.

There are constants C,epsilon>0 depending on the fixed limiting datum (including its matrix) such that, whenever Delta<epsilon,

    sum_p |g(p)-g_*(p)| <= C Delta,
    sum_(n positive unit of six) |f(n)n^(-s)-f_*(n)/n| <= C Delta.   (1)

No domination f<=f_* is required. The common local factors are essential for this particular statement: arbitrary independent changes to nonterminal local factors do not have a bound determined by T and |s-1|.

## 2. Fixed adapted norm and finite numerical low range

Use child row and parent column orientation for the harmonic matrix M_*:

    M_*(z,b)=sum_(a>1, 2-a_tilde*z=b mod Q) g_*(a),

where a is a positive integer unit of six, a_tilde=+/-a is its unique signed representative equal to 1 mod 6, and the states z,b are units of Q. Each actual edge q->p with cofactor a=D(p)/q is reconstructed uniquely by the signed relation. Positive integer g_* denotes the completely multiplicative extension of the prime weights. Its total is Z_*.

Fix rho(M_*)<r<1 and psi=sum_(n>=0) r^(-n) M_*^n 1. Then psi>=1 and M_* psi<=r psi; write Psi=max psi. This finite vector is fixed throughout.

Put e(p)=|g(p)-g_*(p)|. Choose P sufficiently large, depending only on the fixed datum, beyond the primes of Q and a threshold to be used for repeated high children. On p<=P, all actual nonterminal children are smaller. The exact recurrences are

    g(p)=theta(p)(D(p)/p)^s product_(child occurrences q) g(q),
    g_*(p)=theta(p)(D(p)/p) product_(child occurrences q) g_*(q).

Induction on the finite numerical range p<=P, using the bounded local weights and the product difference inequality, gives

    L0=sum_(p<=P) e(p) <= C_P Delta.                          (2)

At terminal primes use e(p)<=T. For nonterminals the difference of the displayed ratio factors is O(|s-1|/p), uniformly for .9<=s<=1.1, by the mean value theorem and D(p)=p+/-2. No assumption on the terminal palette's size is needed. If f_*(D(p))=0, the prescribed common local factor still makes both recurrences literal; no division by a zero weight is used.

## 3. Direct finite-height error induction

For p>P all prime states are units of Q. Define

    E_h=sum_(p>P, H(p)<=h) psi(p_tilde mod Q) e(p).

Every finite-height sum is finite: the tilted terminal sum is finite by T, and bounded local ratios, injectivity p->D(p), and finite-height Euler products give finiteness at the next height. For s near 1 all local g,g_*<=5^(-.9)<.24.

Expand the nonterminal product difference in absolute value about g_*, allowing an error e at selected literal occurrences. The first-order part is the sum over one marked child q of e(q) times g_*(a), a=D(p)/q; higher parts have at least two marked occurrences. The distortion remainder, summed over p>P with psi, is at most C Psi |s-1| because g_*(D(p))<=1/D(p) and sum_p 1/(p D(p)) converges. The other terms have a common ratio bound Lambda=1+O(1/P), with theta<=1 dropped.

For a high marked child q>P, a first-order term counted once per physical pair (q,a) sums to at most Lambda e(q)(M_* psi)(q_tilde)<=Lambda r psi(q_tilde)e(q). All configurations retained are actual edges before enlarging to the full convergent harmonic matrix. If q repeats, the derivative multiplicity is 1+v_q(a); the extra part is controlled by the exact monoid identity

    sum_a v_q(a) g_*(a)=Z_* g_*(q)/(1-g_*(q)) <= C Z_*/q.

Thus its contribution is at most C Lambda Psi Z_* e(q)/q. Since psi>=1, taking P sufficiently large ensures the combined first-order high coefficient is at most 1-kappa with some fixed kappa>0. The first-order low children q<=P have total at most C Psi Z_* L0, by sum_a (1+v_q(a)) g_*(a)=Z_*/(1-g_*(q)). These estimates allow all multiplicities and do not assume independent actual children.

For the higher terms restrict child prime labels to height <=h-1. As long as E_(h-1)+L0<=1/10, their positive monoid expansion with at least two marked occurrences is bounded by the second Taylor remainder at z=1 of

    J(z)=product_(H(q)<=h-1) (1-g_*(q)-z e(q))^(-1),   0<=z<=1.

All local g_*+e<=.3, J(z)<=C Z_*, and J''(z)<=C Z_* (sum_(H(q)<=h-1) e(q))^2 by the logarithmic derivatives. These assertions follow first on finite prime sets and then by positive monotone expansion. All actual p->D(p) are injective, so dropping primality constraints in this positive higher-order sum is legitimate. Repeated occurrences receive the actual binomial coefficients in J. Including the fixed psi factor gives C Psi Z_* (E_(h-1)+L0)^2.

Apply the expansion once to every nonterminal prime of height <=h, high numerical range. Every child has height <=h-1. The terminal contribution is counted only once, <=Psi T. Hence for fixed C1,C2,

    E_h <= (1-kappa) E_(h-1)
                 + C1 Delta + C2 (E_(h-1)+L0)^2.              (3)

Here (2) paid the low first-order contribution and the distortion. Choose fixed K large enough that C1<=kappa K/2 and K>=Psi. Then choose epsilon>0 sufficiently small that for Delta<=epsilon the quadratic at E_(h-1)<=K Delta costs at most kappa K Delta/2 and K Delta+C_P Delta<=1/10. Starting E_0<=Psi T, induction proves E_h<=K Delta at every height. Taking h->infinity and combining with (2) proves the first assertion of (1).

For the second set z_p=max(g(p),g_*(p)). Its sum is bounded by D_*+C Delta and z_p<=5^(-.9). The multiplicative difference is at most the sum over one marked prime-power factor difference with all other factors enlarged to z_p. Summing the monoid, or telescoping finite Euler products and passing to the limit, gives

    sum_n |g(n)-g_*(n)|
        <= product_p(1-z_p)^(-1) sum_p e(p)/(1-z_p)
        <= C Delta.

This proves (1). All constants are fixed once the limiting pressure and its adapted modulus are fixed.

## 4. Application to the actual moving terminal penalty

Take f_*=exp(-lambda F_23) with fixed lambda>0, theta(p)=exp(-lambda 1_(p=23)), and f=f_* exp(-beta_Y B_Y) with beta_Y>=d_Y and s=1-d_Y. The high-terminal mass B_Y recurses exactly on nonterminals, so the common local factor hypothesis holds. With U=log Y, d_Y U=log U+(1-eta)loglog U for fixed 0<eta<1, the Brun estimate in R61 gives

    T=O_eta((log U)^(-eta))

uniformly in beta_Y>=d_Y. Therefore (1) improves the fixed-temperature R61 whole prime and whole integer l1 convergence to the quantitative rate O_(lambda,eta)((loglog Y)^(-eta)). At beta_Y=d_Y the terminal discrepancy on high endpoints is identically zero. For any other d_Y->0 whose exact terminal discrepancy is small, (1) gives the corresponding linear bound. In particular it applies locally to the boundary variable T(Y) of the separate R62 critical-pressure note.

This fixed-datum bound does not control the onset as lambda->0. The adapted norm Psi and numerical cutoff P may be large and temperature-dependent; the independent R62 sieve result provides its own explicit (much slower than d_Y) moving-temperature range. Neither estimate supplies a positive lower on the true low-history prime cohort, natural twin density, or a nonzero critical boundary excess.
