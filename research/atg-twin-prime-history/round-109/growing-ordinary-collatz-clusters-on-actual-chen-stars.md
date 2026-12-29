# Growing ordinary Collatz orbit clusters on the same actual weighted Chen carrier

This is a common-theory refinement of the exact polynomial predecessor Chen source and the pointwise short-join obstruction. Genuine prime-neighbor and balanced two-prime-neighbor rows have different ordinary Collatz cluster counts at a logarithmic time horizon, even after each base is thickened by a growing neighborhood of actual integers. The statement uses the actual Chen roots and their given genuine factors, not independent model rows. It is not a positive lower on the prime-neighbor part separately.

The new feature is simultaneous uniformity over a growing family of local shift certificates and disjointness of the actual finite orbit tubes, rather than only a repair test of the un-factored neighboring integer. The local repair law is the earlier independently audited R85(7); the factor-edge exclusion is deterministic.

## 1. Source, horizon and all local shifts

Use the exact polynomial predecessor Chen source with p==11 mod12, u=(p-1)/2, p in [X/2,X-2], N=p+2. The positive weight on each actual root is lambda_d for its uniquely selected exact low profile d at cutoff X^epsilon. We keep the established source lower, in prime-count normalization,

    mass >= c S,      S = X/(epsilon L^3) sum_d lambda_d/phi(d),
    L=log X,

where log d<=C_Q epsilon L+o(L), all primes of d are >=L^20, max lambda_d=X^o and S>=X/L^C with a suitable fixed C. Each N is a true prime or a product of two true primes each >=X^(1/8).

Fix any 0<eta<1/2 and put

    R=floor(L^(1/2-eta)),   K=floor(kappa log_2 X),

with a sufficiently small fixed kappa>0. We will regard R+2 as the maximum requested local shift. Choose epsilon sufficiently small in the available positive source theorem, relative to kappa and all fixed sieve constants; in particular the free intervals below always have fixed positive-power length. All parameters precede X.

For a positive integer base n large enough that all these shifts stay positive, let it be locally good if

    T^K(n+c)=T^K(n)  for all integer |c|<=R+2,               (1)

where T is the accelerated ordinary Collatz map. This is literal equality at a single common time. By the quantitative Haar actual affine translation repair law R85(7), for every fixed integer shift c the probability of no synchronous merge by K is at most

    C (1+log(1+|c|))/sqrt K

with C absolute. Because a genuine synchronous merge persists at all later ordinary times, the same estimate bounds the failure of equality at time K. The test of a finite-word affine repair is determined by the parity cylinders of depth K. We may define a sufficient goodness predicate by requiring such affine certificates for all c (it implies literal (1)); its bad residues modulo 2^K have fraction at most

    delta_X = C (R+3) log(2R+4)/sqrt K = o(1).               (2)

The bound holds also for odd residues with at most an absolute factor, by restricting the full Haar residue measure. This uses only the proven uniform translation bound, and the union of finite residue cylinders; no random continuation assumption on actual primes is made. In the sequel discard these sufficient-predicate bad residues.

## 2. Positive actual deletion bounds at the weighted Chen scale

For an actual source root p, fix d and write p=2d v+1. If p is restricted to one prescribed odd class modulo 2^K, v is in one class modulo 2^(K-1), since d is odd. Its free interval has scale X/(2^K d), a fixed positive power by our parameter choices. Apply the usual fixed-dimensional upper sieve to the p and N roots and the extra v==0 root for primes <=X^epsilon not in d. Outside 2,3 and the selected actual d pins these three roots are distinct. Taking the first two root limits at a small fixed power of X, below X^(1/8), their avoidance is necessary for actual p prime and actual Chen N. Pin factors remove only an asymptotically negligible local correction because their least prime is at least L^20. Thus the upper for this residue class is

    << X/(2^K d epsilon L^3).

We may ignore the exact square restrictions for an upper. Summing the true bad odd classes of (2) and the actual positive lambda_d gives O(delta_X S) discarded source mass. No division by the probability of the actual Chen source has been made: this bound is calibrated to its actual lower scale.

For an actual balanced P2 neighbor N=q r, fix either true factor q>=X^(1/8), hence q<<X^(7/8), and fix d. The relation p=q r-2, u=(q r-3)/2 pins r to one reduced progression modulo 12d, unless inconsistent, in which case there are no rows. The free interval for r has scale X/(q d)>=X^(1/8-C_Q epsilon-o(1)). Tests that r and p are true primes impose two distinct roots; the missing low primes of u impose the third root q r-3. At primes >=5 outside the actual fixed pins these roots are distinct. Both true variable primes exceed a small fixed-power sifting height, and the same elementary upper gives

    << X/(q d epsilon L^3).

Consequently the genuine source incidence mass for a specified true factor q of a P2 neighbor is

    << S/q.                                               (3)

The constants are fixed after the source cutoff and sieve parameters. All selected d weights have been retained, and no assumption of a true semiprime factor distribution is needed.

Now let B be the set of polynomial-high true primes in bad residue classes from (2), within [X^(1/8),X], for the full family of shifts. In each prime dyad Y..2Y here, a fixed bad residue modulo 2^K contains

    << Y/(2^K log Y)

actual primes, by the elementary one-form upper sieve or Brun--Titchmarsh, since 2^K<=X^kappa with kappa<1/8 and a fixed margin. Hence its reciprocal mass summed over all bad classes in that dyad is O(delta_X/log Y). Summing over the O(L) dyads gives

    sum_{q in B} 1/q << delta_X = o(1).

The genuine incidence upper (3) and a union over the two factors show that discarding every P2 row on which either q or r is locally bad also costs O(delta_X S). All of these are actual weighted uppers on the same exact predecessor profile, not on independent roots.

For a true prime N, goodness of p already suffices to give the common local-shift cluster around both p and N, as N=p+2. No additionally sampled prime condition is needed for that part.

## 3. Separation of all finite orbit tubes of a P2 star

First discard squares N=q^2, which have at most O(sqrt X) possible roots before the X^o weight, hence negligible. For distinct true factors q<r, discard the rows for which any

    T^i(q)=T^j(r),       0<=i,j<=2K.                        (4)

For fixed q<=sqrt X and times i,j, there are at most 2^j integers r in this inverse image (each ordinary step has at most two inverse branches). Thus all such q,r pairs number at most

    O(sqrt X * (2K+1)^2 * 2^(2K)).

Choose kappa<1/4, so after the X^o weight this is power-small compared with S. This crude upper requires no distribution of primes and no probabilistic assertion on q,r themselves.

For p versus either actual factor q or r of the genuine P2 N, the pointwise short factor-edge obstruction shows there is no ordinary meeting by times <=2K, at all. Indeed p=s q-2 with s=r>1 coprime to 6; the exact affine-word inequality gives p<=5*9^(2K) if a meeting occurs (one may instead use the integrated conservative 18^time bound and choose kappa still smaller). Our fixed kappa is chosen to make this upper smaller than X/2 for large X. Thus both p-versus-factor and factor-versus-factor base joins are excluded on the surviving P2 rows in the time window [0,2K]^2.

Define the actual finite orbit tube around a good base x by

    U_x = {T^i(x+c) : |c|<=R,  0<=i<=K}.

All the actual translated inputs of a given base share the same time-K output, by (1). On the surviving P2 rows the three tubes U_p,U_q,U_r are pairwise disjoint. In fact if T^i(x+c)=T^j(y+c') for i,j<=K, follow the common point for another K steps. Since i+K,j+K are at least K, the two literal local repair identities yield

    T^(i+K)(x)=T^(j+K)(y),       i+K,j+K<=2K.

This is exactly a prohibited base join, by the preceding paragraph. The argument uses the actual ordinary deterministic continuation, not an intersection graph with fictitious state sharing.

For a true prime N the two bases p,N are instead in the *same* time-K cluster: all inputs p+c and N+c=p+(c+2), |c|<=R, give the one common output T^K(p) by (1). Their finite respective tubes intersect at that genuine integer.

In particular we obtain the following actual dichotomy on a subset of the original weighted Chen source obtained by deleting o(S) total mass:

* if N is a true prime, the two thickened base neighborhoods of p,N have one common synchronized cluster at time K;
* if N=q r is a true balanced semiprime with distinct factors, the three neighborhoods of p,q,r each have one genuine synchronized cluster at time K, but their entire orbit tubes up to time K are pairwise disjoint.

The subset still has positive mass >=c' S. The size R of the individually merged neighborhoods tends to infinity at an explicit power of log X. For the composite branch the separation is stronger than merely saying that some pair of base parity signatures is different.

## 4. Precise limitation

This theorem is a quantitative common-theory distinction for actual prime-history stars and ordinary Collatz dynamics. In particular if there were only finitely many twin primes, the same already proved positive weighted Chen source would give X^(1-o(1)) genuine composite-neighbor stars with these three separated growing local clusters. Thus even a large family of simultaneous local ordinary Collatz affine certificates at every vertex is consistent with the finite-twin alternative. We cannot force a true prime neighbor by composing those local certificates: they do not bridge the physical factor edges within the available horizon. At later times the ordinary orbits could still meet, in agreement with the ordinary Collatz conjecture.

Conversely the one-cluster prime-neighbor outcome is supported on exactly the actual prime-neighbor alternative after the stated deletions. The source lower is on the union of the alternatives, and does not lower-bound that outcome by itself. There is no new signed comparison of the true prime-neighbor mass with its two-prime alternative, no independent true twin supply, and no proof of either conjecture. We have not counted the same translated orbit as a new arithmetic prime source.

