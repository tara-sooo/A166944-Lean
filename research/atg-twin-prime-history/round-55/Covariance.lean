import Std

/-! Finite algebra from the covariance and lower-bound arguments.
    Arithmetic inequalities are over rational numbers or integers. -/
namespace ATG.Covariance

/-- An exact tensor update when an observation has two mutually
    exclusive terms. The conditional index is shared by both legs. -/
def form (ps : List Nat) (w x y : Nat → Rat) : Rat :=
  (ps.map (fun p => w p * x p * y p)).sum

theorem splitForm (ps : List Nat) (w x y z : Nat → Rat) (a b : Rat)
    (left : ∀ p ∈ ps, x p * z p = 0) (right : ∀ p ∈ ps, y p * z p = 0) :
    form ps w (fun p => x p + a*z p) (fun p => y p + b*z p) =
      form ps w x y + a*b*form ps w z z := by
  induction ps with
  | nil => simp [form]; grind
  | cons p ps ih =>
    simp only [List.forall_mem_cons] at left right
    have step := ih left.2 right.2
    have l := left.1
    have r := right.1
    simp only [form,List.map_cons,List.sum_cons] at step ⊢
    rcases Rat.mul_eq_zero.mp l with h|h
    · rcases Rat.mul_eq_zero.mp r with e|e <;> grind
    · grind

/-- A two-coordinate projection perpendicular to (a,b) deletes
    exactly the common rank-one contribution. -/
theorem remove (x y z a b t : Rat) :
    b*b*(x+a*a*t) - 2*a*b*(y+a*b*t) + a*a*(z+b*b*t) =
      b*b*x - 2*a*b*y + a*a*z := by grind

/-- The literal count of an internal label is zero on every terminal.
    If a fraction t of the prime rows are terminal and the remaining
    rows have moments a,b, their mixture has this exact variance gap
    from a reference population of variance v. -/
theorem zeroRows (t a b v : Rat) :
    (1-t)*b - ((1-t)*a)^2 - v =
      (1-t)*(b-a^2-v) + t*((1-t)*a^2-v) := by grind

/-- A normalized covariance increment, cleared of both height
    denominators. The error and the mesh correction remain visible. -/
theorem increment (v v' u h Z j c r : Rat)
    (step : v' = v + Z * (v + c*c*j + r)) :
    u*v'-(u+h)*v = (u*Z-h)*v + u*Z*c*c*j + u*Z*r := by grind

/-- The main-term conversion for an ordinary population variance
    estimator. s,t are first sums, q,r second sums. -/
theorem cleared (n m s t q r vp va estimate : Rat)
    (hm : 0 < m)
    (p : n*n*vp = n*q-s*s) (a : m*m*va = m*r-t*t) :
    2*m*m*s*s*estimate = n*(m*m*(n*q-s*s)-n*n*(m*r-t*t)) ↔
      2*s*s*estimate = n*n*n*(vp-va) := by
  have nz : m*m ≠ 0 := by have := Rat.mul_pos hm hm; grind
  rw [← p,← a]
  constructor
  · intro eq
    have h : m*m*(2*s*s*estimate - n*n*n*(vp-va)) = 0 := by grind
    rcases Rat.mul_eq_zero.mp h with h1|h1 <;> grind
  · intro h
    have := congrArg (fun z => m*m*z) h
    grind

/-- After clearing q(q-1)^4, the local diagonal minus the squared
    mean exceeds the harmonic weight. -/
theorem localSurplus (q : Int) (hq : 5 ≤ q) :
    (q*q*(q+1)*(q-1) - q*q*q) - (q-1)^4 > 0 := by
  have h1 : 0 < 3*q-7 := by omega
  have h2 := Int.mul_pos (Int.mul_pos (show 0 < q by omega) (by omega : 0 < q)) h1
  have e : (q*q*(q+1)*(q-1) - q*q*q) - (q-1)^4 =
      q*q*(3*q-7) + 4*q-1 := by grind
  rw [e]; omega

/-- Finite comparison for the delay inequality. Step coefficients
    may vary with the scale. -/
theorem compare (v f a b : Nat → Rat) (lag : Nat → Nat) (start : Nat)
    (init : ∀ i, i ≤ start → f i ≤ v i)
    (back : ∀ i, start ≤ i → lag i ≤ i)
    (ha : ∀ i, start ≤ i → 0 ≤ a i)
    (hb : ∀ i, start ≤ i → 0 ≤ b i)
    (lower : ∀ i, start ≤ i → a i * v i + b i * v (lag i) ≤ v (i+1))
    (trial : ∀ i, start ≤ i → f (i+1) ≤ a i * f i + b i * f (lag i)) :
    ∀ i, f i ≤ v i := by
  intro i
  induction i using Nat.strongRecOn with
  | ind i ih =>
    by_cases hi : i ≤ start
    · exact init i hi
    cases i with
    | zero => omega
    | succ j =>
      have h : start ≤ j := by omega
      have l := Rat.mul_le_mul_of_nonneg_left (ih j (by omega)) (ha j h)
      have d := back j h
      have r := Rat.mul_le_mul_of_nonneg_left (ih (lag j) (by omega)) (hb j h)
      exact Rat.le_trans (trial j h) (Rat.le_trans
        (Rat.le_trans (Rat.add_le_add_right.mpr l) (Rat.add_le_add_left.mpr r)) (lower j h))

#print axioms splitForm
#print axioms remove
#print axioms zeroRows
#print axioms increment
#print axioms cleared
#print axioms localSurplus
#print axioms compare
end ATG.Covariance
