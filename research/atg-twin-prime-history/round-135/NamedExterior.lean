import Std

namespace R135

/-- A cell can be an orientation together with any tuple of actual labels. -/
def total {α : Type} (xs : List α) (v : α → Int) : Int :=
  match xs with
  | [] => 0
  | x :: ys => v x + total ys v

def mag (v : Int) : Int := if 0 ≤ v then v else -v
def readSign (b : Bool) (v : Int) : Int := if b then v else -v

theorem oneUpper (b : Bool) (v : Int) : readSign b v ≤ mag v := by
  cases b <;> unfold readSign mag <;> simp only [Bool.false_eq_true, ↓reduceIte] <;>
    split <;> omega

theorem oneExact (v : Int) : readSign (decide (0 ≤ v)) v = mag v := by
  by_cases h : 0 ≤ v <;> simp [readSign, mag, h]

theorem allUpper {α : Type} (xs : List α) (v : α → Int) (f : α → Bool) :
    total xs (fun x => readSign (f x) (v x)) ≤ total xs (fun x => mag (v x)) := by
  induction xs with
  | nil => exact Int.le_refl _
  | cons x ys ih => exact Int.add_le_add (oneUpper _ _) ih

theorem allExact {α : Type} (xs : List α) (v : α → Int) :
    total xs (fun x => readSign (decide (0 ≤ v x)) (v x)) =
    total xs (fun x => mag (v x)) := by simp only [oneExact]

/-- Varying all tables, not just products of functions on individual labels. -/
theorem tableCharacterization {α : Type} (xs : List α) (v : α → Int) (e : Int) :
    (∀ f : α → Bool, total xs (fun x => readSign (f x) (v x)) ≤ e) ↔
    total xs (fun x => mag (v x)) ≤ e := by
  constructor
  · intro h
    have h' := h (fun x => decide (0 ≤ v x))
    rwa [allExact] at h'
  · intro h f
    exact Int.le_trans (allUpper xs v f) h

theorem oneGap (i o j : Int) : i ≤ mag (o-i) + mag (o-j) + mag j := by
  unfold mag
  split <;> split <;> split <;> omega

theorem sumGap {α : Type} (xs : List α) (i o j : α → Int) :
    total xs i ≤ total xs (fun x => mag (o x-i x)) +
      total xs (fun x => mag (o x-j x)) + total xs (fun x => mag (j x)) := by
  induction xs with
  | nil => simp [total]
  | cons x ys ih =>
    simp only [total]
    have hx := oneGap (i x) (o x) (j x)
    omega

/-- If the true signed exterior nearly balances the protected credit on
    all tables, but a proposed exterior has small incident mass, some single
    table witnesses the missing amount. Integers may use any common scale. -/
theorem separatingTable {α : Type} (xs : List α) (i o j : α → Int) (e d : Int)
    (ht : ∀ f : α → Bool, total xs (fun x => readSign (f x) (o x-i x)) ≤ e)
    (hj : total xs (fun x => mag (j x)) ≤ d) :
    ∃ f : α → Bool,
      total xs i - e - d ≤ total xs (fun x => readSign (f x) (o x-j x)) := by
  refine ⟨fun x => decide (0 ≤ o x - j x), ?_⟩
  have ho := (tableCharacterization xs (fun x => o x-i x) e).mp ht
  have hh := sumGap xs i o j
  change total xs i - e - d ≤
    total xs (fun x => readSign (decide (0 ≤ (fun y => o y-j y) x)) ((fun y => o y-j y) x))
  rw [allExact]
  omega

#print axioms oneUpper
#print axioms oneExact
#print axioms allUpper
#print axioms allExact
#print axioms tableCharacterization
#print axioms oneGap
#print axioms sumGap
#print axioms separatingTable
end R135
