import StarSeeds

/-! A pair at modulus 216 with the same first three traces. The two
    common occurrences of 5 are LOWER leaves, each recorded as colour 7. -/
namespace ATG.Pair216

open ATG.Envelope ATG.ActualPair ATG.StarSeeds

theorem common : History 25 [7,7] := by
  have lo : History 5 [7] :=
    History.low 0 (via_interval (k := 1) (by decide) (by decide) (by decide))
      (via_interval (k := 1) (by decide) (by decide) (by decide))
  exact History.product lo lo

def Witness (p u v : Nat) : Prop :=
  2^20 < p ∧ p ≤ 2^21 ∧ p%6 = 5 ∧ IsPrime p ∧ ¬IsPrime (p+2) ∧
  p+2 = 25*(u*v) ∧ Upper u ∧ Upper v ∧ History p [7,7,u,v]

theorem make {k u v : Nat} (hu : Upper u) (hv : Upper v) (hm : 2 ≤ u*v)
    (he : 25*(u*v) = 6*k+7) (hp : IsPrime (6*k+5))
    (hw : 2^20 < 6*k+5 ∧ 6*k+5 ≤ 2^21) : Witness (6*k+5) u v :=
  ⟨hw.1, hw.2, by omega, hp, fun h => h.2 25 (u*v) (by decide) hm he,
    he.symm, hu, hv, History.splitLow hp (by decide) hm he common
    (History.product (high hu) (high hv))⟩

theorem left : Witness 1206323 73 661 :=
  make (k := 201053)
    ⟨11, rfl, via_interval (k := 4) (by decide) (by decide) (by decide),
      via_interval (k := 4) (by decide) (by decide) (by decide)⟩
    ⟨109, rfl, via_interval (k := 5) (by decide) (by decide) (by decide),
      via_interval (k := 5) (by decide) (by decide) (by decide)⟩
    (by decide) (by decide)
    (via_interval (k := 11) (by decide +kernel) (by decide) (by decide))
    (by decide)

theorem right : Witness 1211723 19 2551 :=
  make (k := 201953) upper19
    ⟨424, rfl, via_interval (k := 6) (by decide) (by decide) (by decide),
      via_interval (k := 6) (by decide) (by decide) (by decide)⟩
    (by decide) (by decide)
    (via_interval (k := 11) (by decide +kernel) (by decide) (by decide))
    (by decide)

def B : Nat := 73*661
def C : Nat := 19*2551

set_option exponentiation.threshold 50000 in
theorem contacts :
    Nat.gcd (1206323+2) (1211723+2) = 25 ∧ Nat.Coprime B C ∧
    C-B = 6^3 ∧ 6^3 ∣ C-B ∧ 6^3*(C-B) ≤ B ∧ C ≤ 2^((6^3)^2) := by
  exact ⟨by decide, by decide, by decide, by decide, by decide,
    Nat.le_trans (show C ≤ 2^16 by decide) (Nat.pow_le_pow_right (by decide) (by decide))⟩

/-- Entries of (7 u v) H, with the ordered leaves 5,5,u,v. -/
def entry (u v : Int) (i j : Nat) : Int :=
  match i, j with
  | 0,0 | 1,1 => 2*u*v
  | 0,1 => -(u*v)
  | 1,2 => -(7*v)
  | 2,3 => -(7*u)
  | 3,0 => -(2*u*v)
  | _,_ => 0

def power (u v : Int) : Nat → Nat → Nat → Int
  | 0, i, j => if i = j then 1 else 0
  | n+1, i, j =>
    ((List.range 4).map (fun t => entry u v i t * power u v n t j)).sum

def tr (u v : Int) (n : Nat) : Int :=
  ((List.range 4).map (fun i => power u v n i i)).sum

def normalized (u v : Int) (n : Nat) : Prop :=
  tr u v n = 2*(2*u*v)^n

theorem first_three :
    normalized 73 661 1 ∧ normalized 73 661 2 ∧ normalized 73 661 3 ∧
    normalized 19 2551 1 ∧ normalized 19 2551 2 ∧ normalized 19 2551 3 := by
  unfold normalized
  decide +kernel

theorem fourth :
    tr 73 661 4 = 2*(2*48253)^4 + 392*48253^3 ∧
    tr 19 2551 4 = 2*(2*48469)^4 + 392*48469^3 ∧
    tr 73 661 4 * (7*48469)^4 > tr 19 2551 4 * (7*48253)^4 := by
  decide +kernel

#print axioms common
#print axioms make
#print axioms left
#print axioms right
#print axioms contacts
#print axioms first_three
#print axioms fourth

end ATG.Pair216
