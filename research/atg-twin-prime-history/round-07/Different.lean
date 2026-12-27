import Pair216
import Four
import Fibre

/-! Four prime roots with different reduced labels and determinant 180.
    This certifies a witness, not the minimum in the computational census. -/
namespace ATG.Different
open ATG.Envelope ATG.StarSeeds ATG.ActualPair ATG.Fibre

theorem common55 : History 55 [7,13] :=
  History.product
    (History.low 0 (via_interval (k := 1) (by decide) (by decide) (by decide))
      (via_interval (k := 1) (by decide) (by decide) (by decide)))
    (History.low 1 (via_interval (k := 2) (by decide) (by decide) (by decide))
      (via_interval (k := 2) (by decide) (by decide) (by decide)))

theorem up6691 : Upper 6691 :=
  ⟨1114, rfl, via_interval (k := 7) (by decide +kernel) (by decide) (by decide),
    via_interval (k := 7) (by decide +kernel) (by decide) (by decide)⟩

theorem root2174573 : IsPrime 2174573 ∧ History 2174573 [7,7,13,6691] ∧
    ¬IsPrime (2174573+2) := by
  have hp : IsPrime 2174573 := via_interval (k := 11) (by decide +kernel) (by decide) (by decide)
  exact ⟨hp, split_history (k := 362428) ATG.Pair216.common
    (History.product (high upper13) (high up6691)) (by decide) (by decide) (by decide) hp⟩

theorem up193 : Upper 193 :=
  ⟨31, rfl, via_interval (k := 4) (by decide +kernel) (by decide) (by decide),
    via_interval (k := 4) (by decide +kernel) (by decide) (by decide)⟩

theorem up523 : Upper 523 :=
  ⟨86, rfl, via_interval (k := 5) (by decide +kernel) (by decide) (by decide),
    via_interval (k := 5) (by decide +kernel) (by decide) (by decide)⟩

theorem root2523473 : IsPrime 2523473 ∧ History 2523473 [7,7,193,523] ∧
    ¬IsPrime (2523473+2) := by
  have hp : IsPrime 2523473 := via_interval (k := 11) (by decide +kernel) (by decide) (by decide)
  exact ⟨hp, split_history (k := 420578) ATG.Pair216.common
    (History.product (high up193) (high up523)) (by decide) (by decide) (by decide) hp⟩

theorem up53551 : Upper 53551 :=
  ⟨8924, rfl, via_interval (k := 8) (by decide +kernel) (by decide) (by decide),
    via_interval (k := 8) (by decide +kernel) (by decide) (by decide)⟩

theorem root2945303 : IsPrime 2945303 ∧ History 2945303 [7,13,53551] ∧
    ¬IsPrime (2945303+2) := by
  have hp : IsPrime 2945303 := via_interval (k := 11) (by decide +kernel) (by decide) (by decide)
  exact ⟨hp, split_history (k := 490883) common55
    (high up53551) (by decide) (by decide) (by decide) hp⟩

theorem up62143 : Upper 62143 :=
  ⟨10356, rfl, via_interval (k := 8) (by decide +kernel) (by decide) (by decide),
    via_interval (k := 8) (by decide +kernel) (by decide) (by decide)⟩

theorem root3417863 : IsPrime 3417863 ∧ History 3417863 [7,13,62143] ∧
    ¬IsPrime (3417863+2) := by
  have hp : IsPrime 3417863 := via_interval (k := 11) (by decide +kernel) (by decide) (by decide)
  exact ⟨hp, split_history (k := 569643) common55
    (high up62143) (by decide) (by decide) (by decide) hp⟩

def row (b c u v g : Nat) : Prop :=
  2^21 < b ∧ b < c ∧ c ≤ 2^22 ∧ b%30 = 23 ∧ c%30 = 23 ∧
  6 ∣ c-b ∧ 6*(c-b) ≤ b ∧ b+2 = g*u ∧ c+2 = g*v ∧ Nat.Coprime u v

theorem different :
    row 2174573 2523473 86983 100939 25 ∧
    row 2945303 3417863 53551 62143 55 ∧
    86983*62143 ≠ 100939*53551 ∧
    ATG.Four.det 2174573 2523473 2945303 3417863 = 180 ∧
    ¬ (60*6 : Int) ∣ 180 := by
  unfold row
  decide

/-- Same first three traces, with the common denominator 7*u*v
    in each four-leaf matrix. -/
theorem first :
    ATG.Pair216.normalized 13 6691 1 ∧ ATG.Pair216.normalized 13 6691 2 ∧
    ATG.Pair216.normalized 13 6691 3 ∧ ATG.Pair216.normalized 193 523 1 ∧
    ATG.Pair216.normalized 193 523 2 ∧ ATG.Pair216.normalized 193 523 3 := by
  unfold ATG.Pair216.normalized
  decide +kernel

/-- Sparse action of (7*13*u) H on 5,11,u. -/
def act (u : Int) (w : Nat → Int) : Nat → Int
  | 0 => 26*u*w 0 - 7*u*w 1
  | 1 => 14*u*w 1 - 91*w 2
  | 2 => 26*u*w 0
  | _ => 0

def col (u : Int) (j : Nat) : Nat → Nat → Int
  | 0 => fun i => if i = j then 1 else 0
  | n+1 => act u (col u j n)

def norm (u : Int) (n : Nat) : Prop :=
  ((List.range 3).map (fun i => col u i n i)).sum = (26*u)^n + (14*u)^n

theorem second :
    norm 53551 1 ∧ norm 53551 2 ∧ norm 62143 1 ∧ norm 62143 2 := by
  unfold norm
  decide +kernel

#print axioms common55
#print axioms up6691
#print axioms root2174573
#print axioms up193
#print axioms up523
#print axioms root2523473
#print axioms up53551
#print axioms root2945303
#print axioms up62143
#print axioms root3417863
#print axioms different
#print axioms first
#print axioms second
end ATG.Different
