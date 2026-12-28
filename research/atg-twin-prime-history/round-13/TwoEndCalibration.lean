import PrimeHistoryEnvelope

/-! Two-end calibration on the existing actual History witness.
    No analytic assertion, or independent assumption about the terminal set. -/
namespace ATG.Envelope

/-- The product of the lower members of the same genuine terminal pairs. -/
def massLower : List Nat → Nat
  | [] => 1
  | q::qs => (q-2)*massLower qs

theorem massLower_append (A B : List Nat) :
    massLower (A++B) = massLower A * massLower B := by
  induction A with
  | nil => simp [massLower]
  | cons q qs ih => simp [massLower, ih, Nat.mul_assoc]

theorem history_pos {n v} (h : History n v) : 0 < n := by
  have hu := history_unit h
  unfold UnitSix at hu
  omega

theorem upper_terminal_ge {q} (h : Upper q) : 7 ≤ q := by
  obtain ⟨k,hk,_,_⟩ := h
  omega

theorem history_nontrivial_ge {n v} (h : History n v) (hn : 2 ≤ n) :
    5 ≤ n := by
  have hu := history_unit h
  unfold UnitSix at hu
  omega

/-- Every genuine split child has size at most (parent+2)/5,
    and is strictly smaller than the parent. -/
theorem child_bounds {a b A B p} (ha : History a A) (hb : History b B)
    (ha2 : 2 ≤ a) (hb2 : 2 ≤ b) (_hp : 5 ≤ p) (hs : a*b ≤ p+2) :
    a ≤ (p+2)/5 ∧ b ≤ (p+2)/5 ∧ a < p ∧ b < p := by
  have h5a := history_nontrivial_ge ha ha2
  have h5b := history_nontrivial_ge hb hb2
  have hab : a*5 ≤ a*b := Nat.mul_le_mul_left a h5b
  have hba : 5*b ≤ a*b := Nat.mul_le_mul_right b h5a
  omega

/-- Each lower terminal member appearing in a lawful history is at most
    the original integer. In the product case a factor 1 is permitted. -/
theorem leaf_lower_le {n v} (h : History n v) : ∀ u ∈ v, u-2 ≤ n := by
  induction h with
  | one => simp
  | low k l u | high k l u =>
    intro q hq
    have e : q = 6*k+7 := by simpa using hq
    omega
  | @product a b A B ca cb iha ihb =>
    intro q hq
    have ha : 0 < a := history_pos ca
    have hb : 0 < b := history_pos cb
    have h1 := Nat.mul_le_mul_left a (show 1 ≤ b from hb)
    have h2 := Nat.mul_le_mul_right b (show 1 ≤ a from ha)
    rw [Nat.mul_one] at h1
    rw [Nat.one_mul] at h2
    rcases List.mem_append.mp hq with hq|hq
    · exact Nat.le_trans (iha q hq) h1
    · exact Nat.le_trans (ihb q hq) h2
  | @splitLow k a b A B hp ha hb he ca cb iha ihb =>
    intro q hq
    have bc := child_bounds ca cb ha hb (by omega : 5 ≤ 6*k+5)
      (by omega : a*b ≤ (6*k+5)+2)
    rcases List.mem_append.mp hq with hq|hq
    · exact Nat.le_trans (iha q hq) (Nat.le_of_lt bc.2.2.1)
    · exact Nat.le_trans (ihb q hq) (Nat.le_of_lt bc.2.2.2)
  | @splitHigh k a b A B hp ha hb he ca cb iha ihb =>
    intro q hq
    have bc := child_bounds ca cb ha hb (by omega : 5 ≤ 6*k+7)
      (by omega : a*b ≤ (6*k+7)+2)
    rcases List.mem_append.mp hq with hq|hq
    · exact Nat.le_trans (iha q hq) (Nat.le_of_lt bc.2.2.1)
    · exact Nat.le_trans (ihb q hq) (Nat.le_of_lt bc.2.2.2)

theorem history_one_empty {v} (h : History 1 v) : v = [] := by
  cases v with
  | nil => rfl
  | cons u us =>
    have h1 := leaf_lower_le h u (by simp)
    have h2 := upper_terminal_ge (genuine_leaves h u (by simp))
    omega

theorem history_nonempty {n v} (h : History n v) (hn : 1 < n) :
    v ≠ [] := by
  intro e
  have bound := envelope_bound h
  rw [e] at bound
  simp [mass] at bound
  omega

theorem lower_pos {v} (h : ∀ q∈v, 7≤q) : 0 < massLower v := by
  induction v with
  | nil => decide
  | cons q qs ih =>
    have hq := h q (by simp)
    exact Nat.mul_pos (by omega)
      (ih (fun u hu => h u (by simp [hu])))

theorem lower_le_upper (v : List Nat) : massLower v ≤ mass v := by
  induction v with
  | nil => decide
  | cons q qs ih =>
    exact Nat.mul_le_mul (Nat.sub_le q 2) ih

/-- Cross-multiplied one-leaf calibration, on arbitrary positive integers. -/
theorem one_leaf_ratio {n q : Nat} (hq : 2 ≤ q) (hle : q-2 ≤ n) :
    (n+2)*(q-2) ≤ n*q := by
  have eq : q = (q-2)+2 := by omega
  calc
    (n+2)*(q-2) = n*(q-2)+2*(q-2) := Nat.add_mul _ _ _
    _ ≤ n*(q-2)+2*n := Nat.add_le_add_left (Nat.mul_le_mul_left 2 hle) _
    _ = n*q := by
      rw [Nat.mul_comm 2 n, ← Nat.mul_add]
      rw [← eq]

theorem one_leaf_ratio_strict {n q : Nat} (hq : 2 ≤ q) (hlt : q-2 < n) :
    (n+2)*(q-2) < n*q := by
  have eq : q = (q-2)+2 := by omega
  calc
    (n+2)*(q-2) = n*(q-2)+2*(q-2) := Nat.add_mul _ _ _
    _ < n*(q-2)+2*n := Nat.add_lt_add_left (Nat.mul_lt_mul_of_pos_left hlt (by decide : 0 < 2)) _
    _ = n*q := by
      rw [Nat.mul_comm 2 n, ← Nat.mul_add]
      rw [← eq]

theorem list_ratio {n q v} (hs : ∀ u∈v, 7≤u) (hq : q∈v) (hle : q-2 ≤ n) :
    (n+2)*massLower v ≤ n*mass v := by
  induction v with
  | nil => simp at hq
  | cons u us ih =>
    have hU := hs u (by simp)
    have hUs : ∀ x∈us, 7≤x := fun x hx => hs x (by simp [hx])
    rcases List.mem_cons.mp hq with e|hm
    · subst u
      have h := one_leaf_ratio (by omega : 2 ≤ q) hle
      calc
        (n+2)*massLower (q::us) = ((n+2)*(q-2))*massLower us := by
          simp [massLower, Nat.mul_assoc]
        _ ≤ (n*q)*mass us := Nat.mul_le_mul h (lower_le_upper us)
        _ = n*mass (q::us) := by simp [mass, Nat.mul_assoc]
    · have h := ih hUs hm
      calc
        (n+2)*massLower (u::us) = (u-2)*((n+2)*massLower us) := by
          simp only [massLower]
          ac_rfl
        _ ≤ u*(n*mass us) := Nat.mul_le_mul (Nat.sub_le u 2) h
        _ = n*mass (u::us) := by
          simp only [mass]
          ac_rfl

theorem list_ratio_strict {n q v} (hs : ∀ u∈v, 7≤u) (hq : q∈v) (hlt : q-2 < n) :
    (n+2)*massLower v < n*mass v := by
  induction v with
  | nil => simp at hq
  | cons u us ih =>
    have hU := hs u (by simp)
    have hUs : ∀ x∈us, 7≤x := fun x hx => hs x (by simp [hx])
    rcases List.mem_cons.mp hq with e|hm
    · subst u
      have h := one_leaf_ratio_strict (by omega : 2 ≤ q) hlt
      calc
        (n+2)*massLower (q::us) = ((n+2)*(q-2))*massLower us := by
          simp [massLower, Nat.mul_assoc]
        _ < (n*q)*massLower us := Nat.mul_lt_mul_of_pos_right h (lower_pos hUs)
        _ ≤ (n*q)*mass us := Nat.mul_le_mul_left _ (lower_le_upper us)
        _ = n*mass (q::us) := by simp [mass, Nat.mul_assoc]
    · have h := ih hUs hm
      calc
        (n+2)*massLower (u::us) = (u-2)*((n+2)*massLower us) := by
          simp only [massLower]
          ac_rfl
        _ < (u-2)*(n*mass us) := Nat.mul_lt_mul_of_pos_left h (by omega)
        _ ≤ u*(n*mass us) := Nat.mul_le_mul_right _ (Nat.sub_le u 2)
        _ = n*mass (u::us) := by
          simp only [mass]
          ac_rfl

/-- The weak calibration actually holds on every nontrivial lawful root. -/
theorem two_end_calibration {n v} (h : History n v) (hn : 1 < n) :
    (n+2)*massLower v ≤ n*mass v := by
  have he := history_nonempty h hn
  cases v with
  | nil => exact False.elim (he rfl)
  | cons q qs =>
    exact list_ratio (fun u hu => upper_terminal_ge (genuine_leaves h u hu))
      (by simp) (leaf_lower_le h q (by simp))

/-- In the prime product constructor one factor is 1, not necessarily
    excluded by the grammar of an actual certificate. -/
theorem prime_product_one {a b : Nat} (ha : 0 < a) (hb : 0 < b)
    (hp : IsPrime (a*b)) : a=1 ∨ b=1 := by
  by_cases e : a=1
  · exact Or.inl e
  · right
    by_cases e' : b=1
    · exact e'
    · exact False.elim (hp.2 a b (by omega) (by omega) rfl)

/-- All lawful witnesses of a lower prime either are the single true
    terminal pair, or have only strictly smaller lower leaves.
    Redundant product-by-one wrappers do not change this dichotomy. -/
theorem lower_prime_cases {p v} (h : History p v) :
    IsPrime p → p%6=5 →
    (IsPrime (p+2) ∧ v=[p+2]) ∨
    (¬ IsPrime (p+2) ∧ ∀ u∈v, u-2<p) := by
  induction h with
  | one =>
    intro hp he
    have := hp.1
    omega
  | low k l u =>
    intro hp he
    left
    have eq : (6*k+5)+2 = 6*k+7 := by omega
    rw [eq]
    exact ⟨u,rfl⟩
  | high k l u =>
    intro hp he
    omega
  | @product a b A B ca cb iha ihb =>
    intro hp he
    rcases prime_product_one (history_pos ca) (history_pos cb) hp with h1|h2
    · subst a
      have hA := history_one_empty ca
      simpa [hA] using ihb (by simpa using hp) (by simpa using he)
    · subst b
      have hB := history_one_empty cb
      simpa [hB] using iha (by simpa using hp) (by simpa using he)
  | @splitLow k a b A B hp ha hb he ca cb iha ihb =>
    intro hp' hmod
    right
    constructor
    · intro ht
      exact ht.2 a b ha hb (by omega)
    · intro q hq
      have bc := child_bounds ca cb ha hb (by omega : 5 ≤ 6*k+5)
        (by omega : a*b ≤ (6*k+5)+2)
      rcases List.mem_append.mp hq with hq|hq
      · exact Nat.lt_of_le_of_lt (leaf_lower_le ca q hq) bc.2.2.1
      · exact Nat.lt_of_le_of_lt (leaf_lower_le cb q hq) bc.2.2.2
  | @splitHigh k a b A B hp ha hb he ca cb iha ihb =>
    intro hp' hmod
    omega

theorem lower_prime_calibration {p v} (h : History p v) (hp : IsPrime p)
    (he : p%6=5) :
    (p+2)*massLower v ≤ p*mass v ∧
    ((p+2)*massLower v = p*mass v ↔ IsPrime (p+2)) ∧
    (¬ IsPrime (p+2) → (p+2)*massLower v < p*mass v) := by
  have hn : 1 < p := hp.1
  refine ⟨two_end_calibration h hn, ?_⟩
  rcases lower_prime_cases h hp he with ⟨ht,hv⟩|⟨ht,hv⟩
  · rw [hv]
    have eq : (p+2)*massLower [p+2] = p*mass [p+2] := by
      simp [massLower, mass, Nat.mul_comm]
    exact ⟨⟨fun _ => ht, fun _ => eq⟩, fun hh => False.elim (hh ht)⟩
  · have he := history_nonempty h hn
    have strict : (p+2)*massLower v < p*mass v := by
      cases v with
      | nil => exact False.elim (he rfl)
      | cons q qs =>
        exact list_ratio_strict (fun u hu => upper_terminal_ge (genuine_leaves h u hu))
          (by simp) (hv q (by simp))
    exact ⟨⟨fun e => False.elim ((Nat.ne_of_lt strict) e), fun ht' => False.elim (ht ht')⟩,
      fun _ => strict⟩

/-- The same leaf multiset also realises the product of all lower partners. -/
theorem realized_lower (v : List Nat) (h : ∀q∈v, Upper q) :
    History (massLower v) v := by
  induction v with
  | nil => exact .one
  | cons q qs ih =>
    obtain ⟨k,hq,l,u⟩ := h q (by simp)
    have c : History (q-2) [q] := by
      subst q
      have eq : (6*k+7)-2 = 6*k+5 := by omega
      rw [eq]
      exact .low k l u
    exact History.product c (ih (fun x hx => h x (by simp [hx])))

#print axioms massLower_append
#print axioms history_pos
#print axioms upper_terminal_ge
#print axioms history_nontrivial_ge
#print axioms child_bounds
#print axioms leaf_lower_le
#print axioms history_one_empty
#print axioms history_nonempty
#print axioms lower_pos
#print axioms lower_le_upper
#print axioms one_leaf_ratio
#print axioms one_leaf_ratio_strict
#print axioms list_ratio
#print axioms list_ratio_strict
#print axioms two_end_calibration
#print axioms prime_product_one
#print axioms lower_prime_cases
#print axioms lower_prime_calibration
#print axioms realized_lower
end ATG.Envelope
