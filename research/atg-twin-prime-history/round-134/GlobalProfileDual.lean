import Std

namespace R134

/-- A signed pair of candidate score coefficients, and a nonnegative
    ordinary product-cell multiplicity. -/
structure Cell where
  ordinary : Nat
  pCoeff : Int
  aCoeff : Int
  pLoad : Nat
  aLoad : Nat

def envelope (c : Cell) : Int :=
  (c.ordinary : Int) * max 0 (max c.pCoeff c.aCoeff)

def witness (c : Cell) : Int :=
  (c.pLoad : Int) * c.pCoeff + (c.aLoad : Int) * c.aCoeff

def isum {α : Type} (f : α → Int) : List α → Int
  | [] => 0
  | r :: rs => f r + isum f rs

theorem cellUpper {k : Nat} {c : Cell} (h : c.pLoad+c.aLoad ≤ k*c.ordinary) :
    witness c ≤ (k : Int)*envelope c := by
  let t := max 0 (max c.pCoeff c.aCoeff)
  have ht : 0 ≤ t := Int.le_max_left _ _
  have hp : c.pCoeff ≤ t :=
    Int.le_trans (Int.le_max_left _ _) (Int.le_max_right _ _)
  have ha : c.aCoeff ≤ t :=
    Int.le_trans (Int.le_max_right _ _) (Int.le_max_right _ _)
  have hr : (c.pLoad : Int)+(c.aLoad : Int) ≤ (k : Int)*(c.ordinary : Int) := by
    exact_mod_cast h
  calc
    witness c ≤ (c.pLoad : Int)*t + (c.aLoad : Int)*t := by
      exact Int.add_le_add
        (Int.mul_le_mul_of_nonneg_left hp (by omega))
        (Int.mul_le_mul_of_nonneg_left ha (by omega))
    _ = ((c.pLoad : Int)+(c.aLoad : Int))*t := (Int.add_mul _ _ _).symm
    _ ≤ ((k : Int)*(c.ordinary : Int))*t := Int.mul_le_mul_of_nonneg_right hr ht
    _ = (k : Int)*envelope c := Int.mul_assoc _ _ _

theorem outsideUpper (k : Nat) (xs : List Cell)
    (cap : ∀ c ∈ xs, c.pLoad+c.aLoad ≤ k*c.ordinary) :
    isum witness xs ≤ (k : Int)*isum envelope xs := by
  induction xs with
  | nil => simp [isum]
  | cons c cs ih =>
    have h0 := cellUpper (cap c (by simp))
    have h1 := ih (by intro y hy; exact cap y (by simp [hy]))
    simp only [isum, Int.mul_add]
    exact Int.add_le_add h0 h1

/-- Weak duality with a protected negative part. Integers may represent
    any common rational scale. No sign is discarded in the witness. -/
theorem protectedBudget (k : Nat) (xs : List Cell) (base pin err : Int)
    (cap : ∀ c ∈ xs, c.pLoad+c.aLoad ≤ k*c.ordinary)
    (total : base-err ≤ isum witness xs-pin) :
    base+pin-err ≤ (k : Int)*isum envelope xs := by
  have hu := outsideUpper k xs cap
  omega

/-- If a proposed positive-only bound falls below the conservation
    budget, the alleged signed transfer must fail in that witness. -/
theorem requiredDebit (k : Nat) (xs : List Cell) (base pin ub : Int)
    (cap : ∀ c ∈ xs, c.pLoad+c.aLoad ≤ k*c.ordinary)
    (bound : (k : Int)*isum envelope xs ≤ ub) :
    base+pin-ub ≤ base-(isum witness xs-pin) := by
  have hu := outsideUpper k xs cap
  omega

#print axioms cellUpper
#print axioms outsideUpper
#print axioms protectedBudget
#print axioms requiredDebit
end R134
