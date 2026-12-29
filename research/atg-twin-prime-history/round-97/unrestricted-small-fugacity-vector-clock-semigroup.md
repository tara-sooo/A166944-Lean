# R97: vector clock semigroup and the unrestricted moving-fugacity actual joint law

R95 used real generating comparisons and finite coefficient recovery to prove an actual terminal-pair times positive-clock mixture when z loglog X remains bounded. The following vector semigroup argument strengthens it to **every joint limit z->0+, X->infty**, without that restriction. It also keeps the *literal terminal endpoint* rather than only the pair containing it. The positive-time law is a total-variation comparison to an explicit cumulative genuine endpoint mixture. Under a regularly varying genuine terminal harmonic intensity, the regime z loglog X->infty yields a joint Gaussian clock and Gamma terminal height limit. These are conditional consequences of actual terminal mass information; they do not supply new true terminal primes.

This proof uses the R93/R94 fixed-clock collar and relative moving-fugacity comparisons, together with the same R91 external Hughes input. The new argument is the exact time-shift equation and its bounded positive semigroup. No local Lean replay or independent positive terminal density theorem is claimed.

## 1. Actual vector clock and main theorem

Let E be the full genuine terminal endpoint set of the actual prime genealogy, and let T_hit be the actual endpoint reached by the log-share path at its first terminal time tau. Write v=log X, H=log v. Work on the countable Banach space l1(E x N0), whose positive cone consists of nonnegative joint measures on endpoints and nonnegative integer time. For real 0<z<=1/2 put

    F_z(q) = E_q[z^tau delta_(T_hit,tau)],
    M_z(v) = E_{q uniform actual primes (exp v,2 exp v]} F_z(q),
    F_0(q) = 1_E(q) delta_(q,0).

All these vectors are positive, with norm at most one. Notice that F_0 at a terminal endpoint is now its *own* endpoint, rather than the unordered terminal pair; we do not identify partners. Let S be the positive right-shift isometry in the time coordinate:

    S delta_(t,j) = delta_(t,j+1).

The exact actual recurrence is

    F_z(q)-F_0(q) = z S 1_{q nonterminal} P F_z(q).        (1)

Here the original P log-share rule is used only on true nonterminals. If q is a terminal both sides vanish, even though a different convention for continuing through a terminal would change its endpoint label. Thus no terminal-pair symmetry of the observable is required.

Use the positive valuation coefficient c(q)=q log q/(q-1)^2 and put

    C_z(v)=sum_{5<=q<=exp v} c(q)F_z(q),
    U_z(v)=sum_{5<=q<=exp v} c(q)F_z(q)(1-q exp(-v)),
    A_z(v)=exp(-v)sum_{5<=q<=exp v} c(q)q F_z(q).

As before C_z=U_z+A_z and U'_z=A_z exactly almost everywhere. For the literal endpoints define h_t=loglog t and

    B_z(v)=sum_{t in E,t<=exp v}
                      c(t) exp(z(H-h_t) S) delta_(t,0),
    W_z(v)=sum_{t in E,t<=exp v} c(t) exp(-z h_t).

The latter is the scalar genuine finite-cutoff Abel intensity. In particular ||B_z(v)||=v^z W_z(v). For all large v it is bounded below after division by v^z using one known terminal, independently of z<=1/2.

Fix the R94 accuracy A>2, cutoff and budget exponents D0<=D-1 and truncation J>D+2, and a fixed C large enough for the corresponding errors. We prove uniformly for all 0<z<=1/2 and sufficiently large v

    || U_z(v)-B_z(v) || << v^z (z+1/v),                     (2)
    || v(M_z(v)-M_0(v)) - z S B_z(v) ||
       << (z+H^-A+H^C/v+z^(J-D)+1/v) z v^z W_z(v).         (3)

Consequently in **every** joint limit z->0+, v->infty, the actual law conditional on positive time, tilted by z^tau,

    L^+_(X,z)(t,j)= E_{q~X,P}[z^tau 1_{T_hit=t,tau=j}] /
                         E_{q~X,P}[z^tau 1_{tau>=1}],
                          t in E, j>=1,

is within o(1) in l1 of the following law:

* choose a genuine terminal endpoint t<=X with weights proportional to c(t)(log t)^(-z);
* conditional on t, choose the positive clock 1+Poisson(z(H-h_t)).

This is the same empirical endpoint mixture suggested by R95 when zH is bounded, but now with TV valid for arbitrary zH, including zH tending to infinity or zero. The term M_0(v) is always strictly separate.

## 2. Transfer with the clock shift and genuine endpoint labels

We first justify the vector analogue of R94's one-step and smoothing comparisons. Test against any complex bounded function psi(t,j) on the entire endpoint-time index set, with |psi|<=1. Its paired value on S F_z(q) is a bounded test of the actual prime q, with absolute envelope at most ||F_z(q)||. Thus the R91 arbitrary bounded-label input works uniformly on such tests. Keep its exact low powers by the R93 valuation calculation, where the coefficient is independent of the endpoint or time label. Root terminal a=1 is not a true positive-time event, so it is deleted in the actual sum exactly by (1); the model a=1 sector remains in the end-cost upper.

For the collar write F_z(q)=sum_{j<J} z^j F_j(q) + G_J(q), where F_j(q) is the exact-time-j endpoint measure supported on coordinate j and ||G_J(q)||<=z^J. The fixed-j end sieve of R93 applies to the norm of every one of these genuine endpoint vectors: the proof retained the actual terminal r and its true partner to test r's terminal status, but never identified their output labels or required them to have the same value in a test. It also handled each literal long-edge multiplicity and all actual continuation probabilities; thus changing the output from unordered pair to literal endpoint causes no change in that upper bound. The tail G_J is bounded by z^J times the unweighted R91 end upper. This applies to each actual and model collar separately, including the j=0 literal terminal test. The fixed D0/D choices precede J, just as R94, so this still gives the z^(J+1) H^D/v additive term.

The true log-prime normalization is positive for these real z and the entire nonterminal vector F_z-F_0. Its weight conversion error is O(||M_z-M_0||/v), not a bare O(1/v); all signed tests use that positive envelope. Thus the same induction-free uniform supremum calculation as in R94 section 3 applies to the norm m_z(v)=||M_z(v)||. In fact its norm is exactly the old scalar envelope, since the difference between output labels does not affect the total mass. It follows that

    M_z(v)-M_0(v) = (z/v) S C_z(v) + E_z(v),
    ||E_z(v)|| << z H^-A ||C_z(v)||/v
                       + z H^C/v^2 + z^(J+1)H^D/v.         (4)

Taking the sup over psi is an l1 vector estimate. No inversion in the generating parameter or finite restriction to clock coordinates is needed.

Likewise the geometric dyad smoothing of R94 section 4 is linear in the actual vector, and S is a fixed norm-one operator. Its proof of the finer local C_z increment uses exactly the same scalar envelope since C_z is positive. Keeping the exact c(q)q exp(-v) weights in A_z, subtract A_0 during the summation of the nonterminal part. It yields

    U'_z(v) = A_0(v)+(z/v) S U_z(v)+R_z(v),
    ||R_z(v)|| << z H^-A ||U_z(v)||/v
                       + z H^C/v^2 + z^(J+1)H^D/v.         (5)

Here A_0 is the exact genuine terminal source on coordinate (t,0). In replacing C_z by U_z one uses ||A_z||<<(1+||C_z||+z^(J+1)H^D)/v, as in R94, and hence only the previously paid error. All weights, signs, and the actual a=1 omission are unchanged. Equations (4),(5) are therefore the literal-vector versions of established scalar estimates, not an assumption about a complex time generating function.

We shall use also R95's scalar finite-limit envelope in exactly this normalization:

    v^-z ||U_z(v)|| << W_z(v) << 1+H.                        (6)

The first inequality was obtained by the earlier positive actual Gronwall estimate, independent of any vector inverse, and applies identically because the total mass of the literal endpoint-time measures is unchanged. No result (2) or (3) is assumed to obtain it.

## 3. Bounded positive shift semigroup and finite source comparison

For s>=0 the operator exp(s S)=sum_{n>=0} s^n S^n/n! is a positive bounded operator on l1, with norm exp(s). For s>=t>=0 their difference is also positive, with norm exp(s)-exp(t)<=exp(s)(s-t). These facts follow directly from the nonnegative series and the shift isometry; no abstract spectral assumptions are required.

The homogeneous coefficient in (5) at different v is a scalar multiple of the same fixed S, hence commutes. The locally absolutely continuous solution has the exact variation-of-constants representation for v>=v0 (a fixed sufficiently large base):

    U_z(v) = exp(z(H-H0) S) U_z(v0)
        + integral_{v0}^v exp(z(H-log u) S) A_0(u)du
        + integral_{v0}^v exp(z(H-log u) S) R_z(u)du,      (7)

with H0=log v0. This can be verified by differentiating the norm-convergent bounded-operator exponential and the integral on each finite interval. The final source A_0(u) is exactly exp(-u)sum_{t<=exp u,t in E}c(t)t delta_(t,0).

For each terminal endpoint t>exp v0 with log t<=v, put u_t=log t. Its contribution in the second term of (7) is

    c(t) t integral_{u_t}^v
                       exp(-u) exp(z(H-log u)S) du delta_(t,0).

Compare this to c(t) exp(z(H-log u_t)S)delta_(t,0), its term in B_z(v). For u>=u_t up to v the semigroup difference bound gives

    ||exp(z(H-log u_t)S)-exp(z(H-log u)S)||
        <= exp(z(H-log u_t)) z (log u-log u_t)
        <= exp(z(H-log u_t)) z (u-u_t)/u_t.

Integrate with t exp(-u). The error from this replacement, summed over all t, is at most

    z v^z sum_{t in E} c(t) (log t)^(-z-1) << z v^z,

since sum_E c(t)/log t<infty by the true twin upper. The missing integral beyond v with the replacement semigroup has norm

    sum_{t<=exp v,t in E} c(t) exp(z(H-h_t)) t exp(-v)
        <= v^z ||A_0(v)|| << v^z/v,

using exp(-z h_t)<=1 (all t>=5) and the dyadic terminal upper for A_0(v). This explicitly pays the finite cutoff source tail. No source with t>exp v has entered (7), and none is included in B_z(v).

The finitely many terminals t<=exp v0 are handled by their exact initial value in U_0(v0), plus the source integral from v0 onward. At z=0 the corresponding initial plus full-source term is precisely c(t). At z>0, compare their initial semigroup from H0 rather than h_t: the fixed height difference costs O(z v^z) in norm by the same positive semigroup bound. For u>=v0 in the source integral its semigroup difference from the desired one is likewise at most v^z O(z(log u-h_t)), integrable against t exp(-u); the finite total is O(z v^z), and missing tails have the preceding bound. Finally ||U_z(v0)-U_0(v0)||=O(z) on the fixed finite set of originating primes, since F_z-F_0 vanishes at a terminal and has norm <=z elsewhere. Its propagated error is O(z v^z).

Thus the initial and nonnegative source pieces of (7) agree with B_z(v) up to O(v^z(z+1/v)) in l1.

For the residual integral in (7) use the bounded positive semigroup norm:

    || integral_{v0}^v exp(z(H-log u)S) R_z(u)du ||
                      <= v^z integral_{v0}^v u^-z ||R_z(u)||du.

The first error term in (5), by (6), has integral at most

    C z integral_{v0}^infty (log u)^(-A) (1+log u) du/u
                         = O(z)     (A>2).

The second integrates to O(z) against u^(-2-z), and the last to O(z^(J-D))=O(z), as in R94. The residual therefore has norm O(z v^z) uniformly, proving (2). In particular the error is an *absolute* vector bound independent of how much terminal mass W_z(v) may have.

## 4. The actual joint positive-time law

From (4) and C_z=U_z+A_z the difference in (3) is bounded by

    z ||U_z(v)-B_z(v)|| + z ||A_z(v)|| + v||E_z(v)||.

By (2) and the positive seed in W_z(v), the first term is at most O(z+1/v) times the main mass z v^z W_z(v). The bound ||A_z||<<(1+||C_z||+z^(J+1)H^D)/v, (2) and (6) give the same type of relative O(1/v) bound for the second. For the last use (4), bounded c_z(v)/v^z by O(W_z(v)), and the elementary inequality

    z^J H^D/v^z = z^(J-D)(zH)^D exp(-zH)
                         <<_D z^(J-D).

This proves (3) uniformly, without a constraint on zH.

Now expand the predicted vector:

    z S B_z(v)
       = sum_{t in E,t<=X} z c(t)
          sum_{j>=1} [z(H-h_t)]^(j-1)/(j-1)! delta_(t,j).

It is positive with total mass z v^z W_z(v). On normalizing, its terminal endpoint selection is exactly c(t)exp(-z h_t)/W_z(v), and its conditional clock is precisely 1+Poisson(z(H-h_t)). The true positive vector v(M_z-M_0) has mass (1+o(1)) times that same scalar by (3), for every joint limit z->0+, v->infty. Dividing positive measures by their own totals changes their norm difference by at most a further constant times the relative error. This proves the full endpoint×clock TV claim, with an explicit error bounded by the relative right side in (3). In particular it applies to all pairs by the deterministic map t->pair(t). It is stronger than a positive-PGF approximation on a fixed compact range of zH: no coefficient extraction or exponential-moment truncation at time growing with zH is used.

We can also project directly to any fixed nonempty actual terminal subset, even one whose mass becomes small relative to the whole law; the proofs use its own positive terminal seed and source, and their constants may depend on that fixed subset. No relative projected estimate is inferred solely from a full-vector norm with a different normalization.

## 5. Conditional asymptotic regimes

Let

    S_*(h) = sum_{t in E, loglog t<=h} c(t).

All assertions below are consequences of the exact empirical joint law, not statements that the indicated terminal supply conditions hold.

If zH tends to a finite positive lambda, we recover R95: conditionally on the empirical rescaled height y=h_t/H the clock is 1+Poisson(lambda(1-y)) in the limit. In particular when S_*(h) tends to c_E<infty, the selected literal endpoint converges in TV to c(t)/c_E and the clock to 1+Poisson(lambda), independently. If S_*(h) is regularly varying with index gamma>0, the rescaled endpoint height prior has CDF y^gamma on [0,1], tilted by exp(-lambda y), and the same conditional clock. For slowly varying S_*, including the finite positive mass case, the empirical height tends to zero. These follow as in R95 by cumulative distribution convergence and continuity of Poisson laws. If zH->0, the empirical endpoint weights are asymptotically c(t) on t<=X after normalization and the clock tends to one, again on the positive-time sector only.

We give the new large-clock-mean regime in detail. Suppose S_*(h) is regularly varying at infinity with index gamma in [0,1] (positive, nondecreasing; the upper S_*(h)=O(1+h) here comes from actual twins). Take z->0+, v->infty with lambda=zH->infty. In the empirical mixture put T=1/z and U=zh_t. The underlying endpoint cumulative measure rescaled by S_*(T) has functions

    mu_T([0,u])=S_*(T u)/S_*(T),   u>0.

For gamma>0 these tend to u^gamma, hence the measures converge vaguely to d(u^gamma) on [0,infty). For gamma=0 the limit is unit mass at zero. For any fixed epsilon>0, monotonicity and regular variation at factor two give the uniform upper for u>=1

    mu_T([0,u]) <= C_epsilon u^(gamma+epsilon)

for all sufficiently large T: iterate the eventual bound S_*(2Y)/S_*(Y)<=2^(gamma+epsilon) and enlarge the constant for incomplete scale intervals. For u<=1 monotonicity bounds the cumulative by one. These bounds uniformly control the tails after exponential weighting by e^-u. Since the truncation u<=lambda tends to infinity, dominated tail truncation and the above vague limit yield

    W_z(v) / S_*(1/z) -> Gamma(gamma+1),

and the endpoint height U under the normalized empirical mixture converges to Gamma(gamma,1) for gamma>0, with the zero-index case interpreted as delta_0. The Gamma density follows by normalizing e^-u d(u^gamma), whose total is Gamma(gamma+1), and the gamma=0 measure has total one. This argument proves the needed Laplace-weighting limit directly; it does not assume a local endpoint density in each numerical prime dyad.

Under this empirical mixture, given U the clock minus one is a Poisson variable with mean lambda-U. Put V=(tau-1-lambda)/sqrt(lambda). For U in any fixed bounded interval and lambda large, its conditional characteristic function is exactly

    E[e^(i s V)|U]
       = exp((lambda-U)(exp(i s/sqrt(lambda))-1)
                               - i s lambda/sqrt(lambda))
                         -> exp(-s^2/2),

uniformly on that bounded U interval, for each fixed s. Since the U marginals are tight, this proves joint weak convergence of (U,V) to independent variables Gamma(gamma,1) and standard normal (or delta_0 and normal for gamma=0). Equivalently one can test the characteristic function jointly with any bounded continuous height function and then use tightness. The actual positive-time endpoint×clock distribution has the same joint limit by the TV comparison (3), even though the pushforward coordinates now change with z and lambda.

If the weighted terminal mass is finite, c_E=sum_E c(t)<infty, dominated convergence gives a stronger label statement: the actual literal endpoint tends to the discrete law c(t)/c_E, independently of the centered normal clock. For the proof restrict to a fixed finite set of labels (arbitrarily high mass under the limiting label law), use the conditional Poisson CLT there, and then remove the restriction. In the slowly varying but divergent case no convergence to a fixed discrete endpoint law is implied by the height limit.

Also in this large-lambda regime the actual normalized positive-time mass is

    v^(1-z) [M_z(v)-M_0(v)](all)
                     ~ z Gamma(gamma+1) S_*(1/z).

For gamma=1 and S_*(h)~a h with a>0 this tends to a; the actual time-zero term v^(1-z) M_0(v) is O(exp(-lambda)) by the twin upper, so here it tends to zero on the same scalar normalization. For finite c_E the positive term is asymptotic to z c_E. When c_E is finite but E may be infinite, the bare O(exp(-lambda)) bound on time zero need not be negligible relative to z unless the two scales permit it; hence (3) and all conditional laws always keep that atom separate.

The entire conclusion is compatible with a finite palette or arbitrarily sparse infinite true endpoints. It quantifies the real near-zero pressure law at **all** moving positive fugacity scales, but the independent positive supply at time zero remains the original twin-prime difficulty. No ordinary Collatz convergence or logical implication between the two conjectures follows.
