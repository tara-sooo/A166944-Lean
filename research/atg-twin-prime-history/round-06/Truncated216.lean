import StarSeeds

/-! Same modulus, same upper list, equal traces through m-2, but a
    nonterminal prime remains in each reduced product. -/
namespace ATG.Truncated216

open ATG.Envelope ATG.StarSeeds ATG.ActualPair

def P : Nat := 9950063
def Q : Nat := 9951143
def B : Nat := 1990013
def C : Nat := 1990229
def leaves := [7,19,31,31,109]

theorem upper109 : Upper 109 :=
  ⟨17,rfl, via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩

theorem primes : IsPrime P ∧ IsPrime Q ∧ IsPrime 18257 ∧ IsPrime C :=
  ⟨via_interval (k := 12) (by decide +kernel) (by decide) (by decide),
   via_interval (k := 12) (by decide +kernel) (by decide) (by decide),
   via_interval (k := 8) (by decide +kernel) (by decide) (by decide),
   via_interval (k := 11) (by decide +kernel) (by decide) (by decide)⟩

theorem contacts :
    2^23 < P ∧ P < Q ∧ Q ≤ 2^24 ∧ P%6 = 5 ∧ Q%6 = 5 ∧
    Nat.gcd (P+2) (Q+2) = 5 ∧ P+2 = 5*B ∧ Q+2 = 5*C ∧
    Nat.Coprime B C ∧ C-B = 216 ∧ 216*(C-B) ≤ B ∧
    B = 18257*109 ∧ 18257%6 = 5 ∧ C%6 = 5 := by decide

theorem histories :
    History B [19,31,31,109] ∧ History C [19,31,31,109] ∧
    History P leaves ∧ History Q leaves := by
  have five : History 5 [7] :=
    History.low 0 (via_interval (k := 1) (by decide) (by decide) (by decide))
      (via_interval (k := 1) (by decide) (by decide) (by decide))
  have pair := History.product (high upper31) (high upper31)
  have base := History.product (high upper19) pair
  have hr : History 18257 [19,31,31] :=
    History.splitLow (k := 3042) (a := 19) (b := 31*31)
      primes.2.2.1 (by decide) (by decide) (by decide) (high upper19) pair
  have hb : History B [19,31,31,109] :=
    History.product hr (high upper109)
  have hc : History C [19,31,31,109] :=
    History.splitLow (k := 331704) (a := 19*(31*31)) (b := 109)
      primes.2.2.2 (by decide) (by decide) (by decide) base (high upper109)
  exact ⟨hb,hc,
    History.splitLow (k := 1658343) (a := 5) (b := B)
      primes.1 (by decide) (by decide) (by decide) five hb,
    History.splitLow (k := 1658523) (a := 5) (b := C)
      primes.2.1 (by decide) (by decide) (by decide) five hc⟩

def den : Int := 7*19*31*109

/-- The two laminar matrices in the same order of leaves. The internal
    closure is on [1,3] for the first root, [1,4] for the second. -/
def entry (second : Bool) (i j : Nat) : Int :=
  match i, j with
  | 0,0 | 4,0 => 2*(den/7)
  | 0,1 => -(den/19)
  | 1,2 | 2,3 => -(den/31)
  | 3,4 => -(den/109)
  | 3,1 => if second then 0 else 2*(den/19)
  | 4,1 => if second then -2*(den/19) else 0
  | _,_ => 0

def power (second : Bool) : Nat → Nat → Nat → Int
  | 0, i, j => if i = j then 1 else 0
  | n+1, i, j =>
    ((List.range 5).map (fun t => entry second i t * power second n t j)).sum

def tr (second : Bool) (n : Nat) : Int :=
  ((List.range 5).map (fun i => power second n i i)).sum

theorem truncated :
    tr false 1 = tr true 1 ∧ tr false 2 = tr true 2 ∧
    (tr false 3 - tr true 3)*18259 = 6*den^3 ∧ tr false 3 ≠ tr true 3 := by
  decide +kernel

#print axioms primes
#print axioms contacts
#print axioms histories
#print axioms truncated

end ATG.Truncated216
