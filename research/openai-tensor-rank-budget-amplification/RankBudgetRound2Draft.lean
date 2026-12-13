import Mathlib.Tactic

/-!
Round 2 draft. No Lean/Lake execution in the research environment.
These elementary interfaces are not the full specialization or Smith theorem.
-/
namespace OpenAITensorRankBudgetRound2

theorem affine_zero_unique {F : Type*} [Field F] {a b x y : F}
    (h : a ≠ 0 ∨ b ≠ 0) (hx : a * x + b = 0) (hy : a * y + b = 0) :
    x = y := by
  have ha : a ≠ 0 := by
    intro hz
    have hb : b = 0 := by simpa [hz] using hx
    rcases h with h' | h'
    · exact h' hz
    · exact h' hb
  have hxy : a * x = a * y := add_right_cancel (hx.trans hy.symm)
  have hz : a * (x - y) = 0 := by rw [mul_sub, hxy, sub_self]
  rcases mul_eq_zero.mp hz with h0 | h0
  · exact (ha h0).elim
  · exact sub_eq_zero.mp h0

theorem sequential_selection (H : ℕ) (P : List ℕ → Prop)
    (h0 : P []) (hstep : ∀ xs, P xs → ∃ z < H, P (xs ++ [z])) :
    ∀ n : ℕ, ∃ xs : List ℕ, xs.length = n ∧ (∀ z ∈ xs, z < H) ∧ P xs := by
  intro n
  induction n with
  | zero => exact ⟨[], rfl, by simp, h0⟩
  | succ n ih =>
    obtain ⟨xs, hlen, hbound, hp⟩ := ih
    obtain ⟨z, hz, hp'⟩ := hstep xs hp
    refine ⟨xs ++ [z], by simp [hlen], ?_, hp'⟩
    intro y hy
    rcases List.mem_append.mp hy with hy | hy
    · exact hbound y hy
    · have he : y = z := by simpa using hy
      simpa [he] using hz

theorem smith_threshold_left (a dk dprev dprev' : ℤ)
    (h : dk - dprev < a) (hm : dprev ≤ dprev') :
    dk - dprev' < a := by omega

theorem smith_threshold_right (a dk dnext dnext' : ℤ)
    (h : a ≤ dnext - dk) (hm : dnext ≤ dnext') :
    a ≤ dnext' - dk := by omega

end OpenAITensorRankBudgetRound2

#print axioms OpenAITensorRankBudgetRound2.affine_zero_unique
#print axioms OpenAITensorRankBudgetRound2.sequential_selection
#print axioms OpenAITensorRankBudgetRound2.smith_threshold_left
#print axioms OpenAITensorRankBudgetRound2.smith_threshold_right
