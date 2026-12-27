import PrimeHistoryEnvelope

/-! A genuine prime where the first seven cyclic contractions all vanish.
    We clear the common column denominator 7 before taking matrix powers. -/

namespace ATG.EightLeaves

open ATG.Envelope

def trial (n : Nat) : Nat → Bool
  | 0 => true
  | k+1 => (n % (k+2) != 0) && trial n k

theorem trial_sound {n k : Nat} (h : trial n k = true) :
    ∀ a, 2 ≤ a → a ≤ k+1 → n % a ≠ 0 := by
  induction k with
  | zero => omega
  | succ k ih =>
    simp only [trial, Bool.and_eq_true, bne_iff_ne] at h
    intro a ha hb
    by_cases he : a = k+2
    · exact he.symm ▸ h.1
    · exact ih h.2 a ha (by omega)

theorem prime_from_trial {n k : Nat} (h : trial n k = true) (hn : 2 ≤ n)
    (hs : n < (k+2)*(k+2)) : IsPrime n := by
  refine ⟨hn, ?_⟩
  intro a b ha hb he
  by_cases h₁ : a ≤ k+1
  · apply trial_sound h a ha h₁
    rw [← he, Nat.mul_mod_right]
  by_cases h₂ : b ≤ k+1
  · apply trial_sound h b hb h₂
    rw [← he, Nat.mul_mod_left]
  have hbig := Nat.mul_le_mul (show k+2 ≤ a by omega) (show k+2 ≤ b by omega)
  omega

def root : Nat := 5764799

set_option maxRecDepth 16000 in
set_option maxHeartbeats 1000000 in
theorem root_prime : IsPrime root :=
  prime_from_trial (k := 2400) (by decide +kernel) (by decide) (by decide)

theorem no_pair : ¬IsPrime (root-2) ∧ ¬IsPrime (root+2) :=
  ⟨fun h => h.2 3 1921599 (by decide) (by decide) (by decide),
   fun h => h.2 7 823543 (by decide) (by decide) (by decide)⟩

theorem seven : History 7 [7] :=
  History.high 0
    (prime_from_trial (k := 1) (by decide) (by decide) (by decide))
    (prime_from_trial (k := 1) (by decide) (by decide) (by decide))

theorem sevens (k : Nat) : History (7^k) (List.replicate k 7) := by
  induction k with
  | zero => exact History.one
  | succ k ih =>
    rw [Nat.pow_succ, Nat.mul_comm, List.replicate_succ]
    exact History.product seven ih

theorem actual_history : History root (List.replicate 8 7) :=
  History.splitLow (k := 960799) root_prime (a := 7) (b := 7^7)
    (by decide) (by decide) (by decide) seven (sevens 7)

/-- For this star, A has diagonal 7, superdiagonal 1 and closure +2 at (7,0).
    Thus C = 7 I - A has the following single entry per row. -/
def coeff (i : Nat) : Int := if i = 7 then -2 else -1
def entry (i j : Nat) : Int := if (i+1)%8 = j then coeff i else 0

def power : Nat → Nat → Nat → Int
  | 0, i, j => if i = j then 1 else 0
  | k+1, i, j => coeff i * power k ((i+1)%8) j

/-- Match the sparse recursion to the full matrix product. -/
theorem matrix_step (i j k : Nat) :
    power (k+1) i j =
      ((List.range 8).map (fun r => entry i r * power k r j)).sum := by
  have : (i+1)%8 = 0 ∨ (i+1)%8 = 1 ∨ (i+1)%8 = 2 ∨ (i+1)%8 = 3 ∨
      (i+1)%8 = 4 ∨ (i+1)%8 = 5 ∨ (i+1)%8 = 6 ∨ (i+1)%8 = 7 := by omega
  rcases this with h|h|h|h|h|h|h|h <;>
    simp [power, entry, h, List.range_succ]

def trace (k : Nat) : Int :=
  ((List.range 8).map (fun i => power k i i)).sum

theorem traces : trace 1 = 0 ∧ trace 2 = 0 ∧ trace 3 = 0 ∧ trace 4 = 0 ∧
    trace 5 = 0 ∧ trace 6 = 0 ∧ trace 7 = 0 ∧ trace 8 = 16 := by decide +kernel

#print axioms root_prime
#print axioms no_pair
#print axioms actual_history
#print axioms matrix_step
#print axioms traces

end ATG.EightLeaves
