import Lean

/-! The finite kernel for the same-direction triangular interpolation.
    Both outside outputs are bounded by the same input label. The two
    equal-total projections isolate each diagonal. The frequency lemma
    checks the exact denominator exponent, with zero frequencies allowed. -/
namespace ATG.FrequencyType

private theorem sum_map_le {α : Type} (xs : List α) (f g : α → Nat)
    (h : ∀ x ∈ xs, f x ≤ g x) : (xs.map f).sum ≤ (xs.map g).sum := by
  induction xs with
  | nil => simp
  | cons a as ih =>
    have ha := h a (by simp)
    have ht := ih (fun x hx => h x (by simp [hx]))
    simpa only [List.map_cons, List.sum_cons] using Nat.add_le_add ha ht

private theorem equal_map_of_equal_sums {α : Type} (xs : List α) (f g : α → Nat)
    (h : ∀ x ∈ xs, f x ≤ g x)
    (eq : (xs.map f).sum = (xs.map g).sum) : xs.map f = xs.map g := by
  induction xs with
  | nil => rfl
  | cons a as ih =>
    have ha := h a (by simp)
    have ht : ∀ x ∈ as, f x ≤ g x := fun x hx => h x (by simp [hx])
    have hle := sum_map_le as f g ht
    simp only [List.map_cons, List.sum_cons] at eq
    have hhead : f a = g a := by omega
    have htail : (as.map f).sum = (as.map g).sum := by omega
    simp only [List.map_cons, hhead, ih ht htail]

abbrev Step := Nat × Nat × Nat

def lout (a : Step) : Nat := a.1
def input (a : Step) : Nat := a.2.1
def rout (a : Step) : Nat := a.2.2

def allowed (a : Step) : Prop := lout a ≤ input a ∧ rout a ≤ input a

/-- The centre fixes both outside index sums to the type's input total. -/
theorem same_direction_isolate (xs : List Step) (h : ∀ a ∈ xs, allowed a)
    (e₁ : (xs.map lout).sum = (xs.map input).sum)
    (e₂ : (xs.map rout).sum = (xs.map input).sum) :
    xs.map lout = xs.map input ∧ xs.map rout = xs.map input := by
  exact ⟨equal_map_of_equal_sums xs lout input (fun a ha => (h a ha).1) e₁,
    equal_map_of_equal_sums xs rout input (fun a ha => (h a ha).2) e₂⟩

/-- Each unordered pair contributes the later, hence smaller, frequency. -/
theorem later_is_min (early late : Nat) (h : late ≤ early) : min early late = late :=
  Nat.min_eq_right h

private theorem const_sum (xs : List Nat) (n : Nat) :
    (xs.map (fun _ => n)).sum = xs.length * n := by
  induction xs with
  | nil => simp
  | cons a as ih =>
    simp only [List.map_cons, List.sum_cons, ih, List.length_cons, Nat.succ_mul]
    omega

/-- The entire exponent charged to one label is never more than D*n. -/
theorem min_exponent_bound (others : List Nat) (n D : Nat)
    (hD : others.length ≤ D) :
    (others.map (fun k => min n k)).sum ≤ D*n := by
  have h := sum_map_le others (fun k => min n k) (fun _ => n)
    (fun k _ => Nat.min_le_left n k)
  rw [const_sum others n] at h
  exact Nat.le_trans h (Nat.mul_le_mul_right n hD)

/-- In frequency order, prefix frequencies at least n contribute n. -/
private theorem min_before (xs : List Nat) (n : Nat)
    (h : ∀ a ∈ xs, n ≤ a) :
    (xs.map (fun k => min n k)).sum = xs.length*n := by
  induction xs with
  | nil => simp
  | cons a as ih =>
    have ha := h a (by simp)
    have ht := ih (fun x hx => h x (by simp [hx]))
    simp only [List.map_cons, List.sum_cons, Nat.min_eq_left ha, ht, List.length_cons,
      Nat.succ_mul]
    omega

/-- In frequency order, suffix frequencies at most n contribute themselves. -/
private theorem min_after (xs : List Nat) (n : Nat)
    (h : ∀ a ∈ xs, a ≤ n) :
    (xs.map (fun k => min n k)).sum = xs.sum := by
  induction xs with
  | nil => rfl
  | cons a as ih =>
    have ha := h a (by simp)
    have ht := ih (fun x hx => h x (by simp [hx]))
    simp only [List.map_cons, List.sum_cons, Nat.min_eq_right ha, ht]

/-- For a label of frequency n, its exact combined pair exponent in a
    frequency-sorted order is (#earlier)*n + sum(later). -/
theorem sorted_exponent_eq (before after : List Nat) (n : Nat)
    (hbefore : ∀ a ∈ before, n ≤ a) (hafter : ∀ a ∈ after, a ≤ n) :
    ((before ++ after).map (fun k => min n k)).sum = before.length*n + after.sum := by
  simp only [List.map_append, List.sum_append, min_before before n hbefore,
    min_after after n hafter]

/-- Exact sorted exponent and its nonpositive residual relative to degree D. -/
theorem sorted_exponent_bound (before after : List Nat) (n D : Nat)
    (hbefore : ∀ a ∈ before, n ≤ a) (hafter : ∀ a ∈ after, a ≤ n)
    (hD : before.length + after.length ≤ D) :
    before.length*n + after.sum ≤ D*n := by
  rw [← sorted_exponent_eq before after n hbefore hafter]
  apply min_exponent_bound
  simpa only [List.length_append] using hD

/-- The signed residual exponent of the reduced denominator for two
    same-direction legs is nonpositive, including the zero-frequency case. -/
theorem denominator_residual_nonpositive (others : List Nat) (n m D : Nat)
    (hlen : others.length = m-1) (hD : m-1 ≤ D) :
    (2 : Int) * Int.ofNat (others.map (fun k => min n k)).sum -
      2 * Int.ofNat (D*n) ≤ 0 := by
  have hlenD : others.length ≤ D := by rw [hlen]; exact hD
  have hb := min_exponent_bound others n D hlenD
  have hc : Int.ofNat (others.map (fun k => min n k)).sum ≤ Int.ofNat (D*n) :=
    Int.ofNat_le.mpr hb
  omega

#print axioms same_direction_isolate
#print axioms later_is_min
#print axioms min_exponent_bound
#print axioms sorted_exponent_eq
#print axioms sorted_exponent_bound
#print axioms denominator_residual_nonpositive

end ATG.FrequencyType
