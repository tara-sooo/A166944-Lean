import Triples

/-! The short marked sum includes its initial factor q in the cutoff.
    The long Vaughan sum starts from 1. All lists count distinct slots. -/
namespace ATG.R122.Marked
open ATG.R121.Divisors ATG.R121.Triples

def low (D d : Nat) : Int := 1 - high D d

theorem complement (D a : Nat) (ps : List Nat) :
    alt (low D) a ps = (if ps = [] then 1 else 0) - alt (high D) a ps := by
  induction ps generalizing a with
  | nil => rfl
  | cons q ps ih =>
    rw [alt, alt, ih, ih]
    simp only [List.cons_ne_nil, ↓reduceIte]
    omega

theorem semi (D r s : Nat) (hr : r ≤ D) (h : D < r*s) :
    alt (low D) r [s] = 1 := by
  simp [alt,low,high,h,Nat.not_lt.mpr hr]

theorem oneBig (D q p : Nat) (ps : List Nat) (hp : D < p) (hq : 1 ≤ q)
    (h : q*ps.prod ≤ D) (pos : ∀ r ∈ ps, 1 ≤ r) (ne : ps ≠ []) :
    alt (low D) q (p::ps) = 0 := by
  have hqp : D < q*p := Nat.lt_of_lt_of_le hp (Nat.le_mul_of_pos_left p hq)
  rw [complement,alt,below _ _ ps h pos,above _ _ ps hqp pos]
  simp [ne]

theorem twoBig (D q p r : Nat) (ps : List Nat) (hp : D < p) (hr : D < r)
    (hq : 1 ≤ q) (h : q*ps.prod ≤ D) (pos : ∀ t ∈ ps, 1 ≤ t) (ne : ps ≠ []) :
    alt (low D) q (p::r::ps) = 0 := by
  have hqp : D < q*p := Nat.lt_of_lt_of_le hp (Nat.le_mul_of_pos_left p hq)
  have hqr : D < q*r := Nat.lt_of_lt_of_le hr (Nat.le_mul_of_pos_left r hq)
  have hpr : D < q*p*r :=
    Nat.lt_of_lt_of_le hqp (Nat.le_mul_of_pos_right _ (by omega))
  rw [complement,alt,alt,alt,below _ _ ps h pos,above _ _ ps hqr pos,
    above _ _ ps hqp pos,above _ _ ps hpr pos]
  simp [ne]

/-- There are two complementary slots. On a triple with all pairs beyond
    the cutoff, a small marked slot contributes one full unit. -/
theorem fullMark (D q r s : Nat) (hq : q ≤ D) (hr : D < q*r) (hs : D < q*s)
    (pos : 1 ≤ s) : alt (low D) q [r,s] = 1 := by
  have ht : D < q*r*s := Nat.lt_of_lt_of_le hr (Nat.le_mul_of_pos_right _ pos)
  simp [alt,low,high,hr,hs,ht,Nat.not_lt.mpr hq]

theorem tripleSlot (D r s : Nat) (hd : 1 ≤ D) (h : D < r*s) :
    alt (high D) 1 [r,s] = 1 - high D r - high D s := by
  simp [alt,high,Nat.not_lt.mpr hd,h]
  omega

theorem highFour (D r s t : Nat) (hd : 1 ≤ D) (h : D < r*s*t) :
    alt (high D) 1 [r,s,t] =
      2 - (high D r + high D s + high D t) -
      (low D (r*s) + low D (r*t) + low D (s*t)) := by
  simp only [alt,low,Nat.one_mul,show high D 1 = 0 by simp [high,Nat.not_lt.mpr hd],
    show high D (r*s*t) = 1 by simp [high,h]]
  omega

theorem lowFour (D q r s t : Nat) (hq : q ≤ D)
    (hrs : D < q*r*s) (hrt : D < q*r*t) (hst : D < q*s*t) (pos : 1 ≤ t) :
    alt (low D) q [r,s,t] =
      1 - (low D (q*r) + low D (q*s) + low D (q*t)) := by
  have h : D < q*r*s*t := Nat.lt_of_lt_of_le hrs (Nat.le_mul_of_pos_right _ pos)
  simp only [alt,low,high, if_pos hrs, if_pos hrt, if_pos hst,
    if_pos h, if_neg (Nat.not_lt.mpr hq)]
  omega

/-- Two disjoint short pairs are impossible above D squared. -/
theorem intersect (D a b c d : Nat) (h : D*D < a*b*c*d)
    (hab : a*b ≤ D) (hcd : c*d ≤ D) : False := by
  rw [Nat.mul_assoc (a*b) c d] at h
  exact Nat.not_le_of_lt h (Nat.mul_le_mul hab hcd)

/-- For the special opposite-prime mark the test on the cofactor is strict.
    The exact cutoff E need not be the square of D after taking floors. -/
theorem pairMark (D E b c : Nat) (he : E < (D+1)*(D+1))
    (hb : D < b) (hc : D < c) : E < b*c :=
  Nat.lt_of_lt_of_le he (Nat.mul_le_mul hb hc)

#print axioms complement
#print axioms semi
#print axioms oneBig
#print axioms twoBig
#print axioms fullMark
#print axioms tripleSlot
#print axioms highFour
#print axioms lowFour
#print axioms intersect
#print axioms pairMark
end ATG.R122.Marked
