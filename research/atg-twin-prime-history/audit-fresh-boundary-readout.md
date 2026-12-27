# Actual boundary addresses, a single erased field, and two primes for one terminal register

This note uses the real lower cut J and least-prime policy, not an arbitrary partition of the roots. Put `d(p)=p−e(p)`, `e(p) in {±1}` congruent to p mod six, and take the same upper-strip scale w as the [base setup](../twin-prime-sparse-gate-transfer/setup.md). In this note the path is stopped when its **chosen least** move would land at or below J, or when there is no allowed move, not whenever a different legal option could cross. All moves taken are actual above-cut moves. This refinement changes some terminal values; old matrices using a different stopping convention are not silently reused.

### The place of a paid stop is intrinsic

On the six lattice the entire set of possible sources with `p | x²−1` is `6p m ± d(p)`. Consecutive such sources are separated by at least `min(2d(p),6p−2d(p))>d(p)`. A p-crossing requires `J<x<=J+d(p)`. Consequently a given p corresponds to at most one possible crossing-source coordinate `beta_p(J)` on a fixed cut, whether or not it proves legal there. It is completely determined by J and p, or is absent. For example next to `6p m`, the `+d(p)` source crosses for `J in [6p m,6p m+d(p))`, the `−d(p)` source for `J in [6p m−2d(p),6p m−d(p))`. If each paid source b chooses one of its actual crossing labels p_b, these labels are pairwise distinct. Under complete absorption, the one integral boundary scalar `s(v)=p_(tau(v))<=w` is shared by all vertices in any given basin, and

    v belongs to the basin of b  iff  s(v)=0 modulo p_b.

There is no expanded product of all boundary moduli in the height of this observable. It is inexpensive but, by itself, it says nothing about the sizes of those basins.

### One query per root for a fresh terminal prime

Call q fresh for a path if its terminal crossing is by its least prime q and no **earlier chosen step** in that path used q. For any subset D of primes at most w, run the single common altered policy which ignores all primes in D and uses the smallest remaining prime in the neighbors, stopping if that prime exceeds w, is absent, or its displacement would cross. This masked run is only a counting device; success at an artificial stop is **not** a true twin. Let `b_{-D}(s)` be its terminal coordinate for root s, and `p_{-D}(v)` its remaining least neighbor prime (infinity if none).

If D includes a fresh terminal q but none of the primes chosen before that stop, the entire strict prefix is unchanged. At b the remaining least prime r is greater than q. On the ordered odd primes `d(r)>=d(q)` (equality may occur at twins). Thus the new policy still stops at that very same coordinate, either with a crossing or with no eligible remaining move. In particular for a singleton D={q},

    b_{-{q}}(s)=beta_q(J),   p_{-{q}}(b_{-{q}}(s))>q.

There is exactly one q-blind endpoint to test for a given (s,q), regardless of the number of earlier steps and mergers, and no CRT claim about its distribution is needed for this implication. In fact the unmasked least terminal location is obtained by querying only factors producing a strictly noncrossing move at the current vertex: if none exists, the coordinate where one stops does not depend on how it is eventually classified as a twin or a crossing.

For a **single shared random field** rather than one simulation per q, independently select each prime `p<=w` with probability `alpha_p=c p/w`, `0<c<2/7`. For any source in the strip, the sum of the distinct preterminal selection probabilities is at most `7c/2`: every legal `p<=7d(p)/6` and the entire precrossing displacement is at most `3w`. If q is fresh, conditioning on `q in D` does not change that bound, so a probability at least `alpha_q(1−7c/2)` realizes the equality just proved. For any endpoint-prime family F and arbitrary nonnegative root weights, writing `N_fresh(F)` for the mass actually terminating via fresh q in F,

    (1−7c/2) N_fresh(F)
      <= E_D sum_s weight(s) sum_(q in F intersect D) (1/alpha_q)
            1{b_{-D}(s)=beta_q(J), p_{-D}(b_{-D}(s))>q}.

The constants are independent of the lengths of the histories, of repetitions, and of the scale of the primes selected. The same union bound gives `Pr[b_{-D}(s) != b(s)]<=7c/2` for every source, since deleting labels only at its last step cannot change the stopping coordinate. Neither assertion assumes equidistribution of the actual integers at q. In particular, the fact that the masked algorithm does not query q does *not* make its output arithmetically independent of q. That is exactly what remains to be estimated.

### Much cheaper than charging an integer per place

For an ordinary least-crossing endpoint of the [balanced Chen description](round-02/RESUME.md), write the composite neighbor as `q u`, q its least crossing prime, `w/L<=q<=u<<wL`, and let the opposite neighbor P be prime. First exclude the square q=u for the next assertion. Both q **and** u are private across distinct such physical ends. Indeed if `u<=w` then `u<=q²` eventually, and `d(u)>=d(q)` makes u a second legal crossing at this same cut. If `u>w`, the whole interval for all paid stops has width at most `w+1`; the spacing `min(2d(u),6u−2d(u))` still permits at most one source divisible on either side by u. The two cases also forbid reutilization of a smaller q of one end as the larger u of another. The opposite prime P is likewise private (distinct lattice sources differ by at least six), and is much larger than either balance-scale factor.

With `q!=u` the shared projective terminal mark `[q:u]` has the standard reductions `[0:1]` at q and `[1:0]` at u; all other ordinary terminal marks have both coordinates units at both places. Its ordinary Euclidean projective height is `log(sqrt(q²+u²))<=log w+log L+O(1)`, not the sum `log q+log u`. The archimedean log-ratio `0<=log(u/q)<=2log L+O(1)`. The two coordinate flags themselves have height zero at the identity metric. This is a concrete opposite-sign two-place read from one genuine end scalar, uniform through an arbitrarily long shared prefix. The square case does not have these two primitive reductions; a small number of square or rare end *coordinates* is not in itself a small bound on their total incoming *mass*. Comparing end tags to independent tags at the distant roots in one spectrum, or bounding the masses of the masked boundary hits above, remains necessary. No twin-prime infinitude is claimed.
