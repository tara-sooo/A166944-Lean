import Lean
set_option autoImplicit false

namespace ActualFactorRemoval

def primeLabel (n : Nat) : Prop :=
  2 ≤ n ∧ ∀ d : Nat, d ∣ n → d = 1 ∨ d = n

theorem sign_of_residual {a n : Nat} (hN : (a*n)%6=1)
    (ha : a%6=1 ∨ a%6=5) : n%6=a%6 := by
  rw [Nat.mul_mod] at hN
  rcases ha with h|h
  · rw [h,Nat.one_mul] at hN
    omega
  · rw [h] at hN
    omega

theorem old_shift_divisible_three {a n : Nat} (hN : (a*n)%6=1)
    (ha : a%6=5) : 3 ∣ n-2 := by
  have hn := sign_of_residual hN (.inr ha)
  rw [ha] at hn
  refine ⟨(n-2)/3,?_⟩
  omega

theorem old_shift_not_prime {a n : Nat} (hN : (a*n)%6=1)
    (ha : a%6=5) (large : n>5) : ¬ primeLabel (n-2) := by
  intro hp
  have h := hp.2 3 (old_shift_divisible_three hN ha)
  omega

theorem positive_orientation_transfer {p a n m : Nat}
    (eq : p+2=a*n) (apos : 1≤a) (npos : 2≤n)
    (ha : m∣a-1) (hn : m∣n-2) : m∣p := by
  have decomp : p=(a-1)*n+(n-2) := by
    have h1 : a=(a-1)+1 := by omega
    calc
      p = a*n-2 := by omega
      _ = ((a-1)+1)*n-2 := by rw [←h1]
      _ = (a-1)*n+(n-2) := by rw [Nat.add_mul,Nat.one_mul]; omega
  rw [decomp]
  exact Nat.dvd_add (Nat.dvd_trans ha (Nat.dvd_mul_right _ _)) hn

theorem negative_orientation_transfer {p a n m : Nat}
    (eq : p+2=a*n) (ha : m∣a+1) (hn : m∣n+2) : m∣p := by
  have hs : p+(n+2)=(a+1)*n := by rw [Nat.add_mul,Nat.one_mul]; omega
  have ht : m∣p+(n+2) := by
    rw [hs]
    exact Nat.dvd_trans ha (Nat.dvd_mul_right _ _)
  exact (Nat.dvd_add_iff_left hn).mpr ht

#print axioms sign_of_residual
#print axioms old_shift_divisible_three
#print axioms old_shift_not_prime
#print axioms positive_orientation_transfer
#print axioms negative_orientation_transfer

end ActualFactorRemoval

