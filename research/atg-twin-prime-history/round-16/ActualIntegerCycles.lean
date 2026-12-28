import TwinSquareParity

/-! Literal integer cycles of the eligible-neighbour map. Unlike the
    previous square/parity readout this retains every multiplicity.
    The noncomputable map is defined by the unique prime-list product;
    no factor-finding procedure or analytic distribution input is used. -/
namespace ATG.ActualIntegerCycles

open ATG.Envelope ATG.FiveGate ATG.TwinSquareParity

/-- The exact multiset fixed-point statement; no squarefree hypothesis. -/
theorem image_twice_fixed_iff {F V T} (r : ChildRule F V T)
    (xs : List Nat) (hv : ∀p∈xs,V p) :
    (image F (image F xs)).Perm xs ↔ ∀p∈xs,T p := by
  classical
  constructor
  · intro he p hp
    by_cases hnp : T p
    · exact hnp
    · exfalso
      obtain ⟨m,hm,hnm,hmax⟩ := maximal_nonterminal T xs ⟨p,hp,hnp⟩
      have hn : m ∉ image F (image F xs) := by
        intro hx
        obtain ⟨u,hu,hmu⟩ := List.mem_flatMap.mp hx
        obtain ⟨q,hq,huq⟩ := List.mem_flatMap.mp hu
        have hl : T q ∨ q≤m := by
          by_cases htq : T q
          · exact Or.inl htq
          · exact Or.inr (hmax q hq htq)
        exact nonterminal_not_reached r (hv q hq) hnm hl
          (List.mem_flatMap.mpr ⟨u,huq,hmu⟩)
      exact hn ((he.mem_iff).mpr hm)
  · intro h
    rw [image_twice_terminals r xs (fun p hp => ⟨hv p hp,h p hp⟩)]

/-- A rule for the integer neighbour map F itself, without the identity
    summand in the prime-exponent map Gamma. -/
structure NeighborRule (N : Nat → Nat) : Prop where
  one : N 1=1
  mul : ∀ {a b}, UnitSix a → UnitSix b → N (a*b)=N a*N b
  prime_value : ∀ {q}, ValidPrime q → N q=eligible q

/-- The canonical integer neighbour map defined by the paper's prime rule. -/
noncomputable def trueNeighbor (n : Nat) : Nat :=
    ((chosenPrimes n).map eligible).prod

theorem trueNeighbor_rule : NeighborRule trueNeighbor := by
  constructor
  · have h := chosenPrimes_data (n:=1) one_unit
    have he : chosenPrimes 1=[] := by
      by_cases hh : chosenPrimes 1=[]
      · exact hh
      · have hge := nonempty_prod_ge h.2 hh
        rw [h.1] at hge
        omega
    simp [trueNeighbor,he]
  · intro a b ha hb
    have hA := chosenPrimes_data ha
    have hB := chosenPrimes_data hb
    have hAB := chosenPrimes_data (unit_mul ha hb)
    have eq : (chosenPrimes (a*b)).prod=(chosenPrimes a++chosenPrimes b).prod := by
      rw [hAB.1,List.prod_append,hA.1,hB.1]
    have perm := prime_list_perm _ _ hAB.2
      (fun q hq => by rcases List.mem_append.mp hq with hq|hq <;> first | exact hA.2 q hq | exact hB.2 q hq) eq
    simpa [trueNeighbor,List.map_append,List.prod_append] using
      perm_prod_nat (List.Perm.map eligible perm)
  · intro q hp
    have h := chosenPrimes_data hp.2
    have eq := prime_product_singleton h.2 (h.1.symm ▸ hp.1)
    rw [h.1] at eq
    simp [trueNeighbor,eq]

/-- Actual integer F evaluated on any supplied valid prime list. -/
theorem image_prod {N F} (r : NeighborRule N) (d : PrimeChildData F)
    (xs : List Nat) (h : ∀q∈xs,ValidPrime q) :
    (image F xs).prod=N xs.prod := by
  induction xs with
  | nil => exact r.one.symm
  | cons q qs ih =>
    have hq := h q (by simp)
    have hs : ∀x∈qs,ValidPrime x := fun x hx => h x (by simp [hx])
    simp only [image,List.flatMap_cons,List.prod_append,List.prod_cons] at ih ⊢
    rw [d.prod_eq hq,ih hs,r.mul hq.2 (list_unit (fun x hx => (hs x hx).2)),r.prime_value hq]

theorem image_valid {F} (d : PrimeChildData F) {xs : List Nat}
    (h : ∀q∈xs,ValidPrime q) : ∀q∈image F xs,ValidPrime q := by
  intro q hq
  obtain ⟨p,hp,hqp⟩ := List.mem_flatMap.mp hq
  exact d.valid_child (h p hp) q hqp

theorem image_twice_prod {N F} (r : NeighborRule N) (d : PrimeChildData F)
    (xs : List Nat) (h : ∀q∈xs,ValidPrime q) :
    (image F (image F xs)).prod=N (N xs.prod) := by
  rw [image_prod r d _ (image_valid d h),image_prod r d xs h]

theorem neighbor_spec_unique {N1 N2 : Nat → Nat}
    (r1 : NeighborRule N1) (r2 : NeighborRule N2)
    {n : Nat} (hu : UnitSix n) : N1 n=N2 n := by
  obtain ⟨xs,hx,hv⟩ := prime_list_exists n hu
  rw [←hx,←image_prod r1 trueChildren_data xs hv,←image_prod r2 trueChildren_data xs hv]

theorem neighbor_unit {N} (r : NeighborRule N) {n : Nat}
    (hu : UnitSix n) : UnitSix (N n) := by
  have h := chosenPrimes_data hu
  rw [←h.1,←image_prod r trueChildren_data _ h.2]
  exact list_unit (fun q hq => (image_valid trueChildren_data h.2 q hq).2)

/-- Exact integer equality, and not equality modulo two. -/
theorem actual_integer_fixed_iff {N F} (r : NeighborRule N) (d : PrimeChildData F)
    (xs : List Nat) (h : ∀q∈xs,ValidPrime q) :
    N (N xs.prod)=xs.prod ↔ ∀q∈xs,TwinTerminal q := by
  rw [←image_twice_prod r d xs h]
  refine Iff.trans ?_ (image_twice_fixed_iff (actual_child_rule d) xs h)
  exact ⟨fun he => prime_list_perm _ _ (image_valid d (image_valid d h)) h he,
    perm_prod_nat⟩

/-- Every occurrence of every prime must be a genuine twin endpoint. -/
theorem true_neighbor_fixed_iff {n : Nat} (hu : UnitSix n) :
    trueNeighbor (trueNeighbor n)=n ↔
    ∀q∈chosenPrimes n,TwinTerminal q := by
  have h := chosenPrimes_data hu
  simpa only [h.1] using actual_integer_fixed_iff trueNeighbor_rule
    trueChildren_data (chosenPrimes n) h.2

/-- Equivalent choice-free version in terms of ALL true prime divisors. -/
theorem true_neighbor_fixed_divisors {n : Nat} (hu : UnitSix n) :
    trueNeighbor (trueNeighbor n)=n ↔
    ∀q : Nat, IsPrime q → q∣n → TwinTerminal q := by
  rw [true_neighbor_fixed_iff hu]
  have h := chosenPrimes_data hu
  constructor
  · intro ht q hq hd
    have hm := prime_dvd_list hq (chosenPrimes n) h.2 (h.1.symm ▸ hd)
    exact ht q hm
  · intro ht q hq
    have hd : q∣n := ⟨((chosenPrimes n).erase q).prod,
      h.1.symm.trans (prod_erase_factor hq)⟩
    exact ht q (h.2 q hq).1 hd

theorem neighbor_prime_selector {q : Nat} (hq : ValidPrime q) :
    trueNeighbor (trueNeighbor q)=q ↔ TwinTerminal q := by
  have h := actual_integer_fixed_iff trueNeighbor_rule trueChildren_data [q]
    (by intro p hp; have e : p=q := List.mem_singleton.mp hp; subst p; exact hq)
  simpa using h

/-- The map Gamma used in earlier local-place gates is n*F(n)
    on the same exact domain. -/
theorem gamma_eq_mul_neighbor {n : Nat} (hu : UnitSix n) :
    trueGamma n=n*trueNeighbor n := by
  have h := chosenPrimes_data hu
  -- The direct prime-list product proof below retains every occurrence.
  have aux : ∀xs : List Nat,
      (xs.map (fun q => q*eligible q)).prod=xs.prod*(xs.map eligible).prod := by
    intro xs
    induction xs with
    | nil => rfl
    | cons q qs ih =>
      simp only [List.map_cons,List.prod_cons,ih]
      ac_rfl
  unfold trueGamma trueNeighbor
  rw [aux,h.1]

/-- Joint fixed points of both adjacent integers. This is the exact finite
    input for the paper's S-unit reduction, NOT its finiteness theorem. -/
theorem adjacent_fixed_iff {n : Nat} (hn : n%6=5) :
    (trueNeighbor (trueNeighbor n)=n ∧
      trueNeighbor (trueNeighbor (n+2))=n+2) ↔
    ∀q : Nat, IsPrime q → (q∣n ∨ q∣n+2) → TwinTerminal q := by
  have hu : UnitSix n := Or.inr hn
  have hv : UnitSix (n+2) := Or.inl (by omega)
  rw [true_neighbor_fixed_divisors hu,true_neighbor_fixed_divisors hv]
  constructor
  · intro h q hq hd
    rcases hd with hd|hd
    · exact h.1 q hq hd
    · exact h.2 q hq hd
  · intro h
    exact ⟨fun q hq hd => h q hq (Or.inl hd),
      fun q hq hd => h q hq (Or.inr hd)⟩

/-- Actual cross-cycle is stronger; it implies both exact fixed points. -/
theorem adjacent_cross_cycle_support {n : Nat} (hn : n%6=5)
    (h : trueNeighbor n=n+2 ∧ trueNeighbor (n+2)=n) :
    ∀q : Nat, IsPrime q → (q∣n ∨ q∣n+2) → TwinTerminal q := by
  apply (adjacent_fixed_iff hn).mp
  constructor
  · rw [h.1,h.2]
  · rw [h.2,h.1]

/-- Exact physical multiplicity transport under the first cross-cycle
    equality, even if either input contains repeated prime occurrences. -/
theorem adjacent_cross_cycle_transport {n : Nat} (hn : n%6=5)
    (h : trueNeighbor n=n+2) :
    (image trueChildren (chosenPrimes n)).Perm (chosenPrimes (n+2)) := by
  have hu : UnitSix n := Or.inr hn
  have hv : UnitSix (n+2) := Or.inl (by omega)
  have a := chosenPrimes_data hu
  have b := chosenPrimes_data hv
  apply prime_list_perm _ _ (image_valid trueChildren_data a.2) b.2
  rw [image_prod trueNeighbor_rule trueChildren_data _ a.2,a.1,b.1,h]

/-- Consecutive unit-six gap-two integers are coprime: a single true
    endpoint cannot occur in both lists. -/
theorem adjacent_coprime {n : Nat} (hn : n%6=5) :
    n.Coprime (n+2) := by
  change n.gcd (n+2)=1
  have hd := Nat.gcd_dvd_left n (n+2)
  have he := Nat.gcd_dvd_right n (n+2)
  have h2 := Nat.dvd_sub he hd
  have h2' : n.gcd (n+2)∣2 := by simpa using h2
  have hp2 : IsPrime 2 := by
    constructor
    · decide
    · intro a b ha hb eq
      have hm := Nat.mul_le_mul_left a hb
      omega
  rcases prime_divisor_eq_one_or_self hp2 h2' with h|h
  · exact h
  · rw [h] at hd
    have hm := Nat.mod_eq_zero_of_dvd hd
    omega

/-- The terminal child lists are literally singleton partners. -/
theorem trueChildren_terminal {q : Nat} (hq : ValidPrime q)
    (ht : TwinTerminal q) : trueChildren q=[eligible q] := by
  have he := trueChildren_data.prod_eq hq
  have h := prime_product_singleton (trueChildren_data.valid_child hq) (he.symm ▸ ht)
  rw [he] at h
  exact h

theorem terminal_count_transport (xs : List Nat)
    (h : ∀q∈xs,ValidPrime q ∧ TwinTerminal q)
    {p : Nat} (hp : ValidPrime p) :
    (image trueChildren xs).count (eligible p)=xs.count p := by
  induction xs with
  | nil => rfl
  | cons q qs ih =>
    have hq := h q (by simp)
    have hs := ih (fun x hx => h x (by simp [hx]))
    change (trueChildren q ++ image trueChildren qs).count (eligible p) =
      (q::qs).count p
    rw [trueChildren_terminal hq.1 hq.2,List.count_append,hs]
    by_cases e : p=q
    · subst q
      simp
      omega
    · have en : eligible p≠eligible q := by
        intro he
        apply e
        have h1 := eligible_involutive (valid_prime_ge hp) hp.2
        have h2 := eligible_involutive (valid_prime_ge hq.1) hq.1.2
        rw [he,h2] at h1
        exact h1.symm
      rw [List.count_cons_of_ne (Ne.symm e),List.count_cons_of_ne (Ne.symm en)]
      simp

/-- Both signs of every terminal's prime multiplicity move together
    across the physical cross-cycle, with no parity reduction. -/
theorem adjacent_cross_cycle_exponents {n : Nat} (hn : n%6=5)
    (h : trueNeighbor n=n+2 ∧ trueNeighbor (n+2)=n)
    {p : Nat} (hp : ValidPrime p) :
    (chosenPrimes (n+2)).count (eligible p)=(chosenPrimes n).count p := by
  have hu : UnitSix n := Or.inr hn
  have a := chosenPrimes_data hu
  have ht := (true_neighbor_fixed_iff hu).mp (by rw [h.1,h.2])
  rw [←(adjacent_cross_cycle_transport hn h.1).count_eq]
  exact terminal_count_transport _ (fun q hq => ⟨a.2 q hq,ht q hq⟩) hp

/-- Any shared label would divide both actual adjacent integers, contrary
    to their coprimality. Thus each whole-pair multiplicity is assigned
    to only one orientation at the source of a cross-cycle. -/
theorem adjacent_disjoint_labels {n q : Nat} (hn : n%6=5)
    (hq : q∈chosenPrimes n) : q∉chosenPrimes (n+2) := by
  intro hq'
  have hu : UnitSix n := Or.inr hn
  have hv : UnitSix (n+2) := Or.inl (by omega)
  have a := chosenPrimes_data hu
  have b := chosenPrimes_data hv
  have d1 : q∣n := ⟨((chosenPrimes n).erase q).prod,
    a.1.symm.trans (prod_erase_factor hq)⟩
  have d2 : q∣n+2 := ⟨((chosenPrimes (n+2)).erase q).prod,
    b.1.symm.trans (prod_erase_factor hq')⟩
  have dg := Nat.dvd_gcd d1 d2
  have e := adjacent_coprime hn
  change n.gcd (n+2)=1 at e
  rw [e] at dg
  have h1 := Nat.dvd_one.mp dg
  have hq5 := valid_prime_ge (a.2 q hq)
  omega

/-- Source orientations of a twin pair cannot both occur in a physical
    cross-cycle. Any positive exponent of one forces the partner source
    exponent to be zero. -/
theorem cross_cycle_one_orientation {n p : Nat} (hn : n%6=5)
    (h : trueNeighbor n=n+2 ∧ trueNeighbor (n+2)=n)
    (hp : p∈chosenPrimes n) : eligible p∉chosenPrimes n := by
  intro hep
  have a := chosenPrimes_data (Or.inr hn : UnitSix n)
  have hpos := List.count_pos_iff.mpr hp
  have he := adjacent_cross_cycle_exponents hn h (a.2 p hp)
  have hpos' : 0 < (chosenPrimes (n+2)).count (eligible p) := by omega
  exact adjacent_disjoint_labels hn hep (List.count_pos_iff.mp hpos')

#print axioms image_twice_fixed_iff
#print axioms trueNeighbor_rule
#print axioms image_prod
#print axioms image_twice_prod
#print axioms neighbor_spec_unique
#print axioms neighbor_unit
#print axioms actual_integer_fixed_iff
#print axioms true_neighbor_fixed_iff
#print axioms true_neighbor_fixed_divisors
#print axioms neighbor_prime_selector
#print axioms gamma_eq_mul_neighbor
#print axioms adjacent_fixed_iff
#print axioms adjacent_cross_cycle_support
#print axioms adjacent_cross_cycle_transport
#print axioms adjacent_coprime
#print axioms trueChildren_terminal
#print axioms terminal_count_transport
#print axioms adjacent_cross_cycle_exponents
#print axioms adjacent_disjoint_labels
#print axioms cross_cycle_one_orientation
end ATG.ActualIntegerCycles
