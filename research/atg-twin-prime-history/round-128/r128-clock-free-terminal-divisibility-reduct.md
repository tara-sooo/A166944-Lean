# Clock-free eventual repair versus terminal divisibility: direct coding and a sharper finite-information barrier

This note keeps the standard natural-number structures of R125, fixed commit 1a61a5e4609dcaed0b8e5f607cd98b8a0ab695d4. It neither assumes ordinary Collatz nor supplies a single new twin pair. The constructions below use no variable-time predicate, prime oracle or assumed multiplication. One reverse implication expressly uses the paper result [D] previously checked in R125; it is not new Lean verification. The substantive new direction is a direct finite-history reading in the terminal-divisibility reduct, and an automatic-presentation obstruction beyond the old finite-clock Presburger argument.

## 1. Two literal structures and the possible outcomes

Let \(\mathbb N\) include 0, and \(B(n)\) mean that the usual Collatz trajectory from positive \(n\) eventually enters 1; \(B(0)=0\). The shortcut map may equivalently be used:
\[
 T(2n)=n,\qquad T(2n+1)=3n+2 .
\]
On the positive naturals \(B(n)=B(Tn)\). Write \({\sf C}\) for the assertion that \(B(n)=1\) for all \(n>0\).

On the ATG side take exactly the R125 additive **reduct**, not the prime-domain graph. Write \(\mathcal L\) for the genuine lower twin primes \(t>3,\ t\equiv5\bmod6,\ t,t+2\) prime. The binary predicate read from the direct terminal-incidence relation in R125 is
\[
                   V(n,t)=[t\in\mathcal L\ \land\ t\mid n].
\]
In particular \(V(0,t)\) recognizes its labels. Only this reduct is named here; the ambient prime predicate and the unclocked ATG reachability relation are not supplied. Write \({\sf I}\) for infinitude of \(\mathcal L\). We work with the actual two structures \((\mathbb N,+,B)\), \((\mathbb N,+,V)\), with order and natural numeral constants definable as usual from addition.

## 2. Direct clock-free reading of an eventual Collatz history

In the \(V\)-structure define the relation
\[
 \operatorname{Res}(c,t,r):\quad r<t\ \land\
        \exists q\, (c=q+r\ \land\ V(q,t)).
\]
For every labeled \(t\) this is the actual unique remainder of \(c\) modulo \(t\). This formula does not presuppose general divisibility or multiplication. Define consecutive labels in an interval by \(V(0,t),V(0,t')\), \(t<t'\), and the absence of a labeled \(s\) strictly between them.

There is the following single first-order formula \(\Psi(n)\) in \(+,V\). Require \(n>0\). Existentially choose labels \(a\le b\) and a code \(c\) such that:
* \(\operatorname{Res}(c,a,n)\) and \(\operatorname{Res}(c,b,1)\);
* the remainder at every label between \(a\) and \(b\) is positive;
* at every two consecutive labels \(t,t'\) in that interval, their remainders \(r,r'\) satisfy the additive step condition
\[
   r=2k,\quad r'=k
   \qquad\text{or}\qquad r=2k+1,\quad r'=3k+2
\]
for some natural \(k\).

These are ordinary first-order clauses using addition; for example \(3k\) means \(k+k+k\). There is no time variable, maximum-start predicate, or predicate for primes besides the already named \(V\). The code is an ordinary number, and the consecutive-label condition is a first-order condition on the existing labels. We assert
\[
 \Psi(n)\ \Longrightarrow\ B(n)=1\quad\text{unconditionally};\qquad
 {\sf I}\ \Longrightarrow\ \bigl(\Psi(n)\longleftrightarrow B(n)=1\bigr)
                  \quad\text{for all }n .                    \tag{1}
\]
For the first implication, in the **standard** naturals the bounded label interval is a finite ordered list. The checked remainders are an actual consecutive trajectory, from \(n\) to 1. This is a semantic finite list argument, not an induction assumption about Collatz itself. For the converse under \({\sf I}\), a true \(B(n)\) has some finite actual trajectory \(n_0=n,\ldots,n_j=1\) under \(T\). Choose \(j+1\) consecutive labels all greater than the finitely many \(n_i\). Distinct genuine lower twin labels are coprime. The ordinary CRT gives a number with these remainders at the chosen labels. Thus the actual history satisfies the formula. CRT uses only the given labels; it generates no new one.

This proof generalizes verbatim to any fixed Presburger-definable transition relation on finitely many coordinates, by using one remainder code per coordinate and testing the successive states. In particular it is not the earlier multiplication-from-deadline proof. It identifies exactly where the finite or infinite supply of independent labels enters the direct arithmetic reading of a history.

**A could-fail instance.** If the label palette is finite, with maximum \(M\) (or empty), formula \(\Psi\) need not be exact even when \({\sf C}\) holds. Every \(2^j>M\) actually reaches 1, yet no first label can store this starting value as a remainder. This is an actual failure of this particular witness scheme under the stipulated finite-palette alternative, not a claim of a nonterminating Collatz input. There is no way to obtain an unconditional exact oracle by simply treating the witnessed finite histories as all histories.

## 3. A self-contained standard-domain necessity

We use two elementary facts, not the paper [D].

First, any eventually periodic exact Collatz invariant on positive integers is constant. Indeed let \(f\) be its eventual labeling on residues modulo a period \(q\). The exact relation \(B(2n)=B(n)\) gives \(f(2r)=f(r)\) on all residues by using sufficiently large representatives. If \(q\) is even, \(r\) and \(r+q/2\) have identical doubles, so the period can be halved. After eliminating all factors 2 the period is odd. For any residue choose a sufficiently large odd representative \(n\). The shortcut odd step and the doubling equality give \(f(r)=f(3r+1)\). If 3 divides \(q\), this implies period \(q/3\); repeat to get \((q,6)=1\). On that period,
\[
 f(6r+1)=f(r)=f(6r+2).
\]
Since multiplication by the fixed integer 6 is a permutation of the residues, all adjacent residues have the same value. The equality under doubling now brings this same value back to every positive integer, including 1. This proves the assertion for \(B\).

Second, the reduct \(V\) is Presburger-definable exactly when \(\mathcal L\) is finite. Finitely many labels give a finite union of fixed congruences with numeral constants. For the other direction, a Presburger formula in \(n,t\) after quantifier elimination has, on every fixed-\(t\) fiber as \(n\to\infty\), an eventual period dividing a common fixed positive integer \(Q\). Indeed the linear comparisons eventually stabilize on each fiber, and every congruence uses a fixed modulus; take their common multiple. On a labeled fiber \(V(n,t)\), the eventual period \(Q\) must be divisible by \(t\), by comparing a sufficiently large multiple of \(t\) with its translate by \(Q\). Infinitely many distinct prime labels cannot divide one fixed positive integer.

In particular, if \(\neg{\sf I}\) and \(\neg{\sf C}\), the unary standard \(B\) is not first-order definable in \(+,V\), even with fixed natural parameters. For a finite palette the entire reduct is Presburger-definable and every unary definable set is eventually periodic. Contradiction to the first fact. Conversely (1) supplies definability if \({\sf I}\), and the trivial positive-domain formula supplies it if \({\sf C}\). Thus
\[
 B\text{ is definable on the original }\mathbb N\text{ in }+,V
       \quad\Longleftrightarrow\quad {\sf C}\ \lor\ {\sf I}.   \tag{2}
\]
This equivalence is unconditional, with conditional sufficiency handled by the actual formula (1). If desired one formula for the two favorable cases branches on the first-order sentence that labels are unbounded: use \(\Psi\) when they are unbounded, and \(n>0\) otherwise. It fails in the remaining case necessarily, by the impossibility just proved.

For the other direction, when \({\sf C}\) and \({\sf I}\) hold, \(V\) cannot be defined in \(+,B\), because then \(+,B\) is just the additive language with a trivial unary predicate. If \(\neg{\sf I}\), the finite-list Presburger formula works there, without asserting a uniform method to find that list. If \(\neg{\sf C}\), use the paper [D] from R125 sources.md: any nonconstant exact Collatz invariant in the standard natural numbers defines multiplication from addition and that predicate. Consequently \(V\) is definable by the ordinary arithmetic test for a genuine twin-lower label and divisibility. This last direction uses the published mathematical implication of [D], as earlier R125; multiplication is thus **derived** under a specified alternative, not assumed as a symbol or oracle. It is not an independent formal proof of [D] in this note. With that external input,
\[
 V\text{ is definable on the original }\mathbb N\text{ in }+,B
       \quad\Longleftrightarrow\quad \neg{\sf C}\ \lor\ \neg{\sf I}. \tag{3}
\]
In particular mutual first-order definability in the original domains holds precisely when \({\sf C}\longleftrightarrow\neg{\sf I}\). This is the *opposite* alignment to the usual expectation that both conjectures are true. Such a semantic common-theory dichotomy does not establish any direction between the conjectures themselves. An unconditional standard definability claim in one direction would require the corresponding logical disjunction in (2) or (3); these are not supplied by finite trajectory repair.

## 4. Beyond the fixed-clock barrier: arbitrary binary-automatic observations

The finite affine clock tests of R105/R125 are Presburger on their supplied integer inputs. A richer possible observation language already contains the set of powers of 2 and bit tests indexed by the **value** of a binary place. Such predicates, together with addition, are binary-automatic: on synchronized padded binary representations their relations are recognized by finite automata. The same can hold for further exact finite-state observations. Working with any collection of such automatic predicates, a particular first-order formula uses only finitely many of them. Products, projection and complement of their automata show that each formula defines an automatic relation, and the first-order theory of the finite automatic reduct is decidable. This is more general than Presburger; in particular one should not identify it with NIP (bit tests can shatter arbitrarily many distinct binary places).

There is no infinite binary-regular set consisting solely of primes. To see this, take a sufficiently long accepted canonical prime numeral \(xyz\) in a finite automaton, choose a nonempty pumpable loop \(y\), and call its original odd prime value \(p\). On residues modulo \(p\), appending \(y\) acts by the bijection \(s\mapsto 2^{|y|}s+\operatorname{val}(y)\). The initial residue after \(x\) returns after some positive finite number of iterations. Thus for arbitrarily large repetition counts in the corresponding periodic class the pumped numeral \(xy^jz\) is congruent to the original prime modulo \(p\). They stay canonical and accepted, and are strictly larger than \(p\), hence composite. This contradiction proves the assertion, independent of whether the full prime set is an automatic language. The finite number of exceptional even primes does not matter; our labels are all odd.

Consequently if \({\sf I}\), no standard-domain first-order expansion by such automatic observations alone can define even the **unary** label set \(V(0,t)\), let alone \(V\). This is an unconditional implication, requiring no asymptotic prime distribution, no extra arithmetic oracle and no multiplication assumption. It applies to automatic observations of arbitrarily many binary scales, not just finitely many fixed affine trajectory clocks.

There is also a representation-independent obstruction. If \({\sf I}\), the CRT-list construction in R125 can be derived directly: to validate \(z=xy\) use two remainder codes over consecutive labels greater than all inputs and the desired end values. Start their residues at \((0,0)\), end at \((y,z)\), and check at consecutive labels the additive increments \((1,x)\). A valid finite list has exactly \(y\) increments and hence \(z=xy\). Conversely the correct list has CRT witnesses by infinitude of labels. This derives multiplication **from** the reduct, rather than assuming it. Its full first-order theory is therefore undecidable in this case. An ordinary first-order interpretation (even on a different definable domain or quotient, with fixed parameters) of this whole structure in a finite automatic reduct would make that theory decidable by the effective translation of sentences. It is impossible. The argument also covers an infinite family of automatic observations, since a fixed interpretation uses only finitely many.

Finally, under the R125 [D] paper input the nonconstant eventual predicate \(B\) itself is not binary-automatic, without using multiplication. The reason is the common-power-of-two-spaced shattering statement in R125 sources.md from [D] Part II: for every \(k\), for one common \(2^A\), translates \(B(z+2^A i)\), \(0\le i<k\), realize all \(2^k\) binary patterns if \(B\) is a nonconstant exact invariant. A deterministic finite-output automaton with \(s\) states cannot do this. Here is a direct count. Read padded binary words from the most significant end. Split the argument \(z=2^A q+r\), \(0\le r<2^A\). The fixed low suffix defines one of at most \(2^s\) maps from the state after reading a high prefix to a Boolean output. As \(i\) varies, the high prefix is \(q+i\). The state sequence on consecutive integers itself has at most \(2ks^2\) distinct blocks of length \(k\): choose \(2^j\ge k\) minimal, then a block crosses at most two consecutive dyadic blocks of length \(2^j\); it is specified by an offset \(<2^j<2k\) and the two states entering the blocks. Padding can be made leading-zero insensitive; it changes only a finite harmless state convention. Thus the total number of patterns along **all** such fixed-power step translates, even allowing varying \(A\), is at most \(2^{s+1}ks^2\), contrary to the shattering claim for large \(k\). This uses the actual common spacing specified in [D] as checked in R125; arbitrary distinct offsets without that common-spacing property would not suffice.

This automatic barrier also explains why merely recovering binary digits of their values, or running any finite-state extension of fixed clocks, is not the entire arithmetic bridge. It excludes a whole decidable observation regime. It does not exclude nonautomatic but decidable structures, higher-order interpretations, or analytic estimates on actual prime pairs.

## 5. Research significance and limitation

The direct history formula (1) is a common logical mechanism more precise than a finite affine analogy: an unbounded supply of genuine independent divisibility labels gives coordinatewise finite arithmetic-history storage by CRT. Its limitation is exactly that unbounded supply, not a local repair defect. If supply is finite and there is a nonconstant eventual Collatz basin, the standard additive reduct cannot read it at all. Conversely additive Collatz information would need more than its trivial all-true branch to specify an infinite genuine prime-pair label set. The expected simultaneous truth of both conjectures would therefore preclude mutual standard first-order interpretations of these particular reducts.

None of these definability results imply a new computational procedure for finding primes or factors. Membership in \(V\) is already a computable mathematical relation; first-order interpretation uses unbounded logical quantification, whereas any individual \(B\) membership question need not be algorithmically decidable. A Turing oracle reduction of individual predicates is a different claim. No such new algorithmic claim is made.

For pursuing the twin-prime proof, these results are a rigorous reason to avoid treating a deeper finite-clock similarity, or a common model-theoretic dichotomy, as a source of true signed shift-2 mass. The only current direct route from this joint structural work to the analytic ledger is still an independent arithmetic positivity or relative signed estimate on the genuine common rows, as in R124–127. The common theory may clarify what type of state information cannot carry this comparison; it does not discharge \(R-Q_{AA}\). Neither conjecture follows. The present note is a paper argument, with conditional reliance on [D] in the specified reverse and common-spacing parts; no new Lean formalization is claimed.
