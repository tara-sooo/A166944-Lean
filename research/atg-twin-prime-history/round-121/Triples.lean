import Divisors

/-! For a marked prime of a squarefree parent, the other primes supply the
    list for alt. D is the integer part of the large-divisor cutoff. -/
namespace ATG.R121.Triples
open ATG.R121.Divisors

theorem below (D a : Nat) (ps : List Nat) (h : a * ps.prod ≤ D)
    (pos : ∀ p ∈ ps, 1 ≤ p) : alt (high D) a ps = 0 := by
  induction ps generalizing a with
  | nil =>
    simp only [List.prod_nil, Nat.mul_one] at h
    simp [alt, high, Nat.not_lt.mpr h]
  | cons p ps ih =>
    simp only [List.forall_mem_cons] at pos
    rw [List.prod_cons, ← Nat.mul_assoc] at h
    have ha : a ≤ a*p := Nat.le_mul_of_pos_right a pos.1
    rw [alt,ih a (Nat.le_trans (Nat.mul_le_mul_right _ ha) h) pos.2,
      ih (a*p) h pos.2,Int.sub_zero]

theorem above (D a : Nat) (ps : List Nat) (h : D < a)
    (pos : ∀ p ∈ ps, 1 ≤ p) :
    alt (high D) a ps = if ps = [] then 1 else 0 := by
  induction ps generalizing a with
  | nil => simp [alt,high,h]
  | cons p ps ih =>
    simp only [List.forall_mem_cons] at pos
    have ha : D < a*p := Nat.lt_of_lt_of_le h (Nat.le_mul_of_pos_right a pos.1)
    rw [alt, ih a h pos.2, ih (a*p) ha pos.2]
    simp

/-- The other factors include two above D. The small list has product at
    most D. Only a mark leaving an empty small list can contribute. -/
theorem twoLarge (D p q : Nat) (ps : List Nat) (hp : D < p) (hq : D < q)
    (h : ps.prod ≤ D) (pos : ∀ r ∈ ps, 1 ≤ r) :
    alt (high D) 1 (p::q::ps) = if ps = [] then -1 else 0 := by
  have hpq : D < p*q := Nat.lt_of_lt_of_le hp (Nat.le_mul_of_pos_right p (by omega))
  rw [alt,alt,alt,Nat.one_mul,Nat.one_mul,below D 1 ps (by simpa using h) pos,
    above D q ps hq pos,above D p ps hp pos,above D (p*q) ps hpq pos]
  split <;> decide

/-- Mark one of the two large primes. At least one small prime remains. -/
theorem oneLeft (D p : Nat) (ps : List Nat) (hp : D < p)
    (h : ps.prod ≤ D) (pos : ∀ r ∈ ps, 1 ≤ r) (ne : ps ≠ []) :
    alt (high D) 1 (p::ps) = 0 := by
  rw [alt,Nat.one_mul,below D 1 ps (by simpa using h) pos,
    above D p ps hp pos,if_neg ne,Int.sub_zero]

/-- A triple where the complementary pair is not both large. -/
theorem nonneg (D p q : Nat) (hd : 1 ≤ D) (hp : 1 ≤ p) (hq : 1 ≤ q)
    (hs : p ≤ D ∨ q ≤ D) : 0 ≤ alt (high D) 1 [p,q] := by
  have h1 : p ≤ p*q := Nat.le_mul_of_pos_right p hq
  have h2 : q ≤ p*q := Nat.le_mul_of_pos_left q hp
  simp only [alt,high,Nat.one_mul, if_neg (Nat.not_lt.mpr hd)]
  split <;> split <;> split <;> omega

/-- The normalized one-sided comparison, with all error inputs explicit. -/
theorem margin (twins base semi retained small tail tri err : Rat)
    (id : base + semi - (retained+small+tail+tri) + err ≤ 2*twins)
    (a : 5521 ≤ 10000*base) (b : 0 ≤ semi) (c : 1000*retained ≤ 540)
    (d : 10000*small ≤ 5) (e : 10000*tail ≤ 11)
    (f : 128*tri ≤ 1) (g : -1 ≤ 10000*err) : 12 < 10000*twins := by
  grind

#print axioms below
#print axioms above
#print axioms twoLarge
#print axioms oneLeft
#print axioms nonneg
#print axioms margin
end ATG.R121.Triples
