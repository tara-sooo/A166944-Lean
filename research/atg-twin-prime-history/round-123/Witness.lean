import Marked

/-! Direct subset sums on one five-slot input. Primality of these
    integers and the partner is checked in pair_records.py. -/
namespace ATG.R123.Witness
open ATG.R121.Divisors ATG.R122.Marked

def ps : List Nat := [3,7,107,109,137]

def raw (q : Nat) : Int := alt (high 5712) 1 (ps.erase q)
def single (q : Nat) : Int := alt (low 5712) q (ps.erase q)

def pair (p q : Nat) : Int :=
  if p < q ∧ p*q ≤ 3983 then
    (if p*q ≤ 36 then 5 else 8) *
      alt (low 5712) (p*q) ((ps.erase p).erase q)
  else if p < q ∧ p*q ≤ 5712 then
    2 * alt (low 6841) (p*q) ((ps.erase p).erase q)
  else 0

theorem products : ps.prod = 33554451 ∧ ps.prod+2 = 61*550073 ∧
    2^25 ≤ ps.prod ∧ ps.prod+2 ≤ 2^26 := by decide

set_option maxRecDepth 4096 in
theorem cutoffs :
    (5712:Nat)^25 ≤ (2^26)^12 ∧ (2^26:Nat)^12 < 5713^25 ∧
    (3983:Nat)^50 ≤ (2^26)^23 ∧ (2^26:Nat)^23 < 3984^50 ∧
    (6841:Nat)^100 ≤ (2^26)^49 ∧ (2^26:Nat)^49 < 6842^100 ∧
    (36:Nat)^5 ≤ 2^26 ∧ (2:Nat)^26 < 37^5 ∧
    (3:Nat)^100 > 2^26 ∧ (137:Nat)^3 ≤ 2^26 := by decide

set_option maxRecDepth 4096 in
theorem before : ps.map raw = [0,0,0,0,0] ∧
    ps.map single = [0,0,0,0,0] := by decide

/- Twice the normalized semiprime mark, by first factor. -/
set_option maxRecDepth 4096 in
theorem after : ps.map (fun p => (ps.map (pair p)).sum) = [-10,0,0,0,0] := by
  decide

#print axioms products
#print axioms cutoffs
#print axioms before
#print axioms after
end ATG.R123.Witness
