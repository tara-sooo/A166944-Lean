# Removing genuine high prime factors: exact orientation failure and positive transfer of local roughness

We examine factor removal on the actual positive ordinary prime source, rather than transferring a model prime weight to a new integer. A fixed original shift does not preserve even its necessary modulo-six primality condition. This obstruction occurs on a positive, explicitly selected fraction of the genuine two-band prime source already proved. On the other hand, by an admissible positive restriction of the actual removed prime labels, the correctly oriented eligible neighbor of the residual can inherit all small-prime nondivisibility of the original true prime, through a cutoff growing like log log x. The true primality gate itself is not transferred. This result distinguishes a positive arithmetic transfer of local information from the missing prime-isolating transfer.

## 1. Exact factor-removal relation

Let p>3 be an actual prime, and let N=p+2 be unit-six rough as in the genuine R108 two-band source. Since p and N are both units modulo 6, p==5 mod6 and N==1 mod6. Take any product A of designated actual prime factors of N, and write

    N=A n,       p=A n-2.

The residual n is a genuine integer from this very row. For a unit-six integer m write e(m)=1 or -1 for its sign residue modulo 6 and D(m)=m-2e(m); the latter is the eligible neighbor for a prime m, but may also be evaluated as an integer expression. Since e(N)=1, e(n)=e(A).

If A==5(mod6), then n==5(mod6), so

    n-2==0(mod3).

For the polynomial-high residuals in the source, n-2 is positive and greater than 3, hence actually composite. Thus simply dropping the indicated factor(s) from both N and the original shift expression and keeping the old shift -2 cannot produce a true prime at all on this orientation. If n itself is prime, its *correct* eligible neighbor is n+2, not n-2. In the other orientation A==1(mod6), n==1(mod6) and n+2 is the necessarily composite wrong neighbor; the eligible neighbor is n-2. These assertions are deterministic on every genuine source row, not upper bounds averaged over hypothetical factorizations.

Crucially the orientation A==5(mod6) occurs on a positive part of the actual already proved R108 source. Its unconditional theorem with two true primes in specified disjoint polynomial bands permits arbitrary bounded joint weights w(q1,q2) on those actual two prime labels, with a lower proportional to their reciprocal totient weight. Restrict q1==5(mod6) and remove A=q1, or restrict q1==5,q2==1(mod6) and remove A=q1 q2. Ordinary fixed-residue prime Mertens gives a fixed positive fraction of the original band's genuine reciprocal mass in either case. Thus the proved lower still gives >>x/L^2 actual true p on the restricted source. Every such row fails the same-minus-two prime test after that removal. In the first removal case the residual also contains q2 and other factors, so it is already composite; in the two-factor removal case we make no primality assertion on the residual.

The same deterministic obstruction holds on the new generalized one-pin Chen source when it is available in its uniform nonnegative q-weighted form: select q==5(mod6), A=q, and n=N/q then has the genuinely prescribed P1/P2 alternative. If n is prime, the old-shift n-2 is still definitely composite. For this sharper P1/P2 residual statement we use only the genuine one-pin theorem if separately proved with that specified q support; it is not obtained by relabelling the R108 residual as prime.

This is a genuine positive-source control against transferring the fixed shift without respecting its arithmetic orientation, not a counterexample to a theorem asserting the existence of a correctly switched prime neighbor.

## 2. Exact local criterion and positive compatible transfer on the same rows

More generally, let sigma=e(A)=e(n). For a prime l not dividing A, the true gate p prime and large implies

    A n-2 !=0(mod l),   equivalently n !=2 A^(-1)(mod l),

if l is smaller than p. The correct candidate eligible neighbor D(n)=n-2sigma is not divisible by l whenever the extra congruence A==sigma(mod l) is imposed. For l>=5 the two forbidden residue classes coincide **if and only if** A==sigma(mod l). If A fails that condition, knowledge that p is not divisible by l alone cannot force D(n) not divisible by l: the residue n==2sigma is then a compatible counter-residue modulo l. This is a precise local criterion, not an analogy with an unconstrained prime label.

Fix any C>0 and put Y=C log log x, Q the product of all primes <=Y (including 2 and 3 for large x). Choose the genuine removed factor/product in one of the two prescribed uniform sign classes

    A==sigma (mod Q),      sigma=+1 or -1.

Then automatically n==sigma(mod6) and the true prime p=A n-2 obeys

    sigma p == n-2sigma = D(n) (mod Q).

As p>Y is prime, this proves on every such row that D(n) is Y-rough. The same real original prime gate, after respecting the correct orientation, supplies the asserted local nondivisibility without any prime distribution assumption about the residual itself.

These extra actual labels retain a genuine positive lower in R108. The modulus Q is at most a fixed power of L=log x, since log Q is O(Y). For one large prescribed prime band, standard Siegel--Walfisz in reduced classes, followed by partial summation, gives uniformly in a reduced residue b modulo Q

    sum_{q in [x^alpha,x^beta], q==b(Q)} 1/(q-1)
      = [log(beta/alpha)+o(1)]/phi(Q)

for fixed 0<alpha<beta. Here the error may be made an arbitrary inverse log power before division by the polylogarithmic phi(Q); in particular the relative main is positive uniformly. No GRH is used.

For A=q1 restrict w(q1,q2) to q1==sigma(mod Q) and leave q2 in its full designated band. The genuine harmonic weight is a positive constant times 1/phi(Q). For A=q1 q2, sum first over each actual q1 in its band, then impose the unique reduced q2 class sigma*q1^(-1)(mod Q) in the second disjoint band. The same uniform Siegel--Walfisz main gives the same positive harmonic scale 1/phi(Q), not 1/phi(Q)^2. This is precisely an arbitrary joint weight on the two actual prime labels permitted by the R108 BFI theorem; no factorization of that joint weight into independent label functions is needed.

Its proven lower is the actual root mass c x H_Q/L^2-O_A(x/L^A) for a freely large fixed A in the remainder. Since H_Q asy1/phi(Q)>=L^-O(1), choose that remainder precision after the fixed C. This gives genuinely

    >> x/[phi(Q)L^2]

distinct true parent primes in each orientation with the stated two prime bands, original roughness and factor-count bound, and with the correct residual eligible neighbor D(n) also Y-rough. The original source has unique designated factors, so this is a root count, not a new independent multiplicity supplied by many removable products. The same argument for a genuine one-pin P1/P2 residual theorem with this uniform q-weighted BFI lower would preserve its P1/P2 alternative on the positive class q==sigma(mod Q); the genuine prime branch n is still not isolated.

Thus on the **same positive actual source** there is an exact arithmetic transfer of the local roughness information through a growing cutoff, with a fixed prescribed orientation. It is much weaker than transfer of true primality. There is no implication that D(n) is prime: this integer may be large and composite with all factors exceeding Y, and n itself may be composite in the given source.

## 3. Cutoff and weight limitations

At the present BFI lower with arbitrary fixed inverse-log remainders the above construction works for every fixed C in Y=C log log x, choosing the required precision afterward. To take Y a fixed power of log x makes Q=exp(log(x)^{positive power+o(1)}) and the prescribed prime residue family can have smaller than every inverse-log harmonic mass. The existing BFI remainder statement alone does not pay that scale, even if an ordinary prime class estimate were available. To retain a true positive lower at such a cutoff needs a new relative rare-coefficient estimate, or a different way to impose the required local information. We do not infer high roughness by setting C to grow in a fixed-parameter theorem.

Nor can one append an unrelated fixed or polynomial predecessor profile to the unweighted BFI source without rechecking the actual progression residues and factorability. The positive lower here is on its original genuine two-band carrier (or the independently established one-pin carrier under its own stated uniform weight conditions). The orientation obstruction itself is pointwise and applies unchanged to every additional weight or genuine profile if such a source is already available.

The unconditional positive part of the proof is the original R108 true-prime two-band lower restricted by genuine prime-label residue classes and the exact congruence relation above. No substitution of a rough model for the original parent prime is made. The new construction demonstrates what survives a correctly oriented factor removal, and exactly what does not survive a fixed-shift removal. It supplies no genuine independent positive twin endpoint, no true-prime guarantee for both residual integers, and no ordinary Collatz conclusion.

