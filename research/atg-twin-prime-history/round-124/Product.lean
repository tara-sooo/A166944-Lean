import Std

/-! Inclusion-exclusion cut off by the product. The integer lo denotes
the first excluded product. The proof works for a list of slots. -/
namespace ATG.R124.Product

def signed (lo a : Nat) : List Nat → Int
  | [] => if a < lo then 1 else 0
  | q :: qs => signed lo a qs - signed lo (a*q) qs

def count (lo hi a : Nat) : List Nat → Nat
  | [] => if lo ≤ a ∧ a < hi then 1 else 0
  | q :: qs => count lo hi a qs + count lo hi (a*q) qs

theorem bound (lo a : Nat) (ps : List Nat) :
    (signed lo a ps).natAbs ≤ count 0 lo a ps := by
  induction ps generalizing a with
  | nil => simp only [signed, count]; split <;> simp_all
  | cons q qs ih =>
    rw [signed, count]
    exact Nat.le_trans (Int.natAbs_sub_le _ _) (Nat.add_le_add (ih a) (ih (a*q)))

/-- Pair the subsets omitting p with those containing it. Only a product
that crosses the cut can contribute. Count the larger product. -/
theorem crossing (lo hi p : Nat) (pos : 0 < p)
    (cover : ∀ a, a < lo → a*p < hi) (ps : List Nat) (a : Nat) :
    (signed lo a ps - signed lo (a*p) ps).natAbs ≤ count lo hi (a*p) ps := by
  induction ps generalizing a with
  | nil =>
    simp only [signed, count]
    have h : a ≤ a*p := Nat.le_mul_of_pos_right a pos
    have c := cover a
    split <;> split <;> split <;> simp <;> omega
  | cons q qs ih =>
    rw [signed, signed, count, show a*p*q = a*q*p by grind]
    rw [show signed lo a qs - signed lo (a*q) qs -
        (signed lo (a*p) qs - signed lo (a*q*p) qs) =
        (signed lo a qs - signed lo (a*p) qs) -
        (signed lo (a*q) qs - signed lo (a*q*p) qs) by omega]
    exact Nat.le_trans (Int.natAbs_sub_le _ _) (Nat.add_le_add (ih a) (ih (a*q)))

structure Band where
  lo : Nat
  hi : Nat
  ps : List Nat
  unit : 1 < lo
  good : ∀ p ∈ ps, 0 < p ∧ ∀ a, a < lo → a*p < hi

def exactMask (b : Band) : Int := if b.ps.isEmpty then 1 else 0
def mask (b : Band) := signed b.lo 1 b.ps
def mass (b : Band) := count 0 b.lo 1 b.ps
def strip (b : Band) := count b.lo b.hi 1 b.ps

theorem error (b : Band) : (mask b - exactMask b).natAbs ≤ strip b := by
  cases h : b.ps with
  | nil => simp [mask, exactMask, strip, h, signed, count, b.unit]
  | cons p ps =>
    have hp := b.good p (by simp [h])
    simp only [mask, exactMask, strip, h, signed, count, List.isEmpty_cons,
      Bool.false_eq_true, ↓reduceIte, Int.sub_zero]
    exact Nat.le_trans (crossing b.lo b.hi p hp.1 hp.2 ps 1) (Nat.le_add_left _ _)

def whole (bs : List Band) := (bs.map exactMask).prod
def approxMask (bs : List Band) := (bs.map mask).prod
def cost : List Band → Nat
  | [] => 0
  | b :: bs => strip b * (whole bs).natAbs + mass b * cost bs

theorem telescope (bs : List Band) :
    (approxMask bs - whole bs).natAbs ≤ cost bs := by
  induction bs with
  | nil => decide
  | cons b bs ih =>
    rw [cost]
    change (mask b * approxMask bs - exactMask b * whole bs).natAbs ≤ _
    rw [show mask b * approxMask bs - exactMask b * whole bs =
         (mask b - exactMask b) * whole bs + mask b * (approxMask bs - whole bs) by grind]
    refine Nat.le_trans (Int.natAbs_add_le _ _) ?_
    rw [Int.natAbs_mul, Int.natAbs_mul]
    exact Nat.add_le_add (Nat.mul_le_mul_right _ (error b))
      (Nat.mul_le_mul (bound b.lo 1 b.ps) ih)

def cap (j : Nat) := 33+4*j
/-- In units 1/225 of the exponent at the top of the current band. -/
def reserve (j : Nat) := 240 * cap j + 64

theorem step (j : Nat) :
    16*reserve j = 16*225*cap j + reserve (j+1) ∧
    225*(cap j+1) ≤ reserve j := by
  unfold reserve cap
  omega

theorem room : reserve 0 < 225*36 ∧ 49*3650 + 100*36 < 50*3650 := by decide

#print axioms bound
#print axioms crossing
#print axioms error
#print axioms telescope
#print axioms step
#print axioms room

end ATG.R124.Product
