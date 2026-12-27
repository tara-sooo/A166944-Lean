import Lean

/-! Integer coordinate proof of the symbolic transfer identities.  The doubled
antisymmetrizer avoids division by two.  No information on prime pairs is
assumed, and these identities do not certify an estimate for their number. -/
namespace ATG.GapTwo

abbrev Vec (α : Type) := α → α → α → Int

def r12 {α} (z : Int) (f : Vec α) : Vec α :=
  fun a b c => z * f a b c + f b a c
def r13 {α} (z : Int) (f : Vec α) : Vec α :=
  fun a b c => z * f a b c + f c b a
def r23 {α} (z : Int) (f : Vec α) : Vec α :=
  fun a b c => z * f a b c + f a c b
def alt12 {α} (f : Vec α) : Vec α :=
  fun a b c => f a b c - f b a c

theorem yangBaxter {α} (s t : Int) (f : Vec α) :
    r12 s (r13 (s+t) (r23 t f)) = r23 t (r13 (s+t) (r12 s f)) := by
  funext a b c
  simp only [r12, r13, r23]
  grind

theorem fusionQuotient (u : Int) (f : Vec Bool) :
    alt12 (r13 u (r23 (u+1) f)) =
      fun a b c => u*(u+2)*alt12 f a b c := by
  funext a b c
  cases a <;> cases b <;> cases c <;> simp only [alt12, r13, r23] <;> grind

theorem sameLabelWireInverse {α} (s : Int) (f : Vec α) :
    r12 s (r12 (-s) f) = fun a b c => (1-s^2)*f a b c := by
  funext a b c
  simp only [r12]
  grind

#print axioms yangBaxter
#print axioms fusionQuotient
#print axioms sameLabelWireInverse

/-! Four times the same two-wire pencil on a signed genealogical input.
Multiplication uses a single fixed (nonscalar) intervening gate, not a new
basis at each prime. -/
abbrev PairVec (α : Type) := α → α → Int

def wire {α} (z : Int) (f : PairVec α) : PairVec α :=
  fun a b => (2-z)*f a b - (2+z)*f b a
def fixedGate {α} (f : PairVec α) : PairVec α :=
  fun a b => -f a b - 3*f b a

theorem wireComplement {α} (z : Int) (f : PairVec α) (a b : α) :
    wire z f a b + wire (2-z) f a b = 2*wire 1 f a b := by
  simp only [wire]
  grind

theorem wireProduct {α} (s t : Int) (f : PairVec α) :
    wire s (fixedGate (wire t f)) = fun a b => 8*wire (s*t) f a b := by
  funext a b
  simp only [wire, fixedGate]
  grind

theorem wireSpecials {α} (f : PairVec α) (a b : α) :
    wire 0 f a b = 2*(f a b - f b a) ∧
    wire 2 f a b = -4*f b a ∧ wire (-2) f a b = 4*f a b := by
  simp only [wire]
  constructor <;> (try constructor) <;> grind

#print axioms wireComplement
#print axioms wireProduct
#print axioms wireSpecials

end ATG.GapTwo
