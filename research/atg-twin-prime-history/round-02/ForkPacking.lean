/-
The deterministic repair lemma for signed two-arm routes.
Finite roots may be numbered by Naturals (unused indices have no conflicts).
No primality premise or analytic estimate is hidden in this lemma.
Lean 4.33.1, Init only.
-/
namespace ATG.ForkPacking

abbrev Relation := Nat → Bool → Nat → Bool → Prop
def Active (C : Relation) (i : Nat) (a : Bool) : Prop := ∃ j b, C i a j b
def Hard (C : Relation) (i : Nat) : Prop := Active C i false ∧ Active C i true
def Touch (C : Relation) (i j : Nat) : Prop := ∃ a b, C i a j b

/-- No two-sided three-root encounter: since actual contacts are inter-root,
this is exactly exclusion of two distinct other origins on opposite arms. -/
def NoForkTriple (C : Relation) : Prop :=
  ∀ ⦃i j k : Nat⦄ ⦃b c : Bool⦄, C i false j b → C i true k c → j = k

/-- The two roots have at least one nonconflicting pair of options. -/
def NoForcedPair (C : Relation) : Prop :=
  ∀ i j : Nat, ∃ p : Bool × Bool, ¬ C i p.1 j p.2

theorem partner_unique {C : Relation} (h : NoForkTriple C)
    {i j k : Nat} (hi : Hard C i) (hj : Touch C i j) (hk : Touch C i k) : j = k := by
  obtain ⟨j₀, b₀, h₀⟩ := hi.1
  obtain ⟨j₁, b₁, h₁⟩ := hi.2
  have all : ∀ l : Nat, Touch C i l → l = j₀ := by
    intro l hl
    obtain ⟨a,b,hb⟩ := hl
    cases a with
    | false => exact (h hb h₁).trans (h h₀ h₁).symm
    | true => exact (h h₀ hb).symm
  exact (all j hj).trans (all k hk).symm

/-- A simultaneous conflict-free choice for the entire family. This uses
neither a solver nor the target terminals. The soft roots pick a silent arm;
hard roots have just one possible partner and may coordinate by index order. -/
theorem choices_exist (C : Relation)
    (off : ∀ ⦃i j a b⦄, C i a j b → i ≠ j)
    (symm : ∀ ⦃i j a b⦄, C i a j b → C j b i a)
    (pairs : NoForcedPair C) (triples : NoForkTriple C) :
    ∃ chooseArm : Nat → Bool, ∀ i j, ¬ C i (chooseArm i) j (chooseArm j) := by
  classical
  let partner (i : Nat) : Nat :=
    if h : ∃ j, Touch C i j then Classical.choose h else i
  have pid {i j : Nat} (hi : Hard C i) (hj : Touch C i j) : partner i = j := by
    have e : ∃ k, Touch C i k := ⟨j,hj⟩
    simpa [partner,e] using partner_unique triples hi (Classical.choose_spec e) hj
  let pair (i j : Nat) : Bool × Bool := Classical.choose (pairs i j)
  have ok (i j : Nat) : ¬ C i (pair i j).1 j (pair i j).2 := Classical.choose_spec (pairs i j)
  let soft (i : Nat) : Bool := if Active C i false then true else false
  have silent {i : Nat} (hi : ¬ Hard C i) : ¬ Active C i (soft i) := by
    by_cases hf : Active C i false
    · simpa [soft,hf] using (fun ht : Active C i true => hi ⟨hf,ht⟩)
    · simp [soft,hf]
  let f (i : Nat) : Bool := if Hard C i then
      (if i < partner i then (pair i (partner i)).1 else (pair (partner i) i).2)
    else soft i
  refine ⟨f, ?_⟩
  intro i j hij
  by_cases hi : Hard C i
  · by_cases hj : Hard C j
    · have pij := pid hi (show Touch C i j from ⟨_,_,hij⟩)
      have pji := pid hj (show Touch C j i from ⟨_,_,symm hij⟩)
      have ne := off hij
      by_cases lt : i < j
      · have nlt : ¬ j < i := by omega
        apply ok i j
        simpa [f,hi,hj,pij,pji,lt,nlt] using hij
      · have gt : j < i := by omega
        apply ok j i
        simpa [f,hi,hj,pij,pji,lt,gt] using symm hij
    · apply silent hj
      exact ⟨i, f i, by simpa [f,hj] using symm hij⟩
  · apply silent hi
    exact ⟨j, f j, by simpa [f,hi] using hij⟩

#print axioms partner_unique
#print axioms choices_exist
end ATG.ForkPacking
