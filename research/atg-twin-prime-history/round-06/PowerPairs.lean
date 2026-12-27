import Lean

/-! Reduced multipliers of two successful Maynard forms on the
    multiplicative progression b^(K-i) c^i. No simultaneous prime theorem
    is assumed or encoded here. -/
namespace ATG.PowerPairs

def mult (b c i K : Nat) := b^(K-i) * c^i

theorem split {b c i K d : Nat} (h : i+d ≤ K) :
    mult b c i K = (b^(K-(i+d))*c^i)*b^d ∧
    mult b c (i+d) K = (b^(K-(i+d))*c^i)*c^d := by
  unfold mult
  constructor
  · rw [show K-i = K-(i+d)+d by omega, Nat.pow_add]
    ac_rfl
  · rw [Nat.pow_add]
    ac_rfl

theorem residue {b c Q : Nat} (h : b%Q = c%Q) (d : Nat) :
    b^d%Q = c^d%Q := by
  rw [Nat.pow_mod b, Nat.pow_mod c, h]

theorem actual {a b c i K d p q : Nat} (h : i+d ≤ K)
    (hc : Nat.Coprime b c)
    (hp : p+2 = a * mult b c i K)
    (hq : q+2 = a * mult b c (i+d) K) :
    let g := a * (b^(K-(i+d))*c^i)
    Nat.gcd (p+2) (q+2) = g ∧ p+2 = g * b^d ∧ q+2 = g * c^d := by
  have ht := split (b := b) (c := c) h
  dsimp only
  rw [hp, hq, ht.1, ht.2, ← Nat.mul_assoc a _ (b^d), ← Nat.mul_assoc a _ (c^d),
      Nat.gcd_mul_left, (show (b^d).gcd (c^d) = 1 from hc.pow d d), Nat.mul_one]
  exact ⟨rfl,rfl,rfl⟩

theorem proper_factors {a b c i K d : Nat} (h : i+d ≤ K)
    (hs : 1 < a) (hc : 1 < b) (ht : 1 < c) (hd : 0 < d) :
    1 < a ∧ 1 < mult b c i K ∧ 1 < mult b c (i+d) K := by
  have hp : 0 < b^(K-(i+d))*c^i := Nat.mul_pos (Nat.pow_pos (by omega))
      (Nat.pow_pos (by omega))
  have hb := Nat.pow_lt_pow_left (show 1 < b from hc) (show d ≠ 0 by omega)
  have hq := Nat.pow_lt_pow_left (show 1 < c from ht) (show d ≠ 0 by omega)
  rw [Nat.one_pow] at hb hq
  have hz := split (b := b) (c := c) h
  rw [hz.1,hz.2]
  have hw m (hm : 1 < m) : 1 < (b^(K-(i+d))*c^i)*m := by
    have he := Nat.mul_le_mul_right m (show 1 ≤ b^(K-(i+d))*c^i from hp)
    omega
  exact ⟨hs, hw _ hb, hw _ hq⟩

#print axioms split
#print axioms residue
#print axioms actual
#print axioms proper_factors

end ATG.PowerPairs
