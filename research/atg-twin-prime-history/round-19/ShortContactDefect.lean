import Std

/-! Fixed integer identities for supplied physical rows aq+t=br.
    No prime-factor discovery or analytic assertion is involved.
    The large label need only be a positive integer divisor. -/
namespace ATG.ShortContactDefect

theorem zero_defect_same_sign {a b t α β : Int}
    (ht : 0<t) (ha : t<a) (hb : t<b)
    (hα : α=0 ∨ α=2 ∨ α= -2)
    (hβ : β=0 ∨ β=2 ∨ β= -2)
    (h : t+a*α=b*β) :
    (α=2 ∧ β=2 ∧ 2*(b-a)=t) ∨
    (α= -2 ∧ β= -2 ∧ 2*(a-b)=t) := by
  rcases hα with hα|hα|hα <;>
    rcases hβ with hβ|hβ|hβ <;>
    subst α <;> subst β <;> omega

theorem zero_defect_even_and_distance {a b t α β : Int}
    (ht : 0<t) (ha : t<a) (hb : t<b)
    (hα : α=0 ∨ α=2 ∨ α= -2)
    (hβ : β=0 ∨ β=2 ∨ β= -2)
    (h : t+a*α=b*β) :
    α=β ∧ (α=2 ∨ α= -2) ∧ t%2=0 ∧
    2*(Int.ofNat (a-b).natAbs)=t := by
  rcases zero_defect_same_sign ht ha hb hα hβ h with hp|hm
  · obtain ⟨h1,h2,he⟩ := hp
    refine ⟨h1.trans h2.symm,Or.inl h1,by omega,?_⟩
    have hn : 0≤b-a := by omega
    have hsub : a-b= -(b-a) := by omega
    rw [hsub,Int.natAbs_neg,Int.ofNat_eq_natCast,Int.natAbs_of_nonneg hn]
    exact he
  · obtain ⟨h1,h2,he⟩ := hm
    refine ⟨h1.trans h2.symm,Or.inr h1,by omega,?_⟩
    have hn : 0≤a-b := by omega
    rw [Int.ofNat_eq_natCast,Int.natAbs_of_nonneg hn]
    exact he

theorem corrected_product_defect {a b q r t α β : Int}
    (h : a*q+t=b*r) :
    t+a*α-b*β=b*(r-β)-a*(q-α) := by
  rw [Int.mul_sub,Int.mul_sub]
  omega

/-- Exact coincidence in the corrected products is the zero defect. -/
theorem corrected_product_equal {a b q r t α β : Int}
    (h : a*q+t=b*r) (hz : t+a*α=b*β) :
    a*(q-α)=b*(r-β) := by
  have h' := corrected_product_defect (α:=α) (β:=β) h
  omega

theorem common_label_dvd_defect {a b q r t α β ell : Int}
    (h : a*q+t=b*r) (h1 : ell∣q-α) (h2 : ell∣r-β) :
    ell∣t+a*α-b*β := by
  rw [corrected_product_defect h]
  exact Int.dvd_sub (Int.dvd_mul_of_dvd_right h2) (Int.dvd_mul_of_dvd_right h1)

/-- An integer multiple strictly between minus the positive modulus and
    the modulus is zero. -/
theorem dvd_small_int_zero {ell x : Int}
    (hp : 0<ell) (hl : -ell<x) (hu : x<ell) (hd : ell∣x) :
    x=0 := by
  obtain ⟨k,hk⟩ := hd
  by_cases h0 : k=0
  · simp [hk,h0]
  · by_cases hpos : 0<k
    · have hm := Int.mul_le_mul_of_nonneg_left (show 1≤k by omega) (show 0≤ell by omega)
      rw [Int.mul_one,←hk] at hm
      omega
    · have hm := Int.mul_le_mul_of_nonneg_left (show k≤ -1 by omega) (show 0≤ell by omega)
      rw [←hk,Int.mul_neg,Int.mul_one] at hm
      omega

theorem signed_defect_bounds {a b t α β : Int}
    (ht : 0<t) (ha : 0<a) (hb : 0<b)
    (hα : α=0 ∨ α=2 ∨ α= -2)
    (hβ : β=0 ∨ β=2 ∨ β= -2) :
    -(t+2*a+2*b)≤t+a*α-b*β ∧ t+a*α-b*β≤t+2*a+2*b := by
  rcases hα with hα|hα|hα <;>
    rcases hβ with hβ|hβ|hβ <;>
    subst α <;> subst β <;> omega

/-- A common large label forces the entire signed defect to vanish
    when the stated physical size bound holds. -/
theorem large_common_label_zero {a b q r t α β ell : Int}
    (ht : 0<t) (ha : 0<a) (hb : 0<b)
    (hα : α=0 ∨ α=2 ∨ α= -2)
    (hβ : β=0 ∨ β=2 ∨ β= -2)
    (h : a*q+t=b*r) (h1 : ell∣q-α) (h2 : ell∣r-β)
    (hbig : t+2*a+2*b<ell) :
    t+a*α=b*β := by
  have hB := signed_defect_bounds ht ha hb hα hβ
  have hd := common_label_dvd_defect h h1 h2
  have hz := dvd_small_int_zero (show 0<ell by omega)
    (show -ell<t+a*α-b*β by omega)
    (show t+a*α-b*β<ell by omega) hd
  omega

/-- Full short-contact alternative in the regime a,b>t>0.
    Neither primality nor coprimality is needed for this implication. -/
theorem large_common_label_contact {a b q r t α β ell : Int}
    (ht : 0<t) (ha : t<a) (hb : t<b)
    (hα : α=0 ∨ α=2 ∨ α= -2)
    (hβ : β=0 ∨ β=2 ∨ β= -2)
    (h : a*q+t=b*r) (h1 : ell∣q-α) (h2 : ell∣r-β)
    (hbig : t+2*a+2*b<ell) :
    (α=2 ∧ β=2 ∧ 2*(b-a)=t ∨
      α= -2 ∧ β= -2 ∧ 2*(a-b)=t) ∧
    a*(q-α)=b*(r-β) := by
  have hz := large_common_label_zero ht (by omega) (by omega) hα hβ h h1 h2 hbig
  exact ⟨zero_defect_same_sign ht ha hb hα hβ hz,
    corrected_product_equal h hz⟩

/-- If the usual Bezout witness for the two cofactors is supplied,
    the corrected equality has one common integer parameter.
    This is a direct identity and does not require any search. -/
theorem common_parameter_of_bezout {a b x y : Int}
    (h : a*x=b*y) (hcop : ∃u v : Int, a*u+b*v=1) :
    ∃j : Int, x=b*j ∧ y=a*j := by
  obtain ⟨u,v,huv⟩ := hcop
  refine ⟨u*y+v*x,?_,?_⟩
  · calc
      x = (a*u+b*v)*x := by rw [huv,Int.one_mul]
      _ = u*(a*x)+v*(b*x) := by rw [Int.add_mul]; ac_rfl
      _ = u*(b*y)+v*(b*x) := by rw [h]
      _ = b*(u*y+v*x) := by rw [Int.mul_add]; ac_rfl
  · calc
      y = (a*u+b*v)*y := by rw [huv,Int.one_mul]
      _ = u*(a*y)+v*(b*y) := by rw [Int.add_mul]; ac_rfl
      _ = u*(a*y)+v*(a*x) := by rw [←h]
      _ = a*(u*y+v*x) := by rw [Int.mul_add]; ac_rfl

theorem corrected_contact_parameter {a b q r t α β : Int}
    (h : a*q+t=b*r) (hz : t+a*α=b*β)
    (hcop : ∃u v : Int, a*u+b*v=1) :
    ∃j : Int, q-α=b*j ∧ r-β=a*j :=
  common_parameter_of_bezout (corrected_product_equal h hz) hcop

#print axioms zero_defect_same_sign
#print axioms zero_defect_even_and_distance
#print axioms corrected_product_defect
#print axioms corrected_product_equal
#print axioms common_label_dvd_defect
#print axioms dvd_small_int_zero
#print axioms signed_defect_bounds
#print axioms large_common_label_zero
#print axioms large_common_label_contact
#print axioms common_parameter_of_bezout
#print axioms corrected_contact_parameter
end ATG.ShortContactDefect
