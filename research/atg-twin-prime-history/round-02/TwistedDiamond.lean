/- Integer part of the actual-DAG twisted-diamond obstruction.
   The supply of large prime configurations is a separate paper argument. -/
namespace ATG.Diamond
theorem correction_divisibility {p x y D e t u : Int} (hd : x-y = p-e)
    (hc : p ∣ D*(x-y) + (t-u)) : p ∣ t-u-D*e := by
  obtain ⟨k,hk⟩ := hc
  refine ⟨k-D,?_⟩
  rw [hd, Int.mul_sub, Int.mul_comm D p] at hk
  rw [Int.mul_sub]
  omega

/-- If two genuine arms need opposite sign corrections, their four errors
    cannot all have absolute value below the corresponding modulus. -/
theorem large_error {p q r s D top left right bot : Int}
    (hD : 0<D)
    (h₁ : p ∣ top-left-D) (h₂ : q ∣ left-bot-D)
    (h₃ : r ∣ top-right+D) (h₄ : s ∣ right-bot+D) :
    p.natAbs ≤ (top-left-D).natAbs ∨ q.natAbs ≤ (left-bot-D).natAbs ∨
    r.natAbs ≤ (top-right+D).natAbs ∨ s.natAbs ≤ (right-bot+D).natAbs := by
  by_cases e₁ : p.natAbs ≤ (top-left-D).natAbs
  · exact Or.inl e₁
  by_cases e₂ : q.natAbs ≤ (left-bot-D).natAbs
  · exact Or.inr (Or.inl e₂)
  by_cases e₃ : r.natAbs ≤ (top-right+D).natAbs
  · exact Or.inr (Or.inr (Or.inl e₃))
  by_cases e₄ : s.natAbs ≤ (right-bot+D).natAbs
  · exact Or.inr (Or.inr (Or.inr e₄))
  have h₁' := Int.eq_zero_of_dvd_of_natAbs_lt_natAbs h₁ (Nat.lt_of_not_ge e₁)
  have h₂' := Int.eq_zero_of_dvd_of_natAbs_lt_natAbs h₂ (Nat.lt_of_not_ge e₂)
  have h₃' := Int.eq_zero_of_dvd_of_natAbs_lt_natAbs h₃ (Nat.lt_of_not_ge e₃)
  have h₄' := Int.eq_zero_of_dvd_of_natAbs_lt_natAbs h₄ (Nat.lt_of_not_ge e₄)
  omega

#print axioms ATG.Diamond.correction_divisibility
#print axioms ATG.Diamond.large_error
end ATG.Diamond
