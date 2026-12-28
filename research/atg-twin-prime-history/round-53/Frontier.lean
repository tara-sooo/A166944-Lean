import PrimeHistoryEnvelope

/-! Counts of disjoint stops in a complete history. We count occurrences,
    so identifying equal prime labels can only reduce the count. -/
namespace ATG.Frontier
open ATG.Envelope

/-- A cut of a history on n with full terminal list V, recording r stops
    at values at least y. A stop retains all the leaves below it. -/
inductive Cut (y : Nat) : Nat → List Nat → Nat → Prop where
  | skip {n V} (h : History n V) : Cut y n V 0
  | stop {n V} (h : History n V) (big : y ≤ n) : Cut y n V 1
  | product {a b A B r s} (ca : Cut y a A r) (cb : Cut y b B s) :
      Cut y (a*b) (A++B) (r+s)
  | low {k a b A B r s} (hp : IsPrime (6*k+5)) (ha : 2 ≤ a) (hb : 2 ≤ b)
      (eqn : a*b=6*k+7) (ca : Cut y a A r) (cb : Cut y b B s) :
      Cut y (6*k+5) (A++B) (r+s)
  | high {k a b A B r s} (hp : IsPrime (6*k+7)) (ha : 2 ≤ a) (hb : 2 ≤ b)
      (eqn : a*b=6*k+5) (ca : Cut y a A r) (cb : Cut y b B s) :
      Cut y (6*k+7) (A++B) (r+s)

theorem original {y n V r} (c : Cut y n V r) : History n V := by
  induction c with
  | skip h | stop h _ => exact h
  | product _ _ a b => exact .product a b
  | low hp ha hb eq _ _ a b => exact .splitLow hp ha hb eq a b
  | high hp ha hb eq _ _ a b => exact .splitHigh hp ha hb eq a b

theorem capacity {y n V r} (c : Cut y n V r) : y^r ≤ mass V := by
  induction c with
  | skip h =>
    have hu := history_unit h
    have lo := envelope_bound h
    rw [Nat.pow_zero]
    unfold UnitSix at hu
    omega
  | stop h big =>
    rw [Nat.pow_one]
    exact Nat.le_trans big (envelope_bound h)
  | product _ _ a b | low _ _ _ _ _ _ a b | high _ _ _ _ _ _ a b =>
    rw [Nat.pow_add, mass_append]
    exact Nat.mul_le_mul a b

theorem degree {y n V r k} (c : Cut y n V r) (hy : 1 ≤ y)
    (small : mass V < y^(k+1)) : r ≤ k := by
  have hc := capacity c
  apply Nat.le_of_not_gt
  intro bad
  have := Nat.pow_le_pow_right hy (show k+1 ≤ r from bad)
  omega

/-- A large-band factor cannot have a child in the same band. -/
theorem noRepeat {y n a b : Nat} (hy : 2 ≤ y) (hn : n ≤ 2*y)
    (hb : 5 ≤ b) (h : a*b ≤ n+2) : a ≤ y := by
  have := Nat.mul_le_mul_left a hb
  omega

def budget (n : Nat) := max 1 (n-1)

private theorem two {a b n : Nat} (ha : 2 ≤ a) (hb : 2 ≤ b)
    (h : a*b ≤ n+2) : budget a * budget b ≤ budget n := by
  obtain ⟨u,rfl⟩ := Nat.exists_eq_add_of_le ha
  obtain ⟨v,rfl⟩ := Nat.exists_eq_add_of_le hb
  have h1 : budget (2+u) = 1+u := by unfold budget; omega
  have h2 : budget (2+v) = 1+v := by unfold budget; omega
  rw [h1,h2]
  unfold budget
  simp only [Nat.add_mul,Nat.mul_add,Nat.mul_one,Nat.one_mul] at h ⊢
  omega

private theorem product_le {a b A B} (ha : History a A) (hb : History b B) :
    budget a * budget b ≤ budget (a*b) := by
  by_cases e : a = 1
  · subst a; rw [show budget 1 = 1 from rfl, Nat.one_mul,Nat.one_mul]; exact Nat.le_refl _
  by_cases f : b = 1
  · subst b; rw [show budget 1 = 1 from rfl, Nat.mul_one,Nat.mul_one]; exact Nat.le_refl _
  have ua := history_unit ha
  have ub := history_unit hb
  unfold UnitSix at ua ub
  exact two (by omega) (by omega) (by omega)

/-- Unlike the envelope estimate, this cap uses only the root itself. -/
theorem direct {y n V r} (c : Cut (y+1) n V r) : y^r ≤ budget n := by
  induction c with
  | skip h =>
    rw [Nat.pow_zero]
    unfold budget
    omega
  | stop h big =>
    rw [Nat.pow_one]
    unfold budget
    omega
  | product a b ia ib =>
    rw [Nat.pow_add]
    exact Nat.le_trans (Nat.mul_le_mul ia ib) (product_le (original a) (original b))
  | low hp ha hb eq a b ia ib | high hp ha hb eq a b ia ib =>
    rw [Nat.pow_add]
    exact Nat.le_trans (Nat.mul_le_mul ia ib) (two ha hb (by omega))

theorem directDegree {y n V r k} (c : Cut (y+1) n V r)
    (hy : 2 ≤ y) (small : n ≤ y^(k+1)) : r ≤ k := by
  have hc := direct c
  have large : 2 ≤ y^(k+1) :=
    Nat.le_trans hy (by simpa using Nat.pow_le_pow_right (show 1 ≤ y by omega) (show 1 ≤ k+1 by omega))
  apply Nat.le_of_not_gt
  intro bad
  have := Nat.pow_le_pow_right (show 1 ≤ y by omega) (show k+1 ≤ r from bad)
  unfold budget at hc
  omega

#print axioms original
#print axioms capacity
#print axioms degree
#print axioms noRepeat
#print axioms direct
#print axioms directDegree
end ATG.Frontier
