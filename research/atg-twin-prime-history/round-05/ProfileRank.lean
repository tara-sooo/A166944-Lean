import PrimeHistoryEnvelope

/-!
Finite part of same-window recovery. Rows are actual histories. A prescribed
color can be isolated by a difference of rows even if other colors occur.
No theorem about the existence of simultaneous primes is assumed in this file.
-/
namespace ATG.ProfileRank

open ATG.Envelope

def score (c : Nat → Rat) (v : List Nat) := (v.map c).sum

theorem add (c : Nat → Rat) (v w : List Nat) :
    score c (v ++ w) = score c v + score c w := by
  simp [score, List.sum_append]

def copies (v : List Nat) : Nat → List Nat
  | 0 => []
  | n+1 => copies v n ++ v

theorem repeat_history {m : Nat} {v : List Nat} (hm : History m v) (n : Nat) :
    History (m^n) (copies v n) := by
  induction n with
  | zero => exact History.one
  | succ n ih =>
    rw [Nat.pow_succ]
    exact History.product ih hm

theorem repeat_score (c : Nat → Rat) (v : List Nat) (n : Nat) :
    score c (copies v n) = (n : Rat) * score c v := by
  induction n with
  | zero => simp [copies, score]
  | succ n ih =>
    rw [copies, add, ih]
    grind

def mul (m l h i t T : Nat) := m^i * (l^t * h^(T-t))
def row (v w a : List Nat) (i t T : Nat) :=
  (copies v i ++ (copies w t ++ copies w (T-t))) ++ a

/-- l and h are distinct labels with a common list of upper leaves. -/
theorem build {m l h : Nat} {v w : List Nat}
    (hm : History m v) (hl : History l w) (hh : History h w) (i t T : Nat) :
    History (mul m l h i t T)
      (copies v i ++ (copies w t ++ copies w (T-t))) :=
  History.product (repeat_history hm i)
    (History.product (repeat_history hl t) (repeat_history hh (T-t)))

/-- Both signs of the actual split are allowed. -/
theorem realize {m l h n p i t T : Nat} {v w a : List Nat}
    (hm : History m v) (hl : History l w) (hh : History h w) (ha : History n a)
    (hp : IsPrime p) (hg : 2 ≤ mul m l h i t T) (hn : 2 ≤ n)
    (he : ∃ k, (p = 6*k+5 ∧ mul m l h i t T * n = 6*k+7) ∨
                (p = 6*k+7 ∧ mul m l h i t T * n = 6*k+5)) :
    History p (row v w a i t T) := by
  obtain ⟨k, h₁|h₂⟩ := he
  · obtain ⟨rfl, eq⟩ := h₁
    exact History.splitLow hp hg hn eq (build hm hl hh i t T) ha
  · obtain ⟨rfl, eq⟩ := h₂
    exact History.splitHigh hp hg hn eq (build hm hl hh i t T) ha

theorem row_formula (c : Nat → Rat) (v w a : List Nat) (i t T : Nat) (ht : t ≤ T) :
    score c (row v w a i t T) =
      (i : Rat) * score c v + (T : Rat) * score c w + score c a := by
  unfold row
  rw [add, add, add, repeat_score, repeat_score, repeat_score]
  have hc : (t : Rat) + ((T-t : Nat) : Rat) = T := by
    have := congrArg (fun z : Nat => (z : Rat)) (Nat.add_sub_of_le ht)
    simpa using this
  grind

theorem difference (c : Nat → Rat) (v w a : List Nat)
    {i d t r T : Nat} (ht : t ≤ T) (hr : r ≤ T) :
    score c (row v w a (i+d) r T) - score c (row v w a i t T) =
      (d : Rat) * score c v := by
  rw [row_formula _ _ _ _ _ _ _ hr, row_formula _ _ _ _ _ _ _ ht]
  grind

/-- An arbitrary predicate may select the retained rows of one prime window.
    The common row offset need not vanish. -/
def Recovers (P : List Nat → Prop) (u : Nat) : Prop :=
  ∃ v w d, P v ∧ P w ∧ (d : Nat) > 0 ∧
    ∀ c : Nat → Rat, score c w - score c v = (d : Rat) * c u

theorem recovered_pair {P : List Nat → Prop} {u i d t r T : Nat}
    {w a : List Nat} (ht : t ≤ T) (hr : r ≤ T) (hd : 0 < d)
    (left : P (row [u] w a i t T)) (right : P (row [u] w a (i+d) r T)) :
    Recovers P u := by
  refine ⟨_, _, d, left, right, hd, ?_⟩
  intro c
  rw [difference c _ _ _ ht hr]
  simp [score]
  grind

/-- Dual form of full column rank after subtracting any common offset. -/
theorem no_affine_relation {P : List Nat → Prop} {S : Nat → Prop}
    (recover : ∀ u, S u → Recovers P u) (c : Nat → Rat) (b : Rat)
    (constant : ∀ v, P v → score c v = b) :
    ∀ u, S u → c u = 0 := by
  intro u hu
  obtain ⟨v, w, d, hv, hw, hd, eq⟩ := recover u hu
  have he := eq c
  rw [constant v hv, constant w hw] at he
  have hn : (d : Rat) ≠ 0 := by simp; omega
  grind

#print axioms repeat_history
#print axioms repeat_score
#print axioms build
#print axioms realize
#print axioms row_formula
#print axioms difference
#print axioms recovered_pair
#print axioms no_affine_relation

end ATG.ProfileRank
