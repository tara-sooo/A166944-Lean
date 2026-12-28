# Gluing genuine subtrees with a polylogarithmic residual

## Result and inputs

Use [R52, §§1–3](../round-52/conditional-major-branch-gluing-and-low-loss-seed-obstruction.md) for the genealogy and the benchmark. For a prime $p>3$, $e(p)=\pm1$ represents its class mod 6, $D(p)=p-2e(p)$. A prime $D(p)$ ends the history. Otherwise all prime occurrences of $D(p)$ start child histories. Sum $\log(1+2/v)$ over **all** visits with $e(v)=-1$, including such terminal visits, to obtain $Q(p)$. Extend $Q$ completely additively on positive integers coprime to 6. We use the R02 bounds

$$
 0\le (18/25)Q(p)\le d(p)=\log(M(p)/p)\le Q(p),\qquad
 Q(b)\le C_1\log b,\qquad h_\beta(p)=\exp(-\beta d(p)).
$$

Below $d$ without an argument denotes a product of large primes.

The external prime input is the **second estimate of Theorem 12 with the starts of Theorem 36**, Scott D. Hughes, [Two-point Chowla and multiplicative functions at shifted primes, v1, §1](https://arxiv.org/html/2612.15815v1#S1), [§2](https://arxiv.org/html/2612.15815v1#S2), [§10](https://arxiv.org/html/2612.15815v1#S10). We use it as stated, without verifying its proof. The start and parameters below follow the proof of Corollary 37. That corollary alone would give neither our prescribed dyadic root interval nor the required total parent mass. No GRH assumption is added.

**Theorem.** Fix an integer $k\ge2$ and reals $a>1$, $J>0$. There is a fixed $R=R(k,a,J)$, possibly very large. For sufficiently large $X$ write

$$
 L=\log X,\quad Y=(X/L^R)^{1/k},\quad
 V=\{q\text{ prime}: Y<q\le2Y\},\quad
 \lambda(A)=\sum_{q\in A}1/q,\quad \eta=L^{-J}.
$$

There exist $V_0\subset V$ with $\lambda(V\setminus V_0)\ll L^{-a-J-1}$ and a family of **distinct actual primes** $X<p\le2X$ indexed in disjoint fibres by unordered sets of $k$ different members of $V_0$. Some fibres can be empty. Every retained parent satisfies

$$
 e(p)=-1,\qquad D(p)=p+2=bd,\qquad d=\prod_{i=1}^k q_i,\qquad 1<b<3L^R<Y .
 \tag{1}
$$

In particular the displayed children are exactly the factors above $Y$, each once. Write $F_d$ for its fibre. For a constant $c_0>0$ independent of $d,X$ every nonempty fibre satisfies

$$
 \sum_{p\in F_d}\frac1p=\frac{c_0}{Ld}(1+O(\eta)).
 \tag{2}
$$

For **every** $G\subseteq V$ with $s=\lambda(G)\ge L^{-a}$, set $H=G\cap V_0$, $s_0=\lambda(H)$, $\mu(q)=1/(q s_0)$ on $H$. For each fixed first child $x\in H$, a $\mu^{k-1}$ sample of the remaining ordered labels has probability $O(\eta)$ of a repeated label (including $x$) or an empty fibre. The set $\mathcal P_H$ of retained parents with all large labels in $H$ has

$$
 \sum_{p\in\mathcal P_H}1/p=(1+O(\eta))\,\frac{c_0 s_0^k}{k! L},
 \qquad \#\mathcal P_H\asymp X s^k/L .
 \tag{3}
$$

The selection in (1)–(2) is made once, before specifying $G$. All implicit constants can depend on the fixed parameters.

**Charge consequence.** For any such $G$ with $Q(q)\le u$ on $G$,

$$
 \begin{aligned}
 Q(p)&=\sum_i Q(q_i)+Q(b)+\log(1+2/p)
       \le ku + C_1 R\log L + O(1),\\
 \sum_{X<p\le 2X} h_\beta(p)&\gg_\beta
     \frac{X s^k}{L^{1+\beta C_1 R}}\exp(-\beta ku)
                      \qquad(\beta>0\text{ fixed}).
 \end{aligned} \tag{4}
$$

There is no omitted side-branch test. The first line pays for the entire cofactor, with multiplicities. Thus an $O(\log\log Y)$ threshold survives one fixed lift at $O(\log\log X)$, conditionally on the supply of such children. In R52 the residual cost from size alone was $O(L^\alpha)$, $\alpha>1/2$. Here the product window is tailored to $R$, all large labels may share a single band, and only a selected positive family is compared. No asymptotic for all unmarked parents is claimed.

## 1. The marked sum

Choose $A>ka+2J+10$ first. Use $c=2$, $\vartheta=1/4$, $\kappa=1/10$, shift $\nu=2$, the first $K=K_0$ bands, multiplier weight 1. With $B\ge1$ as in the input choose $C>\max(C_{\flat},B)$ and take the start $C\log L$ and $w=L^B$. The start is eventually at most $L^{1/10}$. Write

$$
 \mathcal B_i=(L^{C16^{i-1}},L^{2C16^{i-1}}]\cap\mathbb P,\quad
 \mathcal B=\bigcup_{i=1}^K\mathcal B_i,\quad
 \mathcal M=\{\ell_1\cdots\ell_K:\ell_i\in\mathcal B_i\},
 \quad P=2C\sum_{i=1}^K16^{i-1}.
$$

Then $m\in\mathcal M$ implies $m\le L^P$, with every prime divisor above $w$. The estimate used is

$$
 \sum_{h\ge1}\left|
 \sum_{\substack{m\in\mathcal M\\ X<mh-2\le2X}}
    (\Lambda-\Lambda_w)(mh-2)\right|\ll X L^{-A},\qquad
 \Lambda_w(n)=\prod_{\ell\le w}(1-1/\ell)^{-1}
     \mathbf1_{(n,\prod_{\ell\le w}\ell)=1}.
 \tag{5}
$$

Products over $\ell$ here are over primes. We choose $R$ sufficiently large **after** $P$, as below, with $R>J+2$.

For each unordered product $d$ as in (1) using all of $V$, let $H_d=X/d$, so $2^{-k}L^R\le H_d<L^R$. Restrict the **outer** sum of (5) to

$$
 h=dt,\quad 1\le t<3L^R,\quad (t,6)=1,\quad
 \ell\nmid t\quad(\ell\in\mathcal B).
 \tag{6}
$$

The primes of $h$ exceeding $Y$ recover $d$ unambiguously. No test depending on $m$ was inserted into the signed inner sum. For contributing triples, $n+2=mdt$ also recovers $m$ uniquely by the primes in $\mathcal B$, since $Y>L^P$. This second uniqueness prevents multiplicity even for prime powers. For prime $n=p$ the unit $mdt$ is 1 mod 6, since 5 would make $p$ divisible by 3. This gives (1) with $b=mt\le(2X+2)/d<3L^R$.

Let $T_d$ and $Z_d$ be the sums of $\Lambda$ and $\Lambda_w$ over these rows for fixed $d$, respectively. By the triangle inequality

$$
 \sum_d|T_d-Z_d|\ll X L^{-A}. \tag{7}
$$

## 2. The cofactor model, including the ban on extra marks

For each fixed $d,m$, $t$ runs over the interval

$$
 ( (X+2)/(md), (2X+2)/(md) ]
$$

of length $H_d/m$. The cutoff in (6) is automatic. At 2 and 3 the conditions on $t$ and on $mdt-2$ leave the single class $t=(md)^{-1}\pmod 6$. Write $t=t_0+6u$. For $5\le\ell\le w$ exclude one class of $u$ from $mdt-2=0\bmod\ell$, and for $\ell\in\mathcal B$ exclude one from $t=0\bmod\ell$. These two prime lists are disjoint, and the first never meets the prime divisors of $md$. The number of surviving $u$ is within fixed positive factors of

$$
 \frac{H_d}{6m}
   \prod_{5\le\ell\le w}(1-1/\ell)
   \prod_{\ell\in\mathcal B}(1-1/\ell).
 \tag{8}
$$

Here is a sieve justification with the required order of parameters. Set $z=L^P$. For an interval of length $N$ and any one forbidden class at each of a subset of the primes $5\le\ell\le z$, split the primes into blocks $z^{2^{-j-1}}<\ell\le z^{2^{-j}}$, $j\ge0$. The reciprocal sum in each block is at most an absolute $D$, by the usual Mertens estimate for primes (bounded small endpoints are harmless). There are $O(1+\log\log z)$ blocks. The independent avoidance probability in each block is at least $\exp(-2D)$.

Use Bonferroni polynomials $U_j,L_j$ for avoidance, through degrees $2(r+j)$ and $t_j=2(r+j)+1$, respectively. With $I_j$ the indicator of avoiding the block, $L_j\le I_j\le U_j$, $U_j\ge0$, and telescoping gives pointwise

$$
 \prod U_j-\sum_j(U_j-L_j)\prod_{i\ne j} U_i
       \ \le\ \prod I_j\ \le\ \prod U_j .
$$

Under independent residues the mean difference in block $j$ is at most $D^{t_j}/t_j!$. Fix the integer $r$ large enough that $\sum_{j\ge0}e^{2D}D^{t_j}/t_j!<1/4$. Independence across blocks now bounds the mean of the lower polynomial below by $3/4$ times the true independent product, and the upper mean above by $e^{1/4}$ times that product.

Each monomial uses a squarefree modulus at most $z^{S}$, $S=\sum_{j\ge0}t_j2^{-j}<\infty$. Within each product its modulus identifies the monomial. The Chinese remainder theorem gives a total rounding error $O((1+\log\log z)z^S)$ in the interval sum. The independent product is $\gg 1/\log z$ by Mertens. Take $R>P(1+S)+J+10$ so $N=H_d/(6m)\gg L^{R-P}$ suffices. This proves (8), with no distribution premise on the classes.

The normalization of $\Lambda_w$ cancels the first product in (8) and contributes a factor 3 at 2 and 3. By Mertens each band has reciprocal sum $\log 2+o(1)$. Hence the second product in (8) is bounded below by a positive constant and $\sum_{m\in\mathcal M}1/m=(\log 2+o(1))^K$. Thus, uniformly in $d$,

$$
                     c_* X/d\le Z_d\le C_* X/d \tag{9}
$$

for some fixed $0<c_*<C_*$.

## 3. Trimming once and balancing the fibres

Replace $T_d$ by $T_d'$ counting only primes with their log weights. The total cost in (7) is $O(\sqrt X L^2)$ by uniqueness and the elementary bound on higher powers. Call $d$ bad if $|T'_d-Z_d|>c_*X/(2d)$. Equations (7) and (9) give

$$
                \sum_{d\ {\rm bad}}1/d\ll L^{-A}. \tag{10}
$$

Every remaining product has $\asymp X/(Ld)$ distinct eligible prime parents. Choose a common sufficiently small $c_0>0$ so their reciprocal sum always exceeds $c_0/(Ld)$. Keep the shortest increasing prefix reaching that amount. The overshoot is at most $1/X$, of relative size $O(L^{1-R})$. This proves (2) on kept fibres, using **ordinary** reciprocal weights. Discard every bad fibre.

On $V^k$ call a tuple missing if any two entries coincide or if its product is bad. Its total $\lambda^{\otimes k}$ mass is $O_k(L^{-A}+Y^{-1})$, using (10), $\sum_{q\in V}q^{-2}\ll1/Y$ and $\lambda(V)=O(1)$. Remove from $V$ each first label whose missing section has $\lambda^{\otimes(k-1)}$ mass greater than $L^{-a(k-1)-J-2}$. By summation the removed mass is

$$
 \ll (L^{-A}+Y^{-1}) L^{a(k-1)+J+2}\ll L^{-a-J-1}.
$$

Keep only fibres entirely in the remaining $V_0$. For any $H$ as in the theorem, $s_0=s(1+O(L^{-J-1}))$, so on normalizing the remaining labels by $s_0$, each missing section has probability $O(L^{-J-2})$. No second trimming is needed, since on $H^k$ no coordinate lies in the discarded set. Summing (2) in all orders and dividing by $k!$ proves (3). Formula (4) follows directly from (1) and the complete additive recurrence. This finishes the proof.

The result is nonvacuous without any low-charge assumption. For example $G=V$ has $s\sim\log 2/\log Y$ by the prime number theorem, so the construction uses $\asymp X/L^{k+1}$ true prime roots. The theorem also allows an arbitrary data-dependent restriction to heavy enough history tags. It makes **no** lower-bound assertion on the mass of a specific low-charge tag.

## 4. A formulation with no lower cutoff on a test function

Set $z(q)=e^{-\beta Q(q)}$ and $s_\beta=\sum_{q\in V}z(q)/q$. Before trimming, retain the balanced prefixes for all nonbad products as above. The total omitted mass in the weighted ordered sum is $O_k(L^{-A}+1/Y)$ since $0\le z\le1$. With $x_+=\max(x,0)$ this gives for constants $c,C'>0$

$$
 \sum_{X<p\le2X}h_\beta(p)
 \ \ge\ c\,\frac{X}{L^{1+\beta C_1 R}}
        \left(s_\beta^k-C'(L^{-A}+Y^{-1})\right)_+ . \tag{11}
$$

Indeed each eligible root contributes at least a constant times $L^{-\beta C_1 R}\prod_i z(q_i)$. This version does not require first choosing a threshold. It displays the **additive** price of the exceptional fibres even with smooth weighting. Neither $A$ nor $R$ is allowed to grow with $X$.

Under the finite upper-terminal alternative the R03 input used in R52 gives $\sum_{q\le 2Y}h_\beta(q)\ll Y^{1-\xi}$ for some $\xi>0$. Since $z\le h_\beta$, then $s_\beta\ll Y^{-\xi}$. Likewise the mass with $Q(q)\le u$ is $\ll e^{\beta u}Y^{-\xi}$. For $u=O(\log\log Y)$ both estimates are smaller than every fixed inverse power of $L$. In this case (11) has zero right hand side and the hypothesis of (4) has no such instances for large $X$. No iteration from fixed terminal labels is justified.
