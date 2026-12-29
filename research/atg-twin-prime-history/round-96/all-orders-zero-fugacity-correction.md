# All-orders real correction at the actual zero-fugacity boundary

Independent auditor contribution, integrated by the lead. Use the genuine pair measures F_j, M_j, c(q), C_j, v=log X, H=log v and F_z=sum_{j>=0} z^j F_j of R93–95. Set

    U_j(v)=sum_{q<=exp v} c(q) F_j(q)(1-q exp(-v)),
    A_j(v)=sum_{q<=exp v} c(q) F_j(q) q exp(-v).

Then U'_j=A_j a.e. Likewise U_z=sum_j z^j U_j and A_z=sum_j z^j A_j at each finite v. Let W_z=sum_{t in E} c(t)(log t)^(-z) delta_pair(t). The coefficients c(q)=q log q/(q-1)^2 and all E refer to the true actual terminal set. We prove for each separately fixed n>=0 finite signed measures d_1,...,d_n, independent of z, such that

    ||rho_z/z - W_z - sum_{r=1}^n z^r d_r||_1
                                      <<_n z^(n+1)    (z decreasing to 0).       (1)

W_z itself need not converge at z=0. This is an all-orders **real asymptotic Taylor correction**, not a claim of convergence of a power series, complex continuation, or terminal positivity.

## 1. Finite-clock residuals and uniform moving pressure size

For each fixed k>=1 put R_k=A_k-U_{k-1}/v. R93's exact L M_k=C_{k-1}+O(H^-K) for every K implies

    ||R_k(v)|| <<_{k,K} H^-K/v.                          (2)

Indeed A_k is a geometric dyad-weighted average of the actual M_k(v-j log2), with weights 2^-j and relative O(1/v) normalization error for dyad logheight>=v/2, exponentially small remaining tail. C_{k-1}(v) increments by O((1+H)^(k-1)/v) in one numerical dyad by the previous fixed-clock bound; the expected j under 2^-j is finite. Replacing C_{k-1}(v-j log2)/(v-j log2) by C_{k-1}(v)/v costs O(H^O(k)/v²). Finally C_{k-1}-U_{k-1}=A_{k-1}=O(H^(k-1)/v). Thus (2) and all moments integral H^s ||R_k(v)||dv for fixed s are finite, using K>s+1. At each finite v the exact generating residual is

    R(z,v)=A_z-A_0-z U_z/v=sum_{k>=1}z^k R_k(v).

R94's scalar Gronwall estimate (9) may be stopped at any finite v. Its initial value and source integrated to v are O(1+H) uniformly for 0<z<=1/2 by the true twin upper C_0(v)<<1+H. The relative coefficient has integrated size O(z), and the additive integrated error is O(z) on its parameter order A,D,J. Hence

    ||v^-z U_z(v)|| << 1+H                               (3)

uniformly in this range. R94's local estimate then gives m_z(v)<<v^(z-1)(1+H), since z^(J+1) H^D exp(-zH)<<1 for J>D. In particular integration of the relative error is bounded absolutely by O(z integral H^(1-A)dH)=O(z) when A>2. The R94 asymptotic absolute correction of n=0 in (1) follows even when W_z diverges; note that this improves the relative O(z||W_z||) bound independently.

## 2. Uniform finite expansion by cutting at a growing but controlled log-height

Fix n, choose a fixed 0<delta<1, and set H_c=z^-delta, v_c=exp H_c. Use R94 (9) with (3). The error after integrating (v^-z U_z)'=v^-z(A_0+R(z,v)) from v_c to infinity is bounded, apart from its exact source,

    O(z H_c^(2-A)+z^(J-D)+z H_c^C/v_c).

The first term is the integrated relative coefficient using (3), the second is the entire integrated crude-end tail from R94, and the last is its exponentially decaying smoothing/additive high-lower-order end. This estimate follows with A fixed after n,delta, its cofactor cutoff D fixed after A, and then fixed J>D+n+2. Make A large enough for z H_c^(2-A)=O(z^(n+1)). No clock truncation order varies with z.

The exact source from v_c to infinity, integral v^-z A_0(v)dv, differs from W_z minus the source truncated to t<=exp(v_c) by O(v_c^-1) in l1. To verify this, the roots t<=exp(v_c) contribute after-cut mass <=v_c^-z A_0(v_c), which is O(1/v_c) from Brun [actual endpoint dyad density O(X/(log X)^2) and weighted geometric sum]. For t>exp(v_c), the integrated contribution of each root equals c(t) integral_0^infty exp(-s)(log t+s)^-z ds, differing from c(t)(log t)^-z by O(z c(t)/log t). The weighted true terminal tail sum_{t>exp(v_c)} c(t)/log t is O(1/v_c), again by the true twin upper. Thus

    rho_z/z-W_z = v_c^-z U_z(v_c)-W_z(v_c)
                                            +O_l1,n(z^(n+1)).             (4)

Here W_z(v_c)=sum_{t<=exp(v_c),t in E} c(t)(log t)^-z delta_pair(t). Neither finite truncation silently inserts unobserved terminal roots.

At the cutoff take z'=1/H_c, larger than z for z sufficiently small. By (3), U_{z'}(v_c)<<H_c. Positivity of the true polynomial coefficients gives a uniform Taylor truncation error after degree R:

    ||U_z(v_c)-sum_{j=0}^R z^j U_j(v_c)||
               <= (z/z')^(R+1) ||U_{z'}(v_c)||
               << H_c z^((1-delta)(R+1)).               (5)

The actual W_z(v_c) Taylor remainder is bounded the same way by S(H_c)<<H_c and the fact that z H_c=z^(1-delta) is small. Multiplying U_z by exp(-z H_c) retains the total remainder of this order: each fixed U_j(v_c)<<H_c^(j+1) by the genuine R93 fixed-clock bounds, and for the finite degree-j terms the remaining exponential Taylor factors cost H_c^{R+1-j} z^{R+1-j}. Choose a sufficiently large fixed R so the exponent in (5) is at least n+1. Thus all expansions are finite, with a genuine positive generating-series tail bound; there is no exchange of an infinite polynomial series with the limit z->0.

## 3. Cancellation of the high terminal intensity in each Taylor coefficient

The coefficient of z^r in the finite-cutoff expression on the right of (4), for 0<=r<=R, is

    b_r(v_c)=sum_{j=0}^r (-H_c)^(r-j)/(r-j)! U_j(v_c)
             -sum_{h_t<=H_c} c(t)(-h_t)^r/r! delta_pair(t),
    h_t=loglog t.

Use R93's fixed-clock expansion: writing Q_j(H)=exp(H) M_j(exp H), S(H)=C_0(exp H), I integration from its fixed H0, there are fixed finite signed pair measures a_m with

    U_j(v)=Q_{j+1}(H)+O_l1(H^-K),
    Q_{j+1}(H)=I^j S(H)
       +sum_{m=2}^{j+1} a_m (H-H0)^(j+1-m)/(j+1-m)!
       +O_l1(H^-K)

for every fixed j,K. The first equality follows from exact R93 readout and A_j=O(H^j/v); all coefficients and orders used here are fixed. The case j=0 has Q_1=S+O(H^-K).

For t entering at h_t>=H0, its contribution to I^j S is exactly c(t)(H-h_t)^j/j! after entrance. Thus its contribution to the sum over j in b_r is

    c(t) sum_{j=0}^r (-H)^(r-j)(H-h_t)^j/((r-j)!j!)
                    =c(t)(-h_t)^r/r!,

which cancels its actual W_z coefficient exactly. For earlier t use H0 instead of h_t in this binomial calculation. The sum of the fixed polynomial corrections has the same exact binomial reduction. Consequently the real coefficient limit is

    b_r = sum_{h_t<H0} c(t) [(-H0)^r-(-h_t)^r]/r! delta_pair(t)
              +sum_{m=2}^{r+1} a_m (-H0)^(r+1-m)/(r+1-m)!,

with b_0=0 and b_r(v_c)=b_r+O_l1(H_c^-K) for every fixed K. There are only finitely many genuine t below H0; the coefficients are finite signed measures. Choose K after R,n,delta so every finite coefficient error contributes O(z^(n+1)), and discard the constant coefficient terms of powers r>n at that order. Equation (4) proves (1) with d_r=b_r. This cancellation uses the actual R93 fixed-clock integral polynomials of an arbitrary terminal intensity S, not an asymptotic density or the hypothesis that its full reciprocal sum is finite.

One may also express the coefficient through the integrable residuals (2) and the source Taylor error: integrate the exact (v^-z U_z)' identity, expand fixed R_k in the integrals with their convergent log-coordinate moments, and expand the true source correction against W_z. For a large terminal t the latter Taylor coefficient is c(t)(-1)^r/r! times
   integral_0^infty exp(-s) log(log t+s)^r ds - (loglog t)^r.
Its bound O_r(c(t)(1+loglog t)^(r-1)/log t) is summable by the true twin upper; the remainder gets the same source-difference saving by the mean-value theorem, not two separately divergent moments. The finite-cutoff proof above avoids a joint infinite-clock expansion and identifies all these constants by uniqueness of the finite real asymptotic coefficients.

This result separates the true terminal Abel input W_z from all regular real correction orders in the lifetime pressure. Even knowing every such order does not establish a positive limiting terminal intensity; in finite or sparse summable palettes rho_z may still tend to zero. Nothing here proves genuine new terminal supply, a convergent complex pressure at z=0, or either original conjecture.
