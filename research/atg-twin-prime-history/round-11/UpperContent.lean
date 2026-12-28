import Lean

/-! Finite integer kernel of the actual upper-content / projective-height readout.
    The paper supplies the genealogical decomposition and then takes real logs. -/
namespace ATG.UpperContent

/-- Positive reduced projective height, before taking a logarithm. -/
def heightNum (a b : Nat) : Nat := max a b / Nat.gcd a b

/-- A common factor survives exactly if the two remaining factors are coprime. -/
theorem content {e a b : Nat} (h : a.Coprime b) :
    (e*a).gcd (e*b) = e := by
  rw [Nat.gcd_mul_left, h.gcd_eq_one, Nat.mul_one]

theorem coprime_prod_right (a : Nat) (ys : List Nat)
    (h : ∀ b ∈ ys, a.Coprime b) : a.Coprime ys.prod := by
  induction ys with
  | nil => simp
  | cons b ys ih =>
    simp only [List.prod_cons, Nat.coprime_mul_iff_right]
    exact ⟨h b (by simp), ih (fun c hc => h c (by simp [hc]))⟩

/-- Disjoint prime support (pointwise coprimality suffices) implies
    coprimality of the two whole products, with repetitions allowed. -/
theorem products_coprime (xs ys : List Nat)
    (h : ∀ a ∈ xs, ∀ b ∈ ys, a.Coprime b) : xs.prod.Coprime ys.prod := by
  induction xs with
  | nil => simp
  | cons a xs ih =>
    have ha : a.Coprime ys.prod := coprime_prod_right a ys (h a (by simp))
    simp only [List.prod_cons, Nat.coprime_mul_iff_left]
    exact ⟨ha, ih (fun x hx b hb => h x (by simp [hx]) b hb)⟩

/-- If the physical prime is coprime to its envelope and the envelope is
    at least its shifted neighbour, the quotient of reduced heights is
    EXACTLY the gcd of the neighbour and the envelope. -/
theorem projective_ratio {p m : Nat} (hm : p+2 ≤ m) (hc : p.Coprime m) :
    heightNum p m = (p+2).gcd m * heightNum (p+2) m := by
  unfold heightNum
  rw [Nat.max_eq_right (show p ≤ m by omega), Nat.max_eq_right hm,
      hc.gcd_eq_one, Nat.div_one]
  exact (Nat.mul_div_cancel' (Nat.gcd_dvd_right (p+2) m)).symm

/-- Given the actual upper part e of the neighbour, its residual factor list
    and the nonphysical envelope's residual factor list, the gcd readout
    is exactly e, without a squarefree assumption. -/
theorem support_content {p m e : Nat} {rs es : List Nat}
    (hp : p+2=e*rs.prod) (hm : m=e*es.prod)
    (disjoint : ∀ a ∈ rs, ∀ b ∈ es, a.Coprime b) :
    (p+2).gcd m = e := by
  rw [hp, hm]
  exact content (products_coprime rs es disjoint)

/-- Combined integer identity. Taking logarithms of the positive heights and
    e gives the difference of their logarithmic projective heights. -/
theorem projective_content {p m e : Nat} {rs es : List Nat}
    (hle : p+2 ≤ m) (hc : p.Coprime m)
    (hp : p+2=e*rs.prod) (hm : m=e*es.prod)
    (disjoint : ∀ a ∈ rs, ∀ b ∈ es, a.Coprime b) :
    heightNum p m = e * heightNum (p+2) m := by
  rw [projective_ratio hle hc, support_content hp hm disjoint]

#print axioms content
#print axioms coprime_prod_right
#print axioms products_coprime
#print axioms projective_ratio
#print axioms support_content
#print axioms projective_content
end ATG.UpperContent
