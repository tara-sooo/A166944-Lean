import Std

/-! Rational coordinates in units L/100. These theorems check the
  finite geometry and accounting of the pinned lower bound. -/
namespace ATG.R123.Credit

theorem fourPairs (r a b c : Rat) (y : r ≤ 8) (z : 17 ≤ a)
    (ab : a ≤ b) (bc : b ≤ c) (top : r+a+b+c ≤ 100) :
    r+a ≤ 46 ∧ r+b ≤ 46 := by grind

theorem fourPayment (w pair : Rat) (h : w ≤ 350) (p : 500 ≤ pair) :
    100 ≤ pair-w := by grind

theorem twoLarge (r a b : Rat) (order : a ≤ b)
    (h : 48 < a) (mass : r+a+b ≤ 100) :
    48 < b ∧ r < 4 := by grind

theorem oneLarge (r a b : Rat) (mass : r+a+b = 100)
    (big : 48 < b) (h : a ≤ 48) :
    a-(48-r) ≤ r ∧ a-(48-r) ≤ 4 := by grind

theorem neitherLarge (r a b : Rat) (mass : r+a+b = 100)
    (order : a ≤ b) (h : b ≤ 48) :
    4 ≤ r ∧ 52-r ≤ a ∧ 2*(a-(52-r)) ≤ r-4 := by grind

theorem threeLoss (r a b c : Rat) (mass : r+a+b+c = 100)
    (short : r+a+b ≤ 48) : 52 ≤ c := by grind

theorem cost (low two three four five : Rat)
    (l : 1478776 ≤ 100000*low)
    (e2 : 100000*two ≤ 152448)
    (e3 : 100000*three ≤ 381177)
    (e4 : 100000*four ≤ 129845)
    (e5 : 100000*five ≤ 31) :
    815 < 100*(low-two-three-four-five) := by grind

#print axioms fourPairs
#print axioms fourPayment
#print axioms twoLarge
#print axioms oneLarge
#print axioms neitherLarge
#print axioms threeLoss
#print axioms cost
end ATG.R123.Credit
