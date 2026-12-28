import Std

/-! Finite exact integer core of the R46--47 high prime anchor tags.
    Supplied divisibilities and Bezout equalities are hypotheses. This is
    not a formalization of prime factor distributions, Jacobi sums,
    graph mixing, or the twin prime conjecture. -/
namespace ATG.AnchorTagCayleyKernel

theorem dvd_eq_zero_of_natAbs_lt {q n : Int}
    (hd : q ∣ n) (hlt : n.natAbs < q.natAbs) : n=0 := by
  by_cases hn : n=0
  · exact hn
  have hn0 : n.natAbs ≠ 0 := fun h => hn (Int.natAbs_eq_zero.mp h)
  have hle := Nat.le_of_dvd (Nat.pos_of_ne_zero hn0) (Int.natAbs_dvd_natAbs.mpr hd)
  omega

theorem homogeneous_cross_numerator
    {m mp z zp k dr dc e h hp n : Int}
    (hm : m*n=2*e*h+dc)
    (hz : z=dr*mp*h) (hzp : zp=dr*m*hp)
    (hd : mp-m=2*e*k)
    (hshift : hp-h=k*n) :
    3*mp*zp-(2*mp+m)*z = k*mp*dr*(m*n+2*dc) := by
  have hdet : m*hp-mp*h=k*dc := by grind
  calc
    3*mp*zp-(2*mp+m)*z =
        dr*mp*((mp-m)*h+3*(m*hp-mp*h)) := by grind
    _ = k*mp*dr*(m*n+2*dc) := by grind

theorem raw_neighbor_anchor_common_dvd
    {A t tp n np q : Int}
    (h : t*n=A+3*t) (hp : tp*np=A+3*tp)
    (hq : q ∣ n) (hqp : q ∣ np) :
    q ∣ 3*(t-tp) := by
  rcases hq with ⟨v,hv⟩
  rcases hqp with ⟨vp,hvp⟩
  exact ⟨t*v-tp*vp, by grind⟩

theorem raw_neighbor_private_anchor
    {A t tp n np q : Int}
    (h : t*n=A+3*t) (hp : tp*np=A+3*tp)
    (hq : q ∣ n) (hqp : q ∣ np)
    (hsmall : (3*(t-tp)).natAbs<q.natAbs) : t=tp := by
  have h0 := dvd_eq_zero_of_natAbs_lt
    (raw_neighbor_anchor_common_dvd h hp hq hqp) hsmall
  omega

theorem whole_tag_anchors_unique
    {A t tp dc dcp q : Int}
    (h : t*q=A+t*(dc+2)) (hp : tp*q=A+tp*(dcp+2))
    (hsmall : (t*(dc+2)-tp*(dcp+2)).natAbs<q.natAbs)
    (ht : t≠0) : t=tp ∧ dc=dcp := by
  have he : t*(dc+2)-tp*(dcp+2)=q*(t-tp) := by grind
  have hdiv : q ∣ t*(dc+2)-tp*(dcp+2) := ⟨t-tp,he⟩
  have hz := dvd_eq_zero_of_natAbs_lt hdiv hsmall
  have hqabs : q.natAbs≠0 := by omega
  have hq : q≠0 := fun e => hqabs (Int.natAbs_eq_zero.mpr e)
  have hprod : q*(t-tp)=0 := by omega
  have ht' : t=tp := by
    have hz' := (Int.mul_eq_zero.mp hprod).resolve_left hq
    omega
  subst tp
  have hprod' : t*(dc-dcp)=0 := by grind
  have hc := (Int.mul_eq_zero.mp hprod').resolve_left ht
  exact ⟨rfl, by omega⟩

-- The physical reconstructed literal and homogeneous neighbors differ
-- by twice the (free comparison product minus one).
theorem homogeneous_literal_difference {m n dc : Int} :
    (m*n+2*dc)-(m*n+2)=2*(dc-1) := by grind

theorem literal_and_homogeneous_common_dvd
    {m n dc q : Int} (a : q ∣ m*n+2*dc) (b : q ∣ m*n+2) :
    q ∣ 2*(dc-1) := by
  have hd := Int.dvd_sub a b
  rw [homogeneous_literal_difference] at hd
  exact hd

theorem literal_and_homogeneous_alignment
    {m n dc q c0 c1 : Int}
    (a : q ∣ m*n+2*dc) (b : q ∣ m*n+2)
    (hunit : q*c0+2*c1=1) : q ∣ dc-1 := by
  rcases literal_and_homogeneous_common_dvd a b with ⟨v,hv⟩
  exact ⟨c0*(dc-1)+c1*v, by grind⟩

theorem raw_tag_dvd_cross
    {z zp m mp dr k N q : Int}
    (h : 3*mp*zp-(2*mp+m)*z=k*mp*dr*N)
    (a : q ∣ N) :
    q ∣ 3*mp*zp-(2*mp+m)*z := by
  rcases a with ⟨v,hv⟩
  exact ⟨k*mp*dr*v, by grind⟩

theorem cross_dvd_tag_of_bezout
    {z zp m mp dr k N q a b : Int}
    (h : 3*mp*zp-(2*mp+m)*z=k*mp*dr*N)
    (hunit : q*a+(k*mp*dr)*b=1)
    (hd : q ∣ 3*mp*zp-(2*mp+m)*z) : q ∣ N := by
  rcases hd with ⟨v,hv⟩
  exact ⟨a*N+b*v, by grind⟩

theorem fixed_shift_cross
    {z zp a b delta : Int} (h : zp=z+delta) :
    3*a*zp-(2*a+b)*z=(a-b)*z+3*a*delta := by grind

theorem shifted_target_unique_mod_of_bezout
    {z a b bp delta q u v : Int}
    (hunit : q*u+z*v=1)
    (h1 : q ∣ (a-b)*z+3*a*delta)
    (h2 : q ∣ (a-bp)*z+3*a*delta) :
    q ∣ bp-b := by
  rcases h1 with ⟨j,hj⟩
  rcases h2 with ⟨jp,hjp⟩
  exact ⟨u*(bp-b)+v*(j-jp), by grind⟩

#print axioms dvd_eq_zero_of_natAbs_lt
#print axioms homogeneous_cross_numerator
#print axioms raw_neighbor_anchor_common_dvd
#print axioms raw_neighbor_private_anchor
#print axioms whole_tag_anchors_unique
#print axioms homogeneous_literal_difference
#print axioms literal_and_homogeneous_common_dvd
#print axioms literal_and_homogeneous_alignment
#print axioms raw_tag_dvd_cross
#print axioms cross_dvd_tag_of_bezout
#print axioms fixed_shift_cross
#print axioms shifted_target_unique_mod_of_bezout
end ATG.AnchorTagCayleyKernel
