# The log-rough parity-neighbor supply survives removal of every twin

This is a short supplement to `PARITY_TWOPOINT_LOG_ROUGH_TRANSFER.md`, on precisely its original weight `a_x(u)=A(u)Psi(u/x)`, with `N1=2u+1`, `N2=2u+3`. Use primary input Lemmas 5.2, 8.1, 8.3 of OpenAI, *Prime Predecessors with an Even Number of Prime Factors* (September 17, 2026), and the already-proved two-neighbor log-rough extension. No assumption on the abundance of twin primes is made.

**Upper bound on the actual twins in this weighted population.**

```
sum_{N1,N2 both prime} a_x(u) << X_A/(log x)^2.              (1)
```

Use the assignment/random-mask majorant of the original Lemma 8.3, with its micro-scale theta fixed as in (8.12). D1 is odd, `D1<=x^{1/20}`, `sum_a lambda_a/D1 << H_Q`, `sum_a lambda_a << x^{1/20} H_Q`. For each assignment and mask let `u=D1 v`, restrict v to `v~x/D1`, and impose an ordinary upper sieve on v. At each odd prime ell<=x^theta not dividing D1, forbid the two residue classes making N1 or N2 zero, and also forbid v=0 if ell is banned by the mask. Since the N1,N2 values are ~x, prime rows satisfy these exclusions. For ell>=5 the two zeros are distinct nonzero classes; for ell=3 the N2 class is simply zero. Thus the local density is at most 2/3 for ell=3, at most 3/ell elsewhere, and the two-density conditions of the block upper sieve hold uniformly in assignment/mask. There are at most `3^{omega(e)}<=tau(e)^2` residue classes for a squarefree sieve divisor e. Its 1D lattice remainder is `O(tau(e)^2)`. At h=2 the level is `(x^theta)^10<=x^{1/20}`. Therefore, summing the remainders over the assignment coefficients and averaging masks costs at most

```
L^C x^{1/20} sum_a lambda_a << x^{1/10} L^C H_Q
     = o(X_A/L^2).
```

For the main term, compare each local factor to `(1-1/ell)^3` when banned and `(1-1/ell)^2` when allowed. The finite exception at 3 and omitting 2 cost an absolute constant. Primes dividing D1 give a bounded correction `prod_{ell|D1}(1-1/ell)^(-3)=O(1)`, as in the original proof: all such ell>=L^20. Outside D1 every non-group prime is banned. Thus the total product is at most a constant times

```
V(x^theta)^3 prod_{ell in P, ell not dividing D1, ell allowed}(1-1/ell)^(-1).
```

The latter random correction has expectation at most H_P, by exactly (8.18) and the subsequent Euler computation in the original proof. Summing the base interval lengths `x/D1` with lambda_a now gives `<< x H_Q H_P/L^3`, which is `<< X_A/L^2` by Lemma 5.2. The nonnegative assignment majorant proves (1).

**Actual false-positive supply.** For any fixed a>0, the original proposition gives `N1 prime`, `2u squarefree`, even Omega(2u), and `P^-(N2)>y=L^a` with total weight `>>_a X_A/(L log y)`. Since log y=a log L=o(L), (1) removes every twin at negligible cost at this scale. The survivors all have N2 composite, yet retain the same roughness and predecessor-parity properties. Moreover choose any fixed `a>C_A+C_0+3`, where `X_A>>x L^{-C_A}` and `A<=L^{C_0}`. On the y-rough survivors, a nonsquarefree N2 must have a squared prime divisor q>y. The unweighted number of such u is at most

```
O(sum_{y<q<=O(sqrt x)}(x/q^2+1))=O(x/y+sqrt x).
```

Multiplying by the maximum weight shows a loss `o(X_A/(L log y))`. Thus one may require *also N2 squarefree composite*. For a smaller prescribed a, run the construction with a larger fixed a' exceeding the displayed threshold, and the roughness requirement with a holds a fortiori (its log-scale mass differs only by a fixed constant). This is a real nonterminal two-neighbor control, not a prime-pair or almost-prime bound at a polynomial roughness cutoff.
