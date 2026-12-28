# Arithmetic derivative on the true adjacent prime inputs: exact prices and capped scaled cost

Pure arithmetic / ATG reading on actual p and m=p+2. Keep the dyad X<p<=2X, p prime in the lower sign class 5 mod 6 (or all primes if desired). Write L=log X, H=log L, N for the number of selected primes, and tau for the genuine twin count in the same sample. Set z=sqrt X,
```
d(m)=partial m=m sum_{q prime} v_q(m)/q,
A(m)=d(m)/m,
g_z(m)=exp(-z A(m)).
```
The only analytic input is the actual unnormalized composite-side upper bound O(X/L^3) for sum g_{sqrt X}(p+2), established in Round 24, derivative-subpower-and-critical-window.md, §2. No lower for that sum is presumed.

## 1. A shared arithmetic-derivative carrier

The derivative is the ordinary arithmetic derivative, partial q=1 on primes and the product rule. In the fixed dual-number matrix algebra with E=e_12 and E^2=0,
```
J(m)=m I+d(m) E = prod_q (q I+E)^(v_q(m)),
J(m)/m=I+A(m) E.
```
Thus the sum of reciprocal prime factors with multiplicities is exactly the additive shear of the same genuine multiplicative history. No accepted prime-pair label is inserted. On the actual prime p, d(p)=1. In particular the normalized adjacent shear difference is A(p+2)-1/p, and the filter is the ordinary exponential of the actual normalized shear, not an extra arithmetic hypothesis.

For a composite m, take two of its prime factors including multiplicity. Their product is <=m, so A(m)>=2/sqrt(m) by the arithmetic-geometric mean. Consequently z A(m)>=sqrt(2)-o(1) throughout the dyad for composite m, while on a true shifted prime z A(m)=z/m=o(1). This elementary gap will give a precise bounded-cap comparison below.

## 2. Exact Gauss price, and a common single-variable version

Use the official pinned [*Simultaneous adelic comparison and arithmetic tensor geometry*, December 14, 2026, Proposition A4 (Gauss extension)](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex#L1045-L1118). It allows real Gauss weights on a **finite** set of formal variables, for a geometric or local functional, with all coefficient valuations and tensor powers accounted for. For each fixed X introduce the variables U_q for primes q<=2X+2, and the one physical two-site labelled tensor at distance 1
```
T_X(U)=sum_{p in actual prime sample} prod_q U_q^(v_q(p+2)) e_p tensor e_p.
```
Give U_q weight z/q in the valuation of the Gauss extension at a fixed finite place. Its coefficients are unit monomials, so the scalar and exact diagonal direct-sum rules give
```
exp P_t(T_X) = sum_p exp(-z sum_q v_q(p+2)/q) = sum_p g_z(p+2).
```
This is an exact admissible weighted price for each fixed X. It is not an identification of a sum of different finite-place valuations of a single rational scalar with a valuation. At a different finite place with the same formal weights the price is identical; in particular the weighted geometric value H_t is the **same** value.

One can do with just one formal variable for the same sufficient lower-bound problem. As d(m) is an actual nonnegative integer, define
```
V_X(U)=sum_p U^(d(p+2)) e_p tensor e_p,
t(U)=1/sqrt X.
```
Then exp P_t(V_X)=sum_p exp(-d(p+2)/sqrt X). Since m>=X, this weight is <=g_z(m); on prime m it is exp(-1/sqrt X)=1+o(1). The same actual composite-side upper bound thus gives
```
exp P_t(V_X)=tau+O(X/L^3),
```
where the small twin-weight error is absorbed using the ordinary twin upper bound. This version retains the same derivative from J(m), no individual prime variable needed, but does not assert equality to the original g_z weight. Here too H_t=P_t on the diagonal.

## 3. A fixed finite place and low scaled-height integer carrier

For a prescribed small positive temperature lambda choose the exact integers
```
a_m=ceil(z A(m)/(lambda log 2)),
K=ceil(h/(lambda log 2)),
c_m=2^(min(a_m,K)),
R_X=sum_p c_(p+2) e_p tensor e_p.
```
There is one common integer tensor and one fixed finite place 2, no label selection by primality. The ceiling and cap are deterministic functions of the actual derivative shear. Its exact local price is
```
S_X(h,lambda):=exp P_{2,lambda}(R_X)
  =sum_p 2^(-lambda min(a_(p+2),K)).
```
Before capping, the rounded weight w_m=2^(-lambda a_m) satisfies exp(-lambda log 2)g_z(m)<=w_m<=g_z(m). Capping increases each weight by at most the floor weight b_0=2^(-lambda K)<=exp(-h). It follows at h=2H+C, C fixed, and lambda=1/L^2 that
```
S_X(h,lambda)=tau+O_C(X/L^3).
```
Indeed the genuine composite-side sum is bounded by its supplied g_z estimate plus Nb_0; the true prime weights are 2^(-lambda)=1+o(1) for sufficiently large X, with their error negligible by the ordinary upper twin sieve.

Crucially the scaled archimedean norm cost is small. In the common two-site format,
```
log ||R_X||_F <= (1/2) log N + K log 2,
lambda log ||R_X||_F <= h+O(1/L)
```
at lambda=1/L^2. Thus the cost is O(log log X), not the potentially much larger raw scale of the derivative penalty. All other finite places see unit integer coefficients. However the direct global comparison gives only
```
S_X(h,lambda) >= N exp(-h-O(1/L)),
```
which is exactly the cap baseline scale N b_0 (and the pointwise floor already gives S_X>=N b_0). It is not a strict extra positive mass at the required scale.

The precise positive excess over that baseline is
```
S_X(h,lambda)-N b_0 =sum_p (w_(p+2)-b_0)_+ .
```
Its composite-side upper bound is the original O(X/L^3), without any cap error, for every h>0.

There is an even sharper bounded-cap test, as opposed to a large logarithmic threshold: take a fixed 0<h<1 and the same lambda=1/L^2. The derivative gap of §1 implies every composite row is exactly at the floor b_0 for all sufficiently large X. True prime shifts have a_m=1, so exactly
```
S_X-N b_0 = (2^(-lambda)-b_0) tau.
```
This is a zero-contamination positive score on the original rows. The scaled cost is bounded, but if there are no twins in the dyad the entire tensor is 2^K times the unweighted diagonal. The generic upper comparison is then saturated up to the disappearing Frobenius population term. An independent strict positive excess, however small, is still what would be required on arbitrarily large dyads.

## 4. Explicit deformation cost, not a free change of places

The same source's [A5, Definition of deformation budget and Theorem of Newton cuts](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex#L1220-L1420) uses the *same* weights on the original variables at each place. Consider the one proposed alternative of starting from the unweighted constant tensor T_0 (all row coefficients 1), with C=H(T_0)=log N, and regarding T_X(U) of §2 as a deformation specializing U=1. At one chosen place add weights w_q=z/q in one state of mass mu>0. Its weighted geometric value is C_i=log sum g_z(p+2). The required finite-place Gauss radii obey rho>=(mu/lambda)w. Every nonzero monomial coefficient has maximum norm one at that place; hence the norm budget M must obey
```
M >= max_p rho dot v(p+2)
  >= (mu/lambda) max_p z A(p+2).
```
The actual contribution G_v=lambda M+mu(C_i-C) is therefore at least
```
mu [ max_p z A(p+2) + log((1/N)sum_p g_z(p+2)) ] >= 0.
```
The last inequality is just the minimum row-weight bound. The corresponding circle constraint at infinity also includes the same maximal weighted monomial size. In the single-variable realization replace z A(m) by d(m)/sqrt X, giving the identical calculation. For a capped row monomial price replace the maximum by the cap. Thus this *specific* deformation does not generate a negative budget from the derivative weight for free. A common monomial factor also shifts H_t and P_t identically; no positive comparison follows solely from a gap in the degrees of V_X(U).

## 5. A difference-two joint matrix, and its exact pole compensation

An actual prime p has d(p)=1. Preserve that value, the original p and m=p+2, and the true derivative d_m=d(m) using one common formal U:
```
M_p(U) = [ p    U        ]
         [ m    U^d_m    ].
det M_p(U)=p U^d_m - m U,      det M_p(1)=-2.
```
This is an actual difference-two relation in every physical row, not two selected unrelated inputs. For the two-site format take Gauss valuation t=1/sqrt X on U and ordinary common finite-place scale lambda=1/L. Over trivial coefficient valuation the Smith valuations are (0,t), whether d_m=1 or d_m>1, hence the weighted generic price is C=log(1+exp(-t)).

At a finite prime q, the gcd contribution of p and m is a unit, since both are odd and gcd(p,m)=1. When d_m>1 the two determinant monomials have distinct exponents, so their Gauss minimum is exact, with Smith valuations
```
(0, t + min((d_m-1)t+lambda v_q(p)log q, lambda v_q(m)log q)).
```
For q|m the additional minimum is exactly c_q=lambda v_q(m)log q for large X: d_m>=2sqrt m makes (d_m-1)t>=2-o(1), whereas c_q<=lambda log m=1+o(1). For other q it is zero. At a genuine twin d_m=1 instead, the only extra valuation comes from q=2 in the determinant -2U. Hence on a composite row the local positive total deficit of the actual matrix is
```
sum_{q|m} F_t(c_q),
F_t(c)=log(1+exp(-t))-log(1+exp(-t-c)).
```
The function F_t is increasing and concave, with F_t(0)=0, so this positive amount is at least F_t(lambda log m), and at most lambda log m/(1+exp(t)). It is a genuine distinction between the two inputs, but the unnormalized archimedean scaled cost is of constant order one.

To lower that apparent archimedean cost, divide the first column by p. The new real coefficients are (1,m/p) in that column and hence uniformly bounded; the resulting determinant is U^d_m-(m/p)U, still tiny at U=1. But now the private denominator place p has Smith valuations (-a,t), a=lambda log p. Its negative deficit has magnitude
```
log(exp(a)+exp(-t))-log(1+exp(-t))
   >= a/(1+exp(-t)).
```
The last lower bound follows by integrating its increasing derivative from zero, and the actual negative contribution is even larger at a near 1. At primes dividing m the former positive deficit is unchanged. For large X it is dominated by the private p pole: the positive sum is at most lambda log m/(1+exp(t)), and log(m/p)=O(1/X); the negative pole has the larger denominator factor and an additional strict convexity margin. Thus this particular two-legged comparison does not convert the exact small specialization determinant into a positive net surplus. The explicit pole is paid on the same physical matrix; it cannot be omitted by archimedean normalization.

**Status.** Exact Gauss price for the original filter, the single-variable version of the same sufficient criterion, the low-scaled-cost capped integer price and the actual A5 budget are established. The positive bounded-cap excess is precisely the twin count times a fixed asymptotic factor. The difference-two joint matrix has exact local discrimination but also an exact compensating denominator cost. The crucial independent lower on the common excess, or a genuinely new comparison providing one, is not established.
