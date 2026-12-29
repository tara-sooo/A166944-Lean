# Marked divisors, the product boundary and the almost-full child

Paper arguments, with the external inputs of [R21](../round-21/RARE_PRIME_TAG_TRANSFER.md) and [R54](../round-54/charge.md). This note records the estimates needed to separate the diagonal, a genuine prime neighbour, and all other large factors. No prime-pair asymptotic is an input.

Use $u=\log X$, $H=\log u$, $I_u=(X,2X]\cap\mathbb P$ and $\pi_u(p)=1/(Z_u p)$ with $Z_u=\sum_{I_u}1/p\sim (\log 2)/u$. All prime labels and prime factors tested below exceed 3. The eligible neighbour is $D(p)=p-2e(p)$ with $e(p)=\pm1$ representing $p\bmod 6$. A prime neighbour stops the tree. Write $E$ for the set of these terminal **roots**, both signs. For each fixed positive integer $k$ put

$$
 \alpha=1-\frac{1}{100(k+1)},\qquad R=X\exp(-2u^\alpha).
$$

Power savings in $u$ can depend on $k$. Constants in a polynomial bound are always fixed first.

## 1. Removing the lower size restriction on a fixed number of marks

For an arbitrary real tag $z(d)$ of size $u^{O(1)}$ on $d\le R$ with $(d,6)=1$ and at most $k$ **distinct** prime factors, including powers, one has, for some $\tau>0$ and every fixed $A$,

$$
 E_{\pi_u}\sum_{d\mid D(p)}z(d)
 = \sum_d\frac{z(d)}{\varphi(d)}
    + O\left(u^{-\tau}\sum_d\frac{|z(d)|}{\varphi(d)}+u^{-A}\right). \tag{1}
$$

The distinction between $1/\varphi(d)$ and $1/d$ matters at fixed primes. The additive term is essential. This formula gives no asymptotic for an individual progression of polynomial modulus.

**Proof.** We give the adjustment to the first-mark proof of R21. First take a log-weighted prime dyad of lower endpoint $W$ with $X\exp(-u^\alpha/2)/2\le W\le 2X$. Use [Hughes, arXiv:2612.15815v1, Theorem 12, second inequality, and Lemma 14](https://arxiv.org/html/2612.15815v1#S2) with $c=2$, $\vartheta=1/4$, $\kappa=1/20$ and $w=(\log W)^B$ with $B$ sufficiently large. The marker bands have log endpoints $v_i,2v_i$ with $v_{i+1}=16v_i$, starting at $(\log W)^\kappa$. Split the ordered bands into $k+1$ consecutive groups of sizes differing by at most one. The reciprocal sum of the marker primes in **each** group is

$$
 \Delta\log u+O_k(1),\qquad
 \Delta=\frac{(1/4-1/20)\log 2}{(k+1)\log 16}
       =\frac1{20(k+1)}>1-\alpha .
$$

Assign each $d$ to the first group containing none of its prime factors. Such a group exists by counting. Work separately on each group, testing the first $K_0$ occupied bands *in that group*. The partition of Lemma 14 is unchanged on this ordered sublist, since its proof counts only the chosen and earlier unchosen bands. Theorem 12 applies to every resulting $K_0$-subset of the original bands.

In $N=D(p)=a h$ with $a$ the marked product, the tag sum assigned to that group depends only on $h$ since $(a,d)=1$ for all its tags. It is polynomially bounded, as there are at most $O_k((1+\log N)^{2k})$ such divisors. Impose $p=e\bmod 6$ by the equivalent condition $N=-e\bmod6$, using two characters modulo 6 on $a,h$ (including the unit test). Hence the total marked discrepancy against the model $\Lambda_w$ is $O_A(Wu^{-A})$ after increasing the precision in Theorem 12. There are $O_k((1+\log u)^{K_0})$ subsets. Removing proper prime powers in $\Lambda$ costs less than this allowance.

For the missing weight fix $d$ and put $N=dv$, $Y=W/d$, so $\log Y\ge u^\alpha$ eventually. When fewer than $K_0$ group bands are occupied, all but at most $K_0-1$ bands forbid $v=0$ at their primes. Primality of $dv+2e$ also forbids a different residue at those primes. Sieve $v$ in its required class modulo 6 over length $Y/6$ with an ordinary dimension-at-most-two upper sieve up to a small fixed power of $Y$. All group primes are below that power. At primes dividing $d$ drop the prime-form condition, costing at most $d/\varphi(d)$. Thus, including the log weight and summing the choices of the few exceptional bands, the lost prime mass is

$$
 \ll \frac{W}{\varphi(d)}\,\frac{u}{\log Y}\,u^{-\Delta+o(1)} .
$$

The model sieve has the first forbidden class only up to $w$, canceled by its normalization, and gives the same bound without $u/\log Y$. These uses of the upper sieve follow, for instance, from the square-weight proof in [R04 §1](../round-04/sieve-moments.md), with one or two forbidden classes and skipping primes with no forbidden class. The other defect, a square of a group prime $\ell$, costs a relative $O(u^{O(1)}\sum_\ell\ell^{-2})$ by counting progressions since $\ell^2\ll Y^{1/2}$. The sum is exponentially small in a power of $u$. The marked partition has total weight in $[0,1]$ even on squares. All defect bounds can therefore be summed against $|z(d)|$.

On the bare model the required class of $v\bmod 6$ gives density $1/6$ with normalization 3. For each $3<\ell\le w$ not dividing $d$ the single forbidden class cancels its normalization. A prime dividing $d$ contributes $(1-1/\ell)^{-1}$. Omitted factors of $d$ above $w$ cost relative $O(k/w)$. Inclusion-exclusion through consecutive orders near $\log u$ suffices for arbitrary inverse powers in the residue count error, since $Y\ge\exp(u^\alpha)$ and $w$ is polylogarithmic, as in [R04 (4)](../round-04/normal-order.md). The main term is thus $W/(2\varphi(d))$ per sign up to the stated relative errors. We may take a sufficiently small $\tau<\Delta+\alpha-1$.

Sum the dyads down from any endpoint in $[X,2X]$ to the stated lower cutoff, using the same tags but allowing the group assignment to change with $W$. The omitted smaller terms cost $O_A(Xu^{-A})$, by the polynomial bound on each root and $\sum_{d\le X}1/\varphi(d)\ll 1+\log X$. Subtract the corresponding formula at $X$, partially sum against $1/(p\log p)$, and normalize using the classical PNT. This proves (1).

## 2. Tuples crossing the product cutoff

We may discard $\Omega(D(p))>C_A H$ at cost $O_A(u^{-A})$, also after fixed polynomial factors by increasing $C_A$. Indeed for integers coprime to 6 up to $3X$ the sum of $2^{\Omega(n)}$ is at most $3X\prod_{5\le q\le 3X}(1-2/q)^{-1}\ll Xu^2$. A given neighbour has at most two preimages. The same argument by counting multiples discards powers $q^j\mid D(p)$ with $j\ge2$, $q^j>u^{C_A}$, as $\sum_{q,j\ge2}(q^j)^{-3/4}$ converges (sum over primes $q\ge5$).

Consider ordered distinct factors $q_1,\ldots,q_l\mid D(p)$ with $2\le l\le k$, each $\le R$, whose product exceeds $X\exp(-C u^\alpha)$ for fixed $C\ge 2$. For fixed $q$ in a specified **nonlargest** position their expected count is

$$
                   \ll_{C,k} u^{\alpha-1} H^{O_k(1)}/q .       \tag{2}
$$

To see this fix all factors except the largest $r$ and write $D(p)=b r\prod_{i:q_i\ne r}q_i$. Then $b\le 3\exp(Cu^\alpha)$ and $r\ge X^{1/(2k)}$. For fixed multipliers, the variable $r$ has scale $X/(b\prod_{i:q_i\ne r}q_i)$ with log comparable to $u$. Sieve the two prime forms $r$ and $b r\prod_{i:q_i\ne r}q_i\pm2$. Their roots are distinct over the rationals and the singular loss is $H^{O_k(1)}$ by [R04 (A)](../round-04/sieve-moments.md). After normalizing this costs $H^{O_k(1)}/(ub\prod_{i:q_i\ne r}q_i)$. Sum $1/b$ up to the cutoff and reciprocal primes for the other $l-2$ factors. The proof still works if $r>R$ is allowed.

For a polynomially bounded $G(q)$, let $V_m(u)=\sum_{q\le X}|G(q)|^m/q$ for fixed integer $m\ge2$. In sums of products $\prod |G(q_i)|^{j_i}$ with positive $j_i$ summing to $m$, use Hölder on the actual tuples. For each nonlargest position, (2) bounds its $m$th power sum by $u^{\alpha-1}H^{O_k(1)} V_m(u)$. For the largest use the $\Omega$ cutoff and (1) on $|G|^m$, giving $H^{O_k(1)} V_m(u)+O_A(u^{-A})$. Thus these mixed terms are

$$
                  O(u^{-\tau'} V_m(u)+u^{-A})                 \tag{3}
$$

for some $\tau'>0$. Factors polynomial in $H$ are harmless here, including the number of choices of exponents in marked prime powers below $u^{C_A}$. This estimate does not require independence of siblings.

## 3. A child above $R$ with a nontrivial cofactor

Suppose $G$ is completely additive on units modulo 6, $|G(q)|\ll\log q$ and $G(q)=G(D(q))+O(1)$ for nonterminal primes. Assume for real $v$ between $\log4$ and $u-\log 2$ that

$$
                 E_{\pi_v}|G|^m\le M v^\lambda,\quad M\ge1,     \tag{4}
$$

where $m\ge2$ is fixed and $m/2\le\lambda\le m$. Adjust $M$ for any bounded initial range. For terminal primes we require either $m=2$ or $G$ bounded on $E$. If $p$ is nonterminal, let $J(p)$ be $G(q)$ for a prime $q>R$ dividing $D(p)$, zero if absent. Put $J=0$ at terminals. For a fixed $\xi>0$ depending on the parameters,

$$
                      E_{\pi_u}|J|^m\ll M u^{\lambda-\xi}.     \tag{5}
$$

In contrast, the contribution from $p\in E$ at $m=2$ can be of order $u$. Including it in a uniform saving would lose the term we want to measure.

**Proof.** At all levels use the same $X,u,R$ and a dyadic cutoff $B_0\in[u^{100},2u^{100})$. A nonterminal with a child above $R$ has just one, with exponent one and cofactor $\ge5$. Call the edge short here if that cofactor is below $B_0$. Follow consecutive short edges, stopping after $m$ such edges at the latest. Along $j$ initial short edges write

$$
 p_0=p,\qquad p_{i-1}=b_i p_i+2s_i,\qquad
 s_i=\pm1,\quad 5\le b_i<B_0,\quad B_*=\prod_{i=1}^j b_i .
$$

The primes $p_i$ have scale $X/(b_1\cdots b_i)$, up to absolute factors, and all logs are $\sim u$. All earlier prime forms as functions of $p_j$ have pairwise distinct rational roots, including the form $p_j$ itself. Indeed every composite of a nonempty consecutive string of the affine maps has nonzero constant term. In the expansion from the outside inward the last term dominates the sum of the earlier ones, since every multiplier is at least 5. At these short steps replacing a root value of $G$ by that of the next child costs $O_m(H)$ in total. In bounding $J$ one starts at the first child, with no charge for the first cofactor.

A run of $m$ short edges costs probability $O_m(u^{-m} H^{O_m(1)})$ by the upper sieve for $m+1$ forms in $p_m$, summing $1/B_*$ over the multipliers. Its crude $m$th moment is therefore at most $H^{O_m(1)}$. If a terminal is met after $1\le j<m$ short edges, the same estimate with one more prime form $p_j\pm2$ gives probability $O_m(u^{-j-1}H^{O_m(1)})$. Its root cannot coincide with any previous root since iterating $y\mapsto b_i y+2s_i$ from $y=\pm2$ keeps the absolute value above 2. Thus this event costs at most a polylogarithm when $m=2$, and bounded terminal values suffice at higher orders. Throughout, the fixed-form upper sieve here and below uses [R04 §1](../round-04/sieve-moments.md) with a singular loss $H^{O_m(1)}$. If the variable itself is not tested, use the same square weights with primes of zero forbidden density skipped. All tested primes exceed the sieve cutoff and the coefficients have log size $O_m(u)$.

A child $r>R$ at the end of $0\le j<m$ short steps with cofactor $b\ge B_0$ can be counted ignoring primality of the $j$ ancestors. For each dyadic $B\le b<2B$ take $T=4X/(B_* B)$. We have $r\le T$, $\log T\sim u$, $T<X/2$. By [R04 (C)](../round-04/sieve-moments.md), with $h_0=\lfloor\log u\rfloor$ and $f(r)$ counting $b$ with $br+2s$ prime, for each sign

$$
 \sum_{X^{1/10}\le r\le T,\ r\ \mathrm{prime}} f(r)^{h_0}
      \le (T/u)(C h_0 B/u)^{h_0}.
$$

Summing (4) on descending dyads gives $\sum_r|G(r)|^m\ll (T/u)M u^\lambda$ in this range. Hölder with the pointwise $|G(r)|^m\ll u^m$ gives

$$
 \frac uX\sum_r |G(r)|^m f(r)
       \ll M u^\lambda\, h_0/(u B_*).
$$

The interpolation cost $u^{(m-\lambda)/h_0}$ is bounded. There are $O(u^\alpha)$ blocks and the sum of $1/B_*$ over the short prefix costs only $H^{O_m(1)}$. This handles the first edge if it is not short, and the large-child term after any positive short prefix.

It remains for $1\le j<m$ to pay for **all** factors $r\le R$ of $D(p_j)$ when $p_j$ is nonterminal, also when a larger child was just counted. Outside a negligible set we may take $\Omega(D(p_j))\ll_m H$ and omit repeated powers above $u^{C_m}$ as in §2. For fixed multipliers, the map from $p_j$ to $p_0$ is injective. Integer counting at scale $X/B_*$ with normalization $O(u/X)$, summed over $1/B_*$, justifies the same cutoffs with increased constants. The inequality $|\sum x_i|^m\le l^{m-1}\sum|x_i|^m$ for $l$ terms costs a power of $H$. For each specified $r\le R$ count $p_j=ar+2s$ and the $j$ ancestors as simultaneous prime forms in $a$. The variable has scale $X/(B_* r)$ with log at least $u^\alpha$. The roots remain distinct under this affine substitution. The upper sieve followed by normalization bounds the cost at this $r$ by

$$
           \ll_m \frac{u H^{O_m(1)}}{B_* r\, u^{(j+1)\alpha}}.
$$

Even counting each repeated occurrence by the $\Omega$ cap is enough. Use $\sum_{r\le R}|G(r)|^m/r\ll_\lambda M u^\lambda$ from (4). The saving is positive since $2\alpha>1$. This completes (5). All inductions using it need (4) only below the current dyad.

## 4. Consequence for ordinary moment expansions

Write $T(p)=\sum_{q\le R,\,q\mid D(p)} G(q)$ with one copy per prime. Extra copies have bounded $m$th moment for each fixed $m$. For instance the cost is bounded by $C\sum_{q^j\mid D(p),\,j\ge2}\log q$. Discard powers above $u^{C_m}$ as in §2. Expand the $m$th power on the rest, use BT with modulus 6 times the least common multiple, and sum the convergent products from $\sum_{q,j\ge2} j^m(\log q)^m/q^j<\infty$. We have $T=0$ on terminals at large $X$. Thus on nonterminals the $L^m(\pi_u)$ norm of the difference between $G$ and $T$ is $O((Mu^{\lambda-\xi})^{1/m}+1)$. For higher moments with bounded terminal values this works on all roots. At order two keep $G\mathbf1_E$ separately. In a bootstrap one first bounds $T$ by expanding its powers, so there is no appeal to (4) at the current scale.
