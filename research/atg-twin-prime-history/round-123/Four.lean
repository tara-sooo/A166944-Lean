import Std

/-! Ordered formal logarithmic coordinates in units L/100.
    Hypotheses are linear. The prime graph interpretation is on paper. -/
namespace ATG.R123.Four

structure Row (a b c d : Rat) : Prop where
  pos : 0 < a
  ab : a ≤ b
  bc : b ≤ c
  cd : c ≤ d
  lower : 96 < a+b+c+d
  upper : a+b+c+d ≤ 100

variable {a b c d : Rat}

theorem disjoint (h : Row a b c d) (pair : a+b ≤ 48) :
    48 < c+d ∧ 48 < b+d ∧ (a+d ≤ 48 → 48 < b+c) := by
  cases h
  grind

/-- If both of the complementary singleton choices of a wide mark were
    accepted then their logs would both be at most 49-t. -/
theorem wideNonnegative (t r s : Rat) (low : 96 < t+r+s) (wide : 46 < t) :
    ¬ (t+r ≤ 49 ∧ t+s ≤ 49) := by grind

/-- If the first pair misses the lower band, every short pair is eligible
    in the upper band and no complementary singleton can enter. -/
theorem wideOnly (h : Row a b c d) (wide : 46 < a+b) :
    19 < a ∧ d < 31 ∧ 49 < a+b+c ∧ 3*d < 100 := by
  cases h
  grind

/-- U when all four are marked is (2-e) mass + the edge log sum.
    Subtract 100*(4-2e) and compare with one unit per edge. -/
theorem wideCost (mass edges : Rat) (lo : 96 < mass) (hi : mass ≤ 100)
    (e : Nat) (he : e ≤ 3) (edgeCap : edges ≤ 48*e) :
    (2-(e:Rat))*mass + edges - 100*(4-2*(e:Rat)) ≤ 100*(e:Rat) := by
  have casesE : e = 0 ∨ e = 1 ∨ e = 2 ∨ e = 3 := by omega
  rcases casesE with h|h|h|h <;> subst e <;> norm_cast at * <;> grind

/-- One short edge. Suppressing ineligible or large slots can only
    decrease the following nonnegative upper. -/
theorem oneEdge (h : Row a b c d) : 2*a+2*b+c+d ≤ 200 := by
  cases h
  grind

theorem twoEdges (h : Row a b c d) : 2*a+b+c+100 ≤ 200 := by
  cases h
  grind

theorem star (h : Row a b c d) : 2*a+200 ≤ 250 := by
  cases h
  grind

theorem triangle (h : Row a b c d) : a+b+c-d ≤ 50 ∧ -d ≤ 50 := by
  cases h
  grind

theorem trianglePrime (h : Row a b c d) (t : Rat) (ht : t ≤ a+b+c) :
    d+t ≤ 100 := by
  cases h
  grind

theorem twoSmallMarks (h : Row a b c d) (tiny : a+b ≤ 20)
    (only : 46 < a+c) : 100 < 3*c := by
  cases h
  grind

theorem triangleHasEarly (h : Row a b c d) (big : 48 < d) :
    a+b ≤ 46 := by
  cases h
  grind

/-- Cover the worst semiprime-partner triangle. Either two early pairs
    occur, or the sole early pair costs 400, or at most two singleton
    marks can contribute negatively. -/
theorem trianglePayment (U marks paid : Rat) (u : U ≤ 50)
    (k : marks ≤ 3) (p : 350 ≤ paid ∨ (marks ≤ 2 ∧ 250 ≤ paid)) :
    U+100*marks ≤ paid := by grind

#print axioms disjoint
#print axioms wideNonnegative
#print axioms wideOnly
#print axioms wideCost
#print axioms oneEdge
#print axioms twoEdges
#print axioms star
#print axioms triangle
#print axioms trianglePrime
#print axioms twoSmallMarks
#print axioms triangleHasEarly
#print axioms trianglePayment
end ATG.R123.Four
