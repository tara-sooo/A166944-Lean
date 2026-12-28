import Lean

/-! After grouping the outer legs, the translated binary monomials
    have an additive lower bound on the two local orders. -/
namespace ATG.TwoColumns

def column (b c p q D i j : Nat) : Nat :=
  ((b+2)^(2*D-i) * (c-b)^i) * ((p+2)^(2*D-j) * (q-p)^j)

theorem both {b c p q n : Nat}
    (h : 6^n ∣ c-b) (k : 6^n ∣ q-p) (D i j : Nat) :
    6^(n*(i+j)) ∣ column b c p q D i j := by
  obtain ⟨u,hu⟩ := h
  obtain ⟨v,hv⟩ := k
  unfold column
  rw [hu, hv, Nat.mul_pow, Nat.mul_pow, Nat.pow_mul, Nat.pow_add]
  refine ⟨(b+2)^(2*D-i) * (p+2)^(2*D-j) * u^i * v^j, ?_⟩
  ac_rfl

theorem at_place {b c p q n l : Nat} (hp : l ∣ 6)
    (h : 6^n ∣ c-b) (k : 6^n ∣ q-p) (D i j : Nat) :
    l^(n*(i+j)) ∣ column b c p q D i j := by
  apply Nat.dvd_trans _ (both h k D i j)
  obtain ⟨d,hd⟩ := hp
  rw [hd, Nat.mul_pow]
  exact Nat.dvd_mul_right _ _

theorem nonvanishing {b p : Nat} (c q D : Nat) :
    0 < column b c p q D 0 0 := by
  simp only [column, Nat.pow_zero, Nat.mul_one]
  exact Nat.mul_pos (Nat.pow_pos (by omega)) (Nat.pow_pos (by omega))

#print axioms both
#print axioms at_place
#print axioms nonvanishing
end ATG.TwoColumns
