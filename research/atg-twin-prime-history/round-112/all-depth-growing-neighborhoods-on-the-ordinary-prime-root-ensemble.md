# All growing translation neighborhoods around the high prime occurrences of a typical entire genealogy

This is the independent reviewer's additional result for the ordinary uniform prime-root ensemble. It combines the earlier actual R88/R92 one-time Markov-law estimates with the R109 all-depth geometric separation. The former uses the project's stated external Hughes marked-divisor input; no ordinary Collatz convergence or independent prime-pair abundance is assumed. The result for the whole rare Chen carrier with growing neighborhoods at every depth is **not** asserted.

Fix 0<alpha<1 and 0<eta<1/2. Let X tend to infinity, L=log X, R=floor L^(1/2-eta), and K=floor(kappa log_2 X), with kappa>0 sufficiently small depending on alpha. Roots p are uniform genuine primes X<p<=2X. Their actual genealogy is stopped at a prime with prime neighbor D(p), and a sampled chain holds there afterward; proper steps use the logarithmic prime-divisor shares, counting repeated occurrences separately. With probability 1-o(1) over these roots, every genuine occurrence q>=X^alpha at every depth has both properties:

1. For every integer |c|<=R+2, its ordinary shortened Collatz iterate at time K agrees for q and q+c.
2. For any two different such literal occurrences, the orbit tubes {T^i(q+c): 0<=i<=K, |c|<=R} are disjoint.

All labels and all orbit segments here are actual integers. There is no upper cutoff on the depth of the stopped prime tree. It is the finite-time behavior of shifted neighborhoods, not eventual convergence or a new source of terminal primes.

## The bad-cylinder bound and the one-time laws

Call a high prime q bad if any of the available synchronous finite certificates for the shifts |c|<=R+2 fails by K. In this formulation we take the union over c of failure of its sufficient certificate (not failure of some unrelated alternative certificate for the same c). R85's uniform integer shift estimate, applied to these sufficient certificates, puts Bad inside a common union of residue classes modulo 2^K with fraction

    delta << (R+3) log(2R+4)/sqrt(K) << L^-eta log L.

Choose kappa<alpha with strict slack. By Brun--Titchmarsh on every ordinary dyad Y near or above X^alpha/2, the number of primes in any one odd such class is O_alpha(Y/[2^K log Y]); the even classes contain no relevant primes. In particular the top initial ordinary prime law puts O(delta) mass there. By summing geometric dyads, each high weighted harmonic partial sum

    sum_{X^alpha<=q<=exp(v), q bad} log(q)/q <<_alpha delta v

for v>=alpha L, and it is zero below. The same upper applies at a cut endpoint using a whole crossing dyad. Therefore R88's normalized genuine log-harmonic prime law H_v(Bad) is O_alpha(delta) uniformly over the relevant v.

Use the terminal-stopped log-share chain P0 of R92. The previously proved R88 one-time total-variation comparison starts the actual dyadic law near the log-harmonic H_L and then couples the one-step H_v law to a mixture at smaller random logarithmic heights; it may be stopped at u0=alpha L/2. Its uniform-in-time marginal error is O_alpha(L^-c) for a fixed c<1/2. The original transposing and stopped operators agree off terminal states, and their one-step difference here costs at most the previous H_v(E)<<log(v)/v and top mu_X(E)<<1/L estimates, within the stated error. Equivalently use R92's stopped formulation directly. After the latent mixture first goes below u0 it continues with the actual stopped chain; its states then stay below exp(u0)+5<X^alpha. Prior to that cutoff, each mixture component is an H_v law. These are **one-time marginal** comparisons; no simultaneous coupling of every branch of an actual root tree is asserted or needed.

Take m=ceil(C log L) for any fixed C>0. The upper tail for the latent cutoff time is bounded by that of 2+Poisson(log(2/alpha)), from the fixed height ratio L/u0=2/alpha in R88. Its tail past m is O_A(L^-A) for every fixed A. Consequently the actual chain has

    Pr(state_m>=X^alpha) <<_alpha L^-c,
    Pr(a bad state occurs at some k<=m) <<_alpha (m+1)(delta+L^-c).

A later high bad visit requires an actual high state at m because the actual stopped chain only decreases or holds. These bounds give O_alpha((1+log L)(delta+L^-c)) for ever visiting a bad high label on a sampled path.

## From one path to every high occurrence

Fix a specified literal occurrence q>=X^alpha in the stopped tree of p. The conditional probability that the sampled path visits that occurrence, selecting correct indices even for repeated prime factors, is the product of the actual single-occurrence shares along its unique indexed path:

    prod_edges log(v_next)/log D(v)
      = [log q/log p] prod_ancestors [log v/log D(v)].

This is at least alpha/2 for all sufficiently large X (a slightly smaller fixed multiple also suffices). Indeed every ancestor is at least X^alpha, the proper cofactor at each step is at least five, there are O(log X) steps, and each normalization differs from one by O(1/[X^alpha L]) for fixed alpha. The starting-height term is alpha(1-o(1)) or larger. If the root's complete tree has *any* such bad occurrence, the conditional chance of a bad-state visit is therefore at least alpha/2. Averaging over roots bounds the bad-root fraction by

                 O_alpha((1+log L)(delta+L^-c)) = o(1).

Finally apply R109's all-depth sibling and same-lineage separation through horizon 2K, with kappa further reduced if necessary. It excludes a power-small number of roots from the whole top dyad. If shifted tubes from two good high occurrences q,r intersect at times i,j<=K, continuing the common point by K steps gives a meeting of the actual base q and r at i+K,j+K<=2K. The equality follows because each chosen shift has merged with its own base by K. This contradicts R109 and proves both claims.

The power-saving separation alone transfers to inverse-log rare root weights with the stated bounded envelope. The new all-occurrences synchronization estimate proved via the one-time law has only the displayed logarithmic saving on the ordinary prime ensemble; it cannot be transferred automatically to arbitrary rare Chen carriers or prescribed correlated leaf tuples. R109's first-generation rare-carrier synchronization and the positive bounded-degree subtree lifts have their own different, directly conditional proofs.
