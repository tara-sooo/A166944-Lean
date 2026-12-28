import Lean

/-! Finite integer kernel for the pair readout of actual shifted-prime
    histories.  The numeric inputs stand for already given envelope data;
    this file has no assertion about the distribution of primes. -/
namespace ATG.RelativeContent

def cross (b c mb mc : Nat) : Int := (c : Int) * mb - (b : Int) * mc

def content (b mb : Nat) : Nat := b.gcd mb

def residual (b mb : Nat) : Nat := b / content b mb

/-- No sign convention on the cross difference is needed. -/
theorem gcd_cross_left {b c mb mc : Nat} (h : b.Coprime c) :
    (cross b c mb mc).natAbs.gcd b = content b mb := by
  unfold cross content
  calc
    _ = ((c : Int) * mb - (b : Int) * mc).gcd (b : Int) := by
      rw [Int.gcd_eq_natAbs_gcd_natAbs]
      simp
    _ = ((c : Int) * mb).gcd (b : Int) :=
      Int.gcd_sub_mul_left_left (b : Int) ((c : Int) * mb) (mc : Int)
    _ = (c * mb).gcd b := by
      simp [Int.gcd_eq_natAbs_gcd_natAbs, Int.natAbs_mul]
    _ = mb.gcd b := h.symm.gcd_mul_left_cancel mb
    _ = b.gcd mb := Nat.gcd_comm _ _

theorem gcd_cross_right {b c mb mc : Nat} (h : b.Coprime c) :
    (cross b c mb mc).natAbs.gcd c = content c mc := by
  unfold cross content
  calc
    _ = ((c : Int) * mb - (b : Int) * mc).gcd (c : Int) := by
      rw [Int.gcd_eq_natAbs_gcd_natAbs]
      simp
    _ = ((b : Int) * mc).gcd (c : Int) :=
      Int.gcd_mul_left_sub_left (c : Int) ((b : Int) * mc) (mb : Int)
    _ = (b * mc).gcd c := by
      simp [Int.gcd_eq_natAbs_gcd_natAbs, Int.natAbs_mul]
    _ = mc.gcd c := h.gcd_mul_left_cancel mc
    _ = c.gcd mc := Nat.gcd_comm _ _

theorem gcd_cross_product {b c mb mc : Nat} (h : b.Coprime c) :
    (cross b c mb mc).natAbs.gcd (b*c) = content b mb * content c mc := by
  rw [h.gcd_mul, gcd_cross_left h, gcd_cross_right h]

theorem full_content_iff_dvd {b mb : Nat} :
    content b mb = b ↔ b ∣ mb :=
  Nat.gcd_eq_left_iff_dvd

theorem cross_divisible_iff {b c mb mc : Nat} (h : b.Coprime c)
    (hb : 0 < b) (hc : 0 < c) :
    b*c ∣ (cross b c mb mc).natAbs ↔ b ∣ mb ∧ c ∣ mc := by
  rw [← Nat.gcd_eq_right_iff_dvd, gcd_cross_product h]
  constructor
  · intro he
    have h1 : content b mb ≤ b := Nat.gcd_le_left _ hb
    have h2 : content c mc ≤ c := Nat.gcd_le_left _ hc
    have e1 : content b mb = b := by
      by_cases heq : content b mb = b
      · exact heq
      · have hlt : content b mb < b := by omega
        have hm : content b mb * content c mc ≤ content b mb * c :=
          Nat.mul_le_mul_left _ h2
        have ht : content b mb * c < b * c := Nat.mul_lt_mul_of_pos_right hlt hc
        omega
    have e2 : content c mc = c := by
      rw [e1] at he
      exact Nat.mul_left_cancel hb he
    exact ⟨full_content_iff_dvd.mp e1, full_content_iff_dvd.mp e2⟩
  · rintro ⟨hd1, hd2⟩
    rw [full_content_iff_dvd.mpr hd1, full_content_iff_dvd.mpr hd2]

theorem residual_dvd (b mb : Nat) : residual b mb ∣ b := by
  exact Nat.div_dvd_of_dvd (Nat.gcd_dvd_left _ _)

theorem residual_one_iff {b mb : Nat} (hb : 0 < b) :
    residual b mb = 1 ↔ b ∣ mb := by
  constructor
  · intro h
    have h' := Nat.mul_div_cancel' (Nat.gcd_dvd_left b mb)
    change content b mb * residual b mb = b at h'
    rw [h, Nat.mul_one] at h'
    exact full_content_iff_dvd.mp h'
  · intro h
    unfold residual
    rw [full_content_iff_dvd.mpr h, Nat.div_self hb]

/-- If the two coprime residual inputs have the same unsupported residual,
    that common residual must be 1. -/
theorem residual_eq_iff {b c mb mc : Nat} (h : b.Coprime c)
    (hb : 0 < b) (hc : 0 < c) :
    residual b mb = residual c mc ↔ b ∣ mb ∧ c ∣ mc := by
  constructor
  · intro he
    have hcop : (residual b mb).Coprime (residual c mc) :=
      Nat.Coprime.coprime_dvd_right (residual_dvd c mc)
        (Nat.Coprime.coprime_dvd_left (residual_dvd b mb) h)
    have ho : residual b mb = 1 :=
      Nat.Coprime.eq_one_of_dvd hcop (he ▸ Nat.dvd_refl _)
    exact ⟨(residual_one_iff hb).mp ho,
      (residual_one_iff hc).mp (he.symm.trans ho)⟩
  · rintro ⟨h1,h2⟩
    exact ((residual_one_iff hb).mpr h1).trans ((residual_one_iff hc).mpr h2).symm

/-- The paper supplies the multiplicative unsupported residual map of the
    exact history.  Once this map has been evaluated, a common physical
    factor cancels harmlessly.  No distribution or formal trace theorem
    is assumed here. -/
theorem common_factor_iff {R : Nat → Nat} {g b c mb mc : Nat}
    (hR : ∀ a d, R (a*d) = R a * R d)
    (hpos : 0 < R g)
    (hbR : R b = residual b mb) (hcR : R c = residual c mc)
    (h : b.Coprime c) (hb : 0 < b) (hc : 0 < c) :
    R (g*b) = R (g*c) ↔ b*c ∣ (cross b c mb mc).natAbs := by
  rw [hR, hR, cross_divisible_iff h hb hc]
  constructor
  · intro he
    have hh := Nat.mul_left_cancel hpos he
    rw [hbR, hcR] at hh
    exact (residual_eq_iff h hb hc).mp hh
  · intro he
    have hh := (residual_eq_iff h hb hc).mpr he
    rw [← hbR, ← hcR] at hh
    rw [hh]

#print axioms gcd_cross_left
#print axioms gcd_cross_right
#print axioms gcd_cross_product
#print axioms full_content_iff_dvd
#print axioms cross_divisible_iff
#print axioms residual_dvd
#print axioms residual_one_iff
#print axioms residual_eq_iff
#print axioms common_factor_iff
end ATG.RelativeContent
