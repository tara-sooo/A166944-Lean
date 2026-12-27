# A small determinant on four primes

This paper argument uses just two rows of the [multiplicity test](multiplicity.md). The test below makes no comparison of the two reduced labels. It uses no explicit height cap on them.

## 1. The criterion

Take $Q=6^n$, $h=Q^2$, $B=2^h$. A row $(b,c)$ consists of primes

$$
 B/2<b<c\le B,\quad b,c\equiv23\bmod30,\quad
 Q\mid c-b,\quad Q(c-b)\le b,
$$

with equal leaf count $d$ and equal [traces](../round-03/seven-traces.md) through $d-1$. The degree and the trace values can change from row to row. Define

$$
 A_n=\min\{|bq-cp|:(b,c),(p,q)\text{ rows with four distinct primes}\},
$$

taking $+\infty$ on the empty set. Every determinant is nonzero by coprimality, and divisible by $5Q$ since both differences are. Then

$$
 \boxed{\ \#\mathcal U=\infty\quad\Longleftrightarrow\quad
 \text{for each }\eta>0,\quad A_n\le \exp(h^\eta)
 \text{ for arbitrarily large }n.\ } \tag{11}
$$

The right side is equivalent to the version with all sufficiently large $n$ for each $\eta$. With [102 explicit colours](Colours.lean) we obtain $A_n\le\exp(O(h^{1/100}))$ for all large $n$. We have no bound with arbitrarily small fixed exponent independent of an increasing colour supply.

## 2. Extracting two rows

Use a largest fibre of size $L=W_n$ with label $v/u$. The edges $(b,c)$ in it have no repeated left endpoint and no repeated right endpoint. Each edge meets at most two others. Greedily retain a disjoint subfamily of size at least $L/3$. The retained cofactors are distinct integers at most $(B+2)/v$. For $L\ge6$ two of them, say $g,t$, have

$$
 0<|g-t|\le \frac{6(B+2)}{Lv}.
$$

The two rows have $(b,c)=(gu-2,gv-2)$ and $(p,q)=(tu-2,tv-2)$. Hence

$$
 |bq-cp|=2(v-u)|g-t|\le \frac{12(B+2)}{LQ}. \tag{12}
$$

In fact $|b-p|,|c-q|\le6(B+2)/L$ as well. Thus $\log A_n\le D_n-\log Q+\log12$ with $D_n=\log((B+2)/W_n)$. Now use (4) of [the multiplicity argument](multiplicity.md#2-bounds-and-a-criterion). In particular infinitude gives the all-large-$n$ assertion of (11). [Four.lean](Four.lean) checks the sorted gap lemma and both determinant formulae given the representations of the rows.

## 3. What finite support would force

Assume that all upper primes form a finite set $S$. Each shifted label $z=(c+2)/(b+2)$ has numerator and denominator supported on $S$ by (3) of the multiplicity note. It lies in $(1,1+1/Q]$. Write $w=(q+2)/(p+2)$.

**Different labels.** The exponents of $z/w$ are $O(h)$, since the four integers are at most $B+2$. The [fixed-logarithm bound](multiplicity.md#3-lower-bound-on-the-cost-of-one-label) gives $|z-w|\ge|\log(z/w)|\gg_S h^{-C_S}$. Yet

$$
 0<\frac cb-z=\frac{2(c-b)}{b(b+2)}\le\frac{4}{BQ},
$$

and similarly for $q/p-w$. Therefore $|bq-cp|\gg_S B^2 h^{-C_S}$. In particular, for any fixed $\epsilon>0$, arbitrarily large indices with different labels and $|bq-cp|\le B^{2-\epsilon}$ would suffice for infinitude. We have not derived that condition from infinitude.

**Equal labels.** Write $z=w=v/u$ in lowest terms. Formula (12) before the inequality gives $|bq-cp|\ge60(v-u)$ because $g,t\equiv25\bmod30$. In particular $60Q\mid bq-cp$. Moreover $\log(v/u)\gg_S h^{-C_S}$, so $v-u\gg_S v h^{-C_S}$ using $u\ge v/2$. By (7) and the lower bound on the formal minimum in the [multiplicity note](multiplicity.md#3-lower-bound-on-the-cost-of-one-label),

$$
 \log |bq-cp|\ge\mu_n-O_S(\log h)\gg_S h^{\gamma_S}
$$

for some $\gamma_S>0$. Both cases contradict the right side of (11) for small enough $\eta$. This proves the reverse implication. It also gives an arithmetic test for the different-label sufficient condition. One may require $60Q\nmid bq-cp$ instead of directly comparing the labels. This is a restriction to a subset of different-label examples.

## 4. A quantitative consequence of different labels

Suppose $0<\epsilon\le1$ is fixed, the labels differ and $|bq-cp|\le B^{2-\epsilon}$. A single such quadruple at large $n$ already forces an upper twin prime
$U\gg_\epsilon\log h$ **among the four reduced products**. This does not assume any uniformity in the fixed-support constants of §3.

Indeed $0<|\log(z/w)|\le|z-w|\le4B^{-\epsilon}+8/(BQ)$, so the negative logarithm of this nonzero linear form is $\gg_\epsilon h$. Cancel all zero coefficients and let $U$ be the largest remaining prime, $t$ the number remaining. In [Matveev's explicit inequality, Theorem 3.1](https://nyjm.albany.edu/j/2020/26-32v.pdf#page=4), take every height parameter equal to $\log U$. The degree is 1, $E\ll h$, the product of heights is $(\log U)^t$, and the two constants $C(t)C_0$ together are at most $\exp(O(t\log(2t)))$. A single nonzero term is impossible for large $n$. We obtain

$$
 h\ll_\epsilon \log(2h)\exp(O(t\log(2t)))(\log U)^t.
$$

For completeness $t\le\pi(U)\ll U/\log U$ follows by bounding the product of primes in $(m,2m]$ by $\binom{2m}{m}\le4^m$ for integer $m$. Summing over powers of two up to the next power above $U$ bounds the sum of log primes by $O(U)$. Primes larger than $\sqrt U$ each contribute at least $\frac12\log U$ and at most $\sqrt U$ smaller ones remain. Thus the logarithm of the right side above is $O_\epsilon(1)+\log\log(2h)+O(U)$. This gives the asserted lower bound on $U$. No sequence of such quadruples is known from this argument.

## 5. The finite example with different labels

With $Q=6$ and an independently chosen upper endpoint $2^{22}$, the rows
$(2174573,2523473)$ and $(2945303,3417863)$ give determinant 180, smaller than the equal-label lower bound 360. Their shifted pairs are respectively $25(86983,100939)$ and $55(53551,62143)$. The first residual products are $13\cdot6691$ and $193\cdot523$, the second are single upper primes. Degrees are respectively 4 and 3. [Different.lean](Different.lean) verifies primality, histories, trace agreements and determinant. [The search](replay.py) checks minimality numerically in that finite window. The example uses a separate height and does not establish a sequence of indices.

## 6. What happens without the history test

There is a direct obstruction even if we insist on **different labels**. Drop only the equal-degree and trace conditions from the definition of a row. For every sufficiently large $n$ there are then four distinct primes satisfying the remaining conditions with different labels and $0<|bq-cp|\le h^{O(1)}$. We can force every row in this construction to fail the history test.

Use [Maynard, *Dense clusters of primes in subsets*, Theorem 3.4](https://compositio.nl/Content/prize2018_maynard.pdf#page=5) with two successes, $\epsilon=1/100$ and fixed $k$ forms indexed by $0\le i<k$. Fix distinct primes $\ell_i>3k+10$ congruent to 5 modulo 6. There are enough by the elementary argument of factoring six times a product of previously used primes minus one. Write $P=\prod_i\ell_i$. Choose by CRT

$$
 1\le D\le P,\quad 25QD\equiv3\bmod P,\qquad
 N\equiv1\bmod6,\quad25N\equiv30-3i\bmod\ell_i,
 \qquad 4kPh\le N<4kPh+6P.
$$

Set $w_i=N+iQD$, $A(t)=25(6Pt+1)$, and use the forms $b_i=A(t)w_i-32$. Each is $23\bmod30$. At $\ell_j$ its residue is $-2+3(i-j)$, nonzero for every $i$. At 2, 3, 5 all outputs are units, and at any other prime not dividing $P$ take $6Pt+1\equiv0$. Thus the tuple is admissible. Slopes and positive intercepts are $O_k(h)$, with the auxiliary primes fixed. Use the parameter interval from $x=0.6B/(150PN)$ to $x+y=0.8B/(150PN)$. Then $\log x\asymp h$ and $x^{7/12+1/100}\le y\le x$ eventually, so both coefficient bounds in the theorem hold. All outputs lie in $(B/2,B]$ for large $n$. Differences are divisible by $Q$ and $Q(b_j-b_i)\le A(t)N/4\le b_i$ for $j>i$.

There are $\gg B/h^{k+1}$ parameters with the same two successful indices $i<j$, by pigeonholing. No resulting row can pass (2). The prime $\ell_i$ divides $b_i+2$ and does not divide $b_j+2$, yet cannot be an upper prime. This contradicts the necessary support in (3). Retain at least a third of the rows disjointly as in §2. Two retained parameters have distance $O(h^k)$ since the whole parameter interval has length $O(B/h)$. The raw determinant has absolute value

$$
 32(w_j-w_i)\cdot150P\,|t-t'|,
$$

which is positive and polynomial in $h$. The shifted determinant replaces 32 by 30, hence the labels differ. The primes, congruences and determinant bound alone therefore allow a large false signal. The missing step is to obtain small determinants **inside** the matching histories.
