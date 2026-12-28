import Std

/-! Supplied exact finite factor-list arithmetic for the R45 positive
roughness and finite factor-count tests. This file does not establish
prime factorization, primitive roots, analytic weights or any density
estimate for primes. -/
namespace ATG.FiniteFactorCountGate

theorem list_prod_ge_power (ps : List Nat) (z : Nat)
    (h : ∀ q ∈ ps, z ≤ q) : z^ps.length ≤ ps.prod := by
  induction ps with
  | nil => simp
  | cons q ps ih =>
    have hq : z ≤ q := h q (by simp)
    have ht : ∀ r∈ps,z≤r := fun r hr => h r (List.mem_cons_of_mem q hr)
    rw [List.length_cons, Nat.pow_succ, List.prod_cons, Nat.mul_comm (z^ps.length) z]
    exact Nat.mul_le_mul hq (ih ht)

theorem congruent_count_ge {d k : Nat} (hm : k % d = 1)
    (hk : 1 < k) : d+1 ≤ k := by
  have he := Nat.mod_add_div k d
  rw [hm] at he
  have hq : k/d ≠ 0 := by
    intro hz
    simp [hz] at he
    omega
  have hq' : 1 ≤ k/d := Nat.pos_of_ne_zero hq
  have hmul := Nat.mul_le_mul_left d hq'
  simp at hmul
  omega

theorem count_one_of_bound {d k : Nat} (hk : 0 < k)
    (hm : k % d = 1) (hl : k < d+1) : k=1 := by
  by_cases hn : k=1
  · exact hn
  · have hh : 1 < k := by omega
    have hg := congruent_count_ge hm hh
    omega

theorem power_forces_one_factor (ps : List Nat) (z d : Nat)
    (hz : 1 ≤ z) (hne : 0 < ps.length) (hm : ps.length % d=1)
    (h : ∀ q∈ps,z≤q) (hib : ps.prod<z^(d+1)) :
    ps.length=1 := by
  apply count_one_of_bound hne hm
  by_cases hn : ps.length < d+1
  · exact hn
  · have hle : d+1≤ps.length := Nat.le_of_not_gt hn
    have hp : z^(d+1)≤z^ps.length := Nat.pow_le_pow_right hz hle
    have hp' := list_prod_ge_power ps z h
    omega

theorem long_list_has_small_factor (ps : List Nat) (z d : Nat)
    (hz : 1 ≤ z) (hl : d+1≤ps.length)
    (h : ps.prod<z^(d+1)) : ∃ q∈ps,q<z := by
  by_cases hn : ∃ q∈ps,q<z
  · exact hn
  · have hg : ∀ q∈ps,z≤q := by
      intro q hq
      exact Nat.le_of_not_gt (fun hlt => hn ⟨q,hq,hlt⟩)
    have hp := list_prod_ge_power ps z hg
    have hp' : z^(d+1)≤z^ps.length := Nat.pow_le_pow_right hz hl
    omega

theorem false_count_gate_factor_in_band (ps : List Nat) (z t d : Nat)
    (ht : 1≤t) (h1 : 1<ps.length) (hm : ps.length % d=1)
    (hg : ∀ q∈ps,z<q) (hp : ps.prod<t^(d+1)) :
    ∃ q∈ps,z<q ∧ q<t := by
  obtain ⟨q,hq,hs⟩ := long_list_has_small_factor ps t d ht
    (congruent_count_ge hm h1) hp
  exact ⟨q,hq,hg q hq,hs⟩

theorem singleton_factor_value (ps : List Nat) (h : ps.length=1) :
    ∃ q, ps=[q] ∧ ps.prod=q := by
  cases ps with
  | nil => simp at h
  | cons q r =>
    have hr : r.length=0 := by change r.length+1=1 at h; omega
    have hnil : r=[] := List.length_eq_zero_iff.mp hr
    subst r
    exact ⟨q,rfl,by simp⟩

theorem all_factor_residues_prod (ps : List Nat) (a M : Nat)
    (h : ∀ q∈ps,q%M=a%M) :
    ps.prod%M=(a^ps.length)%M := by
  induction ps with
  | nil => simp
  | cons q r ih =>
    have hq := h q (by simp)
    have hr : ∀ p∈r,p%M=a%M := fun p hp => h p (List.mem_cons_of_mem q hp)
    simp only [List.prod_cons,List.length_cons,Nat.pow_succ]
    calc
      (q*r.prod)%M = ((q%M)*(r.prod%M))%M := by
        exact Nat.mul_mod q r.prod M
      _ = ((a%M)*((a^r.length)%M))%M := by rw [hq,ih hr]
      _ = (a*a^r.length)%M := by exact (Nat.mul_mod a (a^r.length) M).symm
      _ = (a^r.length*a)%M := by rw [Nat.mul_comm]

-- The order implication is an external hypothesis on the chosen cyclic class.
theorem cyclic_forcing_via_count (ps : List Nat) (a M z d : Nat)
    (hz : 1≤z) (hp0 : 0<ps.length)
    (hclass : ∀ q∈ps,q%M=a%M)
    (hprod : ps.prod%M=a%M)
    (hord : ∀ k, 0<k → (a^k)%M=a%M → k%d=1)
    (hb : ∀ q∈ps,z≤q) (hs : ps.prod<z^(d+1)) :
    ∃ q, ps=[q] ∧ ps.prod=q := by
  have hpow : (a^ps.length)%M=a%M := by
    rw [← all_factor_residues_prod ps a M hclass]
    exact hprod
  apply singleton_factor_value
  exact power_forces_one_factor ps z d hz hp0
    (hord ps.length hp0 hpow) hb hs

-- The narrow-band positive selector: no divisor in B, or at least one
-- divisor in its subset C. The implication C⊆B is supplied on the two bits.
theorem narrow_band_selector_value (B C : Bool)
    (h : C=true → B=true) :
    (if C then (1:Int) else 0) + (if B then 0 else 1) ∈ ([0,1]:List Int) := by
  cases B <;> cases C <;> simp_all

theorem narrow_band_selector_composite (B C : Bool) (h : B=true)
    (hv : (if C then (1:Int) else 0) + (if B then 0 else 1)=1) :
    C=true := by
  cases C <;> simp_all

#print axioms list_prod_ge_power
#print axioms congruent_count_ge
#print axioms count_one_of_bound
#print axioms power_forces_one_factor
#print axioms long_list_has_small_factor
#print axioms false_count_gate_factor_in_band
#print axioms singleton_factor_value
#print axioms all_factor_residues_prod
#print axioms cyclic_forcing_via_count
#print axioms narrow_band_selector_value
#print axioms narrow_band_selector_composite
end ATG.FiniteFactorCountGate
