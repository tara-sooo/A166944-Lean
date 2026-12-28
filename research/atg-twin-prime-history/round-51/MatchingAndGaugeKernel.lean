import Std

/-! Arithmetic kernels of the own-tag numerical matching and the
flat common-divisor cubic gauge. The unit/Bezout and size hypotheses
are supplied. No analytic weighted prime counting is formalized. -/
namespace ATG.MatchingAndGaugeKernel

theorem small_dvd_zero {q n : Int} (h : q ∣ n)
    (hl : n.natAbs<q.natAbs) : n=0 := by
  by_cases hn : n=0
  · exact hn
  have h0 : n.natAbs≠0 := fun hz => hn (Int.natAbs_eq_zero.mp hz)
  have hle := Nat.le_of_dvd (Nat.pos_of_ne_zero h0) (Int.natAbs_dvd_natAbs.mpr h)
  omega

theorem tag_cross_divisibility
    {q a b bp z k D Dp u v : Int}
    (h : q ∣ (b-a)*z-3*a*k*D)
    (hp : q ∣ (bp-a)*z-3*a*k*Dp)
    (hunit : q*u+z*v=1) :
    q ∣ (b-a)*Dp-(bp-a)*D := by
  rcases h with ⟨r,hr⟩
  rcases hp with ⟨rp,hrp⟩
  refine ⟨u*((b-a)*Dp-(bp-a)*D)+v*(r*Dp-rp*D),?_⟩
  grind

theorem reduced_fraction_unique
    {e ep D Dp u v up vp : Int}
    (hf : e*Dp=ep*D)
    (h : e*u+D*v=1) (hp : ep*up+Dp*vp=1)
    (hD : 0<D) (hDp : 0<Dp) :
    D=Dp ∧ e=ep := by
  have hd : D ∣ Dp := ⟨ep*u+Dp*v,by grind⟩
  have hdp : Dp ∣ D := ⟨e*up+D*vp,by grind⟩
  have hle := Int.le_of_dvd hDp hd
  have hle' := Int.le_of_dvd hD hdp
  have heq : D=Dp := by omega
  subst Dp
  have hz : D*(e-ep)=0 := by grind
  have he : e-ep=0 := (Int.mul_eq_zero.mp hz).resolve_left (by omega)
  exact ⟨rfl,by omega⟩

theorem own_tag_numeric_match
    {q a b bp z k D Dp e ep u v uD vD uDp vDp : Int}
    (hc : q ∣ (b-a)*z-3*a*k*D)
    (hcp : q ∣ (bp-a)*z-3*a*k*Dp)
    (hz : q*u+z*v=1)
    (hsmall : ((b-a)*Dp-(bp-a)*D).natAbs<q.natAbs)
    (h1 : a-b=2*e*k) (h2 : a-bp=2*ep*k)
    (hk : k≠0)
    (hu : e*uD+D*vD=1) (hup : ep*uDp+Dp*vDp=1)
    (hD : 0<D) (hDp : 0<Dp) :
    D=Dp ∧ e=ep ∧ b=bp := by
  have h0 := small_dvd_zero (tag_cross_divisibility hc hcp hz) hsmall
  have hprod : (2*k)*(e*Dp-ep*D)=0 := by grind
  have hu2 : 2*k≠0 := Int.mul_ne_zero (by decide) hk
  have he0 := (Int.mul_eq_zero.mp hprod).resolve_left hu2
  have heq : e*Dp=ep*D := by omega
  obtain ⟨hD0,he⟩ := reduced_fraction_unique heq hu hup hD hDp
  exact ⟨hD0,he,by grind⟩

theorem cubic_linearization (z delta : Int) :
    (z+delta)^3-z^3-3*z^2*delta=delta^2*(3*z+delta) := by grind

theorem cubic_linearization_mod
    {q z delta : Int} (h : q ∣ delta^2) :
    q ∣ (z+delta)^3-z^3-3*z^2*delta := by
  rcases h with ⟨t,ht⟩
  exact ⟨t*(3*z+delta),by grind [cubic_linearization]⟩

-- The flat common component: the linearized relative condition gives the
-- homogeneous cubic gauge when the square of the displacement vanishes.
theorem common_cubic_gauge
    {q z zp a b delta : Int}
    (hs : zp=z+delta)
    (hd : q ∣ delta^2)
    (hlin : q ∣ (b-a)*z-3*a*delta) :
    q ∣ b*z^3-a*zp^3 := by
  rcases hlin with ⟨v,hv⟩
  rcases cubic_linearization_mod (z:=z) hd with ⟨w,hw⟩
  exact ⟨v*z^2-a*w,by grind⟩

-- Conversely, assuming a Bezout inverse for z², the same congruence
-- recovers the fixed linearized mask.
theorem common_cubic_gauge_converse
    {q z zp a b delta u v : Int}
    (hs : zp=z+delta) (hd : q ∣ delta^2)
    (hg : q ∣ b*z^3-a*zp^3)
    (hunit : q*u+z^2*v=1) :
    q ∣ (b-a)*z-3*a*delta := by
  rcases hg with ⟨j,hj⟩
  rcases cubic_linearization_mod (z:=z) hd with ⟨w,hw⟩
  have hrel0 : z^2*((b-a)*z-3*a*delta) =
        (b*z^3-a*zp^3)+a*((z+delta)^3-z^3-3*z^2*delta) := by
    rw [hs]
    grind
  have hrel : z^2*((b-a)*z-3*a*delta)=q*(j+a*w) := by
    rw [hrel0,hj,hw]
    grind
  refine ⟨u*((b-a)*z-3*a*delta)+v*(j+a*w),?_⟩
  calc
    (b-a)*z-3*a*delta =
        (q*u+z^2*v)*((b-a)*z-3*a*delta) := by rw [hunit]; simp
    _ = q*u*((b-a)*z-3*a*delta)+v*(z^2*((b-a)*z-3*a*delta)) := by grind
    _ = q*(u*((b-a)*z-3*a*delta)+v*(j+a*w)) := by rw [hrel]; grind

#print axioms small_dvd_zero
#print axioms tag_cross_divisibility
#print axioms reduced_fraction_unique
#print axioms own_tag_numeric_match
#print axioms cubic_linearization
#print axioms cubic_linearization_mod
#print axioms common_cubic_gauge
#print axioms common_cubic_gauge_converse
end ATG.MatchingAndGaugeKernel
