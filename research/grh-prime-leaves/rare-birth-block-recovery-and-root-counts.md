# Rare birth-block recovery, a root-count inequality and a GRH transfer at its scale

2026-12-01 JST. Continues [the arithmetic exit bounds](arithmetic-exit-capacity-and-separated-ancestry.md), [the entropy integral](integrated-fixed-ancestry-entropy.md), and [the short-segment GRH mesh](short-segment-grh-ancestry-mesh.md). The purpose is to look for paths that retain enough information about where they started. This yields a target that can hold on a vanishing fraction of origins.

## Counting origins recognisable from their fixed terminal

Use the actual raw forest, starting with the ordinary five-form rough origins R0 and the subset C0 with B-1 prime. Retain alternate full birth blocks of width H, with labels j. Write R and N for the two retained population sizes here. In this note we **keep nonleaves**. In the binary forest each origin contributes a separate unit-weight birth child at its own physical vertex, alongside any actual incoming branches. Each origin follows its original trajectory. This convention preserves exact terminal partitions and the integral and KL identities and avoids paying the global full-leaf deletion error on a rare-event scale. We do not use the big/medium incoming-branch bound with these extra birth children.

Fix a cut y below all origins. The terminals T are positive roots reached before exit or the first endpoints below y. Alternatively run until the ultimate positive twin root (no exit). Let r_(T,j) count rough origins from block j at T. At each T take the m nonempty blocks of largest rough mass, breaking ties by increasing block index (take all nonempty blocks if fewer than m). This list is fixed by the arithmetic forest; its computation never uses the prime tags. The alternative rule r_(T,j)/r_T>=1/m also makes a list of at most m blocks. Let pi be the fraction of true origins whose block is on the chosen list. Let B_* be the number of retained blocks, M=max_j n_j, and J an upper bound on the number of exits. Exactly

    #different occupied roots >= pi N/(m M) - J,
    fraction ending in roots >= pi - m J M/N.                          (1)

Each terminal accounts for at most mM listed prime origins. All listed origins ending in exits account for at most mJM. These statements allow arbitrary multiplicities at any individual vertex. By the block sieve cap M/N << H/X for H>X^.49 with log H comparable to log X in the regimes used here. Thus one has
    #roots >= c pi X/(mH) - J,      root fraction >= pi - C m J H/X.
Constants only express the actual mass cap; (1) is constant-free with M measured. The same statements hold for rough origins with their own M,R. The experiment samples just one origin uniformly. The event of reaching a root at a cut y>=floor(sqrt(2X+1))+2 produces a maximum-label record >sqrt(2X+1); every preceding non-root label is at most this square-root bound.

For example take L=log X, H approximately sqrt(X) exp(-L^.6), m=floor(exp(L^.6/2)). At the raw cut X the exit penalty is O(L^-2 exp(-L^.6/2)), by the uniform cut bound; at y=floor(sqrt(2X+1))+2 it is O(X^(-1/4)L^-2 exp(-L^.6/2)). A lower bound pi >= exp(-.49 L^.6) on unbounded scales would already suffice at the former cut and yield a lower bound of the same order on the root fraction there. This is a sufficient target, not a bound on actual pi. At the ultimate roots, even pi X/(mH) unbounded suffices for twin infinitude. This last test can detect unboundedly many different roots without requiring their labels to exceed the slab's square-root gate in that same experiment. One cannot deduce the ultimate-target test from the positive trivial probability of guessing a birth interval.

## Loss and recovery of a block at an arbitrarily deep ancestor

There is an independent deterministic bound on how much a previously diluted block can contribute to a strong terminal association. Choose 0<delta<gamma<=1, use fixed rough shares at all joins, and consider origins x in block j for which some ancestral node v along the path has r_(v,j)/r_v<=delta, but the terminal T has r_(T,j)/r_T>=gamma. The counts of such recoveries satisfy

    #rough recoveries <= (delta/gamma) R,
    prime recovery fraction <= (R/N) delta/gamma.                        (2)

For fixed T,j with terminal share >=gamma select the maximal (by inclusion) descendant subtrees with that poor share. They are disjoint, cover the tagged poor visits, and contain at most delta r_T rough origins from j combined. At most 1/gamma block labels at T can qualify; sum over T. The argument is uniform in the path length, branch degrees and number of visits. In particular in the threshold-list version with gamma=1/m only the never-diluted paths are needed to determine the prime success fraction to this error. For the parameters above one can take delta=gamma exp(-L^.6); the replacement costs O(L^(.95+o(1)) exp(-L^.6)). The claim is about a fixed terminal partition; it does not treat a posterior peak at an arbitrarily chosen intermediate time as a successful recovery at that terminal.

The threshold and top-m tests serve different purposes. A top-m success at a terminal with many equally small block shares need not meet the threshold. Conversely, top-m failure guarantees that the terminal has origins in at least m+1 different guarded blocks. More quantitatively, under a no-root cut, all but 1/A of prime tags are in terminals with n_T >= N/(JA), for any A>1: sum the masses of the smaller terminals. In every such terminal max_j n_(T,j)/n_T <= A J M/N. Thus the usual inverse of that upper bound is a lower bound for the number of distinct widely separated contributing blocks at *each* such terminal. This also bounds the collision probability of two independent birth-block labels at that terminal.

## Transferring a rare one-origin test using only Dirichlet GRH

Fine-mesh estimate (1) in [the short-segment note](short-segment-grh-ancestry-mesh.md) admits the following higher precision **before deletions**. For fixed sigma>0, sigma+.05<eta<1, A>0, h=floor(exp(L^eta)), v=(log h)/4, P=primorial(v), uniformly in the grid translation,

    sum_c |n_c^0-lambda_y r_c^0| <<_A N exp(-A L^sigma),              (3)

with the original local lambda_y, exact log(y-1) retained. Take H a multiple of h and restrict to the guarded blocks. For sigma=.6 one may use eta=.75; h=o(H). This precision is not supplied by replacing lambda_y by a constant across the entire slab.

Here are the parameter checks. The forbidden-prime density sum in either Bonferroni sieve is O(log L). Choose even J comparable to K L^sigma/log L, with K sufficiently large in terms of A,sigma. The tail (e O(log L)/(J+1))^(J+1) is at most exp(-(K sigma+o(1))L^sigma), up to the rounding convention for K. Dividing by the Euler products costs only fixed powers of L. Meanwhile log D=(J+1)log z=O_K(L^(sigma+.05)/log L)=o(log h). The divisor sum with residue multiplicities remains D^(1+o(1)); factors exponential in omega(d) have a fixed base. Prachar's Dirichlet-GRH mean-square bound on reduced classes summed over all linear characters, in the short-segment note, therefore gives the unweighted AP-error contribution X h^(-3/8+o(1)). The ordinary count error after summing over intervals and phases is X h^(-3/4+o(1)); prime powers and endpoint unweighting are negligible at (3). For an arbitrary initial grid, smooth over shifts of size h exp(-B L^sigma), choosing B>A+3. The restriction of the mean costs at most exp(B L^sigma), absorbed by these errors; choose K also for the Euler tail after this loss. Returning to the original shift moves O(X exp(-B L^sigma)+X/h) integers across boundaries, enough for (3). Whole cells can be selected or discarded. See [Goldston–Yildirim, Canadian J. Math. 50 (1998), equations (1.1)–(1.4)](https://doi.org/10.4153/CJM-1998-031-9) for the conditional upper bound, attributed there to Prachar.

Apply (3) to the **fixed geometry** of any of the success/dilution tests above. For a fine cell c in one retained block, let r_c^+ count its rough origins passing the test. Set
    Q = sum_c (lambda_y r_c^0 - (r_c^0-r_c^+))_+,    (x)_+=max(x,0).
Since at most r_c^0-r_c^+ prime origins can fail in cell c, (3) implies

    prime fraction ending in roots >= Q/N - O_A(exp(-A L^sigma))
                                         - m J M/N.                     (4)

The positive part is 1-Lipschitz. This applies to either type of list or to threshold success with no prior dilution. At sigma=.6, the analytic error in (4) can be placed below the macroscopic exit penalty by choosing A>1; no leaf-deletion or O(1/L) term dominates the test. Formula (4) also remains valid if r_c^+ is replaced by a certified lower count obtained by following only some origins. More generally the exact finite-cell lower bound uses n_c^0 in place of lambda_y r_c^0 and requires no distributional assumption. Successful cells must be very pure for this particular minorant to be positive. The new GRH precision accommodates a stretched-exponentially rare signal; it does not show that such cells exist in the needed quantity. Also Q is a geometric lower test applicable to rough starts: a sufficiently strong rough list bound on the same real forest can itself force roots. The unresolved point is an actual association of origins and terminals, or arithmetic information on prime marks inside mixed fine cells.
