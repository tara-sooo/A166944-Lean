# A quarter-power GRH test for surviving long-distance ancestry

2026-12-01 JST. This applies [the rare-list root inequality](rare-birth-block-recovery-and-root-counts.md) at an arbitrarily deep actual terminal using a different starting population. The purpose is to bring the analytic error down to the order of the crossing capacity at the square-root cut. The GRH transfer and its error below are proved; the geometric lower bound needed for twin infinitude is open.

## Encode the whole initial sieve in the period

Let L=log X, z=sqrt(log L), and P=prod_{p<=z}p=L^o(1) for large X. Use B=12 mod 30 and no factor 7<=p<=z of any B+j, -2<=j<=2. Include all such origins in the slab [3X/2,2X] irrespective of their incoming edges, using the birth-child convention if needed. R is this rough population, C its subset with B-1 prime, N=|C|. Unlike the denser-sieve lane XVII parameter z=exp(L^.05), all of this new roughness is exactly a set of admissible classes modulo P. Every such class a has (a-1,P)=1. The amounts satisfy |R| asymp X/(log z)^5, N asymp X/[L(log z)^4]. Indeed the admissible fraction is 1/30 times prod_{7<=p<=z}(1-5/p); the prime ratio is P/[phi(P)(L+O(1))]. The estimates below also give the second mass assertion. This population suffices for a genuine large record, although its probability measure differs from that of lane XVII.

On complete intervals [b,b+h) with h=X^(1/2+o(1)), split by these phases. Write r_c,n_c for integer and prime counts and lambda_b=P/[phi(P)log(b-1)]. The prime form is B-1. Up to harmless endpoint terms, on **every** spatial translate,
    sum_c |n_c-lambda_b r_c| / N << L^(2+o(1)) sqrt(P/h).               (1)
Averaged over a uniform translate of the spatial grid, the RHS is
    L^(1+o(1)) sqrt(P/h).                                              (2)
The common normalization N is for the entire slab. Full cells in an arbitrary subset can be retained. The error O(h) from the two incomplete end intervals, even divided by N, is negligible at these scales. The slowly varying local logarithm must be retained to achieve this accuracy.

Here are details of the uniform assertion. On modulus P, let E_a(u,d)=psi(u+d;P,a)-psi(u;P,a)-d/phi(P) for reduced a. By Prachar's GRH estimate (1.1)–(1.4) in [Goldston–Yildirim](https://doi.org/10.4153/CJM-1998-031-9), the sum over a of the integral over a dyadic interval u~X of |E_a(u,d)|^2 is O(X d L^2), for 1<=d<=4h. The same bound holds over any comparable range needed after translating the base. For j from 0 up to O(log h), at dyadic length d=2^j there are O(h/d) intervals [u+kd,u+(k+1)d] that may occur in a binary decomposition of a prefix of length at most 2h. Each prefix needs at most one per scale. Cauchy followed by summation over all these alternatives and integration gives
    sum_a integral_{u~X} sup_{0<=t<=2h} |E_a(u,t)|^2 du << X h L^4.
For fractional t, the remaining piece of length <1 contributes at most O(L) for each a at each u, even after maximization. Its total squared contribution is O(X P L^2), absorbed since P<=h. For each fixed grid block [b,b+h], take u in [b-h,b]; its error is the difference of two prefix errors from u. These intervals of possible u are disjoint over b. After integrating and dividing by h,
    sum_{b,a}|E_a(b,h)|^2 << X L^4.
The shift by one to the prime coordinate is immaterial. Cauchy over O(XP/h) interval/phase cells now gives X L^2 sqrt(P/h) for weighted counts. Divide by log(b-1) to remove the log prime weight. Globally the prime powers cost O(sqrt X L^2) in weighted counts, and the relative variation of a log weight on one interval is O(h/(XL)). Ordinary integer counts per cell are h/P+O(1), hence their weighted comparison costs O((XP/h) max lambda_b). These errors and endpoint changes are all negligible in (1). Division by N proves (1), with factors (log z)^O(1) absorbed by L^o(1). The same proof, without the maximal step, directly integrates |E_a(b,h)|^2 over translated starts, with bound O(Xh L^2). Averaging over a shift of length h divides by h and saves two logarithms in the squared error. Cauchy and unweighting prove (2). These estimates detect one prime at the origin only.

## Combine fine cells, the actual rough rank and the low cut

Let H=2h. Retain every other complete H-block and use its index for the birth label j. For a fixed cut y in [Y,5Y/4], Y=floor(sqrt(2X+1))+2, let each terminal list the single j holding most of its rough origins, ties by increasing j. Choose y by the [averaged crossing count](square-root-tail-cut.md), giving at most J<<X^(1/4)/L^3 exits. The choice of y uses raw edges and can be made before selecting a grid shift. Tests using local cohorts before this terminal may also be intersected with list membership. The true prime mass of any birth block has the cap M<<NH/X: the one prime form is sieved up to H^kappa, the other four through z, using an ordinary fixed-dimensional upper sieve. These constants are uniform in shift.

For each retained fine phase-cell let r_c^+ be the number of its rough origins on the terminal list (or passing its restricted test). With the shift s indicated, put
    Q_s = sum_{c retained} (lambda_b r_c - (r_c-r_c^+))_+.
Let p_X be the probability for a uniform origin in the entire new prime population C that its path reaches a twin root at or above y. Cell capacity, the Lipschitz positive part and the list counting argument give the exact lower estimate
    N p_X >= Q_s - sum_{c retained}|n_c-lambda_b r_c| - J M.
The complementary half of the birth blocks can always be ignored, and no comparison of different terminal rankings under different shifts is required.

* For any prescribed translate take h=floor(sqrt(X)L^(10/3)). The GRH error in (1) and the exit term JM/N are each at most X^(-1/4)L^(1/3+o(1)). A geometric lower Q_s/N >= X^(-1/4)L^(1/3+eps), for fixed eps>0 on unbounded scales, gives p_X >= (1-o(1))Q_s/N.
* Allow a uniform shift modulo 2H (including the guard parity), h=floor(sqrt(X)L^(8/3)). Apply the same inequality on each shift and average it. The cells before guarding are just the h-grid, so (2) bounds the averaged absolute error even though the success test and ranking may themselves vary with s. Now BOTH errors are at most X^(-1/4)L^(-1/3+o(1)). In particular, **an averaged geometric lower E_s Q_s/N >= X^(-1/4) on an unbounded sequence would imply p_X >= (1-o(1))X^(-1/4) there**, and hence twin infinitude. A threshold X^(-1/4)L^(-1/3+eps) is also sufficient.

The root lower records are strict since y>=floor(sqrt(2X+1))+2. The analytic uncertainty is smaller than the example target X^(-1/4); the sign and size of the actual rough-cell quantity Q_s are not established at that scale. Equidistribution of one prime in cells cannot determine which future terminal receives mixed origins inside a cell. Replacing the arithmetic forest with independently resampled prime residues would change r_c^+ and invalidate this implication.

## A prime-sensitive linear remainder inside mixed cells

There is a useful distinction between the geometric minorant Q_s and the actual prime test. Write f_s(B) for exact list membership, zero on discarded blocks, and d_c=r_c^+/r_c on each nonempty retained fine cell (zero elsewhere). Because 0<=lambda_b<=1 for large X, (lambda_b r_c-(r_c-r_c^+))_+ <= lambda_b r_c^+. Since lambda_b varies by a relative O(1/L) over the slab, a lower Q_s/N of the target order already forces a comparable rough-list success fraction. The ordinary two-form exit bound and the rough block cap then force twins from the rough population alone if its list mass dominates the rough exit capacity. N in this remark can be replaced by its explicit Euler-product main size. This is the rough-shadow obstruction from XVII at the present scale.

One can instead remove the full rough term from the prime test. Define the centered score of true primes
    D_s = sum_{B in C, retained} (f_s(B)-d_{c(B)}).
Its summands have coefficients fixed entirely by the ordinary rough forest and mean zero under the uniform rough distribution in *each* fine cell. Exactly
    #listed prime tags = sum_c d_c n_c + D_s.
Estimate (1) or (2) replaces the first term by sum_c lambda_b r_c^+ with error bounded by the corresponding absolute discrepancy. At the averaged choice h=floor(sqrt(X)L^(8/3)) it follows that
    p_X >= E_s [sum_c lambda_b r_c^+ + D_s]/N
                          - O(X^(-1/4)L^(-1/3+o(1))).
In particular E_s D_s/N >= X^(-1/4) alone would imply a large record on unbounded scales, without a lower bound on the rough list baseline. This is a single signed prime sum at the origin, for the actual whole-trajectory terminal, with no prime-dependent weights or saturation factors. No positive estimate for this sum is proved.

Some of the centered score can be controlled further for fixed grids. Order the rough locations within each phase cell by B and let V_c be the total variation of the binary test f_s on that list (its number of switches). Uniformly in the translate, the proof of (1) bounds the sum over c of the maximum absolute prime-minus-lambda cumulative count of a prefix of c by N L^(2+o(1))sqrt(P/h). Indeed for each interval each of its prefix errors is bounded by two moving maximal errors from the preceding interval; Cauchy gives the same sum of squares as above. Prime powers, ordinary rounding, and local log-weight variation remain bounded by the same aggregate errors after taking prefix maxima. Since sum_{B in R intersect c}(f_s(B)-d_c)=0, summation by parts gives for the *signed contribution* from any collection of cells with V_c<=K an absolute upper of
    (1+K) N L^(2+o(1))sqrt(P/h).
At the fixed choice h=floor(sqrt(X)L^(10/3)), the cells with V_c<=L^(eps/2) cannot alone produce a mean centered score as large as X^(-1/4)L^(1/3+eps). This isolates the unresolved contribution in that formulation to admissible residue classes where list membership changes many times over successive rough origins. The variation restriction is on the actual arithmetic function and has not been presumed for all cells.
