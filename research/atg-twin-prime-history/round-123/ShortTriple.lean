import Std

/-! Consequences of there being no short triple. All formal logarithms
    are scaled by 100. These are exact rational inequalities. -/
namespace ATG.R123.ShortTriple

theorem five (a b c d e : Rat)
    (ab : a ≤ b) (bc : b ≤ c) (cd : c ≤ d) (de : d ≤ e)
    (top : a+b+c+d+e ≤ 100) (large : 48 < a+b+c) :
    16 < c ∧ 22 < a+b ∧ 3*d < 100 ∧ e < 36 ∧
    a+d ≤ 46 ∧ (a+e ≤ 46 ∨ b+c ≤ 46) := by grind

/-- A wide pair has no two admissible singleton extensions when the
    other slots have all their triple sums above 48. -/
theorem wideAtMostOne (p q r s : Rat) (wide : 46 < p+q)
    (small : 3*p ≤ 100) (triple : 48 < p+r+s) :
    ¬ (p+q+r ≤ 49 ∧ p+q+s ≤ 49) := by grind

theorem fiveSlot (edges degree : Int)
    (d : 0 ≤ degree) (cap : degree ≤ 4)
    (other : 0 ≤ edges-degree) (pairs : edges-degree ≤ 6) :
    -3 ≤ 3-(edges-degree) ∧ 3-(edges-degree) ≤ 3 ∧
    3-(edges-degree) ≤ 7-edges ∧ -3 ≤ 1-degree := by omega

/-- At least four eligible singleton marks and at most ten edges.
    The total incidence count on the marked vertices is at most 2e. -/
theorem fiveSemi (edges marks incidence U paid : Rat)
    (emax : edges ≤ 10) (t : 4 ≤ marks) (s : incidence ≤ 2*edges)
    (bound : U ≤ 0 ∨ U ≤ 100*(7-edges)) (h : 1600 ≤ paid) :
    U - 100*(marks-incidence) ≤ paid := by grind

/-- The prime correction only sees slots of size less than 4.
    There are five slots and each can cost at most 3 times its size. -/
theorem fivePrime (U negZ paid : Rat) (u : -300 ≤ U)
    (s : negZ ≤ 5*3*4) (h : 400 ≤ paid) : -U+negZ ≤ paid := by grind

theorem six (a b c d e f : Rat)
    (ab : a ≤ b) (bc : b ≤ c) (cd : c ≤ d) (de : d ≤ e) (ef : e ≤ f)
    (top : a+b+c+d+e+f ≤ 100) (large : 48 < a+b+c) :
    13 < a ∧ 20 < a+b ∧ e+f < 36 ∧ 3*f < 100 := by grind

theorem sixPay (s : Rat) (lo : 0 ≤ s) (hi : s ≤ 100) :
    -6*s+2400 ≤ 15*400 ∧ 6*s ≤ 15*100 := by grind

theorem seven (a b c d e f g : Rat)
    (ab : a ≤ b) (bc : b ≤ c) (cd : c ≤ d) (de : d ≤ e)
    (ef : e ≤ f) (fg : f ≤ g) (top : a+b+c+d+e+f+g ≤ 100) :
    a+b+c ≤ 48 := by grind

#print axioms five
#print axioms wideAtMostOne
#print axioms fiveSlot
#print axioms fiveSemi
#print axioms fivePrime
#print axioms six
#print axioms sixPay
#print axioms seven
end ATG.R123.ShortTriple
