import LiftForms

/-! Finite algebra at the third split. The last cofactor can be one. -/
namespace ATG.FourForms

open ATG.LiftForms

def top (a b c v s u : Int) : Form :=
  ⟨a*b*c, 2*(a*(b*v+s)+u)⟩

theorem composition (a b c v s u w : Int) :
    value (top a b c v s u) w = a * value (parent b c v s) w + 2*u := by
  unfold value top parent
  grind

theorem offset {a z u : Int} (ha : 5 ≤ a) (hz : z ≠ 0) (hu : Sign u) :
    a*z+u ≠ 0 := by
  have h : a*z ≤ -5 ∨ 5 ≤ a*z := by
    rcases (show z ≤ -1 ∨ 1 ≤ z by omega) with h|h
    · have := Int.mul_le_mul_of_nonneg_left h (show 0 ≤ a by omega)
      left
      omega
    · have := Int.mul_le_mul_of_nonneg_left h (show 0 ≤ a by omega)
      right
      omega
  rcases hu with rfl|rfl <;> omega

theorem four_distinct {a b c v s u : Int} (ha : 5 ≤ a) (hb : 5 ≤ b) (hc : 0 < c)
    (hv : Sign v) (hs : Sign s) (hu : Sign u) :
    det seed (child c v) ≠ 0 ∧
    det seed (parent b c v s) ≠ 0 ∧
    det seed (top a b c v s u) ≠ 0 ∧
    det (child c v) (parent b c v s) ≠ 0 ∧
    det (child c v) (top a b c v s u) ≠ 0 ∧
    det (parent b c v s) (top a b c v s u) ≠ 0 := by
  obtain ⟨h₁,h₂,h₃⟩ := distinct_at_one_multiplier hb hc hv hs
  have hv' : v ≠ 0 := by rcases hv with rfl|rfl <;> decide
  have hs' : s ≠ 0 := by rcases hs with rfl|rfl <;> decide
  have hu' : u ≠ 0 := by rcases hu with rfl|rfl <;> decide
  have h₄ := offset ha (offset hb hv' hs) hu
  have h₅ := offset ha hs' hu
  refine ⟨h₁,h₂,?_,h₃,?_,?_⟩
  · have h : det seed (top a b c v s u) = 2*(a*(b*v+s)+u) := by
      unfold det seed top
      grind
    rw [h]
    exact Int.mul_ne_zero (by decide) h₄
  · have h : det (child c v) (top a b c v s u) = 2*c*(a*s+u) := by
      unfold det child top
      grind
    rw [h]
    exact Int.mul_ne_zero (Int.mul_ne_zero (by decide) (by omega)) h₅
  · have h : det (parent b c v s) (top a b c v s u) = 2*b*c*u := by
      unfold det parent top
      grind
    rw [h]
    exact Int.mul_ne_zero
      (Int.mul_ne_zero (Int.mul_ne_zero (by decide) (by omega)) (by omega)) hu'

#print axioms composition
#print axioms offset
#print axioms four_distinct

end ATG.FourForms
