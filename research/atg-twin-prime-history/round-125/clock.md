# Multiplication from a variable deadline

An argument for the mathematical content of claims 1 and 4 in the supplied image. Its provenance is separate from the unidentified audit. The two-root construction and the table certification idea are adapted from [D], Part I §3 and Part IV §3, where the label is a unary eventual destination. Here both roots are actually taken to 1, with rigorous delays on the other arms. No claim about the existence of two components, finite affine generation or positive density is needed.

Fix either $f=C$ (odd step $3n+1$) or $f=T$ (odd step $(3n+1)/2$), even step $n/2$ in both cases. On $\mathbb N$ including 0 let $H(n,t)$ mean $\exists i\le t,\ f^i(n)=1$. The map at 0 fixes 0. Order and constants are taken in the usual definitional expansion of addition. Bounded quantifiers use order. We prove that the multiplication graph and its complement each have a formula with a leading existential block followed by a **bounded** matrix in $+,H$. Bounded does not mean quantifier free.

## 1. An exact difference identity with a common clock

The largest start hitting within $t$ is $2^t$, since $x\le2f(x)$ and powers of two halve. See [RepairGrid.lean](RepairGrid.lean). For $P=2^k>1$ put

$$
 W_{P,t}=\{z>P:H(z,t)\ \land\
       \forall q\in\{1,2,4,\ldots,P/2\},\ \neg H(3z+q,t)\}.
$$

For any fixed cutoff $M$, the union over deadlines of the signed differences of members of $W_{P,t}$ above $M$ is exactly $P\mathbb Z$. Both members of one pair use the same deadline. Indeed if $P\nmid z$, write $z=q a$ with $q<P$ a power of two and $a>1$ odd. Comparing $a$ and $3a+1$ after the simultaneous initial halvings, the latter hits no later than the former, in either convention. This proves one inclusion.

For the converse take $D\ge0$ and use $z=P u,z'=P(u+D)$. We plan the first segment by shortcut steps even when the final deadline is raw. For $X=u,u+D$, after $k$ steps the root and the alternative with $q=2^{k-d}$ become

$$
 X,\qquad 3^{1+\lceil d/2\rceil}X+T^d(1),\qquad 1\le d\le k .
$$

This follows by removing $q$, then using the first $d$ parities of 1. Those parities alternate, starting odd.

**Fusing two roots.** Choose one next bit of $u$ at a time. At equal slopes and even positive difference take both roots even to halve the difference. At odd difference $D'$ choose the smaller even and the larger odd. The latter then equals three times the former plus $(3D'+1)/2$. Take joint even steps until the offset is odd, then the smaller-slope root odd and the other even. At the new tie the difference is $(\operatorname{oddpart}(3D'+1)-1)/2\le3D'/4$. The order is preserved at ties. Each choice is possible since the coefficient in the unread variable remains odd. After finitely many steps the roots coincide, using the same number $h$ of odd steps, with no consecutive odd steps on either root. Append a joint even step. Denote the length after the initial $k$ by $m$, and the common arrival in the remaining variable $v$ by $3^h v+c$. For $D=0$ just take a joint even step.

**Checking the alternatives.** Relative to its own root $R$ an alternative has the form $3^w R+b$, initially $w\ge2$ and $b=1,2$. With root parity $p$ and alternative parity $a$, the new data satisfy

$$
 w'=w+a-p,\quad b'=(3^a b+a-3^{w'}p)/2,\quad
 L'=(3^p L+p-a/3^{w'})/2,\qquad L=-b/3^w .
$$

Before the first root odd step, $b$ cycles between 1 and 2. That step makes $b$ strictly negative, by the two numerators $7-3^w$ for $b=2$ and $1-3^{w-1}$ for $b=1$. Negative integral offsets stay negative whenever the next gap is nonnegative. Integrality follows by subtracting the two integer arrivals. Just before each odd departure $L<1$ and afterwards $L<2$ by the recursion and an intervening even step. A first drop to gap 0 requires a root odd, giving $b'=-1$ by integrality. The next root even then forces the alternative odd and restores $(w,b)=(1,-1)$. This applies repeatedly. Consequently at the common arrival all alternatives have fixed $w\ge1$ and $b\ne0$. In fact the nonzero offset argument below would also work at $w=0$.

**Making the lower arms hit.** If $h>0$, $c$ is a unit modulo 3 by the last odd step. As in [grids.md](grids.md), take arbitrarily large $J$ with $3^h v+c=2^J$ for integral $v$ (no restriction for $h=0$). The deadlines are $t=k+m+J$ for $T$ and $t=k+m+h+J$ for $C$. Earlier fixed prefixes of every arm grow without bound. Each alternative is then $n=3^w2^J+b$. For $0\le i\le J$ its first $i$ shortcut parities agree with those of the signed integer $b$. On signed integers the shortcut never takes a nonzero integer to 0. Each odd step multiplies absolute value by at most 2, each even step halves it. Its number $A_i$ of odd departures therefore satisfies $1\le |b|2^{2A_i-i}$. On the positive lift,

$$
 T^i n\ \ge\ 3^{A_i}2^{-i}n
          \ \gg_b\ 2^{J-i}3^{i/2}\ \ge\ 3^{J/2}.
$$

The implicit constant is fixed for the finitely many arms. None hits 1 in those $J$ steps or in the next fixed $h$ steps when $J$ is large. The raw orbit only adds intermediate odd-step outputs, all greater than 1, and its remaining budget is at most $J+h$. Hence both roots belong to the required set. This proves the identity. It does not infer a permanent failure from a delay.

## 2. Keeping all internal quantifiers bounded

Here is a finite formula construction, with the sizes given for completeness witnesses. All displayed products by fixed integers are repeated additions. Variable products in this description are semantic targets, never assumed in the validating language.

* Choose an outer bound $M$ existentially. Inside it guess $B\ge2$ large enough to contain the arithmetic inputs, auxiliary sums, squares and the least common multiples used below. Put $e=2B+3$. For $i\le e$ let $E(i,p)$ say $p$ is the maximum $n\le M$ with $H(n,i)$. Check existence at all dates, initial maximum 1 and doubling of consecutive maxima. These bounded checks force $p=2^i$ by induction, even if the bound was guessed poorly. Let $U$ be the last maximum. The genuine table is available once $M$ is large. In particular all powers up to $U$ are recognized.
* For $2\le P\le U$ a recognized power and $0\le x\le U$, use the bounded formula $L_P(x)$ saying that $z,z+x\le M$ belong to $W_{P,t}$ for some $z,t\le M$. The inner powers $q<P$ use $E$. Require throughout the rectangle
  $$
  L_P(x)\ \longleftrightarrow\ (x=0\ \lor\ \exists y<x,\ y+P=x\land L_P(y)).
  $$
  This is one bounded universal check of a formula, without predicate quantification. It forces divisibility by $P$ on the whole table. A common $M$ exists by the finite number of required witnesses in §1. For $P=1$ the test is true.
* For $x<U$ the bit at $i<e$ with $p=2^i$ is 1 precisely when $x=b+p+r$ with $r<p$ and $2p\mid b$. Thus for $a\le B$, $q\le2^B$, $z<U$ check $z=q2^a$ by requiring the first $a$ bits of $z$ zero and every higher bit $i<e$ equal to bit $i-a$ of $q$. There is no truncation because $q2^a\le2^{2B}<U$.
* For $1\le a\le B$, $0\le b\le B$, check $a\mid b$ by asking for $q\le2^B$ with $q2^a+1=q+2^b$. This is the geometric-series identity and division with remainder of $b$ by $a$. A nonzero remainder $r<a$ would give $0<2^r-1<2^a-1$. Powers and the shift are already bounded formulas.
* Read $x^2$ for $0<x<B$ as the least positive common multiple of $x,x+1$ minus $x$. Search up to $B$ and require a witness, excluding smaller common multiples. Coprimality of consecutive integers proves the formula. Give 0 its own square case. The identity $2z+x^2+y^2=(x+y)^2$ defines $z=xy$. Require $x+y<B$ and sufficiently large verified ranges as above. For the complement existentially produce the genuine product distinct from the proposed one.

Bounded order and differences have their conventional additive encodings. E.g. a guarded difference $a-b$ is a variable $d\le a$ with $d+b=a$. The finite range $U$ depends only on $B$ once the maxima pass their checks, so choosing $M$ to dominate both ranges and all the finite witnesses is consistent. Unrolling the fixed list of definitions yields a fixed formula independent of the inputs.

## 3. Scope

The Davis–Putnam–Robinson–Matiyasevich theorem now reduces any computably enumerable problem to truth of existential sentences with bounded $H$-matrices, by naming the intermediate values of the two sides of a Diophantine equation. The reverse inclusion is witness enumeration and finite simulation. The full theory has exactly the Turing degree of true arithmetic since $H$ is computable and multiplication has just been defined. None of these results makes an individual $H$ query undecidable.

For a **fixed** time budget every trajectory formula here is a finite disjunction of congruences and affine equalities. The shortcut part of R105, including its sixteen possible common shifts, is Presburger in the supplied input numbers. That statement excludes the prime and variable-divisor input checks. Unbounded quantification of the deadline is essential to this argument. We make no reduction from a table of four-step tests on genuine children to an oracle producing such children.
