import Residual

/-! Finite rational verification of the marginal correction in deep-routing.
    W is the joint law, i.e. the conditional row times its root mass. -/
namespace ATG.Balance
open ATG.Residual

def total (xs : List Nat) (f : Nat → Rat) := (xs.map f).sum

def corrected (W : Nat → Nat → Rat) (b g : Nat → Rat) (p x : Nat) :=
  W p x * (1 + b x - g p)

theorem rowFormula (xs : List Nat) (W : Nat → Nat → Rat) (b g : Nat → Rat) (p : Nat) :
    total xs (corrected W b g p) =
    total xs (W p) * (1 - g p) + total xs (fun x => W p x * b x) := by
  induction xs with
  | nil => simp [total]; grind
  | cons x xs ih =>
    simp only [total, List.map_cons, List.sum_cons, corrected] at *
    grind

theorem colFormula (ps : List Nat) (W : Nat → Nat → Rat) (b g : Nat → Rat) (x : Nat) :
    total ps (fun p => corrected W b g p x) =
    total ps (fun p => W p x) * (1 + b x) - total ps (fun p => W p x * g p) := by
  induction ps with
  | nil => simp [total]; grind
  | cons p ps ih =>
    simp only [total, List.map_cons, List.sum_cons, corrected] at *
    grind

theorem marginals (xs ps : List Nat) (W : Nat → Nat → Rat)
    (b g mu nu m : Nat → Rat)
    (rows : ∀ p ∈ ps, total xs (W p) = nu p)
    (cols : ∀ x ∈ xs, total ps (fun p => W p x) = m x)
    (center : ∀ p ∈ ps, total xs (fun x => W p x * b x) = nu p * g p)
    (balance : ∀ x ∈ xs, m x * b x - total ps (fun p => W p x * g p) = mu x - m x) :
    (∀ p ∈ ps, total xs (corrected W b g p) = nu p) ∧
    (∀ x ∈ xs, total ps (fun p => corrected W b g p x) = mu x) := by
  constructor
  · intro p hp
    rw [rowFormula, rows p hp, center p hp]
    grind
  · intro x hx
    rw [colFormula, cols x hx]
    have := balance x hx
    grind

theorem support {W : Nat → Nat → Rat} {b g : Nat → Rat} {p x : Nat}
    (h : 0 ≤ W p x) (gap : g p < 1 + b x) :
    0 ≤ corrected W b g p x ∧ (0 < corrected W b g p x ↔ 0 < W p x) := by
  unfold corrected
  have hs : 0 < 1 + b x - g p := by grind
  constructor
  · exact Rat.mul_nonneg h (by grind)
  constructor
  · intro ht
    by_cases zz : W p x = 0
    · simp [zz] at ht
    · grind
  · intro hp
    exact Rat.mul_pos hp hs

theorem supportedHistory {W : Nat → Nat → Rat} {b g : Nat → Rat}
    (paths : ∀ p x, 0 < W p x → Path p x)
    {p x A i j} (pos : 0 < corrected W b g p x) (h : 0 ≤ W p x)
    (gap : g p < 1 + b x) (hx : Cost x A i j) :
    ∃ B m n, Cost p (A++B) m n ∧ i*n ≤ j*m :=
  realize (paths p x ((support h gap).2.mp pos)) hx

#print axioms rowFormula
#print axioms colFormula
#print axioms marginals
#print axioms support
#print axioms supportedHistory
end ATG.Balance
