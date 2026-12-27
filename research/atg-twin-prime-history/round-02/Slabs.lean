/- The per-edge arithmetic barrier of the reciprocal history kernel.
   Core Lean only; no assumptions about twin primes or routing density. -/
namespace ATHistory

def step (q : Nat) : Nat := if q % 6 = 1 then q - 1 else q + 1

/-- The first nonnegative 6-lattice residue ±1 mod q is at least d(q). -/
theorem first_slot {x q : Nat} (hq : 5 ≤ q)
    (hq6 : q % 6 = 1 ∨ q % 6 = 5) (hx : x % 6 = 0)
    (hadm : x % q = 1 ∨ x % q = q-1) : step q ≤ x := by
  unfold step
  by_cases e : q % 6 = 1
  · simp only [if_pos e]
    by_cases h : x < q
    · rw [Nat.mod_eq_of_lt h] at hadm
      omega
    · omega
  · simp only [if_neg e]
    have e' : q % 6 = 5 := hq6.resolve_left e
    by_cases h : x < q
    · rw [Nat.mod_eq_of_lt h] at hadm
      rcases hadm with h | h <;> omega
    · omega

/-- Subtracting a step already covered by the current remainder preserves the slab. -/
theorem slab_of_remainder {x M s : Nat} (hM : 0 < M)
    (h : s ≤ x % M) : (x - s) / M = x / M := by
  have a := Nat.mod_add_div x M
  have b := Nat.mod_lt x hM
  apply Nat.div_eq_of_lt_le
  · rw [Nat.mul_comm (x/M) M]
    omega
  · rw [Nat.add_mul, Nat.one_mul, Nat.mul_comm (x/M) M]
    omega

theorem legal_slab {x q M : Nat} (hM : 0 < M) (hs : 6 ∣ M) (hd : q ∣ M)
    (hq : 5 ≤ q) (hq6 : q % 6 = 1 ∨ q % 6 = 5) (hx : x % 6 = 0)
    (hadm : x % q = 1 ∨ x % q = q-1) : (x-step q)/M = x/M := by
  apply slab_of_remainder hM
  apply first_slot hq hq6
  · simpa only [Nat.mod_mod_of_dvd x hs] using hx
  · simpa only [Nat.mod_mod_of_dvd x hd] using hadm

/-- Walks may traverse a genuine labelled legal edge in either direction;
    hence this applies to both premeeting arms, not to the common tail. -/
inductive InSlab (M : Nat) : Nat → Nat → Prop where
  | refl (x) : InSlab M x x
  | edge {x q} (h6 : 6 ∣ M) (hd : q ∣ M) (hq : 5 ≤ q)
      (hq6 : q % 6 = 1 ∨ q % 6 = 5) (hx : x % 6 = 0)
      (hadm : x % q = 1 ∨ x % q = q - 1) : InSlab M x (x-step q)
  | symm {x y} (r : InSlab M x y) : InSlab M y x
  | trans {x y z} (r : InSlab M x y) (s : InSlab M y z) : InSlab M x z

theorem slab_invariant {M x y} (hM : 0 < M) (r : InSlab M x y) : x/M = y/M := by
  induction r with
  | refl => rfl
  | edge h6 hd hq hq6 hx hadm => exact (legal_slab hM h6 hd hq hq6 hx hadm).symm
  | symm _ ih => exact ih.symm
  | trans _ _ ih₁ ih₂ => exact ih₁.trans ih₂

/-- Any two ends of such a walk are at distance strictly less than a slab width. -/
theorem slab_distance {M x y} (hM : 0 < M) (r : InSlab M x y) :
    x < y + M ∧ y < x + M := by
  have e := slab_invariant hM r
  have a := Nat.mod_add_div x M
  have b := Nat.mod_add_div y M
  rw [e] at a
  have c := Nat.mod_lt x hM
  have d := Nat.mod_lt y hM
  omega

#print axioms ATHistory.legal_slab
#print axioms ATHistory.slab_distance
end ATHistory
