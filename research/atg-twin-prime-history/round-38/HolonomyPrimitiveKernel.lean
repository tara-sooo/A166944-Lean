import Std

/-! Finite integer kernels occurring in R30--R37.
    Real prime supply, character theory, the analytic bounds and any infinite
    conclusion remain outside this file. -/
namespace ATG.HolonomyPrimitiveKernel

-- Exact signed closure for three genuine lifted rows.
theorem triangle_closure
    {m1 m2 m3 h1 h2 h3 g1 g2 g3 k1 k2 k3 : Int}
    (a : h1*m2 = g1*m1-k1)
    (b : h2*m3 = g2*m2-k2)
    (c : h3*m1 = g3*m3-k3) :
    (h1*h2*h3-g1*g2*g3)*m1 =
      -(k1*g2*g3+k2*h1*g3+k3*h1*h2) := by
  have z : h1*h2*h3*m1 = g1*g2*g3*m1 - k1*g2*g3 - k2*h1*g3 - k3*h1*h2 := by
    calc
      h1*h2*h3*m1 = (h1*h2)*(h3*m1) := by grind
      _ = (h1*h2)*(g3*m3-k3) := by rw [c]
      _ = h1*g3*(h2*m3)-h1*h2*k3 := by grind
      _ = h1*g3*(g2*m2-k2)-h1*h2*k3 := by rw [b]
      _ = g2*g3*(h1*m2)-h1*g3*k2-h1*h2*k3 := by grind
      _ = g2*g3*(g1*m1-k1)-h1*g3*k2-h1*h2*k3 := by rw [a]
      _ = g1*g2*g3*m1-k1*g2*g3-k2*h1*g3-k3*h1*h2 := by grind
  grind

-- If the actual product holonomy is nonzero, the recovered root is unique.
theorem nonzero_holonomy_unique {delta v m1 m2 : Int}
    (hd : delta ≠ 0) (a : delta*m1=v) (b : delta*m2=v) : m1=m2 := by
  have hzero : delta*(m1-m2)=0 := by grind
  have hlast := (Int.mul_eq_zero.mp hzero).resolve_left hd
  omega

-- Cross-product of two genuine rational frequencies with a common
-- denominator factor.  No prime distribution assertion is needed.
theorem shared_denominator_cross_dvd (s a b x y : Int) :
    s ∣ x*(s*b)-y*(s*a) := by
  exact ⟨x*b-y*a, by grind⟩

theorem dvd_nonzero_natAbs_ge {s z : Int}
    (h : s ∣ z) (hz : z ≠ 0) : s.natAbs ≤ z.natAbs := by
  rcases h with ⟨k,hk⟩
  have hkn : k ≠ 0 := by intro hk0; simp [hk0] at hk; exact hz hk
  have hk1 : 1 ≤ k.natAbs := by omega
  rw [hk,Int.natAbs_mul]
  simpa using Nat.mul_le_mul_left s.natAbs hk1

theorem shared_denominator_nonzero_cross_ge {s a b x y : Int}
    (h : x*(s*b) ≠ y*(s*a)) :
    s.natAbs ≤ (x*(s*b)-y*(s*a)).natAbs := by
  apply dvd_nonzero_natAbs_ge (shared_denominator_cross_dvd s a b x y)
  omega

-- Varying the fragment s in the same two-prime determinant cylinder.
-- The arithmetic unit/Bezout condition on the other coefficient is supplied.
theorem cylinder_cross_dvd
    {A B C p1 p2 q1 q2 s1 s2 a b : Int}
    (h1 : A*p1-B*q1 = -s1*C) (h2 : A*p2-B*q2 = -s2*C)
    (hu : A*a+B*b=1) : A ∣ q1*s2-q2*s1 := by
  have hmul : B*(q1*s2-q2*s1)=A*(p1*s2-p2*s1) := by grind
  refine ⟨a*(q1*s2-q2*s1)+b*(p1*s2-p2*s1),?_⟩
  grind

theorem cylinder_short_cross_zero
    {A B C p1 p2 q1 q2 s1 s2 a b : Int}
    (h1 : A*p1-B*q1 = -s1*C) (h2 : A*p2-B*q2 = -s2*C)
    (hu : A*a+B*b=1)
    (hshort : (q1*s2-q2*s1).natAbs < A.natAbs) : q1*s2=q2*s1 := by
  by_cases h : q1*s2=q2*s1
  · exact h
  · have hn : q1*s2-q2*s1≠0 := by omega
    have hge := dvd_nonzero_natAbs_ge (cylinder_cross_dvd h1 h2 hu) hn
    omega

-- If q1 is coprime to the other side's fragment s1, the short-cylinder
-- equality forces q1 | q2. This is the exact algebra used before supplied
-- distinct-prime uniqueness in the paper proof.
theorem cylinder_coprime_cross_dvd {q1 q2 s1 s2 a b : Int}
    (h : q1*s2=q2*s1) (hu : q1*a+s1*b=1) : q1 ∣ q2 := by
  refine ⟨a*q2+b*s2,?_⟩
  grind

-- The scaled primitive local value list: one nonunit, one good unit root,
-- and p−2 other units. Its signed mass and its absolute mass are distinct.
-- Character identification and CRT are separate from this finite value sum.
def scaledPrimitiveValues (p : Nat) : List Int :=
  0 :: (Int.ofNat p-1) :: List.replicate (p-2) (-1)

theorem scaled_primitive_mass (p : Nat) (hp : p≥2) :
    (scaledPrimitiveValues p).sum = 1 := by
  simp [scaledPrimitiveValues]
  omega

theorem scaled_primitive_absolute_mass (p : Nat) (hp : p≥2) :
    ((scaledPrimitiveValues p).map Int.natAbs).sum = 2*p-3 := by
  simp [scaledPrimitiveValues]
  omega

-- The product of the scaled local value lists, on their finite Cartesian
-- product of residue labels. This is only the tensor product of the stated
-- local lists, not the character identification or CRT theorem.
def tensorValues (a b : List Int) : List Int :=
  a.flatMap (fun x => b.map (fun y => x*y))

theorem scaled_map_sum (x : Int) (b : List Int) :
    (b.map (fun y => x*y)).sum = x*b.sum := by
  induction b with
  | nil => simp
  | cons y b ih =>
    simp only [List.map_cons, List.sum_cons, ih]
    grind

theorem tensor_sum (a b : List Int) :
    (tensorValues a b).sum = a.sum*b.sum := by
  induction a with
  | nil => simp [tensorValues]
  | cons x a ih =>
    simp only [tensorValues, List.flatMap_cons, List.sum_append, scaled_map_sum, List.sum_cons] at *
    grind

theorem scaled_map_abs_sum (x : Int) (b : List Int) :
    ((b.map (fun y => x*y)).map Int.natAbs).sum = x.natAbs*(b.map Int.natAbs).sum := by
  induction b with
  | nil => simp
  | cons y b ih =>
    simp only [List.map_cons, List.sum_cons, Int.natAbs_mul, ih]
    grind

theorem tensor_abs_sum (a b : List Int) :
    ((tensorValues a b).map Int.natAbs).sum = (a.map Int.natAbs).sum*(b.map Int.natAbs).sum := by
  induction a with
  | nil => simp [tensorValues]
  | cons x a ih =>
    simp only [tensorValues, List.flatMap_cons, List.map_append, List.sum_append, scaled_map_abs_sum, List.map_cons, List.sum_cons] at *
    grind

theorem tensor_length (a b : List Int) :
    (tensorValues a b).length = a.length*b.length := by
  induction a with
  | nil => simp [tensorValues]
  | cons x a ih =>
    simp only [tensorValues, List.flatMap_cons, List.length_append, List.length_map, List.length_cons] at *
    grind

def primitiveProductValues (ps : List Nat) : List Int :=
  ps.foldr (fun p xs => tensorValues (scaledPrimitiveValues p) xs) [1]

theorem scaled_primitive_length (p : Nat) (hp : p≥2) :
    (scaledPrimitiveValues p).length=p := by
  simp [scaledPrimitiveValues]
  omega

theorem primitive_product_length (ps : List Nat) (hp : ∀ p∈ps, p≥2) :
    (primitiveProductValues ps).length=ps.prod := by
  induction ps with
  | nil => simp [primitiveProductValues]
  | cons p ps ih =>
    have h0 : p≥2 := hp p (by simp)
    have hs : ∀ q∈ps, q≥2 := fun q h => hp q (List.mem_cons_of_mem p h)
    simp only [primitiveProductValues, List.foldr_cons, tensor_length, scaled_primitive_length p h0, List.prod_cons]
    exact congrArg (p * ·) (ih hs)

theorem primitive_product_signed_mass (ps : List Nat) (hp : ∀ p∈ps, p≥2) :
    (primitiveProductValues ps).sum=1 := by
  induction ps with
  | nil => simp [primitiveProductValues]
  | cons p ps ih =>
    have h0 : p≥2 := hp p (by simp)
    have hs : ∀ q∈ps, q≥2 := fun q h => hp q (List.mem_cons_of_mem p h)
    change (tensorValues (scaledPrimitiveValues p) (primitiveProductValues ps)).sum=1
    rw [tensor_sum, scaled_primitive_mass p h0, ih hs]
    decide

theorem primitive_product_absolute_mass (ps : List Nat) (hp : ∀ p∈ps, p≥2) :
    ((primitiveProductValues ps).map Int.natAbs).sum=(ps.map (fun p => 2*p-3)).prod := by
  induction ps with
  | nil => simp [primitiveProductValues]
  | cons p ps ih =>
    have h0 : p≥2 := hp p (by simp)
    have hs : ∀ q∈ps, q≥2 := fun q h => hp q (List.mem_cons_of_mem p h)
    change ((tensorValues (scaledPrimitiveValues p) (primitiveProductValues ps)).map Int.natAbs).sum=_
    rw [tensor_abs_sum, scaled_primitive_absolute_mass p h0, ih hs]
    rfl

-- General finite affine-chain holonomy, without choosing a real or
-- synthetic chain of primes. The input relation at each edge is exact.
structure Step where
  den : Int
  num : Int
  off : Int

def comp (s t : Step) : Step :=
  ⟨s.den*t.den, s.num*t.num, s.off*t.num+s.den*t.off⟩

def finish : List Step → Step
  | [] => ⟨1,1,0⟩
  | s::ss => comp s (finish ss)

inductive Chain : Int → List Step → Int → Prop where
  | nil (x : Int) : Chain x [] x
  | cons {x y z : Int} {s : Step} {ss : List Step}
      (edge : s.den*y=s.num*x+s.off) (rest : Chain y ss z) : Chain x (s::ss) z

theorem chain_affine {x y : Int} {ss : List Step} (h : Chain x ss y) :
    (finish ss).den*y=(finish ss).num*x+(finish ss).off := by
  induction h with
  | nil x => simp [finish]
  | @cons x y z s ss edge rest ih =>
    simp only [finish, comp]
    calc
      s.den*(finish ss).den*z = s.den*((finish ss).den*z) := by grind
      _ = s.den*((finish ss).num*y+(finish ss).off) := by rw [ih]
      _ = (finish ss).num*(s.den*y)+s.den*(finish ss).off := by grind
      _ = (finish ss).num*(s.num*x+s.off)+s.den*(finish ss).off := by rw [edge]
      _ = s.num*(finish ss).num*x+(s.off*(finish ss).num+s.den*(finish ss).off) := by grind

theorem chain_den_product (ss : List Step) :
    (finish ss).den=(ss.map Step.den).prod := by
  induction ss with
  | nil => simp [finish]
  | cons s ss ih => simp [finish, comp, ih]

theorem chain_num_product (ss : List Step) :
    (finish ss).num=(ss.map Step.num).prod := by
  induction ss with
  | nil => simp [finish]
  | cons s ss ih => simp [finish, comp, ih]

theorem closed_chain_holonomy {x : Int} {ss : List Step} (h : Chain x ss x) :
    ((finish ss).den-(finish ss).num)*x=(finish ss).off := by
  have hh := chain_affine h
  grind

theorem nonzero_closed_chain_unique {x y : Int} {ss : List Step}
    (hx : Chain x ss x) (hy : Chain y ss y)
    (hd : (finish ss).den-(finish ss).num≠0) : x=y := by
  exact nonzero_holonomy_unique hd (closed_chain_holonomy hx) (closed_chain_holonomy hy)

#print axioms chain_affine
#print axioms chain_den_product
#print axioms chain_num_product
#print axioms closed_chain_holonomy
#print axioms nonzero_closed_chain_unique
#print axioms scaled_map_sum
#print axioms scaled_map_abs_sum
#print axioms scaled_primitive_length
#print axioms tensor_sum
#print axioms tensor_abs_sum
#print axioms tensor_length
#print axioms primitive_product_length
#print axioms primitive_product_signed_mass
#print axioms primitive_product_absolute_mass
#print axioms triangle_closure
#print axioms nonzero_holonomy_unique
#print axioms shared_denominator_cross_dvd
#print axioms dvd_nonzero_natAbs_ge
#print axioms shared_denominator_nonzero_cross_ge
#print axioms cylinder_cross_dvd
#print axioms cylinder_short_cross_zero
#print axioms cylinder_coprime_cross_dvd
#print axioms scaled_primitive_mass
#print axioms scaled_primitive_absolute_mass
end ATG.HolonomyPrimitiveKernel
