# Transfer of the stopped counts to integers

This is the arithmetic part of the proofs in [legal.md](legal.md) and [scan.md](scan.md). In particular we need accuracy after the sum over landing gaps, even when the allowed gaps extend to $X^{o(1)}$ and may depend on the letters. An additive error per gap from an unrestricted approximation to the whole process would be inadequate.

## 1. What is transferred

Fix $s=1$ or $2$ mark primes and a gap as in [setup](setup.md). Count over the macroscopic slab in $a$, requiring $6\mid a$, $q_i\mid x_i-1$, $p(x_i)\ge X^{3\delta}$. We count the nonnegative witness or stopped-record sums in the two proofs. The records enforce the stated small displacement, word-length and conductor restrictions. In particular the geometric gap restrictions, including the coarse one in [scan §1](scan.md), are retained **before** any expansion. First self-repetitions and cross-repetitions can be counted by the relaxed positive witnesses of [setup §4](setup.md), keeping the window records, the divisibility tests and the same restrictions on the sizes of records. In such a witness the crossing of the log budget is allowed only at the last recorded letter in that arm.

Here is the resulting bound for either proof, with the success and error estimates justified below. For a fixed mark and gap configuration the main term is bounded by
$$
 C\frac{X}{\prod q_i}\left(\frac{\log Z}{L}\right)^{2s}
 \Pr(\mathcal R)\,(U+\mathcal E). \tag{10}
$$
$U$ denotes the model upper bound conditional on $\mathcal R$ for the indicated record count, including the window histories. We may take $\mathcal E=0$ for the positive witnesses up to changing the constant. In the scanning proof the supplementary error admits a mark-independent envelope $O(e^{-10k})$ for singles and of gap sum $O((k+1)^3m e^{-10k})$ for pairs. Rounding, summed over all mark and gap parameters, is $O(X^{1/2})$. This gives exactly the estimates used in [setup §2](setup.md) by (1). All inequalities below are upper bounds on nonnegative counts. They apply to the full first-hit transcript in a window, even if the resulting window would be rejected by additional round-3 screens.

## 2. Records and prime ranges

Fix a sufficiently small constant $\kappa>0$, for instance $10^{-4}$, and put $Y=\kappa L$. Reveal a full class of $a$ at primes $5\le l\le Y$. Its modulus is $\exp((1+o(1))Y)$ by the prime number theorem. This is the **only** exact initial exposure required on integers. Average these classes with their correct CRT probabilities in the main term.

Within each window the moves through $Y$ are determined. At an opportunity with no such hit, record the first prime $>Y$ through $Z_0$ and sign. Earlier negative tests are reconstructed. A successful move here has length at least $Y-1$, so at most $O_\kappa(1+R/Y)=O_\kappa(H)$ opportunities occur, including an exit. Protected windows always succeed. Thus all window records for an exposed class cost $\exp(O_\kappa(H\log Z_0))=X^{o(1)}$ to enumerate. The model in [setup](setup.md) grouped the same records using a larger exposure. Summing their exact CRT main terms restores that model.

All tests at a positive pinned prime are checked for consistency, including signs, forced exclusions and repeated pins. Split into disjoint sign choices when necessary. The origins' marks are outside all the following ranges except their own pins. For the post-exit part of Theorem A use the positive divisibilities, and the negative tests at the specified cutoffs, with no specification of small motions beyond their offsets. In Theorem B specify completed large letters with signs and the required earlier negatives above $b$ at their firing sites. A final miss, if required, adds negatives through $Z$. These high tests and the mark negatives above $b$ have no dependence on whether other sites miss a gate at primes $\le b$ once the sites in a record are fixed.

For Theorem B the remaining low requirements at a record are

* success at the $j\le 2k+O(1)$ required gates, including a possible unlabelled final gate,
* failure at each intervening scanned site, including the final portion when required.

Success means avoidance of hits at all primes $\le b$. Discard an inconsistent success, and remove automatic failures from the failure list using the initial exposure. Previous window pins can similarly be checked. The remaining list length $N_0$ satisfies $N_0\ll_A k m/H^2$ by the uniform short-interval upper sieve through $Y$ and padding as in [scan §3](scan.md). The number of ways of specifying firing sites for given words, initial class and window history is at most $\binom{\lfloor C_A k m/H^2\rfloor}{j}$. Indeed use the successive ranks in the lists surviving **through $Y$** and the bound on their total, enlarging the constant for the $j$ successes. No locations for individual failures need to be specified. Last incomplete portions are determined by the stopping rule. In particular a first contact is tested without a condition at its terminal site.

## 3. Nonnegative majorization and the low-prime error

For indicators $I_i$ use
$$
 B_r(I)=\sum_{a=0}^r(-1)^a\sum_{|T|=a}\prod_{i\in T} I_i .
$$
For even $r$ this is a nonnegative upper bound on $\prod_i(1-I_i)$, with lower bound $B_{r+1}$. The difference is the nonnegative elementary symmetric polynomial of degree $r+1$. These pointwise statements follow from the binomial identities on the number of ones.

For the failure list take $I_i$ to be success at site $i$ and use even order $r$ just above $B_3 k$, $B_3$ a sufficiently large fixed constant. Multiply this upper polynomial by the required successes and all other indicators. In the model, given the initial class, mark condition and fixed window transcript, a proposed list of $v\le j+r+1$ distinct successes costs at most
$$
 (C H^2/m)^v . \tag{11}
$$
To check this use just the primes $P_*<l\le b$. Unpinned window tests in this range concern at most two sites, since $P_*>R+1$. A tested success equal to a window decision site is impossible by the pin through $Z_0$. It cannot be a mark center. The overlap estimate of [scan §3](scan.md) now gives (11) even without conditioning on all the intervening primes. At the high primes above $b$ the model cost remains that of [setup §4](setup.md), independent of the low tests. A proposed success or negative inconsistent with a pin contributes zero.

In passing to the upper polynomial the model error, per specified list of required sites, is at most
$$
 (C H^2/m)^j\frac{(C_A' k)^{r+1}}{(r+1)!}.
$$
The **sum of absolute model terms** of that polynomial costs at most $(C H^2/m)^j e^{C_A' k}$ before the high tests. Summation over possible firing sites costs a further $\exp(O_A(k))$ after including $(C H^2/m)^j$, by the binomial estimate in §2. Thus by fixing $B_3$ sufficiently large the first error is exponentially small in $k$ with any prescribed fixed exponent. A sufficiently accurate relative approximation for each term of the signed polynomial can pay for the second bound.

Here are details of that approximation. For a term impose all its pins exactly. At each unpinned $Y<l\le b$ combine the required exclusions into one forbidden set of $a_l$ classes. This includes the window negatives, any mark negatives and all the required gate avoidances in the term. In Theorem A include its required roughness tests up to the smaller of $b$ and their cutoffs instead. Partition the primes into bins
$$
 2^{-i-1}\log b<\log l\le2^{-i}\log b,\qquad i=0,1,\ldots,
$$
clipped at $Y$. Write $m_i^*$ for an upper bound for $a_l$ on a bin. We may use
$$
 m_i^*\ll 1+k+r+j_*+H\,{\bf1}_{2^{-i}\log b\le 2\log Z_0}
$$
with $k=r=0$ for Theorem A. The indicator includes every bin meeting the window range. All densities $a_l/l=o(1)$, the sum of the densities per bin is $O(m_i^*)$ by Mertens, and the exact model probability of avoiding the bin is at least $\exp(-C m_i^*)$.

In each bin take an even upper polynomial $U_i$ and the next odd lower $V_i$ in the forbidden-prime indicators. For any prescribed fixed $B_4$ choose the even order of size $C_{B_4}(1+m_i^*+k+i)$ so the model gap divided by the exact bin probability is at most $e^{-B_4(k+i+1)}$. This follows from the factorial bound with intensity $O(m_i^*)$. For the product $F_{\rm low}$ of the actual bin avoidance indicators we have pointwise
$$
 0\le \prod U_i-F_{\rm low}
 \le \sum_i (U_i-V_i)\prod_{l\ne i}U_l .
$$
Here $l$ indexes bins in the last product. All displayed upper factors and gaps are nonnegative. By independence across prime bins the model gap is $O(e^{-B_4(k+1)})$ relative to the exact product. In the signed gate polynomial use the upper product for a positive term and the upper product **minus** this pointwise error majorant for a negative term. The resulting sum still majorizes the nonnegative exact product with the even gate polynomial. Its excess in the model is bounded using the absolute-term estimate above. Fix $B_4$ large enough after $B_3$. For Theorem A only the upper product is needed.

## 4. Large primes and the level calculation

For $b<l\le Z$ only **upper** polynomials are needed. The high part is common to all terms of a given record's gate polynomial. Use bins with upper log endpoint $U=2^{-i}\log Z$ as before, clipped at $b$. In each bin let $h_i$ bound the number of active exclusions, counting a site if its roughness cutoff reaches the bin. Take even order $C(1+h_i+i)$ rounded up, with $C$ large. As above the model upper mean is at most an absolute multiple of the exact high product after multiplying bins. The key level bound is
$$
 \sum_i (1+h_i+i)\,2^{-i}\log Z
 \ll \log Z+\sum_{\rm letters}\log p . \tag{12}
$$
Each mark test or final miss contributes $O(\log Z)$. Each other cutoff $p$ or $p^{1/3}$ contributes $O(\log p)$ by summing the geometric series starting with the first bin it reaches. There are no window tests above $b$. For Theorem A the right side is $O((1+j_*)\log Z)=o(L)$. In Theorem B it is $O(\lambda L+\log Z)$, since a first overshoot is at most $\log Z$ per arm. The suppressed constant in (12) and in the high polynomial order is independent of $\lambda,\eta$. A cost $O(k\log Z)$ without the active cutoffs would be much too large.

At $Z<l<X^{3\delta}$ multiply by a pointwise nonnegative fixed-dimensional upper combinatorial sieve weight for the $2s$ mark translates, of level $X^{1/10}$. The model mean is $\ll(\log Z/L)^{2s}$ by the fundamental lemma with sufficiently small fixed $\delta$. Coincidences cost $\exp(O(L/Z))$ since the centers are distinct. The coefficients on squarefree moduli have absolute value at most 1, with at most $4^{\omega(d)}$ classes at each modulus. See [the parent audit](../twin-prime-paired-congruences/audit.md) and [Tao, Notes 4, Lemma 17 and Corollary 19](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/). The ratios for these fixed-dimensional applications can be chosen at the start by decreasing $\delta$. The growing dimension below $Z$ was treated directly above.

The upper products for both high ranges multiply the nonnegative low majorant **before** counting in the slab. On expansion the CRT main terms factor, since all prime ranges and the distinct mark pins are disjoint. In particular an alternating gate coefficient has not been applied to a one-sided arithmetic inequality. The mark event at primes through $Z$ recombines to $\mathcal R$. Summing the exact window records regroups their model weights into (2). Summing the high-word weights in the errors uses (3), with a bounded extra factor for a miss, and lengths cost $O((k+1)^2)$. In a pair the error pays only the preliminary $O(km)$ gaps once the words and window letters are fixed. This proves the assertion concerning $\mathcal E$ in (10).

Finally expand all weights into residue classes. The rounding per class is $O(1)$, and by $4^{\omega(d)}\le\tau_4(d)$ on squarefree $d$ the external sieve costs $X^{1/10+o(1)}$. Here are the remaining multiplicities, including coefficients in absolute value.

* The exposed classes cost $\exp((1+o(1))\kappa L)$ and the window records $X^{o(1)}$. For the large labels of Theorem B each ordered list with product $\le e^{\lambda L} Z$ can be counted by multiplying its reciprocal product by $e^{\lambda L} Z$ and summing. This costs $\exp(\lambda L+o(L))$ per arm, using $\sum_{b<p\le Z}1/p=O(H)$. Repetitions are allowed in this estimate. In Theorem A the cost is $Z^{O(1+j_*)}=X^{o(1)}$. Signs, lengths, small offsets and chosen subsets of the failure list cost $\exp(O((1+k+j_*+r)H))=X^{o(1)}$.
* For each bin of upper log endpoint $U$ and order $r_i$ the number of expanded classes is at most $(1+(1+\max a_l)e^U)^{r_i+2}$, by enumerating primes and forbidden residues. The extra sum of product errors costs at most another polynomial in the number of bins. There are $O(H)$ bins and all orders and class counts per individual prime are polynomial in $H$ for fixed constants. The part of the logarithm coming from factors other than $e^U$ is $o(L)$. The high-bin cost in the logarithm is $O(\lambda L)+o(L)$ by (12). In the low bins, summing $r_i U$ costs
$$
 O((1+k+r+j_*)\log b + H\log Z_0)
 \le C_5\eta L+o(L).
$$
We used $\sum i2^{-i}<\infty$. This is why the precision budget in §3 depends on the bin index from the **top**, without a uniform extra factor $\log H$.
* The $s$ mark parameters and the gap cost at most $X^{8\delta+o(1)}$. The signs of the mark pins are fixed. The large moduli of single pins affect the CRT fraction, not the number of classes once the letters are specified.

Choose $\lambda$ small enough to make the high and label counting contributions together $<L/10$ in the logarithm, then $\eta$ small enough to make the low contribution $<L/10$ and satisfy [scan §5](scan.md). With the choices of $\kappa,\delta$ the total is $O(X^{1/2})$. This completes (10). $\square$
