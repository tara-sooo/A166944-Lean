# Aggregate high-conductor holonomy after the actual integer-row projection

R50. This is a direct-sum marked-moment estimate across a polynomial number of high squarefree conductors, not the fixed-conductor character estimate of R48/49. It preserves the physical numerical dilation atom. It does not replace the full sum of differently tagged operators by an operator with the same moment, nor supply the missing relative pairing automatically.

## 1. Projected physical graph and hypotheses

Use the raw physical operator of the official companion *Weighted dilation graphs, smooth shifted primes and totient fibers*, §02, physical operator and uniform residue replacement (https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/build/sections/02-transference.tex). Write its forward positions z,z'=z+delta with delta=kD. The original group primes are subpower, N=2R is the moment length, and N log L=o(log x), with L=log x. The absolute row/adjoint bound is C_0=L^C independently of J, and the numerical D atom is C_0/A, where A=prod_g binom(J+ell,ell), as proved in fixed-high-tag-fibre-moment.md. The group-CRT path budget of the source is retained: log active modulus, log number of its Bonferroni terms, and N log C_0 are o(log x). The position dyad I=[X,2X) and all the positions within a path have positive polynomial heights. The shifts and D_max are polynomially bounded, and the path is still on the actual integer line. No no-wrap modulo any tag prime is needed here.

At every vertex additionally carry its actual integer row-factor label a in [U,2U), with a|z and all prime factors of a >=x^sigma for some fixed sigma>0. All later vertices carry their own actual row factors in the same dyad. Hence there are at most C_sigma possible labels at each position (the integer z has O(1) prime factors of size >=x^sigma, with multiplicities). In the stronger R47 geometry there is at most one such factor reading, but uniqueness is not needed for this moment. Distinguish these integer labels even when they have the same residue modulo a conductor.

For each squarefree s satisfying

    x^rho <= s <= x^theta,      all prime divisors of s >=x^delta0,

with rho,theta,delta0>0 fixed, s coprime to k and all group primes, retain the unit-factor, unit-position raw source-tag incidence on every edge:

    b/a = (z+3 delta)/z mod s,       z'=z+delta.

Thus gcd(s,ab)=1 and z,z+delta,z+3delta are units modulo s. Retain only coprime consecutive integer row factors a,b. This last restriction holds on the real compact rough geometry whenever a,b have any common prime dividing delta, and |k| and all group primes are below the rough cutoff; it may instead be imposed explicitly. In all cases gcd(ab,group palette)=1 by roughness. The raw actual determinant relation additionally has a-b=2ek, e>0. We may retain that sign (or the full original relation) as an extra edge mask. In particular impose, in the projected graph, the following restriction true on every positive raw determinant row:

    T(z;a,b,delta)=(a-b)z+3a delta !=0.

Indeed if a-b=2ek with e>0 and z,D>0, T has the sign of k. This exception is deliberately excluded, since a vanishing tag integer would have all conductors as divisors. The first tag equation now implies s|T. Moreover A_1=a-b is a unit modulo s: if a tag prime divided A_1 it would divide 3a delta, impossible on this high unit sector. Thus a=b never occurs.

Let B_s be the resulting operator on the actual marked integer-factor space, with the original group-state measure and counting measure on the extra integer label. Edges may have any further bounded modulus-at-most-one weights/masks. The adjoint reverses the same actual incidence. At root z with integer label a let u_(z,a) be the constant vector on its allowed mark lists and zero elsewhere. We bound the nonnegative aggregate

    M_N = X^-1 sum_s sum_(z in I) sum_(a|z in row support)
                     <u_(z,a),(B_s B_s*)^R u_(z,a)> .       (1)

This is a sum of PSD moments over the SAME physical integer rows, with closing both position and integer factor label but arbitrary endpoint mark lists, as required for the original mark-independent pairing. It is not a moment of sum_s B_s.

## 2. Group-root upper bound on a single auxiliary progression

Fix a complete original marked path history gamma (all labels, patterns, shifts and symmetrizations) as in §02, lines 212–234. Its remaining root-position factor w_gamma(z) is nonnegative and exactly the active-divisibility and damping product in the original uniform residue replacement lemma. Write mu_gamma for its independent group-residue expectation. For an integer B coprime to all group primes and any congruence z=r mod B, one has the uniform upper

    X^-1 sum_(z in I, z=r mod B) w_gamma(z)
         <= 2 mu_gamma/B + mu_gamma x^o(1)/X.             (2)

If the active congruences are incompatible both sides vanish. Otherwise factor out the deterministic active-prime damping, and use the original consecutive positive Bonferroni bounds on the remaining product. The independent model upper differs from its expectation by an arbitrarily small relative error (source §02 lines 255–275). Imposing the extra independent congruence divides every term's expected density by B. The counting error per term remains O(1/X), irrespective of B: a simultaneous CRT congruence specifies one progression. There are x^o(1) terms and the remaining group expectation is >= Q_act^(-1) exp(-O(N log L))=exp(-o(log x)) before restoring the deterministic damping, which cancels from the relative expression. This proves (2); in particular the Bonferroni gap is multiplied by 1/B before summation, not by the number of arithmetic pairs. No assertion that each auxiliary progression individually has length exceeding its modulus is needed for this one-sided inequality.

In subsequent path sums, the sum of absolute coefficient times mu_gamma over all histories is at most C_0^N. This is exactly the original Haar group-state row estimate (source lines 293–305). The actual factor labels at every vertex other than those explicitly counted introduce at most C_sigma^N possible choices and do not depend on the CRT expectation. Any additional restrictions are dropped only in an absolute path upper.

## 3. Nonidentity holonomy and integer resultant

For a closed alternating word of original positions, the source-tag multiplicative factors telescope to P(z)/Q(z), with

    P(Z)=prod_(forward edges)(Z+L_i),
    Q(Z)=prod_(reverse edges)(Z+L_i),

where L_i=3v-2u for the edge's odd/even vertex offsets v,u. Each is monic of degree R, with |L_i|<=C N |k| D_max. The exact adjoint convention is the one in fixed-high-tag-fibre-moment.md. Closing the actual integer factor label implies P(z)=Q(z) mod s on the unit domain. Put H=P-Q.

First suppose H is not the zero polynomial. Fix the marked path and the first consecutive integer factors a,b; these are coprime by hypothesis and differ by a nonzero amount. Set A_1=a-b, B_1=3a delta with delta its first forward shift. Both a|z and b|z+delta hold at the genuine projected vertices. Thus the first tag imposes

    z=-B_1/A_1 mod s,     H(z)=0 mod s.

Use the integer evaluation

    E(a,b)= A_1^R H(-B_1/A_1).

The exponent R is fixed even if deg H is smaller, so E is integral. All its actual magnitudes are bounded by exp(O(N log x)), uniformly in a,b and the path, since A_1,B_1 and all roots have polynomial height. For E nonzero, every eligible s divides E. There are O(N/delta0) distinct prime factors of E of size >=x^delta0, and each s uses at most floor(theta/delta0) of them. Therefore the number of candidate s for this fixed path and first pair is O((N+1)^C), with fixed C. This statement is about exact integer identities and counts; no independent tag choice at different vertices occurs.

The congruences a|z, b|z+delta and z=-B_1/A_1 mod s give one class modulo abs because gcd(a,b)=gcd(s,ab)=1 and A_1 is invertible mod s. Formula (2) with B=ab s bounds the contribution from all these s, after summing over the O(U^2) first pairs, by

    mu_gamma (N+1)^C [ O(x^-rho) + U^2 x^o(1)/X ].        (3)

Here the main term uses a,b~U and s>=x^rho. The term O(1/X) per congruence is legitimate even for abs>X. We do not count product moduli by their size.

There is a separate exceptional subcase E=0. A rational root r=-B_1/A_1 of the nonzero H determines the fixed positive rational ratio

    b/a=1+3 delta/r.

The root cannot be zero since B_1!=0. There are at most R roots, and a positive rational ratio specifies at most one coprime pair of integers a,b. Thus there are O(N) exceptional pairs (not O(U^2)). Do not form a candidate set of primes dividing the zero resultant. At each actual z, the first tag integer T=A_1 z+B_1 is nonzero by the physical restriction. It has polynomial height, so it has O(1/delta0) prime factors >=x^delta0 and only O_{delta0,theta}(1) eligible squarefree divisors s. For those pairs ignore all tag restrictions after this counting bound, and use (2) with B=ab. Their total is

    mu_gamma O(N) [ U^-2 + x^o(1)/X ].                    (4)

In particular (3)–(4) give a fixed-power saving relative to mu_gamma when U is polynomially large and U^2 <= X x^-c with fixed c>0. This argument works even if |s| or individual tag primes are smaller than the full path-root range. It does not require a signed character-sum estimate. If the coprime-pair hypothesis is weakened to gcd(a,b)|delta, these estimates cannot simply be reused; the CRT density and the exceptional pair multiplicity then change.

## 4. Identity words: retain the actual repeated numerical dilation atom

If H=0 identically, equality of the monic polynomials implies equality of the two affine-root multisets. Hence every distinct root occurs at least twice and at least N/2 of the chronological roots repeat one already encountered. Given the previous position and the specified repeated earlier root, the next numerical D is uniquely determined (the affine coefficient is 2 or 3 and k!=0). Thus, even for a fixed actual integer root and its mark state, the absolute path mass with those repetitions is bounded by the numerical-atom proof of R48. Choose the repeat sites and the earlier root indices and use C_0/A at each repeat step, C_0 otherwise.

The additional conductor sum does not cost the number of all conductors. Start with the actual root and first edge, and with its O(C_sigma^2) actual factor choices. The nonzero first tag integer T has only O_{delta0,theta}(1) eligible high squarefree divisors s, as above. The first chronological root cannot be a repeat, so this bounded enumeration is compatible with the later repeat conditioning. Drop all other conductor conditions in this absolute branch. Every subsequent factor label choice costs at most C_sigma. The total identity-path contribution to (1) is at most

    C (C_sigma C_0)^N 2^N (N/A)^(N/2),                     (5)

using the actual average initial-list mass O(1) from the original residue replacement (or directly its factorial expectation and the same CRT). This proof uses the actual row/adjoint atom conditional on the past; no path independence, arbitrary prime distribution or generic graph expansion has been assumed.

## 5. Aggregate moment, scope and support price

Combining (3)–(5), and summing original marked paths with their absolute Haar mass, yields

    M_N <= (C C_sigma C_0)^N [
             (C N/A)^(N/2)
               + (N+1)^C (x^-rho + U^2 x^o(1)/X + U^-2)
           ].                                               (6)

In the strict polynomial margin U^2<X x^-c and U>=x^c, the latter part is power-small (also C_0^N=x^o(1)). For the original growing-group palette A can be made an arbitrarily large fixed power of L by choosing the fixed J after the desired moment accuracy. Thus (6) gives arbitrary log-power direct-sum moment contraction. It concerns all high squarefree conductors simultaneously, rather than paying their polynomial count outside a fixed-s estimate.

The Fourier-based fixed-q proof required a complete q-root CRT margin. Here the main condition is instead the actual two-row CRT rounding margin U^2/X together with the polynomial height and coprimalities; the candidate conductors are first counted on the integer resultant. The source's group-root polynomial budget is unchanged. The conclusion is raw (or same homogeneous algebra with the stated nonzero tag and further masks), and does not establish a literal comparison for nonraw dilation patterns.

There is still an endpoint norm problem. The marked-locality/spectral Holder argument can be applied to the direct sum (1) with one family F_s,G_s of mark-independent tests (the actual integer factor may be retained). In cosets z mod k the localized blocks contain O(D_max) positions and O(C_sigma D_max) factor coordinates. The sum of trace factors over all s and blocks is exactly (1) times X, so no additional #s factor is necessary if the summed endpoint L2 and local sup envelopes are controlled. But using the same original F(z,a) at every eligible s is not a norm-free operation. Even for a true high whole-prime anchor, there can be A different potential numerical anchors at one exact-count position, and the summed squared norm can cost A. The identity-path part of (6) only gives a pairing gain at the order A^(-1/2) times the fixed N/log factors at best; paying both endpoint duplication can overwhelm it. This is not improved by normalizing anchor indices and later undoing the normalization. Counting a bounded number of high tags per individual first edge is not counting them per original endpoint.

Also (6) does NOT bound the positive moment of the single sum_s B_s: a mixed-conductor path can change s on each step, so its closure gives no common resultant divisibility. It cannot imply an arbitrary natural relative factor 1/s, or a signed Selberg comparison, without a further actual support/orthogonality estimate. The distinct raw high tag matching and endpoint arithmetic are therefore still separate tasks. Twin-prime infinitude is not proved.
