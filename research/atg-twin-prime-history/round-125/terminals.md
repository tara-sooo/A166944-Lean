# Which ATG reach predicate is being named?

Use R83's graph on primes $p>3$. Write $\varepsilon=1$ on $1\bmod6$ and $-1$ on $5\bmod6$, and $D(p)=p-2\varepsilon$. A prime $D(p)$ gives the terminal two-cycle. Otherwise every prime factor is a child, at most $(p+2)/5<p$. Counting multiplicities does not affect the existential predicates below.

## Bare reach, labels and the input domain

* Every branch reaches some genuine terminal by strict descent. Thus the unary eventual basin on the prime domain is identically true. On all naturals with invalid starts declared false it defines exactly primes above 3. The latter expansion by addition already has the independence property, including higher arities, by Kaplan–Shelah, Theorem 3.7. Their proof uses positive progressions and nonnegative offsets, so applies on the naturals. Finitely many missing primes can be restored by additive formulas. This complexity is present regardless of twin infinitude.
* For the **unlabelled** deadline predicate with variable time, projecting over the time coordinate recovers the same prime domain. The maximum-start coding used for $H$ has no such direct proof here. Infinitely many terminals would already make the zero-time slice unbounded.
* For $G(p,t)$ meaning that a path can visit **the specified terminal prime** $t$ at some time (including time 0), $\exists t\,G(p,t)$ again defines the input domain and $G(t,t)$ defines terminal primes. A later hit may pass through many intermediate primes. No extraction of first-step incidence from this unclocked relation is assumed. In particular the argument below proves no multiplication theorem for $G$ alone.
* An exact invariant on *every* parent-child edge is different from a Boolean boundary value propagated by existential choice. In fact any two distinct prime labels $q,r>3$ have a common nonterminal prime parent. Choose a large prime $p\equiv5\pmod 6$, $p\equiv-2\pmod{qr}$ by CRT and Dirichlet. Both divide $p+2$. So exact edge invariance forces constancy even if the terminal rank is infinite. This rules out a direct transfer of the nonconstant Collatz-invariant mechanism. Well-foundedness alone would not give this conclusion.

## A sharp dichotomy for direct incidence

Let $\mathcal L=\{t>3:t,t+2\text{ prime},\ t\equiv5\bmod6\}$. Use the oriented predicate

$$
 R(p,t)=[p>t,\ p\text{ prime},\ p\equiv5\bmod6,\ t\in\mathcal L,\ t\mid p+2].
$$

This is directly readable from reach to a specified terminal prime within one step on the indicated orientation. The inequality excludes a zero-step hit and forces $p+2$ composite on a true instance. It is **not** the R105 test $q=p+2$ for a terminal parent. A terminal child here certifies a particular descendant.

The VC dimension of this single relation as a family on $t$, with $p$ varying, is exactly $|\mathcal L|$ in the finite case and unbounded otherwise. Indeed for distinct chosen labels prescribe $p=-2\bmod t$ on the desired ones and $p=1\bmod t$ on the rest, together with $p=5\bmod6$. All are reduced, and Dirichlet gives arbitrarily large prime witnesses for every subset. A nonlabel cannot be included. Conversely, if all witnesses are constrained by $p\le X$, shattering $d$ labels requires their product to be at most $X+2$, by the all-positive row. This bound is a genuine finite obstruction, with no assumption of statistical independence.

The VC calculation measures a single formula. A finite palette does **not** make the full arithmetic structure with prime inputs NIP.

## An additive reduct with a theory dichotomy

In $(\mathbb N,+,R)$ define $V(n,t)$ by the existence of $p_1,\ldots,p_4$ all satisfying $R(p_i,t)$ and

$$
                    p_1+p_2=p_3+p_4+6n .
$$

We claim $V(n,t)$ holds exactly for $t\in\mathcal L$ with $t\mid n$. Necessity follows from the residues modulo $t$ and $(6,t)=1$. For sufficiency fix $n=td$, set $M=6t$ and choose $a$ reduced modulo $M$ equal to $5\bmod6$ and $-2\bmod t$. Use the four linear polynomials
$$
       a+Mu,\quad a+Mv,\quad a+Mw,\quad a+M(u+v-w-d).
$$
Their linear parts are pairwise nonproportional. Any three are linearly independent, so each of the other three can be split into two classes of sizes two and one with neither span containing the selected form. This is a complexity-one system. At primes dividing $M$ all are units, and at other primes $\ell\ge5$ the four forbidden hyperplanes occupy at most $4/\ell$ of the residue space. On a box $[Y,1.1Y]^3$ at large $Y$ all values exceed $t$. The unconditional complexity-one case of Green–Tao, *Linear equations in primes*, Corollaries 1.7 and 1.9, gives a simultaneous prime value. This is a fixed system for each $t,n$ and uses no uniform estimate as $t$ grows. In particular it is not an assertion about two parallel prime forms.

Now **forget $R$ and the prime input predicate**. In $(\mathbb N,+,V)$ the following holds.

* If $\mathcal L$ is finite then $V$ is a finite list of fixed congruences with named constants. This gives Presburger definability, decidability and NIP. The decision procedure is relative to knowing that finite list, with no uniform way asserted to find it.
* If $\mathcal L$ is infinite then multiplication of the original naturals is definable, hence so are binary places and digits. The theory has the degree of true arithmetic and is not NIP. Membership in $V$ itself is computable by the characterization above.

Here are details of the coding. Recognize labels by $V(0,t)$, order by addition, and the residue $r$ of $c$ by $r<t$ and $\exists q\ (c=q+r\land V(q,t))$. To test $z=xy$, choose a nonempty interval of labels, all larger than $x,y,z$, and two code integers. The pair of their residues starts at $(0,0)$, ends at $(y,z)$, and increases by $(1,x)$ between every two consecutive labels of the interval. Consecutiveness is first-order and the increments are literal equalities of naturals, without modular wrap. Induction forces exactly $y$ steps and $z=xy$. Conversely choose $y+1$ successive sufficiently large labels and use CRT on their distinct prime moduli to store both lists. A single label works for $y=0$. With multiplication one can shatter by divisibility using distinct primes. The upper degree bound follows from computability of the named relation.

These dichotomies re-express supply of the labels. The CRT construction starts **after** the labels have been given. It creates no new twin and provides no upper bound for the signed remainder in R124.
