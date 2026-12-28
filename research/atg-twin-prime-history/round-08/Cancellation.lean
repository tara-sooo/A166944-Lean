import Lean

/-! The same gcd cancellation occurs in the analytic conductor sum
    and in the count of distinct reduced labels. -/
namespace ATG.Cancellation

theorem conductor {m a d : Nat} (hm : 0 < m) :
    m ∣ a*d ↔ m / m.gcd a ∣ d := by
  have h := Nat.gcd_pos_of_pos_left a hm
  have cop := Nat.coprime_div_gcd_div_gcd h
  have l := Nat.mul_div_cancel' (Nat.gcd_dvd_left m a)
  have r := Nat.mul_div_cancel' (Nat.gcd_dvd_right m a)
  constructor
  · intro he
    apply cop.dvd_of_dvd_mul_left
    apply Nat.dvd_of_mul_dvd_mul_left h
    rw [l, ← Nat.mul_assoc,r]
    exact he
  · intro he
    have hs := Nat.mul_dvd_mul_left (m.gcd a)
      (Nat.dvd_mul_left_of_dvd he (a / m.gcd a))
    rw [l, ← Nat.mul_assoc, r] at hs
    exact hs

def label (z : Nat × Nat) : Nat × Nat :=
  (z.1 / z.1.gcd z.2, z.2 / z.1.gcd z.2)

def common (z : Nat × Nat) := z.1.gcd z.2

theorem recover (z : Nat × Nat) :
    (common z * (label z).1, common z * (label z).2) = z := by
  unfold common label
  exact Prod.ext (Nat.mul_div_cancel' (Nat.gcd_dvd_left _ _))
    (Nat.mul_div_cancel' (Nat.gcd_dvd_right _ _))

theorem identify {z w : Nat × Nat}
    (ratio : label z = label w) (g : common z = common w) : z=w := by
  have h := recover z
  rw [ratio,g,recover] at h
  exact h.symm

theorem one_label {rows : List (Nat × Nat)} {z : Nat × Nat}
    {gs : List Nat} (hd : rows.Nodup)
    (key : ∀ w ∈ rows, label w = z)
    (small : ∀ w ∈ rows, common w ∈ gs) :
    rows.length ≤ gs.length := by
  have inj : (rows.map common).Nodup := by
    apply List.pairwise_map.mpr
    refine List.Pairwise.imp_of_mem ?_ hd
    intro a b ha hb hab h
    exact hab (identify ((key a ha).trans (key b hb).symm) h)
  have hs : rows.map common ⊆ gs := by
    intro g hg
    obtain ⟨w,hw,rfl⟩ := List.mem_map.mp hg
    exact small w hw
  simpa using inj.length_le_of_subset hs

theorem raw_label {A u v b c : Nat} (hA : A > 0)
    (hb : b+2=A*u) (hc : c+2=A*v) :
    label (b+2,c+2) = label (u,v) := by
  simp only [label,hb,hc,Nat.gcd_mul_left]
  rw [Nat.mul_div_mul_left _ _ hA, Nat.mul_div_mul_left _ _ hA]

#print axioms conductor
#print axioms recover
#print axioms identify
#print axioms one_label
#print axioms raw_label
end ATG.Cancellation
