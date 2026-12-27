import Lean

/-! Finite algebra for the trace comparison. A unit-constant polynomial
    and a proposed trace sequence are related by Newton's identities.
    The file isolates the coefficient argument from the matrix realization. -/

namespace ATG.CyclicJets

/-- The convolution excluding the unknown trace of index n. -/
def lower (g t : Nat → Rat) : Nat → Nat → Rat
  | _, 0 => 0
  | n, k+1 => lower g t n k + g (n-(k+1)) * t (k+1)

def Newton (g t : Nat → Rat) : Prop :=
  g 0 = 1 ∧ ∀ n, 0 < n → t n + lower g t n (n-1) = -(n : Rat) * g n

theorem lower_congr {g f t s : Nat → Rat} {n k : Nat}
    (hk : k < n) (hg : ∀ j, j < n → g j = f j)
    (ht : ∀ j, 0 < j → j < n → t j = s j) :
    lower g t n k = lower f s n k := by
  induction k with
  | zero => rfl
  | succ k ih =>
    rw [lower, lower, ih (by omega), hg _ (by omega), ht _ (by omega) (by omega)]

/-- If two polynomials agree through degree n-1, the only possible new
    contribution to the nth trace is -n times the coefficient difference. -/
theorem first_difference {g f t s : Nat → Rat} (a : Newton g t)
    (b : Newton f s) (n : Nat) (hn : 0 < n) (h : ∀ j, j < n → g j = f j) :
    t n - s n = -(n : Rat) * (g n - f n) := by
  induction n using Nat.strongRecOn with
  | ind n ih =>
    have ht : ∀ j, 0 < j → j < n → t j = s j := by
      intro j hj hjn
      have e := ih j hjn hj (fun i hi => h i (by omega))
      rw [h j hjn] at e
      grind
    have he := lower_congr (k := n-1) (by omega) h ht
    have ha := a.2 n hn
    have hb := b.2 n hn
    grind

theorem trace_congr {g f t s : Nat → Rat} (a : Newton g t) (b : Newton f s)
    {m : Nat} (h : ∀ j, j ≤ m → g j = f j) :
    ∀ j, 0 < j → j ≤ m → t j = s j := by
  intro j hj hle
  have e := first_difference a b j hj (fun i hi => h i (by omega))
  rw [h j hle] at e
  grind

/-- The first separation for histories with i and j copies of the
    eight-leaf star in place of eight upper leaves each. -/
theorem eighth_gap {g f t s : Nat → Rat} (a : Newton g t) (b : Newton f s)
    (h : ∀ j, j ≤ 7 → g j = f j) (i j : Nat)
    (hd : g 8 - f 8 = (-2 / 5764801) * ((i : Rat) - j)) :
    t 8 - s 8 = (16 / 5764801) * ((i : Rat) - j) := by
  rw [first_difference a b 8 (by decide) (fun v hv => h v (by omega)), hd]
  grind

#print axioms lower_congr
#print axioms first_difference
#print axioms trace_congr
#print axioms eighth_gap

end ATG.CyclicJets
