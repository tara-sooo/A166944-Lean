import Std

/-! Finite sign comparisons. Logarithms enter via arbitrary nonnegative
    linear weights. The comparison of sums at infinity is on paper. -/
namespace ATG.R122.Signs

/-- a ≤ b ≤ c. B and C record whether b,c are over the cutoff. The
    least slot a is always below it. The weights are zero for ineligible
    slots. In the two-large case the eligible a is marked at full weight. -/
def u3 (a b c : Rat) (B C : Bool) : Rat :=
  (if B then -a else if C then 0 else a) + (if C then 0 else b) +
    (if B then 0 else c)

theorem triple (a b c L ZA ZP : Rat) (B C : Bool) (order : B = true → C = true)
    (ha : 0 ≤ a) (hb : 0 ≤ b) (hc : 0 ≤ c) (mass : a+b+c ≤ L)
    (cover : L ≤ ZA) (nonneg : 0 ≤ ZP) (tag : B = true → a ≤ ZP) :
    u3 a b c B C - ZA ≤ 0 ∧ -u3 a b c B C - ZP ≤ 0 := by
  cases B <;> cases C <;> simp [u3] at * <;> grind

/-- e short pairs, d incident at the current slot, l large primes among
    the OTHER three. The extra mark is possible only on a small slot. -/
def actual (e d l : Int) (marked : Bool) : Int :=
  2-l-(e-d)+(if marked then 1-d else 0)

/-- In a star with no large prime, e-d counts at most two other short
    pairs. This applies to its center and to every leaf. -/
theorem star (e d : Int) (marked : Bool) (he : e ≤ 3) (h : e-d ≤ 2) :
    0 ≤ actual e d 0 marked := by
  cases marked <;> simp [actual] <;> omega

/-- If there is one large slot and no triangle, at most two short pairs
    exist. Deleting a small slot leaves at most one of them. -/
theorem smallInStar (e d : Int) (marked : Bool) (he : e ≤ 2) (h : e-d ≤ 1) :
    0 ≤ actual e d 1 marked := by
  cases marked <;> simp [actual] <;> omega

theorem isolatedLarge (e : Int) (he : e ≤ 2) : 0 ≤ actual e 0 0 false := by
  unfold actual
  simp
  omega

/-- The three small vertices of a triangle and its isolated fourth slot.
    The triangle is formed by the three smallest primes. -/
theorem smallTriangle (a b c d : Rat) (balance : 2*d ≤ a+b+c+d) :
    0 ≤ a+b+c-d := by grind

theorem largeTriangle (p s : Rat) (hp : 0 < p) (hs : 0 ≤ s) :
    0 < -(-p) - (-s) := by grind

theorem triangleNoMark (D E b c p : Nat) (he : D*D ≤ E)
    (h : b*c ≤ D) (hp : p ≤ D) : b*c*p ≤ E :=
  Nat.le_trans (Nat.mul_le_mul h hp) he

/-- Edge-free supports have four coefficients at most 2. Two full
    marked slots already pay for all of them. -/
theorem noEdges (a b c d L Z : Rat)
    (h : a+b+c+d ≤ L) (hz : 2*L ≤ Z) :
    2*a+2*b+2*c+2*d-Z ≤ 0 := by grind

/-- A record suppressed on both tests can be omitted in the upper. -/
theorem drop (u a p A P : Rat) (ha : u-a ≤ 0) (hp : -u-p ≤ 0)
    (wa : 0 ≤ A) (wp : 0 ≤ P) :
    u*(A-P)-(a*A+p*P) ≤ 0 := by
  have h1 := Rat.mul_nonneg (show 0 ≤ a-u by grind) wa
  have h2 := Rat.mul_nonneg (show 0 ≤ p+u by grind) wp
  grind

#print axioms triple
#print axioms star
#print axioms smallInStar
#print axioms isolatedLarge
#print axioms smallTriangle
#print axioms largeTriangle
#print axioms triangleNoMark
#print axioms noEdges
#print axioms drop
end ATG.R122.Signs
