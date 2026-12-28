import Std

/-! Exact algebraic kernels for the real masked Type II rows of R27–R29.
    Moduli and factorizations are supplied as hypotheses.
    No prime distribution, cancellation or prime-existence assertion is made. -/
namespace ATG.MaskedRow

theorem cube_linear (z k : Int) :
    (z+k)^3 - z^3 - 3*k*z^2 = k^2*(3*z+k) := by
  grind

theorem cube_coboundary_num (z k v : Int) :
    (1-3*k*v)*(z+k)^3-z^3 =
      -3*k*z^2*(z*v-1) + k^2*(3*z+k-9*v*z^2-9*k*v*z-3*k^2*v) := by
  grind

-- The inverse phase from the mask is the cube coboundary modulo q.
-- This formulation is a denominator-free modular statement.
theorem cube_coboundary {q z k v : Int}
    (hu : q ∣ z*v-1) (hk : q ∣ k^2) :
    q ∣ (1-3*k*v)*(z+k)^3-z^3 := by
  rcases hu with ⟨a, ha⟩
  rcases hk with ⟨b, hb⟩
  rw [cube_coboundary_num,ha,hb]
  refine ⟨-3*k*z^2*a+b*(3*z+k-9*v*z^2-9*k*v*z-3*k^2*v), ?_⟩
  grind

-- The original congruence (C) of the two-row mask, not an independently
-- selected residue condition.
theorem two_row_mask_numerator {m mp e k h z : Int}
    (hm : mp-m=2*e*k) (hz : z=mp*h) :
    (mp-m)*z+3*k*mp=k*mp*(2*e*h+3) := by
  grind

def cubic (m mp n : Int) : Int :=
  (m*mp)^2*n^3-3*m*mp*n+(m+mp)

theorem cubic_factor (m mp n : Int) :
    m^2*(mp*n-1)^3-mp^2*(m*n-1)^3 =
       (mp-m)*cubic m mp n := by
  simp [cubic]
  grind

-- Discriminant of the cubic a*n^3+b*n+c, a=(m*mp)^2, b=-3*m*mp.
theorem cubic_discriminant (m mp : Int) :
    -4*((m*mp)^2)*(-3*m*mp)^3
      -27*((m*mp)^2)^2*(m+mp)^2
        = -27*(m*mp)^4*(mp-m)^2 := by
  grind

theorem cubic_base_branch (m n : Int) :
    cubic m m n = m*(m*n-1)^2*(m*n+2) := by
  simp [cubic]
  grind

theorem cubic_branch_mod {q m mp n : Int} (h : q ∣ mp-m) :
    q ∣ cubic m mp n - m*(m*n-1)^2*(m*n+2) := by
  rcases h with ⟨t, ht⟩
  have hf : cubic m mp n - m*(m*n-1)^2*(m*n+2) =
      (mp-m)*(m^2*(mp+m)*n^3-3*m*n+1) := by
    simp [cubic]
    grind
  rw [hf,ht]
  refine ⟨t*(m^2*(mp+m)*n^3-3*m*n+1), ?_⟩
  grind

-- The actual mn=-2 branch is simple: the polynomial derivative reduces
-- to 9*m^2. This proves only a polynomial congruence; invertibility of
-- this value uses the additional actual unit/prime conditions.
theorem cubic_derivative_mod {q m mp n : Int}
    (hm : q ∣ mp-m) (hn : q ∣ m*n+2) :
    q ∣ (3*(m*mp)^2*n^2-3*m*mp)-9*m^2 := by
  rcases hm with ⟨a, ha⟩
  rcases hn with ⟨b, hb⟩
  have hid : (3*(m*mp)^2*n^2-3*m*mp)-9*m^2 =
      (mp-m)*(3*m^2*(mp+m)*n^2-3*m) +
        3*m^2*(m*n+2)*(m*n-2) := by
    grind
  rw [hid,ha,hb]
  refine ⟨a*(3*m^2*(mp+m)*n^2-3*m)+3*m^2*b*(m*n-2), ?_⟩
  grind

theorem rectangle_expansion (a b c d : Int) :
    (a*c-1)*(b*d-1)-(a*d-1)*(b*c-1)=-(a-b)*(c-d) := by
  grind

theorem physical_rectangle {m1 m2 n1 n2 e1 e2 h11 h12 h21 h22 : Int}
    (h1 : m1*n1-1=2*e1*h11) (h2 : m1*n2-1=2*e2*h12)
    (h3 : m2*n1-1=2*e1*h21) (h4 : m2*n2-1=2*e2*h22) :
    4*e1*e2*(h11*h22-h12*h21)=-(m1-m2)*(n1-n2) := by
  calc
    4*e1*e2*(h11*h22-h12*h21)
       = (2*e1*h11)*(2*e2*h22) - (2*e2*h12)*(2*e1*h21) := by grind
    _ = (m1*n1-1)*(m2*n2-1)-(m1*n2-1)*(m2*n1-1) := by rw [←h1,←h2,←h3,←h4]
    _ = -(m1-m2)*(n1-n2) := rectangle_expansion m1 m2 n1 n2

-- For any common divisor g of the two allocation factors e1,e2, the
-- n-difference is an exact multiple of g. No assumptions about the
-- remaining small factors of e1/e2 are used.
theorem common_allocation_dvd_column_difference
    {m n1 n2 e1 e2 h1 h2 g : Int}
    (a1 : m*n1-1=2*e1*h1) (a2 : m*n2-1=2*e2*h2)
    (b1 : g ∣ e1) (b2 : g ∣ e2) :
    g ∣ n1-n2 := by
  rcases b1 with ⟨u, hu⟩
  rcases b2 with ⟨v, hv⟩
  have hdiff : m*(n1-n2) = g*(2*u*h1-2*v*h2) := by
    grind
  have hone : m*n1-1=g*(2*u*h1) := by
    rw [a1,hu]
    grind
  have hid : n1-n2 = n1*(m*(n1-n2))-(m*n1-1)*(n1-n2) := by
    grind
  rw [hid,hdiff,hone]
  refine ⟨n1*(2*u*h1-2*v*h2)-(2*u*h1)*(n1-n2), ?_⟩
  grind

theorem short_column_eq {g n1 n2 : Int}
    (hg : g ∣ n1-n2)
    (hshort : (n1-n2).natAbs < g.natAbs) :
    n1=n2 := by
  rcases hg with ⟨t, ht⟩
  by_cases h : t=0
  · simp [h] at ht
    omega
  · have hpos : 0 < t.natAbs := by
      omega
    have hm : (n1-n2).natAbs = g.natAbs * t.natAbs := by
      rw [ht, Int.natAbs_mul]
    have hle : g.natAbs ≤ g.natAbs * t.natAbs := by
      have : 1 ≤ t.natAbs := by omega
      simpa using Nat.mul_le_mul_left g.natAbs this
    omega


theorem physical_cubic {m mp n e k h hp : Int}
    (he : e≠0) (hm : mp-m=2*e*k)
    (hh : hp-h=k*n) (hn : m*n-1=2*e*h) :
    4*e^2*(m^2*hp^3-mp^2*h^3)=k*cubic m mp n := by
  have hnp : mp*n-1=2*e*hp := by grind
  have hf : 8*e^3*(m^2*hp^3-mp^2*h^3) = (mp-m)*cubic m mp n := by
    calc
      8*e^3*(m^2*hp^3-mp^2*h^3)
           = m^2*(2*e*hp)^3-mp^2*(2*e*h)^3 := by grind
      _ = m^2*(mp*n-1)^3-mp^2*(m*n-1)^3 := by rw [←hnp,←hn]
      _ = (mp-m)*cubic m mp n := cubic_factor m mp n
  have hzero : (2*e)*(4*e^2*(m^2*hp^3-mp^2*h^3)-k*cubic m mp n)=0 := by
    grind
  have he2 : (2*e : Int)≠0 := by grind
  have hlast := (Int.mul_eq_zero.mp hzero).resolve_left he2
  omega

-- The extra d mask gives the second divisibility of the column difference.
theorem mask_dvd_column_difference {d m n1 n2 a b : Int}
    (h1 : d ∣ m*n1+2) (h2 : d ∣ m*n2+2)
    (h2unit : 2*a+d*b=1) :
    d ∣ n1-n2 := by
  rcases h1 with ⟨u,hu⟩
  rcases h2 with ⟨v,hv⟩
  have hdiff : 2*(n1-n2)=d*(n1*v-n2*u) := by
    grind
  have hid : n1-n2=a*(2*(n1-n2))+d*b*(n1-n2) := by grind
  rw [hid,hdiff]
  refine ⟨a*(n1*v-n2*u)+b*(n1-n2),?_⟩
  grind

theorem coprime_common_dvd_product {g d n s t : Int}
    (h1 : g ∣ n) (h2 : d ∣ n) (hunit : g*s+d*t=1) :
    g*d ∣ n := by
  rcases h1 with ⟨a,ha⟩
  rcases h2 with ⟨b,hb⟩
  have hid : n=g*s*(d*b)+d*t*(g*a) := by grind
  refine ⟨s*b+t*a,?_⟩
  grind

theorem masked_short_columns_equal
    {m n1 n2 e1 e2 h1 h2 g d a b s t : Int}
    (r1 : m*n1-1=2*e1*h1) (r2 : m*n2-1=2*e2*h2)
    (g1 : g ∣ e1) (g2 : g ∣ e2)
    (d1 : d ∣ m*n1+2) (d2 : d ∣ m*n2+2)
    (dunit : 2*a+d*b=1) (gdunit : g*s+d*t=1)
    (hshort : (n1-n2).natAbs < (g*d).natAbs) :
    n1=n2 := by
  have hdg := common_allocation_dvd_column_difference r1 r2 g1 g2
  have hdd := mask_dvd_column_difference d1 d2 dunit
  exact short_column_eq (coprime_common_dvd_product hdg hdd gdunit) hshort

#print axioms physical_cubic
#print axioms mask_dvd_column_difference
#print axioms coprime_common_dvd_product
#print axioms masked_short_columns_equal
#print axioms cube_linear
#print axioms cube_coboundary_num
#print axioms cube_coboundary
#print axioms two_row_mask_numerator
#print axioms cubic_factor
#print axioms cubic_discriminant
#print axioms cubic_base_branch
#print axioms cubic_branch_mod
#print axioms cubic_derivative_mod
#print axioms rectangle_expansion
#print axioms physical_rectangle
#print axioms common_allocation_dvd_column_difference
#print axioms short_column_eq

end ATG.MaskedRow
