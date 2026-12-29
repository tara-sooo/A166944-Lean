# An independent prime-translation average on a genuinely different rough row

This note records the independent auditor's two-part argument, transcribed by the incoming lead. It changes the rough proxy; it does **not** extend the estimate on the old row just by renaming its cutoff. The comparison is for common profiles and an independent translation, not for arbitrary shift-specific residue conditions. The base proofs used below are R99 (actual products of large primes, repetitions included), R101 ("Genuine full-profile correlation averaged over independent prime translations", sections 2--4, SHA256 ec73d77b8f452a4f16d491347620877fae87dd58ea1c94e6f019d3d526de41fd), and its R52 local Fourier-to-Mellin estimate. Dirichlet GRH is an external input.

## New row and conclusion

Write L=log x, H=log L, ell=L^beta (rounding harmless), and fix
max(beta,1/2)<kappa<b<w<1. Take W_*=exp(L^w), Delta=exp(-L^b), U=x^(u+o(1)), V=x^(v+o(1)), X comparable to U V with fixed u,v>0. Use complete log cells of width comparable to Delta covering [U,2U]; choose complete neighboring cells at edges before restricting the row. In a cell I write B_I for the number of actual primes divided by the number of actual W_*-rough integers. Put alpha=1_prime-B_I 1_{P^->W_*}. Let F(n)=Psi(n/X) sum_{mh=n} alpha(m) C(h), with the same actual common complete residual profile and fixed smooth cutoffs as R101, and |C(h)|<=exp(O(ell H^2)) L^C tau(h)^C. The other common physical sequence G has squared norm <= X exp(O(ell H^2)) L^C. Both are fixed before the shift prime is chosen.

For Q=x^delta with 0<delta<log X/L and a fixed margin, actual primes q in (Q,2Q] with normalized positive reciprocal weights w_q, and nonzero j with log(2+|j|)=o(L^kappa) and all prime factors <=W_*, the normalized pairing

  |X^(-1) sum_q w_q sum_n conjugate(F(n)) G(n+jq)| <= exp(-c L^kappa)

for some c>0 and all sufficiently large x. All compared positions and factors have the ranges assumed in the cited local estimate. No assertion of an original extraction or positivity for this modified proxy is made.

## Actual cell density

Put a=L^w and g(s)=1_{s>=a}/s. On the row define f(s)=sum_{k>=1} g^{*k}(s)/k!; only k<=K=O(L^(1-w)) enter and one may truncate g above log(3U). Uniformly for any interval I in the row (and comparable complete boundary cells),

  # {m in I : P^-(m)>W_*} = integral_I f(log t) dt + O(U exp(-c L^w)).

Here is an actual counting argument. Count ordered products of k primes with weight 1/k!. Each squarefree product is counted once. An integer divisible by the square of a prime >W_* has total coefficient at most one; their total number is O(U/W_*+sqrt(U)). In the prime sums replace one coordinate at a time by its continuous measure dt/log t. Given the other product A, if there is any allowable factor then A<=3U/W_*. The available section is a possibly cut interval in [W_*,3U/A]. The GRH prime-count error is O(sqrt(U/A)L^C)<=O(U L^C/(A sqrt(W_*))). Reciprocal masses of each remaining actual or continuous coordinate are O(H); summing k(CH)^(k-1)/k! costs at most a power of L. The strict versus closed endpoint at W_* satisfies the same error estimate. For the continuous product put t_i=exp(s_i): integrating out the sum of logarithms gives f(log t) dt. This proves the count.

On this row f(s)>=1/s. It and its Lipschitz constant on the row are bounded by L^C: the k=1 summand is smooth away from a and the upper truncation, while g has sup norm <=1/a, total variation O(1/a) and L1 norm O(H); differentiating the convolutions with k>=2 gives a bounded function with sup norm controlled by the variation, the sup norm, and k-2 L1 norms. Thus B_I equals the smooth ratio b_0(m)=1/[(log m) f(log m)] with uniform error O(exp(-c L^b)); both the GRH cell-count error and the rough-count error divided by the cell length are smaller than this. The ratio is bounded and of polynomial-in-L variation on the row. Replacing the true B_I by b_0 in F costs at most sqrt(X) exp(-c L^b) in l2, by the fixed divisor moment bound and the moving magnitude budget. Exact cell centering for the original row, polynomial bounds for cut cells of length O(U Delta), and this replacement show that the signed normalized row sum over any subinterval is O(exp(-c L^b)); weighted partial summation gives |A(t)|<=exp(-c L^b)(1+|t|), with reciprocal Mellin normalization A(t)=sum alpha_*(m)m^(-1+it) for the smoothly replaced row.

## True character sums and time split

Use the finite ordered-product/partition expansion of R99 on this W_*-rough support, now with K=O(L^(1-w)). Repetitions remain in the exact expansion. Merged prime blocks of exponent >=2 are absolutely bounded by L^C on Re(s)>=1/2+1/L. For the multiplicity-one prime block use the GRH twisted prime estimate as in R99/R101. The absolute partition sum cancelling the factorial and the remaining log/dyad costs are exp(O(K H)); the possible expanded support is exp(O(K L)), well below the half-integer Perron truncation exp(L^2). Hence nonprincipal characters of the small W_*-smooth moduli used below give the reciprocal bound U^(-1/2)exp(O(KH)), uniformly at the polynomial Mellin heights used. Partial summation is legitimate for b_0 because its variation is a fixed log power.

For the principal character the real prime integral can resonate with the time t. As in R101 section 2 bend the finite-product contour to

  sigma(v)=max(1/2+1/L,1+1/L-log(1+|v-t|)/log(2U)).

Each simple prime block along this curve is bounded by L^C; the contour length element is O(dv) and U^sigma <= C(sqrt(U)+U/(1+|v-t|)). The integral with (1+|v|)^(-1) gives the decaying term up to log factors. R99's fixed endpoint truncation and R101's horizontal estimates apply since K only decreased. Thus |A(t)|<=exp(O(KH))(U^(-1/2)+(1+|t|)^(-1)). For |t|<=T_1=exp(C_1 L^kappa) the previous centering estimate has squared integral exp(-c L^b). Beyond T_1 the squared integral of the decaying term is exp(-C_1 L^kappa+O(KH)); the U^(-1) term is paid by the actual remaining coefficient polynomial's mean value, not by taking a pointwise integral to arbitrarily large time. Here K H=o(L^kappa) since 1-w<1/2. C_1 may be made a sufficiently large fixed constant.

## From the common-row estimate to the independent shifts

For small W_*-smooth d=x^o(1), the all-additive-centers local energy at width 1/B_0 from R52/R101 section 3, normalized by X, is bounded by

  exp(O(KH+ell H^2)) L^C [ d/B_0+d/U+d(B_0/X)^2 ]
       + exp(-c L^b) + exp(-C_1 L^kappa+o(L^kappa)).

This is first applied to the smoothly replaced row: in each gcd sector the true residual mean value pays the U^(-1) term above; normalized character orthogonality leaves only one principal character per gcd sector, with a summed fixed divisor-log cost. Do not multiply the principal exception by d. The difference from the original F has its global l2 norm as above and can be paid once after forming the union.

For the prime-shift multiplier, Dirichlet approximation to j theta gives a reduced a/r with r<=sqrt(Q), |j theta-a/r|<=C/(r sqrt(Q)). The exact reduced-unit Fourier expansion and GRH give the R101 bound L^C[1/phi(r)+sqrt(r/Q)+r^(-1/2)]. For r>exp(L^kappa) this saves exp(-c L^kappa). The other arcs lie in the union of at most exp(L^kappa) denominator families with d=|j|r and B_0 comparable to d sqrt(Q). These d have no prime factor >W_*, and are subpower. All terms in brackets have fixed-power margins. The principal exceptions survive the union since b>kappa and C_1 can be taken large. On the union use the preceding Fourier energy and Cauchy; outside it use the multiplier saving and the two global l2 bounds. The moving budget is absorbed because beta<kappa. This proves the asserted common-profile estimate.

In particular this does not prove the same exponent for the original W=exp(sqrt L) row, justify full extraction with the new cutoff, or treat the q-dependent higher residue phase of the actual polynomial pin. It gives neither a twin-prime lower bound nor a result about all ordinary Collatz starts. This is a paper argument, not a new Lean artifact.
