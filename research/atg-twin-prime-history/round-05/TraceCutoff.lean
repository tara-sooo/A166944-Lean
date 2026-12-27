import CyclicJets

/-! Sharp trace cutoff. The Newton recursion and the arithmetic evaluation
    of the two polynomials are explicit inputs. -/
namespace ATG.TraceCutoff

open ATG.CyclicJets

def atOne (g : Nat → Rat) (d : Nat) : Rat :=
  ((List.range (d+1)).map g).sum

theorem recover {g f t s : Nat → Rat} (a : Newton g t) (b : Newton f s)
    {d : Nat} (h : ∀ j, 0 < j → j ≤ d → t j = s j) :
    ∀ j, j ≤ d → g j = f j := by
  intro j
  induction j using Nat.strongRecOn with
  | ind j ih =>
    intro hj
    by_cases hz : j = 0
    · subst j
      exact a.1.trans b.1.symm
    have hp : 0 < j := by omega
    have he := first_difference a b j hp (fun i hi => ih i hi (by omega))
    rw [h j hp hj] at he
    have hn : (j : Rat) ≠ 0 := by simp; omega
    grind

theorem physical {g f t s : Nat → Rat} (a : Newton g t) (b : Newton f s)
    {d : Nat} (h : ∀ j, 0 < j → j ≤ d → t j = s j) :
    atOne g d = atOne f d := by
  unfold atOne
  have hm : (List.range (d+1)).map g = (List.range (d+1)).map f := by
    apply List.map_congr_left
    intro i hi
    exact recover a b h i (by have := List.mem_range.mp hi; omega)
  rw [hm]

/-- For two distinct nonterminal primes the first root does not divide
    the second root times the first envelope. -/
theorem separates {g f t s : Nat → Rat} (a : Newton g t) (b : Newton f s)
    {d p q M N : Nat}
    (hp : atOne g d * (M : Rat) = p) (hq : atOne f d * (N : Rat) = q)
    (hne : ¬ p ∣ q*M) :
    ∃ j, 0 < j ∧ j ≤ d ∧ t j ≠ s j := by
  classical
  by_cases ex : ∃ j, 0 < j ∧ j ≤ d ∧ t j ≠ s j
  · exact ex
  have h : ∀ j, 0 < j → j ≤ d → t j = s j := by
    intro j hj hd
    by_cases he : t j = s j
    · exact he
    · exact False.elim (ex ⟨j,hj,hd,he⟩)
  rw [physical a b h] at hp
  have he : ((q*M : Nat) : Rat) = ((p*N : Nat) : Rat) := by
    simp
    grind
  have inject : ∀ x y : Nat, (x : Rat) = (y : Rat) → x = y := by simp
  have hn : q*M = p*N := inject _ _ he
  exact False.elim (hne ⟨N,hn⟩)

theorem last_gap {g f t s : Nat → Rat} (a : Newton g t) (b : Newton f s)
    {d : Nat} (hd : 0 < d) (h : ∀ j, j < d → g j = f j) (hne : g d ≠ f d) :
    (∀ j, 0 < j → j < d → t j = s j) ∧ t d ≠ s d := by
  constructor
  · intro j hj hjd
    exact trace_congr a b (m := j) (fun i hi => h i (by omega)) j hj (by omega)
  · have he := first_difference a b d hd h
    have hn : (d : Rat) ≠ 0 := by simp; omega
    grind

#print axioms recover
#print axioms physical
#print axioms separates
#print axioms last_gap

end ATG.TraceCutoff
