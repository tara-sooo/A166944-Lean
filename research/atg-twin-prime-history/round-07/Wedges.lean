import Lean

/-! Integer factors in a binary Vandermonde determinant. We prove the
    product identity and divisibility separately from the determinant
    formula and the valued-field functional in the paper. -/
namespace ATG.Wedges

def wedge (u v g t : Int) : Int :=
  (g*u-2)*(t*v-2) - (g*v-2)*(t*u-2)

theorem area (u v g t : Int) :
    wedge u v g t = 2*(v-u)*(g-t) := by
  unfold wedge
  grind

theorem same_residue {u v g t Q : Int} (hv : Q ∣ v-u) (hg : 30 ∣ g-t) :
    60*Q ∣ wedge u v g t := by
  obtain ⟨z,hz⟩ := hv
  obtain ⟨w,hw⟩ := hg
  rw [area,hz,hw]
  exact ⟨z*w, by grind⟩

def rowProd (f : Int → Int → Int) (g : Int) (l : List Int) : Int :=
  (l.map (f g)).prod

def pairs (f : Int → Int → Int) : List Int → Int
  | [] => 1
  | g::l => rowProd f g l * pairs f l

def triangles : Nat → Nat
  | 0 => 0
  | j+1 => j + triangles j

theorem triangle_count (n : Nat) : 2*triangles n = n*(n-1) := by
  induction n with
  | zero => rfl
  | succ n ih =>
    rw [triangles,Nat.mul_add,ih,Nat.add_sub_cancel]
    cases n with
    | zero => rfl
    | succ n =>
      rw [Nat.add_sub_cancel]
      grind

theorem row_factor (u v g : Int) (l : List Int) :
    rowProd (wedge u v) g l =
      (2*(v-u))^l.length * rowProd (fun x y => x-y) g l := by
  unfold rowProd
  induction l with
  | nil => simp
  | cons t l ih =>
    simp only [List.map_cons, List.prod_cons, List.length_cons, Int.pow_succ, area, ih]
    ac_rfl

theorem pair_factor (u v : Int) (l : List Int) :
    pairs (wedge u v) l =
      (2*(v-u))^(triangles l.length) * pairs (fun x y => x-y) l := by
  induction l with
  | nil => simp [pairs, triangles]
  | cons g l ih =>
    rw [pairs, row_factor, ih, List.length_cons, triangles, Int.pow_add, pairs]
    ac_rfl

theorem row_charge {u v g Q : Int} {l : List Int}
    (hv : Q ∣ v-u) (h : ∀ t ∈ l, 30 ∣ g-t) :
    (60*Q)^l.length ∣ rowProd (wedge u v) g l := by
  induction l with
  | nil => simp [rowProd]
  | cons t l ih =>
    have ht := same_residue hv (h t (by simp))
    have hs := ih (fun a ha => h a (by simp [ha]))
    simp only [rowProd, List.map_cons, List.prod_cons, List.length_cons, Int.pow_succ]
    rw [Int.mul_comm _ (60*Q)]
    exact Int.mul_dvd_mul ht hs

theorem total_charge {u v Q : Int} {l : List Int} (hv : Q ∣ v-u)
    (h : l.Pairwise (fun g t => 30 ∣ g-t)) :
    (60*Q)^(triangles l.length) ∣ pairs (wedge u v) l := by
  induction l with
  | nil => simp [pairs,triangles]
  | cons g l ih =>
    obtain ⟨hr,hl⟩ := List.pairwise_cons.mp h
    rw [List.length_cons, triangles, Int.pow_add, pairs]
    exact Int.mul_dvd_mul (row_charge hv hr) (ih hl)

#print axioms area
#print axioms same_residue
#print axioms triangle_count
#print axioms row_factor
#print axioms pair_factor
#print axioms row_charge
#print axioms total_charge
end ATG.Wedges
