# Primary-post check and an independent general Pi1-collapse selector

**Status.** Corrected target post transcript located; its actual Q construction is not present in the retrieved sources. The following mathematical constructions are independent proofs, NOT a reconstruction of that conversation or proof of Collatz or the twin-prime conjecture. In particular the R125/126 finite-deadline probability results are irrelevant to this formal statement.

## 1. Source and version (corrected after the user's screenshot identification)

The target is **the later** post of Mira (@_Mira___Mira_), 2026-12-30 06:31 UTC (15:31 JST):
- Original URL: https://x.com/_Mira___Mira_/status/2138160911881998780 (direct X retrieval unavailable in this check).
- Public transcript actually retrieved: https://teapawt.net/_Mira___Mira_/status/2138160911881998780 (retrieved 2026-12-30). The profile https://teapawt.net/_Mira___Mira_ listed the target post and linked to this particular status. The transcript agrees with the user's supplied screenshot. The author asserts existence of an explicit Pi1 sentence Q such that existence of any PA-provably equivalent Pi1 sentence for Collatz is equivalent to PA proving Collatz iff Q. The author expressly distinguishes this from having proved Collatz is Pi1.

An earlier, separate, publicly retrieved post https://teapawt.org/_Mira___Mira_/status/2137990842933796864 (2026-12-29 19:15 UTC) mentioned a list of particular candidate statements and had a reply identifying the origin of that earlier quote as the author's OpenAI dot. That earlier post was initially matched during source search but is NOT the target. Its reply cannot establish the provenance of the later, single-Q construction without further evidence.

The retrieved later post has no visible formula for Q, linked manuscript, or attachment link. There is no basis to assert how its Q was constructed. The public repository Mira-Cult/math, fixed ref 89f4586ef7cf0f5344873c0003e34a525d3dca6c, has navigation at notes/number-theory/collatz/README.md, blob 6c30f89e57204444b843792be0ab2bfb7dd4cb0b, but this navigation has no such Pi1 result. Its linked cycle detector, totality evaluator and beeper formulations have distinct quantifier structures. No independent compilation of those sources was attempted here. The social post is not a paper or formal proof.

For background, the historical question at https://math.stackexchange.com/questions/100218/is-the-collatz-conjecture-in-sigma-1-pi-1/177031 distinguishes equivalence in the standard model (trivial for any sentence, after fixing its truth value) from provable equivalence over PA or another specified base. The ordinary positive-integer Collatz statement is naturally Pi2; there is no known inference from finite orbit-clock checks to membership of its PA provable equivalence class in Pi1.

## 2. Uniform explicit Pi1 selector for every arithmetic sentence

Let T be PA, or any recursively axiomatizable classical arithmetic extending enough arithmetic to verify individual finite computations and the syntactic manipulations below. For recursively enumerable axioms, encode enumeration certificates in the proof relation. Fix a universal effective enumeration of programs and a finite-computation predicate Halt(e,s) saying that the e-th program has halted on empty input by stage s. Let theta_e denote the Pi1 sentence "for every s, not Halt(e,s)". For PA this enumerates representatives of all Pi1 classes modulo provable equivalence: compile a search for a counterexample to the bounded matrix of a given Pi1 sentence, and use the elementary simulation equivalence.

For a fixed arithmetic sentence C, define the decidable finite certificate predicate R_C(w): w encodes the pair (e,p), where p is a formal T-proof of C iff theta_e. Codes can be paired by any fixed elementary pairing function (ill-formed w returns false). Define the program M_C:
1. search w in increasing order until R_C(w) holds;
2. run the machine e decoded from this first w; halt iff it halts.

Set Q_C = theta_{index(M_C)}, a literal Pi1 sentence effectively obtained from the syntax of T and C. Equivalently, with arithmetic primitive-recursive predicates represented by their finite computations, it says

  forall w,s [(R_C(w) and forall v<w not R_C(v)) -> not Halt(e(w),s)].

Use the machine no-halting definition for the literal Pi1 form to avoid any accidental unbounded quantifiers when coding primitive-recursive predicates in the bare arithmetic language.

**Theorem.** The following two metatheoretic statements are equivalent:

(i) There exists a Pi1 sentence phi with T proving C iff phi.

(ii) T proves C iff Q_C.

Proof: (ii) implies (i). If (i), use the simulation normal form to obtain an actual standard certificate w. Let w0 be the least such standard certificate. The finitely many computations R_C(v), v<=w0, are verified by T, so T proves that M_C's fixed initial search reaches exactly w0 and then simulates its decoded e0. Thus T proves Q_C iff theta_e0. The actual proof certificate w0 supplies T proving C iff theta_e0. Compose. No uniform soundness reflection principle T ⊢ Pr_T(phi)→phi is used; no need to prove inside T that a suitable certificate exists *without having found one*. End proof.

The construction works for *every arithmetic sentence*, not just Pi2 sentences or Collatz. When (i) fails, the first search never finds a standard certificate, and Q_C is standard-model true. This does not prove Q_C in T, does not prove C iff Q_C in T, and does not establish C. The displayed equivalence is metatheoretic, not a new object-theoretic biconditional about a formalized existential proof search.

## 3. General classification cannot be algorithmically decided

For T=PA in the usual sound standard arithmetic metatheory, the set of codes of sentences satisfying (i) is recursively enumerable and is many-one complete for recursively enumerable sets. Its r.e. property follows directly from finite certificate enumeration. For a machine e, form the Sigma1 sentence S_e = (e halts on empty input) or not Con(PA), where Con(PA) is the standard no-proof-of-contradiction statement.

If e halts, PA proves S_e and S_e has the Pi1 equivalent 0=0. If e never halts, S_e is false in the standard model (using consistency of PA). Suppose PA proves S_e iff a Pi1 sentence phi. Soundness gives that phi is false in the standard model. Its negation is a true Sigma1 sentence, hence provable in PA by finite witness verification. Consequently PA proves not S_e and hence Con(PA), contradicting the second incompleteness theorem for consistent PA. This gives the reduction. Rewriting a Sigma1 sentence with a dummy leading universal quantifier gives the same hardness restricted to syntactic Pi2 sentences.

The soundness assumption in this argument is explicit; no internal PA proof of its own soundness or consistency is claimed. The standard metatheorem does not show an undecidability result for the single specified Collatz sentence, nor for the single twin-prime sentence.

## 4. What an arithmetically natural criterion would need

Let C have form forall x exists s R(x,s), with R decidable and suitably represented in PA, e.g. finite witnessed Collatz descent. A useful sufficient condition for Pi1-equivalence is a fixed program f whose totality PA proves and for which PA proves C implies forall x exists s<=f(x) R(x,s). The latter bounded-check assertion can be written Pi1 using the finite traces of f; under its PA-proved totality it implies C.

Conversely, if PA proves C equivalent to the Pi1 sentence forall u not Bad(u), with decidable Bad, PA proves forall x exists t [(exists s<=t R(x,s)) or (exists u<=t Bad(u))]. The first-witness search for t is therefore PA-provably total. Calling it f, C implies no Bad witness, so PA proves C implies forall x exists s<=f(x) R(x,s). This is a precise witness-growth criterion, not a promised computable bound inferred from C's standard truth. For the ordinary Collatz statement the decisive unknown remains an unconditional or conditionally provable growth control of this strength. A probability-tail bound with finitely or sparsely exceptional starts is not such a bound.

For twin-prime infinitude one may use the analogous primitive-recursively decidable R(x,s) recording a twin prime between x and s. The uniform selector and witness-growth criterion apply with no additional information about prime supply. No implication between the two conjectures follows.


## 5. An independent model-theoretic characterization

For any first-order arithmetic theory T in a fixed arithmetic language and any sentence C, C has a Pi1 equivalent over T if and only if it is downward preserved under Delta0-elementary embeddings of T-models. Explicitly, if M and N are T-models and there is an embedding of M into N preserving every bounded formula with parameters, then N satisfying C must imply M satisfies C.

The forward direction follows from the definition of Pi1 and preservation of bounded matrices. For the reverse direction let S consist of every Pi1 consequence of T together with C (that is, every Pi1 formula psi with T+C proving psi). Let M be any model of T+S. Add constants for all elements of M and its complete bounded-formula diagram to T+C. This enlarged theory is finitely satisfiable: if a finite conjunction of bounded diagram formulas were inconsistent with T+C, the universal closure of its negation would be a Pi1 consequence of T+C. It would belong to S, contradicting its actual witnesses in M. Compactness gives a model N of T+C into which M Delta0-elementarily embeds via those constants. The preservation assumption now forces M to satisfy C. Thus T+S entails C, and compactness yields a finite subset S0 whose conjunction, again Pi1, implies C over T. The reverse implication holds by definition of S0. This proof also covers inconsistent theories, allowing the empty conjunction as a tautology.

Consequently, failure of Pi1-equivalence is precisely existence of T-models M,N with such an embedding, M satisfying not C and N satisfying C. For a Pi2 sentence forall x exists s R(x,s) with bounded R, this means a counterexample x in M has no witness in M but acquires one in N. A Delta0-elementary embedding need not be an end-extension; neither model is forced to be the standard natural numbers. The statement does not construct such a pair for Collatz or twin primes and must not be confused with our finite-probability controls on actual integer orbits.
