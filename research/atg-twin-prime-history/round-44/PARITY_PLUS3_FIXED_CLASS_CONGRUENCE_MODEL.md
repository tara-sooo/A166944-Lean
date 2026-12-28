# R44: congruence distribution for the +3 endpoint, fixed cyclic residue, and negative-neighbor sieve

This checks the congruence input, and the actual Cramér-model mass, with the **original full #011 weight A(u)**. It does not replace its parity or ordinary-slot support, and does not claim the Type II prime extraction on the new endpoint. Source: [#011 primary, build/sections/06-congruences.tex](https://raw.githubusercontent.com/openai/math/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/build/sections/06-congruences.tex), pinned commit 0364b3e06d1c3b91010358658966a9ae79491f15 (Theorem 7.1 in the compiled paper). We refer to its exact TeX labels below.

## 1. The actual fixed class and local roots

Let N=2u+3, P=N-2=2u+1. Fix a sufficiently large prime M>3, independent of x, and a primitive residue a modulo M excluding 2,3. Put Q=6M. The requested fixed class is N=1 mod 6, N=a mod M. The full original weight w(u)=A(u)Psi(u/x) remains unchanged before applying this class; write X_A=sum w. All its prime factors are >=L^20, L=log x, hence on its support u is a unit modulo Q for large x. In particular u is odd. The requested class is equivalent on this support to the **single unit class**

    u=b (mod Q),  b=1 (mod 2), b=2 (mod 3),
                  b=(a-3)/2 (mod M).

The p=3 distinction is important: N is a unit modulo 3 for *all* these u, but P is divisible by 3 exactly at u=1 mod 3, so it is the fixed b=2 mod 3 restriction that removes this negative-neighbor obstruction. N and P are both odd. At M both are units because a is a primitive (hence nonzero) residue and a!=2; u is a unit because a!=3. Thus the fixed class already handles all primes dividing Q. Its main mass factor is 1/phi(Q)=1/(2(M-1)), not 1/Q, since the original support consists of units.

For any p not dividing Q (therefore odd p>=5), the divisibility roots of N and P are -3/2 and -1/2 modulo p, respectively. These are distinct units. Thus when both bad conditions are present their union has unit-space density 2/(p-1); otherwise a single one has density 1/(p-1). A squarefree simultaneous pin product cannot use the same p to divide both N and P. The fixed residue a is not itself a condition that all prime factors of N lie in the cyclic class. Such a further restriction is not inserted into w in this note.

The original parity A(u)>0 implies Omega(u) is odd and Omega(2u) even. This remains true with the fixed b. It pertains to 2u=P-1, the predecessor of the **lower** endpoint P, not to N-1. We do not alter that statement to claim even multiplicity immediately below the new upper endpoint.

## 2. Weighted uniform fixed-class remainder

For squarefree d coprime to Q define, for an arbitrary unit residue c modulo d,

    r_Q(d,c) = sum_{u=b mod Q, u=c mod d} w(u)
                      - X_A/(phi(Q) phi(d)).

For every fixed 0<vartheta<1/2 and D>0 the original proof, with the precise weighted changes below, yields

    sum_{d<=x^vartheta, d squarefree, (d,Q)=1}
        tau(d) max_{c unit mod d} |r_Q(d,c)|
       <<_{Q,vartheta,D} x L^{-D} + (X_A/phi(Q)) L^{-17}.              (1)

In the unweighted version the last exponent is -18, as in the original Theorem 7.1. All constants can depend on the fixed Q, the original geometry and smooth cutoff, not on later proxy precision. Q is not allowed to grow in this statement. In particular d=1 has no principal correction for large x, so

    X_Q := sum_{u=b mod Q} w(u)
       = X_A/phi(Q) + O_{Q,D}(x L^{-D})                               (2)

for every fixed D, and one may equivalently use X_Q/phi(d) as the main in (1) after absorbing the totient harmonic sum. By original Lemma 5.2 this is a genuine positive fraction asymptotically, since X_A >= x L^{-C_A}.

**Character reduction.** The CRT combination of b and c is one unit class modulo the squarefree modulus Qd. Apply the exact orthogonality formula (cg:characters) to Qd. This formula is valid also for even squarefree moduli; the original restriction to odd d merely came from the original affine root. Every u of the support is a unit modulo the fixed Q, so the principal correction involves only (u,d)>1. With tau weighting,

    sum_{h<=x^vartheta} mu^2(h) tau(h)/phi(h)
        <= prod_{p<=x^vartheta}(1+2/(p-1)) << L^2.

For a fixed u use a union bound over p|u, with factor 2/(p-1) after writing d=ph. The support bound gives sum_{p|u}1/(p-1)<<L^{-19}/log L since each p>=L^20 and u<=2x. Nonnegativity of w thus bounds the total principal correction by O((X_A/phi(Q)) L^{-17}). Without tau use the original one-log Euler bound and obtain -18.

**Nonprincipal analysis with the unchanged convolution.** For fixed Q all prime factors of u, and hence of any factorization pr=u, exceed the primes of Q. The slot-deletion convolution (cg:prime-convolution) is unchanged:

    A(u)=sum_{pr=u, p in Q_0} b_0(r),    |b_0(r)|<=L^{B_0}.

The deleted ordinary prime carries no group parity or group damping; the positivity and parity conditions remain on the true residual. On contributing dyads P_0,R_0 satisfy P_0 R_0~x and P_0,R_0>=x^c0 for fixed c0>0, just as (cg:factor-ranges). For a character mod Qd decompose its unique primitive conductor f=f_0 f_1 with f_0|Q, f_1|d, and put h_1=d/f_1, with (h_1,f_1)=1. The induced unit masks on primes of Q cost nothing on the actual support. The remaining mask is (pr,h_1)=1, and

    1/phi(Qd) = [phi(f_0)/phi(Q)] / (phi(f) phi(h_1)),
    tau(d)=tau(f_1)tau(h_1).

There are only finitely many f_0|Q. The triangle bound is independent of the chosen residue c, since the orthogonality class phase has modulus one. Thus a maximum over c is already covered, rather than a separate sum over these classes. Characters with f=1 are exactly the handled principal case. Prime 2 being present in Q causes no new conductor or masking problem; primitive character large sieve and SW apply to all the relevant conductors.

For f on a dyad F<f<=2F, use tau(f_1)<<_epsilon F^epsilon, and repeat (cg:large-sieve-bound), with the exact Fourier inversion of the fixed smooth Psi and the actual h_1 masks. The bound for this conductor dyad is

    x L^{B_0} F^epsilon
       [ F^{-1}+P_0^{-1/2}+R_0^{-1/2}+F/x^{1/2} ].

The factor h_1 harmonic sum costs at most L^2, not a power of x. Choose fixed epsilon>0 sufficiently small that epsilon vartheta<c0/4 and (1+epsilon)vartheta<1/2. Then, putting the large-conductor cutoff L^K with K chosen sufficiently large after these constants and D, this sum is O(xL^{-D}), including the factor and conductor dyads. The range Q x^vartheta for f differs from the old x^vartheta bound only by a fixed constant.

For 1<f<=2L^K (including fixed nonprincipal factors of Q), fix r and repeat (cg:small-prime-sum) on the same actual large prime band Q_0. SW still gives P_0 L^{-A} for arbitrarily large fixed A. Deleting primes p|h_1 removes only O(1) terms since p>=x^c0; the r-mask only decreases the absolute bound. The bounded sums over the small conductors, the tau(f_1) factor, and the h_1 Euler bound cost fixed log powers, absorbed by choosing A large. This completes (1). The sign of the affine shift does not occur anywhere in the nonprincipal argument. Its only use was choosing an actual unit root in the orthogonality reduction.

## 3. Simultaneous positive sieve for the two endpoints

For y>1 define

    K_2^Q(y) = prod_{p<=y, p not dividing Q} (1-1/(p-2)),

and for z>1 put

    V_1^Q(z) = prod_{p<=z, p not dividing Q} (1-1/(p-1)),
    S_Q = (Q/phi(Q)) prod_{p not dividing Q} (1-1/(p-1)^2).

The latter convergent product is strictly positive. Then V_1^Q(z)~S_Q e^{-gamma_E}/log z by Mertens. In particular relative to the fixed-class mass X_Q, S_Q includes the already-known unit residues at all primes of Q when converting to the usual unrestricted prime normalization. There is no additional 1/3 or p=M sieving penalty. For y<=z, the independent unit-space model for simultaneous z-rough N and y-rough P has exact local product

    V_1^Q(z) K_2^Q(y).

To apply (1), a pin at an active p is either one root or the union of two roots. Expanding a squarefree selected pin product d therefore gives at most 2^omega(d)=tau(d) actual residue classes, by the distinctness and unit calculations of section 1. No independence between the two forms under the true weight has been asserted; (1) pays their combined arithmetic remainders.

For example take y=L^A with A>0 fixed and z=W=exp(sqrt(L)), the original macro roughness scale. The mean number of model bad conditions is O(log log z)=O(log L). Ordinary consecutive Bonferroni at an even degree h of order C log L bounds the model interval to relative precision of any desired fixed log power: the factorial tail at mean O(log L) is at most exp(-c_C log L), and the model surviving product is >=L^{-C'} with fixed C'. Making C large gives arbitrarily strong fixed log precision. Each selected pin product has d<=W^{h+1}=x^{o(1)}, so (1) applies; its fixed principal ceiling X_A L^{-17} is negligible compared with X_Q V_1^Q(W)K_2^Q(y), comparable in size to X_A/(sqrt(L) log y). This proves on the actual full original A:

    sum_{u=b mod Q} w(u) 1_{P^-(N)>W} 1_{P^-(P)>y}
        = (1+o(1)) X_Q V_1^Q(W) K_2^Q(y).                           (3)

The fixed Q roots have already been excluded. The same proof works with both cutoffs fixed log powers, or with any specified subset of the active primes as bad, including selection by a fixed cyclic prime class. The model in that latter case uses the corresponding restricted local factors; it does not enforce classes of unobserved large prime divisors.

For a small fixed power z=x^b and y=L^A, use the imported block sieve (original §8.1, Lemma 8.1) with the union bad condition where both roots are active. Its g(p) is either 1/(p-1) or 2/(p-1), bounded away from one, with uniformly bounded sums over (v,v^2]. The remainders are bounded by (1) through the same tau(d) expansion. Choose an even h of order c/b for sufficiently small b, so b(4h+2)<vartheta. Then the block sieve gives on the actual fixed-class cohort

    sum_{u=b mod Q} w(u) 1_{P^-(N)>x^b} 1_{P^-(P)>y}
       = X_Q V_1^Q(x^b)K_2^Q(y) (1+O(e^{-c'/b}))
              + O(xL^{-D}+X_A L^{-17}).                              (4)

Here the fixed residue symbol b in u=b mod Q and the positive tiny exponent b in x^b may of course be renamed independently. This is the positive initial sifted mass for the new shift, with the correct fixed-class and negative-neighbor factors; it is not prime extraction.

## 4. An actual weighted Cramér-model atom, and its limitation

For the macro cutoff W define the integer model

    C_W(N)= [1/(L V(W))] 1_{P^-(N)>W},
    V(W)=prod_{p<=W}(1-1/p).

Replacing L in this definition by log N changes it relatively by O(1/L) on the support. Multiply (3) by 1/(L V(W)), a factor of order L^{-1/2}. This proves the actual weighted model sum

    sum_{u=b mod Q} w(u) C_W(N) 1_{P^-(P)>y}
      = (1+o(1)) [X_A/phi(Q)] S_Q K_2^Q(y)/L.                       (5)

All weights and integer divisibility tests in (5) are on the same original support with its exact parity. The main is strictly positive and comparable to X_A/(L log y), for fixed Q and y=L^A. It is the *model atom*, with the fixed cyclic residue a enforced, **not** the count with 1_{N prime}. The latter would follow only from a separately justified adapted extraction/proxy comparison; neither a prime atom nor a twin pair may be inferred from (5) by identity. In particular (1) does not authorize applying a new multiplier demanding all prime factors of N be in the primitive class a beyond the actual supported divisor tests; such a comparison needs its own proof.

This completes the original congruence-theorem transfer, its fixed prime 2,3,M checks, and the precisely normalized same-population model mass. The +3 Type II/negative-neighbor prime extraction and any all-factor cyclic-class amplification remain separate inputs under audit. Twin-prime infinitude is not proved.
