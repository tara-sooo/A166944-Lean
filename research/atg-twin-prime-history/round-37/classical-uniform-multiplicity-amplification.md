# Classical uniform multiplicity amplification in the actual moving prime tree

R37 consequence of [R36 classical unconditional support coverage](../round-36/classical-unconditional-support-coverage.md). In addition to the simple BV two-moment gain of order \(\log\log X\), a classical no-divisor sieve gives a genuine **positive power of \(\log X\)** for the literal occurrence count of a moving actual prime label. The proof does not assume independent child branches, and uses neither Hughes nor GRH. It works with ordinary prime labels, including the existing terminal leaves; it supplies no new twin endpoints.

Write \(L=\log X,\ H=\log L\), let \(\nu_X\) be the actual log-weighted root law on the prime dyad \((X,2X]\), and let \(N_t(p)\) be the number of literal occurrences of the actual label t in the full genuinely stopped factor tree of p. Internal nonterminal visits are included. Set \(\beta_*=0.6411857445\ldots\), the root of \(\beta_*2^{\beta_*}=1\), as in R36.

**Theorem.** For any fixed \(0<c<\beta_*\) and \(0<\delta<1-c/\beta_*\), there are constants \(C_1,C_2,\zeta>0\), depending only on c and \(\delta\), such that uniformly over all actual primes \(5\le t\le L^c\),
\[
 \boxed{\quad
     \Pr_{p\sim\nu_X}\big(N_t(p)<C_1 L^\zeta H\big)
                        \le C_2 L^{-\delta}
     \quad}                                                    \tag{1}
\]
for sufficiently large X. The exponent \(\zeta\) is positive but may be small; it is not intended as an optimal exponent. In particular for each fixed \(j\) the threshold can be replaced by \(C_j H^j\) for all large X, with the same power failure order. The stronger polynomial threshold is obtained by a constant-probability bootstrap followed by a wide-band actual child test.

If \(c<\beta_* /(1+\beta_*)\), choose \(\delta>c\) in (1). A union bound then yields these literal multiplicity lowers for **every true prime \(5\le t\le L^c\)** in the same root tree, except for a set of roots of probability \(O(L^{c-\delta})=o(1)\). For any \(c<\beta_*\), the same lower holds for a fraction tending to one of the true labels in the dyad \([L^c,2L^c)\) in a typical individual root tree: one may apply (1) with a slightly larger \(c'<\beta_*\) so this dyad is within the allowed range, and then use Fubini and Markov. More generally the per-label bounds can be taken directly uniformly for \(t\le 2L^c\) by absorbing the fixed factor two in the estimates below. All these are actual occurrence counts, not estimated counts in a separate model.

## 1. The direct unconditional BV gain of order H

Choose \(a>1/\beta_*\). R36, choosing its fixed \(\theta<1/2,\sigma>0\) so that \(1/\beta_\theta+\sigma<a\), gives uniformly over all true t
\[
 \Pr_{\nu_{e^u}}(N_t(p)=0)\ll_a t^a/u,\qquad
 \sum_{\substack{q\ {\rm prime},\,q>e^u\\N_t(q)=0}}1/q
                         \ll_a t^a/u\quad(u\ge C_a t^a).      \tag{2}
\]
The reciprocal tail follows from R36 (2) or by summing the first bound over log-height dyads. Small fixed t are covered by its fixed progression argument and uniform constants.

Suppose \(t\le2L^c\) and choose \(ac<\alpha<1\). Consider the actual prime set
\[
 B=\{q:\ e^{L^\alpha}<q\le X^{1/5},\ q\text{ prime},
                                      \ N_t(q)\ge1\},
 \qquad S=\sum_{q\in B}1/q .
\]
By Mertens and the missed tail in (2),
\[
                 S=(1-\alpha)H+O(1)-O(L^{ac-\alpha}).
                                                                    \tag{3}
\]
For a true root define \(M_B(p)=\sum_{q\in B}{\bf1}_{q\mid D(p)}\) (distinct actual prime divisors, not repeated labels). BV on the two real unit classes modulo \(6q\) gives
\[
                 {\mathbb E}_{\nu_X}M_B
                        = S'+O_J(L^{-J}),\quad
                  S'=\sum_{q\in B}1/(q-1)=S+o(1).
\]
The identical classical argument for distinct q,r with modulus \(6qr\le6X^{2/5}\) gives
\[
 {\mathbb E}_{\nu_X}M_B(M_B-1)
                   =(S')^2-\sum_{q\in B}(q-1)^{-2}
                       +O_J(L^{-J}).
\]
Both additive errors can be made arbitrary fixed inverse-log powers uniformly over the **actual** tag B. For the pair sum a squarefree two-prime modulus is represented by just the two orders of its factors, so its BV error is not multiplied by the size of the label set. Ordinary prime-log normalization and the removed prime powers are harmless by the fixed margin below level \(X^{1/2}\). These are two true divisibility moments, not an independent-factor approximation. In particular the variance is \(O(H)\), so Chebyshev gives \(M_B(p)\gg H\) except on root probability \(O(1/H)\). Whenever this holds, p is nonterminal and each of its M distinct actual children in B contains at least one occurrence of t. Thus \(N_t(p)\ge M_B(p)\gg H\).

This is the direct gain asked for, already uniform over moving labels. To iterate with power-small exceptional sets and obtain the stronger result (1), the following upper-sieve device is useful.

## 2. A lower-tail estimate for the true tagged-divisor count

Let \(d>0\) be a sufficiently small fixed constant for the classical dimension-at-most-two upper sieve of R36 §3, and let B be any real prime subset of \([5,X^d]\). For every fixed subset \(C\subset B\), sieve roots p for primality and for absence of every actual divisor \(q\in C\) from \(D(p)\). In either sign of p modulo six this is the ordinary forbidden class \(0\bmod\ell\) at all sieve primes and the one additional distinct class \(2e\bmod q\) for q in C. The same elementary Selberg upper proof as R36 (13) gives
\[
           \Pr_{\nu_X}(M_C(p)=0)
                  \ll \exp\!\left(-\sum_{q\in C}1/q\right).    \tag{4}
\]
The constant is absolute once d is fixed, independent of the whole arbitrary real C. This step does not require that C be a support set, and no prime distribution beyond the stated upper sieve is used.

For a parameter \(0<r<1\), select an auxiliary random subset C by including each of the fixed real labels in B with probability r, independently of all others and of the root. For each fixed p the probability it avoids every selected divisor is exactly \((1-r)^{M_B(p)}\). Averaging (4) over these finite auxiliary subsets yields
\[
 \begin{split}
 {\mathbb E}_{\nu_X}(1-r)^{M_B(p)}
    &\ll \prod_{q\in B}(1-r+r e^{-1/q})\\
    &\ll \exp(-r S_B),\qquad S_B=\sum_{q\in B}1/q .
 \end{split}
\]
For the last step use \(1-e^{-1/q}=1/q+O(1/q^2)\) and the bounded sum of \(1/q^2\); all constants can be uniform in r. The independent selection here is only of the **sieving test subset** C, not of the true divisors or any branches of the actual tree. Markov applied to this nonnegative decreasing function proves, for every \(v\ge0\),
\[
 \boxed{\quad
 \Pr_{\nu_X}(M_B(p)<v)\ll
         \exp\{-r S_B+v\log(1/(1-r))\}.
 \quad}                                                        \tag{5}
\]
This is a small-divisor lower-tail inequality on the actual roots, with exactly the given tag mass.

In particular, for \(S_B\ge \gamma H-O(1)\) with fixed \(\gamma>0\), for every fixed \(\delta<\gamma\) there exists \(\eta'>0\) such that
\[
                \Pr_{\nu_X}(M_B<\eta' H)\ll L^{-\delta}.       \tag{6}
\]
Choose r close enough to one that \(r\gamma>\delta\), then choose \(\eta'\) sufficiently small. This improves the \(O(1/H)\) two-moment miss of §1 at a smaller fixed prime cutoff \(X^d\). The same lower bound (3) for S remains valid with \(1/5\) replaced by d.

## 3. A genuine multiplicity bootstrap on fixed proportional log-height bands

We first prove a lower with any fixed high success probability, uniform in the moving label t and starting scale. Fix \(a>1/\beta_*\) as above, and take a sufficiently small fixed \(0<\eta<\eta_0\). Set
\[
                       U_t=C_{a,\eta}t^a
\]
so large that (2) gives \(\Pr(N_t(p)\ge1)\ge1-\eta\) at every dyad of left logarithm \(u\ge U_t\), also ensuring all elementary asymptotics below there. We claim that there exist fixed \(\kappa>0,c_0>0\) such that for every true t and every \(u\ge U_t\),
\[
 \boxed{\qquad
 \Pr_{p\sim\nu_{e^u}}\!
    \left(N_t(p)\ge c_0(u/U_t)^\kappa\right)\ge1-\eta .
 \qquad}                                                       \tag{7}
\]
The proof is an induction with a fixed small proportional log-height child band and uses (5), not an assumption about the children being independently good.

Choose a fixed \(\lambda\in(0,d)\) sufficiently small below; it is independent of t,u. Consider the full dyads of primes inside
\[
                        e^{\lambda u}<q\le e^{d u}.
\]
Take their left log endpoints \(v_i=\lambda u+i\log2\), keeping only whole dyads. For \(u\ge2U_t/\lambda\), each \(v_i\ge2U_t\), while \(v_i\le d u\le u-1\) after choosing a sufficiently large base. Assuming (7) at these smaller dyads, define the actual child tag B by taking those q in the retained dyads satisfying
\[
                   N_t(q)\ge c_0(\lambda u/U_t)^\kappa .
\]
In each retained dyad the set fails only on a subset of prime log-weighted measure at most \(\eta\): the inductive threshold \(c_0(v_i/U_t)^\kappa\) is at least this common threshold. The full band harmonic mass is \(\log(d/\lambda)+O(1)\), with endpoints contributing at most \(O(1/(\lambda u))\). In any dyad with left log endpoint v, the missing reciprocal mass is at most
\[
 v^{-1}{\cal E}_{e^v}{\bf1}_{\rm bad}\le C\eta/v,
\]
by PNT normalization. Summing over the log mesh gives
\[
          S_B\ge(1-C_3\eta)\log(d/\lambda)-C_4,                \tag{8}
\]
where the constants are absolute, independent of how small the subsequently fixed \(\lambda\) is; the base ensures \(\lambda u\) is large. Choose \(\eta_0\) such that \(1-C_3\eta\ge1/2\). Then choose \(\lambda\) so small that (5) with \(r=1/2,v=2\) and (8) gives \(\Pr(M_B<2)\le\eta\).

Now choose \(\kappa>0\) sufficiently small that \(2\lambda^\kappa\ge1\), and choose
\(c_0=(\lambda/2)^\kappa\). For the base range \(U_t\le u\le2U_t/\lambda\), the threshold \(c_0(u/U_t)^\kappa\le1\), so (7) follows from the support estimate used to choose \(U_t\).

For larger u, if \(M_B(p)\ge2\), two **distinct true prime divisors** of \(D(p)\) in B each carry the above actual multiplicity lower. This implies p is nonterminal (its eligible neighbor cannot be prime near p), and its exact full-factor-tree count satisfies
\[
            N_t(p)\ge2c_0(\lambda u/U_t)^\kappa
                         \ge c_0(u/U_t)^\kappa .
\]
Thus (7) holds at u with probability at least \(1-\eta\). Induct on successive unit intervals in u above \(2U_t/\lambda\); all needed dyads in the preceding proof have left log endpoint at most \(u-1\), so their statement has already been proved. This closes a uniform induction for all real u and t. It uses the true subtrees' literal counts to define B, not a hypothetical branching process or reweighted descendant distribution.

The same proof works for a finite actual tag A with \(N_A(p)=\sum_{t\in A}N_t(p)\): if its R36 bound on misses is \(\ll V_A/u\), choose \(U_A=C V_A\) and repeat (7). At any nonterminal root \(N_A(p)\) is at least the sum of children's actual counts, regardless of whether the root itself belongs to A. Thus this form is also a genuine simultaneous cohort multiplicity bootstrap; it assumes only the actual support bound for the given existing tag.

## 4. Upgrade to a power-small exceptional set and a positive-power lower

Given \(c<\beta_*\), \(0<\delta<1-c/\beta_*\), first choose \(a>1/\beta_*\) sufficiently close to \(1/\beta_*\) so \(ac<1-\delta\). Choose a fixed
\[
                         ac<\alpha<1-\delta .
\]
Choose \(\eta>0\) sufficiently small in §3 that
\((1-C_3\eta)(1-\alpha)>\delta\), and retain its fixed constants \(\kappa,c_0,U_t\).

At the top scale \(X\), for all \(t\le2L^c\) we have \(U_t\ll L^{ac}\). Consider the wide child band \(e^{L^\alpha}<q\le X^d\), and retain full ordinary dyads inside it with left log endpoints \(v_i\). All \(v_i\ge L^\alpha\gg U_t\), for all such t simultaneously when L is large. Define B to consist of those actual primes q in the retained dyads with
\[
                  N_t(q)\ge c_0 (L^\alpha/U_t)^\kappa .
\]
The already proved (7) shows that each such dyad has failure measure at most \(\eta\). Summing the missing harmonic proportion exactly as in (8), with full band mass \((1-\alpha)H+\log d+O(1)\), yields
\[
           S_B\ge (1-C_3\eta)(1-\alpha)H-O(1).
\]
Thus the hypothesis of (6) holds for an exponent strictly larger than the chosen \(\delta\). It follows with root failure \(O(L^{-\delta})\) that at least \(\eta' H\) true distinct children of p lie in B. On this set they contribute
\[
     N_t(p)\ge \eta' H c_0 (L^\alpha/U_t)^\kappa
           \gg H L^{\kappa(\alpha-ac)} .
\]
With \(\zeta=\kappa(\alpha-ac)>0\) this is precisely (1), including the uniformity for \(t\le2L^c\). We have not used a fixed-depth approximation: the proportional-log induction establishes the positive power first, and only the final wide band changes its constant success probability to a power-small miss.

If desired, the same reasoning with \(U_A=C V_A\ll L^a\) for any fixed \(a<1\) gives \(N_A(p)\gg H L^{\kappa(\alpha-a)}\) for every \(\alpha\in(a,1)\), with a power failure of any fixed order less than \(1-\alpha\), after choosing \(\eta\) suitably. This concerns actual existing cohorts of known support scale. No positive lower for their missing twin-count supply is assumed.

Finally the union and Fubini consequences follow directly from (1), with the stated exponent choices. The true hitting probability of a label on the same root is also bounded below by a constant times \(N_t(p)\log t/L\): the genuine occurrence weights telescope and their ancestor-ratio correction and inverse are uniformly bounded on descending paths (R34 (8), an elementary identity independent of Hughes). Hence (1) implies a classical lower \(h_t(p)\gg H L^{\zeta-1}\log t\) on the same good roots. It is not a relative approximation to an asymptotic terminal absorption law.

## 5. Distinction from the older classical results

R02 [PRIME-RELATION-HEIGHT-WITNESSES.md](../round-02/PRIME-RELATION-HEIGHT-WITNESSES.md), (50) proves density one with \(O_{j,a}(X/L^2)\) exceptions for each **fixed** already existing terminal direction j and **fixed** multiplicity a; its (52) gives mean growth with log exponent below \(\beta_*\). Those results alone do not give a growing uniform multiplicity threshold for a moving true label t. R36 supplied uniform classical support with its explicit mass/height cost. The present classical gain is the positive-power typical literal multiplicity (1), uniformly for moving t and with explicit power-small failure; it applies to ordinary internal prime labels as well as actual terminal leaves. The elementary Selberg upper in (4) and auxiliary thinning are responsible for the uniform lower-tail control, rather than an external relative shifted-prime multi-child law.

In a finite-terminal situation numerous distinct internal prime labels can still occur many times before eventually reaching the same finite terminal set. The guarantees remain consistent with that and do not force a new genuine twin endpoint.
