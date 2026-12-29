# Round 67 — moving-temperature local versus high-factor signed balance

This extends the arithmetic R67 fixed-temperature actual local soft comparison to the very same moving temperature for which R66 calibrates the entire true history. It supplies a signed local difference larger than the natural twin scale, and identifies its compensating high-factor difference. Neither difference by itself gives a new terminal. Analytic inputs: R55's actual moment law, R67's application of the public #011 uniform block sieve and classical BV, and R66's actual moving-temperature result (with its stated external dependencies). We do not use a twin main term.

Put L=log X, H=log L, W=F_23 the actual complete additive history count, c=c_F>0, lambda=bH/L with fixed b c>4. Use the uniform genuine prime-root population P of (X,2X] primes and uniform six-unit ordinary integers A in the same dyad. In the prime population take n=D(p), in the ordinary one take n itself. Except a bounded small label, W(p)=W(D(p)), including both endpoints of a true terminal pair. Let Y=exp(tau/lambda), with a sufficiently small fixed tau>0 chosen below. For q>3 prime put r_q=exp(-lambda W(q)) and

    U_Y(n)=prod_{5<=q<=Y} r_q^{v_q(n)},
    U(n)=exp(-lambda W(n)),
    C_i=E_i U_Y,   S_i=E_i U,   B_i=C_i-S_i >=0 (i=A,P).

Then, writing

    a(tau)=exp(- integral_0^tau (1-e^(-c t))/t dt),
    d_F=sum_{q>3 prime} W(q)/(q-1)^2 > 0,

we prove

    C_A -> a(tau), C_P -> a(tau),
    C_A-C_P = lambda a(tau) d_F + o(lambda),                 (1)
    B_A-B_P = lambda a(tau) d_F + o(lambda).                 (2)

All variables are evaluated on the same respective actual populations. In (2) the high-factor loss has the opposite effect in reconstructing S_A-S_P=(C_A-C_P)-(B_A-B_P), and so cancels the positive local difference at scale H/L. In fact R66 gives S_P-S_A=t_X+O(L^(-1-delta)), with t_X the genuine terminal-root fraction. Thus a positive local bias larger than the terminal atom is quite compatible with no new terminal.

## 1. Actual moving-cutoff valuation products at o(lambda) precision

The full independent valuation factors at q>3 for ordinary units and prime-shifted integers are the R67 factors

    M_A(q)=(q-1)/(q-r_q),
    M_P(q)=1-(1-r_q) q/((q-1)(q-r_q)),
    M_P(q)/M_A(q)=1-(1-r_q)/(q-1)^2.                     (3)

The issue is not these formal factors but the error after using the moving cutoff. We show on the actual populations

    C_i=prod_{5<=q<=Y} M_i(q)+o(lambda).                     (4)

First fix a finite Q0. At each q<=Q0 retain the exact prime-power valuation by expanding

    r_q^{v_q(n)}=1-(1-r_q) sum_{j>=1} r_q^{j-1} 1_{q^j|n}.

Its absolute coefficient sum is <=2, uniformly (including r_q=1). Truncate each at q^j<=L^C for a sufficiently large fixed C. The discarded expectation is o(lambda): 1-r_q<=lambda W(q) and the tail of sum of actual q^j-divisibility probabilities is O(L^-C) by BT for moderately sized powers and direct integer counting beyond a fixed power of X. The same upper for ordinary units is immediate. All low combined pin moduli d are polylogarithmic in X, with total absolute coefficient bounded in terms of fixed Q0; allowing their polynomial-in-log range in the remainder is harmless.

For Q0<q<=Y first use the distinct-factor weights r_q^{1_{q|n}}. Independently select each such q as a forbidden root with probability 1-r_q; the conditional product is the probability that n avoids this random set of actual roots. Use the uniform block sieve of public #011 (the same fixed source `07-extraction.tex`, lemma ex:block-sieve, as audited in R67), with an even parameter h comparable to C_h H, C_h a sufficiently large fixed constant. Its relative error is O(e^-h), with coefficient bounds and squarefree support e<=Y^{4h+2}. At an actual prime root the two signs of the root give two separate reduced classes modulo 6 d e; the forbidden-root density at q is 1/(q-1). On ordinary units it is 1/q. All these local densities obey the block lemma uniformly in the random selected subset. Because the low primes have already been separated, every high modulus is disjoint from d and its density multiplies the low pin density. Choose tau sufficiently small that

    (4h+2) log Y = (4 C_h tau/b+o(1)) L < (1/2-epsilon)L

for a fixed epsilon>0. The polylogarithmic d does not affect this slack. In the prime count, the weighted BV remainder for all these moduli is O(L^-A) for any separately fixed A, uniformly in the selected subset and the low pin. As in R67, splitting the two actual sign classes and adding the full maximum-class remainder over all eligible moduli bounds the random average, without a cost for the number of subsets; fixed divisor moments absorb the low-pin multiplicities and fixed coefficient powers. The ordinary-unit interval remainder is also power-small at this level. Take C_h large enough that e^-h=o(lambda). Summing the signed low-pin expansion and averaging the nonnegative law of the selected set gives the hybrid product to o(lambda) for fixed Q0. This uses the explicit uniform block-lemma depth bound, not an unproved uniformity of a fixed-depth asymptotic.

Finally remove the distinction between high multiplicities and first occurrences. The difference between the hybrid and full positive products on each actual n is at most

    sum_{Q0<q<=Y} (1-r_q) (v_q(n)-1)_+
       <= lambda sum_{Q0<q<=Y} W(q) sum_{j>=2} 1_{q^j|n}.

For q^j<=X^(1/4), BT in the reduced classes on actual prime roots gives probability O(1/phi(q^j)); the sum over j>=2 is O(1/q^2), and the ordinary-unit bound is the same by integer counting. For q^j>X^(1/4), direct counts on the two affine forms give O(X/q^j+1), normalized with at most a factor L/X; there are at most Y L=X^{o(1)} pairs of q,j. The pointwise W(q)<=C log q shows the entire latter contribution is o(lambda) by this fixed power margin. Therefore the actual expectation of the hybrid-minus-full difference is at most

    O(lambda sum_{q>Q0} W(q)/q^2)+o(lambda).

The corresponding difference of the formal product factors has the same bound, using their local independent valuation tails. The constant in this upper is independent of Q0. First take X large, with Q0 fixed, then take Q0 large. The convergent sum W(q)/q^2 proves (4). Notice this does not require a fixed positive soft parameter, a full weighted harmonic asymptotic as lambda moves, or a relative comparison at a thin two-prime carrier.

## 2. Limiting local mass and the signed budget

For the ordinary product the logarithm is

    log prod M_A(q) = -sum_{q<=Y,q>3} (1-e^(-lambda W(q)))/q+O(lambda),

because the remaining terms of the log expansion are bounded by C sum (1-r_q)/q^2 and W(q)<=C log q. By the actual R55 second moment, dyadic harmonic weighting and Cauchy--Schwarz give

    lambda sum_{q<=Y,q>3} |W(q)-c log q|/q
       <= C lambda (1+ integral_1^(tau/lambda) sqrt(v log(2v))/v dv)
       = O(sqrt(lambda log(1/lambda))) = o(1).

The exponential on the nonnegative axis is 1-Lipschitz in its exponent, so replacing W(q) by c log q changes the logarithm by o(1). The prime harmonic sum with (1-exp(-lambda c log q)) then tends to the integral in the definition of a(tau), by ordinary PNT partial summation (the integrand at zero is bounded). Hence the A product tends to a(tau) in (0,1).

From the exact ratio in (3), dominated convergence gives

    lambda^-1 (1-prod_{5<=q<=Y} M_P(q)/M_A(q)) -> d_F.

Indeed (1-e^-lambda W(q))/lambda <= W(q), and sum W(q)/(q-1)^2 converges; the quadratic error on multiplying the ratio factors is O(lambda^2). The sum is strictly positive since W(23)=1. Combine this with (4): the signed difference is exactly of scale lambda, as in (1). This uses no relative accuracy of C_i around its separate limit beyond what was established absolutely in (4).

At the same lambda the full R66 moving-temperature comparison gives S_P-S_A=t_X+O(L^-1-delta), hence O(1/L)=o(lambda) by Brun. By the exact identities B_i=C_i-S_i, the signed high loss is C_A-C_P-(S_A-S_P), proving (2). The high loss may be substantial on each population; only its signed difference is calculated. Under a finite terminal palette the sharper complete-history result S_P-S_A=O(L^-1-delta) is consistent with this cancellation. The local and high differences of size H/L cannot be turned into a terminal signal by simply dropping or separately modeling the latter. The required adjacent true-prime comparison of R65 remains untouched.
