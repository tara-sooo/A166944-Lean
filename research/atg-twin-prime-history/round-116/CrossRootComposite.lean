import Lean
set_option autoImplicit false

namespace CrossRootComposite

def primeLabel (n : Nat) : Prop :=
  2 ≤ n ∧ ∀ d : Nat, d ∣ n → d = 1 ∨ d = n

theorem mul_not_prime {a b : Nat} (ha : 2≤a) (hb : 2≤b) :
    ¬ primeLabel (a*b) := by
  intro hp
  have h := hp.2 a (Nat.dvd_mul_right a b)
  have ht : a*2≤a*b := Nat.mul_le_mul_left a hb
  omega

theorem plus_cross {d b b' r q p : Nat}
    (hd : 1≤d) (hq : q=b*r+2) (hp : p=d*b'*r+2*d-2)
    (hcross : d*b'=(d-1)*b) : p=(d-1)*q := by
  rw [hcross] at hp
  have hmul : 2*d-2=2*(d-1) := by rw [Nat.mul_sub,Nat.mul_one]
  have hassoc : ((d-1)*b)*r=(d-1)*(b*r) := Nat.mul_assoc _ _ _
  rw [hassoc] at hp
  rw [hq,Nat.mul_add,Nat.mul_comm (d-1) 2,←hmul]
  omega

theorem minus_cross {d b b' r q p : Nat}
    (hq : q+2=b*r) (hp : p+2*d+2=d*b'*r)
    (hcross : d*b'=(d+1)*b) : p=(d+1)*q := by
  have eq : p+2*d+2=(d+1)*(q+2) := by
    rw [hp,hcross,Nat.mul_assoc,←hq]
  rw [Nat.mul_add,Nat.add_mul d 1 2,Nat.one_mul,Nat.mul_comm d 2] at eq
  omega

theorem plus_cross_no_prime {d b b' r q p : Nat}
    (hd : 3≤d) (hq0 : 2≤q)
    (hq : q=b*r+2) (hp : p=d*b'*r+2*d-2)
    (hcross : d*b'=(d-1)*b) : ¬ primeLabel p := by
  rw [plus_cross (by omega) hq hp hcross]
  exact mul_not_prime (by omega) hq0

theorem minus_cross_no_prime {d b b' r q p : Nat}
    (hd : 1≤d) (hq0 : 2≤q)
    (hq : q+2=b*r) (hp : p+2*d+2=d*b'*r)
    (hcross : d*b'=(d+1)*b) : ¬ primeLabel p := by
  rw [minus_cross hq hp hcross]
  exact mul_not_prime (by omega) hq0

#print axioms mul_not_prime
#print axioms plus_cross
#print axioms minus_cross
#print axioms plus_cross_no_prime
#print axioms minus_cross_no_prime
end CrossRootComposite

