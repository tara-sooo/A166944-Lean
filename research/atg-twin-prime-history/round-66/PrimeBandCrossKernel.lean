import Std

/-! The finite support and affine algebra behind R65--66. Here no
primality, distribution, or analytic transfer result is asserted. -/
namespace ATG.PrimeBandCross

-- A proper factor in an odd physical P dyad lies below the override band.
theorem odd_proper_factor_below (X n q a : Nat)
    (hX : 1 ≤ X) (hn : n ≤ 4 * X + 1) (hodd : n % 2 = 1)
    (hf : n = q * a) (ha : 1 < a) : q < 2 * X := by
  have ha3 : 3 ≤ a := by
    by_cases he : a = 2
    · rw [hf, he, Nat.mul_mod] at hodd
      simp at hodd
    · omega
  have h3 : q * 3 ≤ q * a := Nat.mul_le_mul_left q ha3
  omega

-- Explicit local version when the other occurrence factor is already >=3.
theorem proper_factor_below (X n q a : Nat)
    (hX : 1 ≤ X) (hn : n ≤ 4 * X + 1)
    (hf : n = q * a) (ha : 3 ≤ a) : q < 2 * X := by
  have h3 : q * 3 ≤ q * a := Nat.mul_le_mul_left q ha
  omega

-- A fixed band override on factor labels, not a whole-number test.
def override (lo hi : Nat) (g : Nat → Nat) (q : Nat) : Nat :=
  if lo ≤ q ∧ q ≤ hi then 1 else g q

theorem override_prod_below (lo hi : Nat) (g : Nat → Nat) (xs : List Nat)
    (h : ∀ q ∈ xs, q < lo) :
    (xs.map (override lo hi g)).prod = (xs.map g).prod := by
  induction xs with
  | nil => rfl
  | cons a xs ih =>
    have ha : a < lo := h a (by simp)
    have htail : ∀ q ∈ xs, q < lo := by
      intro q hq
      exact h q (List.mem_cons_of_mem a hq)
    have hn : ¬ (lo ≤ a ∧ a ≤ hi) := by omega
    simp [override, hn, List.prod_cons, ih htail]

-- In the common-n row pair, the extracted N=mn scales with m.
theorem extracted_common_factor (m m' n D : Int) :
    m * (D * (m' * n)) = m' * (D * (m * n)) := by ac_rfl

-- The adjacent P=mn-2 does not share the factorization identity.
theorem adjacent_cross (m m' n D P P' : Int)
    (hP : P = m * n - 2) (hP' : P' = m' * n - 2) :
    m * (D * P') - m' * (D * P) = 2 * D * (m' - m) := by
  rw [hP, hP', Int.mul_sub, Int.mul_sub, Int.mul_sub, Int.mul_sub]
  have h := extracted_common_factor m m' n D
  rw [Int.mul_sub]
  have h1 : m * (D * 2) = 2 * D * m := by ac_rfl
  have h2 : m' * (D * 2) = 2 * D * m' := by ac_rfl
  omega

#print axioms odd_proper_factor_below
#print axioms proper_factor_below
#print axioms override_prod_below
#print axioms extracted_common_factor
#print axioms adjacent_cross
end ATG.PrimeBandCross
