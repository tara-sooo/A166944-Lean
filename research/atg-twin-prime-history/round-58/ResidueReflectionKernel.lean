import Std

namespace ResidueReflectionKernel

def cubicResidual (l t : Int) : Int :=
  8 * (l - 2) + 12*t - 6*t*t + 2*t*t*t

theorem cubic_at_shift (l : Int) :
    cubicResidual l (2-l) = -4*l + l*l*(6-2*l) := by
  unfold cubicResidual
  grind

theorem cubic_change (l t k : Int) :
    cubicResidual l (t + l*l*k) - cubicResidual l t =
      l*l * (12*k - 12*t*k - 6*l*l*k*k + 6*t*t*k
        + 6*t*l*l*k*k + 2*l*l*l*l*k*k*k) := by
  unfold cubicResidual
  grind

theorem four_not_dvd_square_multiple {l : Int} (hl : 5 ≤ l) :
    ¬ (l*l ∣ -4*l) := by
  intro h
  have h' : l*l ∣ l*(-4) := by
    simpa [Int.mul_comm] using h
  have h4 : l ∣ -4 := Int.dvd_of_mul_dvd_mul_left (by omega) h'
  have hpos : 0 < l := by omega
  have hh : l ∣ 4 := by simpa using Int.dvd_neg.mpr h4
  rw [Int.dvd_iff_emod_eq_zero, Int.emod_eq_of_lt (by omega) (by omega)] at hh
  omega

theorem cubic_obstruction {l t : Int} (hl : 5 ≤ l)
    (hfirst : l*l ∣ t-(2-l)) :
    ¬ (l*l ∣ cubicResidual l t) := by
  intro hthird
  obtain ⟨k, hk⟩ := hfirst
  have ht : t = (2-l) + l*l*k := by omega
  have hc := cubic_change l (2-l) k
  rw [← ht, cubic_at_shift] at hc
  obtain ⟨j, hj⟩ := hthird
  apply four_not_dvd_square_multiple hl
  refine ⟨j - (6-2*l) -
    (12*k - 12*(2-l)*k - 6*l*l*k*k + 6*(2-l)*(2-l)*k
      + 6*(2-l)*l*l*k*k + 2*l*l*l*l*k*k*k), ?_⟩
  grind

#print axioms cubic_at_shift
#print axioms cubic_change
#print axioms four_not_dvd_square_multiple
#print axioms cubic_obstruction
end ResidueReflectionKernel
