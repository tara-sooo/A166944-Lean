import ActualPair

/-!
Concrete matrices of the two stars in ActualPair.
The first eight upper labels are 7, the last is 181. Clear H = I - A D₊⁻¹
by 1267 = 7 * 181. The second tree has one extra closure on [0,7].
-/

namespace ATG.ActualPair

/-- Every leaf is upper. Thus there is no diagonal entry in H.
    The full closure has opposite signs in the two trees. -/
def entry (second : Bool) (i j : Nat) : Int :=
  if i = 8 then
    if j = 0 then (if second then -362 else 362) else 0
  else if j = i + 1 then
    if j = 8 then -7 else -181
  else if second && i == 7 && j == 0 then -362
  else 0

def power (second : Bool) : Nat → Nat → Nat → Int
  | 0, i, j => if i = j then 1 else 0
  | k+1, i, j =>
    if i = 8 then (if second then -362 else 362) * power second k 0 j
    else if i = 7 then
      (if second then -362 * power second k 0 j else 0) + (-7) * power second k 8 j
    else -181 * power second k (i+1) j

theorem matrix_product (second : Bool) (k i j : Nat) (hi : i < 9) :
    power second (k+1) i j =
    ((List.range 9).map (fun t => entry second i t * power second k t j)).sum := by
  have : i = 0 ∨ i = 1 ∨ i = 2 ∨ i = 3 ∨ i = 4 ∨ i = 5 ∨ i = 6 ∨ i = 7 ∨ i = 8 := by omega
  rcases this with rfl|rfl|rfl|rfl|rfl|rfl|rfl|rfl|rfl <;> cases second <;>
    simp [power, entry, List.range_succ]

def tr (second : Bool) (k : Nat) : Int :=
  ((List.range 9).map (fun i => power second k i i)).sum

theorem seven_zero :
    (List.range 7).map (fun i => tr false (i+1)) = List.replicate 7 0 ∧
    (List.range 7).map (fun i => tr true (i+1)) = List.replicate 7 0 := by
  decide +kernel

theorem eight_and_nine :
    tr false 8 = 0 ∧ tr true 8 = 16 * 181^8 ∧
    tr false 9 = 126 * 181^8 ∧ tr true 9 = -126 * 181^8 := by
  decide +kernel

/-- Cross multiplication after undoing the common denominator. -/
theorem actual_gap :
    (tr true 8 - tr false 8) * 5764801 = 16 * (1267 : Int)^8 := by
  rw [eight_and_nine.1, eight_and_nine.2.1]
  decide

#print axioms matrix_product
#print axioms seven_zero
#print axioms eight_and_nine
#print axioms actual_gap

end ATG.ActualPair
