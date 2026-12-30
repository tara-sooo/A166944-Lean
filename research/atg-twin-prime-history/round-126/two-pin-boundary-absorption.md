# Absorbing two-pin boundary costs in the same Chen signed row

Keep R124's existing W'' and the exact proof (2) of
two-small-pins-ordinary-level-net-credit.md, SHA a4cab34384060161fbfed32fffe74f47b07c93b8f74debdd628917ff588968d0.
The independent audit of that proof and of the strip extension is the input here.
This note actually improves its positive debit, instead of changing the signed
target. It permits disjoint extra strips even when another two-pin calculation
already used all pins below .005.

Use z=.218, pin sum s0=t+u<=b<=.009, both pins above delta=1/3650 and
individual pins at most .007. All hypotheses of the prior algebra (2) hold.
There are 1–4 cofactor slots. Define F as before and let G be the boundary
edges, g=|G|=B_2. For j=4 let e=f+g; e<=3 because every edge in F union G
has cofactor pair sum <=.48, precluding opposite edges as sigma-s0>.98
eventually. All exact inequalities below first use the actual sigma.

## 1. Debit absorbs the boundary

Add reference (5/2)L A + L P to W''. For j=1 the old reference is covered exactly.
For j=2, W''<=0 from R123 and X>=0 at degree four (R124). If the smaller
cofactor coordinate is outside (.46-s0,.48], the exact formula (2) has
B_1=B_2=0, and either n=0 or n'=1, so the reference is covered.
The only deficit charged is therefore (5/2)L(A+P) on this enlarged interval.
This uses the *same* old signs through degree four, not a lower-bound
assumption on the number of prime pairs.

For j=3, n'>=2 and n<=3. A short or boundary pair uses two coordinates
with sum <=.48. Two distinct such pairs would force the sum of all three
cofactor coordinates <=.96-z<.75, impossible. If f=1, its two vertices
are at most .48-z, the other vertex >=sigma-.48, and no boundary singleton
or pair can occur. We have n=n'=2 and regular deficit (5/2)L(A+P), as before.
If f=0, at most one boundary singleton and at most one boundary pair occur.
The two regular coefficients *after adding the reference* are bounded by
-52.5 and -9, respectively. These absorb all boundary error in (2),
3B_1+19B_2<=22 and B_1+5B_2<=6. Thus the old j=3 loss bound already pays
the boundary without any extra debit.

For j=4, all four other vertices lie below .46-s0 because their largest
coordinate is <=1-s0-3z. Thus n=n'=4 and B_1=0. In (2) the two regular
coefficients after adding the reference are

    -110+57.5 f,    -20+11 f.

Include boundary errors (19g,5g). For f=0 and g<=3 both still nonpositive.
For f=1 and g<=2, the first is negative and the second at most 1, with
a positive possibility only if g=2. For f=2, g<=1 and the bounds are
5+19g and 2+5g. For f=3, g=0 and the bounds are 62.5 and 13.
In all cases the upper debit is covered by

    L(A+P)[5 binom(e,2)+47.5 1_{e=3}].

This is the old graph polynomial evaluated on *all* short pairs, rather
than only those that fit with both tiny pins. The ordinary simplex bounds
in the earlier note intentionally used C0=.48-2z (not .48-s0-2z), so
their estimates E_F and E_T were already valid for this enlarged graph.
There is therefore no further boundary charge. The same is true of E_3.
Only E_2 changes, from .02/((.46-b)*.52) to

    E_2'=(.02+b)/((.46-b)*(.52-b)),

using the extra interval width and the limiting dependent coordinate lower.
Consequently the signed debit on the same family, per H/phi(rs) in the
summed-pin normalization, is bounded by

    4.094[(5/2)(E_2'+E_3)+5 E_F+47.5 E_T].

The reference lower is unchanged, 10*.72391 log((.5-b)/z-1).
As before it is afforded by ordinary BV level strictly below .5 and the
linear sieve on the true A partner. No new distribution assertion is used.

## 2. Fixed strips and explicit lower bounds

Partition (delta,.007] in steps .0001, clip the last, use b the sum of
upper endpoints for each unordered pair of strips; discard if b>.009
or if the lower for the net credit is nonpositive. Using only rational
arithmetic, positive truncated log series, unique unordered pin products
and the two orientations, the independent script gives these lower bounds:

| Selected retained strips | Number of unordered strip pairs | Lower for -sum W''/H |
| --- | ---: | ---: |
| All | 1122 | 2.6033 |
| Larger pin coordinate >.005 on entire strip | 171 | .05117 |
| Sum of pin coordinates >.005 on entire strip | 593 | .1796 |
| Larger pin coordinate >.004 on entire strip | 406 | .1749 |

The first is a replacement for the earlier .9004, not an addition. The next
three are all **subsets** of the first and not a disjoint decomposition.
But the second can be added to a separate proven two-pin family requiring
both pins <=.005, irrespective of that family's cofactor threshold.
The third can be added to a separate family requiring the pin sum <=.005,
and the fourth to one requiring both pins <=.004. Use at most one of these
overlap-controlled alternatives unless the actual union is explicitly
analyzed. All remain disjoint from R124's one-pin family. The proof still
does not lower-bound the difference of nested cofactor roughness families.

This improves a genuine term in the old ledger and does not assert its
remaining complementary signed upper or a positive twin-prime lower.
