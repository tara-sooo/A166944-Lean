# Strip refinement of the audited ordinary-level two-pin credit

This is a numerical/parameter extension of two-small-pins-ordinary-level-net-credit.md
(SHA256 a4cab34384060161fbfed32fffe74f47b07c93b8f74debdd628917ff588968d0).
Keep exactly R124's W'', without altering either orientation or any coefficient.

Use cofactor threshold z=.22. Partition (delta,.003], delta=1/3650,
from the left into consecutive intervals of width .0001 (clip the last).
For each unordered pair of strips i<=j use b=their two right endpoints' sum.
In formulas (2)–(3) of the parent paper and its linear-sieve lower, replace
the common pin sum bound by b. All their structural hypotheses persist:
pins individually <=.003<.01, b<=.006<.01, 3z>.49, 2z>.20,
.46+b<.48, .48+b<.49, z>.195, (1-b-4z)>2(.48-2z),
and 2<(.5-b)/z<4. In particular pair/triple corrections containing one
or two small pins have exactly the same evaluations, including the
boundary counts. The cofactor degree remains <=4.

The lower for the negative of the signed sum on a strip pair, per
H/phi(rs) in the summed-pins interpretation, is the reference lower
10*.72391*log((.5-b)/z-1) minus the entire right side of (3).
Use only strip pairs for which a rigorous lower of this difference is
strictly positive. Both orientations contribute; distinct strips have
two choices of order, while one repeated strip has asymptotically half
the squared reciprocal mass of the strip for unordered distinct pins.
Equivalently multiply the difference by the product of the two log
endpoint ratios and by 2 for i<j or 1 for i=j, using that exact
arithmetic in the lower. The squarefree pin product and its two logarithm
coordinates are unique, so the 156 retained strip pairs are mutually
disjoint families of the original rows.

The attached Python script uses exact rational numbers and only the
positive partial series for every log. It proves that the total of the
retained lower bounds exceeds .9004. Therefore on the union C_* of those
strip pairs, keeping the actual m with exactly these two small primes,
all remaining prime factors >=x^.22, and the original P/A support,

    liminf_x [-sum_{C_*} W''/H] > .9004.

Neither GRH nor a distribution exponent above 1/2 was used. This is a
stronger **alternative** to the earlier .053 estimate, not additive to it.
It is disjoint from R124's one-small-pin family. It is not asserted
disjoint from any later two-pin family using another cofactor threshold
(such as .246). An independent shell lower on [.22,.246) is not furnished
by subtracting two lower bounds. The full remaining signed upper and
twin-prime infinitude remain open.
