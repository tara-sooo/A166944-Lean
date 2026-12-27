import Pair216
import Fibre

/-! Use Round 06's exact pair itself as the two reduced factors in
    a second pair of primes. The outer pencil has six leaves. -/
namespace ATG.Lift216

open ATG.Envelope ATG.ActualPair ATG.Fibre

def P : Nat := 100124807
def T : Nat := 100573007
def L : List Nat := [7,19,7,7,73,661]
def R : List Nat := [7,19,7,7,19,2551]

theorem common : History 83 [7,19] := by
  have h5 := History.low 0
    (via_interval (k := 1) (by decide) (by decide) (by decide))
    (via_interval (k := 1) (by decide) (by decide) (by decide))
  have h17 := History.low 2
    (via_interval (k := 2) (by decide) (by decide) (by decide))
    (via_interval (k := 2) (by decide) (by decide) (by decide))
  exact History.splitLow (k := 13) (a := 5) (b := 17)
    (via_interval (k := 3) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide) h5 h17

set_option maxHeartbeats 4000000 in
theorem primes : IsPrime P ∧ IsPrime T :=
  ⟨via_interval (k := 14) (by decide +kernel) (by decide) (by decide),
   via_interval (k := 14) (by decide +kernel) (by decide) (by decide)⟩

theorem histories :
    (History P L ∧ ¬IsPrime (P+2)) ∧ (History T R ∧ ¬IsPrime (T+2)) := by
  have hb := ATG.Pair216.left.2.2.2.2.2.2.2.2
  have hc := ATG.Pair216.right.2.2.2.2.2.2.2.2
  exact ⟨split_history (k := 16687467) common hb
          (by decide) (by decide) (by decide) primes.1,
         split_history (k := 16762167) common hc
          (by decide) (by decide) (by decide) primes.2⟩

theorem data :
    2^26 < P ∧ P < T ∧ T ≤ 2^27 ∧ P%6 = 5 ∧ T%6 = 5 ∧
    Nat.gcd (P+2) (T+2) = 83 ∧ P+2 = 83*1206323 ∧ T+2 = 83*1211723 ∧
    Nat.Coprime 1206323 1211723 ∧ 1211723-1206323 = 25*216 ∧
    216*(1211723-1206323) ≤ 1206323 ∧
    mass L = 133*49*48253 ∧ mass R = 133*49*48469 ∧
    Nat.gcd (mass L) (mass R) = 133*49 ∧
    1211723*48253 - 1206323*48469 = 2*216 := by decide

/-- Coefficients of D H for the ordered actual leaves 5,17,5,5,u,v.
    The three lower-left edges close the intervals of 83, b and P
    (or 83, c and T). The same D works for both matrices. -/
def D : Int := 7*19*48253*48469

def act (u v : Int) (w : Nat → Int) : Nat → Int
  | 0 => 2*(D/7)*w 0 - (D/19)*w 1
  | 1 => 2*(D/19)*w 1 - (D/7)*w 2 - 2*(D/7)*w 0
  | 2 => 2*(D/7)*w 2 - (D/7)*w 3
  | 3 => 2*(D/7)*w 3 - (D/u)*w 4
  | 4 => -(D/v)*w 5
  | 5 => -2*(D/7)*(w 2 + w 0)
  | _ => 0

def col (u v : Int) (j : Nat) : Nat → Nat → Int
  | 0 => fun i => if i = j then 1 else 0
  | n+1 => act u v (col u v j n)

def delta (n : Nat) : Int := ((List.range 6).map
  (fun j => col 73 661 j n j - col 19 2551 j n j)).sum

theorem one_missing :
    delta 1 = 0 ∧ delta 2 = 0 ∧ delta 3 = 0 ∧
    delta 4 * (49*48253*48469) = 8*216*D^4 ∧ 0 < delta 4 := by
  decide +kernel

#print axioms common
#print axioms primes
#print axioms histories
#print axioms data
#print axioms one_missing
end ATG.Lift216
