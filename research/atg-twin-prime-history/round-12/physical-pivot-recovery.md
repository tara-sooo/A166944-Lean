# Recovering a full second prime from actual row content

Notation: the [one-root theorem](../round-11/one-root-content.md) defines the upper-supported part E of p+2 on all real primes p in (B/2,B], p=23 mod 30. Write R(p)=(p+2)/E(p). For other integers n coprime to 6 write U(n)=gcd(n,M(n)) for the upper-supported part of n itself and r(n)=n/U(n). Both are completely multiplicative. In particular R(p) is the **primitive numerator** of the actual projective entry [p+2:M(p)], not an index selected independently for p and its target.

## 1. The exact physical pair needs just one relative modulus

Given actual lower roots p<p', write p+2=gb, p'+2=gc, (b,c)=1. Set J=cM(b)−bM(c). Then
```
gcd(|J|,bc)=U(b)U(c);
log(bc/gcd(|J|,bc))=log(lcm(R(p),R(p'))/gcd(R(p),R(p'))).       (1)
```
Indeed reduction at b gives cM(b), and at c gives −bM(c); apply coprimality. The second equality follows since r(b),r(c) are coprime and R(p)=r(g)r(b). The prime supports of r and U are disjoint. Consequently at EVERY non-upper prime dividing bc the cross difference J is a unit; at every upper prime dividing bc it is divisible by the full power present in bc. This is a statement about the actual relative physical factors. It is not an assertion about a preassigned independent prime place.

Keep the original same-degree, spacing, residue and cap conditions. The [Round 07 cancellation](../round-07/multiplicity.md) and (1) give exactly
```
full row trace agreement ⇔ R(p)=R(p') ⇔ bc divides J ⇔ J=0.       (2)
```
The middle equivalence needs no prefix matching. If bc divides J then b|M(b), c|M(c), so b,c are entirely upper-supported, whence M(b)=b, M(c)=c and G_b=G_c=1. Conversely agreement through d−1 suffices to identify the two residual polynomials and hence their evaluation at 1. When traces agree through the penultimate residual order j−1, the final scaled difference is J as in [the fixed-palette audit](fixed-palette-gap.md#5-the-one-missing-trace-can-have-either-sign-with-large-actual-masses). The [nine Lean checks](RelativeContent.lean) verify the integer gcd and cancellation statements, not the prime-distribution results.

## 2. A real near-miss can pass many preassigned congruences at once

Use the construction and individual prime progression bounds in [Round 11, §§3–7](../round-11/ONE_RESIDUAL_TRACE_PIVOT_MASS.md). Let r≥9 be the size of a fixed certified upper palette, and take any fixed A<r−5, A≥0. At each scale one may specify an integer 1≤K≤(log B)^A in advance, even if it varies with the scale. For every 0<δ<λ<τ<5/12 the construction for **each sign separately** still gives B^(1−o(1)) distinct actual prime pivots at height B, with the same geometric tests, a reduced nonterminal prime pair b,c near B^λ, first trace difference at j, and
```
0<|F_j(p)−F_j(p')| ≪ L/(Q B^λ),    2K | J,    gcd(|J|,bc)=1.
```
This is one family for the entire modulus K, not a separately optimized pair for each prime. If all prime factors of K are 2,3 or congruent to 5 mod 6, every upper envelope is a K-unit. The rational trace difference itself then vanishes modulo K as well, not only its cross numerator.

Proof: for the pigeonhole input take all products w of exactly t=floor(h/log h) of the r upper colours, with multiplicity. There are ≫_r (h/log h)^(r−1) and log w=O_S(h/log h). Sort by residue modulo Q, residue modulo K, and log boxes of length 1/(8Q). The number of cells is O_S(Q² t K). One has N≫h^(r−3−A)/(log h)^(r−2)≫L² in a single cell, the last assertion meaning N/L²→∞. The inner prime variable length is now ≳ B^λ exp(−O_S(h/log h)), still B^{λ−o(1)}. The same first moments, deletion of polylogarithmically many exceptional prime slopes, outer parameter, and multiplicity removal from Round 11 give the claimed number of physical starts. Within a tuple, b=g_0 w_b+2e, c=g_0 w_c+2e, M(b)=M(g_0)w_b, M(c)=M(g_0)w_c, whence J=2e M(g_0)(w_b−w_c) is nonzero and 2K-divisible. Both true residual primes are nonterminal because their eligible neighbours have the large common 5 factor; (1) gives gcd one. In particular a whole set of tested fixed places may have perfect congruences although the decisive *physical* residual place is a unit. This does not cover all growing conductors or prove absence of exact rows.

## 3. When one-root mass really supplies the second prime

Let 0<δ<z<τ and A_n(z,τ) count distinct physical p for which E(p) has at least one divisor D in [B^z,B^τ]. Choose just one of them per such p, by any deterministic rule. Partition these same roots by (p+2)/D, the factor count Ω(D), D modulo Q, and intervals of log(p+2) of width 1/(8Q). There are at most B^(1−z+o(1)) cells: the common quotient has at most 2B^(1−z) values, the remaining counts cost O(L Q²). It is divisible by 5. Two different roots in a cell retain their actual order; all their nonvarying factors are identical, all varying D factors are genuine upper primes, and the equal Ω gives equal total degree. They satisfy the full trace, short range, congruence and cap constraints, including when the cell's common quotient has additional upper primes.

Let Ψ_U(t) count upper-supported positive integers ≤t, and κ be the upper-prime counting exponent of Round 10. At a fixed p with chosen D=u, a later prime with chosen D'=v can fail the desired denominator bound only if a=u/gcd(u,v)<B^δ. Each a divides u, and c=v/gcd(u,v)≤2B^δ is upper-supported. The integer v is determined by a,c. Thus there are at most τ_div(u) Ψ_U(2B^δ) such later primes in this cell. Any start without a far later partner must occur this close to the END of its actual cell. The number missed among the original selected one-root population is at most
```
B^(1−z+o(1)) Ψ_U(2B^δ) ≤ B^(1−z+κδ+o(1)).                     (3)
```
The uniform divisor bound and the Euler product at every exponent >κ suffice. This proof invents neither a target prime nor an independent copy of the sample.

The unconditional limsup exponent of A_n(z,τ) is 1−(1−κ)z. For the upper bound sum the integer counts for all supported D≥B^z using their convergent Dirichlet mass above κ (use the trivial bound at κ=1). At κ>0 the [growing squarefree-product construction](../round-11/one-root-content.md) supplies on a subsequence B^{(κ−o(1))z} allowable smooth D of height B^{z+o(1)} in the exponent sense: first use a fixed z' strictly between z and τ and fixed margins in κ, then take the margins to zero. Each D has ≫B/(DL) actual prime occurrences, and at most B^{o(1)} choices of D per physical root. For κ=0 the lower exponent needs only one known upper q: take the first power q^k≥B^z; the smooth-slope progression estimate gives ≫B^{1−z}/L roots. Thus if κ>0, along scales attaining that exponent, all but a relative B^{−κ(z−δ)+o(1)} fraction of this particular one-root population have a genuine larger matching prime with denominator ≥B^δ. Taking z down to δ recovers the known pivot exponent. This strengthens an existence assertion to a same-sample extension statement. It does not prove κ>0.

At κ=0 the error in (3) has the very same exponent as the supply; a logarithmic-scale argument is essential. The [true fibre paper](true-residual-fibre-transfer.md) obtains such a positive-fraction result for small fixed separation using an exact marginal law, a two-linear-form **upper** bound on the too-close pairs, and certified indices. The starts and their larger partners share the full R, not merely R computed from a selected fixed palette. [Weighted large fibres](CONTENT-FIBER-TRANSFER.md) give an additional purely deterministic correspondence for incidence mass, with explicit repeated-root accounting. None of these two-body statements forces three different, mutually separated reduced denominators from a single pivot, or a new upper twin prime.
