import Std

namespace R136

/-- The circular numerator for two fractions, after any integral wrap. -/
def wrapNum (a k b l z : Int) : Int := a*l - b*k - z*(k*l)

theorem commonDivisor {d k l : Int} (hk : d ∣ k) (hl : d ∣ l)
    (a b z : Int) : d ∣ wrapNum a k b l z :=
  Int.dvd_sub
    (Int.dvd_sub (Int.dvd_mul_of_dvd_right hl) (Int.dvd_mul_of_dvd_right hk))
    (Int.dvd_mul_of_dvd_right (Int.dvd_mul_of_dvd_left hk))

theorem separated {d k l : Int} (hk : d ∣ k) (hl : d ∣ l)
    {a b z : Int} (hn : wrapNum a k b l z ≠ 0) :
    d.natAbs ≤ (wrapNum a k b l z).natAbs :=
  Nat.le_of_dvd (Int.natAbs_pos.mpr hn)
    (Int.natAbs_dvd_natAbs.mpr (commonDivisor hk hl a b z))

theorem sameNameResidue {d s q p eps : Int}
    (hu : Nat.Coprime d.natAbs s.natAbs)
    (hq : d ∣ q*s - eps) (hp : d ∣ p*s - eps) :
    d ∣ q-p := by
  have ht := Int.dvd_sub hq hp
  have h : d ∣ (q-p)*s := by
    rw [Int.sub_mul]
    have he : (q*s-eps)-(p*s-eps) = q*s-p*s := by omega
    rwa [he] at ht
  have h' := Int.natAbs_dvd_natAbs.mpr h
  rw [Int.natAbs_mul] at h'
  exact Int.natAbs_dvd_natAbs.mp (hu.dvd_of_dvd_mul_right h')

/-- If one position bin is shorter than the modulus, the third name has
    no remaining freedom on a true opposite-factor incidence. -/
theorem shortBinSingleton {d s q p eps : Int}
    (hu : Nat.Coprime d.natAbs s.natAbs)
    (hq : d ∣ q*s - eps) (hp : d ∣ p*s - eps)
    (hst : (q-p).natAbs < d.natAbs) : q = p := by
  have h := Int.natAbs_dvd_natAbs.mpr (sameNameResidue hu hq hp)
  by_cases he : q = p
  · exact he
  · have hn' : q-p ≠ 0 := by omega
    exact False.elim ((Nat.not_le_of_lt hst) (Nat.le_of_dvd (Int.natAbs_pos.mpr hn') h))

#print axioms commonDivisor
#print axioms separated
#print axioms sameNameResidue
#print axioms shortBinSingleton
end R136
