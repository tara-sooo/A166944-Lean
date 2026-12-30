import Std

namespace R128

def ones : List Bool → Nat
  | [] => 0
  | b :: xs => (if b then 1 else 0) + ones xs

def meet : List Bool → List Bool → Nat
  | b :: xs, c :: ys => (if b && c then 1 else 0) + meet xs ys
  | _, _ => 0

theorem ones_le (x : List Bool) : ones x ≤ x.length := by
  induction x with
  | nil => decide
  | cons b xs ih => cases b <;> simp [ones] <;> omega

theorem meet_le (x y : List Bool) : meet x y ≤ x.length := by
  induction x generalizing y with
  | nil => simp [meet]
  | cons b xs ih =>
    cases y with
    | nil => simp [meet]
    | cons c ys =>
      have h := ih ys
      cases b <;> cases c <;> simp [meet] <;> omega

theorem onesRep (b : Bool) (n : Nat) :
    ones (List.replicate n b) = if b then n else 0 := by
  induction n with
  | zero => cases b <;> rfl
  | succ n ih =>
    cases b <;> simp [List.replicate_succ, ones, ih] <;> omega

theorem meetRep (b : Bool) (g : List Bool) :
    meet (List.replicate g.length b) g = if b then ones g else 0 := by
  induction g with
  | nil => cases b <;> rfl
  | cons c g ih =>
    cases b <;> cases c <;> simp [List.replicate_succ, meet, ones, ih]

def bad (x : List Bool) : Nat :=
  if x = List.replicate x.length false ∨ x = List.replicate x.length true then 0 else 1

theorem badRep (b : Bool) (n : Nat) : bad (List.replicate n b) = 0 := by
  cases b <;> simp [bad]

-- Scaled errors are represented by two inequalities, to avoid any
-- rounding of a block mean or any real-analysis assumptions.
theorem oneBlock (x g : List Bool) (len : x.length = g.length) :
    let q := g.length
    q * meet x g ≤ ones g * ones x + (q*q)*bad x ∧
    ones g * ones x ≤ q * meet x g + (q*q)*bad x := by
  dsimp only
  by_cases h0 : x = List.replicate g.length false
  · subst x; simp [onesRep, meetRep, badRep]
  by_cases h1 : x = List.replicate g.length true
  · subst x; simp [onesRep, meetRep, badRep, Nat.mul_comm]
  have hb : bad x = 1 := by simp [bad, len, h0, h1]
  have hm : meet x g ≤ g.length := by simpa only [len] using (meet_le x g)
  have a := Nat.mul_le_mul_left g.length hm
  have hm2 : ones x ≤ g.length := by simpa only [len] using (ones_le x)
  have b := Nat.mul_le_mul (ones_le g) hm2
  rw [hb, Nat.mul_one]
  omega

def total (v : List Bool → Nat) : List (List Bool) → Nat
  | [] => 0
  | r :: rest => v r + total v rest

theorem manyBlocks (rows : List (List Bool)) (g : List Bool)
    (sz : ∀ r ∈ rows, r.length = g.length) :
    let q := g.length
    let joint := total (fun r => meet r g) rows
    let marg := total ones rows
    let err := (q*q) * total bad rows
    q*joint ≤ ones g*marg + err ∧ ones g*marg ≤ q*joint + err := by
  dsimp only
  induction rows with
  | nil => simp [total]
  | cons r rs ih =>
    have h := oneBlock r g (sz r (by simp))
    have t := ih (fun u hu => sz u (by simp [hu]))
    dsimp only at h t
    rcases h with ⟨h1,h2⟩
    rcases t with ⟨t1,t2⟩
    simp only [total, Nat.mul_add]
    omega

#print axioms ones_le
#print axioms meet_le
#print axioms onesRep
#print axioms meetRep
#print axioms badRep
#print axioms oneBlock
#print axioms manyBlocks

end R128
