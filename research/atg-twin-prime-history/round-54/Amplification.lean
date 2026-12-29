import Std

/-! The same-root exceptional count in coverage §3, after clearing
    denominators. Joint tests are needed only for k-element sublists.
    No assumption relates failures for different targets. -/
namespace ATG.Amplification

def mass (xs : List Nat) (f : Nat → Nat) := (xs.map f).sum

def elem : List Nat → Nat → (Nat → Nat) → Nat
  | [], 0, _ => 1
  | [], _+1, _ => 0
  | _::_, 0, _ => 1
  | x::xs, k+1, f => elem xs (k+1) f + f x * elem xs k f

private theorem mono {ps : List Nat} {f g : Nat → Nat}
    (h : ∀ p ∈ ps, f p ≤ g p) : mass ps f ≤ mass ps g := by
  induction ps with
  | nil => simp [mass]
  | cons p ps ih =>
    simp only [List.forall_mem_cons] at h
    exact Nat.add_le_add h.1 (ih h.2)

private theorem add (ps : List Nat) (f g : Nat → Nat) :
    mass ps (fun p => f p + g p) = mass ps f + mass ps g := by
  induction ps with
  | nil => rfl
  | cons p ps ih =>
    simp only [mass, List.map_cons, List.sum_cons] at *
    omega

private theorem swap (ps ts : List Nat) (f : Nat → Nat → Nat) :
    mass ps (fun p => mass ts (f p)) = mass ts (fun t => mass ps (fun p => f p t)) := by
  induction ts with
  | nil =>
    induction ps with
    | nil => rfl
    | cons p ps ih => simpa [mass] using ih
  | cons t ts ih =>
    change mass ps (fun p => f p t + mass ts (f p)) = _
    rw [add, ih]
    rfl

private theorem zero (xs) (f) : elem xs 0 f = 1 := by cases xs <;> rfl

theorem many (xs : List Nat) (f : Nat → Nat) (cap : ∀ x, f x ≤ 1)
    (k : Nat) (hits : k ≤ mass xs f) : 1 ≤ elem xs k f := by
  induction xs generalizing k with
  | nil =>
    have : k = 0 := Nat.eq_zero_of_le_zero hits
    rw [this,zero]; exact Nat.le_refl _
  | cons x xs ih =>
    cases k with
    | zero => rw [zero]; exact Nat.le_refl _
    | succ k =>
      change k+1 ≤ f x + mass xs f at hits
      rw [elem]
      have := cap x
      by_cases h : f x = 0
      · have := ih (k+1) (by omega)
        omega
      · have h1 : f x = 1 := by omega
        have := ih k (by omega)
        rw [h1, Nat.one_mul]
        omega

/-- A product upper bound for actual simultaneous divisibility events
    implies an upper bound for their weighted k-th symmetric sum. -/
theorem power (ps xs : List Nat) (f : Nat → Nat → Nat) (b : Nat → Nat)
    (k C : Nat) (w : Nat → Nat)
    (joint : ∀ ys : List Nat, ys.Sublist xs → ys.length = k →
      mass ps (fun p => w p * (ys.map (f p)).prod) ≤ C * (ys.map b).prod) :
    mass ps (fun p => w p * elem xs k (f p)) ≤ C * (mass xs b)^k := by
  induction xs generalizing k C w with
  | nil =>
    cases k with
    | zero => simpa [mass, elem] using joint [] (.refl _) rfl
    | succ k =>
      have hz : ∀ zs : List Nat, mass zs (fun _ => 0) = 0 := by
        intro zs
        induction zs with
        | nil => rfl
        | cons p zs ih => simpa [mass] using ih
      simp [elem, hz]
  | cons x xs ih =>
    cases k with
    | zero =>
      simpa only [zero, List.map_nil, List.prod_nil, Nat.pow_zero, Nat.mul_one]
        using joint [] (List.nil_sublist _) rfl
    | succ k =>
      have tail := ih (k+1) C w (fun ys h l => joint ys (.cons x h) l)
      have head := ih k (C*b x) (fun p => w p*f p x) (by
        intro ys h l
        simpa only [List.map_cons, List.prod_cons, Nat.mul_assoc]
          using joint (x::ys) (.cons_cons x h) (by simp [l]))
      have step : ∀ p, w p * elem (x::xs) (k+1) (f p) =
          w p * elem xs (k+1) (f p) + w p*f p x * elem xs k (f p) := by
        intro p
        rw [elem, Nat.mul_add, Nat.mul_assoc]
      simp only [step]
      rw [add]
      apply Nat.le_trans (Nat.add_le_add tail head)
      change _ ≤ C * (b x + mass xs b)^(k+1)
      rw [Nat.pow_succ, Nat.pow_succ]
      have m := Nat.pow_le_pow_left (Nat.le_add_left (mass xs b) (b x)) k
      apply Nat.le_trans _ (Nat.mul_le_mul_left C (Nat.mul_le_mul_right _ m))
      simp only [Nat.mul_add, Nat.mul_assoc]
      exact Nat.le_of_eq (by ac_rfl)

theorem simultaneous (ps ts : List Nat) (xs : Nat → List Nat)
    (f : Nat → Nat → Nat → Nat) (b : Nat → Nat) (k C : Nat)
    (w loss common : Nat → Nat)
    (cap : ∀ t p q, f t p q ≤ 1)
    (charge : ∀ p ∈ ps, loss p ≤ common p + mass ts (fun t =>
      if k ≤ mass (xs t) (f t p) then w p else 0))
    (joint : ∀ t ∈ ts, ∀ ys : List Nat, ys.Sublist (xs t) → ys.length = k →
      mass ps (fun p => w p * (ys.map (f t p)).prod) ≤ C * (ys.map b).prod) :
    mass ps loss ≤ mass ps common + mass ts (fun t => C * (mass (xs t) b)^k) := by
  apply Nat.le_trans (mono charge)
  rw [add, swap]
  apply Nat.add_le_add_left
  apply mono
  intro t ht
  apply Nat.le_trans _ (power ps (xs t) (f t) b k C w (joint t ht))
  apply mono
  intro p _
  split
  · next hits =>
      simpa only [Nat.mul_one] using
        Nat.mul_le_mul_left (w p) (many (xs t) (f t p) (cap t p) k hits)
  · exact Nat.zero_le _

#print axioms many
#print axioms power
#print axioms simultaneous
end ATG.Amplification
