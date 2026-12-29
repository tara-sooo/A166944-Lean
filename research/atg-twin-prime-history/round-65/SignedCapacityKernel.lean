import Std

/-! Finite arithmetic only. The actual prime genealogy supplies the child
capacity inequalities and the existence of a negative-sign child for a
positive-sign composite root. Analytic supply is outside this file. -/
namespace ATG.SignedCapacity

-- A negative-sign parent loses exactly two from the product bound.
theorem negative_step (p d C : Int) (hp : p = d - 2) (hd : d ≤ C) :
    p ≤ C - 2 := by omega

-- For a positive-sign parent the selected negative-sign occurrence has
-- capacity loss at least two. The product of the remaining capacities
-- supplies the full signed loss, rather than an absolute-error bound.
theorem positive_step (p q r A B : Int)
    (hq : q ≤ A - 2) (hr : r ≤ B) (hq0 : 0 ≤ q)
    (hB : 7 ≤ B) (hp : p = q * r + 2) : p ≤ A * B - 12 := by
  have hB0 : 0 ≤ B := by omega
  have h1 : q * r ≤ q * B := Int.mul_le_mul_of_nonneg_left hr hq0
  have h2 : q * B ≤ (A - 2) * B := Int.mul_le_mul_of_nonneg_right hq hB0
  have h3 : q * r ≤ A * B - 2 * B := by
    have h := Int.le_trans h1 h2
    rw [Int.sub_mul] at h
    exact h
  omega

-- The same calculation works with any supplied capacity gap.
theorem positive_step_general (p q r A B : Int)
    (hq : q ≤ A - 2) (hr : r ≤ B) (hq0 : 0 ≤ q) (hB : 0 ≤ B)
    (hp : p = q * r + 2) : p ≤ A * B - 2 * B + 2 := by
  have h1 : q * r ≤ q * B := Int.mul_le_mul_of_nonneg_left hr hq0
  have h2 : q * B ≤ (A - 2) * B := Int.mul_le_mul_of_nonneg_right hq hB
  have h := Int.le_trans h1 h2
  rw [Int.sub_mul] at h
  omega

-- A product of supplied sign residues is negative only if a negative
-- occurrence is present. The actual residue calculation is a separate input.
theorem negative_member (xs : List Int)
    (hs : ∀ x ∈ xs, x = 1 ∨ x = -1) (hp : xs.prod = -1) : -1 ∈ xs := by
  induction xs with
  | nil => simp at hp
  | cons a as ih =>
    rcases hs a (by simp) with ha | ha
    · apply List.mem_cons_of_mem
      apply ih
      · intro x hx
        exact hs x (List.mem_cons_of_mem a hx)
      · simpa [ha] using hp
    · simp [ha]

-- Two constant affine child identities into the same parent force the
-- same normalized intercept. Nonproportional candidate forms therefore
-- cannot both be direct children of one parent in this fixed-form graph.
theorem affine_child_ratio (a b a' b' A B c d : Int)
    (hc : c ≠ 0) (hd : d ≠ 0)
    (ha : A = c * a) (hb : B = c * b)
    (ha' : A = d * a') (hb' : B = d * b') : a * b' = a' * b := by
  apply Int.eq_of_mul_eq_mul_left (Int.mul_ne_zero hc hd)
  calc
    (c * d) * (a * b') = (c * a) * (d * b') := by ac_rfl
    _ = A * B := by rw [← ha, ← hb']
    _ = (d * a') * (c * b) := by rw [← ha', ← hb]
    _ = (c * d) * (a' * b) := by ac_rfl

-- With a genuine composite cofactor C >= 5, the fixed affine slope
-- increases from child to parent, excluding directed cycles.
theorem affine_slope_growth (a A c : Int)
    (ha : 0 < a) (hc : 5 ≤ c) (hA : A = c * a) : a < A := by
  have h : 5 * a ≤ c * a := Int.mul_le_mul_of_nonneg_right hc (by omega)
  omega

#print axioms negative_member
#print axioms affine_child_ratio
#print axioms affine_slope_growth
#print axioms negative_step
#print axioms positive_step
#print axioms positive_step_general
end ATG.SignedCapacity
