import PrimeHistoryEnvelope

/-!
Finite lemmas for the signed transfer on actual eligible-neighbour trees.
The sieve, the numerical vector and infinite-series estimates are separate.
-/

namespace ATG.Transfer

open ATG.Envelope

def Next (p n : Nat) : Prop :=
  (p % 6 = 1 ∧ n + 2 = p) ∨ (p % 6 = 5 ∧ n = p + 2)

def coord (p : Nat) : Int := if p % 6 = 1 then p else -(p : Int)

/-- No factor two when passing from the multiset of children to its parent. -/
theorem next_unique {p r n : Nat} (h : Next p n) (k : Next r n) : p = r := by
  unfold Next at *
  omega

/-- A non-upper parent with only upper factors on its neighbour is lower.
    This includes a lower terminal, with the singleton list [p+2]. -/
theorem source {p : Nat} {v : List Nat} (hu : ∀ q ∈ v, Upper q)
    (hp : Next p (mass v)) : p % 6 = 5 ∧ mass v = p + 2 := by
  have := mass_residue v hu
  unfold Next at hp
  omega

/-- The complete product of upper siblings can be used, including repetitions. -/
theorem signed_step {p q : Nat} {v : List Nat} (hu : ∀ u ∈ v, Upper u)
    (hp : Next p (mass v * q)) :
    coord p = 2 - (mass v : Int) * coord q := by
  have hm := mass_residue v hu
  have hmod : (mass v * q) % 6 = q % 6 := by
    rw [Nat.mul_mod, hm, Nat.one_mul, Nat.mod_mod]
  have he : ((mass v * q : Nat) : Int) = (mass v : Int) * (q : Int) :=
    Int.natCast_mul _ _
  unfold Next at hp
  unfold coord
  split <;> split <;> try rw [Int.mul_neg]
  all_goals omega

/-- Round upward exactly as in the executable certificate. -/
def up (n u : Nat) := (n + u - 1) / u

theorem up_le {n u b : Nat} (hu : 0 < u) :
    up n u ≤ b ↔ n ≤ u * b := by
  unfold up
  rw [Nat.div_le_iff_le_mul_add_pred hu]
  omega

def refine (u : Nat) (step f v : Nat → Nat) (z : Nat) :=
  f z + up (v (step z)) u

/-- One synchronous refinement preserves the certificate, for any step. -/
theorem refine_bound {u : Nat} (hu : 0 < u) {step f v : Nat → Nat}
    (hv : ∀ z, u * f z + v (step z) ≤ u * v z) :
    ∀ z, u * f z + refine u step f v (step z) ≤ u * refine u step f v z := by
  have dec : ∀ z, refine u step f v z ≤ v z := by
    intro z
    have h := hv z
    have hs : f z ≤ v z := Nat.le_of_mul_le_mul_left (by omega) hu
    have hh : v (step z) ≤ u * (v z - f z) := by
      rw [Nat.mul_sub]
      omega
    have hq := (up_le hu).2 hh
    unfold refine
    omega
  intro z
  have h : v (step z) ≤ u * up (v (step z)) u := (up_le hu).1 (Nat.le_refl _)
  exact Nat.le_trans (Nat.add_le_add_left (Nat.le_trans (dec (step z)) h) _)
    (by simp only [refine, Nat.mul_add, Nat.le_refl])

/-- A constant starting vector from any upper bound for the previous stage. -/
theorem init_bound {u m : Nat} (hu : 1 < u) (step : Nat → Nat)
    {f : Nat → Nat} (hm : ∀ z, f z ≤ m) :
    let v := fun _ : Nat => up (u*m) (u-1)
    ∀ z, u * f z + v (step z) ≤ u * v z := by
  let c := up (u*m) (u-1)
  have h : u*m ≤ (u-1)*c :=
    (up_le (u := u-1) (by omega)).1 (Nat.le_refl _)
  rw [Nat.sub_mul, Nat.one_mul] at h
  have hc : c ≤ u*c := by
    simpa only [Nat.one_mul] using
      Nat.mul_le_mul_right c (show 1 ≤ u by omega)
  intro _ z
  change u * f z + c ≤ u*c
  have := Nat.mul_le_mul_left u (hm z)
  omega

/-- Numerator of the first n terms with common denominator u^n. -/
def geomNum (u : Nat) (step f : Nat → Nat) : Nat → Nat → Nat
  | 0, _ => 0
  | n+1, z => u^(n+1) * f z + geomNum u step f n (step z)

/-- A componentwise integer supersolution bounds every prefix. The step
    may be a non-invertible dilation, as it is for u = 7 and u = 13. -/
theorem geom_bound {u : Nat} {step f v : Nat → Nat}
    (hv : ∀ z, u * f z + v (step z) ≤ u * v z) (n z : Nat) :
    geomNum u step f n z ≤ u^n * v z := by
  induction n generalizing z with
  | zero => exact Nat.zero_le _
  | succ n ih =>
    rw [geomNum, Nat.pow_succ, Nat.mul_assoc, Nat.mul_assoc]
    have h := Nat.mul_le_mul_left (u^n) (hv z)
    rw [Nat.mul_add] at h
    exact Nat.le_trans (Nat.add_le_add_left (ih (step z)) _) h

open Lean.Grind

variable {R : Type} [CommRing R] [LE R] [LT R] [Std.IsLinearOrder R]
  [Std.LawfulOrderLT R] [OrderedRing R]

/-- A barrier for the actual recurrence, after clearing denominators.
    a = input, b = previous mass, c = linear, d = branching. -/
theorem barrier {a b c d : R}
    (hb : 0 ≤ b) (hd : 0 ≤ d) (h : 200*b ≤ 1)
    (ha : 15000*a ≤ 1) (hc : 1000*c ≤ 965*b) (hm : (1 - b)*d ≤ 4*b*b) :
    200*(a + c + d) ≤ 1 := by
  have hd' := OrderedRing.mul_le_mul_of_nonneg_right h hd
  have hb' := OrderedRing.mul_le_mul_of_nonneg_right h hb
  grind

theorem bounded {A a c d : Nat → R}
    (zero : A 0 = 0) (pos : ∀ n, 0 ≤ A n) (nonneg : ∀ n, 0 ≤ d n)
    (step : ∀ n, 200*A n ≤ 1 →
      A (n+1) ≤ a n + c n + d n ∧ 15000*a n ≤ 1 ∧
      1000*c n ≤ 965*A n ∧ (1 - A n)*d n ≤ 4*A n*A n) :
    ∀ n, 200*A n ≤ 1 := by
  intro n
  induction n with
  | zero => rw [zero]; grind
  | succ n ih =>
    obtain ⟨hl, ha, hc, hm⟩ := step n ih
    have := barrier (pos n) (nonneg n) ih ha hc hm
    grind

#print axioms next_unique
#print axioms source
#print axioms signed_step
#print axioms up_le
#print axioms refine_bound
#print axioms init_bound
#print axioms geom_bound
#print axioms barrier
#print axioms bounded

end ATG.Transfer
