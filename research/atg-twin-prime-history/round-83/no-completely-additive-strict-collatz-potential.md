# Round 83: finite obstruction to any completely additive strict Collatz potential

The common-theory question suggests trying to transfer ATG's complete-additive prime-history charges directly to ordinary Collatz as an all-state decreasing Lyapunov function. This is impossible even before requiring properness or any ATG inequality. There is a short finite arithmetic certificate, verified in Lean.

Write T for ordinary Collatz and T_odd(n)=(3n+1)/2^{v_2(3n+1)} for its odd-to-odd acceleration on odd n>1. The following five actual odd steps hold:

    7 -> 11,      3·7+1=2·11,
    11 -> 17,     3·11+1=2·17,
    17 -> 13,     3·17+1=4·13,
    13 -> 5,      3·13+1=8·5,
    65 -> 49,     3·65+1=4·49.

Suppose F is a real completely additive function on positive integers, or more generally a function with F(ab)=F(a)+F(b) taking values in any additive ordered system with transitivity, irreflexivity and strictly order-preserving two-term addition. Strict decrease along every odd-to-odd step outside 1 would imply

    F(7)>F(11)>F(17)>F(13)>F(5).
    F(65)>F(49).

But complete additivity gives

    F(65)=F(5)+F(13),       F(49)=2F(7),

and the first chain gives F(5)+F(13)<2F(7), the opposite of the last strict inequality. Contradiction. No positivity of F, asymptotic estimates, properness, or conjectural cycles are used. Equivalently this is the exact multiplicative balance with literal multiplicities

    7^2·11^2·17^2·13·65 = 11^2·17^2·13^2·5·49,

where every factor on the right is the true odd successor of the corresponding factor on the left. Summed strict additive descent cannot coexist with equal products.

The same obstruction applies to ordinary unaccelerated Collatz, because each of these five odd-to-odd paths consists entirely of genuine raw steps from states outside the known cycle {1,2,4}. For example 13->40->20->10->5 and 65->196->98->49. Strict decrease on all such raw edges would imply the five strict odd-step inequalities above.

This rules out any globally strict completely additive scalar potential for ordinary Collatz of the type often natural in ATG. It strengthens the independent finite two-system inequality conflict: even without imposing a second ATG subharmonic requirement, this class of Collatz Lyapunov function cannot exist. It does not exclude nonadditive potentials, higher-order stopping tests, eventual/conditional decrease rather than every raw or odd edge, finitely exceptional steps with a separate actual repair, or more general common proof principles. It is not a Collatz counterexample; all the displayed actual short paths are legal and consistent with convergence.

## Finite verification

The companion `CollatzAdditivePotentialObstruction.lean` proves the five odd-step arithmetic identities, their product certificate, and both impossibility statements for a generic additive ordered codomain with the explicit elementary order hypotheses. In particular it does not restrict the argument to integer-valued potential functions. The raw version uses the actual finite paths through the usual map T. Replaying under Lean 4.33.1 (commit 819816b2e0a3bf405af45ae5c7af2491d8f5bee6) with -DwarningAsError=true and -E hasSorry yields exit 0; all eight listed declarations depend on no axioms. The Lean file proves only this finite impossibility, not global dynamics.
