import Std

/-! Short triples are counted by the edges on the complementary
two slots. The true divisor checks use log coordinates times 100. -/
namespace ATG.R124.Transfer

theorem twoTriples (total common t u : Rat) (low : 99 < total)
    (pos : 0 ≤ common) (st : t ≤ 48) (su : u ≤ 48) :
    t+u-common < total := by grind

theorem upperTwo (p r s q : Rat) (small : p ≤ q)
    (lo : 46 < p+q) (ext : p+q+r ≤ 49) (ext' : p+q+s ≤ 49) :
    r < 3 ∧ s < 3 ∧ p+r+s ≤ 30 := by grind

theorem complement (t r s : Rat) (mass : 99 < t+r+s) (pos : 0 < t) :
    ¬ (t+r ≤ 49 ∧ t+s ≤ 49) := by grind

theorem wideOnly (a b c d e : Rat)
    (ab : a ≤ b) (bc : b ≤ c) (cd : c ≤ d) (de : d ≤ e)
    (hi : a+b+c+d+e ≤ 100) (late : 46 < a+b+c) :
    19 < 2*b ∧ 49 < a+b+c+d := by grind

theorem fourTriples (a b c d : Rat)
    (late : 46 < a+b+c) (short : b+c+d ≤ 48)
    (bc : b ≤ c) (cd : c ≤ d) :
    8 < a := by grind

theorem offPin (a b c : Rat)
    (a0 : 17 ≤ a) (b0 : 17 ≤ b) (c0 : 17 ≤ c) : 48 < a+b+c := by grind

theorem early (excess wide : Int) (pair : excess ≤ 6) (upper : wide ≤ 6) :
    4*excess+wide ≤ 30 ∧ excess ≤ 6 := by omega

/-- Units are doubled on the P side. -/
theorem late (count excess active : Int) (size : 2 ≤ count ∧ count ≤ 4)
    (bound : excess ≤ 6) (few : count ≤ 3 → excess ≤ 3)
    (first : 2 ≤ active) (all : count = 4 → 4 ≤ active) :
    4*excess ≤ 6*active ∧ 2*excess ≤ 3*active := by omega

theorem seven (sum extras : Rat) (wide : 46 < sum) (many : 57 < extras) :
    100 < sum+extras := by grind

#print axioms twoTriples
#print axioms upperTwo
#print axioms complement
#print axioms wideOnly
#print axioms fourTriples
#print axioms offPin
#print axioms early
#print axioms late
#print axioms seven
end ATG.R124.Transfer
