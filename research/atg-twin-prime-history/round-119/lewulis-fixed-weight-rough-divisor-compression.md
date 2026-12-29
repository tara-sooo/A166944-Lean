# A one-sided classical Chen weight and a genuine two-variable signed core, with all sub-half and low-prime pieces paid

R118, following the fixed R115 ordinary Chen score. This is independent of the disputed identification of well-factorable coefficients in Ebadi. No Dirichlet GRH, LWW, Hughes or ATG determinant estimate is required for the reductions proved here. It uses ordinary prime Bombieri–Vinogradov, the classical linear sieve, elementary Möbius identities with the prime-number-theorem zero-free-region estimate, and the ordinary switched triple upper estimate in Paweł Lewulis, *Chen primes in arithmetic progressions*, [arXiv:1601.02873v4](https://arxiv.org/html/1601.02873v4), 26 June 2018. The numerical margin is independently checked by the accompanying rational script. The final signed bound is not proved.

## 1. Fixed target and a legitimate one-sided classical linearization

Write L=log x, H=log L, take the genuine prime roots p in I=[x/2,x−2], N=p+2, and w_p=log p/L<=1. We impose no extra progression or history mask. Fix z=x^(1/8), y=x^(1/3). Let

    T(N)=1_{N=q1 q2 q3, z<=q1<=y<q2<=q3 all prime},
    k(N)=# {q prime : z<=q<=y, q|N}.

The fixed R115 hard score is

    W(N)=1_{N squarefree} 1_{P^-(N)>=z} [1−k(N)/2−T(N)/2].         (1)

Write C=sum_{p in I}w_p W(N), D_signed=sum_{p in I}w_p W(N)mu(N). By the familiar Chen case analysis, the weighted true-twin count bounds (C−D_signed)/2 from above, since the odd-composite part of the hard score is nonpositive and the even parity part cancels. This is exactly the old fixed target, not a new purported positive result.

For the actual lower-bound surrogate take kappa=1/1000, M=x^(1/2−kappa). Use classical squarefree Rosser coefficients lambda^-_d at level M and lambda^+_{d,q} at level M/q, on odd primes <z. Their ordinary pointwise lower/upper and Jurkat–Richert main-term bounds hold at the fixed respective ratios log(M)/log z and log(M/q)/log z. All coefficients have modulus <=1, and their constant coefficient is 1. In particular

    W_base(n)=sum_{d|n}lambda^-_d − (1/2)sum_{z<=q<=y, q prime,q|n} sum_{d|n/q}lambda^+_{d,q}.

The second term uses the actual q dividing the same integer. Merge this into one divisor polynomial

    W_base(n)=sum_{l|n} b_l,     b_l=0 unless l<=M odd squarefree,   (2)

where b_l=lambda^-_l if all prime factors of l are <z; b_l=−lambda^+_{l/q,q}/2 if l has exactly one prime q in [z,y] and its other prime factors are <z; otherwise b_l=0. This is a unique labeling, so |b_l|<=1. Define

    W_lin(N)=W_base(N)−T(N)/2

on **all** N, not just squarefree N. For squarefree Yrough or nonrough N below, it is a lower bound for W(N); specifically when N is z-rough it equals the bracket in (1), and when N has any prime factor <z it is <=0 by the lower and upper sieve signs. This last inequality holds also for non-squarefree nonrough N, since T(N)=0 there. On z-rough non-squarefree N the error in the eventual parity lower bound is at most 1 per row, and their number is O(x/z+sqrt(x)). It is essential not to insert a global mu^2 in the divisor polynomial before evaluating its unsigned sum: on nonrough repeated-factor rows that would change the linear-sieve computation.

For (2) itself the classical lower/upper sieve proof of Lewulis gives

    sum_p w_p W_lin(N) >= c_* Pi_2 x/L^2                        (3)

for all sufficiently large x, with, for instance, c_*=.05. Here Pi_2=prod_{q>2}(1−1/(q−1)^2). The precise fixed levels differ by kappa from the limit used in Lewulis §§4–5, but their constants have the same strict margin. Indeed in units B_x=Pi_2 x/(2L log z)=4 Pi_2 x/L^2 the lower A1 coefficient is 4 log(3−8 kappa)/(4−8 kappa), and the half upper A2 coefficient is

     (1/4) integral_{1/8}^{1/3} dt/[t(1/2−kappa−t)].

These use the classical f(s)=2 exp(gamma)log(s−1)/s for 2<s<=4, F(s)=2 exp(gamma)/s for 1<=s<=3, and Mertens. The fixed-q upper levels remain in that F range. In the sum over q, each actual modulus qd<=M has only O(log x) such representations, so ordinary BV suffices with an arbitrary log margin; no well-factorability is used. The true T(N) count upper from Lewulis §6 (ordinary triple-product distribution, not a shifted two-prime asymptotic) has coefficient <=.364+o(1), hence the half correction costs .182+o(1). It uses its own ordinary half-level argument; shrinking the direct-sieve M does not require shrinking this independently valid switched upper bound. The exact integral for triple enumeration is integral_{1/8}^{1/3} log(2−3t) dt/[t(1−t)]. The rational script `lewulis-classical-margin-certificate.py` verifies the upper <.364 and a strict net margin >.016 in units B_x at kappa=.001. Prime-power roots cost O(x^(1/2+o(1))) by the fixed-divisor bound and are removed; the root weight is just Lambda(p)/L. This yields (3) with room to spare. No assertion is made that subtracting the full T rather than half would leave a positive coefficient.

## 2. Exact removal of a very large low-factor range in a lower minorant

Fix gamma>1 and 0<sigma<gamma−1 independently of x. Set

    Y=exp(L/H^gamma),      S=x^(1/2) exp(L/H^sigma).             (4)

For all sufficiently large x, Y<z. Define the genuine low-gated surrogate

    W_tilde(N)=1_{P^-(N)>Y} W_lin(N),
    C_tilde=sum_p w_p W_tilde(N),
    D_tilde=sum_p w_p mu(N) W_tilde(N).

Since W_lin<=0 on every removed row, C_tilde>=sum_p w_p W_lin>=c_* Pi_2 x/L^2. This is an actual lower score on the original hard W, not an assertion that either the original C or D equals its tilde analog. On squarefree N we have W_tilde<=W. Multiplication by the nonnegative parity projector (1−mu(N))/2 yields

    C−D_signed >= C_tilde−D_tilde−O(x/z+sqrt(x)),
    # genuine twins in I >= (C_tilde−D_tilde)/2−O(x/z+sqrt(x)).    (5)

So a positive inverse-log gap for this minorant suffices for the original target. No squarefree pretreatment of its unsigned sum was used. The triple correction T is unaffected by this low gate, since its factors all exceed Y. If Xi_3=sum_{p in I} w_p T(N), then

    D_tilde = D_base,Y + Xi_3/2 + O(x/z+sqrt(x)),
    D_base,Y=sum_{p in I} w_p 1_{P^-(N)>Y} mu(N) W_base(N).       (6)

The plus sign in front of Xi_3 is mandatory: on squarefree triples mu(N)=−1. Non-squarefree triples in T have power-small count. Formula (6), not positivity of C_base−Xi_3, is the signed bookkeeping for the new reduction.

### Fixed divisor moments pay all high squares

Every expression below has at most a fixed number of actual divisor indices per row, hence absolute weight O(tau(N)^K) for some fixed K, independent of the low-gate approximation order. For squareful Yrough N, any repeated prime q is >Y and q<=sqrt(x). Using tau(q^2 n)^K<=3^K tau(n)^K and the elementary divisor moment up to x/q^2, their total absolute error is

    <<_K sum_{Y<q<=sqrt(x)} 3^K (x/q^2)(1+log x)^{C_K}
     << x L^{C_K}/Y = O_A(x L^(−A))                           (7)

for every fixed A. This avoids multiplying a raw x/Y estimate by an uncontrolled pointwise x^o(1), which would not suffice at this moving Y. We may impose or drop squarefreeness (or common-divisor restrictions which can only fail at a high square) on the actual Yrough rows, at this error. All uses precede any free-variable polynomial replacement of the Y-gate.

## 3. Two elementary uniform estimates for the actual low gate

### Positive low-mask approximation

Given the target A, choose an even J=ceil(C_A H) rounded to even; define B_J^+(h) by truncated inclusion–exclusion on odd primes <=Y, with at most J distinct factors. It is >=I_Y(h)>=0 for odd h, and

     0<=B_J^+(h)−I_Y(h)<=sum_{d|h, d squarefree, P^+(d)<=Y, omega(d)=J+1}1 .

If h is any free cofactor of N in our sums, each such d divides N. The total positive error with the other divisor indices is at most

    << x L^{C_K} ( 2^K sum_{q<=Y} 1/q )^(J+1)/(J+1)! .           (8)

This follows by summing tau(N)^K over N divisible by d: tau(d)=2^(J+1), and sum_{n<=x/d}tau(n)^K<< (x/d)L^{C_K}. The prime root restriction may be dropped for this positive gap. Mertens bounds the reciprocal prime sum by H+O(1). Taking C_A sufficiently large makes (8) O_A(x L^(−A)) by Stirling. Extra mask divisors have size <=Y^J=exp(O_A(L/H^{gamma−1}))=x^o(1). No unbounded multiplicity in J is charged to BV: each modulus splits into a fixed number of factors; the cutoff J only selects among those factorizations.

Write

     V_{Y,J}=sum_{d squarefree odd, P^+(d)<=Y,omega(d)<=J} mu(d)/phi(d),

an actual finite model factor; its absolute coefficient sum is O(log Y) by the Euler product. We do not need to evaluate it to high accuracy. The same V_{Y,J} occurs with opposite signs below and cancels exactly.

### Uniform rough harmonic Möbius cancellation

For every fixed a>0 and C_0>0, uniformly in T>=x^a (T<=x) and integers M_0<=x^{C_0},

     sum_{n<=T,P^-(n)>Y,(n,M_0)=1} mu(n)/phi(n)=O_A(L^(−A))     (9)

for every fixed A. This includes n=1. To prove it, let F(n)=mu(n)n/phi(n) restricted to the displayed rough and coprime support, and write F=mu*h by Dirichlet convolution. Its Euler coefficient h(q^j) for j>=1 equals 1 if q<=Y or q|M_0, and equals −1/(q−1) otherwise. Put rho=1/(2 log Y). Then

     sum_d |h(d)|/d^(1−rho) << L^{C_1} .                      (10)

Indeed for q<=Y, q^rho<=e^(1/2), so the log of the product of their local geometric series is O(H+1). The primes q>Y dividing M_0 number O(L/log Y); their reciprocal fractional powers are negligible. The remaining primes have absolutely convergent local correcting product uniformly for rho<=1/4. For d>sqrt(T), (10) gives tail O(L^{C_1} exp(−a L/(4 log Y)))=O_A(L^(−A)) since gamma>1. For d<=sqrt(T), the ordinary harmonic PNT for Möbius, sum_{m<=T/d}mu(m)/m=O_A((log (T/d))^(−A)), applies (classical zero-free-region estimate), and the remaining sum |h(d)|/d is bounded by (10). Expanding the convolution proves (9) unconditionally. In particular it is not uniform down to a fixed positive polynomial roughness at the same relative error.

We use the following standard weighted form of ordinary prime BV: for fixed K,C and Q_0<=sqrt(x)L^(−B(A,K)), the sum of tau(q)^K times the maximal actual prime log-weighted progression discrepancy up to x, q<=Q_0, is O_A(x/L^A). For clarity, take the ordinary BV exponent 2A+C_K+larger constant. Cauchy bounds the weighted sum using this unweighted L1 estimate and the moment of tau(q)^(2K) times a trivial discrepancy bound O(x L/phi(q)), whose sum is O(x L^{C_K}). The latter bound follows from Brun–Titchmarsh for true prime sums; use O(x L/phi(q)) also for the unweighted model term. Prime-power terms in a direct application of Lambda-BV can be removed by the same weighted argument: at each q, the extra power count is bounded by O(sqrt(x) L^2), compatible with this trivial moment bound on q<=sqrt(x), and its total unweighted over q<=sqrt(x)L^(−B) is O(x L^(2−B)); increasing B pays the prescribed fixed log accuracy. Dividing by L for w_p only improves these bounds. All residues used below are −2 modulo odd moduli, so reduced.

## 4. Divisor identity and exact cancellation of its constant part against the long cofactor

This is the simplified Vaughan-type compression on the genuinely Yrough source; it needs no additional beta_U coefficient on the live cofactor. Start with (2) and N=l k. The fixed support l<=M ensures k>=x/(2M)>1 for large x. On squarefree Yrough N, mu(N)=mu(l)mu(k). For every k>1, the exact identity sum_{r|k}mu(r)=0 gives

         mu(k)= −1 − sum_{r s=k, r>1,s>1} mu(r).               (11)

All these factors are Yrough. By (7), restoring or dropping any coprimality of fixed l with r or the free cofactor, or squarefree N, is harmless at O_A(x/L^A), provided the genuine Yrough condition is retained at that step. In the arithmetic main terms we keep (l,r)=1 when needed to separate phi.

Let I_N=[x/2+2,x], and let V_0 denote its length (x/2+O(1)). The constant term of (11) contributes

        − sum_{l<=M,Yrough} b_l mu(l)
              sum_{p in I, l|(p+2), (p+2)/l Yrough} w_p.

Apply the positive approximation (8) to the true free cofactor (p+2)/l. For each low divisor d in the polynomial the prime condition gives an actual residue −2 modulo ld. These factors are coprime (l is Yrough, d uses primes <=Y). Their moduli <=M Y^J have fixed power slack below sqrt(x). Weighted BV and the shared finite factor from §3 give the constant term

        − (V_0/L) V_{Y,J} sum_{l<=M,Yrough} b_l mu(l)/phi(l)
                             + O_A(x/L^A).                  (12)

Now the negative second sum of (11) on s>S, after (7), has true p=-2 mod lr, r>1 Yrough, (l,r)=1, s=(p+2)/(lr)>S and s Yrough. For each fixed l,r the actual allowed interval is I_N intersect (S l r,infinity) in the N coordinate. Its length is V_l(r), which is identically V_0 for 1<=r<=(x/2+2)/(S l), decreases linearly until x/(S l), and vanishes thereafter. The possible endpoint conventions only alter lengths by O(1), which can be included in the progression discrepancy. The upper range l r<=x/S follows intrinsically from s>S; no independent box of incompatible values is enlarged.

Insert (8) on the same actual free s, now obtaining prime moduli lr d. Because l,r are Yrough and coprime, d low, these have size

       <= (x/S) Y^J
       = x^(1/2) exp(−L/H^sigma+O_A(L/H^(gamma−1)))
       < x^(1/2)L^(−B(A))                                    (13)

for arbitrary fixed B(A), by sigma<gamma−1. The progression interval varies with l,r, but maximal ordinary BV pays this uniformly. Representation multiplicity of a modulus is at most a fixed divisor power (l,r,d). Replacing the true progression by its main gives the long-s term

      − (V_{Y,J}/L) sum_{l<=M,Yrough} b_l mu(l)/phi(l)
          sum_{r>1,Yrough,(r,l)=1} mu(r)/phi(r) V_l(r)
                    +O_A(x/L^A).                           (14)

For each l in this support, the full-height interval in r extends to

       R_l=(x/2+2)/(S l) >= x^(kappa-o(1))/2.

This is why M is slightly below sqrt(x), and why the transition cannot just be ignored. By (9) with M_0=l, Abel summation across the interval [R_l,x/(S l)] gives

     sum_{r>=1,Yrough,(r,l)=1} mu(r)/phi(r) V_l(r)
          = O_A(x/L^A).                                     (15)

Indeed the derivative of V_l is zero before R_l, the nonconstant part is supported only where the cumulative sum in (9) has polynomial height, and its total variation is V_0. The r=1 term equals V_0 exactly for large x since S M<x/2. Removing r=1 gives −V_0+O_A(x/L^A) in the inner sum of (14). Since sum |b_l|/phi(l)<<L^{O(1)} and |V_{Y,J}|<<log Y, the error after multiplication remains arbitrary-log-small. Substitution into (14) produces precisely the **positive** version of (12). Thus the constant term and the long-cofactor part cancel at natural prime scale, with all arithmetic terms paid, not by assuming a prime-pair asymptotic.

## 5. The resulting exact live two-variable core

What remains in (11) is r,s>1, s<=S, both Yrough, and genuine p=l r s−2 in I. Merge w=l r. Up to the high-square cost (7), mu(l)mu(r)=mu(w); the common-factor condition may be dropped in the remaining actual signed sum. Since w=(p+2)/s>=x/(2S), and l<=M,

       w/l >= x^(kappa-o(1))/2 > Y.

Thus r>1 is automatic for **every** divisor l of w in the support of (2), not merely a subset of divisors. The whole merged coefficient is exactly W_base(w), with no cut in its divisor sum, no e-index, and no truncated cofactor beta. Define

    B_x^live = sum_{w,s>=1,
                Y<s<=S, P^-(w s)>Y,
                w s−2 genuine prime in I}
                    (log(ws−2)/L) mu(w) W_base(w).           (16)

Note the weights use the same physical w and s here; P^-(ws)>Y applies to both. Squarefree w or full ws may be imposed or dropped by (7); dropping avoids a hidden nonseparable gcd mask. This is the genuine ordinary classical coefficient (2), not an arbitrary abstract endpoint weight. The conclusion of (6),(11)–(15) is

             D_tilde = − B_x^live + Xi_3/2 + O_A(x/L^A)         (17)

for every fixed A, on the single Y,S schedule (4). We have thereby paid the constant part, all s>S (equivalently the complementary below-half range of w), high-square coincidences, and the original low-prime rows via a legitimate lower minorant. All estimates in this calculation are ordinary prime BV; neither endpoint has been replaced by a Cramér or independent-prime model.

The remaining support has w>=x/(2S)= (1/2)x^(1/2) exp(−L/H^sigma), s<=S and s>Y. The still-live s may be much smaller than sqrt(x), and w may be as large as x/Y. We do not call the remaining region wholly balanced or assert it has only two fixed-power scales. This is a precise description of the unpaid arithmetic sum. The earlier classical F1 calculation also applies to its precursor with the same Rosser levels M,M/q and z and any U=x^eta with M/q/U>z; but it is not needed to infer (17), and none of its special F1 deletion is counted a second time. The separate full Iwaniec-prefix coefficient construction is not used at all in (3)–(17).

## 6. What signed inequality would finish, and what would not

The fixed true score of R115 has, by (3),(5),(17), a sufficient one-sided target on infinitely many slabs:

          C_tilde + B_x^live − Xi_3/2 >> x/L^B                (18)

for some fixed B, or conservatively

          B_x^live >= Xi_3/2 − c' Pi_2 x/L²,
                      with c'<c_*=.05.                      (19)

Using C_tilde's exact known lower, (19) implies a positive twin lower of natural size on that subsequence, and in particular rules out finitely many twins. It is not asserted that an upper bound for the positive sector alone, or merely B_x^live>=0, implies this target: Xi_3/2 can be much larger than the guaranteed C_tilde coefficient. One could equivalently combine the exact C_base,Y score, B_x^live, and the *full* triple correction; there is no proven positive C_base,Y−Xi_3 just from the Lewulis .082 coefficient.

The sign problem is now concentrated in an actual physical prime sum with one coefficient mu(w)W_base(w) and a positive simple Yrough cofactor, plus the explicitly positive triple sign correction. For example the actual squarefree N=P1 P2 with both factors z-rough can contribute through a prime w with W_base(w)=1; its term in B_x^live is then negative. Genuine odd three-factor sector terms can have the opposite sign but their actual mass is not supplied by a local sieve model. The global LWW μ(p+2) cancellation marks lie below our Y and thus have no support here for large x. No late low-mark theorem is silently applied to (16).

Equations (16)–(19) are a reduction from the same fixed R115 hard score using a demonstrably positive one-sided minorant W_tilde, not a claim that its signed sum has already been estimated below the required threshold. They give the next concrete independent comparison to attack, maintaining the true root and exactly fixed classical coefficients. Computing a new positive lower for (18)/(19) is the remaining work. Neither twin infinitude nor a new full Type-II cancellation estimate is claimed. The numerical script verifies constants only; there is no new Lean formalization.
