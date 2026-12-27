import EightLeaves

/-! Two actual prime histories with exactly the same list of upper leaves. -/

namespace ATG.ActualPair

open ATG.Envelope
open ATG.EightLeaves

def interval (n : Nat) : Nat → Nat → Bool
  | 0, a => n % a != 0
  | k+1, a => interval n k a && interval n k (a+2^k)

theorem interval_sound {n k a : Nat} (h : interval n k a = true)
    (b : Nat) (lo : a ≤ b) (hi : b < a+2^k) : n % b ≠ 0 := by
  induction k generalizing a with
  | zero =>
    have : b = a := by simp at hi; omega
    subst b
    simpa [interval] using h
  | succ k ih =>
    simp only [interval, Bool.and_eq_true] at h
    rw [Nat.pow_succ] at hi
    by_cases he : b < a+2^k
    · exact ih h.1 lo he
    · exact ih h.2 (by omega) (by omega)

theorem via_interval {n k : Nat} (h : interval n k 2 = true)
    (lo : 2 ≤ n) (hi : n < (2+2^k)*(2+2^k)) : IsPrime n := by
  refine ⟨lo, ?_⟩
  intro a b ha hb he
  by_cases h₁ : a < 2+2^k
  · apply interval_sound h a ha h₁
    rw [← he, Nat.mul_mod_right]
  by_cases h₂ : b < 2+2^k
  · apply interval_sound h b hb h₂
    rw [← he, Nat.mul_mod_left]
  have := Nat.mul_le_mul (show 2+2^k ≤ a by omega) (show 2+2^k ≤ b by omega)
  omega

def p : Nat := 1043428979
def q : Nat := 1043428621

set_option maxHeartbeats 4000000 in
theorem prime_p : IsPrime p :=
  via_interval (k := 15) (by decide +kernel) (by decide) (by decide)

set_option maxHeartbeats 4000000 in
theorem prime_q : IsPrime q :=
  via_interval (k := 15) (by decide +kernel) (by decide) (by decide)

theorem high181 : History 181 [181] :=
  History.high 29
    (via_interval (k := 4) (by decide) (by decide) (by decide))
    (via_interval (k := 4) (by decide) (by decide) (by decide))

def leaves := List.replicate 8 7 ++ [181]

theorem same_leaves : p ≠ q ∧ History p leaves ∧ History q leaves :=
  ⟨by decide,
    History.splitLow (k := 173904829) (a := 7^8) (b := 181)
      prime_p (by decide) (by decide) (by decide) (sevens 8) high181,
    History.splitHigh (k := 173904769) (a := root) (b := 181)
      prime_q (by decide) (by decide) (by decide) actual_history high181⟩

theorem composite_neighbors : ¬IsPrime (p+2) ∧ ¬IsPrime (q-2) :=
  ⟨fun h => h.2 (7^8) 181 (by decide) (by decide) (by decide),
   fun h => h.2 root 181 (by decide) (by decide) (by decide)⟩

#print axioms prime_p
#print axioms prime_q
#print axioms same_leaves
#print axioms composite_neighbors

end ATG.ActualPair
