import Marked
import Pivot

/-! Short sums on a marked pair. The mark itself is positive. -/
namespace ATG.R123.Pairs
open ATG.R121.Divisors ATG.R122.Marked ATG.R122.Pivot

/-- A pair on a four-factor integer. Each admitted complementary
    singleton subtracts exactly one. -/
theorem value (D Q a b : Nat) (h : Q ≤ D) (full : D < Q*a*b) :
    alt (low D) Q [a,b] = 1 - low D (Q*a) - low D (Q*b) := by
  simp only [alt, low, high, if_neg (Nat.not_lt.mpr h), if_pos full]
  omega

theorem one (D Q a b : Nat) (h : Q ≤ D) (full : D < Q*a*b)
    (ha : D < Q*a) (hb : D < Q*b) : alt (low D) Q [a,b] = 1 := by
  simp [value D Q a b h full,low,high,ha,hb]

theorem nonneg (D Q a b : Nat) (h : Q ≤ D) (full : D < Q*a*b)
    (cap : ¬ (Q*a ≤ D ∧ Q*b ≤ D)) : 0 ≤ alt (low D) Q [a,b] := by
  rw [value D Q a b h full]
  simp only [low,high]
  split <;> split <;> omega

/-- With three remaining slots, ignoring the nonnegative two-slot
    extensions gives a lower bound. -/
theorem fiveLower (D Q a b c : Nat) (h : Q ≤ D) (full : D < Q*a*b*c)
    (cap : low D (Q*a)+low D (Q*b)+low D (Q*c) ≤ 1) :
    0 ≤ alt (low D) Q [a,b,c] := by
  have pos (t : Nat) : 0 ≤ low D t := by simp only [low,high]; split <;> decide
  have l : low D Q = 1 := by simp [low,high,Nat.not_lt.mpr h]
  have u : low D (Q*a*b*c) = 0 := by simp [low,high,full]
  have := pos (Q*a*b)
  have := pos (Q*a*c)
  have := pos (Q*b*c)
  simp only [alt]
  omega

/-- If the distinguished log is outside the marked pair, two subset
    tests remain. The total is kept symbolic until the analytic limit. -/
theorem outside (p q r M cut : Rat) (ps : List Rat)
    (h : M = p+q+r+mass ps) :
    signs (atMost cut) (p+q) (r::ps) =
       signs (atMost (cut-(p+q))) 0 ps -
       (-1:Int)^ps.length * signs (atLeast (M-cut)) 0 ps :=
  splitMark (p+q) r M cut ps h

theorem inside (p q M cut : Rat) (ps : List Rat)
    (h : M = p+q+mass ps) :
    signs (atMost cut) (p+q) ps =
      (-1:Int)^ps.length * signs (atLeast (M-cut)) 0 ps :=
  sameMark (p+q) M cut ps h

/-- At most six slots above 12 if a wide pair above 46 uses two of them. -/
theorem wideSlots (q r s t u v : Rat) (hq : 46 < q)
    (hr : 12 < r) (hs : 12 < s) (ht : 12 < t)
    (hu : 12 < u) (hv : 12 < v) : 100 < q+r+s+t+u+v := by grind

theorem smallFirst (p q : Rat) (hp : p ≤ 12) (h : 46 < p+q) :
    34 < q := by grind

theorem twoSlots (p q r : Rat) (a : 34 < p) (b : 34 < q) (c : 34 < r) :
    100 < p+q+r := by grind

theorem oneRatio (j : Nat) : 2*j ≤ (j+1)*j := by
  cases j with
  | zero => decide
  | succ j => exact Nat.mul_le_mul_right _ (by omega)

/-- Pointwise divisor multiplicity estimate, including repeated primes. -/
theorem multiplicity (i j : Nat) :
    4*(i*j) ≤ (i+1)*(j+1)*(i*j) := by
  by_cases h : i*j = 0
  · simp [h]
  have hi : 2 ≤ i+1 := by
    by_cases e : i = 0
    · simp [e] at h
    omega
  have hj : 2 ≤ j+1 := by
    by_cases e : j = 0
    · simp [e] at h
    omega
  exact Nat.mul_le_mul_right _ (Nat.mul_le_mul hi hj)

#print axioms value
#print axioms one
#print axioms nonneg
#print axioms fiveLower
#print axioms outside
#print axioms inside
#print axioms wideSlots
#print axioms smallFirst
#print axioms twoSlots
#print axioms oneRatio
#print axioms multiplicity
end ATG.R123.Pairs
