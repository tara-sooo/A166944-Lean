import TraceCutoff

/-! After removing the common forest, equal traces through the residual
    degree force divisibility by the two coprime residual products. -/
namespace ATG.Residual

open ATG.CyclicJets ATG.TraceCutoff

theorem reduced {a b c : Nat} (ha : 0 < a)
    (h : Nat.gcd (a*b) (a*c) = a) : Nat.Coprime b c := by
  rw [Nat.gcd_mul_left] at h
  unfold Nat.Coprime
  exact Nat.eq_of_mul_eq_mul_left ha (by simpa using h)

theorem residual_divisors {g f t s common : Nat → Rat} (hg : Newton g t)
    (hf : Newton f s) {d b c M N : Nat} (hbc : Nat.Coprime b c)
    (hb : atOne g d * (M : Rat) = b) (hc : atOne f d * (N : Rat) = c)
    (h : ∀ j, 0 < j → j ≤ d → common j + t j = common j + s j) :
    b ∣ M ∧ c ∣ N := by
  have ht : ∀ j, 0 < j → j ≤ d → t j = s j := by
    intro j hj hd
    have := h j hj hd
    grind
  rw [physical hg hf ht] at hb
  have he : ((c*M : Nat) : Rat) = ((b*N : Nat) : Rat) := by
    simp
    grind
  have inject : ∀ x y : Nat, (x : Rat) = (y : Rat) → x = y := by simp
  have hn : c*M = b*N := inject _ _ he
  exact ⟨hbc.dvd_of_dvd_mul_left ⟨N,hn⟩, hbc.symm.dvd_of_dvd_mul_left ⟨M,hn.symm⟩⟩

#print axioms reduced
#print axioms residual_divisors

end ATG.Residual
