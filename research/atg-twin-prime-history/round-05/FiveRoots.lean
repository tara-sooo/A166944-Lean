import StarSeeds

/-! A five-root certificate with one common pivot. All nine leaves at each
    root are upper primes. Only the integer projections used on the arms
    of the tensor are computed here. -/
namespace ATG.FiveRoots

open ATG.Envelope ATG.StarSeeds ATG.ActualPair

def Witness (p : Nat) (v : List Nat) : Prop :=
  650000000 < p ∧ p ≤ 1300000000 ∧ p % 6 = 5 ∧ IsPrime p ∧
  ¬ IsPrime (p+2) ∧ v.length = 9 ∧ (∀ u ∈ v, Upper u) ∧
  v.prod = p+2 ∧ History p v

private theorem forest {v : List Nat} (h : ∀ u ∈ v, Upper u) : History v.prod v := by
  induction v with
  | nil => exact History.one
  | cons u v ih =>
    exact History.product (high (h u (by simp))) (ih (by
      intro a ha
      exact h a (by simp [ha])))

theorem make {k u : Nat} {v : List Nat}
    (bounds : 650000000 < 6*k+5 ∧ 6*k+5 ≤ 1300000000)
    (hp : IsPrime (6*k+5))
    (len : (u::v).length = 9) (hu : Upper u) (hv : ∀ a ∈ v, Upper a)
    (h₂ : 2 ≤ v.prod) (eq : u * v.prod = 6*k+7) :
    Witness (6*k+5) (u::v) := by
  have h₁ : 2 ≤ u := by rcases hu with ⟨n,rfl,_,_⟩; omega
  have hs := History.splitLow hp h₁ h₂ eq (high hu) (forest hv)
  refine ⟨bounds.1, bounds.2, by omega, hp, fun h => h.2 _ _ h₁ h₂ eq,
    len, ?_, eq, hs⟩
  intro a ha
  rcases List.mem_cons.mp ha with he|he
  · exact he.symm ▸ hu
  · exact hv a he

def v0 : List Nat := [7, 7, 7, 7, 7, 7, 7, 13, 61]

set_option maxHeartbeats 8000000 in
theorem witness0 : Witness 653069597 v0 :=
  make (k := 108844932) (u := 7) (v := [7, 7, 7, 7, 7, 7, 13, 61]) (by decide)
    (via_interval (k := 15) (by decide +kernel) (by decide) (by decide))
    (by decide) upper7
    (by simp [upper7, upper13, upper61]) (by decide) (by decide)

def v1 : List Nat := [7, 7, 7, 7, 7, 7, 13, 13, 43]

set_option maxHeartbeats 8000000 in
theorem witness1 : Witness 854955281 v1 :=
  make (k := 142492546) (u := 7) (v := [7, 7, 7, 7, 7, 13, 13, 43]) (by decide)
    (via_interval (k := 15) (by decide +kernel) (by decide) (by decide))
    (by decide) upper7
    (by simp [upper7, upper13, upper43]) (by decide) (by decide)

def v2 : List Nat := [7, 7, 7, 7, 7, 13, 13, 19, 19]

set_option maxHeartbeats 8000000 in
theorem witness2 : Witness 1025378261 v2 :=
  make (k := 170896376) (u := 7) (v := [7, 7, 7, 7, 13, 13, 19, 19]) (by decide)
    (via_interval (k := 15) (by decide +kernel) (by decide) (by decide))
    (by decide) upper7
    (by simp [upper7, upper13, upper19]) (by decide) (by decide)

def v3 : List Nat := [7, 7, 7, 7, 7, 7, 13, 19, 31]

set_option maxHeartbeats 8000000 in
theorem witness3 : Witness 900838391 v3 :=
  make (k := 150139731) (u := 7) (v := [7, 7, 7, 7, 7, 13, 19, 31]) (by decide)
    (via_interval (k := 15) (by decide +kernel) (by decide) (by decide))
    (by decide) upper7
    (by simp [upper7, upper13, upper19, upper31]) (by decide) (by decide)

def v4 : List Nat := [7, 7, 7, 7, 7, 13, 13, 13, 31]

set_option maxHeartbeats 8000000 in
theorem witness4 : Witness 1144674347 v4 :=
  make (k := 190779057) (u := 7) (v := [7, 7, 7, 7, 13, 13, 13, 31]) (by decide)
    (via_interval (k := 16) (by decide +kernel) (by decide) (by decide))
    (by decide) upper7
    (by simp [upper7, upper13, upper31]) (by decide) (by decide)

def coords (v : List Nat) : Int × Int :=
  let x := Int.ofNat (v.count 7) - Int.ofNat (v0.count 7)
  let y := Int.ofNat (v.count 61) - Int.ofNat (v0.count 61)
  (x - 2*y, y - x)

theorem certificate :
    Witness 653069597 v0 ∧
    Witness 854955281 v1 ∧
    Witness 1025378261 v2 ∧
    Witness 900838391 v3 ∧
    Witness 1144674347 v4 ∧
    coords v1 = (1,0) ∧ coords v2 = (0,1) ∧
    coords v3 = (1,0) ∧ coords v4 = (0,1) :=
  ⟨witness0, witness1, witness2, witness3, witness4, by decide, by decide, by decide, by decide⟩

#print axioms make
#print axioms certificate

end ATG.FiveRoots
