import Lean

/-! Equal coordinate sums isolate the diagonal of a product of
    oppositely triangular evaluation maps. Each triple records
    a left output, the input label, and a right output. -/
namespace ATG.MatchedSums
abbrev Step := Nat × Nat × Nat
def low (a : Step) := a.1
def mid (a : Step) := a.2.1
def high (a : Step) := a.2.2
def allowed (a : Step) := low a ≤ mid a ∧ mid a ≤ high a

theorem bound (xs : List Step) (h : ∀ a ∈ xs, allowed a) :
    (xs.map low).sum ≤ (xs.map high).sum := by
  induction xs with
  | nil => exact Nat.le_refl _
  | cons a as ih =>
    have h0 := h a (by simp)
    have h1 := ih (fun x hx => h x (by simp [hx]))
    simp only [List.map_cons, List.sum_cons]
    exact Nat.add_le_add (Nat.le_trans h0.1 h0.2) h1

theorem isolate (xs : List Step) (h : ∀ a ∈ xs, allowed a)
    (eq : (xs.map low).sum = (xs.map high).sum) :
    xs.map low = xs.map mid ∧ xs.map high = xs.map mid := by
  induction xs with
  | nil => exact ⟨rfl,rfl⟩
  | cons a as ih =>
    have h0 := h a (by simp)
    have h1 : ∀ x ∈ as, allowed x := fun x hx => h x (by simp [hx])
    have le := bound as h1
    unfold allowed at h0
    simp only [List.map_cons, List.sum_cons] at eq
    obtain ⟨l,r⟩ := ih h1 (by omega)
    have e1 : low a = mid a := by omega
    have e2 : high a = mid a := by omega
    simp only [List.map_cons, e1, e2, l, r, and_self]

theorem range_bound (xs : List Step) (m : Nat)
    (h : ∀ a ∈ xs, mid a ≤ m) :
    (xs.map mid).sum ≤ xs.length*m := by
  induction xs with
  | nil => simp
  | cons a as ih =>
    have ha := h a (by simp)
    have hs := ih (fun x hx => h x (by simp [hx]))
    simp only [List.map_cons, List.sum_cons, List.length_cons, Nat.add_mul, Nat.one_mul]
    omega

#print axioms bound
#print axioms isolate
#print axioms range_bound
end ATG.MatchedSums
