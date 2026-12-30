import Marked

/-! A five-slot triangle and a six-slot value on the common pin family.
    The finite subset tests use x = 2^32. Primality and partner
    membership are checked in actual.py. -/
namespace ATG.R124.Rows
open ATG.R121.Divisors ATG.R122.Marked

def five : List Nat := [5,47,53,59,4703]
def six : List Nat := [5,47,53,59,61,79]

def raw (ps : List Nat) (q : Nat) : Int := alt (high 42055) 1 (ps.erase q)
def single (ps : List Nat) (q : Nat) : Int := alt (low 42055) q (ps.erase q)

def pair (ps : List Nat) (p q : Nat) : Int :=
  if p < q ∧ p*q ≤ 26987 then
    (if p*q ≤ 84 then 5 else 8) *
      alt (low 42055) (p*q) ((ps.erase p).erase q)
  else if p < q ∧ p*q ≤ 42055 then
    2 * alt (low 52498) (p*q) ((ps.erase p).erase q)
  else 0

def payments (ps : List Nat) : List Int :=
  ps.map fun p => (ps.map (pair ps p)).sum

theorem products :
    five.prod = 3455976035 ∧ five.prod+2 = 1951*1771387 ∧
    six.prod = 3541218055 ∧ six.prod-2 = 157*22555529 := by decide

set_option maxRecDepth 8192 in
theorem cutoffs :
    (42055:Nat)^25 ≤ (2^32)^12 ∧ (2^32:Nat)^12 < 42056^25 ∧
    (26987:Nat)^50 ≤ (2^32)^23 ∧ (2^32:Nat)^23 < 26988^50 ∧
    (52498:Nat)^100 ≤ (2^32)^49 ∧ (2^32:Nat)^49 < 52499^100 ∧
    (84:Nat)^5 ≤ 2^32 ∧ (2:Nat)^32 < 85^5 ∧
    (2^32:Nat)^7 < 5^100 ∧ (5:Nat)^100 ≤ (2^32)^8 ∧
    (2^32:Nat)^17 < 47^100 := by decide

set_option maxRecDepth 8192 in
theorem fiveSlots :
    five.map (raw five) = [0,0,0,0,0] ∧
    five.map (single five) = [0,0,0,0,0] ∧
    payments five = [-16,0,0,0,0] := by decide

set_option maxRecDepth 8192 in
theorem sixSlots :
    six.map (raw six) = [-6,0,0,0,0,0] ∧
    six.map (single six) = [6,0,0,0,0,0] ∧
    payments six = [-120,0,0,0,0,0] := by decide

#print axioms products
#print axioms cutoffs
#print axioms fiveSlots
#print axioms sixSlots
end ATG.R124.Rows
