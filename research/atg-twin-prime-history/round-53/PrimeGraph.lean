import TrialSix

/-! Exact support of the twelve-child graph. This checks one physical
    prime per occupied cell, and the entire missing cell. -/
namespace ATG.PrimeGraph
open ATG.Envelope

def X := 547424915
def Y := 1031

def trial (n k : Nat) : Bool :=
  decide (2 ≤ n ∧ (n%6 = 1 ∨ n%6 = 5) ∧ n < (6*2^k+5)^2) &&
  ATG.TrialSix.block n k 0

theorem certified {n k : Nat} (h : trial n k = true) : IsPrime n := by
  obtain ⟨ha,hb⟩ := (Bool.and_eq_true _ _).mp h
  obtain ⟨lo, unit, hi⟩ := of_decide_eq_true ha
  have small (t : Nat) (ht : UnitSix t) (lt : 2 ≤ t) (ub : t < 6*2^k+5) :
      n%t ≠ 0 := by
    rcases ht with h1|h5
    · have he : t = 6*((t-7)/6)+7 := by omega
      exact he.symm ▸ (ATG.TrialSix.sound hb ((t-7)/6) (by omega) (by omega)).2
    · have he : t = 6*(t/6)+5 := by omega
      exact he.symm ▸ (ATG.TrialSix.sound hb (t/6) (by omega) (by omega)).1
  refine ⟨lo, ?_⟩
  intro a b ha hb he
  obtain ⟨ua,ub⟩ := unit_factors (a := a) (b := b) (by rw [he]; exact unit)
  by_cases e : a < 6*2^k+5
  · exact small a ua ha e (by rw [← he, Nat.mul_mod_right])
  by_cases f : b < 6*2^k+5
  · exact small b ub hb f (by rw [← he, Nat.mul_mod_left])
  rw [Nat.pow_two] at hi
  have := Nat.mul_le_mul (Nat.le_of_not_gt e) (Nat.le_of_not_gt f)
  omega

def kids : List Nat :=
  [1123,1171,1181,1381,1459,1601,1693,1783,1831,1847,1889,1979]

def shifted (p : Nat) := if p%6 = 1 then p-2 else p+2

def divisible (n : Nat) : Bool :=
  [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47].any
    fun d => decide (2 ≤ d ∧ 2 ≤ n/d ∧ d*(n/d) = n)

theorem composite {n : Nat} (h : divisible n = true) : ¬ IsPrime n := by
  obtain ⟨d,_,he⟩ := List.any_eq_true.mp h
  obtain ⟨ha,hb,hc⟩ := of_decide_eq_true he
  exact fun hp => hp.2 d _ ha hb hc

theorem children (q : Nat) (hq : q ∈ kids) :
    Y < q ∧ q ≤ 2*Y ∧ IsPrime q ∧ ¬ IsPrime (shifted q) := by
  have h : kids.all (fun t =>
      decide (Y < t ∧ t ≤ 2*Y) && trial t 4 && divisible (shifted t)) = true := by decide
  have hh := List.all_eq_true.mp h q hq
  simp only [Bool.and_eq_true, decide_eq_true_eq] at hh
  exact ⟨hh.1.1.1, hh.1.1.2, certified hh.1.2, composite hh.2⟩

abbrev Record := Nat × Nat × Nat

def inside (q r b : Nat) : Prop :=
  1 ≤ b ∧ b < Y ∧ X+2 < q*r*b ∧ q*r*b ≤ 2*X+2 ∧ (q*r*b-2)%6 = 5

instance (q r b : Nat) : Decidable (inside q r b) := by
  unfold inside
  infer_instance

def edge (q r : Nat) : Prop := ∃ b, inside q r b ∧ IsPrime (q*r*b-2)

def valid (z : Record) : Bool :=
  decide (inside z.1 z.2.1 z.2.2) && trial (z.1*z.2.1*z.2.2-2) 13

def covers (ls : List Record) :=
  kids.all fun q => kids.all fun r =>
    decide (r ≤ q ∨ (q = 1783 ∧ r = 1847)) ||
      ls.any fun z => decide (z.1 = q ∧ z.2.1 = r)

theorem found {ls : List Record} (ok : ls.all valid = true) (h : covers ls = true)
    {q r : Nat} (hq : q ∈ kids) (hr : r ∈ kids) (lt : q < r)
    (other : ¬(q = 1783 ∧ r = 1847)) : edge q r := by
  have hh := List.all_eq_true.mp (List.all_eq_true.mp h q hq) r hr
  rcases (Bool.or_eq_true _ _).mp hh with e|f
  · exact False.elim ((of_decide_eq_true e).elim (Nat.not_le.mpr lt) other)
  obtain ⟨⟨a,c,b⟩,hm,he⟩ := List.any_eq_true.mp f
  obtain ⟨h1,h2⟩ := of_decide_eq_true he
  change a = q at h1
  change c = r at h2
  subst a; subst c
  obtain ⟨hi,hp⟩ := (Bool.and_eq_true _ _).mp (List.all_eq_true.mp ok (q,r,b) hm)
  exact ⟨b,of_decide_eq_true hi,certified hp⟩

def badFactors : List Nat := [5, 7, 11, 13, 17, 19, 23, 41, 47, 79, 83, 89, 199, 239, 277, 373, 563, 659, 2969]

theorem absent : ¬ edge 1783 1847 := by
  have h : (List.range Y).all (fun b => !decide (inside 1783 1847 b) ||
      badFactors.any (fun d =>
        let n := 1783*1847*b-2
        decide (2 ≤ d ∧ 2 ≤ n/d ∧ d*(n/d) = n))) = true := by decide +kernel
  rintro ⟨b,hb,hp⟩
  have hh := List.all_eq_true.mp h b (List.mem_range.mpr hb.2.1)
  rcases (Bool.or_eq_true _ _).mp hh with h1|h2
  · simp [hb] at h1
  obtain ⟨d,_,he⟩ := List.any_eq_true.mp h2
  obtain ⟨ha,hc,eq⟩ := of_decide_eq_true he
  exact hp.2 d _ ha hc eq

private def batch0 : List Record :=
  [(1123, 1171, 493),
   (1123, 1181, 425),
   (1123, 1381, 385),
   (1123, 1459, 385)]

set_option maxHeartbeats 8000000 in
private theorem batch0_ok : batch0.all valid = true := by decide +kernel

private def batch1 : List Record :=
  [(1123, 1601, 311),
   (1123, 1693, 337),
   (1123, 1783, 325),
   (1123, 1831, 295)]

set_option maxHeartbeats 8000000 in
private theorem batch1_ok : batch1.all valid = true := by decide +kernel

private def batch2 : List Record :=
  [(1123, 1847, 269),
   (1123, 1889, 269),
   (1123, 1979, 293),
   (1171, 1181, 401)]

set_option maxHeartbeats 8000000 in
private theorem batch2_ok : batch2.all valid = true := by decide +kernel

private def batch3 : List Record :=
  [(1171, 1381, 349),
   (1171, 1459, 367),
   (1171, 1601, 299),
   (1171, 1693, 283)]

set_option maxHeartbeats 8000000 in
private theorem batch3_ok : batch3.all valid = true := by decide +kernel

private def batch4 : List Record :=
  [(1171, 1783, 277),
   (1171, 1831, 325),
   (1171, 1847, 263),
   (1171, 1889, 275)]

set_option maxHeartbeats 8000000 in
private theorem batch4_ok : batch4.all valid = true := by decide +kernel

private def batch5 : List Record :=
  [(1171, 1979, 377),
   (1181, 1381, 341),
   (1181, 1459, 371),
   (1181, 1601, 295)]

set_option maxHeartbeats 8000000 in
private theorem batch5_ok : batch5.all valid = true := by decide +kernel

private def batch6 : List Record :=
  [(1181, 1693, 311),
   (1181, 1783, 275),
   (1181, 1831, 281),
   (1181, 1847, 265)]

set_option maxHeartbeats 8000000 in
private theorem batch6_ok : batch6.all valid = true := by decide +kernel

private def batch7 : List Record :=
  [(1181, 1889, 247),
   (1181, 1979, 241),
   (1381, 1459, 301),
   (1381, 1601, 299)]

set_option maxHeartbeats 8000000 in
private theorem batch7_ok : batch7.all valid = true := by decide +kernel

private def batch8 : List Record :=
  [(1381, 1693, 343),
   (1381, 1783, 247),
   (1381, 1831, 253),
   (1381, 1847, 215)]

set_option maxHeartbeats 8000000 in
private theorem batch8_ok : batch8.all valid = true := by decide +kernel

private def batch9 : List Record :=
  [(1381, 1889, 275),
   (1381, 1979, 221),
   (1459, 1601, 257),
   (1459, 1693, 265)]

set_option maxHeartbeats 8000000 in
private theorem batch9_ok : batch9.all valid = true := by decide +kernel

private def batch10 : List Record :=
  [(1459, 1783, 229),
   (1459, 1831, 205),
   (1459, 1847, 251),
   (1459, 1889, 239)]

set_option maxHeartbeats 8000000 in
private theorem batch10_ok : batch10.all valid = true := by decide +kernel

private def batch11 : List Record :=
  [(1459, 1979, 311),
   (1601, 1693, 215),
   (1601, 1783, 377),
   (1601, 1831, 275)]

set_option maxHeartbeats 8000000 in
private theorem batch11_ok : batch11.all valid = true := by decide +kernel

private def batch12 : List Record :=
  [(1601, 1847, 187),
   (1601, 1889, 199),
   (1601, 1979, 181),
   (1693, 1783, 235)]

set_option maxHeartbeats 8000000 in
private theorem batch12_ok : batch12.all valid = true := by decide +kernel

private def batch13 : List Record :=
  [(1693, 1831, 181),
   (1693, 1847, 185),
   (1693, 1889, 185),
   (1693, 1979, 173)]

set_option maxHeartbeats 8000000 in
private theorem batch13_ok : batch13.all valid = true := by decide +kernel

private def batch14 : List Record :=
  [(1783, 1831, 193),
   (1783, 1889, 209),
   (1783, 1979, 275),
   (1831, 1847, 305)]

set_option maxHeartbeats 8000000 in
private theorem batch14_ok : batch14.all valid = true := by decide +kernel

private def batch15 : List Record :=
  [(1831, 1889, 191),
   (1831, 1979, 155),
   (1847, 1889, 157),
   (1847, 1979, 175)]

set_option maxHeartbeats 8000000 in
private theorem batch15_ok : batch15.all valid = true := by decide +kernel

private def batch16 : List Record :=
  [(1889, 1979, 205)]

set_option maxHeartbeats 8000000 in
private theorem batch16_ok : batch16.all valid = true := by decide +kernel

def rows : List Record :=
  batch0 ++ batch1 ++ batch2 ++ batch3 ++
  batch4 ++ batch5 ++ batch6 ++ batch7 ++
  batch8 ++ batch9 ++ batch10 ++ batch11 ++
  batch12 ++ batch13 ++ batch14 ++ batch15 ++
  batch16
theorem covered : covers rows = true := by decide +kernel

theorem checked : rows.all valid = true := by
  simp only [rows, List.all_append,
    batch0_ok, batch1_ok, batch2_ok, batch3_ok,
    batch4_ok, batch5_ok, batch6_ok, batch7_ok,
    batch8_ok, batch9_ok, batch10_ok, batch11_ok,
    batch12_ok, batch13_ok, batch14_ok, batch15_ok,
    batch16_ok, Bool.and_self]

theorem graph {q r : Nat} (hq : q ∈ kids) (hr : r ∈ kids) (lt : q < r) :
    edge q r ↔ ¬(q = 1783 ∧ r = 1847) := by
  refine ⟨?_, found checked covered hq hr lt⟩
  rintro he ⟨rfl,rfl⟩
  exact absent he

#print axioms certified
#print axioms composite
#print axioms children
#print axioms found
#print axioms absent
#print axioms covered
#print axioms checked
#print axioms graph
end ATG.PrimeGraph
