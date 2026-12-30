# Pi1-collapse decision is hard even on a promise of true Pi2 sentences

Independent strengthening proposed by the independent auditor of the source-check manuscript, then checked by routing. This is a general proof-theoretic obstruction, not a statement that Collatz or twin-prime infinitude has, or lacks, a PA-equivalent Pi1 formulation.

Work in ordinary standard arithmetic metatheory (in particular PA is sound in the natural numbers). Fix a standard PA proof predicate and a uniform partial truth predicate for closed Sigma1 sentences. Define R to be uniform closed-Sigma1 reflection for PA:

    for all p,z:
       if z codes a closed Sigma1 sentence and p is a PA proof of that sentence,
       then the sentence coded by z is true.

Using the Sigma1 partial truth definition, R has a Pi2 presentation. It is true in the standard natural numbers. All syntactic tests and proof transformations below are effective and their elementary correctness is formalizable in PA.

For any machine e, let H_e assert its halting on blank input, a Sigma1 sentence, and form

    S_e := H_e or R.

This has a uniform effective Pi2 presentation: write R as forall x exists y B(x,y) with a bounded matrix after suitable computation coding, and write H_e as exists t A(e,t) similarly. Then forall x exists y,t [B(x,y) or A(e,t)] is PA-equivalent. In particular every S_e is true in the standard model, without any halting promise on e.

If e halts, PA proves H_e and hence S_e. So S_e has the PA-equivalent Pi1 sentence 0=0.

Suppose e does not halt and PA proves S_e iff psi for some Pi1 sentence psi. Standard soundness gives that psi is true (because S_e is true). Let N_e = not H_e, a true Pi1 sentence. The extension of PA by the two stated sentences (recursively axiomatized)

    T := PA + psi + N_e

is then sound, in particular consistent. It proves S_e by the assumed PA equivalence, and proves not H_e by its other added axiom. Thus T proves R.

Formalized deduction for the two specified finite extra axioms gives in PA the implication from the existence of a T proof of contradiction to the existence of a PA proof of not (psi and N_e). The latter sentence is PA-equivalent to a fixed closed Sigma1 sentence, so the formal proof transformation can target that Sigma1 form. Within T, R reflects the existence of this PA proof to its actual assertion. T therefore proves that if T has a proof of contradiction then not (psi and N_e) holds. This contradicts the two axioms of T, so T proves its own standard consistency statement. By Goedel's second incompleteness theorem for the consistent recursively axiomatized T extending PA, this is impossible.

Thus the map e -> S_e, whose outputs are all true Pi2 sentences, satisfies

    e halts  iff  S_e has a PA-provably equivalent Pi1 sentence.

The existence of a Pi1 equivalent is recursively enumerable without any promise, by finite proof search. Even when an algorithm is promised that each input is a true Pi2 sentence, it cannot decide this property on every such input: the displayed map would decide the ordinary halting problem. There is no effective listing of the entire standard truth class asserted here. The point is hardness along an explicit uniformly computable family of guaranteed true Pi2 sentences.

No PA proof of its own soundness has been assumed or produced. The standard truth of R is an external metatheoretic fact. In particular the proof does not decide whether either of the two fixed number-theoretic conjectures falls in the lower effective class.
