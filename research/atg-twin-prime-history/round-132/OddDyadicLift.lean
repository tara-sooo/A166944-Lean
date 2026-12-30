import Std

namespace R132

/-- Double the current argument until it leaves the prefix, or fuel expires. -/
def liftTo (x : Nat) : Nat → Nat → Nat
  | 0, m => m
  | k+1, m => if m ≤ x then liftTo x k (2*m) else m

theorem twicePow (i m : Nat) : 2^(i+1)*m = 2*(2^i*m) := by
  rw [Nat.pow_succ]
  ac_rfl

theorem liftPower (x k m : Nat) : ∃ i, liftTo x k m = 2^i*m := by
  induction k generalizing m with
  | zero => exact ⟨0, by simp [liftTo]⟩
  | succ k ih =>
    by_cases h : m ≤ x
    · obtain ⟨i,hi⟩ := ih (2*m)
      refine ⟨i+1, ?_⟩
      simp only [liftTo,if_pos h,hi,twicePow]
      ac_rfl
    · exact ⟨0, by simp [liftTo,h]⟩

theorem liftWindow (x k m : Nat) (hp : 0<m) (hu : m≤2*x)
    (hf : x<m+k) : x<liftTo x k m ∧ liftTo x k m≤2*x := by
  induction k generalizing m with
  | zero => simpa [liftTo] using And.intro (by omega : x<m) hu
  | succ k ih =>
    by_cases h : m≤x
    · simpa [liftTo,h] using ih (2*m) (by omega) (by omega) (by omega)
    · simp only [liftTo,if_neg h]
      omega

theorem oddCoreUnique (i j m n : Nat) (hm : m%2=1) (hn : n%2=1)
    (eq : 2^i*m=2^j*n) : m=n := by
  induction i generalizing j with
  | zero =>
    cases j with
    | zero => simpa using eq
    | succ j =>
      rw [twicePow] at eq
      simp only [Nat.pow_zero,Nat.one_mul] at eq
      omega
  | succ i ih =>
    cases j with
    | zero =>
      rw [twicePow] at eq
      simp only [Nat.pow_zero,Nat.one_mul] at eq
      omega
    | succ j =>
      rw [twicePow,twicePow] at eq
      exact ih j (by omega)

theorem liftInjectOnOdd (x k m n : Nat) (hm : m%2=1) (hn : n%2=1)
    (eq : liftTo x k m=liftTo x k n) : m=n := by
  obtain ⟨i,hi⟩ := liftPower x k m
  obtain ⟨j,hj⟩ := liftPower x k n
  exact oddCoreUnique i j m n hm hn (hi.symm.trans (eq.trans hj))

theorem liftInvariant (E : Nat → Prop) (he : ∀ m, E (2*m) ↔ E m)
    (x k m : Nat) : E (liftTo x k m) ↔ E m := by
  induction k generalizing m with
  | zero => rfl
  | succ k ih =>
    by_cases h : m ≤ x
    · simpa only [liftTo,if_pos h] using (ih (2*m)).trans (he m)
    · simp only [liftTo,if_neg h]

theorem invariantOddInjection (E : Nat → Prop) (he : ∀ m, E (2*m) ↔ E m)
    (x : Nat) : ∃ f : Nat → Nat,
      (∀ m, 0<m → m≤x → E m → x<f m ∧ f m≤2*x ∧ E (f m)) ∧
      (∀ m n, m%2=1 → n%2=1 → f m=f n → m=n) := by
  refine ⟨liftTo x (x+1), ?_, ?_⟩
  · intro m pos lo mem
    have h := liftWindow x (x+1) m pos (by omega) (by omega)
    exact ⟨h.1,h.2,(liftInvariant E he x (x+1) m).mpr mem⟩
  · exact liftInjectOnOdd x (x+1)

#print axioms twicePow
#print axioms liftPower
#print axioms liftWindow
#print axioms oddCoreUnique
#print axioms liftInjectOnOdd
#print axioms liftInvariant
#print axioms invariantOddInjection

end R132
