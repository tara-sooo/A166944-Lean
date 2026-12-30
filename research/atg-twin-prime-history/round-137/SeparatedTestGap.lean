import Std

namespace R137

/-- Finite signed rows; names may repeat, as in incidence sums. -/
structure Row (α β : Type) where
  q : α
  s : β
  w : Int

structure Term (α β : Type) where
  c : Int
  h : α → Int
  g : β → Int

def form (x : Term α β) (a : α) (b : β) : Int := x.h a * x.g b

def score (rs : List (Row α β)) (p : α → β → Int) : Int :=
  match rs with
  | [] => 0
  | r :: z => r.w * p r.q r.s + score z p

def mix (ts : List (Term α β)) (a : α) (b : β) : Int :=
  match ts with
  | [] => 0
  | t :: z => t.c * form t a b + mix z a b

def cost : List (Term α β) → Nat
  | [] => 0
  | t :: z => t.c.natAbs + cost z

def err (rs : List (Row α β)) (p f : α → β → Int) : Nat :=
  match rs with
  | [] => 0
  | r :: z => r.w.natAbs * (p r.q r.s - f r.q r.s).natAbs + err z p f

theorem scoreAdd (rs : List (Row α β)) (p f : α → β → Int) :
    score rs (fun a b => p a b + f a b) = score rs p + score rs f := by
  induction rs with
  | nil => simp [score]
  | cons r z ih =>
    simp only [score, Int.mul_add, ih]
    omega

theorem scoreScale (rs : List (Row α β)) (p : α → β → Int) (c : Int) :
    score rs (fun a b => c * p a b) = c * score rs p := by
  induction rs with
  | nil => simp [score]
  | cons r z ih =>
    simp only [score, ih, Int.mul_add]
    rw [Int.mul_left_comm r.w c]

theorem scoreZero (rs : List (Row α β)) : score rs (fun _ _ => 0) = 0 := by
  induction rs with
  | nil => rfl
  | cons r z ih => simp [score, ih]

theorem scoreErr (rs : List (Row α β)) (p f : α → β → Int) :
    (score rs p - score rs f).natAbs ≤ err rs p f := by
  induction rs with
  | nil => simp [score, err]
  | cons r z ih =>
    have h : score (r::z) p - score (r::z) f =
        r.w * (p r.q r.s - f r.q r.s) + (score z p - score z f) := by
      simp only [score, Int.mul_sub]
      omega
    rw [h]
    exact Nat.le_trans (Int.natAbs_add_le _ _) (by
      rw [Int.natAbs_mul]
      exact Nat.add_le_add_left ih _)

theorem mixBound (rs : List (Row α β)) (ts : List (Term α β)) (E : Nat)
    (h : ∀ t ∈ ts, (score rs (form t)).natAbs ≤ E) :
    (score rs (mix ts)).natAbs ≤ cost ts * E := by
  induction ts with
  | nil => simpa [mix, cost] using (show (score rs (fun _ _ => 0)).natAbs ≤ 0 by simp [scoreZero])
  | cons t z ih =>
    have ht := h t (List.mem_cons_self)
    have hz := ih (fun v hv => h v (List.mem_cons_of_mem t hv))
    change (score rs (fun a b => t.c * form t a b + mix z a b)).natAbs ≤
      (t.c.natAbs + cost z) * E
    rw [scoreAdd, scoreScale, Nat.add_mul]
    exact Nat.le_trans (Int.natAbs_add_le _ _) (by
      rw [Int.natAbs_mul]
      exact Nat.add_le_add (Nat.mul_le_mul_left _ ht) hz)

theorem separatedTestGap (rs : List (Row α β)) (ts : List (Term α β))
    (p : α → β → Int) (E : Nat) (h : ∀ t ∈ ts, (score rs (form t)).natAbs ≤ E) :
    (score rs p).natAbs ≤ err rs p (mix ts) + cost ts * E := by
  have eq : score rs p = (score rs p - score rs (mix ts)) + score rs (mix ts) := by omega
  calc
    (score rs p).natAbs = ((score rs p - score rs (mix ts)) + score rs (mix ts)).natAbs :=
      congrArg Int.natAbs eq
    _ ≤ (score rs p - score rs (mix ts)).natAbs + (score rs (mix ts)).natAbs := Int.natAbs_add_le _ _
    _ ≤ _ := Nat.add_le_add (scoreErr rs p (mix ts)) (mixBound rs ts E h)

#print axioms scoreAdd
#print axioms scoreScale
#print axioms scoreZero
#print axioms scoreErr
#print axioms mixBound
#print axioms separatedTestGap
end R137
