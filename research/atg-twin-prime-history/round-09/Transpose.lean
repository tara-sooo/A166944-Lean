import Lean

/-! A collision of s-tuples, read by columns. No prime distribution
    assumptions. The parameter `sep` asks for disjoint occurrences. -/
namespace ATG.Transpose

variable {n : Nat}

abbrev Row (n : Nat) := Fin (n+1) → Nat
abbrev Edges (n : Nat) := Fin (n+1) → Nat × Nat

def rising (u : Row n) : Prop := ∀ i j, i < j → u i < u j

def same (u v : Row n) : Prop :=
  ∀ i, (u i+2)*(v 0+2) = (v i+2)*(u 0+2)

def separate (u v : Row n) : Prop := ∀ i j, u i ≠ v j

def copies (C : Nat → Prop) (sep : Prop) (p : Row n × Row n) : Prop :=
  (∀ i, C (p.1 i) ∧ C (p.2 i)) ∧ rising p.1 ∧ rising p.2 ∧
  p.1 0 < p.2 0 ∧ same p.1 p.2 ∧ (sep → separate p.1 p.2)

def parallel (C : Nat → Prop) (sep : Prop) (f : Edges n) : Prop :=
  (∀ i, C (f i).1 ∧ C (f i).2) ∧ rising (fun i => (f i).1) ∧
  (∀ i, (f i).1 < (f i).2) ∧
  (∀ i, ((f i).1+2)*((f 0).2+2) = ((f i).2+2)*((f 0).1+2)) ∧
  (sep → ∀ i j, (f i).1 ≠ (f j).2)

def columns (p : Row n × Row n) : Edges n := fun i => (p.1 i, p.2 i)
def rows (f : Edges n) : Row n × Row n := (fun i => (f i).1, fun i => (f i).2)

theorem greater {u v : Row n} (h : same u v) (lt : u 0 < v 0) (i) :
    u i < v i := by
  have e := Nat.mul_lt_mul_of_pos_left
    (show u 0+2 < v 0+2 by omega) (show 0 < u i+2 by omega)
  rw [h i] at e
  have := Nat.lt_of_mul_lt_mul_right e
  omega

theorem transport {u v : Row n} (h : same u v) (inc : rising u) : rising v := by
  intro i j hij
  have := inc i j hij
  have e := Nat.mul_lt_mul_of_pos_right
    (show u i+2 < u j+2 by omega) (show 0 < v 0+2 by omega)
  rw [h i, h j] at e
  have := Nat.lt_of_mul_lt_mul_right e
  omega

variable {C : Nat → Prop} {sep : Prop}

theorem forward {p : Row n × Row n} (h : copies C sep p) :
    parallel C sep (columns p) := by
  obtain ⟨hc,hu,_,lt,hs,hd⟩ := h
  exact ⟨hc, hu, greater hs lt, hs, hd⟩

theorem backward {f : Edges n} (h : parallel C sep f) :
    copies C sep (rows f) := by
  obtain ⟨hc,hu,lt,hs,hd⟩ := h
  exact ⟨hc, hu, transport (u := (rows f).1) (v := (rows f).2) hs hu, lt 0, hs, hd⟩

def toEdges (x : {p : Row n × Row n // copies C sep p}) :
    {f : Edges n // parallel C sep f} := ⟨columns x.val, forward x.property⟩

def toCopies (y : {f : Edges n // parallel C sep f}) :
    {p : Row n × Row n // copies C sep p} := ⟨rows y.val, backward y.property⟩

theorem inverse :
    (∀ x : {p : Row n × Row n // copies C sep p}, toCopies (toEdges x) = x) ∧
    (∀ y : {f : Edges n // parallel C sep f}, toEdges (toCopies y) = y) :=
  ⟨fun _ => rfl, fun _ => rfl⟩

/-- A shape and its entry at one specified position determine the tuple.
    Thus an intersecting pair of copies has at most s² position choices. -/
theorem unique {u v w : Row n} (h : same u v) (g : same u w)
    (i) (e : v i = w i) : v = w := by
  have eq : v 0+2 = w 0+2 := by
    apply Nat.mul_left_cancel (show 0 < u i+2 by omega)
    rw [h i, g i, e]
  funext j
  have t : (v j+2)*(u 0+2) = (w j+2)*(u 0+2) := by
    rw [← h j, ← g j, eq]
  have := Nat.mul_right_cancel (show 0 < u 0+2 by omega) t
  omega

#print axioms greater
#print axioms transport
#print axioms forward
#print axioms backward
#print axioms inverse
#print axioms unique
end ATG.Transpose
