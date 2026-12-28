import ResidueCycle36

/-! The stronger 12-element signed quotient modulo 72. The residue
    map J(a)=2e(a)-a retains both endpoint orientations. -/
namespace ATG.ResidueCycle72

open ATG.Envelope ATG.FiveGate ATG.TwinSquareParity ATG.ActualIntegerCycles
open ATG.ResidueCycle36

def jResid (a : Nat) : Nat :=
  if a%6=1 then (74-a)%72 else (142-a)%72

def j72 (n : Nat) : Nat := jResid (n%72)

def classResid (a : Nat) : Nat := min a (72-a)

def class72 (n : Nat) : Nat := classResid (n%72)

def twelveReps : List Nat := [1,5,7,11,13,17,19,23,25,29,31,35]

theorem unit_mod72 {n : Nat} (h : UnitSix n) : UnitSix (n%72) := by
  unfold UnitSix at *
  rw [Nat.mod_mod_of_dvd n (by decide : 6∣72)]
  exact h

theorem jResid_range (a : Nat) : jResid a<72 := by
  unfold jResid
  split <;> exact Nat.mod_lt _ (by decide)

theorem j72_range (n : Nat) : j72 n<72 := jResid_range _

theorem table_j_mul : ∀ a b : Fin 72, UnitSix a.val → UnitSix b.val →
    jResid ((a.val*b.val)%72)=(jResid a.val*jResid b.val)%72 := by
  unfold UnitSix
  decide

/-- J is literally multiplicative in the group of units modulo 72. -/
theorem j72_mul {a b : Nat} (ha : UnitSix a) (hb : UnitSix b) :
    j72 (a*b)=(j72 a*j72 b)%72 := by
  unfold j72
  rw [Nat.mul_mod]
  exact table_j_mul ⟨a%72,Nat.mod_lt _ (by decide)⟩
    ⟨b%72,Nat.mod_lt _ (by decide)⟩ (unit_mod72 ha) (unit_mod72 hb)

theorem table_j_unit : ∀ a : Fin 72, UnitSix a.val → UnitSix (jResid a.val) := by
  unfold UnitSix
  decide

theorem j72_unit {a : Nat} (ha : UnitSix a) : UnitSix (j72 a) :=
  table_j_unit ⟨a%72,Nat.mod_lt _ (by decide)⟩ (unit_mod72 ha)

theorem table_j_invol : ∀ a : Fin 72, UnitSix a.val →
    jResid (jResid a.val)=a.val := by
  unfold UnitSix
  decide

theorem j72_involutive {a : Nat} (ha : UnitSix a) : j72 (j72 a)=a%72 := by
  unfold j72
  rw [Nat.mod_eq_of_lt (jResid_range (a%72))]
  exact table_j_invol ⟨a%72,Nat.mod_lt _ (by decide)⟩ (unit_mod72 ha)

theorem table_j_odd : ∀ a : Fin 72, UnitSix a.val →
    jResid (72-a.val)=72-jResid a.val := by
  unfold UnitSix
  decide

theorem table_negative_product : ∀ a b : Fin 72, UnitSix a.val → UnitSix b.val →
    ((72-a.val)*b.val)%72=72-(a.val*b.val)%72 := by
  unfold UnitSix
  decide

theorem table_double_negative_product : ∀ a b : Fin 72,
    UnitSix a.val → UnitSix b.val →
    ((72-a.val)*(72-b.val))%72=(a.val*b.val)%72 := by
  unfold UnitSix
  decide

/-- The true signed gap-two value differs from J only by minus one. -/
theorem eligible_j72 {q : Nat} (hq : 5≤q) (hu : UnitSix q) :
    eligible q%72=72-j72 q := by
  unfold j72 jResid
  rw [Nat.mod_mod_of_dvd q (by decide : 6∣72)]
  unfold eligible
  unfold UnitSix at hu
  split
  · omega
  · rename_i h
    have h5 : q%6=5 := hu.resolve_left h
    rw [Nat.add_mod]
    omega

/-- Exact signed residue for F on all supplied valid prime factors. -/
theorem list_neighbor_j72 {N} (r : NeighborRule N)
    (xs : List Nat) (h : ∀q∈xs,ValidPrime q) :
    N xs.prod%72 =
      (if xs.length%2=0 then j72 xs.prod else 72-j72 xs.prod) := by
  induction xs with
  | nil =>
    rw [List.prod_nil,r.one]
    decide
  | cons q qs ih =>
    have hq := h q (by simp)
    have hs : ∀x∈qs,ValidPrime x := fun x hx => h x (by simp [hx])
    have hu := list_unit (fun x hx => (hs x hx).2)
    simp only [List.prod_cons,List.length_cons]
    rw [r.mul hq.2 hu,r.prime_value hq,Nat.mul_mod,eligible_j72 (valid_prime_ge hq) hq.2,
      ih hs,j72_mul hq.2 hu]
    have ha := j72_unit hq.2
    have hb := j72_unit hu
    let a : Fin 72 := ⟨j72 q,j72_range q⟩
    let b : Fin 72 := ⟨j72 qs.prod,j72_range _⟩
    by_cases hp : qs.length%2=0
    · have hp' : (qs.length+1)%2≠0 := by omega
      rw [if_pos hp,if_neg hp']
      exact table_negative_product a b ha hb
    · have hp' : (qs.length+1)%2=0 := by omega
      rw [if_neg hp,if_pos hp']
      exact table_double_negative_product a b ha hb

theorem neighbor_j72 {N} (r : NeighborRule N) {n : Nat} (hu : UnitSix n) :
    N n%72=(if Omega n%2=0 then j72 n else 72-j72 n) := by
  have h := chosenPrimes_data hu
  have h' := list_neighbor_j72 r (chosenPrimes n) h.2
  rw [h.1] at h'
  unfold Omega
  exact h'

theorem table_class_complete : ∀ a b : Fin 72, UnitSix a.val → UnitSix b.val →
    (classResid a.val=classResid b.val ↔ a.val=b.val ∨ a.val+b.val=72) := by
  unfold UnitSix
  decide

theorem class72_complete {a b : Nat} (ha : UnitSix a) (hb : UnitSix b) :
    class72 a=class72 b ↔ a%72=b%72 ∨ a%72+b%72=72 :=
  table_class_complete ⟨a%72,Nat.mod_lt _ (by decide)⟩
    ⟨b%72,Nat.mod_lt _ (by decide)⟩ (unit_mod72 ha) (unit_mod72 hb)

theorem table_class_range : ∀ a : Fin 72, UnitSix a.val →
    classResid a.val∈twelveReps := by
  unfold UnitSix
  decide

theorem class72_range {a : Nat} (ha : UnitSix a) :
    class72 a∈twelveReps :=
  table_class_range ⟨a%72,Nat.mod_lt _ (by decide)⟩ (unit_mod72 ha)

theorem twelve_representatives :
    twelveReps.length=12 ∧ twelveReps.Nodup ∧
    ∀a : Fin 72, a.val∈twelveReps → UnitSix a.val ∧ class72 a.val=a.val := by
  unfold UnitSix
  decide

theorem table_class_mul : ∀ a b : Fin 72, UnitSix a.val → UnitSix b.val →
    classResid ((a.val*b.val)%72) =
      classResid ((classResid a.val*classResid b.val)%72) := by
  unfold UnitSix
  decide

theorem class72_mul {a b : Nat} (ha : UnitSix a) (hb : UnitSix b) :
    class72 (a*b)=class72 (class72 a*class72 b) := by
  unfold class72
  rw [Nat.mul_mod a b 72]
  exact table_class_mul ⟨a%72,Nat.mod_lt _ (by decide)⟩
    ⟨b%72,Nat.mod_lt _ (by decide)⟩ (unit_mod72 ha) (unit_mod72 hb)

/-- F and J induce the same map on the signed quotient. -/
theorem neighbor_class72 {N} (r : NeighborRule N) {n : Nat} (hu : UnitSix n) :
    class72 (N n)=class72 (j72 n) := by
  apply (class72_complete (neighbor_unit r hu) (j72_unit hu)).mpr
  have h := neighbor_j72 r hu
  rw [Nat.mod_eq_of_lt (j72_range n)]
  by_cases hp : Omega n%2=0
  · exact Or.inl (by simpa only [if_pos hp] using h)
  · have h1 := j72_range n
    rw [if_neg hp] at h
    exact Or.inr (by omega)

/-- J is well-defined on the quotient: ± signs are transported. -/
theorem class72_j_congr {a b : Nat} (ha : UnitSix a) (hb : UnitSix b)
    (h : class72 a=class72 b) : class72 (j72 a)=class72 (j72 b) := by
  rcases (class72_complete ha hb).mp h with he|he
  · unfold j72
    rw [he]
  · apply (class72_complete (j72_unit ha) (j72_unit hb)).mpr
    rw [Nat.mod_eq_of_lt (j72_range a),Nat.mod_eq_of_lt (j72_range b)]
    right
    have hh := table_j_odd ⟨a%72,Nat.mod_lt _ (by decide)⟩ (unit_mod72 ha)
    change jResid (72-a%72)=72-jResid (a%72) at hh
    have r : 72-a%72=b%72 := by omega
    rw [r] at hh
    unfold j72
    have h1 := jResid_range (a%72)
    omega

/-- The claimed stronger even-return conservation, with no history
    hypotheses beyond the lawful F. -/
theorem neighbor_twice_class72 {N} (r : NeighborRule N)
    {n : Nat} (hu : UnitSix n) :
    class72 (N (N n))=class72 n := by
  rw [neighbor_class72 r (neighbor_unit r hu)]
  have h := class72_j_congr (neighbor_unit r hu) (j72_unit hu) (neighbor_class72 r hu)
  rw [h,j72_involutive hu]
  unfold class72
  rw [Nat.mod_mod]

theorem neighbor_twice_mod72 {N} (r : NeighborRule N)
    {n : Nat} (hu : UnitSix n) :
    N (N n)%72=n%72 ∨ N (N n)%72+n%72=72 :=
  (class72_complete (neighbor_unit r (neighbor_unit r hu)) hu).mp
    (neighbor_twice_class72 r hu)

theorem even_iter_class72 {N} (r : NeighborRule N) {n : Nat} (hu : UnitSix n)
    (k : Nat) : class72 (iter N (2*k) n)=class72 n := by
  induction k with
  | zero => rfl
  | succ k ih =>
    have he : 2*(k+1)=2*k+2 := by omega
    rw [he]
    change class72 (N (N (iter N (2*k) n)))=class72 n
    rw [neighbor_twice_class72 r (neighbor_iter_unit r hu (2*k)),ih]

/-- The two terminal orientations must be retained as separate residue
    factors: multiplication of their classes recovers the quotient. -/
theorem table_class_idempotent : ∀ a : Fin 72, UnitSix a.val →
    UnitSix (classResid a.val) ∧ classResid (classResid a.val)=classResid a.val := by
  unfold UnitSix
  decide

theorem class72_idempotent {a : Nat} (ha : UnitSix a) :
    UnitSix (class72 a) ∧ class72 (class72 a)=class72 a := by
  have h := table_class_idempotent ⟨a%72,Nat.mod_lt _ (by decide)⟩ (unit_mod72 ha)
  change UnitSix (classResid (a%72)) ∧
    classResid (classResid (a%72))=classResid (a%72) at h
  unfold class72
  have hr : classResid (a%72)<72 := by
    unfold classResid
    exact Nat.lt_of_le_of_lt (Nat.min_le_left _ _) (Nat.mod_lt _ (by decide))
  rw [Nat.mod_eq_of_lt hr]
  exact h

theorem class72_list (xs : List Nat) (h : ∀q∈xs,UnitSix q) :
    class72 xs.prod=class72 (xs.map class72).prod := by
  induction xs with
  | nil => rfl
  | cons q qs ih =>
    have hq := h q (by simp)
    have hs : ∀x∈qs,UnitSix x := fun x hx => h x (by simp [hx])
    have hs' : UnitSix (qs.map class72).prod := by
      apply list_unit
      intro x hx
      obtain ⟨p,hp,he⟩ := List.mem_map.mp hx
      rw [←he]
      exact (class72_idempotent (hs p hp)).1
    simp only [List.prod_cons,List.map_cons]
    rw [class72_mul hq (list_unit hs),class72_mul (class72_idempotent hq).1 hs',
      (class72_idempotent hq).2,ih hs]

theorem terminal_even_frontier_class72 {n : Nat} (hu : UnitSix n) (k : Nat)
    (hterm : ∀q∈chosenPrimes (iter trueNeighbor (2*k) n),TwinTerminal q) :
    class72 n=class72 (((chosenPrimes (iter trueNeighbor (2*k) n)).map class72).prod) ∧
      ∀q∈chosenPrimes (iter trueNeighbor (2*k) n),ValidPrime q ∧ TwinTerminal q := by
  have h := chosenPrimes_data (neighbor_iter_unit trueNeighbor_rule hu (2*k))
  refine ⟨?_,fun q hq => ⟨h.2 q hq,hterm q hq⟩⟩
  have he := class72_list _ (fun q hq => (h.2 q hq).2)
  rw [h.1,even_iter_class72 trueNeighbor_rule hu k] at he
  exact he

/-- A supplied small finite prime example only, not a prime search. -/
theorem prime_five : IsPrime 5 := by
  constructor
  · decide
  · intro a b ha hb h
    have h1 := Nat.mul_le_mul_left a hb
    have h2 := Nat.mul_le_mul_right b ha
    have ha2 : a=2 := by omega
    subst a
    omega

theorem prime_twenty_three : IsPrime 23 := by
  constructor
  · decide
  · intro a b ha hb h
    have h1 := Nat.mul_le_mul_left a hb
    have ha' : a≤11 := by omega
    have hcases : a=2 ∨ a=3 ∨ a=4 ∨ a=5 ∨ a=6 ∨ a=7 ∨ a=8 ∨ a=9 ∨ a=10 ∨ a=11 := by omega
    rcases hcases with e|e|e|e|e|e|e|e|e|e <;> subst a <;> omega

/-- The exact actual supplied row 23 → 5*5 → 7*7 distinguishes
    modulus 72 from every larger multiple of six. -/
theorem neighbor_twice_twenty_three {N} (r : NeighborRule N) :
    N (N 23)=49 := by
  have hp : ValidPrime 23 := ⟨prime_twenty_three,by unfold UnitSix; decide⟩
  have hf : ValidPrime 5 := ⟨prime_five,by unfold UnitSix; decide⟩
  rw [r.prime_value hp]
  change N (5*5)=49
  rw [r.mul hf.2 hf.2,r.prime_value hf]
  decide

/-- Among moduli divisible by 6, universal preservation up to sign on
    actual F² implies that the modulus divides 72. -/
theorem maximal_fixed_modulus {N M} (r : NeighborRule N)
    (h6 : 6∣M)
    (h : ∀n : Nat, UnitSix n →
      N (N n)%M=n%M ∨ N (N n)%M+n%M=M) :
    M∣72 := by
  have he := h 23 (by unfold UnitSix; decide)
  rw [neighbor_twice_twenty_three r] at he
  rcases he with he|he
  · have h49 := Nat.mod_mod_of_dvd 49 h6
    have h23 := Nat.mod_mod_of_dvd 23 h6
    rw [he,h23] at h49
    omega
  · have hd : (49+23)%M=0 := by
      rw [Nat.add_mod,he,Nat.mod_self]
    exact Nat.dvd_of_mod_eq_zero hd

#print axioms j72_mul
#print axioms j72_involutive
#print axioms eligible_j72
#print axioms list_neighbor_j72
#print axioms neighbor_j72
#print axioms class72_complete
#print axioms twelve_representatives
#print axioms class72_mul
#print axioms neighbor_class72
#print axioms class72_j_congr
#print axioms neighbor_twice_class72
#print axioms neighbor_twice_mod72
#print axioms even_iter_class72
#print axioms class72_list
#print axioms terminal_even_frontier_class72
#print axioms prime_twenty_three
#print axioms neighbor_twice_twenty_three
#print axioms maximal_fixed_modulus
end ATG.ResidueCycle72
