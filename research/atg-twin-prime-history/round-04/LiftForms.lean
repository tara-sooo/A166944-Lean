import Lean

/-!
Finite algebra in the two-step upper sieve. The signs here are ordinary
integers in {-1,1}. No prime-counting or asymptotic assumptions are used.
-/
namespace ATG.LiftForms

structure Form where
  slope : Int
  shift : Int

def value (f : Form) (t : Int) := f.slope * t + f.shift

def det (f g : Form) := f.slope * g.shift - g.slope * f.shift

def seed : Form := ⟨1, 0⟩
def child (b s : Int) : Form := ⟨b, 2*s⟩
def parent (a b s u : Int) : Form := ⟨a*b, 2*(a*s+u)⟩

def Sign (s : Int) : Prop := s = 1 ∨ s = -1

theorem composition (a b s u t : Int) :
    value (parent a b s u) t = a * value (child b s) t + 2*u := by
  unfold value parent child
  grind

theorem distinct_at_one_multiplier {a b s u : Int} (ha : 5 ≤ a)
    (hb : 0 < b) (hs : Sign s) (hu : Sign u) :
    det seed (child b s) ≠ 0 ∧ det seed (parent a b s u) ≠ 0 ∧
    det (child b s) (parent a b s u) ≠ 0 := by
  unfold det seed parent child
  rcases hs with rfl|rfl <;> rcases hu with rfl|rfl <;> grind

theorem same_level {a b c s u : Int} (ha : 5 ≤ a)
    (hne : b ≠ c) (hs : Sign s) (hu : Sign u) :
    det (child b s) (child c s) ≠ 0 ∧
    det (parent a b s u) (parent a c s u) ≠ 0 := by
  have h : a*s+u ≠ 0 := by
    rcases hs with rfl|rfl <;> rcases hu with rfl|rfl <;> omega
  have he : det (parent a b s u) (parent a c s u) = a * (b-c) * (2*(a*s+u)) := by
    unfold det parent
    grind
  rw [he]
  constructor
  · unfold det child
    rcases hs with rfl|rfl <;> grind
  · exact Int.mul_ne_zero (Int.mul_ne_zero (by omega) (by omega)) (by omega)

/-- The determinant equation for one ordered cross comparison. -/
theorem cross_iff (a b c s u : Int) :
    det (child b s) (parent a c s u) = 0 ↔ b * (a*s+u) = c * (a*s) := by
  unfold det child parent
  grind

/-- A collision in an enlarged family that admits even multipliers. -/
theorem example_collision :
    det (child 7 1) (parent 7 8 1 1) = 0 := by decide

/-- Both coefficients are odd on real prime paths. Consequently even
    cross-level forms from different paths have distinct rational roots. -/
theorem odd_cross {a b c s u : Int}
    (ha : a % 2 = 1) (hb : b % 2 = 1) (hc : c % 2 = 1)
    (hs : Sign s) (hu : Sign u) :
    det (child b s) (parent a c s u) ≠ 0 := by
  intro he
  have h := congrArg (fun x : Int => x % 2) ((cross_iff _ _ _ _ _).mp he)
  have hs' : s % 2 = 1 := by rcases hs with rfl|rfl <;> decide
  have hu' : u % 2 = 1 := by rcases hu with rfl|rfl <;> decide
  rw [Int.mul_emod, Int.mul_emod c, hb, hc, Int.add_emod, Int.mul_emod a, ha, hs', hu'] at h
  revert h
  decide

#print axioms composition
#print axioms distinct_at_one_multiplier
#print axioms same_level
#print axioms cross_iff
#print axioms example_collision
#print axioms odd_cross

end ATG.LiftForms
