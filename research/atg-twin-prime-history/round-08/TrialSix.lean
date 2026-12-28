import PrimeHistoryEnvelope
/-! Small divisor certificates for the four roots at the true first scale.
    Each leaf tests the candidates 6i+5 and 6i+7. -/
namespace ATG.TrialSix
open ATG.Envelope

def block (n : Nat) : Nat → Nat → Bool
  | 0, i => n % (6*i+5) != 0 && n % (6*i+7) != 0
  | k+1, i => block n k i && block n k (i+2^k)

theorem sound {n k a : Nat} (h : block n k a = true)
    (i : Nat) (lo : a ≤ i) (hi : i < a+2^k) :
    n % (6*i+5) ≠ 0 ∧ n % (6*i+7) ≠ 0 := by
  induction k generalizing a with
  | zero =>
    have he : i = a := by simp at hi; omega
    subst i
    simpa [block] using h
  | succ k ih =>
    simp only [block, Bool.and_eq_true] at h
    rw [Nat.pow_succ] at hi
    by_cases e : i < a+2^k
    · exact ih h.1 lo e
    · exact ih h.2 (by omega) (by omega)

def pass (n : Nat) := block n 15 0 && block n 12 (2^15)

theorem no_small {n : Nat} (h : pass n = true) {t : Nat}
    (ht : UnitSix t) (lo : 2 ≤ t) (hi : t < 6*36864+5) : n%t ≠ 0 := by
  obtain ⟨h1,h2⟩ := (Bool.and_eq_true _ _).mp h
  have ok (i : Nat) (l : i < 36864) :
      n % (6*i+5) ≠ 0 ∧ n % (6*i+7) ≠ 0 := by
    by_cases hv : i < 2^15
    · exact sound h1 i (by omega) (by omega)
    · exact sound h2 i (by omega) (by omega)
  rcases ht with h|h
  · have he : t = 6*((t-7)/6)+7 := by omega
    exact he.symm ▸ (ok ((t-7)/6) (by omega)).2
  · have he : t = 6*(t/6)+5 := by omega
    exact he.symm ▸ (ok (t/6) (by omega)).1

theorem prime {n : Nat} (h : pass n = true) (hs : n%6 = 5)
    (lo : 2 ≤ n) (hi : n < (6*36864+5)^2) : IsPrime n := by
  refine ⟨lo,?_⟩
  intro a b ha hb he
  obtain ⟨ua,ub⟩ := unit_factors (a := a) (b := b) (by rw [he]; exact Or.inr hs)
  by_cases e : a < 6*36864+5
  · exact no_small h ua ha e (by rw [← he, Nat.mul_mod_right])
  by_cases f : b < 6*36864+5
  · exact no_small h ub hb f (by rw [← he, Nat.mul_mod_left])
  have := Nat.mul_le_mul (Nat.le_of_not_gt e) (Nat.le_of_not_gt f)
  omega

#print axioms sound
#print axioms no_small
#print axioms prime
end ATG.TrialSix
