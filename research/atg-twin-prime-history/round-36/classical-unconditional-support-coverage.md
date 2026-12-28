# Classical unconditional support coverage of a moving actual prime palette

R36. This separates a genuinely unconditional actual-tree support theorem from the later R21/R32--35 theorems using the externally stated Hughes result. Here we use only the classical Bombieri--Vinogradov theorem, Brun--Titchmarsh, PNT/Mertens, the elementary upper Selberg sieve, and the exact descending factor recursion. **Neither Hughes nor GRH is used.** There is no conclusion about the supply of new twin endpoints.

Let \(0<\theta<1/2\) be fixed and let \(\beta=\beta_\theta\) denote the unique solution in \((0,1)\) of
\[
                   \beta=\theta^\beta .
\]
As \(\theta\uparrow1/2\), \(\beta\) increases to
\[
 \beta_*=\frac{W(\log2)}{\log2}=0.6411857445\ldots,\qquad
                        \beta_*2^{\beta_*}=1 ,
\]
where W is the positive Lambert W function. We obtain the exact exponent \(\beta_\theta\) at each fixed admissible BV cutoff, without taking an additional strict loss below it.

For a nonempty finite set A of actual prime labels \(>3\), put \(Z=\max A\), \(m=\sum_{t\in A}1/t\), and let \(G_A\) be the set of ordinary true root primes whose full genuine stopped factor tree contains some label in A. The tree uses every prime factor of \(D(p)=p-2e(p)\) with its multiplicity when p is not a true twin endpoint and stops at every true endpoint. Every nonterminal child is strictly smaller than its parent. Define, for any fixed \(\sigma>0\),
\[
 V_A=\max\{1,\log(2Z),m^{-\sigma}\}
                            \max\{1,m^{-1/\beta}\}.
\]
With \(L=\log X\) and \(\nu_X\) the normalized log-weighted root measure on actual primes \((X,2X]\), there is \(t_0=t_0(\theta,\sigma)\) such that uniformly for \(\min A\ge t_0\),
\[
 \boxed{\quad
   \Pr_{\nu_X}(p\notin G_A)\ll_{\theta,\sigma}\min\{1,V_A/L\}.
 \quad}                                                        \tag{1}
\]
The corresponding harmonic complement satisfies
\[
 \sum_{\substack{p\notin G_A\\p>Y}}\frac1p
       \ll_{\theta,\sigma} V_A/\log Y
       \quad(\log Y\ge C_{\theta,\sigma}V_A),
 \qquad
 \sum_{p\notin G_A}\frac1p\le\log V_A+O_{\theta,\sigma}(1).
                                                                    \tag{2}
\]
This is a uniform moving-cohort bound, not just density one for a fixed terminal direction.

For every true singleton \(t>3\), including small fixed t,
\[
 \Pr_{\nu_X}(t\notin\text{full tree of }p)
      \ll_{\theta,\sigma}\min\{1,t^{\sigma+1/\beta}/L\}.       \tag{3}
\]
It follows that all true prime labels \(5\le t\le L^c\) occur in the same full root tree for a set of roots of probability \(1-o(1)\) in every dyad whenever
\[
                   c<\frac{\beta_*}{1+\beta_*}
                       =0.3906\ldots.                          \tag{4}
\]
For any fixed \(c<\beta_*=0.6411\ldots\), a fraction \(1-o(1)\) of the true labels in \([L^c,2L^c)\) occurs in that same individual typical root tree. Both claims are support guarantees: they do not assert the individual quantitative absorption lower or multiplicity lower of R34--35 with no Hughes input.

## 1. Classical rare-divisor lower at sub-half cutoff

For \(X=e^u\), let B be any subset of actual primes \(5\le q\le X^\theta\), and put \(S=\sum_{q\in B}1/q\),
\(M_B(p)=\sum_{q\in B}{\bf1}_{q\mid D(p)}\).
Use the unnormalized dyad functional
\[
            {\cal E}_X F=X^{-1}\sum_{X<p\le2X}(\log p)F(p).
\]
Since the moduli \(6q\le6X^\theta\) are within classical BV for every fixed inverse-log saving, and the two signs e correspond to the unit progressions
\[
       p\equiv e\pmod6,\qquad p\equiv2e\pmod q ,
\]
we have the uniform lower
\[
             {\cal E}_X M_B\ge S-O_J(u^{-J})                  \tag{5}
\]
for every prescribed fixed J. The combined main coefficient for each q is \(1/(q-1)\ge1/q\). The maximum reduced-class error in BV permits arbitrary subsets B, with no need for a special distribution of their labels. BV for \(\psi\) may be replaced by prime-log sums here in the standard fixed-power margin \(\theta<1/2\); summing the removed prime powers over all the \(O(X^\theta)\) moduli already costs only \(O(X^{1/2+\theta}\log^2X)=o_J(X/u^J)\).

For distinct q,r in B their product is at most \(X^{2\theta}\). Ordinary BT in the two unit classes modulo \(6qr\), on the same true root dyad, gives
\[
 {\cal E}_X{\bf1}_{qr\mid D(p)}\ll_\theta 1/(qr),\qquad
             {\cal E}_X {M_B\choose2}\ll_\theta S^2.          \tag{6}
\]
Indeed the BT log denominator is at least
\((1-2\theta)u-\log6\), a fixed positive fraction of u for large X. One could also use the R33 variable split \(\varepsilon=\max(\sqrt S,u^{-1/2})\) of the two-prime product, with its \(O(S^{3/2})\) loss. At the strictly sub-half classical cutoff the entire pair pin product is already in the BT interior, so (6) gives the stronger small-S loss \(O_\theta(S^2)\), without a near-product contribution.

Bonferroni from (5),(6) therefore gives, for an absolute fixed-in-\(\theta\) small cap \(s_0>0\), uniformly for \(S\le s_0\),
\[
 {\cal E}_X {\bf1}_{M_B>0}
                  \ge S(1-C_\theta S)-C_{\theta,J}u^{-J}.     \tag{7}
\]
This uses only one- and two-divisor pins in classical ranges, not a positive rare-tag result for large child primes beyond the BV half-level.

Set \(S_A(u)=\sum_{q\in G_A,\ q\le e^u}1/q\) and
\(g_A(X)={\cal E}_X{\bf1}_{p\in G_A}\).
For \(p>2Z+2\), the following hereditary statement holds exactly:
\[
            p\in G_A
             \quad\Longleftrightarrow\quad
      \exists q\mid D(p)\text{ prime with }q\in G_A.            \tag{8}
\]
This is the true stopped recursion at nonterminals. At terminal p in this range both p and its twin partner D(p) are terminal and outside A, so both sides vanish. Further, every label in \(G_A\) is at least \(\min A\) by strict descent.

Choose \(u_0=C_{\theta,\sigma}\max\{1,\log(2Z),m^{-\sigma}\}\) so that \(e^{u_0}>2Z+2\), \(\theta u_0\ge\log Z\), and the estimates are valid for all \(u\ge u_0\). The additively bounded error in (7) can then be absorbed into \(C S/u\) for any \(S\ge\min(m,s_1)\), where \(s_1\in(0,s_0)\) is fixed: choose \(J>1+1/\sigma\), using \(m\ge (C_{\theta,\sigma}/u)^{1/\sigma}\) when small, and make the base large enough. Write
\[
                  F_u(x)=x(1-C_\theta x-C/u).
\]
After fixing a small cap s0 and large base this function is nonnegative increasing on \([0,s_0]\). For a sufficiently small fixed \(s_1<s_0/2\) (specified below), choose \(t_0\) so \(1/t_0<s_0-s_1\). We apply (7) to the actual subset \(G_A\cap[5,e^{\theta u}]\) when its harmonic mass is \(\le s_0\); otherwise take a subset of it with mass in \([s_1,s_0]\) by adding real labels until the first time it reaches s1. Every increment is at most \(1/t_0\). All cases follow from (7)--(8):
\[
                  g_A(e^u)\ge
                 F_u(\min\{S_A(\theta u),s_1\}) .             \tag{9}
\]
There is no fixed relative loss at tiny m. The selector of a submass is used only after \(S_A\) already exceeds the fixed cap.

## 2. Exact proportional-delay exponent

For every \(v\ge u_*=u_0+\log2\), the elementary dyad envelope gives
\[
 S_A(v)-S_A(u_0)\ge
                \int_{u_0}^{v-\log2}\frac{g_A(e^u)}{u+\log2}\,du .
\]
For each true root p the contribution of its possible dyad parameters is at most
\(\int_{p/2}^p dx/x^2=1/p\), since \(\log p/\log(2x)\le1\). Every such p belongs to \((e^{u_0},e^v]\). This proves the inequality without a factor-of-two dyadic loss at the main term. Change variable \(s=u+\log2\) and use (9), enlarging the \(C/s\) coefficient to allow this change. With actual delay
\[
           \tau(s)=\theta(s-\log2)
                =\theta s(1-O(1/s))
\]
we obtain
\[
 S_A(v)\ge m+\int_{u_*}^v
             F_s(\min\{S_A(\tau(s)),s_1\})\,\frac{ds}{s}.       \tag{10}
\]
Here \(\tau(s)\) is increasing, \(\tau(u_*)\ge\log Z\), and \(\tau(s)\le s-1\) on the relevant range.

If \(m\ge s_1\), the fixed mass threshold is already reached. Otherwise define a comparison V on \([\tau(u_*),u_*]\) by \(V(s)=m(s/u_*)^\beta\). Then starting at \(V(u_*)=m\), solve the scalar ODE
\[
       sV'(s)=\beta V(s)(1-KV(s)-K/s)                          \tag{11}
\]
until reaching \(s_1\), and keep it constant \(s_1\) thereafter. Choose K large enough depending on the coefficients in (10), then choose s1 small and the base large enough that \(Ks_1+K/u_*\le1/2\). Before the cap, V is positive increasing and its log-slope lies between \(\beta/2\) and \(\beta\). The initial extension has log-slope \(\beta\), and the capped part has log-slope zero. Consequently on all relevant intervals
\[
 V(s)\ge V(\tau(s))\ge(\tau(s)/s)^\beta V(s)
        \ge \theta^\beta(1-C_\theta/s)V(s)
        =\beta(1-C_\theta/s)V(s).
\]
Together with the monotonic losses in \(F_s\) this gives, before the cap,
\[
 \begin{split}
 F_s(V(\tau(s)))&\ge
  \beta V(s)(1-C'_\theta/s)(1-C_\theta V(s)-C/s)\\
 &\ge \beta V(s)(1-KV(s)-K/s)=sV'(s).
 \end{split}
\]
The subsolution inequality continues after the cap since its derivative is zero. All actual comparison arguments remain within the monotone range of \(F_s\). On the initial delay interval \(S_A\ge m\ge V\), because all A labels already lie below \(e^{\tau(u_*)}\). Now (10), the integral subsolution inequality, and induction over unit intervals (using \(\tau(s)\le s-1\)) prove \(S_A(v)\ge V(v)\) for every later v. The use of the exact identity \(\theta^\beta=\beta\) is essential to achieving the fixed-cutoff exponent with no extra strict-margin loss.

Before reaching the cap, (11) gives
\[
 \log\frac{V(s)}{m(s/u_*)^\beta}
              =-\beta K\int_{u_*}^s\frac{V(v)}v\,dv
                       -\beta K\int_{u_*}^s\frac{dv}{v^2}.
\]
Since the lower log-slope is \(\beta/2\),
\[
       \int_{u_*}^s V(v)\,\frac{dv}v
          \le (2/\beta)\int_m^{V(s)}dy\le2s_1/\beta ,
                 \qquad
       \int_{u_*}^\infty dv/v^2=1/u_* .
\]
Both losses are bounded independently of the tiny input m and the large scale u_*. It follows that \(V(s)\ge c_\theta m(s/u_*)^\beta\) until the cap. Thus saturation takes place at a true support log-height
\[
          S_A(u_1)\ge s_1,\qquad
          u_1\ll_{\theta,\sigma}
             u_0\max\{1,m^{-1/\beta}\}\ll_{\theta,\sigma}V_A. \tag{12}
\]
This proves the exact exponent at fixed \(\theta<1/2\), where the classical BV input for (5) applies. The anchor \(m^{-\sigma}\) in u0 is retained to absorb the BV additive error uniformly in very small moving masses. No arbitrary dependence of the BV saving J on a growing A is assumed.

## 3. Classical upper sieve and inverse-log miss

For \(X>2Z+2\) a root missing A cannot have any good q in \(G_A\) dividing its eligible D(p), by (8). In each of the two sign classes, sieve integers \(p\in(X,2X]\) by excluding \(p\equiv0\bmod\ell\) at all primes \(5\le\ell\le z=X^d\), and also \(p\equiv 2e\bmod q\) at every \(q\in G_A,\ q\le z\). Here d is a sufficiently small positive constant, not the cutoff fraction \(\theta\) of §§1--2. There are one or two distinct excluded classes at each prime. The ordinary upper Selberg sieve bounds the count by a constant times
\[
     X\prod_{5\le\ell\le z}(1-1/\ell)
            \prod_{\substack{q\le z\\q\in G_A}}(1-1/(q-1))
           \ll X L^{-1}\exp(-S_A(dL)).
\]
Its constant is uniform in the actual subset \(G_A\). For completeness, the elementary dimension-at-most-two upper sieve needed here is exactly R32 §2, (10), which is proved there directly and uses no Hughes result. In brief, with cutoff \(R=X^{1/20}\) and \(\nu_\ell\le2\) excluded classes, its Selberg quadratic main is \(X/G(R)\), where \(G(R)\) sums squarefree weights \(\prod_{\ell\mid n}\nu_\ell/(\ell-\nu_\ell)\) for products \(n\le R\) of sifting primes. Normalizing the full product makes independent selections of primes with probability \(\nu_\ell/\ell\); their mean log-product is at most \(2\log z+O(1)\), so for sufficiently small fixed d the partial sum \(G(R)\) is at least half the full product by Markov. The usual quadratic weight from Möbius inversion has magnitude at most \(n\) at modulus n, hence interval rounding at most \(O(R^6)\), absorbed by the product which is at least of order \(L^{-2}\). This establishes the stated uniform bound. Summing both signs and multiplying by \(\log(2X)/X\) gives
\[
            {\cal E}_X{\bf1}_{p\notin G_A}
                                    \ll \exp(-S_A(dL)).       \tag{13}
\]
No unknown conditioning on primality of the other neighbor is used.

Once (12) is reached, (9) gives \(g_A(e^u)\ge c s_1>0\) whenever \(\theta u\ge u_1\) and \(u\ge u_0\). Integrate with the same dyad envelope from that point: reaching any specified constant K in \(S_A\) requires only a fixed factor of expansion of the log-height. Thus it is attained by \(C_{\theta,\sigma,K}V_A\). Take K large enough that (13) is at most \(1/4\) once \(S_A(dL)\ge K\). PNT now gives \(g_A(e^u)\ge1/2\) for all sufficiently large \(u\ge C_{\theta,\sigma}V_A\). One more envelope integration yields \(S_A(v)\ge\frac12\log(v/(C_{\theta,\sigma}V_A))\) for that high range after adjusting endpoints. Apply (13) for a preliminary miss estimate \(O((V_A/L)^{1/2})\).

The missed reciprocal mass on all dyads above log-height \(C_{\theta,\sigma}V_A\) is consequently \(O_{\theta,\sigma}(1)\): a dyad at log-height u contributes at most \(C V_A^{1/2}u^{-3/2}\), summable on its constant log mesh. Mertens on the ordinary prime interval now implies \(S_A(v)\ge\log(v/V_A)-O_{\theta,\sigma}(1)\) there. Substitute in (13) to obtain the final \(O_{\theta,\sigma}(V_A/L)\), with the trivial bound at smaller L/V_A. Normalization to \(\nu_X\) changes constants only, proving (1). Summing the final dyad reciprocal miss \(O(V_A/u^2)\) gives the first part of (2). The portion below log-height \(C_{\theta,\sigma}V_A\) has ordinary prime harmonic mass at most \(\log V_A+O_{\theta,\sigma}(1)\), proving the second.

## 4. Growing ordinary prime palettes, without a terminal supply hypothesis

For singleton \(A=\{t\}\), \(m=1/t\) and hence \(V_A\ll_{\theta,\sigma}t^{\sigma+1/\beta}\), proving (3) for \(t\ge t_0\). For each of the finitely many primes \(5\le t<t_0\), take a fixed prime \(q>2t+2,\ q\ge t_0\), \(q\equiv1\bmod6,\ q\equiv2\bmod t\), by the PNT in that fixed reduced progression. Then \(D(q)\) is composite and \(t\) is one of its actual factors, so \(G_{\{q\}}\subset G_{\{t\}}\). The just-proved (1) applied to q bounds the missed fraction for t by \(O_{\theta,\sigma}(1/L)\), and the finite small-label constants can be absorbed into (3). Harmonic complement finiteness also holds for any tag containing such a t by this containment argument.

Summing (3) over at most \(L^c\) labels gives the common-root exceptional probability
\[
             O_{\theta,\sigma}\big(
                           L^{-1+c(1+\sigma+1/\beta)}\big).
\]
Since fixed \(\theta<1/2\) can be chosen as close to \(1/2\) as desired, and \(\sigma>0\) as small as desired, this tends to zero for exactly the stated sufficient range (4). We do not claim that the endpoint exponent itself holds.

For \(T=L^c\) with \(c<\beta_*\), choose fixed \(\theta<1/2\) and small fixed \(\sigma>0\) such that \(c(\sigma+1/\beta)<1\). On the genuine dyad \(A_T=\{t\ {\rm prime}:T\le t<2T\}\), (3) bounds each per-label miss by
\(\epsilon_L=O_{\theta,\sigma}(L^{-1+c(\sigma+1/\beta)})=o(1)\).
Fubini over the true labels in the same fixed dyad and Markov imply that the fraction missed is \(O(\sqrt{\epsilon_L})\) on a root set of probability \(1-O(\sqrt{\epsilon_L})\). This also holds for any prescribed nonempty actual subset of that dyad, with its own counting or normalized reciprocal weights. All covered labels are in the same individual actual tree. A covered t automatically gives \(h_t(p)\gg\log t/L\) from its single genuine occurrence, as in R34's elementary path telescoping, but we do not get the larger individual multiplicity lower without that round's analytic input.

As a further direct application to an existing actual terminal dyad \(A\subset[Z/2,Z]\) of natural harmonic mass \(m\gg(\log Z)^{-2}\), take \(\sigma<1/2\); the onset \(V_A\ll(\log Z)^{1+2/\beta}\) suffices for ordinary typical roots to contain a label in A whenever \(\log Z=o(L^{\beta/(\beta+2)})\). For a broad actual terminal cohort of mass \(\gg(\log Z)^{-1}\), replace \(2\) by \(1\), taking \(\sigma<1\). These are support bounds conditional only on the already present actual labels, not lower bounds for their existence.

## 5. Relation to earlier results

R02, [PRIME-RELATION-HEIGHT-WITNESSES.md](../round-02/PRIME-RELATION-HEIGHT-WITNESSES.md), (50) already proved the \(O_{j,a}(X/L^2)\) exceptional count for a fixed existing terminal-coordinate direction j and fixed multiplicity a, and (52) obtained mean growth for every fixed \(\alpha<\beta_*\) from the classical BV recursion. We do not count either of these as new here. The novelty is the uniform explicit dependence on an arbitrary actual finite tag's moving mass and height, the exact fixed-cutoff nonlinear growth factor \(m^{-1/\beta_\theta}\), and the resulting genuinely growing ordinary-label common-root coverage quantifiers. R32--33's stronger \(m^{-1}\) stage and R34--35's larger quantitative weight results use the external shifted-prime input; the present proof is independent of it.

Every result is about the actual full descending tree. In a finite-terminal situation, it is consistent to have many distinct internal prime labels in the same tree, all eventually merging into the same finite existing terminal set. No step assumes or proves a new endpoint, and no claim is made that \(\beta_*\) is an optimal possible support exponent for other classical methods.
