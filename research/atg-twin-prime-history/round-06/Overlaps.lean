import Packing

/-! Abstract overlap argument. Supply nonzero integer points in consecutive
    intersections and eventual escape from each fixed rational line.
    No assumption about how many terminal colours exist. -/
namespace ATG.Overlaps

open ATG.Packing

def Nonzero (v : Vec) := v.1 ≠ 0 ∨ v.2 ≠ 0

theorem line {u v w : Vec} (hv : Nonzero v)
    (hu : det u v = 0) (hw : det v w = 0) : det u w = 0 := by
  have aux₁ : v.1 * det u w = u.1 * det v w + w.1 * det u v := by
    unfold det LocalArea.area
    grind
  have aux₂ : v.2 * det u w = u.2 * det v w + w.2 * det u v := by
    unfold det LocalArea.area
    grind
  rw [hw,hu] at aux₁ aux₂
  rcases hv with h|h
  · exact Int.eq_of_mul_eq_mul_left h (by simpa using aux₁)
  · exact Int.eq_of_mul_eq_mul_left h (by simpa using aux₂)

def Good (A : Nat → Vec → Prop) (n : Nat) :=
  ∃ v w, A n v ∧ A n w ∧ det v w ≠ 0

theorem cofinal {A : Nat → Vec → Prop} (z : Nat → Vec)
    (nonzero : ∀ n, Nonzero (z n))
    (overlap : ∀ n, A n (z n) ∧ A (n+1) (z n))
    (escape : ∀ v, Nonzero v → ∃ m, ∀ n, m ≤ n → det v (z n) ≠ 0)
    (N : Nat) : ∃ n, N ≤ n ∧ Good A n := by
  classical
  by_cases he : ∃ n, N ≤ n ∧ Good A n
  · exact he
  have adjacent (n : Nat) (hn : N ≤ n) : det (z n) (z (n+1)) = 0 := by
    by_cases h : det (z n) (z (n+1)) = 0
    · exact h
    exact False.elim (he ⟨n+1, by omega, z n, z (n+1),
      (overlap n).2, (overlap (n+1)).1, h⟩)
  have stuck (j : Nat) : det (z N) (z (N+j)) = 0 := by
    induction j with
    | zero =>
      simp [det, LocalArea.area]
    | succ j ih =>
      exact line (nonzero (N+j)) ih (adjacent _ (by omega))
  obtain ⟨m,hm⟩ := escape (z N) (nonzero N)
  exact False.elim (hm (N+m) (by omega) (stuck m))

#print axioms line
#print axioms cofinal

end ATG.Overlaps
