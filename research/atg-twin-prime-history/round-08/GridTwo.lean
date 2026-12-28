import Lean

/-! The auxiliary 2 by 2 contraction for two rows (1,0), (1,h).
    Each block acts on a pair of integers. -/
namespace ATG.GridTwo
abbrev Vec := Int × Int
abbrev Pair := Vec × Vec

def scale (a : Int) (x : Vec) : Vec := (a*x.1,a*x.2)
def plus (x y : Vec) : Vec := (x.1+y.1, x.2+y.2)
def A (x : Vec) : Vec := (x.2, x.1+x.2)
def U (x : Vec) : Vec := (x.2-x.1, x.1)
def P (x : Vec) : Vec := plus x (A x)

theorem units (x : Vec) :
    A (U x) = x ∧ U (A x) = x ∧
    P (U (U x)) = x ∧ U (U (P x)) = x := by
  rcases x with ⟨s,t⟩
  simp [A,U,P,plus]
  <;> omega

def right (h : Int) (x : Pair) : Pair := (plus x.1 (scale h (U x.2)),x.2)
def left (h : Int) (x : Pair) : Pair := (x.1,plus x.2 (scale h (U x.1)))
def unitBlocks (x : Pair) : Pair := (P x.1, U x.2)
def diag (h : Int) (x : Pair) : Pair := (x.1, scale (h*h) x.2)

theorem shears (h : Int) (x : Pair) :
    right (-h) (right h x) = x ∧ left (-h) (left h x) = x := by
  rcases x with ⟨⟨a,b⟩,⟨c,d⟩⟩
  simp [left,right,plus,scale,U]
  <;> grind

/-- Contract the first tag against I and the second against A. -/
def contract (h : Int) (x : Pair) : Pair :=
  let t := A (plus x.1 (scale h x.2))
  (plus x.1 t, scale h t)

theorem factor (h : Int) (x : Pair) :
    contract h x = left h (unitBlocks (diag h (right h x))) := by
  rcases x with ⟨⟨a,b⟩,⟨c,d⟩⟩
  simp [left,right,unitBlocks,diag,contract,A,P,U,scale,plus]
  <;> grind

/-- Scalar weights that keep the determinant order must both be odd.
    In the even-gap case every entry then vanishes modulo 2. -/
theorem scalar {r s h : Int} (odd : r*s%2=1) (even : h%2=0) :
    (r+s)%2=0 ∧ (h*s)%2=0 ∧ (h^2*s)%2=0 := by
  rw [Int.mul_emod] at odd
  have hr : r%2=0 ∨ r%2=1 := by omega
  have hs : s%2=0 ∨ s%2=1 := by omega
  rw [Int.add_emod, Int.mul_emod h, (show h^2 = h*h by grind), Int.mul_emod (h*h),
    Int.mul_emod h h, even]
  rcases hr with h0|h1 <;> rcases hs with h2|h3 <;> simp_all

theorem actual :
    (20899-19429 : Int) = 2*735 ∧ (21193-21061 : Int) = 4*33 ∧
    (19081 : Int)%2 = 1 ∧ (21019 : Int)%2 = 1 ∧
    (735 : Int)%2 = 1 ∧ (33 : Int)%2 = 1 := by decide

#print axioms units
#print axioms shears
#print axioms factor
#print axioms scalar
#print axioms actual
end ATG.GridTwo
