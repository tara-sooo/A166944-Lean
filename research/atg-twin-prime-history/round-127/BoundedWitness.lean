import Std

namespace R127

-- A logical kernel only. PA syntax, PA-provability, the PA soundness
-- hypotheses and the external machines' global correctness are NOT axioms here.
def LeastCert (ok : Nat → Prop) (k : Nat) : Prop :=
  ok k ∧ ∀ j, j < k → ¬ok j

theorem leastCertUnique {ok : Nat → Prop} {k j : Nat}
    (h : LeastCert ok k) (h' : LeastCert ok j) : k = j := by
  by_cases a : k < j
  · exact False.elim (h'.2 k a h.1)
  · by_cases b : j < k
    · exact False.elim (h.2 j b h'.1)
    · omega

def Selector (ok out : Nat → Prop) : Prop :=
  ∀ j, LeastCert ok j → out j

theorem selectorAtFirst {ok out : Nat → Prop} {k : Nat} (h : LeastCert ok k) :
    Selector ok out ↔ out k := by
  constructor
  · intro a; exact a k h
  · intro a j hj
    have e : k = j := leastCertUnique h hj
    exact e ▸ a

theorem selectorWithoutCert {ok out : Nat → Prop} (h : ∀ j, ¬ok j) :
    Selector ok out := by
  intro j hj
  exact False.elim (h j hj.1)

def BoundedTest (rel graph : Nat → Nat → Prop) : Prop :=
  ∀ n t, graph n t → ∃ k, k ≤ t ∧ rel n k

theorem totalBoundYieldsWitness {rel graph : Nat → Nat → Prop}
    (total : ∀ n, ∃ t, graph n t) (h : BoundedTest rel graph) :
    ∀ n, ∃ k, rel n k := by
  intro n
  obtain ⟨t, ht⟩ := total n
  obtain ⟨k, _, hk⟩ := h n t ht
  exact ⟨k, hk⟩

def step (n : Nat) := if n % 2 = 0 then n/2 else 3*n+1
def hit : Nat → Nat → Bool
  | 0, n => n == 1
  | k+1, n => n == 1 || hit k (step n)
def trialPrime (p : Nat) : Bool :=
  2 ≤ p && (List.range (p-2)).all (fun i => p % (i+2) != 0)
def twinBefore (n t : Nat) : Bool :=
  (List.range (t+1)).any fun p => decide (n < p) && trialPrime p && trialPrime (p+2)
theorem concreteHit : hit 16 7 = true ∧ hit 15 7 = false := by decide
theorem concreteTwin : twinBefore 10 11 = true ∧ twinBefore 13 16 = false := by decide

#print axioms leastCertUnique
#print axioms selectorAtFirst
#print axioms selectorWithoutCert
#print axioms totalBoundYieldsWitness
#print axioms concreteHit
#print axioms concreteTwin
end R127
