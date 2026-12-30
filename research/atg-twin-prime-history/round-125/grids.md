# From the basin to the sparse R83 exception set

Use the notation of [repair.md](repair.md). A pattern is a subset $S$ of a fixed finite nonempty product $I=I_1\times\cdots\times I_r$, $r\ge1$. A translate uses sites $x+\sum_{\ell=1}^r y_{\ell,i_\ell}$ for $i\in I$. The parameters $y$ are fixed once for **all** patterns. The argument here specifically tests the local repair comparison, not only the label of the first input.

## Statement

There are positive even offsets $y_{\ell,j}$, a fixed $K$ and odd $a_S>0$ such that, with

$$
 m_{S,i}(v)=2^K v+a_S+\sum_\ell y_{\ell,i_\ell},
$$

the following hold.

1. At dates $K$ on $m$ and $K+1$ on $6m+1$, all second arms equal one form $Q(v)$, and the first arms equal $P(v)$ on marked entries $i\in S$, $Q(v)$ otherwise. The forms have integer intercepts and slopes $3^h,3^j$ with $1\le h<j$. **The same two forms work for every row.**
2. For any fixed $0<\delta<1$, $t=\lfloor\delta\log_2 X\rfloor$, the entire table $F_t(m_{S,i}(v))=[i\in S]$ holds for $\asymp_{I,\delta} X/\sqrt{\log X}$ parameters $X\le v<2X$ for every sufficiently large $X$. The upper bound uses R87. This tests a common shift of all rows, not independent draws for individual cells.
3. If $g$ is any nonconstant exact binary invariant, then the same table for $E_g$ **and** $F_\infty$ holds for arbitrarily large common $v$. With [F] and [U] of [sources.md](sources.md) its count exceeds $X/(\log X)^b$ by unbounded factors along dyadic $X$ for every $b>\log_2 3$. Thus, if ordinary Collatz fails, the *density-zero* set of actual nonmeetings and its subset detected by $B$ both shatter arbitrary finite grids by the single translate formula. Density zero follows already from R83 by the finite-certificate bound and then letting the fixed depth grow.
4. Unconditionally, there are arbitrarily late **single deadlines** at which the table for hitting 1 by that deadline is $[i\in S]$ for all cells, with the same offsets and row progression. This holds separately for either clock. Consequently there is no uniform finite VC bound even for the family of fixed-deadline slices as the deadline varies. Each individual slice is finite.

Here and below the construction uses the finite separation argument of [D], Part I (D1). For item 4 the outcome theorem [F] and the density input [U] are unnecessary. Items 1, 2 and 4 do not assume there are two different components.

## A common binary prefix

The following detail lets us keep the second arms in one group while writing freely on the first ones. Introduce a variable $z_S$ for each pattern, and a different variable $d_{\ell,j}$ for each column choice. Write $w_e=z_S+\sum_\ell d_{\ell,i_\ell}$ for cell $e=(S,i)$. For distinct cells the two coefficient rows are linearly independent modulo 2. They are distinct nonzero binary rows, so a two-column minor is odd. Thus on any new block of uniform free digits, any two sums have independent uniform blocks conditional on all earlier digits, including carries.

Call cells with $i\in S$ marked. There are $M>0$ such cells. Choose $N=M L$ with $L$ large and $A=4N$. For an initial input

$$
                 m=(2^A-1)/3+2^A w_e,
$$

the normalized second input is $T(6m+1)=9m+2$. Directly,

$$
 T^A m=1+3w_e,\qquad T^A(9m+2)=3^{A+1}(1+3w_e)-1.              \tag{5}
$$

Indeed the first arm has one odd step followed by halvings. The second starts at $3\cdot2^A(1+3w_e)-1$ and takes $A$ odd steps. In particular all $m$ are odd.

Assign a block of $L$ new bits to each marked cell in turn. In its block condition on all $L$ next parities of that first arm being even. This fixes one block of its sum, since the unread coefficient after any prefix is odd. Every other first arm still has a uniform block by pairwise independence of the sums under this conditioning. Its parity word is uniform by the triangular parity bijection. We may choose the block so **every** other arm has odd count within $L/(8M)$ of $L/2$, by the binomial bound and a union bound for large $L$. This is a sequential choice conditional on already fixed blocks. There is no assertion of mutual independence or independence of eventual destinations.

After $N$ digits the maximum first-arm exponent on the marked group is at most $1+N/2-3L/8$. On the remaining first arms it is at least $1+N/2-L/8$. Every second arm has exponent at least $A+2$. Lift digits of the individual variables by positive multiples of $2^N$ as needed, then leave one common high variable by adding $2^N u$ to every $z_S$. The arms at the normalized date $A+N$ are $3^j u+c$ with range $O_I(L)$ and $|c|\le\exp(O_I(L))$. The two groups are separated in exponent by at least $L/4$.

## Finite fusion and readout

Apply the finite-word part of [D], (D1), to these groups. For clarity, the hypotheses and the mechanism needed here are as follows.

* For a fixed number $n$ of arms, a gap $s\to\infty$, range $O(s)$ and intercepts $\exp(O(s))$ suffice. On reading $a$ in $u=a+2u'$ and taking one shortcut, the exponent increases by the parity $p$. Write the arm as $3^j(u+\theta)+e$. Then $\theta'=(a+\theta)/2$ and $e'=(3^p e+p)/2$. Even with either bit favored with probability .53, the conditional square-root moment contracts up to an additive constant because $(.47+.53\sqrt3)/\sqrt2<1$. An initial sufficiently long $O(s)$ fair segment reduces the errors to at most $s^2$ with high probability, keeping at least $3s/4$ gap by marginal binomial concentration.
* While fusing the upper group, bias the unique smallest upper exponent toward odd steps with probability .53 until it ties another upper exponent. At active times its distance to a fixed other upper exponent drifts down by .06. Distances to lower arms drift out at their own active times. The probability any such cross gap loses $s/(8n)$ before the tie is exponentially small by the biased walk hitting bound. For a positive gap $w$ write the higher arm as $3^w$ times the lower plus $b$. During holds $b$ is even and becomes $b/2$ or $(3b+1-3^w)/2$. With $r=v_2(3^w-1)\le2+v_2(w)$, valuations below $r$ drop by one, and at or above $r$ at least one choice gives $r-1$. The mean wait for change is $O(1+\log(1+w))$.
* At stage $h=1,\ldots,n$ allow range $s^{3h}$ and stop at the tie or $s^{3h+2}$ steps. Summing drift bounds the expected active count by $s^{3h}/.06$, hence expected stopped duration by $O((1+s^{3h})\log s)$. Failure to tie is rare. The moment bound and a union bound keep all errors polynomial through this horizon. At a tie the intercept difference is polynomial. Fuse it by the two-root operation in [clock.md](clock.md) in $O_n(\log^2 s)$ steps. The errors grow by at most an exponential in that length, so a further $O_n(\log^2 s)$ fair steps restore the $s^2$ bound with high probability. Both short segments together cost $o(s)$ in gaps. Fused arms stay fused. The next stage range bound follows by addition.
* Repeat for the largest lower exponent favoring even steps. Fewer than $n$ mergers are needed. The total gap loss after the initial fair segment is at most $s/8+o(s)$. Thus one finite word works. The argument uses only existence of finite choices and permits enumeration of a working prefix.

Absorb this last common word into the row constants, calling the total exposed length $K$. The column offsets are $2^A d_{\ell,j}$. This proves item 1. For item 2 repeat the survival proof of (2) with starting gap $j-h\ge1$. The same residue count and a union bound over finitely many pairs discard all accidental early intersections, while unmarked entries meet by $K+1$. For the upper bound use the chart $P\mapsto3^{j-h}P+c$ and any marked entry. For item 3, disagreement of $g(P),g(Q)$ suffices at once for the entire table. Apply the quantitative transfer of [repair.md](repair.md) to these fixed odd-slope forms. Qualitative unbounded occurrence also follows from [F] and the exact invariant argument of [D] alone.

For item 4 write $P(v)=3^h v+c$. Here $3\nmid c$ because there has been an odd step and the last odd step gives a unit modulo 3, preserved by subsequent halvings. Take arbitrarily large $J$ with $2^J\equiv c\bmod3^h$, using that 2 generates the units (successive cubing of 4 gives $v_3(4^{3^k}-1)=k+1$). Choose $v$ so $P(v)=2^J$. The marked inputs reach 1 at shortcut date $K+J$, raw date $K+h+J$. The unmarked inputs at date $K$ on the shortcut clock equal $3^{j-h}2^J+O(1)>2^J$. They cannot reach 1 in $J$ further steps of either clock, and they have already spent $K+j$ raw steps. All fixed earlier prefixes grow with $v$. This proves the common deadline claim, without deciding whether the delayed inputs ever arrive.

The logical consequence for $B$ alone is also available directly from [D], Part II §§1–2. The extra content here is (5), the simultaneous table for the R83 comparison, the count at actual finite deadlines, and the separation between finite and eventual shattering. No uniform size bound for the grid offsets is claimed.
