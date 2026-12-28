# Uncapped critical moment on the same non-twin prime population

Use the notation of [the prime level-count theorem](non-twin-prime-levels.md). This result needs neither a polynomial S-part theorem nor the family-384 GRH input. We use the existing [fixed-support arithmetic-progression result of Round 08](../round-08/progressions.md#1-statements) only on moduli of size exp(O((log B)^(3/5))). All asymptotics below are on the genuine primes P_B, normalized by their number (asymptotic to B/(16 log B)).

**Theorem.** For every finite fixed P⊆S containing 5, r=|P|,
```
E_{p∈P_B} exp(2 L D_P(p))
 ∼ 4 (π L)^(r/2) / ∏_{q∈P} log q.                              (1)
```
If S itself is finite this is the full uncapped moment. If S is infinite, subset monotonicity on the same P_B gives
```
E_{p∈P_B} exp(2 L D_B(p)) / L^a  → ∞   for every fixed a.     (2)
```
Conversely (2), or just an unbounded limsup for each fixed a>0, would force infinite S. No observed p in (1) or (2) has a twin neighbour, as p−2 and p+2 are divisible by 3 and 5 respectively. Presently (2) is not an independently proved lower bound. The moment depends on the *actual* fixed-placement local deficits; the moment itself is not asserted to be another local SAC evaluation.

**Proof.** Put y_q=e_q log q, A=exp(Y), Y=Σy_q. For any actual row A divides p+2 and hence A<=B+2. Write
```
exp(2 L D_P)= A G_L(y),   G_L(y)=∏_{q∈P} cosh(y_q/(2L))^(−2L).
```
On the region Y<=L^(3/5), a fixed tuple is a union of reduced residue classes modulo Q dividing 6(∏q)A (with 5 always included). The displayed bound for Q is subpolynomial in B, and its prime factors are fixed. Round 08 (1) is uniform for *each* reduced class here. Apply it to positive disjoint classes rather than subtracting near-equal main terms. The tuple probability is the product of the following factors, times 1+o_P(1) uniformly (or zero if impossible):
* For q≠5, exponent zero has probability 1−1/(q−1); exponent e>=1 has probability q^(−e). On a reduced class modulo q^(e+1), exactly q−1 representatives above −2 modulo q^e give that exponent.
* For 5 the exponent is positive; conditional on p=3 mod 5 its probability at e>=1 is 4·5^(−e).

Each tuple with Y>L^(3/5) contributes at most O(L G_L(y)) to the actual normalized moment: the congruence p≡−2 mod A has at most B/A+1≤3B/A integers since A<=B+2. One y_q is larger than L^(3/5)/r and all y_q<=L+o(1); log cosh u≳u² for 0<=u<=1. Thus G_L<=exp(−c_r L^(1/5)), and the O_P(L^r) feasible tuples in this tail contribute o(1), even without a cap. For the unrestricted product **model sum** the same tail is negligible by log cosh u≳min(u²,u); there is no restriction on very large model exponents.

In the main term every positive q≠5 index contributes G's q-factor with coefficient one; at 5 the coefficient is four. In one variable,
```
Σ_{e>=1} cosh(e log q/(2L))^(−2L) ∼ sqrt(π L)/log q,
```
by the rescaling e log q/sqrt L (the limiting density is exp(−t²/4) on the nonnegative half-line). Lower-dimensional faces do not change the leading term. This proves (1). The condition P⊆S was only needed to interpret each term as a genuine finite-place deficit and to compare it with D_B. To deduce (2) take an arbitrarily large fixed subset containing 5, prove (1) first, and then take the supremum over finite sizes. There is no growing-modulus or growing-r uniformity assumption in this order of limits.
