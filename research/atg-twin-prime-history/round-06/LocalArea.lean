import AnchorOrder

/-! Congruence lattice of the two fixed rational generators 13/7 and 19/7.
    Negative powers are represented by differences of natural exponents. -/
namespace ATG.LocalArea

def side (i j k l : Nat) := 13^i * 19^k * 7^(j+l)

def Kernel (Q : Nat) (x y : Int) : Prop :=
  ∃ i j k l : Nat, x = (i : Int) - j ∧ y = (k : Int) - l ∧
    side i j k l % Q = side j i l k % Q

def area (x y u v : Int) := x*v - u*y

private theorem side_add (i j k l r s t w : Nat) :
    side (i+r) (j+s) (k+t) (l+w) = side i j k l * side r s t w := by
  unfold side
  rw [show j+s+(l+w) = j+l+(s+w) by omega, Nat.pow_add, Nat.pow_add,
      Nat.pow_add 7 (j+l)]
  ac_rfl

theorem add {Q : Nat} {x y u v : Int} (h : Kernel Q x y) (g : Kernel Q u v) :
    Kernel Q (x+u) (y+v) := by
  obtain ⟨i,j,k,l,hx,hy,hm⟩ := h
  obtain ⟨r,s,t,w,hu,hv,hn⟩ := g
  refine ⟨i+r,j+s,k+t,l+w,by omega,by omega,?_⟩
  rw [side_add, side_add, Nat.mul_mod, hm, hn, ← Nat.mul_mod]

theorem neg {Q : Nat} {x y : Int} (h : Kernel Q x y) : Kernel Q (-x) (-y) := by
  obtain ⟨i,j,k,l,hx,hy,hm⟩ := h
  exact ⟨j,i,l,k,by omega,by omega,hm.symm⟩

theorem scaleNat {Q : Nat} {x y : Int} (h : Kernel Q x y) (n : Nat) :
    Kernel Q ((n : Int)*x) ((n : Int)*y) := by
  induction n with
  | zero =>
    simp
    exact ⟨0,0,0,0,rfl,rfl,rfl⟩
  | succ n ih =>
    rw [show ((n+1 : Nat) : Int) = (n : Int) + 1 by omega, Int.add_mul, Int.add_mul, Int.one_mul, Int.one_mul]
    exact add ih h

theorem scale {Q : Nat} {x y : Int} (h : Kernel Q x y) (z : Int) :
    Kernel Q (z*x) (z*y) := by
  cases z with
  | ofNat n => exact scaleNat h n
  | negSucc n =>
    have hn := neg (scaleNat h (n+1))
    rw [← Int.neg_mul, ← Int.neg_mul] at hn
    exact hn

theorem horizontal {Q : Nat} {x y u v : Int} (h : Kernel Q x y) (g : Kernel Q u v) :
    Kernel Q (area x y u v) 0 := by
  have e := add (scale h v) (neg (scale g y))
  rw [show v*y + -(y*v) = 0 by grind,
      show v*x + -(y*u) = area x y u v by unfold area; grind] at e
  exact e

private theorem cancel {d m n Q : Nat} (h : (d*m)%Q = (d*n)%Q)
    (hd : Nat.Coprime Q d) : Q ∣ m-n := by
  apply hd.dvd_of_dvd_mul_left
  rw [Nat.mul_sub]
  have hm := Nat.mod_add_div (d*m) Q
  have hn := Nat.mod_add_div (d*n) Q
  rw [h] at hm
  have he : d*m - d*n = Q*(d*m/Q - d*n/Q) := by
    rw [Nat.mul_sub]
    omega
  exact ⟨_,he⟩

private theorem remove {a b n : Nat} (h : Kernel (2^a*3^b) (n : Int) 0) :
    2^a*3^b ∣ 13^n - 7^n := by
  obtain ⟨i,j,k,l,hx,hy,hm⟩ := h
  have hi : i = j+n := by omega
  have hl : l = k := by omega
  subst i l
  let d := 13^j * 19^k * 7^(j+k)
  have left : side (j+n) j k k = d*13^n := by
    unfold side d
    rw [Nat.pow_add 13]
    ac_rfl
  have right : side j (j+n) k k = d*7^n := by
    unfold side d
    rw [show j+n+k = j+k+n by omega, Nat.pow_add 7 (j+k)]
    ac_rfl
  have hd : Nat.Coprime (2^a*3^b) d := by
    unfold d
    apply Nat.Coprime.mul_right
    · apply Nat.Coprime.mul_right
      · exact ((show Nat.Coprime 2 13 by decide).pow a j).mul_left
          ((show Nat.Coprime 3 13 by decide).pow b j)
      · exact ((show Nat.Coprime 2 19 by decide).pow a k).mul_left
          ((show Nat.Coprime 3 19 by decide).pow b k)
    · exact ((show Nat.Coprime 2 7 by decide).pow a (j+k)).mul_left
        ((show Nat.Coprime 3 7 by decide).pow b (j+k))
  rw [left,right] at hm
  exact cancel hm hd

theorem mixed_area {a b : Nat} {x y u v : Int}
    (h : Kernel (2^a*3^b) x y) (g : Kernel (2^a*3^b) u v) :
    2^a*3^b ∣ 12 * (area x y u v).natAbs := by
  apply AnchorOrder.mixed
  apply remove
  have he := horizontal h g
  by_cases hz : 0 ≤ area x y u v
  · rw [Int.natAbs_of_nonneg hz]
    exact he
  · rw [show ((area x y u v).natAbs : Int) = -area x y u v by omega]
    simpa using neg he

theorem separation {a b : Nat} {x y u v : Int}
    (h : Kernel (2^a*3^b) x y) (g : Kernel (2^a*3^b) u v)
    (hne : area x y u v ≠ 0) : 2^a*3^b ≤ 12 * (area x y u v).natAbs := by
  exact Nat.le_of_dvd (Nat.mul_pos (by decide) (Int.natAbs_pos.mpr hne)) (mixed_area h g)

#print axioms add
#print axioms scale
#print axioms horizontal
#print axioms mixed_area
#print axioms separation

end ATG.LocalArea
