# Exact recovery of the signed ordinary main by Vaughan Type I on the frozen Chen score

This concerns the same S0/H as in R118, not a linearized rough mask or a moving marked predecessor. It gives a direct unconditional decomposition in which the ordinary signed model is an actual Type-I prime-side main, and cancels an additional subcritical strip of the remaining genuine bilinear term. It does not bound the full bilinear residual. All cutoffs below are fixed positive exponents.

## 1. The exact score, finite factor-product measure

Let L=log x, z=x^(1/8), y=x^(1/3), I=[x/2,x-2], I'=I+2. As in the fixed-score ledger put Pi_2=prod_(l>2)(1-1/(l-1)^2), C2=2 Pi_2 and S=Pi_2 x/L². Write k(N)=#{prime q|N:q<=y}. Define the *signed* ordinary coefficient

    F(N)=1_(N in I') mu(N) 1_(P^-(N)>=z) (1-k(N)/2),         (1)
    B_F=sum_N F(N).

The squarefree gate is automatic from mu. On the support the factor count is at most seven (eight distinct factors >=z have product >x); F is bounded absolutely. All underlying genuine prime factors exceed a fixed power of x. Write the actual previously unestimated residual as

    H = sum_(p true prime in I) (log p/L) F(p+2).

This is precisely D0-D1/2, equivalently D minus half the true specified triple count, on the frozen score. The triple's PLUS sign in D is not changed. The R118 comparison remains

    C-D = A1-A2/2-T-H.

In particular it suffices to prove a suitable upper bound for H, using the certified allowance of R118.

The ordinary distribution needed below is the following unconditional fixed-positive-power version of BV for the signed coefficient (1). For every fixed 0<rho<1/2, every A and every subinterval J in I',

    sum_(d<=x^rho) max_(a mod d,(a,d)=1)
       | sum_(N in J,N=a mod d) F(N)
         - 1/phi(d) sum_(N in J,(N,d)=1) F(N) | <<_A,rho x/L^A.    (2)

The bound is uniform in J. We prove it here to identify its exact scope; no distribution of F along true p is being assumed. In particular (2) is not a Hardy-Littlewood-Chowla estimate.

Split (1) into the finitely many disjoint sectors of exact squarefree Omega=j (1<=j<=7) and k=i. On each sector the coefficient (-1)^j(1-i/2) is constant. Each sector is the true ordered DISTINCT prime product N=q1...qj with z<=q1<...<qj, an explicit factor cut at y separating the first i factors, and the real product interval J. For j=1, use ordinary prime BV. For j>=2 we give the standard convolution proof.

Partition the individual prime variables into independent multiplicative intervals with ratio Delta=1+L^-K (fixed K, chosen sufficiently high), aligning the cutoffs z,y. The number of boxes is a fixed log power. The inside boxes exactly count the admissible tuples except for boundary boxes; the latter have nonnegative ordinary total mass O(Delta x L^C+x^(1-1/8+o(1))). To see this, fix all but one true prime variable and count the remaining integer options in a boundary interval of length O(Delta x/product of the other factors)+O(1). A product-interval boundary is directly of this form. For an order/distinctness boundary, the two variables lie in equal or adjacent thin bins and are comparable with relative width O(Delta); fixing one of them places the other in such an interval, since the whole product is comparable to x. The reciprocal sum over the other factors costs a log power, and their product is <=O(x^(1-1/8)) on these boxes. This handles square equality as well as strict order; no unproved error estimate for subtracting repeated-prime values is required. Taking K large makes the boundary mass small to any requested log power.

For an independent box, the product of its minimum endpoints is comparable to x. Split one true prime variable into the first factor block of length U1 and the product of the remaining prime variables into a block of length U2, with U1 U2 comparable to x and each >=x^(1/8) up to constant factors. The coefficient sequences obey ordinary fixed divisor-moment bounds ||a||²_2<=U1 L^C, ||b||²_2<=U2 L^C. By character orthogonality the nonunit-subtracted AP discrepancy is bounded by 1/phi(d) times the sum over nonprincipal characters. Write d=f b0 and express its characters by primitive conductor f, adding coprimality to b0. An arbitrary additional fixed b0-coprime mask preserves the divisor-moment bounds. The classical multiplicative large sieve and Cauchy, on primitive conductors f~Q, give the upper

    L^C [Q sqrt(x) + x/sqrt(U1) + x/sqrt(U2) + x/Q].         (3)

Indeed the primitive sum normalized by 1/phi(f) is bounded by 1/Q times the square root of the product of the two large-sieve second moments (Q²+U_i)U_i L^C. The imprimitive lift costs only a further log power by 1/phi(f b0)<=1/[phi(f)phi(b0)] and summing b0 harmonically. For Q>L^B, choose B large; every term in (3) is negligible relative to x/L^A after summing dyads, since Q<=x^rho<sqrt(x). For Q<=L^B, fix the other j-1 true prime variables and use ordinary Siegel--Walfisz on the unrestricted remaining prime interval, at its actual polynomial height. The extra b0-coprimality mask removes O(1) primes from this one interval, since all its primes are >=x^(1/8) and b0<=x^rho. The other variables have a fixed divisor bound and the product-comparable length. Thus the small-conductor error is also arbitrarily log-small uniformly in b0. Sum primitive small conductor counts and the imprimitive harmonic factor, choosing the SW saving beforehand. This yields (2) for independent boxes. For the boundary use the positive superset of all boundary boxes: its total AP mass summed with reciprocal phi plus its own box discrepancy is O_A(x/L^A), so inner/outer approximation gives (2) for the exact sector. The box log-power costs and K are fixed before increasing all respective log precision parameters. All these estimates hold uniformly over the subinterval J, because the product boundary argument is uniform. This proves (2) on the actual F sequence by its finite signed sum. It requires neither high-level character estimates nor the LWW auxiliary-weight construction.

For the fixed residue a=2 on odd moduli, the principal unit restriction in (2) may be replaced by the full ordinary mass sum in J with a power-small error after a divisor-log bounded weighted sum. Indeed a prime q|N,d has q>=z. The ordinary raw number of such N is O(x/q) with bounded F. On odd d,

    sum_(d<=x^rho,q|d) L^C/phi(d) << L^{C+O(1)}/q.

Hence the sum of these corrections is O(x L^{C+O(1)} sum_(q>=z)1/q²)=O(x^(7/8) L^{C+O(1)}). The same holds for any subinterval, and for one factor log n or bounded log-power weights by partial summation. At even d the residue n=0 mod d yields F(n+2)=0, since N even violates z-roughness. These remarks will be used explicitly, rather than dropping unit conditions for the signed main by assumption.

## 2. Recovering the complete ordinary main with Type I

Take U=V=x^(1/5). Apply the unpresieved ordinary Vaughan identity to n in I (all n>V), and use the original exact F(n+2). In the notation of Lü--Wang--Wu v2 [§2.2, Proposition 2.1 and identity (2.3)](https://arxiv.org/html/2610.20242v2), but WITHOUT inserting their auxiliary R_Z or any other mask on n, it is exactly

    L H = T1 - T2 + T3 + O(sqrt(x) L^C),                     (4)
    T1 = sum_(d<=U) mu(d) sum_(n=dk in I) log k F(n+2),
    T2 = sum_(d<=U,ell<=V) mu(d) Lambda(ell) sum_(n=d ell k in I) F(n+2),
    T3 = sum_(d>U,r>V,d r in I) mu(d)c_V(r) F(d r+2),
    c_V(r)=sum_(ell|r,ell>V) Lambda(ell).

The difference from restricting to true primes p is only the ordinary prime-power count times the bounded F (and log weight). We do not use the LWW Type II estimates or their small-mark assumptions. This is an identity on the frozen score, not a transfer of a theorem formulated for all shifted primes to the rare rough cohort.

We record the required elementary prime-side summatory coefficients. For odd d let a(d)=mu(d)/phi(d), and zero otherwise. Its Dirichlet series is

    A(s)=sum_d a(d)d^-s = [1/zeta(1+s)] G(s),
    G(s)=(1-2^(-1-s))^-1 prod_(q>2) (1-q^-s/(q-1))/(1-q^(-1-s)).

For a fixed small eta>0 (e.g. eta=1/5), G(s) has absolutely summable Dirichlet coefficients with the weight n^eta: the q-local ratio is 1 - q^(-s)/[q(q-1)(1-q^(-1-s))], whose nonconstant coefficient absolute sum with that weight is O(q^(-2+eta)), and the q=2 factor is geometric. Also G(0)=2 Pi_2=C2. By the ordinary PNT for mu and its partial summation,

    sum_(m<=Y) mu(m)/m = O_A(log(2Y)^-A),
    sum_(m<=Y) mu(m)log(m)/m = -1+O_A(log(2Y)^-A) .

The constants of these limits follow from 1/zeta(1+s) at s=0 and its derivative; the PNT error makes the partial-summation tails converge with arbitrary logarithmic saving. Convolve these estimates with the absolute coefficients of G, splitting at sqrt(Y). The tail is power-small even after a factor log n or the absolute harmonic sum. It follows that

    S_mu(Y):=sum_(d<=Y) a(d) = O_A(log(2Y)^-A),
    L_mu(Y):=sum_(d<=Y) a(d)log d = -C2+O_A(log(2Y)^-A).     (5)

The same first bound holds for S_{mu,q}(Y):=sum_(d<=Y,(d,q)=1) a(d), uniformly in every odd prime q, because the Dirichlet series is obtained by dividing G(s) by (1-q^-s/(q-1)); its geometric inverse is uniformly absolutely bounded with the same small n^eta weight (q>=3). For even q no change. This is the useful uniform coprime cancellation, even when the prime q grows. For arbitrary Y>=1 the crude absolute sum is O(log(2Y)^C); we only invoke the strong bound when Y is polynomially large in x.

Apply (2) and its log-weight extension from §1 to T1, with d<=U. On odd d the condition n=0 mod d is N=2 mod d. The unconditioned main of the sum with log(n/d)=log n-log d separates exactly, giving

    T1 = S_mu(U) sum_(n in I) log n F(n+2)
                    - L_mu(U) B_F + O_A(x/L^A)
       = C2 B_F + O_A(x/L^A).                              (6)

The correction of the principal coprime mask was already paid in §1. Notice that one does not replace a signed weight by its absolute value in the main. All coefficient sums in front of the errors are at most logarithmic or log powers, absorbed by prior precision. The same argument applies at both slab endpoints.

For T2 the combined modulus m=d ell has size <=x^(2/5). Its absolute coefficient is <=sum_(ell|m) Lambda(ell)=log m, hence (2) controls the exact signed remainder. After taking the same unconditioned main, one obtains B_F times

    sum_(odd ell<=V) Lambda(ell) sum_(odd d<=U) mu(d)/phi(d ell).

For ell=q^j (q odd prime), the inner sum is exactly

    [S_mu(U) + S_{mu,q}(U/q)/(q(q-1))]/phi(ell),            (7)

with S_{mu,q}(Y)=0 for Y<1. This follows from phi(d ell)=phi(d)phi(ell) times q/(q-1) if q|d (squarefree d is the only relevant case); also sum_(q|d<=U) a(d)=-S_{mu,q}(U/q)/(q-1). The first term of (7) contributes O_A(L^-A) after summing Lambda(ell)/phi(ell)<<L^C. For q<=sqrt(U), the uniform bound of (5) on S_{mu,q} pays all those terms. For q>sqrt(U), the crude harmonic bound times the additional q(q-1) denominator gives a power-small sum: sum_j Lambda(q^j)/phi(q^j)<<log(q)/q. Thus the scalar is O_A(L^-A), and

                         T2=O_A(x/L^A).                    (8)

In particular the full Type-I principal part is *exactly the ordinary signed model main* C2 B_F. Combining (4),(6),(8) proves

                   H = C2 B_F/L + T3/L + O_A(x/L^A).      (9)

The main on the right is explicit in ordinary true prime-factor products and is independent of any true-prime side assumption. This is a proof of the actual Type-I part of the fixed S0 target; it is not a proof that the full H equals that main.

## 3. An additional exact cancellation inside T3

Expand the fixed coefficient c_V, writing r=ell k. Fix once and for all 0<epsilon<1/10 (e.g. epsilon=.01) and put X_0=x^(1/2-epsilon). In the portion

       T3^lo = sum_(d>U, ell>V, d ell<=X_0, n=d ell k in I)
                       mu(d)Lambda(ell)F(n+2),

we can use (2) directly on the *actual* combined modulus m=d ell, because its absolute number-weight over divisors is <=log m. This is the same true term with the original signed coefficients; it is not a new prime surrogate. As before even m gives zero, and the unit-main correction for odd m is power-small. The principal scalar is

    sum_(odd ell>V, ell<X_0/U) Lambda(ell)
                      sum_(U<d<=X_0/ell, d odd) mu(d)/phi(d ell).

The identity (7) applied at the two endpoints Y=X_0/ell and U gives the difference of those exact expressions. Both endpoints are at least U (ignore empty intervals), so the two S_mu terms have arbitrary log-small size. For q<=sqrt(U), both S_{mu,q}(Y/q) and S_{mu,q}(U/q) are evaluated at polynomially large arguments, uniformly, and for q>sqrt(U) the same extra q(q-1) denominator and absolute tail as §2 apply. Sum the positive Lambda(ell)/phi(ell) factor and choose the saving beforehand. Thus the entire principal scalar is O_A(L^-A). We conclude

                         T3^lo=O_A(x/L^A).                 (10)

The remaining exact signed term can therefore be written

    E = sum_(d>U,ell>V,d ell>X_0)
          mu(d)Lambda(ell) sum_(k>=1,d ell k in I) F(d ell k+2).

It has only the original weights and true arithmetic F. Necessarily k<=x^(1/2+epsilon), and it may include k=1. Combining (9)--(10),

                         H=C2 B_F/L+E/L+O_A(x/L^A).        (11)

The new deletion (10) actually cancels a positive-width subcritical factor region inside the original Vaughan Type II sum; no need to assume the full Type II has such cancellation. The remaining region is not covered by ordinary BV alone. Nor do the three programmable factors from the R118 upper-sieve estimate automatically exist for the arbitrary two modulus variables d,ell in this remaining term. For example if one uses a single genuine prime factor of F of height t>=1/8 as a small SW row and treats d,ell as two unsplit modulus slots of total height m, then the strong Pascadi (4.15) with first modulus group 1 forces 2t+2m-a<=1 and 2t+2m+3a<=2 for one of their heights a, hence m<=5/8-t<=1/2. This is a specific limitation of that direct two-slot strong-system application, not a proof that the weaker system or other dispersive estimates cannot work.

## 4. Fixed-scale quantitative meaning (no conditional prime law)

The ordinary bare product evaluation of R117 (routing) gives the constant coefficient of B_F: each squarefree j-prime product on this slab has mass (x/(2L)) J_j and its <=y marked factor incidence mass (x/(2L)) A_j, with the true prime-factor ordered simplex volume and the factorials stated there. Thus

    C2 B_F/(L S) -> h_ord = sum_(j=1)^7 (-1)^j (J_j-A_j/2).

In the certified ordinary D model of R117 the special triple is an actual true triple product of BARE integers and contributes +I/2 in these units, with I as in R118. Therefore h_ord=j_ord-I/2 exactly at the model coefficient level. This comparison is between bare true-factor model coefficients, NOT an identification of actual prime-side triple mass with its model. The certified R117 margin already gives h_ord<.021 using its certified upper D model and a compatible lower I rectangle estimate (as recorded by the lead). This is precisely the main of (11): the natural ordinary signed model is now independently recovered from actual Type-I arithmetic, rather than inserted by conjecture.

It follows from the audited R118 allowances that the following one-sided estimates on the SAME E would be sufficient (with fixed margin):

    E <= .080 Pi_2 x/L   infinitely often   [classical BFI+Wu],
    E <= .260 Pi_2 x/L   infinitely often   [full Pascadi special].

For the first, h_ord+.080<.101, below the .10810 allowance. For the second, h_ord+.260<.281, below .29176. Choose fixed sieve accuracies small enough to preserve these strict differences. The Type-I and subcritical-strip errors are negligible at this scale. Full cancellation E=o(x/L) is not required; nor is a high-level distribution theorem for all shifted primes. **Neither of these one-sided estimates on E is proved in this note.** All p+2 factor signs and the fixed W triple correction in C,D have remained unchanged. The genuine missing central signed arithmetic correlation is now explicit in the finite prime-product F and its two-large-factor Vaughan residual. There is no twin-prime or ordinary Collatz proof.
