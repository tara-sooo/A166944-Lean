import Balance
import PrimeGraph

/-! Three reciprocal marginals on actual two-edge paths.
    Each root has a common 7^2 * 31 factor in its neighbour. -/
namespace ATG.DeepExample
open ATG.Envelope ATG.Residual ATG.PrimeGraph

def Links (p q x y : Nat) :=
  IsPrime p ∧ IsPrime q ∧ IsPrime x ∧ IsPrime y ∧
  270000000 < p ∧ p ≤ 540000000 ∧ p+2 = 7^2*31*q ∧
  (p+2)%x ≠ 0 ∧ (p+2)%y ≠ 0 ∧ Edge p q ∧ Edge q x ∧ Edge q y

private theorem pairs {p q x y : Nat}
    (hp : trial p 12 = true) (hq : trial q 7 = true)
    (hx : trial x 1 = true) (hy : trial y 1 = true)
    (rows : 270000000 < p ∧ p ≤ 540000000 ∧ p+2 = 7^2*31*q ∧
      (p+2)%x ≠ 0 ∧ (p+2)%y ≠ 0 ∧ p%6 = 5 ∧ q%6 = 1 ∧
      7 ≤ q ∧ 2 ≤ (q-2)/x ∧ x*((q-2)/x)=q-2 ∧
      2 ≤ (q-2)/y ∧ y*((q-2)/y)=q-2) : Links p q x y := by
  obtain ⟨a,b,c,d,e,f,g,h,i,j,k,l⟩ := rows
  have pp := certified hp
  have pq := certified hq
  have px := certified hx
  have py := certified hy
  have ep : p = 6*(p/6)+5 := by omega
  have eq : q = 6*(q/6-1)+7 := by omega
  have e1 : q*1519 = 6*(p/6)+7 := by rw [Nat.mul_comm]; omega
  refine ⟨pp,pq,px,py,a,b,c,d,e,?_,?_,?_⟩
  · rw [ep]
    exact .low (ep ▸ pp) pq (by decide : 2 ≤ 1519) e1
  · rw [eq]
    exact .high (eq ▸ pq) px i (by omega)
  · rw [eq]
    exact .high (eq ▸ pq) py k (by omega)

set_option maxHeartbeats 4000000 in
theorem rowA : Links 272081759 179119 37 47 := by
  apply pairs <;> decide +kernel

set_option maxHeartbeats 4000000 in
theorem rowB : Links 324687767 213751 37 53 := by
  apply pairs <;> decide +kernel

set_option maxHeartbeats 4000000 in
theorem rowC : Links 518387609 341269 47 53 := by
  apply pairs <;> decide +kernel

theorem paths {p q x y} (edge : Links p q x y) :
    Path p x ∧ Path p y := by
  obtain ⟨_,_,px,py,_,_,_,_,_,pq,qx,qy⟩ := edge
  exact ⟨.step pq (.step qx (.here px)), .step pq (.step qy (.here py))⟩

theorem noDirect (p x : Nat) (hp : p ∈ [272081759,324687767,518387609])
    (hx : x ∈ [37,47,53]) : (p+2)%x ≠ 0 := by
  simp only [List.mem_cons, List.not_mem_nil, or_false] at hp hx
  rcases hp with rfl|rfl|rfl <;> rcases hx with rfl|rfl|rfl <;> decide

def ax := 399539647502466041245454143491
def ay := 375147143220189816525197031079
def bx := 336961845645802900236106833039
def bz := 312209962215640450458077435851
def cy := 204651904577383605492202035551
def cz := 201951457529377489821502868519

def Xsum := ax+bx
def Ysum := ay+cy
def Zsum := bz+cz
def Dtotal := 1830461960690860303778540347530

/-- The six positive entries are indexed by the two paths from each
    row. Constant value-times-mass gives the two reciprocal laws. -/
theorem reciprocal :
    0 < ax ∧ 0 < ay ∧ 0 < bx ∧ 0 < bz ∧ 0 < cy ∧ 0 < cz ∧
    37*Xsum = 47*Ysum ∧ 47*Ysum = 53*Zsum ∧
    272081759*(ax+ay) = 324687767*(bx+bz) ∧
    324687767*(bx+bz) = 518387609*(cy+cz) ∧
    Xsum+Ysum+Zsum = Dtotal ∧ (ax+ay)+(bx+bz)+(cy+cz) = Dtotal := by
  decide +kernel

/-- Each label pair has a unique common row. Both probabilities of
    that row are at least 352970 millionths after reversing the law. -/
theorem overlap :
    352970*Xsum ≤ 1000000*ax ∧ 352970*Ysum ≤ 1000000*ay ∧
    352970*Xsum ≤ 1000000*bx ∧ 352970*Zsum ≤ 1000000*bz ∧
    352970*Ysum ≤ 1000000*cy ∧ 352970*Zsum ≤ 1000000*cz := by
  decide +kernel

#print axioms rowA
#print axioms rowB
#print axioms rowC
#print axioms paths
#print axioms noDirect
#print axioms reciprocal
#print axioms overlap
end ATG.DeepExample
