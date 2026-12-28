import Std

/-! Finite integer identities for the actual R42/R43 common column, affine
lift, and reversed-root conditions. Distribution, coprimality of actual
prime labels, primality, sieves, operator estimates and the twin-prime
conclusion are not supplied by this file. -/
namespace ATG.ActualDeterminantColumnKernel

theorem common_column_difference
    {m mp n e h hp : Int}
    (hm : m*n = 2*e*h+1) (hmp : mp*n = 2*e*hp+1) :
    (mp-m)*n=2*e*(hp-h) := by grind

theorem derive_h_difference
    {m mp n e h hp k : Int}
    (hm : m*n=2*e*h+1) (hmp : mp*n=2*e*hp+1)
    (hd : mp-m=2*e*k) (he : e ≠ 0) :
    hp-h=k*n := by
  have z : (2*e)*(hp-h-k*n)=0 := by grind
  have hz : 2*e ≠ 0 := by exact Int.mul_ne_zero (by decide) he
  have zz := (Int.mul_eq_zero.mp z).resolve_left hz
  omega

theorem derive_m_difference
    {m mp n e h hp k : Int}
    (hm : m*n=2*e*h+1) (hmp : mp*n=2*e*hp+1)
    (hd : hp-h=k*n) (hn : n ≠ 0) :
    mp-m=2*e*k := by
  have z : n*(mp-m-2*e*k)=0 := by grind
  have zz := (Int.mul_eq_zero.mp z).resolve_left hn
  omega

theorem column_dvd_diff {m mp n d : Int}
    (a : d ∣ m*n+2) (b : d ∣ mp*n+2) :
    d ∣ (mp-m)*n := by
  rcases a with ⟨x,hx⟩
  rcases b with ⟨y,hy⟩
  exact ⟨y-x, by grind⟩

-- The unit/Bezout condition comes from the real compatible column.
theorem column_mask_dvd_shift {m mp n e d k a b : Int}
    (hm : d ∣ m*n+2) (hp : d ∣ mp*n+2)
    (hd : mp-m=2*e*k) (hu : d*a+(2*e*n)*b=1) :
    d ∣ k := by
  rcases column_dvd_diff hm hp with ⟨j,hj⟩
  refine ⟨a*k+b*j,?_⟩
  grind

theorem common_column_bezout_n_h {m n e h : Int}
    (hm : m*n=2*e*h+1) :
    n*m+(2*h)*(-e)=1 := by grind

theorem compatible_e_mod_n_unique
    {n h e1 e2 m1 m2 : Int}
    (a : m1*n=2*e1*h+1) (b : m2*n=2*e2*h+1) :
    n ∣ e2-e1 := by
  refine ⟨m1*(e2-e1)-e1*(m2-m1),?_⟩
  grind

-- Real progression step from a supplied compatible representative.
theorem e_m_affine_step
    {e0 m0 n h d t : Int}
    (a : m0*n=2*e0*h+1) :
    (m0+2*h*d*t)*n=2*(e0+n*d*t)*h+1 := by grind

theorem e_mask_affine_step
    {e0 n h d t : Int}
    (a : d ∣ 2*e0*h+3) :
    d ∣ 2*(e0+n*d*t)*h+3 := by
  rcases a with ⟨j,hj⟩
  exact ⟨j+2*n*t*h, by grind⟩

theorem both_rows_from_first
    {n e0 m0 h hp k : Int}
    (a : m0*n=2*e0*h+1) (b : hp-h=k*n) :
    (m0+2*e0*k)*n=2*e0*hp+1 := by grind

-- Determinants of E(t)=e0+nd t, M(t)=m0+2hd t, M'(t)=mp0+2h'd t.
theorem determinant_em
    {n e0 m0 h d : Int} (a : m0*n=2*e0*h+1) :
    (n*d)*m0-(2*h*d)*e0=d := by grind

theorem determinant_emmprime
    {n e0 mp0 hp d : Int} (a : mp0*n=2*e0*hp+1) :
    (n*d)*mp0-(2*hp*d)*e0=d := by grind

theorem determinant_m_mprime
    {n e0 m0 mp0 h hp k d : Int}
    (a : m0*n=2*e0*h+1) (b : mp0=m0+2*e0*k)
    (c : hp=h+k*n) :
    (2*h*d)*mp0-(2*hp*d)*m0=-(2*k*d) := by grind

-- Common determinant displacement w = m' h, w' = m h', w'-w = k.
theorem raw_determinant_displacement
    {n e m mp h hp k : Int}
    (a : m*n=2*e*h+1) (b : mp=m+2*e*k)
    (c : hp=h+k*n) :
    m*hp-mp*h=k := by grind

-- In a comparison edge z'=z+k*DR*DC, the two rational n tests have
-- common denominator mm'*DR. The difference below is their numerator
-- difference. They coincide exactly in the raw DC=1 situation.
theorem edge_literal_difference
    {z zp k dr dc e m mp : Int}
    (a : zp=z+k*dr*dc) (b : mp-m=2*e*k) :
    (2*e*zp+dr*m)-(2*e*z+dr*mp)
      = dr*(2*e*k)*(dc-1) := by grind

theorem raw_literals_equal
    {z zp k dr e m mp : Int}
    (a : zp=z+k*dr) (b : mp-m=2*e*k) :
    2*e*zp+dr*m=2*e*z+dr*mp := by grind

theorem nonraw_literals_distinct
    {z zp k dr dc e m mp : Int}
    (a : zp=z+k*dr*dc) (b : mp-m=2*e*k)
    (he : e≠0) (hk : k≠0) (hdr : dr≠0) (hc : dc≠1) :
    2*e*zp+dr*m ≠ 2*e*z+dr*mp := by
  intro hz
  have z0 := edge_literal_difference a b
  rw [hz, Int.sub_self] at z0
  have hfac : dr*(2*e*k)≠0 :=
    Int.mul_ne_zero hdr (Int.mul_ne_zero (Int.mul_ne_zero (by decide) he) hk)
  have hh : dc-1=0 :=
    (Int.mul_eq_zero.mp z0.symm).resolve_left hfac
  omega

-- A literal external multiplication cannot produce the same displacement
-- on two distinct root integers unless the external labels coincide.
theorem constant_external_displacement
    {b bp p r : Int}
    (a : bp*(p+2)-b*p = bp*(r+2)-b*r) (h : p≠r) :
    bp=b := by
  have z : (bp-b)*(p-r)=0 := by grind
  have h0 : p-r≠0 := by omega
  have h1 := (Int.mul_eq_zero.mp z).resolve_right h0
  omega

#print axioms common_column_difference
#print axioms derive_h_difference
#print axioms derive_m_difference
#print axioms column_dvd_diff
#print axioms column_mask_dvd_shift
#print axioms common_column_bezout_n_h
#print axioms compatible_e_mod_n_unique
#print axioms e_m_affine_step
#print axioms e_mask_affine_step
#print axioms both_rows_from_first
#print axioms determinant_em
#print axioms determinant_emmprime
#print axioms determinant_m_mprime
#print axioms raw_determinant_displacement
#print axioms edge_literal_difference
#print axioms raw_literals_equal
#print axioms nonraw_literals_distinct
#print axioms constant_external_displacement
end ATG.ActualDeterminantColumnKernel
