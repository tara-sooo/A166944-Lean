import Lean

/-! Finite arithmetic behind the upper bound for repeated shapes. -/
namespace ATG.Height

def top (x y : Nat) := y / Nat.gcd x y

/-- After removing the same supported part from two multipliers,
    the cross edge still contains the full numerator v. -/
theorem cross {d u v a b : Nat} (hd : 0 < d) (ha : 0 < a)
    (huv : u.Coprime v) (hub : u.Coprime b) (hav : a.Coprime v) :
    top (d*a*u) (d*b*v) = (b / a.gcd b) * v := by
  let g := a.gcd b
  have hg : 0 < g := Nat.gcd_pos_of_pos_left b ha
  have l : g*(a/g) = a := Nat.mul_div_cancel' (Nat.gcd_dvd_left a b)
  have r : g*(b/g) = b := Nat.mul_div_cancel' (Nat.gcd_dvd_right a b)
  have cv : (a/g).Coprime v := by
    rw [← l] at hav
    exact (Nat.coprime_mul_iff_left.mp hav).2
  have cu : u.Coprime (b/g) := by
    rw [← r] at hub
    exact (Nat.coprime_mul_iff_right.mp hub).2
  have cc : ((a/g)*u).Coprime ((b/g)*v) :=
    ((Nat.coprime_div_gcd_div_gcd hg).mul_right cv).mul_left (cu.mul_right huv)
  have ea : d*a*u = d*g*((a/g)*u) := by rw [← Nat.mul_assoc, Nat.mul_assoc d g, l]
  have eb : d*b*v = d*g*((b/g)*v) := by rw [← Nat.mul_assoc, Nat.mul_assoc d g, r]
  unfold top
  rw [ea,eb,Nat.gcd_mul_left,cc.gcd_eq_one,Nat.mul_one,
      Nat.mul_div_cancel_left _ (Nat.mul_pos hd hg)]

theorem loss {k s : Nat} (lo : 1 ≤ k) (hi : k < s) : s-1 ≤ k*(s-k) := by
  have e : (k-1)*(s-k) + (s-k) = k*(s-k) := by
    rw [← Nat.succ_mul, Nat.succ_eq_add_one, Nat.sub_add_cancel lo]
  have := Nat.mul_le_mul_left (k-1) (show 1 ≤ s-k by omega)
  rw [Nat.mul_one] at this
  omega

/-- Each pair gives a height. A layer of size k contributes its
    factor to k*(s-k) directed pair heights. -/
def mass : List (Nat × Nat) → Nat
  | [] => 1
  | (w,_)::l => w * mass l

def budget (s : Nat) : List (Nat × Nat) → Nat
  | [] => 1
  | (w,k)::l => w^(k*(s-k)) * budget s l

theorem layers {s : Nat} {l : List (Nat × Nat)}
    (good : ∀ x ∈ l, 0 < x.1 ∧ 1 ≤ x.2 ∧ x.2 < s) :
    mass l ^ (s-1) ≤ budget s l := by
  induction l with
  | nil => simp [mass,budget]
  | cons x l ih =>
    obtain ⟨w,k⟩ := x
    have ⟨hw,lo,hi⟩ := good (w,k) (List.mem_cons_self ..)
    rw [mass,budget,Nat.mul_pow]
    exact Nat.mul_le_mul (Nat.pow_le_pow_right hw (loss lo hi))
      (ih (fun y hy => good y (List.mem_cons_of_mem _ hy)))

theorem cap {s T : Nat} {l : List (Nat × Nat)} (hs : 2 ≤ s)
    (good : ∀ x ∈ l, 0 < x.1 ∧ 1 ≤ x.2 ∧ x.2 < s)
    (h : budget s l ≤ T^(s*(s-1))) : mass l ≤ T^s := by
  rw [Nat.pow_mul] at h
  have le := Nat.le_trans (layers good) h
  apply Nat.le_of_not_lt
  intro h'
  exact Nat.not_lt_of_ge le (Nat.pow_lt_pow_left h' (by omega))

#print axioms cross
#print axioms loss
#print axioms layers
#print axioms cap
end ATG.Height
