import Std

namespace R126

-- Vertex order is 1,2,3,4 and the edges are 12,13,14,23,24,34.
def digit : Bool → Nat
  | false => 0
  | true => 1

def disjointFree (a b c d e f : Bool) : Prop :=
  ¬ (a = true ∧ f = true) ∧ ¬ (b = true ∧ e = true) ∧ ¬ (c = true ∧ d = true)

theorem edgeCount (a b c d e f : Bool) (h : disjointFree a b c d e f) :
    digit a + digit b + digit c + digit d + digit e + digit f ≤ 3 := by
  cases a <;> cases b <;> cases c <;> cases d <;> cases e <;> cases f <;>
    simp_all [disjointFree, digit]

theorem incidenceExcess (a b c d e f : Bool) (h : disjointFree a b c d e f) :
    (digit a + digit b + digit c - 1) +
    (digit a + digit d + digit e - 1) +
    (digit b + digit d + digit f - 1) +
    (digit c + digit e + digit f - 1) ≤ 3 := by
  cases a <;> cases b <;> cases c <;> cases d <;> cases e <;> cases f <;>
    simp_all [disjointFree, digit]

-- Four point values of a monotone cutoff on {1,r,s,rs}.
theorem toggleBounds (e r s b : Int) (he : e ≤ 1) (hb : 0 ≤ b)
    (hbr : b ≤ r) (hbs : b ≤ s) (hre : r ≤ e) (hse : s ≤ e) :
    -1 ≤ e - r - s + b ∧ e - r - s + b ≤ 1 := by omega

-- Twice the units of L, eliminating half-integers from the coefficient caps.
theorem shellSixA (b z y x : Int) (hb : b ≤ 6) (hz : -24 ≤ z)
    (hy : -111 ≤ y) (hx : -180 ≤ x) : b-z-y-x ≤ 322 := by omega

theorem shellSixP (b z y x : Int) (hb : -6 ≤ b) (hz : z = 0)
    (hy : -30 ≤ y) (hx : -36 ≤ x) : -b-z-y-x ≤ 72 := by omega

-- Net signed consequence is separate from controlling its two pieces.
theorem compensation (outside total core credit cost : Int)
    (hs : total = outside + core) (hc : core ≤ -credit) (ht : -cost ≤ total) :
    credit - cost ≤ outside := by omega

#print axioms edgeCount
#print axioms incidenceExcess
#print axioms toggleBounds
#print axioms shellSixA
#print axioms shellSixP
#print axioms compensation

end R126
