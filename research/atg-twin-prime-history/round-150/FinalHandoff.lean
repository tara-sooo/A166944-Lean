import Std

namespace R150

/-- All signed terms use the same integer scale, e.g. a factor 10000.
    `pp` is already on that scale. The identity is assumed once-counted. -/
theorem once_counted_ledger (M e gap total low high pp : Int)
    (partition : total = pp + low + high)
    (hTotal : 10000*M-e ≤ total)
    (hLow : low ≤ -9016*M+e)
    (hHigh : high ≤ 19016*M-gap+e) :
    gap-3*e ≤ pp := by
  omega

/-- If the pp entry is specifically 10000 times an integer-valued count,
    this specialization retains the scale rather than silently canceling it. -/
theorem scaled_pp_lower (M e gap total low high ppCount : Int)
    (partition : total = 10000*ppCount + low + high)
    (hTotal : 10000*M-e ≤ total)
    (hLow : low ≤ -9016*M+e)
    (hHigh : high ≤ 19016*M-gap+e) :
    gap-3*e ≤ 10000*ppCount := by
  exact once_counted_ledger M e gap total low high (10000*ppCount)
    partition hTotal hLow hHigh

theorem scaled_pp_positive (M e gap total low high ppCount : Int)
    (partition : total = 10000*ppCount + low + high)
    (hTotal : 10000*M-e ≤ total)
    (hLow : low ≤ -9016*M+e)
    (hHigh : high ≤ 19016*M-gap+e)
    (hGap : 3*e < gap) : 0 < ppCount := by
  have hp := scaled_pp_lower M e gap total low high ppCount partition hTotal hLow hHigh
  omega

/-- Eventually, on the same once-counted observable and scale. -/
def eventualLower (v : Nat → Int) (c : Int) : Prop :=
  ∃ N : Nat, ∀ n : Nat, N ≤ n → c ≤ v n

/-- A strict upper along arbitrarily far indices of that same observable. -/
def farStrictUpper (v : Nat → Int) (c : Int) : Prop :=
  ∀ N : Nat, ∃ n : Nat, N ≤ n ∧ v n < c

theorem separated_bounds_impossible (v : Nat → Int) (c : Int)
    (hl : eventualLower v c) (hu : farStrictUpper v c) : False := by
  obtain ⟨N,hN⟩ := hl
  obtain ⟨n,hn,hlt⟩ := hu N
  exact Int.not_lt_of_ge (hN n hn) hlt

/-- Logical handoff only. C and I are arbitrary propositions. The two
    implications are UNPROVED analytic/dynamical inputs in the application;
    they are explicit hypotheses, not established here. -/
theorem disjunction_from_separation (C I : Prop) (v : Nat → Int) (c : Int)
    (lower_of_notC : ¬C → eventualLower v c)
    (upper_of_notI : ¬I → farStrictUpper v c) : C ∨ I := by
  classical
  by_cases hc : C
  · exact Or.inl hc
  · by_cases hi : I
    · exact Or.inr hi
    · exact False.elim (separated_bounds_impossible v c (lower_of_notC hc) (upper_of_notI hi))

/-- Quantifier-sensitive handoff: the common observable and threshold may
    be chosen after both hypotheses are supplied (e.g. a finite palette and
    a bad seed). The existential contradictory bounds are UNPROVED analytic
    inputs, not a result supplied by this logical lemma. -/
theorem disjunction_from_jointly_chosen_separation (C I : Prop)
    (joint : ¬C → ¬I → ∃ (v : Nat → Int) (c : Int),
      eventualLower v c ∧ farStrictUpper v c) : C ∨ I := by
  classical
  by_cases hc : C
  · exact Or.inl hc
  · by_cases hi : I
    · exact Or.inr hi
    · obtain ⟨v,c,hl,hu⟩ := joint hc hi
      exact False.elim (separated_bounds_impossible v c hl hu)

/-- Natural-valued indicator of a nonempty set of marker occurrences. -/
def present (k : Nat) : Nat := if k=0 then 0 else 1

/-- The overcount above a single hit is bounded by the number of unordered
    pairs of marker occurrences. The k=0 and k=1 cases are included. -/
theorem marker_debit (k : Nat) : k-present k ≤ k*(k-1)/2 := by
  by_cases hk : k < 2
  · have h : k=0 ∨ k=1 := by omega
    rcases h with rfl | rfl <;> decide
  · have hk' : 2≤k := by omega
    have hn : k≠0 := by omega
    simp only [present, hn, if_false]
    have hmul := Nat.mul_le_mul_right (k-1) hk'
    omega

#print axioms once_counted_ledger
#print axioms scaled_pp_lower
#print axioms scaled_pp_positive
#print axioms eventualLower
#print axioms farStrictUpper
#print axioms separated_bounds_impossible
#print axioms disjunction_from_separation
#print axioms disjunction_from_jointly_chosen_separation
#print axioms present
#print axioms marker_debit

end R150
