import Lean
/-! A paper-independent, finite *arithmetic* certificate for the envelope
of a complete eligible-neighbor history. This file does not posit a finite
list of twin pairs. The totality proof proceeds on the actual natural number.
It does not prove a sieve estimate, uniqueness up to rearranging a list, or
infinitude of twin primes. -/

namespace ATG.Envelope

def IsPrime (n : Nat) : Prop :=
  2 ≤ n ∧ ∀ a b, 2 ≤ a → 2 ≤ b → a * b ≠ n

def UnitSix (n : Nat) : Prop := n % 6 = 1 ∨ n % 6 = 5

def Upper (n : Nat) : Prop := ∃ k, n = 6*k+7 ∧ IsPrime (6*k+5) ∧ IsPrime (6*k+7)

theorem proper_split {n : Nat} (hn : 2 ≤ n) (h : ¬ IsPrime n) :
    ∃ a b, 2 ≤ a ∧ 2 ≤ b ∧ a * b = n := by
  classical
  by_cases ex : ∃ a b, 2 ≤ a ∧ 2 ≤ b ∧ a * b = n
  · exact ex
  · exact False.elim (h ⟨hn, fun a b ha hb hab => ex ⟨a,b,ha,hb,hab⟩⟩)

private theorem six_cases (a : Nat) :
    a % 6 = 0 ∨ a % 6 = 1 ∨ a % 6 = 2 ∨ a % 6 = 3 ∨ a % 6 = 4 ∨ a % 6 = 5 := by
  have := Nat.mod_lt a (by decide : 0 < 6)
  omega

theorem unit_factors {a b : Nat} (h : UnitSix (a*b)) : UnitSix a ∧ UnitSix b := by
  unfold UnitSix at *
  rw [Nat.mul_mod] at h
  rcases six_cases a with ha|ha|ha|ha|ha|ha <;>
    rcases six_cases b with hb|hb|hb|hb|hb|hb <;> simp_all

private theorem factor_half {a b : Nat} (ha : 2 ≤ a) (hb : 2 ≤ b) :
    2*a ≤ a*b ∧ 2*b ≤ a*b := by
  constructor
  · simpa only [Nat.mul_comm 2 a] using Nat.mul_le_mul_left a hb
  · exact Nat.mul_le_mul_right b ha

/-- Entries are the genuine upper primes of the terminal pairs, including
    repeated occurrences, in the specified order of this witness. -/
inductive History : Nat → List Nat → Prop where
  | one : History 1 []
  | low (k) (l : IsPrime (6*k+5)) (u : IsPrime (6*k+7)) : History (6*k+5) [6*k+7]
  | high (k) (l : IsPrime (6*k+5)) (u : IsPrime (6*k+7)) : History (6*k+7) [6*k+7]
  | product {a b A B} (ca : History a A) (cb : History b B) : History (a*b) (A++B)
  | splitLow {k a b A B} (hp : IsPrime (6*k+5)) (ha : 2 ≤ a) (hb : 2 ≤ b)
      (eqn : a*b=6*k+7) (ca : History a A) (cb : History b B) : History (6*k+5) (A++B)
  | splitHigh {k a b A B} (hp : IsPrime (6*k+7)) (ha : 2 ≤ a) (hb : 2 ≤ b)
      (eqn : a*b=6*k+5) (ca : History a A) (cb : History b B) : History (6*k+7) (A++B)

theorem history_exists (n : Nat) (hu : UnitSix n) : ∃ v, History n v := by
  classical
  induction n using Nat.strongRecOn with
  | ind n ih =>
    by_cases he : n = 1
    · subst n; exact ⟨[], .one⟩
    have hn : 2 ≤ n := by unfold UnitSix at hu; omega
    have descend {a b : Nat} (ha : 2 ≤ a) (hb : 2 ≤ b)
        (hsmall : a*b ≤ n+2) (hbig : 3 ≤ n) (hab : UnitSix (a*b)) :
        ∃ A B, History a A ∧ History b B := by
      obtain ⟨aa,bb⟩ := factor_half ha hb
      obtain ⟨ua,ub⟩ := unit_factors hab
      obtain ⟨A,hA⟩ := ih a (by omega) ua
      obtain ⟨B,hB⟩ := ih b (by omega) ub
      exact ⟨A,B,hA,hB⟩
    have hn5 : 5 ≤ n := by unfold UnitSix at hu; omega
    by_cases hp : IsPrime n
    · rcases hu with h | h
      · let k := n/6-1
        have hnk : n = 6*k+7 := by dsimp [k]; omega
        have hup : IsPrime (6*k+7) := hnk ▸ hp
        by_cases ht : IsPrime (6*k+5)
        · exact ⟨_, hnk ▸ History.high k ht hup⟩
        · obtain ⟨a,b,ha,hb,hab⟩ := proper_split (by omega : 2 ≤ 6*k+5) ht
          obtain ⟨A,B,hA,hB⟩ := descend ha hb (by omega) (by omega)
            (by unfold UnitSix; right; omega)
          exact ⟨A++B, hnk ▸ History.splitHigh hup ha hb hab hA hB⟩
      · let k := n/6
        have hnk : n = 6*k+5 := by dsimp [k]; omega
        have hlo : IsPrime (6*k+5) := hnk ▸ hp
        by_cases ht : IsPrime (6*k+7)
        · exact ⟨_, hnk ▸ History.low k hlo ht⟩
        · obtain ⟨a,b,ha,hb,hab⟩ := proper_split (by omega : 2 ≤ 6*k+7) ht
          obtain ⟨A,B,hA,hB⟩ := descend ha hb (by omega) (by omega)
            (by unfold UnitSix; left; omega)
          exact ⟨A++B, hnk ▸ History.splitLow hlo ha hb hab hA hB⟩
    · obtain ⟨a,b,ha,hb,hab⟩ := proper_split hn hp
      obtain ⟨A,B,hA,hB⟩ := descend ha hb (by omega) (by omega) (hab ▸ hu)
      exact ⟨A++B, hab ▸ History.product hA hB⟩

theorem genuine_leaves {n v} (h : History n v) : ∀ q ∈ v, Upper q := by
  induction h with
  | one => simp
  | low k l u | high k l u =>
    intro q hq
    have hq' : q = 6*k+7 := by simpa using hq
    exact ⟨k,hq',l,u⟩
  | product _ _ iha ihb | splitLow _ _ _ _ _ _ iha ihb | splitHigh _ _ _ _ _ _ iha ihb =>
    intro q hq
    rcases List.mem_append.mp hq with ha|hb
    · exact iha q ha
    · exact ihb q hb

def mass : List Nat → Nat
  | [] => 1
  | q::qs => q*mass qs

theorem mass_append (A B : List Nat) : mass (A++B)=mass A*mass B := by
  induction A with
  | nil => simp [mass]
  | cons q qs ih => simp [mass,ih,Nat.mul_assoc]

theorem mass_residue (v : List Nat) (h : ∀q∈v, Upper q) : mass v % 6 = 1 := by
  induction v with
  | nil => decide
  | cons q qs ih =>
    obtain ⟨k,hq,_,_⟩ := h q (by simp)
    have e : q % 6 = 1 := by omega
    have r := ih (fun x hx => h x (by simp [hx]))
    simp only [mass,Nat.mul_mod q (mass qs) 6,e,r]

/-- True upper bound for *every* lawful certificate on its original integer. -/
theorem envelope_bound {n v} (h : History n v) : n ≤ mass v := by
  have r := mass_residue v (genuine_leaves h)
  induction h with
  | one => decide
  | low k l u | high k l u => simp [mass]
  | product ca cb iha ihb =>
    rw [mass_append]
    exact Nat.mul_le_mul (iha (mass_residue _ (genuine_leaves ca))) (ihb (mass_residue _ (genuine_leaves cb)))
  | splitLow hp ha hb eqn ca cb iha ihb | splitHigh hp ha hb eqn ca cb iha ihb =>
    have h' := Nat.mul_le_mul (iha (mass_residue _ (genuine_leaves ca))) (ihb (mass_residue _ (genuine_leaves cb)))
    rw [← mass_append] at h'
    omega

theorem realized_max (v : List Nat) (h : ∀q∈v, Upper q) : History (mass v) v := by
  induction v with
  | nil => exact .one
  | cons q qs ih =>
    obtain ⟨k,hq,l,u⟩ := h q (by simp)
    have c : History q [q] := by subst q; exact .high k l u
    exact History.product c (ih (fun x hx => h x (by simp [hx])))

theorem same_fibre_max {n v} (c : History n v) :
    History (mass v) v ∧ (∀ n' : Nat, History n' v → n' ≤ mass v) :=
  ⟨realized_max v (genuine_leaves c), fun _ h => envelope_bound h⟩

#print axioms ATG.Envelope.history_exists
#print axioms ATG.Envelope.genuine_leaves
#print axioms ATG.Envelope.envelope_bound
#print axioms ATG.Envelope.same_fibre_max
theorem history_unit {n v} (h : History n v) : UnitSix n := by
  induction h with
  | one => exact Or.inl rfl
  | low k l u | high k l u | splitLow k l u hq ca cb iha ihb | splitHigh k l u hq ca cb iha ihb =>
    unfold UnitSix
    omega
  | product ca cb iha ihb =>
    unfold UnitSix at *
    rw [Nat.mul_mod]
    rcases iha with ia|ia <;> rcases ihb with ib|ib <;> simp [ia,ib]

private theorem upper_ge {q} (h : Upper q) : 7 ≤ q := by
  obtain ⟨k,hk,_,_⟩ := h
  omega

private theorem mass_pos {v} (h : ∀q∈v, Upper q) : 0 < mass v := by
  induction v with
  | nil => decide
  | cons q qs ih =>
    exact Nat.mul_pos (by have := upper_ge (h q (by simp)); omega)
      (ih (fun x hx => h x (by simp [hx])))

theorem prime_at_max_is_upper {p v} (c : History p v) (hp : IsPrime p)
    (hm : p = mass v) : Upper p := by
  have hu := genuine_leaves c
  cases v with
  | nil => simp [mass] at hm; have := hp.1; omega
  | cons q qs =>
    have hq := hu q (by simp)
    cases qs with
    | nil => simp [mass] at hm; exact hm.symm ▸ hq
    | cons r rs =>
      have hr := upper_ge (hu r (by simp))
      have hx := mass_pos (v:=rs) (fun x h => hu x (by simp [h]))
      have hrest : 2 ≤ r*mass rs := by
        have hx' := Nat.mul_le_mul_left r (show 1 ≤ mass rs from hx)
        rw [Nat.mul_one] at hx'
        omega
      exact False.elim (hp.2 q (r*mass rs) (by have := upper_ge hq; omega)
        hrest (by simpa [mass] using hm.symm))

theorem prime_not_upper_gap {p v} (c : History p v) (hp : IsPrime p)
    (h : ¬Upper p) : p+2 ≤ mass v := by
  have hb := envelope_bound c
  have hu := history_unit c
  have hm := mass_residue v (genuine_leaves c)
  have hn : p ≠ mass v := fun eq => h (prime_at_max_is_upper c hp eq)
  unfold UnitSix at hu
  omega

/-- If both actual primes on a false two-factor row are not upper terminals,
    the full row's envelope exceeds it by a quantity growing with both arms. -/
theorem two_prime_deficit {p q r A B} (eqn : q*r=p+2)
    (cq : History q A) (cr : History r B) (hq : IsPrime q) (hr : IsPrime r)
    (nq : ¬Upper q) (nr : ¬Upper r) : p + 2*(q+r) + 6 ≤ mass (A++B) := by
  rw [mass_append]
  have hb := Nat.mul_le_mul (prime_not_upper_gap cq hq nq) (prime_not_upper_gap cr hr nr)
  have id : (q+2)*(r+2)=q*r+2*(q+r)+4 := by
    simp only [Nat.add_mul,Nat.mul_add,Nat.mul_comm q 2]
    omega
  omega

#print axioms ATG.Envelope.prime_at_max_is_upper
#print axioms ATG.Envelope.two_prime_deficit


end ATG.Envelope
