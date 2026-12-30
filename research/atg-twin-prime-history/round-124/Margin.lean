import Std

namespace ATG.R124.Margin

theorem row (w y : Rat) (v : Rat) (a : 0 ≤ v) (b : w-y ≤ v) (c : -y ≤ v) :
    max 0 (max (w-y) (-y)) ≤ v := by grind

theorem wedge (b : Rat) (f : Nat) (few : f ≤ 3)
    (fee : Rat) (casesF : (f ≤ 1 → fee ≤ 0) ∧ (f = 2 → fee ≤ b) ∧ (f = 3 → fee ≤ 8)) :
    fee ≤ b * ((f*(f-1)/2 : Nat) : Rat) +
      (8-3*b)*(if f=3 then 1 else 0) := by
  have h : f=0 ∨ f=1 ∨ f=2 ∨ f=3 := by omega
  rcases h with e|e|e|e <;> subst f <;> norm_cast at * <;> grind

theorem strips (k five six : Rat) (a : 8963483 ≤ 1000000*k)
    (b : 1000000*five ≤ 3798867) (c : 1000000*six ≤ 17609) :
    5147 < 1000*(k-five-six) := by grind

theorem deficit (k cost scale : Rat) (pos : 0 ≤ scale) (bad : k-cost ≤ scale/200) :
    scale/200 ≤ max 0 (scale/100 + cost-k) := by grind

theorem commonTest (twins base sum gain err : Rat) (eq : base-sum+gain-err ≤ 2*twins)
    (a : 5521 ≤ 10000*base) (b : 100*sum ≤ 568)
    (c : 5147 ≤ 1000*gain) (d : 1000*err ≤ 1) :
    9 < 1000*twins := by grind

theorem atForty (twins base sum gain err : Rat) (eq : base-sum+gain-err ≤ 2*twins)
    (a : 5521 ≤ 10000*base) (b : 100*sum ≤ 568)
    (c : 5147 ≤ 1000*gain) (d : 100000*err ≤ 322) :
    79 < 10000*twins := by grind

#print axioms row
#print axioms wedge
#print axioms strips
#print axioms deficit
#print axioms commonTest
#print axioms atForty
end ATG.R124.Margin
