import Std

/-! Signed short divisor masks. No analytic inequality is assumed in this file. -/
namespace ATG.R121.Bands

def bin : Nat → Nat → Nat
  | _, 0 => 1
  | 0, _+1 => 0
  | n+1, k+1 => bin n k + bin n (k+1)

def exactMask (n : Nat) : Int := if n = 0 then 1 else 0

/-- Inclusion-exclusion through k factors, by conditioning on the last factor. -/
def short : Nat → Nat → Int
  | _, 0 => 1
  | 0, _+1 => 1
  | n+1, k+1 => short n (k+1) - short n k

theorem diff (n k : Nat) :
    short (n+1) k = (-1:Int)^k * bin n k := by
  induction n generalizing k with
  | zero =>
    cases k with
    | zero => rfl
    | succ k =>
      have h : short 0 k = 1 := by cases k <;> rfl
      simp [short, h, bin]
  | succ n ih =>
    cases k with
    | zero => simp [bin, short]
    | succ k =>
      rw [short, ih, ih, bin, Int.pow_succ, Int.natCast_add]
      grind

theorem error (n k : Nat) :
    (short n k - exactMask n).natAbs ≤ bin n (k+1) := by
  cases n with
  | zero => cases k <;> simp [short, exactMask, bin]
  | succ n =>
    rw [diff]
    simp only [exactMask, Nat.succ_ne_zero, ↓reduceIte, Int.sub_zero, Int.natAbs_mul,
      Int.natAbs_pow, Int.natAbs_neg, Int.natAbs_one, Nat.one_pow, Nat.one_mul, Int.natAbs_natCast]
    rw [bin]
    omega

theorem total (n k : Nat) : (short n k).natAbs ≤ 2^n := by
  induction n generalizing k with
  | zero => cases k <;> exact Nat.le_refl _
  | succ n ih =>
    cases k with
    | zero =>
      rw [short]
      exact Nat.one_le_pow _ _ (by decide)
    | succ k =>
      rw [short, Nat.pow_succ]
      have h := Int.natAbs_sub_le (short n (k+1)) (short n k)
      have a := ih (k+1)
      have b := ih k
      omega

/-- Positive sum of the same ranks that occur in the signed mask. -/
def rankSum (n : Nat) : Nat → Nat
  | 0 => bin n 0
  | k+1 => rankSum n k + bin n (k+1)

theorem pascalPrefix (n k : Nat) :
    rankSum (n+1) (k+1) = rankSum n (k+1) + rankSum n k := by
  induction k with
  | zero => simp [rankSum,bin]; omega
  | succ k ih =>
    rw [rankSum,ih,bin]
    simp only [rankSum]
    omega

theorem shortBound (n k : Nat) : (short n k).natAbs ≤ rankSum n k := by
  induction n generalizing k with
  | zero =>
    have h : short 0 k = 1 := by cases k <;> rfl
    rw [h]
    clear h
    induction k with
    | zero => decide
    | succ k ih => rw [rankSum,bin]; omega
  | succ n ih =>
    cases k with
    | zero => exact Nat.le_refl _
    | succ k =>
      rw [short,pascalPrefix]
      exact Nat.le_trans (Int.natAbs_sub_le _ _) (Nat.add_le_add (ih (k+1)) (ih k))

abbrev Band := Nat × Nat

def whole (b : List Band) := (b.map fun t => exactMask t.1).prod
def approxMask (b : List Band) := (b.map fun t => short t.1 t.2).prod

/-- The smaller-prime bands to the right are still tested exactly. -/
def cost : List Band → Nat
  | [] => 0
  | (n,k)::bs => bin n (k+1) * (whole bs).natAbs + rankSum n k * cost bs

theorem telescope (bs : List Band) :
    (approxMask bs - whole bs).natAbs ≤ cost bs := by
  induction bs with
  | nil => decide
  | cons t bs ih =>
    rcases t with ⟨n,k⟩
    rw [cost]
    change (short n k * approxMask bs - exactMask n * whole bs).natAbs ≤ _
    rw [show short n k * approxMask bs - exactMask n * whole bs =
       (short n k - exactMask n) * whole bs + short n k * (approxMask bs - whole bs) by grind]
    refine Nat.le_trans (Int.natAbs_add_le _ _) ?_
    rw [Int.natAbs_mul, Int.natAbs_mul]
    exact Nat.add_le_add (Nat.mul_le_mul_right _ (error n k)) (Nat.mul_le_mul (shortBound n k) ih)

/-- Multiply every divisor in the short mask by the extra marked prime.
    At the derivative main term the two contributions cancel. -/
def mob (f : Nat → Rat) (a : Nat) : List Nat → Rat
  | [] => f a
  | p::ps => mob f a ps - mob f (a*p) ps

theorem cancel (f : Nat → Rat) (p : Nat)
    (same : ∀ a, f (a*p) = f a) (ps : List Nat) (a : Nat) :
    mob f (a*p) ps = mob f a ps := by
  induction ps generalizing a with
  | nil => exact same a
  | cons q ps ih =>
    rw [mob, mob, ih a, show a*p*q = a*q*p by grind, ih (a*q)]

theorem zero (f : Nat → Rat) (p : Nat)
    (same : ∀ a, f (a*p) = f a) (ps : List Nat) (a : Nat) :
    mob f a (p::ps) = 0 := by
  rw [mob, cancel f p same]
  grind

#print axioms diff
#print axioms error
#print axioms total
#print axioms pascalPrefix
#print axioms shortBound
#print axioms telescope
#print axioms cancel
#print axioms zero
end ATG.R121.Bands
