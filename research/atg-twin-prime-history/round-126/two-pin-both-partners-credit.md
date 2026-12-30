# Using both actual partner reference masses on the two-pin family

This is a short strengthening of two-pin-boundary-absorption.md
(SHA 442ab78186c7d8873284e00a8d860aedf099a72ea02490e9bd32f9f1784dfb6e).
Neither its algebra nor its upper debit changes. In particular W'' is still
exactly R124's original triple correction, and the reference is
(5/2)L A(y)+L P(y), not two independent copies of a shifted sieve envelope.

The earlier lower counted **only the A part of that reference**. On the same
actual family there is also a lower for the P part, by the same ordinary
linear sieve and the ordinary Bombieri–Vinogradov theorem for the true prime
partner y. Fix the unordered tiny pins r,s, use the nonnegative sequence
P(rs k +/-2) on exactly the old slab, and discard all k with a divisor prime
below x^z. The modulus for d|k is rsd, the real residue is +/-2, and the
densities at r,s and other odd primes are respectively 1/p and 1/(p-1).
Its base mass is (1+o(1))x/[2L phi(rs)] rather than
(a_*+o(1))x/[2L phi(rs)]. Uniform dimension-one lower sieve with level
x^(.5-b-epsilon) therefore gives the coefficient
4 log((.5-b)/z-1) per H/phi(rs), absolutely summed over the unordered
tiny pins as in §3 of the prior ordinary paper. The distribution errors
are arbitrary-log by ordinary BV and divisor-bounded representation
multiplicity of rsd; the squarefree loss is o(H). This is NOT a lower for
two primes: the other member is composite with at least three prime factors
(the two fixed pins and a nonempty cofactor). The P and A sequences are
disjoint, so the two reference masses can be added. The positive shifted
majorant used for the debit was already P+A once, not twice.

Consequently the full reference lower in the boundary-absorption
calculation is

    [10*.72391+4] log((.5-b)/z-1).

Use z=.212 and strips on (delta,.0096] of width .0001 clipped at the end.
Discard pairs of strips whose summed upper endpoints b exceed .0099.
All hypotheses of the two-pin algebra and boundary absorption remain:
pins below .01; b<.01 so the upper pair cutoff .49 still contains both
pins if the pair itself is <=.48; .46+b<.48; 3z>.49; 2z>.20; z>.195;
and (1-b-4z)>2(.48-2z). The cofactor has at most four prime factors
because 5z>1. The additional constraints n'>=2 at three cofactor slots
and n'=n=4 at four slots are unaffected. The pin-strip sum and all
translated volume bounds are precisely as in the prior calculation.

The script two-pin-both-partners-credit.py uses exact rational arithmetic
and positive lower log series. It certifies

* All 2162 retained strip pairs: liminf[-sum W''/H] > 14.4359.
* The 990 retained pairs with the larger pin on a strip entirely above
  .005: liminf[-sum W''/H] > 2.6106.

The latter is a **disjoint** additional actual credit to any other
two-small-pin family both of whose pin coordinates are <=.005, regardless
of its cofactor threshold (in particular the proposed .246 family).
It also lies outside R124's one-pin family. Do not add it to the 14.4359,
or to the preceding .05117 estimate of overlapping rows. All signs
through six factors, including the negative marks of the triple correction,
are paid by the one debit of the boundary-absorption proof. No new
high-degree or small-factor truncation is needed, since this family has
exactly the same W'' and all its degrees are at most six.

This is an actual further negative local budget for the old R124 global
comparison. No upper on the complementary signed sum is claimed and no
new twin-prime lower follows without that remaining comparison.
