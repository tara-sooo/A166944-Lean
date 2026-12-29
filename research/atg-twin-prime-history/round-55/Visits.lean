import PrimeHistoryEnvelope

/-! Literal prime calls together with the original R02 upper-leaf list. -/
namespace ATG.Visits
open ATG.Envelope

inductive Recorded : Nat → List Nat → List Nat → Prop
  | one : Recorded 1 [] []
  | low (k) (l : IsPrime (6*k+5)) (u : IsPrime (6*k+7)) :
      Recorded (6*k+5) [6*k+5] [6*k+7]
  | high (k) (l : IsPrime (6*k+5)) (u : IsPrime (6*k+7)) :
      Recorded (6*k+7) [6*k+7] [6*k+7]
  | product {a b V W A B} (ca : Recorded a V A) (cb : Recorded b W B) :
      Recorded (a*b) (V++W) (A++B)
  | splitLow {k a b V W A B} (hp : IsPrime (6*k+5)) (ha : 2 ≤ a) (hb : 2 ≤ b)
      (eq : a*b=6*k+7) (ca : Recorded a V A) (cb : Recorded b W B) :
      Recorded (6*k+5) ((6*k+5)::(V++W)) (A++B)
  | splitHigh {k a b V W A B} (hp : IsPrime (6*k+7)) (ha : 2 ≤ a) (hb : 2 ≤ b)
      (eq : a*b=6*k+5) (ca : Recorded a V A) (cb : Recorded b W B) :
      Recorded (6*k+7) ((6*k+7)::(V++W)) (A++B)

theorem erase {n V A} (h : Recorded n V A) : History n A := by
  induction h with
  | one => exact .one
  | low k l u => exact .low k l u
  | high k l u => exact .high k l u
  | product _ _ a b => exact .product a b
  | splitLow hp ha hb eq _ _ a b => exact .splitLow hp ha hb eq a b
  | splitHigh hp ha hb eq _ _ a b => exact .splitHigh hp ha hb eq a b

theorem lift {n A} (h : History n A) : ∃ V, Recorded n V A := by
  induction h with
  | one => exact ⟨_,.one⟩
  | low k l u => exact ⟨_,.low k l u⟩
  | high k l u => exact ⟨_,.high k l u⟩
  | product _ _ a b =>
    obtain ⟨_,i⟩ := a
    obtain ⟨_,j⟩ := b
    exact ⟨_,.product i j⟩
  | splitLow hp ha hb eq _ _ a b =>
    obtain ⟨_,i⟩ := a
    obtain ⟨_,j⟩ := b
    exact ⟨_,.splitLow hp ha hb eq i j⟩
  | splitHigh hp ha hb eq _ _ a b =>
    obtain ⟨_,i⟩ := a
    obtain ⟨_,j⟩ := b
    exact ⟨_,.splitHigh hp ha hb eq i j⟩

theorem cutoff {a b : Nat} (h : UnitSix (a*b)) (hb : 2 ≤ b) : a ≤ a*b/5 := by
  have u := (unit_factors h).2
  have l : 5 ≤ b := by unfold UnitSix at u; omega
  have := Nat.mul_le_mul_left a l
  omega

private theorem bounds {a b V W A B} (ca : Recorded a V A) (cb : Recorded b W B)
    (ha : 2 ≤ a) (hb : 2 ≤ b) : 5*a ≤ a*b ∧ 5*b ≤ a*b := by
  have ua := history_unit (erase ca)
  have ub := history_unit (erase cb)
  unfold UnitSix at ua ub
  have lb : 5 ≤ b := by omega
  have la : 5 ≤ a := by omega
  exact ⟨by simpa only [Nat.mul_comm 5 a] using Nat.mul_le_mul_left a lb,
         Nat.mul_le_mul_right b la⟩

theorem below {n V A} (h : Recorded n V A) :
    ∀ t ∈ V, IsPrime t ∧ 5 ≤ t ∧ t ≤ n := by
  induction h with
  | one => simp
  | low k l u | high k l u =>
    intro t ht
    simp at ht
    subst t
    exact ⟨by assumption,by omega,by omega⟩
  | @product a b V W A B ca cb ia ib =>
    have ua := history_unit (erase ca)
    have ub := history_unit (erase cb)
    unfold UnitSix at ua ub
    have le1 : a ≤ a*b := by simpa using Nat.mul_le_mul_left a (show 1 ≤ b by omega)
    have le2 : b ≤ a*b := by simpa using Nat.mul_le_mul_right b (show 1 ≤ a by omega)
    intro t ht
    rcases List.mem_append.mp ht with h|h
    · exact ⟨(ia t h).1,(ia t h).2.1,Nat.le_trans (ia t h).2.2 le1⟩
    · exact ⟨(ib t h).1,(ib t h).2.1,Nat.le_trans (ib t h).2.2 le2⟩
  | splitLow hp ha hb eq ca cb ia ib | splitHigh hp ha hb eq ca cb ia ib =>
    have bds := bounds ca cb ha hb
    intro t ht
    rcases List.mem_cons.mp ht with e|h
    · subst t; exact ⟨hp,by omega,by omega⟩
    rcases List.mem_append.mp h with h|h
    · have := ia t h; exact ⟨this.1,this.2.1,by omega⟩
    · have := ib t h; exact ⟨this.1,this.2.1,by omega⟩

private theorem empty {V A} (h : Recorded 1 V A) : V = [] := by
  cases V with
  | nil => rfl
  | cons t ts =>
    have := below h t (by simp)
    omega

theorem triangular {p V A} (h : Recorded p V A) (hp : IsPrime p) :
    ∃ W, V = p::W ∧ ∀ t ∈ W, t < p := by
  induction h with
  | one => have := hp.1; omega
  | low | high => exact ⟨[],rfl,by simp⟩
  | @product a b V W A B ca cb ia ib =>
    have ua := history_unit (erase ca)
    have ub := history_unit (erase cb)
    unfold UnitSix at ua ub
    by_cases e : a = 1
    · subst a
      rw [empty ca, List.nil_append, Nat.one_mul]
      rw [Nat.one_mul] at hp
      exact ib hp
    by_cases e' : b = 1
    · subst b
      rw [empty cb, List.append_nil, Nat.mul_one]
      rw [Nat.mul_one] at hp
      exact ia hp
    exact False.elim (hp.2 a b (by omega) (by omega) rfl)
  | splitLow _ ha hb eq ca cb _ _ | splitHigh _ ha hb eq ca cb _ _ =>
    have bds := bounds ca cb ha hb
    refine ⟨_,rfl,?_⟩
    intro t ht
    rcases List.mem_append.mp ht with h|h
    · have := below ca t h; omega
    · have := below cb t h; omega

/-- Any chosen family of recorded rows separates all rational rewards
    supported on those labels. The rows need not be ordered canonically. -/
theorem independent (f : Nat → Rat)
    (rows : ∀ t, f t ≠ 0 → ∃ V A, IsPrime t ∧ Recorded t V A ∧ (V.map f).sum = 0) :
    ∀ t, f t = 0 := by
  intro t
  induction t using Nat.strongRecOn with
  | ind n ih =>
    by_cases hn : f n = 0
    · exact hn
    obtain ⟨V,A,hp,h,eq⟩ := rows n hn
    obtain ⟨W,rfl,hw⟩ := triangular h hp
    have zero : ∀ L : List Nat, (∀ y ∈ L, y < n) → (L.map f).sum = 0 := by
      intro L
      induction L with
      | nil => intro _; rfl
      | cons y ys hy =>
        intro hl
        simp only [List.forall_mem_cons] at hl
        simp [ih y hl.1,hy hl.2,Rat.add_zero]
    simp [zero W hw,Rat.add_zero] at eq
    exact eq

#print axioms erase
#print axioms lift
#print axioms cutoff
#print axioms below
#print axioms triangular
#print axioms independent
end ATG.Visits
