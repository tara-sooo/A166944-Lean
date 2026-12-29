# R73: a near-full actual low-history selector using the rough complement of the genuine residual

The broad auxiliary tag extraction of R72 uses a large fixed reciprocal palette to make the preceding closed-prime upper small. Repeating it with additional prescribed prime slots pays a growing harmonic cost and provides progressively smaller minimal height gains. We give a different **positive near-full selector**. It acts on the same genuine preceding true-prime cohort, identifies the entire rough complement of its actual remaining integer, and retains that complement as one additional, unrestricted rough factor. The selected full moduli can have arbitrarily near-full fixed log-height, or even moving height \(X^{1-o(1)}\). Their reciprocal mass is bounded at the preceding actual rare mass, and they satisfy a relative positive prime AP lower. The selected near-full product itself obeys a genuine negative-history bracket. We do not assert well-factorability of this new large rough-complement slot, or preservation of a prescribed rare low-tag palette throughout that slot. In particular this does not amplify the original rare low-root density or yield new twin endpoints.

## 1. Input and statement

Let \(L=\log X\), \(H=\log L\), fix \(0<\theta<1\), and consider any nonnegative actual source weights \(a_d\) supported on six-unit moduli \(d\le X^\theta\). Put
\[
 B(d)=\#\{p\text{ prime}:X<p\le2X,\ p\equiv1\bmod6,\ p\equiv2\bmod d\},
 \qquad H_0=\sum_d a_d/\phi(d).
\]
Assume the **actual relative preceding lower**
\[
                    \sum_d a_d B(d)\ge c_0(X/L)H_0 .
\]
For the entire construction we may alternatively assume the stronger, restricted preceding incidence lower
\[
     S_0:=\sum_d a_d\#\{p\text{ counted by }B(d):\
                          |G((p-2)/d)|\le t\}
                             \ge c_0(X/L)H_0,                  \tag{1}
\]
with \(t=o(Lw)\) as below. If this restricted lower is already known, we use precisely those actual good incidences as the preceding population. Otherwise, when \(L^{3/4}=o(Lw)\), (1) follows with \(t=L^{3/4}\) and a decreased \(c_0\) from the ordinary fixed high moment deletion given in Section 2. All constants \(c_0\) here are fixed positive numbers. The weights may be arbitrarily rare. In particular the R67--70 actual sublinear or R68 fixed-proportion low-history products, supported strictly below one half, meet (1) by relative Dirichlet GRH in each actual AP. The aggregate form also permits an already established R72 combination beyond one half, or the combined beyond-five-eighths application, provided its actual relative lower has been proved. We do not use individual GRH above its range.

Let \(G\) be the fixed compensated completely additive, zero-slope observable used in R67--72, with \(|G(n)|\le C_G\log n\) on six-units and the R55 ordinary integer fixed high moment bounds. Suppose the preceding specified source satisfies, uniformly on its nonzero weights,
\[
            -C_1 L w\le G(d)\le-c_1 L w,\qquad w=w(X)>0,      \tag{2}
\]
for fixed \(0<c_1\le C_1\). Here \(w=1\) covers a fixed-proportion deficit, and \(w=1/\ell_{j+1}(L)\) covers the R67 iterlog construction, with fixed \(j\). For smaller moderate deficits the input (1) explicitly needs the preceding good-residual lower with an appropriate \(t=o(Lw)\), since the automatic \(L^{3/4}\) deletion need not suffice. The additional near-full weights defined below will obey a corresponding actual \(G(D)\) negative bracket.

Choose a logarithmic smooth-height cutoff \(W=\sigma L\) with \(H=o(W)\), \(2\sigma<(1-\theta)/2\), and \(C_G W+t\le c_1 Lw/2\) for large \(X\). In the fixed-proportion case \(W=\sigma L\) for a sufficiently small fixed \(\sigma>0\) is allowed. In the moving case one may take any \(H\ll W=o(L)\) with \(W=o(Lw)\) and the stated good-residual condition. Choose fixed small \(\xi>0\) and fixed large \(R_0>1\), in the order specified in the proof below, and set
\[
     \zeta=\xi\sigma,\qquad \tau=\zeta/R_0,\qquad Y=X^\zeta.
\]
Thus \(\log Y=\xi W\) and \(\tau L=\xi W/R_0\); all tend to infinity, and are larger than \(H\) by a factor tending to infinity. For each prospective full modulus \(D=db\), predefine the nonnegative source weight
\[
 \boxed{\quad
 \widetilde a_D=\sum_{\substack{db=D,\ b\ Y\text{-rough}\\
      X^{1-2\sigma}\le D\le2X^{1-\tau}\\
      |G(D)-G(d)|\le C_G W+t\\
      -(C_1+c_1/2)Lw\le G(D)\le-(c_1/2)Lw}}
                            a_d .
 \quad}                                                       \tag{3}
\]
This is an actual arithmetic definition of a modulus coefficient, independent of which prime parent is later attached. The rough part \(b\) is not required to consist of specially selected prime labels. Its prime factors are simply above \(Y\), and its actual complete history is included in the check of \(G(D)\). If the base \(d\)'s are built from the R67--70 subpower labels below \(Y\), as in the main application, every decomposition in (3) is unique: \(d\) is exactly the \(Y\)-smooth part of the full integer \(D\), with powers included. Thus \(0\le\widetilde a_D\le1\) if \(0\le a_d\le1\). In general (3) sums the possible decompositions, and nonnegativity suffices for all the statements below.

We prove
\[
 \boxed{\quad
   \sum_D\widetilde a_D B(D)\gg_{c_0,\theta,G} \frac X L H_0,
    \qquad
   \tau H_0\ll_{c_0,\theta,G}\sum_D\frac{\widetilde a_D}{\phi(D)}
                       \ll_{c_0,\theta,G} H_0 .
 \quad}                                                       \tag{4}
\]
Constants can also depend on the other fixed choices just made, but not on \(X\), or on the smallness of the actual preceding source mass. In particular the first estimate and the upper natural mass estimate give the desired relative single-prime lower for the full near-full moduli in (3). The lower natural mass estimate ensures the new coefficient mass has not disappeared at an unaccounted rare scale. In the fixed case it is comparable to the original mass with fixed constants. In the moving case the stated mass loss in the lower comparison is the factor \(\tau\asymp W/L\), at worst an inverse-logarithmic power in the displayed ranges \(W\gg H\). We explicitly retain a free residual of height at least \(X^\tau\), rather than setting \(D=p-2\).

## 2. True residual has a small but nonnegligible smooth part on positive mass

For each original actual incidence \((d,p)\), put
\[
           a=(p-2)/d,\qquad
           s=\prod_{\substack{q\le Y\\q\ {\rm prime}}}
                                      q^{v_q(a)},\qquad b=a/s.
\]
They are the exact positive six-unit integers in the genuine integer factorization. In particular \(s\) is \(Y\)-smooth and \(b\) is \(Y\)-rough.

### An upper on the small-factor logarithmic mass

Choose a fixed \(0<\kappa<(1-\theta)/2\), and ensure \(\zeta<\kappa\) by our choices. For every \(q\le Y\), \(q\ge5\), and power \(q^j\le X^\kappa\), the true AP incidence \(q^j\mid a\) is \(B(dq^j)\). Brun--Titchmarsh applies to the actual reduced class modulo \(6d q^j\), because \(\theta+\kappa<1\). It gives uniformly
\[
              B(dq^j)\ll_\theta \frac X{L\phi(d)q^j}.
\]
In fact \(\phi(dq^j)\ge\phi(d)\phi(q^j)\ge(4/5)\phi(d)q^j\), also when \(q\mid d\). (For overlapping prime factors the first inequality is stronger than the usual equality for coprime factors.) The slightly different constants from the fixed sign are harmless.

For the higher powers \(q^j>X^\kappa\), necessarily \(j\ge2\). Count all ordinary residual integers \(a\) in their interval, without asking for primality of \(da+2\). They number \(O(X/(d q^j))\) when the event is possible, because \(q^j\le2X/d\) in that case and the rounding \(+1\) is absorbed; otherwise the count is zero. The convergent sum
\[
          \sum_{\substack{q\ge5,\ q\ {\rm prime}\\ j\ge2}}
                   \frac{\log q}{(q^j)^{3/4}}<\infty
\]
then bounds the large-power logarithmic contribution by \(O((X/d)X^{-\kappa/4})\) for each \(d\).

Using \(\log s=\sum_{q\le Y}\sum_{j\ge1,\,q^j\mid a}\log q\), sum these nonnegative contributions over the actual preceding incidences with weights \(a_d\). The elementary prime harmonic log sum gives \(\sum_{q\le Y}\log q/(q-1)\ll \log Y\). Consequently
\[
 \sum_d a_d\sum_{\substack{p\in P_X^+\\d\mid p-2}}\log s
                   \ll_\theta \zeta X H_0+o((X/L)H_0).         \tag{5}
\]
Here \(P_X^+\) is the genuine prime population of (1); the bound uses no conditional law of \(a\). Dividing by (1) and applying Markov, the weight of preceding incidences with \(\log s>\sigma L\) is at most
\[
 O_\theta\left(\frac{\zeta}{c_0\sigma}\right)S_0+o(S_0).
\]
Choose \(\xi=\zeta/\sigma\) sufficiently small in terms of \(c_0,\theta\) that this loss is at most \(S_0/4\) for large \(X\). This works uniformly for \(W=\sigma L\gg H\): all negligible high-power errors remain power-small, and \(W\to\infty\). The positive upper on all incidences is simultaneously an upper on any selected good incidence population of (1).

### A lower bound on the same smooth part, by a closed upper

The other end of the interval is important. For arbitrary \(d\le X^\theta\), the elementary R72 closed sieve proof continues to hold with
\[
             R=X^{(1-\theta)/10},\qquad z=X^{(1-\theta)/100}.
\]
Indeed its Selberg R-squared intersection error with the crude bound in that note is \(O(R^4 L^4)\), power-small compared with \(X/(d L)\). The ratio \(\log R/\log z=10\) still makes the normalized squarefree expected-log proof work. Denote by \(C_\theta\) its resulting upper constant. Require also \(\zeta<(1-\theta)/200\), so all primes up to \(Y\) are within the sieve cut.

Take the auxiliary palette of **all** primes \(X^\tau\le q\le Y\), omitting any prime factor of \(d\) for each \(d\). This omission does not change the harmonic mass materially: at most \(O_\theta(1/\tau)\) such primes divide \(d\) and each is \(\ge X^\tau\), so their total reciprocal contribution is \(O((L/W)e^{-c W})=o(1)\) in the fixed and moving ranges, since \(W\gg H\). The ordinary prime reciprocal estimate uniformly at both endpoints tending to infinity gives the palette harmonic mass
\[
                 \sum_{X^\tau\le q\le Y,\ q\nmid d}1/q
                          =\log(\zeta/\tau)+o(1)=\log R_0+o(1).
\]
It is a large fixed number if \(R_0\) is large. If \(s<X^\tau\), the actual residual \(a\) contains no factor from this palette. The R72 upper applies to this closed cohort *on the same true-prime incidence* and yields
\[
 \#\{p\in P_X^+:d\mid p-2,\ s<X^\tau\}
                         \ll_\theta \frac X{L\phi(d)} R_0^{-1}.
\]
Choose \(R_0\) sufficiently large in terms of \(c_0,C_\theta\) that its weighted sum is at most \(S_0/4\). Since \(\sigma,\zeta\) are chosen before this fixed \(R_0\), the moving \(\tau L\asymp W\) still tends to infinity and exceeds \(H\) by a divergent factor. There is no iteration of deteriorating stage constants. All these selections concern the two ends of the logarithmic smooth mass of the **same** integer residual.

### Keep the ordinary cofactor cost as well

If the restricted good lower (1) is already available, the first two exclusions are upper estimates on this very same subpopulation (proved by enlarging to all preceding incidences), and preserve its condition \(|G(a)|\le t\). This version is useful even for smaller moderate deviations, for which a generic ordinary high-moment deletion need not have the required size.

Otherwise every \(a\) lies in an interval contained in \([X/(2d),2X/d]\). Its height is polynomial in \(X\) because \(d\le X^\theta\). As in R70--72, the R55 ordinary integer fixed even \(m\)-moment bound gives \(O_m((X/d)L^{-m/4})\) bad ordinary residuals for \(|G(a)|>L^{3/4}\). Summing this absolute deletion with \(a_d\) costs \(o((X/L)H_0)\) for fixed \(m>4\), establishing (1) with \(t=L^{3/4}\) and a decreased fixed \(c_0\). This uses the actual integer residual and not an independently sampled history.

Combining the first two exclusions on the restricted preceding mass, at least a fixed positive fraction of that **same actual preceding mass** has
\[
                 X^\tau\le s\le X^\sigma,\qquad |G(a)|\le t.   \tag{6}
\]
The smooth part's upper and lower use different complementary estimates but are imposed together by the union bound; no product of hypothetical independent probabilities is used.

## 3. Near-full selected modulus, genuine negative source, and relative mass comparison

For every retained incidence define \(D=db=(p-2)/s\). The height bounds in (6) give
\[
                       X^{1-2\sigma}\le D\le 2X^{1-\tau}
\]
for all sufficiently large \(X\); the lower follows even allowing \(p-2\ge X-2\), by the extra factor \(X^\sigma\) of slack. Its actual cofactor is exactly \(s\), with \(p\equiv1\bmod6\) and \(p\equiv2\bmod D\). The prime is genuinely nonterminal, since \(s>1\) and \(D>1\). The additive identity is
\[
                G(D)=G(d)+G(b)=G(d)+G(a)-G(s),\qquad
                |G(s)|\le C_G W .
\]
By (6) this satisfies the first cost restriction in (3). The chosen bound \(C_G W+t\le c_1 Lw/2\) gives the second negative bracket there. In particular \(D\)'s **total actual history** is certified low in (3); it is not merely a large modulus bearing some small negative subproduct with uncontrolled other cost. The actual prime parent's history satisfies \(G(p)=G(d)+G(a)+O(1)\) by its genuine nonterminal shift discrepancy, so retains the preceding low-history bracket up to \(t+O(1)=o(Lw)\) as well. No negative-cost claim is made about each individual rough factor of \(b\).

Each good incidence maps to one admissible pair \((d,b)\) in (3). If several decompositions give the same \(D\), (3) adds their nonnegative weights, so the full weighted AP incidence is at least the original good mass. This proves the first lower of (4) directly.

It remains to compare the new coefficient main to the original rare main. For fixed \(d\) in the source, the rough \(b\)'s in (3) have
\[
            X^{1-2\sigma}/d \le b\le 2X^{1-\tau}/d .
\]
All their containing dyads have height at least a fixed positive power of \(X\), uniformly in \(d\le X^\theta\); choose \(2\sigma<(1-\theta)/2\). They span a logarithmic interval of width at most \(2\sigma L+O(1)\). The elementary dimension-one upper sieve for \(Y\)-rough integers in any such dyad \([B,2B]\) gives
\[
              \#\{b\in[B,2B]:P^-(b)>Y\}\ll_\theta B/\log Y .
\]
One can obtain this by the explicit Selberg square proof in R72 Section 1 with a single excluded root, using \(R_b=X^{(1-\theta)/20}\), since \(B\gg X^{(1-\theta)/2}\). Choose \(\zeta<(1-\theta)/200\); the normalized expected squarefree log-height is \(O(\log Y)\), so Markov gives a fixed proportion of the main Selberg denominator below \(R_b\), and the \(O(R_b^4 L^4)\) rounding is negligible against \(B/\log Y\). The local product here is the usual \(\asymp1/\log Y\). This is valid also at moving \(Y=\exp(\xi W)\) with \(W\gg H\); \(\log Y\to\infty\), and the same fixed-level sieve proof only gains margin.

For any such rough \(b\), \(b/\phi(b)=1+o(1)\) uniformly. Indeed it has at most \(O(L/\log Y)\) prime factors counting multiplicity and all exceed \(Y\); their reciprocal sum is \(O(L/(Y\log Y))=o(1)\) in both ranges. Thus summing over the \(O(1+\sigma L)\) dyads yields
\[
          \sum_{\substack{b\ Y\text{-rough}\\
                   X^{1-2\sigma}/d\le b\le2X^{1-\tau}/d}}\frac1{\phi(b)}
             \ll_\theta\frac{1+\sigma L}{\log Y}
             \ll_\theta 1+\sigma/\zeta=O_{\theta,\xi}(1).       \tag{7}
\]
The actual restriction on \(G(D)\) or \(G(D)-G(d)\) only decreases this positive upper. Since \(\phi(db)\ge\phi(d)\phi(b)\), (7) implies the upper on the new mass in (4), even if \(d,b\) have common factors. When the old labels are below \(Y\), the decomposition is in fact unique and coprime, as described after (3).

Finally, the full Brun--Titchmarsh upper is valid even for these near-full moduli \(D\le2X^{1-\tau}\). We have \(\log(2X/(6D))\ge\tau L-O(1)\to\infty\), giving
\[
                           B(D)\ll \frac X{\tau L\phi(D)} .
\]
Together with the actual positive first estimate in (4), this gives the lower bound \(\sum_D\widetilde a_D/\phi(D)\gg\tau H_0\). This completes the full relative mass comparison. In particular the new positive birth is relative to the mass of a **predefined** actual near-full low-cost modulus family (3), not to a family chosen only after primality has already been counted with no corresponding mass upper.

## 4. Consequences, and what the selector does not change

For any prescribed fixed \(\eta>0\), choose \(2\sigma\le\eta\) with the fixed positive margins above. All supported full moduli satisfy \(D\ge X^{1-\eta}\) and \(D\le2X^{1-\tau}\) for some fixed \(\tau>0\). This proves a true near-full relative selector on the same rare source, with comparable natural coefficient mass, without propagating a dwindling relative constant through many sparse prime slots. If \(w=1\) and the original fixed-proportion deficit is given (e.g. R68's adaptive supply), choose \(\sigma\) small relative to that fixed deficit; the full selected modulus then has a fixed-proportion compensated negative history by (3).

The general moving variant has \(D\) in \([X e^{-2W},2X e^{-cW}]\) for fixed \(c=\xi/R_0>0\), and its actual free smooth cofactor in \([e^{cW},e^W]\), with \(H\ll W=o(L)\). The new reciprocal mass is bounded above at the old rare mass and below at that mass times \(W/L\). The R67 genuine iterlog profile is retained for any such \(W=o(L/\ell_{j+1}(L))\) and the ordinary deletion \(t=L^{3/4}\). For example \(W=L^{7/8}\) has these properties. Much more tightly, for the original \(H^2\)-height tag band choose \(W=H^3\). Then every tag prime of \(d\) is below \(Y=\exp(\xi H^3)\), so (3) has unique decomposition and, for 1-bounded base coefficients, remains 1-bounded. Its near-full modulus range is \(X\exp(-O(H^3))\) to \(X\exp(-cH^3)\); the free cofactor still tends to infinity faster than any fixed log power. The natural mass lower loses at most an inverse-logarithmic factor of size \(H^3/L\).

For a preceding moderate-deficit construction with \(Lw\gg\sqrt L\) and already established relative good-residual incidence lower \(|G(a)|=O(\sqrt L)\), one may instead choose \(W=L^{1/4}\). Then \(W+t=o(Lw)\). For example this preserves the actual deficit scale \(\sqrt{LH/\log H}\) with that good-residual input. Some base tag primes may exceed \(Y\) in this application; uniqueness of decomposition is not required. The coefficient (3) is the sum over its actual base divisors, and \(\phi(db)\ge\phi(d)\phi(b)\) still proves the upper natural mass comparison. No claim that those coefficients are 1-bounded or well-factorable is made in this more general case. The new good prime incidences retain exactly the original base \(d\) and good residual \(a\); mapping them to a full \(D\) by the unique smooth split of that \(a\) does not resample or weaken the good-residual condition.

In the main R67--70 source, the original base weights are supported on products of actual small band labels. Then the new full modulus \(D\)'s exact \(Y\)-smooth part is the original \(d\). Our choice to group all remaining rough factors into \(b\) does **not** make this full convolution triply well-factorable at near-full level: a large prime or almost-prime \(b\) may defeat an arbitrary balanced split. Nor does it imply that almost all the log-height of \(D\) is assembled from individually prescribed rare negative labels. The proof controls the actual **total** \(G(D)\) through \(G(a)-G(s)\), and \(b\) is otherwise unrestricted within the rough and height conditions. In particular this does not solve the earlier relative extraction of a predetermined near-full product built entirely from rare tags. It solves a modified, explicitly defined near-full low-total-cost selector from an existing actual preceding prime population.

The original prime count or pressure rarity is unchanged in leading scale: the selector takes a positive fraction of the same earlier prime incidence mass, not a new root supply with a larger exponent. If original base incidences have the known \(\exp(O(L/H^2))\) physical divisor multiplicity, the good new incidences have the same bound (for each \(d,p\) the split \(a=bs\) is unique). Thus the original actual rare sublinear count/pressure or power-sparse fixed-linear root count is retained after the same deduplication and actual tilt normalization, rather than amplified. No independent fixed-proportion inverse-logarithmic-density root supply, no additional twin endpoints, and no proof of the twin-prime conjecture is asserted. This is a paper proof using the previously stated R55 moment input and R72 elementary Selberg argument, with the appropriate original relative prime input (1).
