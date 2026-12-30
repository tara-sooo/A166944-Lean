# The ordinary component law seen from genuine primes

This is a positive supply result, not a bounded-depth test and **not** a twin-prime theorem. State the two external assumptions separately. We use ordinary RH for the short-interval second moment of *single* primes. The only role of the additional paper input [U] from [R125's source audit](../round-125/sources.md) is to deduce existence in **each individual** merging component from equality of the two sampling laws. We do not call either result a Lean proof. The project records RH via [its separate external #384 input](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/lean/docs/384.md); the variance statement itself is explicitly RH-conditional. No short interval theorem for fixed-gap prime pairs is used.

**Attribution.** [Petojević and Tamura, arXiv:2611.39424v1, Theorem 12.53](https://arxiv.org/html/2611.39424v1) already establish the qualitative uniform ordinary-prime comparison under RH, including sets with fixed finite defect, by prime smoothing. The display below is a quantitative dyadic derivation for exact invariants, not a claim to first prove the qualitative theorem. The actual joint direct-fingerprint law and the genuinely sifted same-shift comparisons are stated separately in this round.

Let \(f\) be any function with values in \([0,1]\) on positive integers and \(f(Tm)=f(m)\) for ordinary shortcut Collatz. It may vary with \(x\), as long as it is an exact invariant on all positive integers for that \(x\). On a true dyad, uniformly in \(f\), ordinary RH and the established consecutive-chart repair estimate give
\[
 \left|\frac1x\sum_{x<p\le2x}(\log p) f(p)
          -\frac1x\sum_{x<n\le2x} f(n)\right|
       \ll \frac{\log(2\log x)}{\sqrt{\log x}}.                      \tag{1}
\]
In particular, the probability law of the actual merging component when sampling a genuine prime and when sampling an ordinary integer on that dyad are within \(O(\log\log x/\sqrt{\log x})\) in **total variation**. The prime law can be logarithmically weighted or uniform among primes. This concerns which component contains the prime, not whether that very prime is met on the forward orbit of a particular seed.

## 1. Move an invariant along a genuine prime row

Write \(L=\log x,\ h=\lceil L^8\rceil\). For \(1\le j\le h\) the one-prime variant of [the binary descent bound (5)](mixed-windows-on-the-actual-chen-population.md) gives
\[
 \sum_{x<p\le2x}(\log p)|f(p-j)-f(p)|
      \ll x(1+\log(1+j))/\sqrt L .
\]
The indicator of a failed adjacent comparison is bounded by an actual bad binary residue set (affine certificate missing); each binary residue contains at most \(O(x/(2^sL))\) primes for the moduli used. Thus this is not an unweighted integer error multiplied by \(\log x\) without a prime-density gain. The argument is insensitive to replacing \(x/2,x\) with \(x,2x\), and all sampled starts remain positive. Averaging gives
\[
 \sum_p(\log p) f(p)=\frac1h\sum_{j=1}^h\sum_{x<p\le2x}
                                   (\log p)f(p-j)
                  +O(x\log(2L)/\sqrt L).
\]
The sum on the left in this display has the same dyad restriction.

Change variables \(n=p-j\) on the right. Up to an error \(O(hL)\) from the two strips at the endpoints (per strip at most \(h+O(1)\) potential starting positions and an unnormalized \(O(hL)\) prime-log sum per position), this equals
\[
     \frac1h\sum_{x<n\le2x} f(n)\,[\vartheta(n+h)-\vartheta(n)] .
\]

## 2. The genuine one-prime mean in a moving block

Use [Saffari and Vaughan, *On the fractional parts of x/n and related sequences II*, Ann. Inst. Fourier 27 (1977), Lemma 7, (6.23)](https://aif.centre-mersenne.org/item/10.5802/aif.649.pdf#page=27). On RH, for \(0\le h\le x\) their maximal second moment on \([x,2x]\) is
\[
  \int_x^{2x}\max_{0\le v\le h}
    |\vartheta(u+v)-\vartheta(u)-v|^2\,du
        \ll hx(\log x)^4 .                                           \tag{2}
\]
Only the upper at \(v=h\) is needed; no pair-correlation, fixed-gap lower, or short-interval uniform pointwise formula follows from it. For integral \(h\) the fixed-increment prime difference is constant on \([n,n+1)\). Apply (2) on all full unit intervals in the dyad, treating at most two boundary integers separately in the first moment at cost \(O(hL)\) before normalization. Cauchy–Schwarz and \(0\le f\le1\) give
\[
 \left|\frac1{xh}\sum_{x<n\le2x}f(n)\,
             [\vartheta(n+h)-\vartheta(n)-h]\right|
       \ll L^2/\sqrt h+O(L/x) .
\]
This is \(O(L^{-2})+o(1/\sqrt L)\) at the chosen \(h\). Together with the first step and \(hL/x=o(1/\sqrt L)\) this proves (1). Input (2) is at the scale of the *single prime*, and cannot be reused for \(\Lambda(n)\Lambda(n+2)\).

For any union of actual components choose its exact indicator as \(f\); the constants do not depend on this choice. Supremum over those unions then proves total variation, with normalization of the prime weight given by (1) at \(f=1\). On the slab \(\log p=L+O(1)\), so replacing the normalized prime log-weight by a uniform prime probability costs \(O(1/L)\) in total variation.

## 3. Infinite prime supply inside an actual component, conditionally

If an actual component has positive upper density among integers, it has positive relative measure in infinitely many dyads. Otherwise dyadic summation would give zero upper density. Applying (1) along those dyads shows that the **same component** contains a positive proportion of the actual primes on infinitely many of them. This implication for a given positive-upper-density component does not use [U]. The total variation estimate is also valid without assuming that any fixed individual component has positive upper density.

For the additional assertion about *every* component use R125's **external [U], Part II §3**: any nonconstant exact binary invariant on the positive integers has both colors of positive upper density. The coprime-to-three condition needed for both colors is met as explained in the R125 audit by exact iteration from a positive representative of each color. Apply [U] to the indicator of a single merging component unless it is the entire positive domain, in which case prime supply is immediate. Hence under the stated inputs every genuine component contains infinitely many true primes, including any hypothetical component that never reaches 1. It follows in particular that testing convergence on all true primes is sufficient for convergence on all positive integers under these inputs. In fact one may remove from the primes any subset of zero relative upper density; by the classical twin upper estimate this includes removing **all twin prime endpoints**. This is compatible with having only finitely many twin pairs. The result does not supply a twin prime in any prescribed component.

There is no conflict with the [R129 finite neighborhood obstruction](../round-129/each-collatz-component-has-prime-free-finite-neighborhoods.md): a seed's whole fixed-radius neighborhood may be prime-free, even in a component containing many primes. The supply proof uses a component-invariant function over growing windows, rather than a uniformly bounded path length. It gives neither a prime generation algorithm from one chosen seed nor a bound on its distance to these primes. It also leaves intact the mixed fixed-difference Chen comparison \((R-Q_{AA})/H<\beta\).
