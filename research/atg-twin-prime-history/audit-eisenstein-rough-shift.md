# Actual Eisenstein norms immediately above a prime, with every divisor above a power

Independent audit, 2026-12-27. This is a partial theorem about primes in a dyadic interval, not a twin-prime theorem. No ATG theorem is assumed in its proof.

## 1. A true primitive norm with no small prime divisor

Write L = log X. There are absolute c>0 and eta0>0 such that for each fixed eta in (0,eta0) and all sufficiently large X,
\[
 \#\{X<p\le2X:\ p\equiv5\pmod6\text{ prime},\quad
 p+2\text{ squarefree},\quad \ell\mid p+2\Longrightarrow
  \ell > X^\eta,\ \ell\equiv1\pmod3\}
 \ \ge {cX\over \sqrt{\eta}\,L^2}.                 \tag{1}
\]
Here and below the variable in the implication is a prime. All prime factors are split in the *same fixed field* Q(sqrt(-3)). There is a uniform matching upper bound up to an absolute constant as eta decreases. No claim is made that p+2 itself is prime, or even that it has at most two prime factors.

**Proof.** Fix a small positive epsilon, then a large fixed u depending on epsilon; take eta0 sufficiently smaller than epsilon/u. For p as in (1) sieve m=p+2 simultaneously by two disjoint colors. The inert color I is the set of primes l>=5, l=2 mod 3, up to zI = X^(1/2-epsilon). The split color S consists of primes l=1 mod 3, up to zS = X^eta. The available levels are DI=X^(1/2-2u eta), DS=X^(u eta); the product, including the fixed modulus 6, is strictly within the ordinary Bombieri–Vinogradov level. In either color the point density is g(l)=1/(l-1), by prime distribution in the class p=-2 mod l. Conditional on p=5 mod 6, the two Mertens products have sizes comparable to 1/sqrt(log zI) and 1/sqrt(log zS), with absolute constants. Both are legitimate half-dimensional sieves (inert and split primes have exactly half Mertens density).

Use upper and lower half-dimensional Rosser weights for each color. For their evaluated indicators U>=I>=D, the vector lower bound for the intersection is D_I U_S - U_I(U_S-D_S), pointwise: subtract from I_I I_S and group (I_I-D_I)U_S, (U_I-I_I)(U_S-I_S), U_I(I_S-D_S), all nonnegative. With s=log DI/log zI=1+Theta(epsilon), the half-dimensional lower function satisfies f(s) comparable to sqrt(epsilon), the upper F(s) stays bounded, and F(u)-f(u) tends to zero as u tends to infinity. In the independent product model for the Euler weights the upper mass for color S is at least its true Mertens product; thus after division by both Mertens products the main lower bound is at least
\[
 f(s)-F(s)\{F(u)-f(u)\}-o(1) \ \gg \sqrt{\epsilon}.
\]
Choose u after epsilon so the difference term is small. The signed weights multiply through the disjoint color decomposition (each squarefree modulus has at most one such pair), and the standard bounded Rosser-weight remainder is controlled by BV. For the prime count use the usual dyadic partial summation; all constants here are fixed before X grows. This gives at least C sqrt(epsilon/eta) X/L^2 survivors with absolute C for small epsilon. For the estimates on f near 1 see [Iwaniec, The half dimensional sieve](https://matwbn.icm.edu.pl/ksiazki/aa/aa29/aa2914.pdf) and the half-dimensional differential-difference formulas in [Lin et al., Lemma 4](https://www.mdpi.com/2075-1680/14/7/532).

Every survivor has no prime factor below X^eta. Those divisible by a square are O(X^(1-eta)+sqrt(X)) by summing X/l^2+1, negligible for fixed eta. For the remaining m, its class 1 mod 3 forces an even number of inert factors. If there are any then exactly two, q<=r, since both exceed X^(1/2-epsilon). Write m=cqr. We have c<=3X^(2epsilon); all its factors are split and >X^eta. For fixed c and q, the forms r and cqr-2 are both prime; a dimension-two Selberg upper bound, with log(X/(cq)) comparable to L, gives
\[
 O\left({X\over c q L^2}\prod_{\ell\mid cq}\{1+O(1/\ell)\}\right).
\]
The singular multiplier is 1+o(1) because for fixed eta there are O(1/eta) factors and none smaller than X^eta. Here q lies between X^(1/2-epsilon) and sqrt(3X); the sum of 1/q is O(epsilon). For the remaining c the upper bound for their reciprocal sum is
\[
 \prod_{X^\eta < \ell \le 3X^{2\epsilon},\ \ell=1\bmod3}(1-1/\ell)^{-1}
 \ll \sqrt{\epsilon/\eta}.
\]
Thus bad survivors cost at most C' epsilon sqrt(epsilon/eta) X/L^2. Choose epsilon absolutely small relative to the absolute constants in the lower and upper bounds, *before* u and eta0 are fixed. This proves (1). For the matching upper bound, screen the inert primes only to X^(1/8) and the split primes to X^eta with upper half-dimensional sieves, for instance at levels X^(1/4) and X^(1/8). Their product fits BV. For small eta both upper functions are bounded and the products give O(X/(sqrt(eta)L^2)). This upper argument does not require squarefreeness. A prior norm-set approach without this simultaneous split-factor roughness is discussed in [Fuchs, Hsu, Rickards, Schindler, Stange, section 3](https://arxiv.org/abs/2504.20289).

## 2. What this says about the positive theta atom

Let a(n)=sum_(d|n) chi_(-3)(d), the number of integral Eisenstein ideals of norm n. On the full population in (1), a(p+2)=2^omega(p+2)>0: none of these rows has vanished by an inert factor. On squarefree integers in the class 1 mod 3 the condition a(n)=2 mod 4 is exactly n prime: an inert factor makes a zero, while a split factor contributes a factor of two. In particular the atom is not the same thing as positivity of the representation number. No negative or extraneous observer places are needed for this formulation. The polynomial a(4-a)/4 is a valid indicator **only when omega<=2**; it need not be nonnegative on (1).

There is a shorter concrete target for a comparison argument. Define S_b(X) to be the count on the left in (1) with threshold X^b. At b=1/2-epsilon, 0<epsilon<1/10, a false row must be p+2=qr with both primes split and X^(1/2-epsilon)<q<=r. The same two-linear-form upper bound, now with c=1, bounds their count by C epsilon X/L^2 with an absolute C. So, e.g., a uniform positive lower bound S_(1/2-epsilon)(X) >= c sqrt(epsilon) X/L^2 for arbitrarily small *fixed* epsilon on unbounded X would give real twin primes. This is only a sufficient condition; even the proposed cardinality scale is not a logical consequence of infinitely many twins.

The proof of (1) does **not** give that comparison: making both sieves reach the square-root threshold with their original BV product budget fails. After imposing the inert conditions, a second use of BV for ordinary shifted primes is not a distribution theorem for the remaining thin sequence. In particular deleting divisors of polynomial size changes the natural logarithmic scale of a norm-counting sequence; a multiplicative small-divisor density with an unexamined negligible remainder is not a substitute. A simultaneous lower comparison (or a different positive-atom argument), not a further translation of the theta identity, is missing.

## 3. Actual Laplace spectrum and a quantitative limitation at its zero endpoint

This section is on the **same** real subset as (1), not on an independent-prime stochastic replacement. Let
\[
 M_{\eta,t}(X)=\sum_{p\ {\rm in}\ (1)} t^{\Omega(p+2)},\qquad
 s=\tfrac12\log(1/\eta).
\]
For every fixed real t>0 there are constants c_t,C_t>0 such that for all sufficiently small eta and all sufficiently large X (depending on eta,t),
\[
 c_t e^{ts}\ \le\ {L^2\over X}M_{\eta,t}(X)\
       \le C_t(1+s)^2 e^{ts}.                                 \tag{2}
\]
In particular for the uniform distribution on the primitive-norm population (1), its normalized log Laplace transform at fixed theta, divided by s, tends to exp(theta)-1, in the iterated sense X large first and then eta down to zero. The typical number of split prime factors is (1+o(1))s in probability. For any fixed v>0, the probability of a fixed-width window about vs (width at least the constant in the proof below; moving its endpoints by constants does not affect the rate) has logarithm divided by s tending to minus
\[
 I(v)=v\log v-v+1 .
\]
In particular no positive-proportion subset at bounded factor count can be deduced by ignoring the split multiplicity in the supply (1).

**Upper bound.** Among inputs with exactly j factors let the largest be r and the product of the other j-1 be d. The forms r, dr-2 are prime, their summation length is comparable to X/d, and log(X/d) >= L/j-O(1). The ordinary two-form upper sieve thus bounds this count by
\[
 (C+o_\eta(1)) j^2 {X\over L^2}
       { (s+o_\eta(1))^{j-1}\over(j-1)!} .
\]
Here the sum of 1/q over split primes between X^eta and 3X equals s+o_eta(1); the singular factor of d is uniformly 1+o_eta(1). For fixed eta there are only O(1/eta) relevant j. Sum with weights t^j and use the first two factorial moments of the exponential series, which proves the upper bound in (2).

**Lower bound, with *actual* marked split prime factors.** Keep epsilon and u of the proof of (1) fixed once and for all. Take a fixed small eta1 as in that proof, then fix 0<xi<u eta1/2. Given t, choose a constant A>2(t+1). Choose b>0 much smaller than both eta1 and xi/A, and let 0<eta<b. For j up to A(s_b+1), with s_b=half log(b/eta), let d range over squarefree products of j split primes in (X^eta,X^b] satisfying d<=X^xi. Their harmonic mass is at least a fixed multiple of s_b^j/j! for each sufficiently large X. Indeed the total harmonic mass before the product cutoff is that value times 1+o_eta(1) (sample ordered primes with weights 1/q and discard repetitions). In the normalized sample the mean of log d/L is at most
\[
 (1+o_\eta(1)){j(b-\eta)\over 2s_b} ;
\]
Mertens and partial summation in the fixed class 1 mod 3 suffice. For sufficiently small eta, Markov leaves a positive fraction under xi. The case j=0 uses d=1.

For this whole collection of d, require p=-2 mod d and apply the proof of (1) to the residual m'=(p+2)/d, screening inert primes to X^(1/2-epsilon) and split ones to X^eta1; omit primes dividing d from both screens. This is an **aggregate** lower bound, not a uniform asymptotic in an individual progression. The vector estimate has main weight sum_d 1/phi(d) times the previous lower bound at eta1: removing the finitely many d-primes from the split Euler product changes it by 1+o_eta(1). Its combined modulus is now at most 6 X^(xi+1/2-u eta1), still below BV. For a fixed combined squarefree modulus, color disjointness fixes the inert portion; choosing which of its split prime factors belong to d has multiplicity at most 2^(O(1/eta)), harmless in the stated order of limits. The residue is still p=-2 modulo the odd part and p=5 mod 6. This explains why the previously unused conductor is enough; no marked-prime independence hypothesis is being invoked.

Every surviving m' has positive size at least X^(1-xi). Since d=1 mod 3, m' is still 1 mod 3. Non-squarefree m are discarded at total cost O_eta(X^(1-eta)+sqrt(X)), counting multiple possible d with the same constant 2^(O(1/eta)). If any inert prime remains, m'=cqr with the two large inert primes as in section 1. For fixed d,c,q sieve r and dcqr-2, now with weight X/(dcq L^2); if r is possible then r>X^(1/2-epsilon), so the dyadic logarithm of its interval remains comparable to L. The earlier reciprocal upper bounds on q and split c are unchanged since c<=3X^(2epsilon)/d. All these bad rows cost O(epsilon sqrt(epsilon/eta1) X/L^2) times sum_d 1/d, still smaller than the positive raw main term. We retain
\[
 \gg_t {X\over L^2}{s_b^j\over j!}
\]
inputs with exactly j split prime factors in the marked band and all remaining ones above X^eta1. A retained squarefree m has at most one such d, as its residual has **no further primes in the band**. There are between 1 and J further factors, where J=ceil(2/eta1) is an absolute fixed constant. Thus t^Omega is at least min(t,t^J)t^j. The populations for different j are disjoint; summing the exponential series up to A(s_b+1) retains a fixed fraction of exp(t s_b). As s_b=s+half log b, this proves (2). Using a single j=floor(vs) and Stirling also furnishes the stated local exponential lower estimate in the interval [j+1,j+J]; the upper bound just proved at each j' in that interval gives the upper estimate. More generally any integer interval of width at least J starting at vs+O(1) works by shifting j by a constant. Concentration follows directly from (2) with t slightly above and below one.

This controls all fixed positive real tilts, not the first nonzero coefficient of the ordinary factor-count polynomial. True prime rows altogether are O(X/L^2) by the ordinary upper-bound twin sieve; deleting every one of them changes M_eta,t by only O(t X/L^2), while e^(t s) tends to infinity for each fixed t>0. Hence an estimate at this exponential or fixed-relative-constant scale for every t>0 cannot imply the desired atom. A bound reaching the first coefficient or a same-input independent ATG comparison is still required.
