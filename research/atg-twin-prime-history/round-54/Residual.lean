import PrimeHistoryEnvelope

/-! Rational products for the full lower-sign charge. They are stored
    without cancellation. No logarithm or prime-distribution axiom is used. -/
namespace ATG.Residual
open ATG.Envelope

inductive Cost : Nat → List Nat → Nat → Nat → Prop where
  | one : Cost 1 [] 1 1
  | low (k) (l : IsPrime (6*k+5)) (u : IsPrime (6*k+7)) :
      Cost (6*k+5) [6*k+7] (6*k+7) (6*k+5)
  | high (k) (l : IsPrime (6*k+5)) (u : IsPrime (6*k+7)) :
      Cost (6*k+7) [6*k+7] 1 1
  | product {a b A B i j m n} (ca : Cost a A i j) (cb : Cost b B m n) :
      Cost (a*b) (A++B) (i*m) (j*n)
  | splitLow {k a b A B i j m n} (hp : IsPrime (6*k+5)) (ha : 2 ≤ a) (hb : 2 ≤ b)
      (eq : a*b = 6*k+7) (ca : Cost a A i j) (cb : Cost b B m n) :
      Cost (6*k+5) (A++B) ((6*k+7)*(i*m)) ((6*k+5)*(j*n))
  | splitHigh {k a b A B i j m n} (hp : IsPrime (6*k+7)) (ha : 2 ≤ a) (hb : 2 ≤ b)
      (eq : a*b = 6*k+5) (ca : Cost a A i j) (cb : Cost b B m n) :
      Cost (6*k+7) (A++B) (i*m) (j*n)

theorem original {p A i j} (h : Cost p A i j) : History p A := by
  induction h with
  | one => exact .one
  | low k l u => exact .low k l u
  | high k l u => exact .high k l u
  | product _ _ a b => exact .product a b
  | splitLow p ha hb eq _ _ a b => exact .splitLow p ha hb eq a b
  | splitHigh p ha hb eq _ _ a b => exact .splitHigh p ha hb eq a b

theorem decorate {p A} (h : History p A) : ∃ i j, Cost p A i j := by
  induction h with
  | one => exact ⟨_,_,.one⟩
  | low k l u => exact ⟨_,_,.low k l u⟩
  | high k l u => exact ⟨_,_,.high k l u⟩
  | product _ _ a b =>
    obtain ⟨_,_,ca⟩ := a
    obtain ⟨_,_,cb⟩ := b
    exact ⟨_,_,.product ca cb⟩
  | splitLow hp ha hb eq _ _ a b =>
    obtain ⟨_,_,ca⟩ := a
    obtain ⟨_,_,cb⟩ := b
    exact ⟨_,_,.splitLow hp ha hb eq ca cb⟩
  | splitHigh hp ha hb eq _ _ a b =>
    obtain ⟨_,_,ca⟩ := a
    obtain ⟨_,_,cb⟩ := b
    exact ⟨_,_,.splitHigh hp ha hb eq ca cb⟩

theorem factors {p A i j} (h : Cost p A i j) : 0 < j ∧ j ≤ i := by
  induction h with
  | one | low | high => omega
  | product _ _ a b | splitHigh _ _ _ _ _ _ a b =>
    exact ⟨Nat.mul_pos a.1 b.1, Nat.mul_le_mul a.2 b.2⟩
  | splitLow _ _ _ _ _ _ a b =>
    exact ⟨Nat.mul_pos (by omega) (Nat.mul_pos a.1 b.1),
      Nat.mul_le_mul (by omega) (Nat.mul_le_mul a.2 b.2)⟩

private theorem small {n : Nat} (hn : 2 ≤ n) (lt : n < 8) (odd : n % 2 = 1) :
    IsPrime n := by
  refine ⟨hn, ?_⟩
  intro a b ha hb he
  by_cases e : a = 2
  · rw [e] at he
    omega
  by_cases f : b = 2
  · rw [f] at he
    omega
  have := Nat.mul_le_mul (show 3 ≤ a by omega) (show 3 ≤ b by omega)
  omega

theorem seven (j : Nat) : Cost (7^j) (List.replicate j 7) 1 1 := by
  have z : Cost 7 [7] 1 1 :=
    .high 0 (small (by decide) (by decide) (by decide))
       (small (by decide) (by decide) (by decide))
  induction j with
  | zero => exact .one
  | succ j ih =>
    rw [Nat.pow_succ, Nat.mul_comm, List.replicate_succ]
    exact .product z ih

theorem forced {k j d b A B i l u v} (hp : IsPrime (6*k+5))
    (hb : 2 ≤ b) (hm : 2 ≤ 7^j*d) (eq : 7^j*d*b = 6*k+7)
    (cd : Cost d A i l) (cb : Cost b B u v) :
    Cost (6*k+5) ((List.replicate j 7 ++ A) ++ B)
      ((6*k+7)*(i*u)) ((6*k+5)*(l*v)) := by
  simpa only [Nat.one_mul] using Cost.splitLow hp hm hb eq (.product (seven j) cd) cb

/-- A prime step along a proper factor of the eligible neighbour. -/
inductive Edge : Nat → Nat → Prop where
  | low {k q b} (p : IsPrime (6*k+5)) (child : IsPrime q)
      (side : 2 ≤ b) (eq : q*b = 6*k+7) : Edge (6*k+5) q
  | high {k q b} (p : IsPrime (6*k+7)) (child : IsPrime q)
      (side : 2 ≤ b) (eq : q*b = 6*k+5) : Edge (6*k+7) q

inductive Path : Nat → Nat → Prop where
  | here {q} (hq : IsPrime q) : Path q q
  | step {p q x} (e : Edge p q) (s : Path q x) : Path p x

private theorem sideCost {q b : Nat} (hu : UnitSix (q*b)) :
    ∃ A i j, Cost b A i j := by
  obtain ⟨v,h⟩ := history_exists b (unit_factors hu).2
  exact ⟨v,decorate h⟩

theorem extend {p q A i j} (e : Edge p q) (h : Cost q A i j) :
    ∃ B m n, Cost p (A++B) m n ∧ i*n ≤ j*m := by
  cases e with
  | @low k q b hp hq hb eq =>
    obtain ⟨B,u,v,c⟩ := sideCost (q:=q) (b:=b) (by rw [eq]; left; omega)
    have z := (factors c).2
    refine ⟨B,_,_,.splitLow hp hq.1 hb eq h c,?_⟩
    have ht := Nat.mul_le_mul (show 6*k+5 ≤ 6*k+7 by omega) z
    have := Nat.mul_le_mul_left (i*j) ht
    grind
  | @high k q b hp hq hb eq =>
    obtain ⟨B,u,v,c⟩ := sideCost (q:=q) (b:=b) (by rw [eq]; right; omega)
    have := Nat.mul_le_mul_left (i*j) (factors c).2
    refine ⟨B,_,_,.splitHigh hp hq.1 hb eq h c,?_⟩
    grind

/-- Keep the specified subtree, graft every side branch and bound the
    original charge by the complete ancestor charge after clearing denominators. -/
theorem realize {p x A i j} (path : Path p x) (h : Cost x A i j) :
    ∃ B m n, Cost p (A++B) m n ∧ i*n ≤ j*m := by
  induction path with
  | here => exact ⟨[],i,j,by simpa using h, Nat.le_of_eq (Nat.mul_comm _ _)⟩
  | step e _ ih =>
    obtain ⟨B,m,n,hB,h1⟩ := ih h
    obtain ⟨C,r,s,hC,h2⟩ := extend e hB
    have hn := (factors hB).1
    refine ⟨B++C,r,s,by simpa [List.append_assoc] using hC, ?_⟩
    apply Nat.le_of_mul_le_mul_left _ hn
    calc
      n*(i*s) = (i*n)*s := by grind
      _ ≤ (j*m)*s := Nat.mul_le_mul_right _ h1
      _ = j*(m*s) := by grind
      _ ≤ j*(n*r) := Nat.mul_le_mul_left _ h2
      _ = n*(j*r) := by grind

#print axioms original
#print axioms decorate
#print axioms factors
#print axioms seven
#print axioms forced
#print axioms extend
#print axioms realize
end ATG.Residual
