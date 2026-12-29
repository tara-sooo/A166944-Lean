# Round 68 — uniform fixed conditional moments on the actual parent progression

Round 67 proved the real conditional cofactor variance bound for a whole permissible parent progression and used it to construct actual many-child negative deficits. The same method extends to every separately fixed even moment, with uniform constants in the source pin. This is an upper-tail control on genuinely prime-conditioned cofactors, NOT a conditional negative-tail lower or an extrapolation to near-full pins.

Let G be a fixed completely additive, slope-zero charge on actual six-unit histories, with pointwise |G(n)|<=C log n, bounded terminal values and the bounded local shift of R55; for example the fixed high-terminal-compensated W from R67. Use R55's actual zero-slope fixed even prime moments, which give on prime dyads of log-height v

    E|G|^(2r) <<_r v^r                      (r fixed >=1),
    sum_{q<=exp(v), prime} G(q)/q = O(v^(1/2-delta))

with some fixed delta>0 (the signed mean estimate; weakening it to O(sqrt v) suffices here). These inputs have their original stated Hughes dependence. All powers below are fixed before X grows.

Fix theta<1/2 and C_d<infinity. For any genuine integer pin d with (d,6)=1, d<=X^theta and d/phi(d)<=C_d, let P_d be the actual positive-sign prime progression p in (X,2X], p=1 mod6, p=2 modd, and a=(p-2)/d. Under the public #384 Dirichlet GRH specialization,

    |P_d|=(1+o(1)) X/(2 phi(d) log X)                        (1)

uniformly. The other sign is identical. The assertion is that, for every fixed even m>=2,

    E_{p in P_d}|G(a)|^m <<_{m,G,theta,C_d} (log X)^(m/2).    (2)

Consequently at any T>=1 the actual proportion of this progression with |G(a)|>T sqrt(log X) is O_m(T^-m), uniformly in the pin. The case m=2 is R67. No thinning of the residual population or independently sampled prime factors is used.

## 1. Low-prime part, exact AP class laws

Write L=log X, fix a small nu>0 with theta+m nu<1/2 (decrease it to leave a fixed slack), and put z=X^nu. For each q<=z, q>3 prime, consider the indicator of q|a. For any tuple of distinct such q, of length <=m, their simultaneous divisibility gives the reduced AP p=2 mod d product q together with the fixed mod6 class. It is reduced because all factors are six-units. The product modulus is below X^(1/2-eps). More directly GRH gives an absolute progression error O(sqrt X poly(L)); normalized by (1) it is O(X^(theta-1/2) poly(L)) for each tuple. Summing over at most z^m tuples, with their |G|^m weights O(L^m), costs a negative fixed power of X. The actual joint main probability is exactly the product of the Bernoulli parameters

    t_q=1/q if q|d,    t_q=1/(q-1) otherwise.

This follows from phi(d)/phi(d product q), even when q divides d. We do not assume full independence of the actual residual; the asserted joint comparison is only for those fixed moment terms. The finite-dyad li main normalization in (1) can be retained exactly in all these formulas, so is not multiplied by a divergent number of terms.

Let T_0=sum_{q<=z, q|a} G(q). Its even m-th moment is thus that of the sum of ordinary independent Bernoulli variables with the above probabilities, up to a power-small error. Their signed mean is O(sqrt L), since changing t_q to 1/q changes it by at most C sum log q/q^2=O(1) and the signed harmonic estimate applies. For every fixed j>=2, the moment and Cauchy estimates on prime dyads give

    sum_{q<=z, prime} |G(q)|^j/q <<_j L^(j/2).

For example use an even order at least j and interpolate within each dyad, then sum v^(j/2-1) in its log-height. Every cumulant of order j>=2 of a Bernoulli variable G(q)1_{hit} is O_j(t_q |G(q)|^j); this follows directly from the finite moment-cumulant formula since all its nonconstant moments have one factor t_q, and 0<=t_q<=1. Independence on the comparison variables makes the cumulants additive. Hence their sum has first cumulant O(sqrt L) and order-j cumulants O(L^(j/2)) up to j=m. Expanding its ordinary m-th moment by set partitions gives O_m(L^(m/2)). This is an upper bound on the actual even moment of T_0, not a signed moment evaluation beyond the low-prime range.

## 2. Additional literal powers of low primes

The missing portion at these q is sum G(q)(v_q(a)-1)_+. First restrict to the terms 1_{q^j|a} with j>=2 and q^j<=z. In expanding its positive absolute-value m-th power, group the same prime together and take the largest selected exponent at that prime. There are only O(z poly(L)) possible low power labels; the joint AP modulus d times the product of those maximal powers is again below X^(1/2-eps). Summing the GRH errors for these at most m pins, with their bounded log weights, is power-small. The main joint probability is <=C_m product q^(-max exponent), because phi(d)/phi(d product q^j) gives q^-j when q|d and 1/phi(q^j) otherwise. The grouped sums at each prime converge uniformly even without cutoff: for every fixed r>=1 the contribution is O_r(sum_{j>=2} j^r |G(q)|^r / q^j), and the sum of these over primes is finite from |G(q)|<=C log q. Finite partitions therefore give O_m(1).

The remaining high powers at q<=z with q^j>z contribute negligibly. Indeed for any a in its actual residual interval of length and height comparable to A=X/d, the event q^j|a is bounded by direct integer counting, O(A/q^j+1). Only powers q^j<=C A are possible. After dividing by (1), the probability of their union is at most

    C L [ sum_{q^j>z,j>=2,q prime} 1/q^j + (# prime powers <=C A,j>=2)/A ]
       << L [ z^(-c0) + A^(-1/2+o(1)) ]

for a fixed c0>0. For the reciprocal tail one may multiply by z^-1/4 and sum q^(-3j/4), j>=2, which converges; the number of repeated powers is O(sqrt A polylog A). The absolute total omitted charge is at most C log a by the given pointwise prime bound and complete additivity. Since A>=X^(1-theta), its m-th moment on that exceptional event is power-small. Thus the low-prime part, including all literal multiplicities, has m-th moment O(L^(m/2)).

## 3. High-prime part on the same progression

Every a has only O_nu(1) literal prime factors >z (with multiplicity), since its height is at most 2X+2. By the finite vector inequality, the m-th absolute moment of their signed sum is bounded by a fixed multiple of the expectation of the sum of their individual |G(q)|^m (one can count each q once and use the same bounded multiplicity). Write a=bq and divide b into ratio-two dyads b~B. For a given dyad the prime q>z is in a constant-ratio interval q~Q=X/(d B); retain only the actual range. Set

    f_{d,B}(q)=# {b~B : p=d b q+2 is in the actual progression}.

Dropping the extra mod6 condition is harmless for a positive upper. The very same R67 genuine two/three-affine-prime-form bound yields, uniformly for Q>=c z and the allowed d,

    sum_{q~Q, q true prime} f_{d,B}(q)^2
         << Q (B/L^2 + B^2/L^3).                       (3)

Recall the count: the equal b,b' diagonal uses q and d b q+2; distinct b,b' use q, d b q+2,d b' q+2. Their slopes can be large but the driving interval q is a fixed power of X, so the fixed-form upper sieve applies. The possible exceptional primes divide d b b' (b-b') and are paid by the same bounded J(d) (from d/phi(d)<=C_d) and the bounded averaged fixed moments of J(b),J(b'),J(b-b'). This is exactly the R67 argument, unchanged by m. On the actual q dyad, the genuine fixed 2m-th prime moment of G is

    sum_{q~Q, q true prime} |G(q)|^(2m) << Q L^(m-1),

since log Q is between a fixed positive multiple of L and O(L). Cauchy--Schwarz in these actual q gives

    sum |G(q)|^m f_{d,B}(q)
      << Q L^((m-1)/2) (sqrt B/L+B/L^(3/2)).

Now divide by the entire actual AP count (1), which is comparable to Q B/L since d/phi(d) is bounded. The normalized dyad cost is at most

    C L^((m-1)/2) (B^(-1/2)+L^(-1/2)).

Sum over the actual B dyads: sum B^(-1/2)=O(1), and there are O(L) dyads for the second term. This costs O(L^(m/2)). It includes all high literal prime factors and uses no independence in their selected prime correlations. The L^m triangle inequality combines this bound with Sections 1 and 2, proving (2).

## 4. What this permits / what remains

All constants here may depend on the fixed moment order, the fixed slack from theta to 1/2, and the observable. They are uniform over d, including products of many genuine rare labels within that range, and over the actual cofactor intervals in the specified dyad. For example an already supplied negative total source deficit much larger than sqrt L is preserved on a 1-O_m(T^-m) fraction of each actual prime progression when it exceeds T sqrt L; summing these relative individual bounds across any label family is legitimate. This strengthens the rare-source residual control of R67 at every fixed inverse-power-of-T precision.

It does not supply a negative cofactor tail: the conditional mean might itself be positive of Gaussian scale, and an upper bound of all fixed moments does not identify a centered limiting conditional law or a rare one-sided probability. It also gives no uniformity in growing m, does not cross the fixed half-power progression level, and cannot account for the unselected near-full log mass in the R67 construction by assuming the residual was drawn from the unconditional rare cohort. Independent fixed-proportion low-history supply and the true neighboring-prime comparison remain open.
