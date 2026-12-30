# Distinct actual rows: a grandchild tag on the surviving high residual

We keep the same signed sum on the same once-counted physical pair as [R143](../round-143/combined-product-critical-half.md), \(y=n+2,\ N=ny,\ L=\log x,\ M=\Pi_2x/L^2\). [R148](../round-148/individual-prime-pins-in-the-physical-combined-residual.md) measured each incidence \(r\mid n\), with a positive lower even after restricting to total degree at least five. One may **not** sum those inequalities over a broad band and call the resulting number a distinct-row bound. Here is an actual way to remove duplicate rows and to check what sign the proposed one-generation-deeper tag supplies.

Choose \(a=1/1000\). There is a sufficiently small **fixed** \(\delta>0\) such that \(a+\delta<.002\) and the following holds. Set \(B_x=\{r\text{ prime}:x^a<r\le x^{a+\delta}\}\). For every \(r\in B_x\), uniformly, we have the genuine conditional-on-GRH estimate
\[
 \sum_{\substack{r\mid n,\ s\nmid n\ (s\in B_x\setminus\{r\})\\
                       \Omega(N)\ge5}} V_F(n)
       \ \ge\ 800a\,{M\over r}                                      \tag{1}
\]
for all sufficiently large \(x\). These sets are now disjoint for different \(r\) in the **same band**, whatever their deeper factorization or ordinary-orbit data. The width is not assigned an unverified numerical value.

## Paying all overlaps with a positive upper

For any one or any two distinct pins \(r,s\) from the full R148 band, let \(d=r\) or \(d=rs\). We claim uniformly
\[
                       \sum_{d\mid n}|V_F(n)|\ \ll_F M/d .           \tag{2}
\]
Write \(n=d v\). On a nonzero row the prime factors of \(d\) are distinct from those of \(v(dv+2)\). From [R146's one-frequency absolute bound](../round-146/where-the-same-high-degree-residual-actually-lives.md) the pin factors cost at most \(2^2\); all the other factors are those of \(v\) and \(d v+2\). Drop the \((v,d)=1\) restriction for this nonnegative upper. Apply the upper part of [Henriot, Corollary 2](https://arxiv.org/pdf/1102.1643), with its [leading-coefficient and local corrections](https://doi.org/10.1017/S0305004114000280), on these two primitive linear forms. The free variable is of length comparable to \(X=x/(2d)\gg x^{.996}\) up to an absolute constant. Their product has coefficient norm \(O(d+2)\), degree two and discriminant four. The corrected bad-prime product also includes the leading coefficient \(d\), so its primes divide \(2d\), a set of bounded cardinality: do not drop the leading-coefficient condition just because the discriminant is fixed. Their local upper factors are uniformly bounded (at \(p\mid d\) only the first form can vanish). Outside \(2d\) the two roots are distinct and each individual root count is one. The required relation \(X\gg\|Q\|^{\delta_0}\) holds, for instance for a fixed legal \(\delta_0=1/2\). The sum length is comparable to \(X\), not merely a short congruence class counted without its \(1/d\).

Use multiplicative squarefree weights \(|1-e^{iu\log p/(2L)}|\) and zero at higher prime powers. They are bounded by two on primes and satisfy the fixed subpower growth requirements, uniformly in \(u,x,d\). Their prime reciprocal sum is at most \(2\log(2+|u|)+O(1)\) as in R146. The two forms give the upper \(O((x/d)L^{-2}(2+|u|)^4)\), uniformly: the sieve product with two local roots gives the \(L^{-2}\). Here \(\log X\asymp L\); the exceptional local Euler factors and the argument normalization have bounded cost. The Fourier kernel decays as \((1+|u|)^{-6}\), so integration proves (2). This is an absolute second-pin upper; it is not cancellation in a signed inclusion–exclusion series.

With the orientation \(r\mid n\) fixed, the absolute price of deleting all rows with another band prime is therefore at most
\[
         {C_F M\over r}\sum_{s\in B_x,\ s\ne r}{1\over s}.
\]
By Mertens, the last sum is at most \(\log(1+\delta/a)+o(1)\). The upper constant applies for the **whole parent band**, independently of \(\delta\). Choose one fixed \(\delta>0\) with \(C_F\log(1+\delta/a)<800a\). [R148, (2)](../round-148/individual-prime-pins-in-the-physical-combined-residual.md) gives at least \((1640+o(1))u_r M/r\) before this deletion, uniformly, proving (1). No independent Bernoulli model of repeated factors or positive sign on the overlaps was used.

In particular for **any subset of labels** \(S\subseteq B_x\), the signed high-degree sum over distinct rows whose unique band factor of \(n\) is in \(S\) is at least \(800aM\sum_{r\in S}1/r\). If two subsets are disjoint the corresponding row sets are disjoint. This statement is not asserted for all broad bands or for a subset selected by the *rest of the factorization of \(n\)* after seeing \(r\).

## The proposed deeper connection now overlaps the original score

The direct all-terminal progression at the original parent had negligible absolute R143 weight by R146. Moving the progression to a genuine factor \(r\mid n\) can avoid that obstruction.

For any fixed unit pin \(d_0>1\) with \((d_0,6)=1\), use the *full* [R145 progression](../round-145/prime-scale-cross-edges-with-logarithmic-ordinary-hits.md) for \(r\): \(r\equiv5\bmod6,\ r+2\equiv d_0\bmod d_0\operatorname{rad}(d_0)\). Under R145's separately stated external inputs, for each fixed admissible odd target \(t\) it has \(\gg_{d_0,t}Q/\log Q\) primes \(r\in(Q,2Q]\) whose actual ordinary orbit hits \(t\) within the R145 clocks, for every sufficiently large \(Q\). Summing over the complete dyads contained in \(B_x\) gives \(\sum 1/r\gg_{d_0,t,a,\delta}1\) for these labels. This follows, for example, because there are \(\asymp_\delta L\) dyads and each contributes \(\gg 1/L\). A narrow but fixed power interval is essential here.

If both conjectures were false, choose \(d_0=23\prod_{e\in E}e\) for the finite complete terminal set, take \(t=1\) and separately a fixed odd non-multiple-of-three seed in an ordinary component not reaching 1. The two sets of the above prime labels are disjoint; in both, the unique \(r\) has **all actual terminals exactly once as its own direct children**. Equation (1) now gives two disjoint populations of genuine \(n,n+2\), total degree at least five, each carrying a **strictly positive signed sum \(\gg M\)**. In the first population the factor reaches 1 and in the second it does not. These are no longer counts with repeated incidences, nor product-profile reference masses. One may additionally impose the original terminal-free and synchronized-orbit conditions on **the two endpoints** from R146, paying an absolute \(o(M)\) globally because the present distinct-row selectors are bounded by one. These conditions leave both positive lower bounds intact. They do not tell us to which ordinary component the integer \(n\) itself belongs.

There is a contrasting thin replacement: requiring also that \((r+2)/d_0\) have no prime factor \(\le r^\eta\), for fixed \(\eta>0\), costs natural mass here. On each \(r\)-dyad its prime count is \(O_{d_0,\eta}(Q/\log^2 Q)\) by the elementary two-root upper on the free cofactor \(v\) and \(d_0v-2\). Thus its harmonic mass throughout \(B_x\) is \(O_{d_0,\eta,a}(1/L)\), and (2) shows that even its total **absolute** incidence has size \(O(M/L)\). The full progression and this thinner rough carrier cannot be interchanged.

## Outcome of the last direct test

The deeper tag therefore *does* occur on the same weighted rows, unlike R146's first-generation tag. But each of the two genuinely incompatible descendant colors gives the **same sign**, positive rather than the compensating negative contribution sought for an upper bound. The many rows outside these two sets remain signed and uncontrolled. This does not prove \({\cal R}_{\ge5}\) large in total, and does not prove it \(<1.9016M\). It rules out one specific shortcut: subtracting a negative score merely because the chosen grandchild class is in one ordinary component rather than the other. Nothing here rules out an estimate using the *joint* choice of the other prime factors and the factor's color. The remaining proposal was tried on actual distinct rows; it does not meet the proof criterion.