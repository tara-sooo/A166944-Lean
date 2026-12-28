import PowerPairs
/-! Four increasing outputs. Pair the outside roots and the inside
    roots. Strict separation survives the shift by two. -/
namespace ATG.Nested

theorem bounds {b p q c B : Nat} (hb : 0 < b) (h : b < p)
    (i : p < q) (j : q < c) (hc : c ≤ B) :
    b*q < c*p ∧ c*p-b*q ≤ B*(c-b) := by
  have h₀ := Nat.mul_lt_mul_of_pos_left j hb
  have h₁ := Nat.mul_lt_mul_of_pos_right h (show 0 < c by omega)
  rw [Nat.mul_comm p c] at h₁
  have h₂ := Nat.mul_le_mul_right c (Nat.le_of_lt i)
  have h₃ := Nat.mul_le_mul_right (c-b) (show q ≤ B by omega)
  rw [Nat.mul_sub] at h₃
  rw [Nat.mul_comm p c, Nat.mul_comm q c] at h₂
  rw [Nat.mul_comm q c, Nat.mul_comm q b] at h₃
  exact ⟨by omega, by omega⟩

theorem distinct {b p q c B : Nat} (hb : 0 < b) (h : b < p)
    (i : p < q) (j : q < c) (hc : c ≤ B) :
    (b+2)*(q+2) < (c+2)*(p+2) ∧ 0 < c*p-b*q ∧ c*p-b*q ≤ B*(c-b) := by
  obtain ⟨less,le⟩ := bounds hb h i j hc
  have shifted := bounds (b := b+2) (p := p+2) (q := q+2) (c := c+2)
    (B := B+2) (by omega) (by omega) (by omega) (by omega) (by omega)
  exact ⟨shifted.1, by omega, le⟩

theorem narrow {b c u v A H : Nat}
    (hb : b+2=A*u) (hc : c+2=A*v)
    (pos : 2 ≤ b) (width : 2*H*(v-u) ≤ u) :
    H*(c-b) ≤ b := by
  have hh := Nat.mul_le_mul_left A width
  have form : A*(2*H*(v-u))=2*(H*(A*(v-u))) := by ac_rfl
  have gap : A*(v-u) = c-b := by rw [Nat.mul_sub,← hb,← hc]; omega
  rw [form,gap,← hb] at hh
  omega

open ATG.PowerPairs

theorem all_residues {u v M : Nat} (eq : u%M=v%M) {i K : Nat} (hi : i ≤ K) :
    mult u v i K % M = u^K % M := by
  unfold mult
  rw [Nat.mul_mod, ← residue eq i, ← Nat.mul_mod, ← Nat.pow_add,
    Nat.sub_add_cancel hi]

theorem increasing {u v i j K : Nat} (hu : 0 < u) (h : u < v)
    (hi : i < j) (hj : j ≤ K) : mult u v i K < mult u v j K := by
  have hd : i+(j-i) ≤ K := by omega
  obtain ⟨l,r⟩ := split (b := u) (c := v) hd
  rw [show i+(j-i)=j by omega] at r l
  rw [l,r]
  exact Nat.mul_lt_mul_of_pos_left (Nat.pow_lt_pow_left h (by omega))
    (Nat.mul_pos (Nat.pow_pos hu) (Nat.pow_pos (by omega)))

#print axioms bounds
#print axioms distinct
#print axioms narrow
#print axioms all_residues
#print axioms increasing
end ATG.Nested
