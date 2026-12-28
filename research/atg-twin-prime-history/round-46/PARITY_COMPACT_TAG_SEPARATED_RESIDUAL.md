# R46 supplement: put the compact tag strictly above the Selberg radius

In `PARITY_COMPACT_LOG_TAG_QUADRATIC_COMPARISON.md`, the low-tag error (2) came from

    B_* K_hi/(L log R) sum_{q<=x^delta} (log q)(1+log q)/q.

The constants in the actual conditional-square upper are fixed by the original one-slot upper sieve and its level, uniformly for all sufficiently small fixed radius exponents b in a preassigned interval. Thus the displayed bound is O((delta^2/b+o(1)) B_* K_hi) when R=x^b. Taking delta=b incurs only O(b B_* K_hi), which can be made as small as desired by choosing b sufficiently small **after** the absolute constants, and then epsilon sufficiently smaller than b for the near-top error. This costs no additional inverse-log main factor.

We can therefore require strictly **q>R** in the compact tag between the two tails. Now on an actual factorization P=q a with q prime in that compact interval the identity

    S_R(P)=S_R(a),        U_R(P)=U_R(a)

is exact for the old high-only coefficients; none of their divisor primes equals q or exceeds R. As in the preceding note repeated compact factors have negligible mass. Replace log q/log P by log q/L at error O(1/L) times the full-square mass (bounded by O(B_* K_hi) on both pure model and true cohort by the positive quadratic upper). On true or model measure, the compact scalar is thus, up to the quantified negligible errors,

    sum_{qa=P=2u+1, R<q<=x^{1-epsilon}, q prime}
          (log q/L) U_R(a) a_x(u) 1_class 1_{P wrough}
                  * [1_{N prime} or 1_{N wrough}/(L V(w))],
           N=qa+2.

The high-neighbor quadratic now depends on the **companion factor a alone**, not on the product qa or moving tag q. The q-factor is a true prime of positive-power size, and its companion a also has a fixed positive lower exponent. The P-wrough condition is simply P^-(a)>w because q>R>w. The fixed class of u is a fixed unit class of qa, as in R44. This is a structural reduction of the compact residual, not a weighted prime distribution assertion.

There is a legitimate limited use of the original +1 Type-II on the model side. Take any fixed upper/lower divisor polynomial supported at a log-power level for the N wrough indicator. Each pin d|N then imposes qa=-2 mod d (a unit class when d is odd and outside the fixed class), handled by finite character orthogonality, as is the fixed class. The nonnegative companion U_R(a) may be clipped to a fixed log power L^C at arbitrarily log-small **absolute mass** cost on this positive tagged actual sum: |S_R(a)|^2<=tau(a)^2<=tau(P)^2, and the number of prime tags >R of one P is O_b(1). The original A pointwise fixed-log bound and high fixed integer divisor moments on P show that the tail above L^C costs O(x L^{-D}) for any prescribed fixed D after choosing C large. This also holds with log-power coefficients/pin polynomial weights (increase D). On the proxy-replaced expression keep that same clipped companion; its bound is fixed before the discrepancy precision. Therefore original +1 Type-II can replace the q-prime test by its original full-cell bounded prime proxy on this **polynomial model sum**, with arbitrary fixed inverse-log error after the finite pin and dyad factors have been included. Weighted q factor log q/L is bounded with bounded variation on a dyad and may be included in the uniform interval discrepancy by partial summation. No claim about a general coupled multiplier is made.

This last Type-II statement is for the specified fixed polynomial N model, not a replacement with the true N-prime condition, and not an automatic removal of the positive/negative polynomial omission on a new proxy-weighted sum. That omission at the required scale must be proved in any subsequent exact-model calculation. The actual compact scalar still has 1_{qa+2 prime}, a coupled second-prime test beyond the ordinary Type-II theorem. Likewise the full-square lower comparison in the preceding note is still missing. Thus this factor-separation improvement and small tail budget do not imply twin-prime infinitude.
