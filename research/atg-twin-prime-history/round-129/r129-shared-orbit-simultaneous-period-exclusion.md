# One true convergent trajectory and one genuine prime witness exclude all insufficient candidate periods in a finite batch

This is a consequence of the R129 genuine-itinerary construction, still in the actual mixed predicate \(S(n)=B(n)\land\exists t\,V(n+1,t)\). It makes simultaneous the exclusion of candidate periods that omit a known true label. It does **not** exclude periods divisible by the complete known palette.

Fix any nonempty finite set \(\mathcal T\) of genuine lower twin labels, \(P=\prod_{t\in\mathcal T}t\). For every integer \(N\ge1\) and every lower height cutoff \(X_0\), the following family of actual witnesses exists:

* positive witnesses, one for every \(t\in\mathcal T\), all situated at distinct times on a **single genuinely convergent positive Collatz trajectory**, all above \(X_0\), and satisfying \(S=1\);
* one common negative witness \(n_-=p-1>X_0\), where \(p\) is a genuine prime and \(p+2\) is certified composite, hence \(S(n_-)=0\);

such that for **every** \(1\le q\le N\) with \(P\nmid q\), some positive witness is congruent to \(n_-\) modulo \(q\). In particular taking \(N=P-1\) simultaneously excludes every proposed eventual period smaller than the product of the given labels. This conclusion applies to one batch of actual witnesses at arbitrarily late heights, not just separate CRT constructions for each candidate. No number greater than the existing labels is asserted to be a new terminal.

## 1. A common target residue for each label

Write
\[
 M=\operatorname{lcm}(1,2,\ldots,N)=2^\alpha3^\beta M_0,\quad
 M_t=\operatorname{lcm}\{1\le q\le N:t\nmid q\},\quad
 Q=\operatorname{lcm}(M_0,P).
\]
The empty prime-to-6 factor of a modulus is allowed to be 1. As all true labels are \(>3\), \(Q\) is coprime to 6. Each \(M_t\) is coprime to its corresponding \(t\), and contains the full \(2^\alpha3^\beta\) factor. In the shifted actual coordinate \(x=n+1\), prescribe a target residue for label \(t\) by
\[
                      x=-1\bmod M_t,\qquad x=0\bmod t.       \tag{1}
\]
The CRT gives its residue modulo \(Q\) (choose any extension to this modulus), and the required residues modulo \(2^\alpha,3^\beta\) are both \(-1\). At an actual convergent visit to this target, \(t\mid x\) certifies \(S(x-1)=1\). We now produce all targets on one actual trajectory, including the small factors 2 and 3 of the candidate moduli; merely using the prime-to-6 permutation argument without this extension would not establish the stated result.

## 2. Real residue itinerary including the 2- and 3-parts

As in the preceding R129 manuscript, \(F(x)=3x/2\) for even \(x\), and \(F(x)=(x+1)/2\) for odd \(x\). Let \(g_0,g_1\) denote these two algebraic residue maps on odd moduli. On \(Q\), both are permutations, and their commutator gives the unit translation \(1/4\). Thus one can steer from any \(Q\)-residue to any desired \(Q\)-residue in at most \(2Q\varphi(Q)\) forward parity symbols, with a strictly positive word for a return to the same residue if needed.

On \(3^\beta\), for \(\beta>0\), a prescribed block of \(\beta\) even symbols sends **every** residue to 0, since \(g_0\) multiplies by \(3/2\). Append \(j=\varphi(3^\beta)-1\) odd symbols. Starting at 0 their result is \(1-2^{-j}\equiv -1\bmod3^\beta\), by Euler's theorem. Call this fixed block the reset; for \(\beta=0\) it is empty. On \(Q\) it is a permutation. Thus, before applying it, steer to the inverse image under the reset of the desired target \(Q\)-residue. This simultaneously achieves the prescribed \(Q\) target and the common \(-1\bmod3^\beta\) at the end of the reset.

At each target also append the unique word of \(\alpha\) parity symbols prescribed by an input congruent to \(-1\bmod2^\alpha\), empty if \(\alpha=0\). This is a constraint on the finite suffix starting at the target date. The bijection between input residue modulo \(2^\alpha\) and length-\(\alpha\) parity word, proved by the odd-leading-coefficient induction in the preceding note, makes it force the desired \(2\)-adic residue at that target. Its effect on the odd-modulus states is a specified word and hence known for the next steering stage.

Start at the desired first \(Q\)-class and at \(-1\bmod3^\beta\); append its \(\alpha\)-symbol suffix. From its resulting \(Q\)-state, use the steering and reset just described for the next target, then append that target's suffix, etc. This yields the required sequence of target dates on one **fixed finite word**, of length bounded, for example, by
\[
 |\mathcal T|\bigl(\alpha+2Q\varphi(Q)+\beta+\varphi(3^\beta)\bigr).
\]
If no reset or suffix is needed between identical \(Q\)-targets, take a positive full translation period so dates remain distinct. The bound includes the last suffix, ensuring the last target's \(2\)-adic constraint. The use of the 3-part reset is essential: on a modulus divisible by 3 the unmodified two generators are not both permutations.

The actual CRT parity-word lift now fixes one residue modulo a power of 2 together with the initial odd-modulus residues \(Q\) and \(3^\beta\). All the desired target congruences hold on this arithmetic progression of actual starts. By the Monks progression theorem already quoted in R128–129, it has arbitrarily large starts which genuinely converge to 1 under the shortcut. The same is true of any tail of that progression. The finite word may be very long, but for fixed choices of \(N,\mathcal T\) it has a fixed finite length \(d\); each subsequent \(F\)-value is at least half its input. Thus initial \(x>2^d(X_0+1)\) ensures every selected \(n=x-1\) is above \(X_0\). This supplies all positive witnesses of (1) along one genuinely convergent orbit. No height bound on its first convergent representative is asserted.

## 3. One common true-prime negative witness

Choose any odd prime \(r\nmid M\), \(r>3\), and use the CRT and Dirichlet for the simultaneous reduced residues
\[
                         p\equiv-1\bmod M,\qquad p\equiv-2\bmod r.
\]
Choose such a genuine prime above \(X_0+1\) and \(r\). Then \(p+2\) is composite, so \(p\notin\mathcal L\). Being prime itself, it has no true lower terminal label divisor. Hence \(S(p-1)=0\) with no need to determine its Collatz outcome.

For a candidate \(q\le N\) missing any actual \(t\in\mathcal T\), by definition \(q\mid M_t\). The positive witness belonging to that \(t\) has \(n=x-1\equiv-2\bmod M_t\), whereas \(n_-=p-1\equiv-2\bmod M\). Thus they are congruent modulo \(q\) and have distinct true \(S\)-values. Since both are above the arbitrary cutoff, every such \(q\) is excluded as an eventual period. The same witnesses serve **all** these candidates together.


The number of known-label positive witnesses is optimal for the indicated certification format when \(N\ge P-1\). For each \(t\in\mathcal T\) consider \(q_t=P/t\le N\). If a positive witness certified by at least one known label \(t'\mid n_++1\) is congruent to the common negative witness modulo \(q_t\), then \(t'\nmid q_t\), since the common negative has no terminal divisor at all. Hence \(t'=t\), and no other known label can divide that positive witness. Distinct \(q_t\)'s therefore require distinct positive witnesses: at least \(|\mathcal T|\). Our construction attains this count, with all positive points on one trajectory. This optimality is only for the defined known-label-positive / common terminal-free-negative certificate type; it does not constrain other proofs or witnesses using a new label or a countercomponent.

## 4. Scope

The witness group uses only \(|\mathcal T|\) selected positive positions of one true trajectory and one additional true prime. Its finite drive has an explicit word bound; the arithmetic-progression moduli may be very large and the first actual convergent representative has no bound provided here. Dirichlet and Monks are each used only where their conclusions apply. In particular the positive trajectory itself is not asserted to pass through prime positions.

When a candidate \(q\) contains every given label, (1) has no label to distinguish that residue and this proof says nothing against it. Even if we realize arbitrarily many finite drives, the finite-palette and ordinary-convergence alternative would remain compatible with period \(P\) for \(S\), as established in the previous R129 note. This is a stronger simultaneous-exclusion theorem using the true already known arithmetic labels, not a derivation of new terminal supply or of the implication between the conjectures. No new Lean verification is claimed; the finite permutation argument and the analytic/existence inputs are paper-level.
