import Std

/-! Finite integer kernels for the supplied residue-gated formal tree rule.
The gap-two prime tree, convergence of its grammar, and all statistical
claims are outside this file. -/
namespace ATG.ResidueTreeGuard

-- Replacing a child by one with the same residue preserves the
-- formal normalized parent residue, even if child products are nonunits.
theorem child_residue_replacement (M a b c : Int)
    (h : b % M = c % M) : (2 - a*b) % M = (2 - a*c) % M := by
  apply (Int.emod_sub_cancel_left (i := 2)).2
  calc
    (a*b) % M = ((a % M)*(b % M)) % M := Int.mul_emod a b M
    _ = ((a % M)*(c % M)) % M := by rw [h]
    _ = (a*c) % M := (Int.mul_emod a c M).symm

-- A guard product divisible by the full modulus forces the output
-- residue to that of 2 for every additional list of children.
theorem guard_residue (M b c : Int) (h : M ∣ b) :
    (2 - b*c) % M = 2 % M := by
  have hb : b % M = 0 := Int.emod_eq_zero_of_dvd h
  have hbc : (b*c) % M = 0 := by
    rw [Int.mul_emod, hb]
    simp
  have he : (0 : Int) % M = 0 := by simp
  have hh : (b*c) % M = (0 : Int) % M := by rw [hbc,he]
  have := child_residue_replacement M 1 (b*c) 0 hh
  simpa using this

-- Two literal signed terminal labels 7 and -29 have a forbidden
-- product residue modulo the known terminal gate 5.
theorem forbidden_pair_mod_five : (2 - (7 : Int) * (-29)) % 5 = 0 := by decide

-- Product with a guarded factor gives the same formal output residue
-- as a pure guard, independently of order.
theorem guard_multiset_step (M a b c : Int) (h : M ∣ b) :
    (2 - a*b*c) % M = 2 % M := by
  have he : a*b*c = b*(a*c) := by ac_rfl
  rw [he]
  exact guard_residue M b (a*c) h

#print axioms child_residue_replacement
#print axioms guard_residue
#print axioms forbidden_pair_mod_five
#print axioms guard_multiset_step
end ATG.ResidueTreeGuard
