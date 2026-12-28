import Lean

/-! Finite coordinate inequalities for a common exponent pivot.
    Analytic logarithmic weights and the prime-supply estimates are in the paper. -/
namespace ATG.PivotSlots

def pp (x : Int) : Int := max x 0
def mag (x : Int) : Int := max x (-x)

theorem pp_nonneg (x : Int) : 0 ≤ pp x := by
  unfold pp
  omega

theorem pp_of_nonneg {x : Int} (h : 0 ≤ x) : pp x = x := by
  unfold pp
  omega

theorem pp_of_nonpos {x : Int} (h : x ≤ 0) : pp x = 0 := by
  unfold pp
  omega

theorem mag_of_nonneg {x : Int} (h : 0 ≤ x) : mag x = x := by
  unfold mag
  omega

theorem mag_of_nonpos {x : Int} (h : x ≤ 0) : mag x = -x := by
  unfold mag
  omega

/-- Positive part is nonexpansive, including when a coordinate crosses zero. -/
theorem positivePart_lip (a b : Int) : mag (pp a - pp b) ≤ mag (a-b) := by
  unfold pp mag
  omega

/-- A single-coordinate triangle inequality. -/
theorem mag_triangle (a b : Int) : mag (a+b) ≤ mag a + mag b := by
  unfold mag
  omega

/-- The pivot error and the two point errors only enter additively.
    This is the scalar kernel of the weighted L1 perturbation bound. -/
theorem perturb (a b p e f : Int) :
    mag (pp a - pp b) ≤
      mag (pp (a+p-e) - pp (b+p-f)) + mag p + mag e + mag p + mag f := by
  unfold pp mag
  omega

/-- Points to the left of a pivot have their positive coordinates on one ray. -/
theorem leftRay {i j p s : Int} (hij : i ≤ j) (hjp : j ≤ p) :
    mag (pp ((p-i)*s) - pp ((p-j)*s)) = (j-i)*pp s := by
  by_cases hs : 0 ≤ s
  · rw [pp_of_nonneg (Int.mul_nonneg (by omega) hs),
        pp_of_nonneg (Int.mul_nonneg (by omega) hs), pp_of_nonneg hs]
    rw [← Int.sub_mul, show (p-i)-(p-j)=j-i by omega]
    exact mag_of_nonneg (Int.mul_nonneg (by omega) hs)
  · have hs' : s ≤ 0 := by omega
    rw [pp_of_nonpos (Int.mul_nonpos_of_nonneg_of_nonpos (by omega) hs'),
        pp_of_nonpos (Int.mul_nonpos_of_nonneg_of_nonpos (by omega) hs'), pp_of_nonpos hs']
    simp [mag]

/-- Points to the right of a pivot have the other ray. -/
theorem rightRay {i j p s : Int} (hij : i ≤ j) (hpi : p ≤ i) :
    mag (pp ((p-i)*s) - pp ((p-j)*s)) = (j-i)*pp (-s) := by
  by_cases hs : 0 ≤ s
  · rw [pp_of_nonpos (Int.mul_nonpos_of_nonpos_of_nonneg (by omega) hs),
        pp_of_nonpos (Int.mul_nonpos_of_nonpos_of_nonneg (by omega) hs),
        pp_of_nonpos (by omega : -s ≤ 0)]
    simp [mag]
  · have hs' : s ≤ 0 := by omega
    rw [pp_of_nonneg (Int.mul_nonneg_of_nonpos_of_nonpos (by omega) hs'),
        pp_of_nonneg (Int.mul_nonneg_of_nonpos_of_nonpos (by omega) hs'),
        pp_of_nonneg (by omega : 0 ≤ -s)]
    rw [← Int.sub_mul, show (p-i)-(p-j)=j-i by omega]
    rw [mag_of_nonpos (Int.mul_nonpos_of_nonneg_of_nonpos (by omega) hs'), Int.mul_neg]

/-- Opposite-side points use disjoint coordinate supports. -/
theorem oppositeRays {i j p s : Int} (hip : i ≤ p) (hpj : p ≤ j) :
    mag (pp ((p-i)*s) - pp ((p-j)*s)) = (p-i)*pp s + (j-p)*pp (-s) := by
  by_cases hs : 0 ≤ s
  · rw [pp_of_nonneg (Int.mul_nonneg (by omega) hs),
        pp_of_nonpos (Int.mul_nonpos_of_nonpos_of_nonneg (by omega) hs),
        pp_of_nonneg hs, pp_of_nonpos (by omega : -s ≤ 0)]
    simp only [Int.sub_zero, Int.mul_zero, Int.add_zero]
    exact mag_of_nonneg (Int.mul_nonneg (by omega) hs)
  · have hs' : s ≤ 0 := by omega
    rw [pp_of_nonpos (Int.mul_nonpos_of_nonneg_of_nonpos (by omega) hs'),
        pp_of_nonneg (Int.mul_nonneg_of_nonpos_of_nonpos (by omega) hs'),
        pp_of_nonpos hs', pp_of_nonneg (by omega : 0 ≤ -s)]
    simp only [Int.zero_sub, Int.mul_zero, Int.zero_add]
    rw [mag_of_nonpos (by
      have := Int.mul_nonneg_of_nonpos_of_nonpos (show p-j ≤ 0 by omega) hs'
      omega), Int.neg_neg, Int.mul_neg, ← Int.neg_mul, show -(j-p)=p-j by omega]

/-- Each coordinate has a nonnegative integer weight. The paper's logarithmic
    version uses the same identities with nonnegative real weights. -/
structure Coord where
  step : Int
  pivotErr : Int
  leftErr : Int
  rightErr : Int
  weight : Nat

def posMass : List Coord → Int
  | [] => 0
  | c::cs => (c.weight : Int) * pp c.step + posMass cs

def negMass : List Coord → Int
  | [] => 0
  | c::cs => (c.weight : Int) * pp (-c.step) + negMass cs

def idealDist (i j p : Int) : List Coord → Int
  | [] => 0
  | c::cs => (c.weight : Int) * mag (pp ((p-i)*c.step) - pp ((p-j)*c.step))
             + idealDist i j p cs

def actualDist (i j p : Int) : List Coord → Int
  | [] => 0
  | c::cs => (c.weight : Int) * mag
               (pp ((p-i)*c.step+c.pivotErr-c.leftErr) -
                 pp ((p-j)*c.step+c.pivotErr-c.rightErr))
             + actualDist i j p cs

def errorMass : List Coord → Int
  | [] => 0
  | c::cs => (c.weight : Int) * (mag c.pivotErr + mag c.leftErr +
                    mag c.pivotErr + mag c.rightErr) + errorMass cs

theorem posMass_nonneg (cs : List Coord) : 0 ≤ posMass cs := by
  induction cs with
  | nil => simp [posMass]
  | cons c cs ih =>
    exact Int.add_nonneg (Int.mul_nonneg (Int.natCast_nonneg c.weight) (pp_nonneg c.step)) ih

theorem negMass_nonneg (cs : List Coord) : 0 ≤ negMass cs := by
  induction cs with
  | nil => simp [negMass]
  | cons c cs ih =>
    exact Int.add_nonneg (Int.mul_nonneg (Int.natCast_nonneg c.weight) (pp_nonneg (-c.step))) ih

theorem totalPerturb (i j p : Int) (cs : List Coord) :
    idealDist i j p cs ≤ actualDist i j p cs + errorMass cs := by
  induction cs with
  | nil => simp [idealDist, actualDist, errorMass]
  | cons c cs ih =>
    have h := Int.mul_le_mul_of_nonneg_left
      (perturb ((p-i)*c.step) ((p-j)*c.step) c.pivotErr c.leftErr c.rightErr)
      (Int.natCast_nonneg c.weight)
    simp only [idealDist, actualDist, errorMass]
    simp only [Int.mul_add] at h ⊢
    omega

theorem idealLeft {i j p : Int} (hij : i ≤ j) (hjp : j ≤ p) (cs : List Coord) :
    idealDist i j p cs = (j-i)*posMass cs := by
  induction cs with
  | nil => simp [idealDist, posMass]
  | cons c cs ih =>
    simp only [idealDist, posMass, leftRay hij hjp, ih, Int.mul_add]
    rw [Int.mul_left_comm (c.weight : Int) (j-i) (pp c.step)]

theorem idealRight {i j p : Int} (hij : i ≤ j) (hpi : p ≤ i) (cs : List Coord) :
    idealDist i j p cs = (j-i)*negMass cs := by
  induction cs with
  | nil => simp [idealDist, negMass]
  | cons c cs ih =>
    simp only [idealDist, negMass, rightRay hij hpi, ih, Int.mul_add]
    rw [Int.mul_left_comm (c.weight : Int) (j-i) (pp (-c.step))]

theorem idealOpposite {i j p : Int} (hip : i ≤ p) (hpj : p ≤ j) (cs : List Coord) :
    idealDist i j p cs = (p-i)*posMass cs + (j-p)*negMass cs := by
  induction cs with
  | nil => simp [idealDist, posMass, negMass]
  | cons c cs ih =>
    simp only [idealDist, posMass, negMass, oppositeRays hip hpj, ih, Int.mul_add]
    rw [Int.mul_left_comm (c.weight : Int) (p-i) (pp c.step),
        Int.mul_left_comm (c.weight : Int) (j-p) (pp (-c.step))]
    omega

theorem idealSeparation {i j p : Int} (hij : i < j) (cs : List Coord) :
    min (posMass cs) (negMass cs) ≤ idealDist i j p cs := by
  have hpos := posMass_nonneg cs
  have hneg := negMass_nonneg cs
  by_cases hjp : j ≤ p
  · rw [idealLeft (by omega : i ≤ j) hjp]
    have h := Int.mul_le_mul_of_nonneg_right (show 1 ≤ j-i by omega) hpos
    rw [Int.one_mul] at h
    omega
  · by_cases hpi : p ≤ i
    · rw [idealRight (by omega : i ≤ j) hpi]
      have h := Int.mul_le_mul_of_nonneg_right (show 1 ≤ j-i by omega) hneg
      rw [Int.one_mul] at h
      omega
    · have hip : i ≤ p := by omega
      have hpj : p ≤ j := by omega
      rw [idealOpposite hip hpj]
      have h₁ := Int.mul_le_mul_of_nonneg_right (show 1 ≤ p-i by omega) hpos
      have h₂ := Int.mul_nonneg (show 0 ≤ j-p by omega) hneg
      rw [Int.one_mul] at h₁
      omega

/-- The full finite weighted perturbation bound for two distinct slots,
    regardless of where the common pivot lies. -/
theorem separated {i j p : Int} (hij : i < j) (cs : List Coord) :
    min (posMass cs) (negMass cs) - errorMass cs ≤ actualDist i j p cs := by
  have h := idealSeparation (p:=p) hij cs
  have hp := totalPerturb i j p cs
  omega

#print axioms positivePart_lip
#print axioms mag_triangle
#print axioms perturb
#print axioms leftRay
#print axioms rightRay
#print axioms oppositeRays
#print axioms totalPerturb
#print axioms idealLeft
#print axioms idealRight
#print axioms idealOpposite
#print axioms idealSeparation
#print axioms separated
end ATG.PivotSlots
