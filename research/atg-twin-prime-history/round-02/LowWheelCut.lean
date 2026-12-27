/- Elementary low-wheel and shifted-cut lemma. Lean Core only.
   The predicate Prime below is the usual positive, factorization definition. -/
namespace ATHistory.LowWheel

def Prime (p : Nat) : Prop :=
  2 ≤ p ∧ ∀ a b : Nat, p = a * b → a = 1 ∨ b = 1

def Hit (p x : Nat) : Prop := p ∣ x - 1 ∨ p ∣ x + 1

def LeastHit (x p : Nat) : Prop :=
  Prime p ∧ Hit p x ∧ ∀ q, Prime q → Hit q x → p ≤ q

def step (p : Nat) : Nat :=
  if p % 6 = 1 then p - 1 else p + 1

def Wheel (J T : Nat) : Prop :=
  J % 6 = 0 ∧ ∀ p, Prime p → p ≤ T → p ∣ J

def Band (T h : Nat) : Prop :=
  h % 6 = 0 ∧ 6 ≤ h ∧ h ≤ T * T - 2

def NoLargeTwin (T h : Nat) : Prop :=
  ¬ (Prime (h - 1) ∧ T < h - 1 ∧ Prime (h + 1) ∧ T < h + 1)

def BandSupply (T : Nat) : Prop :=
  ∀ h, Band T h → NoLargeTwin T h

/-- A composite positive integer has two nontrivial factors. -/
theorem nonprime_factors {n : Nat} (hn : 2 ≤ n) (h : ¬ Prime n) :
    ∃ a b : Nat, n = a * b ∧ 2 ≤ a ∧ 2 ≤ b := by
  classical
  apply Classical.byContradiction
  intro no
  apply h
  refine ⟨hn, ?_⟩
  intro a b eq
  have ha : 0 < a := by
    apply Classical.byContradiction
    intro hh
    have ha0 : a = 0 := by omega
    simp [ha0] at eq
    omega
  have hb : 0 < b := by
    apply Classical.byContradiction
    intro hh
    have hb0 : b = 0 := by omega
    simp [hb0] at eq
    omega
  by_cases a1 : a = 1
  · exact Or.inl a1
  by_cases b1 : b = 1
  · exact Or.inr b1
  exact False.elim (no ⟨a,b,eq,by omega,by omega⟩)

theorem prime_dvd_eq_one_or_self {p a : Nat} (h : Prime p) (ha : a ∣ p) :
    a = 1 ∨ a = p := by
  obtain ⟨b, hab⟩ := ha
  rcases h.2 a b hab with e | e
  · exact Or.inl e
  · right
    simpa [e] using hab.symm

/-- Prime divisor existence, with no imported primality axioms. -/
theorem exists_prime_factor (n : Nat) (hn : 2 ≤ n) :
    ∃ p, Prime p ∧ p ∣ n := by
  induction n using Nat.strongRecOn with
  | ind n ih =>
    by_cases hp : Prime n
    · exact ⟨n,hp,Nat.dvd_refl n⟩
    obtain ⟨a,b,eq,ha,hb⟩ := nonprime_factors hn hp
    have hal : a < n := by
      rw [eq]
      have hh := Nat.mul_lt_mul_of_pos_left (show 1 < b by omega) (show 0 < a by omega)
      simpa using hh
    obtain ⟨p,hp,hd⟩ := ih a hal ha
    exact ⟨p,hp,Nat.dvd_trans hd ⟨b,eq⟩⟩

/-- A composite n≤T² has a prime factor≤T, deriving the square-root
    bound without a separate sqrt library. -/
theorem small_prime_factor_of_composite {n T : Nat} (hn : 2 ≤ n)
    (bound : n ≤ T*T) (notPrime : ¬ Prime n) :
    ∃ p, Prime p ∧ p ∣ n ∧ p ≤ T := by
  obtain ⟨a,b,eq,ha,hb⟩ := nonprime_factors hn notPrime
  have side : (a ≤ T) ∨ (b ≤ T) := by
    apply Classical.byContradiction
    intro hh
    have h1 : T < a := by omega
    have h2 : T < b := by omega
    have h3 : T*T ≤ T*b := Nat.mul_le_mul (Nat.le_refl T) (Nat.le_of_lt h2)
    have h4 : T*b < a*b := Nat.mul_lt_mul_of_pos_right h1 (by omega)
    omega
  rcases side with sa | sb
  · obtain ⟨p,hp,hd⟩ := exists_prime_factor a ha
    exact ⟨p,hp,Nat.dvd_trans hd ⟨b,eq⟩,
      Nat.le_trans (Nat.le_of_dvd (by omega) hd) sa⟩
  · obtain ⟨p,hp,hd⟩ := exists_prime_factor b hb
    exact ⟨p,hp,Nat.dvd_trans hd ⟨a,by rw [eq,Nat.mul_comm]⟩,
      Nat.le_trans (Nat.le_of_dvd (by omega) hd) sb⟩

theorem small_factor_or_large_prime {n T : Nat} (hn : 2 ≤ n)
    (bound : n ≤ T*T) :
    (∃ p, Prime p ∧ p ∣ n ∧ p ≤ T) ∨ (Prime n ∧ T < n) := by
  by_cases hp : Prime n
  · by_cases small : n ≤ T
    · exact Or.inl ⟨n,hp,Nat.dvd_refl n,small⟩
    · exact Or.inr ⟨hp,by omega⟩
  · exact Or.inl (small_prime_factor_of_composite hn bound hp)

/-- The failure of a pair of large neighboring primes in the short band
    supplies an actual prime hit within the wheel. -/
theorem band_hit_exists {T h : Nat} (hb : Band T h) (ht : NoLargeTwin T h) :
    ∃ p, Prime p ∧ Hit p h ∧ p ≤ T := by
  obtain ⟨_, h6, hh⟩ := hb
  have hb1 : h - 1 ≤ T*T := by omega
  have hb2 : h + 1 ≤ T*T := by omega
  rcases small_factor_or_large_prime (show 2 ≤ h-1 by omega) hb1 with H | H
  · obtain ⟨p,hp,hd,hT⟩ := H
    exact ⟨p,hp,Or.inl hd,hT⟩
  rcases small_factor_or_large_prime (show 2 ≤ h+1 by omega) hb2 with G | G
  · obtain ⟨p,hp,hd,hT⟩ := G
    exact ⟨p,hp,Or.inr hd,hT⟩
  exact False.elim (ht ⟨H.1,H.2,G.1,G.2⟩)

/-- Exactly the two neighbor divisibility equivalences, including subtraction
    at the lower neighbor. -/
theorem neighbor_shift {J h p : Nat} (hh : 1 ≤ h) (hd : p ∣ J) :
    (p ∣ J+h-1 ↔ p ∣ h-1) ∧ (p ∣ J+h+1 ↔ p ∣ h+1) := by
  constructor
  · have he : J+h-1 = J+(h-1) := by omega
    rw [he]
    exact (Nat.dvd_add_iff_right hd).symm
  · rw [Nat.add_assoc]
    exact (Nat.dvd_add_iff_right hd).symm

theorem hit_shift {J h T p : Nat} (hw : Wheel J T) (hh : 1 ≤ h)
    (hp : Prime p) (hT : p ≤ T) : Hit p (J+h) ↔ Hit p h := by
  obtain ⟨a,b⟩ := neighbor_shift hh (hw.2 p hp hT)
  exact or_congr a b

/-- Extract a least witness of an arbitrary nonempty natural-number predicate. -/
theorem least_witness (P : Nat → Prop) (p : Nat) (hp : P p) :
    ∃ q, q ≤ p ∧ P q ∧ ∀ r, P r → q ≤ r := by
  classical
  induction p using Nat.strongRecOn with
  | ind p ih =>
    by_cases H : ∃ q, q < p ∧ P q
    · obtain ⟨r,hr,hPr⟩ := H
      obtain ⟨q,hqr,hq,hleast⟩ := ih r hr hPr
      exact ⟨q,by omega,hq,hleast⟩
    · refine ⟨p,Nat.le_refl p,hp,?_⟩
      intro r hPr
      apply Classical.byContradiction
      intro nr
      exact H ⟨r,by omega,hPr⟩

theorem least_unique {x p q : Nat} (hp : LeastHit x p) (hq : LeastHit x q) : p = q :=
  Nat.le_antisymm (hp.2.2 q hq.1 hq.2.1) (hq.2.2 p hp.1 hp.2.1)

/-- The genuine least label on h is also the genuine least on J+h, not just
    the minimum among an arbitrarily restricted list. -/
theorem same_least {J T h : Nat} (hw : Wheel J T) (hb : Band T h)
    (ht : NoLargeTwin T h) :
    ∃ p, p ≤ T ∧ LeastHit h p ∧ LeastHit (J+h) p := by
  obtain ⟨p,hp,hh,hT⟩ := band_hit_exists hb ht
  obtain ⟨q,hqp,hq,hqmin⟩ := least_witness (fun r => Prime r ∧ Hit r h) p ⟨hp,hh⟩
  have hqt : q ≤ T := Nat.le_trans hqp hT
  have ho : LeastHit h q := ⟨hq.1,hq.2,fun r a b => hqmin r ⟨a,b⟩⟩
  have hh1 : 1 ≤ h := by have := hb.2.1; omega
  refine ⟨q,hqt,ho, hq.1, (hit_shift hw hh1 hq.1 hqt).2 hq.2, ?_⟩
  intro r hr hhit
  by_cases rt : r ≤ T
  · exact hqmin r ⟨hr,(hit_shift hw hh1 hr rt).1 hhit⟩
  · omega

theorem hit_residues {x p : Nat} (hx : 1 ≤ x) (hp : 2 ≤ p)
    (h : Hit p x) : x % p = 1 ∨ x % p = p-1 := by
  have hp1 : 1 < p := by omega
  have hm1 : 1 % p = 1 := Nat.mod_eq_of_lt hp1
  rcases h with h | h
  · left
    have he : x = x-1+1 := by omega
    calc
      x % p = (x-1+1)%p := congrArg (fun a : Nat => a % p) he
      _ = 1 := by rw [Nat.add_mod,Nat.mod_eq_zero_of_dvd h,hm1,Nat.zero_add,hm1]
  · right
    have h0 : (x % p + 1) % p = 0 := by
      rw [← hm1, ← Nat.add_mod]
      exact Nat.mod_eq_zero_of_dvd h
    have hl := Nat.mod_lt x (show 0 < p by omega)
    by_cases hh : x % p + 1 < p
    · rw [Nat.mod_eq_of_lt hh] at h0
      omega
    · omega

theorem hit_prime_ge5 {x p : Nat} (hx : x % 6 = 0) (hh : 1 ≤ x)
    (hp : Prime p) (hit : Hit p x) : 5 ≤ p := by
  have hr := hit_residues hh hp.1 hit
  have h2 : x % 2 = 0 := by
    rw [← Nat.mod_mod_of_dvd x (show 2 ∣ 6 by decide),hx]
  have h3 : x % 3 = 0 := by
    rw [← Nat.mod_mod_of_dvd x (show 3 ∣ 6 by decide),hx]
  apply Classical.byContradiction
  intro np
  have hc : p=2 ∨ p=3 ∨ p=4 := by have := hp.1; omega
  rcases hc with e | e | e
  · subst p
    omega
  · subst p
    omega
  · subst p
    have h := hp.2 2 2 (by decide)
    omega

theorem prime_residue6 {p : Nat} (hp : Prime p) (h5 : 5 ≤ p) :
    p % 6 = 1 ∨ p % 6 = 5 := by
  have hn2 : p % 2 ≠ 0 := by
    intro h
    have d := prime_dvd_eq_one_or_self hp (Nat.dvd_of_mod_eq_zero h)
    omega
  have hn3 : p % 3 ≠ 0 := by
    intro h
    have d := prime_dvd_eq_one_or_self hp (Nat.dvd_of_mod_eq_zero h)
    omega
  have hh2 := Nat.mod_mod_of_dvd p (show 2 ∣ 6 by decide)
  have hh3 := Nat.mod_mod_of_dvd p (show 3 ∣ 6 by decide)
  omega

/-- Exact first slot of either admissible prime residue at a six-lattice site. -/
theorem first_slot {x q : Nat} (hq : 5 ≤ q)
    (hq6 : q % 6 = 1 ∨ q % 6 = 5) (hx : x % 6 = 0)
    (hadm : x % q = 1 ∨ x % q = q-1) : step q ≤ x := by
  unfold step
  by_cases e : q % 6 = 1
  · simp only [if_pos e]
    by_cases h : x < q
    · rw [Nat.mod_eq_of_lt h] at hadm
      omega
    · omega
  · simp only [if_neg e]
    have e' : q % 6 = 5 := hq6.resolve_left e
    by_cases h : x < q
    · rw [Nat.mod_eq_of_lt h] at hadm
      rcases hadm with h | h <;> omega
    · omega

theorem step_properties {x p : Nat} (hx : x % 6 = 0) (hh : 1 ≤ x)
    (hp : Prime p) (hit : Hit p x) :
    0 < step p ∧ step p % 6 = 0 ∧ step p ≤ x := by
  have h5 := hit_prime_ge5 hx hh hp hit
  have h6 := prime_residue6 hp h5
  refine ⟨?_,?_,first_slot h5 h6 hx (hit_residues hh hp.1 hit)⟩
  · unfold step
    split <;> omega
  · unfold step
    split <;> omega

/-- Every actual least edge from a live short-wheel offset uses the very
    same small label as the unshifted problem and cannot skip J. -/
theorem wheel_step {J T h p : Nat} (hw : Wheel J T) (hb : Band T h)
    (ht : NoLargeTwin T h) (actual : LeastHit (J+h) p) :
    p ≤ T ∧ LeastHit h p ∧ 0 < step p ∧ step p % 6 = 0 ∧
      step p ≤ h ∧ J+h-step p = J+(h-step p) := by
  obtain ⟨q,hq,hl,hr⟩ := same_least hw hb ht
  have eq := least_unique actual hr
  subst p
  have hh : 1 ≤ h := by have := hb.2.1; omega
  obtain ⟨hpos,hmod,hstep⟩ := step_properties hb.1 hh hl.1 hl.2.1
  exact ⟨hq,hl,hpos,hmod,hstep,by omega⟩

/-- A history made from actual least edges, all with a label≤T. -/
inductive LowPath (T : Nat) : Nat → Nat → Prop where
  | done (x : Nat) : LowPath T x x
  | move {x z p : Nat} (sel : LeastHit x p) (small : p ≤ T)
      (rest : LowPath T (x-step p) z) : LowPath T x z

/-- All possible least steps are strictly descending, and the short-band
    least history really reaches the exact physical J under a common supply.
    If an ambient legality cap is used, T≤w ensures these labels are legal. -/
theorem reach_J {J T : Nat} (hw : Wheel J T) (supply : BandSupply T)
    (h : Nat) (hmod : h % 6 = 0) (bound : h ≤ T*T-2) :
    LowPath T (J+h) J := by
  induction h using Nat.strongRecOn with
  | ind h ih =>
    by_cases zero : h = 0
    · subst h
      simpa using LowPath.done (T := T) J
    have h6 : 6 ≤ h := by omega
    have hb : Band T h := ⟨hmod,h6,bound⟩
    obtain ⟨p,_,_,sel⟩ := same_least hw hb (supply h hb)
    obtain ⟨small,_,hpos,hm,hle,eq⟩ := wheel_step hw hb (supply h hb) sel
    apply LowPath.move sel small
    rw [eq]
    exact ih (h-step p) (by omega) (by omega) (by omega)

/-- A globally quantified cutoff consequence: every actual least edge crossing
    C=J−6 has label >T². No premise about its original designated start.
    The assumption on J concerns its genuine least hit, if any. -/
theorem crossing_J_minus_six {J T b q : Nat} (hw : Wheel J T)
    (hJ : 6 ≤ J) (supply : BandSupply T)
    (highAtJ : ∀ p, LeastHit J p → T*T < p)
    (lattice : b % 6 = 0) (sel : LeastHit b q)
    (above : J-6 < b) (below : b-step q ≤ J-6) : T*T < q := by
  have hjmod := hw.1
  have hge : J ≤ b := by omega
  by_cases eq : b=J
  · exact highAtJ q (eq ▸ sel)
  let h := b-J
  have he : b = J+h := by dsimp [h]; omega
  have hm : h % 6 = 0 := by dsimp [h]; omega
  have h6 : 6 ≤ h := by dsimp [h]; omega
  by_cases hb : h ≤ T*T-2
  · have bs : Band T h := ⟨hm,h6,hb⟩
    have ss : LeastHit (J+h) q := he ▸ sel
    obtain ⟨_,_,_,_,_,steq⟩ := wheel_step hw bs (supply h bs) ss
    rw [he,steq] at below
    omega
  · have hh : T*T-2 < h := by omega
    have jump : h+6 ≤ step q := by omega
    have qupper : step q ≤ q+1 := by unfold step; split <;> omega
    omega

/-- A global finite-twin cutoff supplies every point in the short band.
    The global assumption remains explicit; no termination count is assumed. -/
theorem supply_of_no_twins_after {T : Nat}
    (h : ∀ a, T < a → ¬ (Prime a ∧ Prime (a+2))) : BandSupply T := by
  intro x hx bad
  have h2 : x-1+2 = x+1 := by have := hx.2.1; omega
  exact h (x-1) bad.2.1 ⟨bad.1, h2 ▸ bad.2.2.1⟩

/-- At the actual wheel center even an arbitrary prime hit (not only the
    least one) is larger than the wheel threshold. -/
theorem center_high {J R p : Nat} (hw : Wheel J R) (hJ : 1 ≤ J)
    (hp : Prime p) (hh : Hit p J) : R < p := by
  by_cases pl : p ≤ R
  · have hz := Nat.mod_eq_zero_of_dvd (hw.2 p hp pl)
    have hres := hit_residues hJ hp.1 hh
    have h2 := hp.1
    omega
  · omega

def Zone (J T x : Nat) : Prop :=
  ∃ h, x = J+h ∧ h % 6 = 0 ∧ h ≤ T*T-2

theorem zone_step {J T x p : Nat} (hw : Wheel J T) (hJ : 1 ≤ J)
    (supply : BandSupply T) (inZone : Zone J T x)
    (sel : LeastHit x p) (small : p ≤ T) : Zone J T (x-step p) := by
  obtain ⟨h,eq,hm,hb⟩ := inZone
  rw [eq] at sel ⊢
  by_cases h0 : h=0
  · subst h
    have s : LeastHit J p := by simpa using sel
    have hhigh := center_high hw hJ s.1 s.2.1
    omega
  · have hs : Band T h := ⟨hm,by omega,hb⟩
    obtain ⟨_,_,_,hdm,hle,he⟩ := wheel_step hw hs (supply h hs) sel
    exact ⟨h-step p,he,by omega,by omega⟩

/-- Every actually selected low least prefix stays in the same physical zone,
    never jumps left of J, and (unless already at J) can continue to J. -/
theorem low_prefix_in_zone {J T x z : Nat} (hw : Wheel J T) (hJ : 1 ≤ J)
    (supply : BandSupply T) (run : LowPath T x z) (initial : Zone J T x) :
    Zone J T z := by
  induction run with
  | done => exact initial
  | move sel small rest ih =>
    exact ih (zone_step hw hJ supply initial sel small)

theorem every_low_prefix_extends {J T x z : Nat} (hw : Wheel J T) (hJ : 1 ≤ J)
    (supply : BandSupply T) (run : LowPath T x z) (initial : Zone J T x) :
    LowPath T z J := by
  obtain ⟨h,eq,hm,hb⟩ := low_prefix_in_zone hw hJ supply run initial
  rw [eq]
  exact reach_J hw supply h hm hb

/-- In particular every genuinely completed low least run (no remaining
    small prime hit) from the zone has the exact same endpoint J. -/
theorem completed_low_run_ends_J {J T x z : Nat} (hw : Wheel J T) (hJ : 1 ≤ J)
    (supply : BandSupply T) (run : LowPath T x z) (initial : Zone J T x)
    (noLow : ∀ p, Prime p → Hit p z → T < p) : z = J := by
  obtain ⟨h,eq,hm,hb⟩ := low_prefix_in_zone hw hJ supply run initial
  by_cases h0 : h=0
  · omega
  have hs : Band T h := ⟨hm,by omega,hb⟩
  obtain ⟨p,hp,_,hsel⟩ := same_least hw hs (supply h hs)
  have hh : Hit p z := eq.symm ▸ hsel.2.1
  have hn := noLow p hsel.1 hh
  omega

/-- The ambient allowed cap w and original least-factor-square restriction
    do not exclude any of the low least steps if T≤w. -/
theorem ambient_legal_bound {x p T w : Nat} (_sel : LeastHit x p)
    (small : p ≤ T) (cap : T ≤ w) : p ≤ w ∧ p ≤ p*p :=
  ⟨Nat.le_trans small cap, Nat.le_mul_self p⟩

/-- If J is divisible by every prime up to T², its center-high prerequisite
    is automatic. The shifted-cut result follows directly from a twin cutoff. -/
theorem crossing_from_full_wheel {J T b q : Nat} (hw : Wheel J (T*T))
    (hJ : 6 ≤ J) (noTwin : ∀ a, T < a → ¬ (Prime a ∧ Prime (a+2)))
    (lattice : b % 6 = 0) (sel : LeastHit b q)
    (above : J-6 < b) (below : b-step q ≤ J-6) : T*T < q := by
  have low : Wheel J T := ⟨hw.1, fun p hp hpt => hw.2 p hp (Nat.le_trans hpt (Nat.le_mul_self T))⟩
  exact crossing_J_minus_six low hJ (supply_of_no_twins_after noTwin)
    (fun p H => center_high hw (by omega) H.1 H.2.1) lattice sel above below

#print axioms supply_of_no_twins_after
#print axioms completed_low_run_ends_J
#print axioms crossing_from_full_wheel
#print axioms exists_prime_factor
#print axioms small_prime_factor_of_composite
#print axioms band_hit_exists
#print axioms neighbor_shift
#print axioms same_least
#print axioms wheel_step
#print axioms reach_J
#print axioms crossing_J_minus_six

end ATHistory.LowWheel
