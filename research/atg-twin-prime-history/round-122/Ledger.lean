import Std

/-! Exact bookkeeping in rational units. Inputs are separate and explicit.
    In particular the sufficient signed upper is not a conclusion. -/
namespace ATG.R122.Ledger

/-- A positive triple cost can be paid from the negative of the marked
    sum in higher degrees. The low term includes marked semiprimes. -/
theorem pay (triple low higher small tail total ε : Rat)
    (h : total = small + low + higher + tail)
    (cover : triple ≤ low) (bound : total-small-tail ≤ ε) :
    triple ≤ -higher + ε := by grind

/-- Original and correction have separate tails. The correction is
    summed on actual nonnegative partner weights. -/
theorem ledger (raw originalSmall originalTail corr corrSmall corrTail
    core credit : Rat)
    (h : raw-originalSmall-originalTail -
         (corr-corrSmall-corrTail) = core-credit) :
    raw-core+credit = originalSmall+originalTail+corr-corrSmall-corrTail := by
  grind

theorem upper (raw core credit e : Rat)
    (h : raw-core+credit ≤ e) (pos : 0 ≤ credit) : raw ≤ core+e := by grind

/-- After rounding outwards the .0068 and .0020 ceilings leave room
    for the indicated normalized errors at large x. -/
theorem at34 (twins semi base raw core err : Rat)
    (id : base+semi-raw+err ≤ 2*twins)
    (a : 5521 ≤ 10000*base) (b : 0 ≤ semi) (c : 1000*core ≤ 540)
    (d : 10000*(raw-core) ≤ 68) (f : -1 ≤ 10000*err) :
    25 < 10000*twins := by grind

theorem at35 (twins semi base raw core err : Rat)
    (id : base+semi-raw+err ≤ 2*twins)
    (a : 5521 ≤ 10000*base) (b : 0 ≤ semi) (c : 1000*core ≤ 540)
    (d : 10000*(raw-core) ≤ 20) (f : -1 ≤ 20000*err) :
    5 < 1000*twins := by grind

/-- A=rw and g=r²w on each side, including zero weights. -/
theorem symmetric (r s w z : Rat) (hw : 0 ≤ w) (hz : 0 ≤ z) :
    2*(r*w)*(s*z) ≤ (r*r*w)*z+(s*s*z)*w := by
  have sq : 0 ≤ (r-s)*(r-s) := by
    by_cases h : 0 ≤ r-s
    · exact Rat.mul_nonneg h h
    · have h' : 0 ≤ s-r := by grind
      have := Rat.mul_nonneg h' h'
      grind
  have := Rat.mul_nonneg (Rat.mul_nonneg sq hw) hz
  grind

#print axioms symmetric
#print axioms pay
#print axioms ledger
#print axioms upper
#print axioms at34
#print axioms at35
end ATG.R122.Ledger
