# Almost the mean spacing, with a distance-dependent stopping rule

This strengthens [Proposition 1](proof.md) on paper. The same least-factor policy works. There are two gains. The separation is measured in ordinary distance, and short moves use only a fraction of a unit of the time allowance.

## 1. Uniform statement

Use the notation of [the proof](proof.md). The values of $T,Z,Y,B,C,C_*$ below replace those in that proof. There are absolute constants $a>0$ sufficiently small and $A>0$ sufficiently large. Let
$$
 A(\log H)^2\le s_0\le H/2,\qquad
 C=L^2 e^{-s_0},\qquad T=\lfloor\exp(a\sqrt{s_0})\rfloor.
$$
Here $s_0$ is unrelated to the high-edge parameter in round 3. For a move of label $p$ charge
$$
\ell(p)=\min(C,d(p)).
$$
Measure charges starting **after** first exit. Run to the first charge sum at least $TC$.

**Proposition 2 (paper).** On a positive proportion of the round-3 good cuts, after further deletion of $O(w/(L^2\sqrt H))$ origins, every such run completes. Every visited point from the marked landing to and including the endpoint is a non-stop. All moves from the landing have label $\le Z=\exp(T^4)<Q$. Any visited points on different runs, even at different times, have distance at least $C$. All constants can be chosen uniformly in the stated range of $s_0$.

Thus at $s_0=\varepsilon H$ for any fixed $0<\varepsilon\le1/2$, one gets separation $L^{2-\varepsilon}$ for at least $\lfloor\exp(a\sqrt{\varepsilon H})\rfloor$ physical moves after exit. At the other end one gets separation $L^2\exp(-A(\log H)^2)$ with at least $\lfloor H^{a\sqrt A}\rfloor$ moves. The latter exponent can be made as large a fixed constant as desired by enlarging $A$. For all choices the $m$-crossing conclusion of Proposition 1 holds with the present $T$. All these assertions separately use a cohort allowed to depend on the parameter.

### Geometric consequence

For a post-exit move from $v$ reserve the real interval $(v-\ell(p),v]$. These intervals are disjoint on the same path by descent and on different paths by the separation of the sources. Their total length is at least $nTC$ and at most $w+o(w)$ since all paths lie in $J+[2w-o(w),3w]$. In particular the separated distance scale for this many retained paths necessarily satisfies $TC\ll L^2$. At the small end of $s_0$ the lower bound is $w/L^{o(1)}$. These real intervals serve only for a length bound. None of their interior points is asserted to be visited.

## 2. Proof

The following gives the parameter changes and all extra estimates in the proof of Proposition 1. Write $s_0=u$ for this section. Set
$$
 B=L^2e^{-u/2},\qquad C_*=L^2e^{-3u/4},\qquad
 Y=Le^{-u/4},\qquad Z=\exp(T^4).
$$
We first choose constants for Lemma 2 and the pairing count, then take $a$ sufficiently small, and finally $A$ sufficiently large depending on these constants. We may insist on $T\ge H^{10}$. Uniformly, $T=L^{o(1)}$, $\log T\le a\sqrt u$, $\log Z=T^4$, $Z\gg L^k$ for every fixed $k$, $R=o(C)$, and $C\ge L^{3/2}$. For the very last site test one more move, as in §6.4 of the proof.

**Distances and opportunities.** The charged post-exit segment spends at most $(T+2)C$ including the overshoot and extra test. For any $b\ge C$, a step with $p>b$ has $d(p)\ge C-1$, so the number of such opportunities, including the window exit and a possible final miss, is $\le T+O(1)$, using $T/C=o(1)$. For $p\le b$ one has $d(p)\le (b+1)\ell(p)/C$. Consequently the total distance from steps $\le b$ is at most
$$
 R+(b+1)+(T+2)(b+1)\le 4Tb.
$$
The whole displacement is at most $\Delta'=R+(T+4)(Z+2)$. There may now be very many physical moves. Every use of (2)–(3) counts only opportunities above $b$, and uses $\log(10\Delta')\ll T^4$. A bounded change to the number of opportunities changes only absolute constants. The number of possible word lengths remains $O(T)$.

**Short runs and free indices.** In §§3–4 of the proof use the first gate before exceeding a local charge allowance $(T+3)C$, or stop when this allowance would be exceeded. This partial gate map includes all gates needed after a large move, regardless of earlier elapsed charge. Only $O(T)$ opportunities above $C$ can occur. All the estimates at free indices hold with absolute constants since $\log C/\log B\ge 3/4$. In particular $\gamma$ can be fixed smaller than $1/4$ and $\sum_{C<p\le B}3/p=O(1)$. With $K_0=\lceil A_0\log T\rceil$ and $F=T^{A_1}$ choose $a$ small enough that
$$
(K_0+1)\log F\le u/4=\log(C_*/C).
$$
In the empty-band argument the possible low displacements before a second hit are $O(Tg)$ by the distance bound above, still multiples of 6. The largest integer tested for divisibility is $O(TB)$. The union bound is unchanged in order, since $\log(10TB)=O(H)\le O(T)$, absorbed by taking $A_1$ large enough before fixing $a$. The exceptional probability in Lemma 2 is again $O(T^{-100})$.

**Gate preimages.** A second moment is insufficient for the new choice of $C_*$. Take instead
$$
r_0=\lceil 32 H/u\rceil,\qquad D_*=L^2 e^{-5u/8}.
$$
Use $r_0$ words in the proof of (4). For any chosen target gate $y$, the possible starts per fixed word number $O(TC_*)$ by the distance bound. For fixed starts and words the sites of the tests are determined by the field through $C_*$, also with the charge truncation. Paying once per distinct positive prime and partitioning the at most $r_0K_0$ positions into equal letters gives
$$
\mathbb E D(y)^{r_0}
 \le (c_2TC_*)^{r_0}(K_0+1)^{r_0}
      (c_2(r_0 K_0+1))^{r_0K_0}.
$$
This is a direct count using independence of the prime coordinates of the ideal model. It invokes no sieve with growing dimension. The logarithm of the right side after removing $C_*^{r_0}$ is
$$
O\left(\frac H{\sqrt u}\log(2H)\right)\le H/2
$$
when $A$ is large enough. Therefore the average fraction of starts mapped to gates of multiplicity exceeding $D_*$ is at most
$$
\frac{\mathbb E D(y)^{r_0}}{D_*^{r_0-1}}
 \le D_*\exp(H/2-r_0 u/8)\le \exp(-3H/2).
$$
Together with the free-index exceptions this gives Lemma 3 with new cap $D_*$. The power moment is used for the preimage count *only*. In particular there is no loss of $r_0$ in the CRT conductor on the physical interval.

**Single-trajectory repeats.** The proof of (5) uses only the total low displacement and still gives $O(T^4)$ for the arrival density. At a given landing $y$ the subsequent list of large labels and small field determine the later gate (if reachable), by running from $y$ with the full local allowance. A smaller actual allowance can only discard this gate. Replace $B^{2/5}$ in Lemma 4 by $D_*$. Since $D_*/B=e^{-u/8}=o(T^{-k})$ for every fixed $k$, the same $O(T^{-40})$ bound holds. The first-label band and the miss calculation at a conditioned mark cost $O(\log T/H)+O(T H^2/(\log Z)^2)=O(H^{-1/2})$, as before.

**Pairs.** Use endpoints at distance $<C$ in place of $<P$. If a close pair exists, minimize the sum of the two step indices among close pairs. No decision site before those endpoints can be common, since it would give a pair of distance zero with smaller index sum. In (7)–(8) replace $P$ by $C\le b$. In the threshold argument use $m_0=\lceil\log_2(3T)\rceil+2$ and take $a$ sufficiently small that
$$
m_0\log G\le u/4,\qquad b_{m_0}\le L^2 e^{-u/4}.
$$
All dyadic and divisor factors in the pairing count are still bounded by the same powers of $T$. In particular the sum of close-pair probabilities over gaps is now
$$
\ll (1+\log T)\,T^{20}\,L^2 e^{-u/4}.
$$
This retains the polynomial dependence on $T$ rather than absorbing it into $L^{o(1)}$ prematurely.

**CRT accuracy.** Fully expose primes through $Y$ in (10). The number of further scans in both windows and both charged runs is at most
$$
O(1+(R+(T+2)C)/(Y-1))=O(T L e^{-3u/4}),
$$
since a successful label $>Y$ costs at least $Y-1$ in distance in the window or in charge afterwards. Choose even Bonferroni order $r=2\lceil L e^{-u/2}/2\rceil$. The ratio of $r$ to the negative intensity is $\gg e^{u/4}/(TH)\to\infty$. The logarithm of the number of transcripts per exposed class is $O(T^5 L e^{-3u/4})=o(r)$, and the logarithm of the rounding multiplier is
$$
O(Y+(M+r)\log(2Z+2M+4))=o(L).
$$
Thus (10) still holds, since $r\ge L^{3/4}$, the summed Bonferroni tail is $\le e^{-L^{0.35}}$, and the independent upper sieve at primes above $Z$ is unchanged. In this calculation the implicit constants are fixed and the convergence is uniform for $A(\log H)^2\le u\le H/2$.

The marked pair count relative to $X/L^2$ is now
$$
\ll (1+\log T) T^{36} e^{-u/4}+o(H^{-1/2})=o(H^{-1/2}).
$$
Here the last error comes from the rounding and exponential errors in (10). The single-origin cost is as in (11). The same cut averaging proves Proposition 2. $\square$

## 3. Limit of this strengthening

Taking the separation close to $L^2$ does not turn charged distance into a count of actual vertices. The factor $T e^{-s_0}$ in the occupied length still tends to zero. Moreover the proof itself shows completion of the charged time with no true stop. The result rules out early close encounters on the specified cohort. It supplies no uniform collision bound after this time.
