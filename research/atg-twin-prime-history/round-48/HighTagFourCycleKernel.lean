import Std

/-! Finite integer polynomial identities behind the R48 high-tag
four-cycle holonomy. Coprimality is supplied as a Bezout identity;
this does not formalize prime existence, finite-field character
sums, trace estimates or any prime-comparison theorem. -/
namespace ATG.HighTagFourCycleKernel

theorem closed_word_linear_coefficients
    {a b c d : Int} (h : a-b+c-d=0) :
    3*a+(a-b+3*c)=(a+2*b)+3*d := by omega

theorem closed_word_constant_difference
    {a b c d : Int} (h : a-b+c-d=0) :
    3*a*(a-b+3*c)-(a+2*b)*(3*d)=6*(a-b)*(c-b) := by grind

theorem closed_word_polynomial_difference
    {a b c d z : Int} (h : a-b+c-d=0) :
    (z+3*a)*(z+a-b+3*c)-(z+a+2*b)*(z+3*d)
      = 6*(a-b)*(c-b) := by grind

theorem closed_word_same_holonomy
    {a b c d z : Int} (h : a-b+c-d=0)
    (he : (z+3*a)*(z+a-b+3*c)=(z+a+2*b)*(z+3*d)) :
    a=b ∨ c=b := by
  have hp := closed_word_polynomial_difference (z:=z) h
  rw [he,Int.sub_self] at hp
  have h6 : (6:Int)≠0 := by decide
  have hz : (6*(a-b))*(c-b)=0 := hp.symm
  rcases Int.mul_eq_zero.mp hz with ha | hc
  · have hd := (Int.mul_eq_zero.mp ha).resolve_left h6
    exact Or.inl (by omega)
  · exact Or.inr (by omega)

theorem nondegenerate_no_fixed_multiplier
    {a b c d z : Int} (h : a-b+c-d=0)
    (ha : a≠b) (hc : c≠b) :
    (z+3*a)*(z+a-b+3*c)≠(z+a+2*b)*(z+3*d) := by
  intro he
  rcases closed_word_same_holonomy h he with hab | hcb
  · exact ha hab
  · exact hc hcb

-- Congruence/finite-field version via the supplied unit inverse.
theorem nondegenerate_root_product_not_dvd
    {a b c d z q u v : Int}
    (h : a-b+c-d=0)
    (hunit : q*u+6*(a-b)*v=1)
    (hdiv : q ∣ (z+3*a)*(z+a-b+3*c)-(z+a+2*b)*(z+3*d)) :
    q ∣ c-b := by
  rcases hdiv with ⟨j,hj⟩
  have hp := closed_word_polynomial_difference (z:=z) h
  rw [hj] at hp
  exact ⟨u*(c-b)+v*j, by grind⟩

-- A repeated affine root determines the numerical next shift.
theorem repeated_forward_root
    {s a ap : Int} (h : s+3*a=s+3*ap) : a=ap := by omega

theorem repeated_reverse_root
    {s b bp : Int} (h : s+2*b=s+2*bp) : b=bp := by omega

-- For the alternating pair, the two affine roots encode the next even position.
theorem affine_root_pair_step
    {s a b r rp sn : Int}
    (h1 : r=s+3*a) (h2 : rp=s+a+2*b) (h3 : sn=s+a-b) :
    2*(sn-s)=r-rp := by omega

#print axioms closed_word_linear_coefficients
#print axioms closed_word_constant_difference
#print axioms closed_word_polynomial_difference
#print axioms closed_word_same_holonomy
#print axioms nondegenerate_no_fixed_multiplier
#print axioms nondegenerate_root_product_not_dvd
#print axioms repeated_forward_root
#print axioms repeated_reverse_root
#print axioms affine_root_pair_step
end ATG.HighTagFourCycleKernel
