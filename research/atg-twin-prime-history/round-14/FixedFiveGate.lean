import PrimeHistoryEnvelope

/-! Finite local identities for the actual multiplicative eligible-neighbour
map, independently of a terminal History. The paper gives the map on
positive units of 6 by its prime values. The statements below use just
that exact specification (or given actual prime lists), not a theorem
about the distribution or number of such primes. -/
namespace ATG.FiveGate

open ATG.Envelope

/-- The unique eligible gap-two neighbour for a prime in a unit class. -/
def eligible (n : Nat) : Nat := if n%6=1 then n-2 else n+2

theorem one_unit : UnitSix 1 := Or.inl rfl

theorem unit_mul {a b : Nat} (ha : UnitSix a) (hb : UnitSix b) :
    UnitSix (a*b) := by
  unfold UnitSix at *
  rw [Nat.mul_mod]
  rcases ha with ha|ha <;> rcases hb with hb|hb <;> simp [ha,hb]

theorem unit_pow {a : Nat} (ha : UnitSix a) (k : Nat) :
    UnitSix (a^k) := by
  induction k with
  | zero => exact one_unit
  | succ k ih => rw [Nat.pow_succ]; exact unit_mul ih ha

theorem eligible_unit {p : Nat} (hp : 5 ≤ p) (hu : UnitSix p) :
    UnitSix (eligible p) := by
  unfold eligible UnitSix at *
  split <;> omega

theorem prime_ge_five {p : Nat} (hp : IsPrime p) (hu : UnitSix p) :
    5 ≤ p := by
  have := hp.1
  unfold UnitSix at hu
  omega

theorem prime_not_five_dvd {p : Nat} (hp : IsPrime p) (hbig : 5 < p) :
    p%5 ≠ 0 := by
  intro he
  have hd : 5 ∣ p := Nat.dvd_of_mod_eq_zero he
  obtain ⟨k,hk⟩ := hd
  exact hp.2 5 k (by decide) (by omega) hk.symm

/-- Exact specification of the paper's completely multiplicative Gamma
    on units of 6. No assumed analytic property of the map. -/
structure GammaRule (Gamma : Nat → Nat) : Prop where
  one : Gamma 1 = 1
  mul : ∀ {a b}, UnitSix a → UnitSix b → Gamma (a*b)=Gamma a * Gamma b
  prime_value : ∀ {q}, IsPrime q → UnitSix q → Gamma q = q*eligible q

theorem list_unit {qs : List Nat} (h : ∀q∈qs, UnitSix q) :
    UnitSix qs.prod := by
  induction qs with
  | nil => exact one_unit
  | cons q qs ih =>
    exact unit_mul (h q (by simp)) (ih (fun x hx => h x (by simp [hx])))

/-- Connect the specified Gamma to ANY actual supplied prime-factor list. -/
theorem gamma_prime_list {Gamma} (r : GammaRule Gamma) (qs : List Nat)
    (h : ∀q∈qs, IsPrime q ∧ UnitSix q) :
    Gamma qs.prod=(qs.map (fun q => q*eligible q)).prod := by
  induction qs with
  | nil => exact r.one
  | cons q qs ih =>
    have hq := h q (by simp)
    have hs : ∀ x∈qs, IsPrime x ∧ UnitSix x := fun x hx => h x (by simp [hx])
    simp only [List.prod_cons, List.map_cons]
    rw [r.mul hq.2 (list_unit (fun x hx => (hs x hx).2)), r.prime_value hq.1 hq.2, ih hs]

/-- Existence of a valid prime list on a unit of 6. This is only an
    arithmetic existence argument, not a factor-finding procedure. -/
theorem prime_list_exists (n : Nat) (hu : UnitSix n) :
    ∃ qs : List Nat, qs.prod=n ∧ ∀q∈qs, IsPrime q ∧ UnitSix q := by
  classical
  induction n using Nat.strongRecOn with
  | ind n ih =>
    by_cases ho : n=1
    · subst n
      exact ⟨[],rfl,by simp⟩
    have hn : 2 ≤ n := by unfold UnitSix at hu; omega
    by_cases hp : IsPrime n
    · refine ⟨[n], by simp, ?_⟩
      intro q hq
      have e : q=n := by simpa using hq
      subst q
      exact ⟨hp,hu⟩
    · obtain ⟨a,b,ha,hb,hab⟩ := proper_split hn hp
      obtain ⟨ua,ub⟩ := unit_factors (hab ▸ hu)
      have h1 := Nat.mul_le_mul_left a hb
      have h2 := Nat.mul_le_mul_right b ha
      obtain ⟨A,hA,hpa⟩ := ih a (by omega) ua
      obtain ⟨B,hB,hpb⟩ := ih b (by omega) ub
      refine ⟨A++B,?_,?_⟩
      · rw [List.prod_append,hA,hB,hab]
      · intro q hq
        rcases List.mem_append.mp hq with hq|hq
        · exact hpa q hq
        · exact hpb q hq

/-- Unit preservation follows from the actual prime rule, not an
    independent fourth axiom in the specification. -/
theorem GammaRule.unit {Gamma} (r : GammaRule Gamma) {n : Nat}
    (hu : UnitSix n) : UnitSix (Gamma n) := by
  obtain ⟨qs,hqs,hs⟩ := prime_list_exists n hu
  rw [← hqs, gamma_prime_list r qs hs]
  apply list_unit
  intro x hx
  obtain ⟨q,hq,e⟩ := List.mem_map.mp hx
  rw [← e]
  have h := hs q hq
  exact unit_mul h.2 (eligible_unit (prime_ge_five h.1 h.2) h.2)

def iter (Gamma : Nat → Nat) : Nat → Nat → Nat
  | 0, n => n
  | j+1, n => Gamma (iter Gamma j n)

/-- The single prime-place Boolean; the unit-six domain is retained in
    the Gamma specification. -/
def avoidFive (n : Nat) : Bool := decide (n%5 ≠ 0)

/-- One and the same Boolean evaluated after j iterates of the fixed map. -/
def good (Gamma : Nat → Nat) (j n : Nat) : Bool :=
  avoidFive (iter Gamma j n)

theorem avoidFive_true {n : Nat} : avoidFive n = true ↔ n%5 ≠ 0 := by
  simp [avoidFive]

theorem avoidFive_mul (a b : Nat) :
    avoidFive (a*b) = (avoidFive a && avoidFive b) := by
  unfold avoidFive
  rw [Nat.mul_mod]
  have ha : a%5=0 ∨ a%5=1 ∨ a%5=2 ∨ a%5=3 ∨ a%5=4 := by
    have := Nat.mod_lt a (by decide : 0 < 5)
    omega
  have hb : b%5=0 ∨ b%5=1 ∨ b%5=2 ∨ b%5=3 ∨ b%5=4 := by
    have := Nat.mod_lt b (by decide : 0 < 5)
    omega
  rcases ha with ha|ha|ha|ha|ha <;>
    rcases hb with hb|hb|hb|hb|hb <;> simp [ha,hb]

theorem avoidFive_pow {n : Nat} (h : avoidFive n = true) (k : Nat) :
    avoidFive (n^k) = true := by
  induction k with
  | zero => rw [Nat.pow_zero]; decide
  | succ k ih => rw [Nat.pow_succ, avoidFive_mul, ih, h]; rfl

theorem iter_commute (Gamma : Nat → Nat) (j n : Nat) :
    iter Gamma j (Gamma n) = Gamma (iter Gamma j n) := by
  induction j with
  | zero => rfl
  | succ j ih => simp only [iter]; rw [ih]

theorem iter_unit {Gamma} (r : GammaRule Gamma) (j : Nat)
    {n : Nat} (hu : UnitSix n) : UnitSix (iter Gamma j n) := by
  induction j with
  | zero => exact hu
  | succ j ih => exact r.unit ih

theorem iter_mul {Gamma} (r : GammaRule Gamma) (j : Nat)
    {a b : Nat} (ha : UnitSix a) (hb : UnitSix b) :
    iter Gamma j (a*b) = iter Gamma j a * iter Gamma j b := by
  induction j with
  | zero => rfl
  | succ j ih =>
    simp only [iter]
    rw [ih]
    exact r.mul (iter_unit r j ha) (iter_unit r j hb)

theorem gamma_pow {Gamma} (r : GammaRule Gamma) {a : Nat}
    (ha : UnitSix a) (k : Nat) : Gamma (a^k)=(Gamma a)^k := by
  induction k with
  | zero => simp [r.one]
  | succ k ih =>
    rw [Nat.pow_succ, Nat.pow_succ, r.mul (unit_pow ha k) ha, ih]

theorem good_mul {Gamma} (r : GammaRule Gamma) (j : Nat)
    {a b : Nat} (ha : UnitSix a) (hb : UnitSix b) :
    good Gamma j (a*b) = (good Gamma j a && good Gamma j b) := by
  unfold good
  rw [iter_mul r j ha hb, avoidFive_mul]

theorem good_product {Gamma} (r : GammaRule Gamma) (j : Nat)
    (qs : List Nat) (h : ∀q∈qs, UnitSix q) :
    good Gamma j qs.prod = qs.all (good Gamma j) := by
  induction qs with
  | nil =>
    have h1 : iter Gamma j 1 = 1 := by
      induction j with
      | zero => rfl
      | succ j ih => simp [iter, ih, r.one]
    simp [List.prod_nil, good, h1, avoidFive]
  | cons q qs ih =>
    have hq := h q (by simp)
    have hs : ∀ x∈qs, UnitSix x := fun x hx => h x (by simp [hx])
    simp only [List.prod_cons, List.all_cons]
    rw [good_mul r j hq (list_unit hs), ih hs]

/-- All stage rules are the SAME sharp Boolean AND. -/
theorem good_succ_prime {Gamma} (r : GammaRule Gamma) (j : Nat)
    {q : Nat} (hp : IsPrime q) (hu : UnitSix q) :
    good Gamma (j+1) q = (good Gamma j q && good Gamma j (eligible q)) := by
  have hv := eligible_unit (prime_ge_five hp hu) hu
  unfold good
  simp only [iter]
  rw [← iter_commute Gamma j q, r.prime_value hp hu, iter_mul r j hu hv, avoidFive_mul]

theorem good_succ_prime_true {Gamma} (r : GammaRule Gamma) (j : Nat)
    {q : Nat} (hp : IsPrime q) (hu : UnitSix q) :
    good Gamma (j+1) q = true ↔
      good Gamma j q = true ∧ good Gamma j (eligible q) = true := by
  rw [good_succ_prime r j hp hu]
  simp

/-- At any supplied exact prime list of the eligible neighbour,
    the next-stage Boolean is the AND with all its child Booleans. -/
theorem good_succ_prime_children {Gamma} (r : GammaRule Gamma) (j : Nat)
    {q : Nat} (hp : IsPrime q) (hu : UnitSix q)
    (qs : List Nat) (hprod : qs.prod=eligible q)
    (h : ∀x∈qs, IsPrime x ∧ UnitSix x) :
    good Gamma (j+1) q = (good Gamma j q && qs.all (good Gamma j)) := by
  rw [good_succ_prime r j hp hu, ← hprod, good_product r j qs (fun x hx => (h x hx).2)]

/-- On every positive unit the masks are nested across stages. -/
theorem good_nested {Gamma} (r : GammaRule Gamma) (j : Nat)
    {n : Nat} (hu : UnitSix n) :
    good Gamma (j+1) n = true → good Gamma j n = true := by
  intro h
  obtain ⟨qs,hprod,hp⟩ := prime_list_exists n hu
  rw [← hprod,good_product r (j+1) qs (fun x hx => (hp x hx).2)] at h
  rw [← hprod,good_product r j qs (fun x hx => (hp x hx).2)]
  apply List.all_eq_true.mpr
  intro q hq
  have ht := List.all_eq_true.mp h q hq
  exact ((good_succ_prime_true r j (hp q hq).1 (hp q hq).2).mp ht).1

/-- Explicit three-stage expansion on one actual prime. -/
theorem third_prime_rule {Gamma} (r : GammaRule Gamma)
    {q : Nat} (hp : IsPrime q) (hu : UnitSix q) :
    good Gamma 3 q =
      (((good Gamma 0 q && good Gamma 0 (eligible q)) &&
        good Gamma 1 (eligible q)) && good Gamma 2 (eligible q)) := by
  calc
    good Gamma 3 q = (good Gamma 2 q && good Gamma 2 (eligible q)) :=
      good_succ_prime r 2 hp hu
    _ = ((good Gamma 1 q && good Gamma 1 (eligible q)) && good Gamma 2 (eligible q)) := by
      rw [good_succ_prime r 1 hp hu]
    _ = _ := by rw [good_succ_prime r 0 hp hu]

/-- The exact first-stage excluded prime residue classes. -/
theorem first_stage_excluded {Gamma} (r : GammaRule Gamma)
    {q : Nat} (hp : IsPrime q) (hu : UnitSix q) (hbig : 5 < q) :
    good Gamma 1 q = false ↔ q%30=7 ∨ q%30=23 := by
  rw [show (1:Nat)=0+1 by decide, good_succ_prime r 0 hp hu]
  have hq := prime_not_five_dvd hp hbig
  change (avoidFive q && avoidFive (eligible q)) = false ↔ _
  rw [avoidFive_true.mpr hq, Bool.true_and]
  unfold avoidFive
  simp
  unfold eligible UnitSix at *
  split <;> omega

theorem twin_gamma_eq {Gamma} (r : GammaRule Gamma)
    {p : Nat} (hp : IsPrime p) (hq : IsPrime (p+2)) (he : p%6=5) :
    Gamma p=p*(p+2) ∧ Gamma (p+2)=p*(p+2) := by
  have hu : UnitSix p := Or.inr he
  have hv : UnitSix (p+2) := Or.inl (by omega)
  rw [r.prime_value hp hu, r.prime_value hq hv]
  have h1 : ¬ p%6=1 := by omega
  have h2 : (p+2)%6=1 := by omega
  simp [eligible, h1, h2, Nat.mul_comm]

/-- Each positive iteration on a true twin pair has the same explicit
    value at both original endpoints. -/
theorem twin_iter {Gamma} (r : GammaRule Gamma)
    {p : Nat} (hp : IsPrime p) (hq : IsPrime (p+2)) (he : p%6=5)
    (j : Nat) :
    iter Gamma (j+1) p=(p*(p+2))^(2^j) ∧
    iter Gamma (j+1) (p+2)=(p*(p+2))^(2^j) := by
  have hu : UnitSix p := Or.inr he
  have hv : UnitSix (p+2) := Or.inl (by omega)
  have hpair := twin_gamma_eq r hp hq he
  have hw := unit_mul hu hv
  have hG : Gamma (p*(p+2))=(p*(p+2))^2 := by
    rw [r.mul hu hv,hpair.1,hpair.2,Nat.pow_succ,Nat.pow_one]
  induction j with
  | zero => simpa [iter] using hpair
  | succ j ih =>
    simp only [iter] at ih ⊢
    rw [ih.1,ih.2,gamma_pow r hw,hG,← Nat.pow_mul]
    have hpow : 2*(2^j)=2^(j+1) := by rw [Nat.pow_succ,Nat.mul_comm]
    rw [hpow]
    exact ⟨rfl,rfl⟩

/-- Every true twin with lower endpoint greater than 5 passes the same
    fixed-prime-point AND at both endpoints at every finite depth. -/
theorem twin_all_stages {Gamma} (r : GammaRule Gamma)
    {p : Nat} (hp : IsPrime p) (hq : IsPrime (p+2)) (he : p%6=5)
    (hbig : 5 < p) (j : Nat) :
    good Gamma j p = true ∧ good Gamma j (p+2)=true := by
  have h1 : avoidFive p = true := avoidFive_true.mpr (prime_not_five_dvd hp hbig)
  have h2 : avoidFive (p+2) = true :=
    avoidFive_true.mpr (prime_not_five_dvd hq (by omega))
  cases j with
  | zero => exact ⟨h1,h2⟩
  | succ j =>
    have hi := twin_iter r hp hq he j
    have h3 : avoidFive (p*(p+2))=true := by rw [avoidFive_mul,h1,h2]; rfl
    unfold good
    rw [hi.1,hi.2]
    exact ⟨avoidFive_pow h3 _,avoidFive_pow h3 _⟩

/-- At the specified third iterate the common integer is exact. -/
theorem twin_three_value {Gamma} (r : GammaRule Gamma)
    {p : Nat} (hp : IsPrime p) (hq : IsPrime (p+2)) (he : p%6=5) :
    iter Gamma 3 p=(p*(p+2))^4 ∧ iter Gamma 3 (p+2)=(p*(p+2))^4 :=
  twin_iter r hp hq he 2

/-- Fixed three-round readout on these real twins. -/
theorem twin_three {Gamma} (r : GammaRule Gamma)
    {p : Nat} (hp : IsPrime p) (hq : IsPrime (p+2)) (he : p%6=5)
    (hbig : 5 < p) :
    (good Gamma 3 p && good Gamma 3 (p+2))=true := by
  have h := twin_all_stages r hp hq he hbig 3
  rw [h.1,h.2]; rfl

#print axioms eligible_unit
#print axioms avoidFive_mul
#print axioms iter_mul
#print axioms gamma_prime_list
#print axioms prime_list_exists
#print axioms GammaRule.unit
#print axioms good_mul
#print axioms good_product
#print axioms good_succ_prime
#print axioms good_succ_prime_true
#print axioms good_succ_prime_children
#print axioms good_nested
#print axioms third_prime_rule
#print axioms first_stage_excluded
#print axioms twin_gamma_eq
#print axioms twin_iter
#print axioms twin_all_stages
#print axioms twin_three_value
#print axioms twin_three
end ATG.FiveGate
