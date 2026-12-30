import Std

namespace R133

/-- Signed subset transform with accumulated cardinality and total height. -/
def alt (f : Nat → Nat → Int) : List Nat → Nat → Nat → Int
  | [], k, s => f k s
  | a :: xs, k, s => alt f xs k s - alt f xs (k+1) (s+a)

def flip : List Nat → Int → Int
  | [], z => z
  | _ :: xs, z => - flip xs z

theorem flipMul (xs : List Nat) (z : Int) : flip xs z = flip xs 1 * z := by
  induction xs with
  | nil => simp [flip]
  | cons a xs ih => simp [flip, ih, Int.neg_mul]

theorem altZero (f : Nat → Nat → Int) (xs : List Nat) (k s : Nat)
    (hz : ∀ i u, s ≤ u → u ≤ s + xs.sum → f i u = 0) :
    alt f xs k s = 0 := by
  induction xs generalizing k s with
  | nil => exact hz k s (by omega) (by simp)
  | cons a xs ih =>
    simp only [List.sum_cons] at hz
    have h0 := ih k s (by intro i u hlo hhi; exact hz i u hlo (by omega))
    have h1 := ih (k+1) (s+a) (by intro i u hlo hhi; exact hz i u (by omega) (by omega))
    simp [alt, h0, h1]

/-- Every proper subset has weight at least g less than the full subset. -/
theorem fullGap (f : Nat → Nat → Int) (xs : List Nat) (g k s : Nat)
    (hw : ∀ a ∈ xs, g ≤ a)
    (hz : ∀ i u, s ≤ u → u + g ≤ s + xs.sum → f i u = 0) :
    alt f xs k s = flip xs (f (k+xs.length) (s+xs.sum)) := by
  induction xs generalizing k s with
  | nil => simp [alt,flip]
  | cons a xs ih =>
    have ha : g≤a := hw a (by simp)
    have hTail : ∀ v∈xs, g≤v := by intro v hv; exact hw v (by simp [hv])
    simp only [List.sum_cons] at hz
    have h0 := altZero f xs k s (by intro i u hlo hhi; exact hz i u hlo (by omega))
    have h1 := ih (k+1) (s+a) hTail (by intro i u hlo hhi; exact hz i u (by omega) (by omega))
    simp only [alt, flip, h0, h1, Int.zero_sub, List.sum_cons, List.length_cons]
    congr 3 <;> omega

/-- Difference between a small divisor and its extension by the large slot. -/
def deltaEntry (e θ n t : Nat) : Int :=
  if n < 2 then 0 else (if t≤θ then 1 else 0) - (if e+t≤θ then 1 else 0)

theorem crossingStep (xs : List Nat) (e θ g : Nat) (hw : ∀ a∈xs, g≤a)
    (hlen : 2≤xs.length) (small : xs.sum≤θ) (proper : e+xs.sum≤θ+g) :
    alt (deltaEntry e θ) xs 0 0 = flip xs (if θ<e+xs.sum then 1 else 0) := by
  rw [fullGap (deltaEntry e θ) xs g 0 0 hw (by
    intro i u _ hu
    by_cases hn : i<2
    · simp [deltaEntry,hn]
    · simp [deltaEntry,hn,show u≤θ by omega, show e+u≤θ by omega])]
  simp only [Nat.zero_add, deltaEntry, if_neg (by omega : ¬xs.length<2), if_pos small]
  by_cases ht : e+xs.sum≤θ
  · simp [ht, show ¬θ<e+xs.sum by omega]
  · simp [ht, show θ<e+xs.sum by omega]

def sumZ : Nat → (Nat → Int) → Int
  | 0, _ => 0
  | n+1, f => sumZ n f + f n

theorem sumZCongr (n : Nat) (f g : Nat → Int) (h : ∀ j<n, f j=g j) :
    sumZ n f = sumZ n g := by
  induction n with
  | zero => rfl
  | succ n ih =>
    simp only [sumZ, ih (by intro j hj; exact h j (by omega)), h n (by omega)]

theorem sumZMul (n : Nat) (a : Int) (f : Nat → Int) :
    sumZ n (fun j => a*f j) = a*sumZ n f := by
  induction n with
  | zero => simp [sumZ]
  | succ n ih => simp [sumZ,ih,Int.mul_add]

theorem cutLength (u n : Nat) :
    sumZ n (fun j => if j<u then 1 else 0) = (min u n : Nat) := by
  induction n with
  | zero => simp [sumZ]
  | succ n ih =>
    by_cases hj : n<u
    · simp [sumZ,ih,hj,Nat.min_eq_right (by omega : n≤u),
        Nat.min_eq_right (by omega : n+1≤u)]
    · simp [sumZ,ih,hj,Nat.min_eq_left (by omega : u≤n),
        Nat.min_eq_left (by omega : u≤n+1)]

/-- Exact integral on a common integer grid: the surviving step has the full-subset sign. -/
theorem crossingArea (xs : List Nat) (e θ g width : Nat) (hw : ∀ a∈xs, g≤a)
    (hlen : 2≤xs.length) (small : xs.sum≤θ) (proper : e+xs.sum≤θ+g) :
    sumZ width (fun j => alt (deltaEntry e (θ+j)) xs 0 0)
      = flip xs 1 * (min (e+xs.sum-θ) width : Nat) := by
  let u := e+xs.sum-θ
  have h : ∀ j<width, alt (deltaEntry e (θ+j)) xs 0 0
      = flip xs 1 * (if j<u then 1 else 0) := by
    intro j _
    rw [crossingStep xs e (θ+j) g hw hlen (by omega) (by omega), flipMul]
    by_cases hj : j<u
    · have h' : θ+j<e+xs.sum := by dsimp [u] at hj; omega
      simp [hj,h']
    · have h' : ¬θ+j<e+xs.sum := by dsimp [u] at hj; omega
      simp [hj,h']
  calc
    _ = sumZ width (fun j => flip xs 1 * (if j<u then 1 else 0)) :=
      sumZCongr _ _ _ h
    _ = _ := by rw [sumZMul,cutLength]

#print axioms flipMul
#print axioms altZero
#print axioms fullGap
#print axioms crossingStep
#print axioms sumZCongr
#print axioms sumZMul
#print axioms cutLength
#print axioms crossingArea

end R133
