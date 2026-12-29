# Round 90: actual terminal-clock complex pressure and the early-arrival large-deviation range

The R88 full actual prime-history lifetime CLT applies on its typical width sqrt(loglog X). This note strengthens it to an exact asymptotic generating function over an open complex domain and to inverse-logarithmic rare early-arrival probabilities. The proof uses the R86 uniform bounded one-step comparison (external Hughes Thm3 as previously stated), the R88 actual annealed joint terminal law, and a positive-moment continuation argument. No extension to z=0 is presumed: that point would detect the original true terminal density.

## 1. The actual generating function and its Volterra equation

Use the actual log-share Markov P on primes>3, terminal set E symmetric in genuine pairs, and first terminal time tau as in R88. Each true root p has finite maximum actual literal depth O(log p). Let C be the countable set of actual terminal pairs. For |z|<=1 and any complex bounded pair test phi, |phi|<=1, define

    f_{z,phi}(p)=E_p[z^tau phi(C_hit)].

At zero time use z^0=1, also when z=0. This is a finite polynomial in z at each actual root. Its exact recurrence is

    f_{z,phi}= z P f_{z,phi}
                   +(1-z)1_E phi(pair).                 (1)

On a nonterminal the first step costs z and then the real path continues; on a terminal pair f=phi and P f=phi. We always have |f|<=1 on the unit disk, including arbitrary moving z and arbitrary tests.

Let L=log X; write

    M_X(z,phi)=E_{p uniform actual primes (X,2X]} f_{z,phi}(p),
    B(v)=sum_{5<=q<=exp v} f_{z,phi}(q) log q/q.

The external R86 bounded one-step comparison gives

    M_X(z,phi)=z B(L)/L+O_c(L^-c)                         (2)

for any fixed 0<c<1/2, uniformly in all the above z,phi. The extra terminal root contribution in (1) is O(1/L) uniformly, by the classical true-twin upper bound and |1-z|<=2. The paper comparison extends to complex tests by their real/imaginary parts. The argument is independent of whether infinitely many terminal pairs actually exist.

Sum (2) with log weights on geometric dyads and then partially sum. As in R86, B changes by O(j+1) across log-height differences j, and B(v)=O(v). With v0 fixed and J(v)=integral_{v0}^v B(u)du/u this yields

    B(v)=z J(v)+O_c(v^(1-c)),
    (J(v)/v^z)'=O_c(v^(-Re z-c)).                        (3)

These are genuine cumulative sums; the derivative holds a.e. for the absolutely continuous J, with v^z=exp(z log v). The bounded endpoint term from partial summation is absorbed in the stated error.

If Re z>1-c, the last error is integrable to infinity. Therefore for such z,

    J(v)= A(z,phi) v^z + O_{c,z}(v^(1-c)),
    M_X(z,phi)= C(z,phi) L^(z-1)+O_{c,z}(L^-c),
    C(z,phi)=z^2 A(z,phi).                              (4)

The estimates are uniform in phi and locally uniform over z with |z|<=1, Re z>1-c, with constants bounded when Re z+c-1 is bounded below. This yields the desired asymptotic on the entire complex domain

    Omega={|z|<1, Re z>1/2}.

More precisely the finite complex measures on actual terminal pairs

    rho_{z,X}(A)= L^(1-z) E_{mu_X,P}[z^tau 1_{C_hit in A}]

converge in total variation to a finite complex measure rho_z on C, locally uniformly on Omega with rate O(L^(1-Re z-c)) for any chosen c<1/2 with Re z+c>1. Indeed (3)-(4) show that the linear functionals on all bounded pair tests are uniformly Cauchy; the finite measures are elements of l1(C), which is complete. For each X they are holomorphic l1-valued functions of z (the union of possible terminal labels over the finite source interval and its finite actual paths is finite). Local uniform limits give holomorphic rho_z on Omega. No normalization to a pointwise nonnegative law is made for non-real z. At z=1 the same comparison agrees with R86's invariant pair probability nu; uniform convergence on compact portions with |z|<=1 and Re z bounded above 1/2 also makes rho_z->nu as z->1 within that region.

## 2. Positivity by continuation, down to every real z>1/2

For real z in (1-c,1), rho_z is nonnegative but its total or an individual target mass might a priori be zero. We now prove

    rho_z(A)>0 whenever nu(A)>0, for every z in (1/2,1).  (5)

Fix c<1/2 for which z>1-c, and A with nu(A)>0. Begin at z0 sufficiently close to 1 that -log z0<c. The actual joint CLT of R88 gives, for any fixed epsilon>0, a proportion bounded below on the event C_hit in A and tau<=(1+epsilon)log L. Hence

    E_{mu_X,P}[z0^tau 1_A] >> L^((1+epsilon)log z0).

Choose epsilon small so the exponent exceeds -c. If rho_{z0}(A)=0, (4) would bound the same moment by O(L^-c), a contradiction. This supplies a genuinely positive coefficient at z0, not a presumed positive density of terminal roots.

Now suppose rho_w(A)>0 at some w in (1-c,1). For z'<w put gamma=log z'/log w>1. The real nonnegative random variable Y=w^tau 1_A obeys Y^gamma=(z')^tau 1_A, so Jensen over the actual joint root and path law yields

    E (z')^tau 1_A >= (E w^tau 1_A)^gamma
                                >> L^(-gamma(1-w)).

If z'>w^(c/(1-w)), then gamma(1-w)<c. Thus (4) forces rho_{z'}(A)>0 as well. The function F(w)=w^(c/(1-w)) is increasing on (0,1) (differentiate log w/(1-w)); it fixes 1-c and satisfies 1-c<F(w)<w on (1-c,1). Starting from z0, choose z_{i+1}=(z_i+F(z_i))/2. This strictly decreasing sequence tends to 1-c, since a limit <1 in that interval can be fixed by F only at 1-c. Each step is justified by Jensen and (4). Any desired z>1-c either lies above z0 (monotonicity of the unnormalized moments and the same strict exponent comparison) or lies between two successive values, where the same Jensen argument applies. In the case z>=z0, positivity follows also directly from the initial CLT argument since -log z<=-log z0<c. Finally c can be chosen for each fixed z>1/2. This proves (5) without a new lower theorem on rare primitive prime pairs.

In particular with A=C, where nu(C)=1,

    E_{mu_X,P} z^tau ~ rho_z(C) L^(z-1),  rho_z(C)>0
                          for every fixed 1/2<z<1.     (6)

For real z, the distribution of the terminal pair under the actual positive lifetime tilt z^tau converges in TV to rho_z/rho_z(C). It need not equal nu; we have not computed the constants or claimed tilted independence from the un-tilted terminal law. The support includes every pair with positive nu, and the earlier true terminal law gives positive nu for each existing pair. Positivity of these coefficients is fully compatible with a finite actual terminal palette.

## 3. An exact rate for atypically early actual hitting times

Write H=log L as before. Let A be any fixed actual terminal subset of positive nu-mass. For every fixed gamma in (1/2,1) we claim

    lim_{X->infinity} (1/H) log Pr_{mu_X,P}(tau<=gamma H, C_hit in A)
                      = - I(gamma),
    I(gamma)=1-gamma+gamma log gamma.                  (7)

Indeed for s in (-log 2,0), (4)-(5) give

    lim (1/H) log E[e^(s tau)1_A] = e^s-1 = kappa(s),

a true lifetime generating function, not the reference Poisson path law. The exponential Markov upper with s=log gamma is kappa(s)-s gamma=-I(gamma).

For a lower argument choose gamma_0 strictly between 1/2 and gamma, s=log gamma_0, and use the probability tilted by e^(s tau)1_A on the actual joint root/path distribution, normalized by that positive moment. For small t>0 with s±t still in the proven interval, exponential Markov under the tilted law yields exponentially small probabilities of tau/H>=gamma_0+epsilon and <=gamma_0-epsilon. For instance the first has upper log exponent kappa(s+t)-kappa(s)-t(gamma_0+epsilon)<0 for sufficiently small fixed t, by kappa'(s)=gamma_0; the other is identical with negative t. Thus this tilted probability concentrates on any fixed interval around gamma_0. Choose epsilon so that the interval lies below gamma. Returning to the actual unweighted measure, on this interval e^(-s tau)>=exp(-s (gamma_0-epsilon)H), giving lower log exponent kappa(s)-s(gamma_0-epsilon). Let epsilon decrease to zero and gamma_0 increase to gamma. This matches the upper and proves (7). This elementary tilt proof avoids any assertion of a joint-path Poisson approximation.

In particular for A the full pair set, the proportion of genuine prime-root paths arriving by gamma loglog X is L^(-I(gamma)+o(1)), an inverse-logarithmic rare-event law with the exact exponent. The same holds with a prescribed positive-stationary-mass terminal subset A. Combined with the actual R88 joint CLT it describes both central and substantial early-deviation regimes for true literal descent. No conclusion about other extremely early times is inferred.

## 4. The explicit half-plane precision barrier and the twin-prime target

The proof reaches Re z>1/2 because the true arbitrary bounded comparison is currently O(L^-c) for every c<1/2. The integrability in (3) requires Re z+c>1. Neither a formal analytic continuation of rho_z across Re z=1/2 nor an extrapolation of (7) to gamma=0 is licensed by this calculation. For z=0,

    M_X(0,1)=Pr_{mu_X}(root is a genuine terminal).

This is exactly the original true endpoint density. It is zero eventually under finite twins and its natural infinite-population scale is O(1/L) by the classical upper sieve. The generating-function normalization L^(1-z) at z=0 is then precisely the natural-scale twin test, but (4) does **not** apply there. The positivity in (5) is an induction in the proven integrable domain, not a nonzero lower at its inaccessible endpoint. To extend the same Volterra mechanism to every Re z>0 would require a uniform one-step accuracy L^-1+epsilon (or a replacement boundary estimate) on these actual lifetime tests, not just the existing square-root-scale comparison; even that would leave a boundary nonvanishing question at zero.

Thus the new true early-arrival large-deviation law provides a meaningful test of the analytic barrier in a concrete common dynamical clock. It does not give an extra twin prime or prove either original conjecture. No novelty assertion about abstract renewal models is made; the content is the normalized actual prime-root comparison and positive continuation in z on the genuine terminal dynamics.

## 5. Exact-time rare joint local limits (auditor strengthening)

The independent audit gives an additional consequence of the complex Volterra estimate, without extending its domain. From (3), integrate the derivative from fixed v0 to v, including at the threshold Re z+c=1. Using |B|=O(v), one obtains the uniform bound on the **whole** closed unit disk

    || M_X(z,.) ||_{l1(C)}
       <<_c (1+H) L^max(Re z-1,-c).                     (8)

Indeed if the power in the integrating integral is near -1 the factor log v=H suffices uniformly, and away from it the same estimate follows by the direct power-integral bound; the initial J term is bounded. This proof uses the arbitrary bounded-test uniformity, hence gives the measure norm and not just the coefficient of one chosen pair. We use (8) only as a global upper, not an extension of the asymptotic (4).

Let integer k=k(X) and r=k/H range over a fixed compact subinterval of (1/2,1). Choose fixed c<1/2 with min r>1-c. The coefficient of z^k in the finite analytic generating measure M_X(z,.) is exactly Pr(tau=k,C_hit in .). Cauchy's formula on |z|=r applies in l1(C). Choose small fixed delta>0 so min r cos delta>1-c. On |theta|<=delta insert the proved pressure

    M_X(r exp(i theta),.)=L^(r exp(i theta)-1) rho_{r exp(i theta)}
                                      +O_{l1}(L^-c)

uniformly on these compact arcs. After removing the factor L^(r-1) r^-k, the contour exponential is exactly

    exp(r H (exp(i theta)-1-i theta)),

because k=rH. Its real part in the exponent gives the usual Gaussian saddle at theta=0. The pressure coefficient rho_{r exp(i theta)} tends to rho_r uniformly in r as theta tends to zero by local l1 continuity. Scale theta by 1/sqrt(rH); dominated convergence with the Gaussian upper then gives the contour integral (rho_r+o_{l1}(1))/sqrt(2 pi rH). On the rest of the circle (8) is smaller by exp(-c' H) up to the factor 1+H, uniformly in the compact r range, since both r(1-cos delta)>0 and r+c-1>0 have positive lower bounds. The pressure error on the small arc is likewise exponentially smaller than the saddle. Thus

    Pr_{mu_X,P}(tau=k, C_hit in .)
        = (e^-H H^k/k!) [ rho_r + o_{l1}(1) ]
        = [ L^-I(r) / sqrt(2 pi rH) ] [ rho_r + o_{l1}(1) ],     (9)

uniformly on these compact ranges, where the second equality is Stirling with an error absorbed in the vector. The generating measure with coefficients Pr(tau<=k,C_hit in .) is M_X(z,.)/(1-z) inside the unit disk. Its smooth local coefficient at the same saddle is rho_r/(1-r), and the other arcs remain bounded (r is bounded away from one). Hence for the cumulative rare event

    Pr_{mu_X,P}(tau<=k, C_hit in .)
        = [ L^-I(r) / sqrt(2 pi rH) ] [ rho_r/(1-r) + o_{l1}(1) ]. (10)

This gives the true exact-time and cumulative rare-event prefactors and the entire tilted terminal-pair law at that time, on .5<r<1. Since rho_r has positive mass on every fixed subset of positive nu-mass, these are also nontrivial local asymptotics on such subsets. In particular (7) follows, but the direct real tilt argument remains illuminating. The contour uses only the established complex half-plane on the near-real arc and the global Volterra **upper** elsewhere; it does not assume any analytic continuation of rho_z itself beyond its proven domain or say anything at r=0.
