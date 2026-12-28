import Lean

/-! Finite central selection for the one-axis covering argument.
    For each target pair the centre keeps one source. Only the
    two copies of the column coordinate need a permutation index. -/
namespace ATG.Cover

variable {I J K : Type}

structure Plan (E : I → J → Prop) (K : Type) where
  shift : K → J → J
  injective : ∀ k x y, shift k x = shift k y → x = y
  source : I → J → J
  tag : I → J → K
  allowed : ∀ i j, E i (source i j)
  covers : ∀ i j, shift (tag i j) (source i j) = j

variable {E : I → J → Prop} (p : Plan E K)

def keep (i : I) (k : K) (j : J) := p.tag i (p.shift k j) = k

theorem onto (i : I) (j : J) :
    ∃ k a, E i a ∧ keep p i k a ∧ p.shift k a = j := by
  refine ⟨p.tag i j, p.source i j, p.allowed i j, ?_, p.covers i j⟩
  unfold keep
  rw [p.covers]

theorem once {i : I} {k l : K} {a b : J}
    (ha : keep p i k a) (hb : keep p i l b)
    (e : p.shift k a = p.shift l b) :
    k = l ∧ a = b := by
  unfold keep at ha hb
  have h : k = l := by rw [e] at ha; exact ha.symm.trans hb
  subst l
  exact ⟨rfl, p.injective k a b e⟩

/-- Removing i = j costs at most two permutations before amplification. -/
def noDiag [DecidableEq I] (f g : I → I) (inj : ∀ x y, f x = f y → x = y)
    (inv : ∀ i, f (g i) = i) (moves : ∀ i, i ≠ g i) :
    Plan (fun i j : I => i ≠ j) Bool := by
  refine {
    shift := fun k a => if k then f a else a
    injective := ?_
    source := fun i j => if i = j then g j else j
    tag := fun i j => decide (i = j)
    allowed := ?_
    covers := ?_ }
  · intro k x y h
    cases k
    · exact h
    · exact inj x y h
  · intro i j
    by_cases h : i = j
    · subst j
      simpa using moves i
    · simp [h]
  · intro i j
    by_cases h : i = j
    · simp [h,inv]
    · simp [h]

#print axioms onto
#print axioms once
#print axioms noDiag
end ATG.Cover
