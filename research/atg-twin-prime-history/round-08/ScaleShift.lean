import Lean

/-! Lifting a congruence to the next calibrated window. -/
namespace ATG.ScaleShift

theorem sixth {u v M : Nat} (le : u ≤ v) (h : M ∣ v-u) (six : 6 ∣ M) :
    6*M ∣ v^6-u^6 := by
  obtain ⟨d,hd⟩ := h
  have he : v = u+M*d := by omega
  let t := M*d
  let r := 15*u^4+20*u^3*t+15*u^2*t^2+6*u*t^3+t^4
  have expand : v^6 = u^6 + (6*t*u^5 + t^2*r) := by
    change v = u+t at he
    rw [he]
    unfold r
    grind
  rw [expand,Nat.add_sub_cancel_left]
  apply Nat.dvd_add
  · rw [show 6*t*u^5=6*M*(d*u^5) by unfold t; ac_rfl]
    exact Nat.dvd_mul_right _ _
  · apply Nat.dvd_mul_right_of_dvd
    rw [Nat.pow_two]
    exact Nat.mul_dvd_mul (Nat.dvd_mul_right_of_dvd six d) (Nat.dvd_mul_right M d)

theorem lift {u v n : Nat} (n1 : 0 < n) (le : u ≤ v) (h : 6^n ∣ v-u)
    (s : Nat) : 6^(n+s) ∣ v^(6^s)-u^(6^s) := by
  induction s with
  | zero => simpa using h
  | succ s ih =>
    rw [← Nat.add_assoc, Nat.pow_succ 6 (n+s), Nat.mul_comm, Nat.pow_succ 6 s,
      Nat.pow_mul, Nat.pow_mul]
    exact sixth (Nat.pow_le_pow_left le _) ih (by
      rw [show n+s = (n+s-1)+1 by omega, Nat.pow_succ]
      exact Nat.dvd_mul_left _ _)

#print axioms sixth
#print axioms lift
end ATG.ScaleShift
