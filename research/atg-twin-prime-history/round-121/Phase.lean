import Std

/-! Rational coordinates for finite polynomial identities. The analytic
    transforms and integrations used with these identities are not formalized. -/
namespace ATG.R121.Phase

structure Coord where
  re : Rat
  im : Rat

def e : Coord := ⟨1,0⟩
def mul (a b : Coord) : Coord := ⟨a.re*b.re-a.im*b.im, a.im*b.re+a.re*b.im⟩
def sub (a b : Coord) : Coord := ⟨a.re-b.re, a.im-b.im⟩
def square (a : Coord) : Rat := a.re*a.re + a.im*a.im

theorem multiplicative (a b : Coord) : square (mul a b) = square a * square b := by
  simp only [square,mul]
  grind

theorem unit (a : Coord) (h : square a = 1) :
    square (sub e a) = 2-2*a.re := by
  simp only [square,sub,e] at *
  grind

/-- Starting from z, branch on omission and inclusion with opposite signs. -/
def raw (z : Coord) : List Coord → Coord
  | [] => z
  | a::as => sub (raw z as) (raw (mul z a) as)

def product : List Coord → Coord
  | [] => e
  | a::as => mul (sub e a) (product as)

private theorem distrib (z a w : Coord) :
    sub (mul z w) (mul (mul z a) w) = mul z (mul (sub e a) w) := by
  simp only [mul,sub,e,Coord.mk.injEq]
  constructor <;> grind

theorem factor (z : Coord) (ps : List Coord) :
    raw z ps = mul z (product ps) := by
  induction ps generalizing z with
  | nil =>
    cases z
    simp only [raw,product,mul,e,Coord.mk.injEq]
    constructor <;> grind
  | cons a ps ih => rw [raw, product, ih, ih, distrib]

theorem normProduct (ps : List Coord) (h : ∀ p ∈ ps, square p = 1) :
    square (product ps) = (ps.map (fun p => 2-2*p.re)).prod := by
  induction ps with
  | nil => simp only [product,e,square,List.map_nil,List.prod_nil]; grind
  | cons a ps ih =>
    simp only [List.forall_mem_cons] at h
    rw [product,multiplicative,unit a h.1,ih h.2,List.map_cons,List.prod_cons]

/-- Finite last step of the one-sided comparison. The hypotheses are
    inputs in normalized units, including a separate allowance for o(1).
    They are not estimates of any number-theoretic sum by Lean. -/
theorem margin (twins semi base core small high err : Rat)
    (id : 2*twins = base + semi - (core+small+high) + err)
    (a : 552 ≤ 1000*base) (b : 0 ≤ semi) (c : 1000*core ≤ 540)
    (d : 10000*small ≤ 5) (f : 10000*high ≤ 11)
    (g : -3 ≤ 10000*err) : 5 < 1000*twins := by grind

#print axioms multiplicative
#print axioms unit
#print axioms factor
#print axioms normProduct
#print axioms margin
end ATG.R121.Phase
