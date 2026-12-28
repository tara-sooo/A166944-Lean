import ActualIntegerCycles

/-! The fixed modulus 36 quotient of the exact gap-two neighbour map.
    Finite table checks are kernel-reduced over Fin 36. No claim about
    prime distribution or the supply of terminal pairs is made. -/
namespace ATG.ResidueCycle36

open ATG.Envelope ATG.FiveGate ATG.TwinSquareParity ATG.ActualIntegerCycles

/-- (Z/36Z)^* / {±1}, written additively via the class of 5. -/
def phaseResid (r : Nat) : Nat :=
  match r with
  | 1 | 35 => 0
  | 5 | 31 => 1
  | 25 | 11 => 2
  | 17 | 19 => 3
  | 13 | 23 => 4
  | 29 | 7 => 5
  | _ => 0

def phase36 (n : Nat) : Nat := phaseResid (n%36)

def invResid (r : Nat) : Nat :=
  match r with
  | 1 => 1
  | 5 => 29
  | 7 => 31
  | 11 => 23
  | 13 => 25
  | 17 => 17
  | 19 => 19
  | 23 => 11
  | 25 => 13
  | 29 => 5
  | 31 => 7
  | 35 => 35
  | _ => 0

def inv36 (n : Nat) : Nat := invResid (n%36)

theorem unit_mod36 {n : Nat} (h : UnitSix n) : UnitSix (n%36) := by
  unfold UnitSix at *
  rw [Nat.mod_mod_of_dvd n (by decide : 6∣36)]
  exact h

theorem table_phase_range : ∀a : Fin 36, phaseResid a.val < 6 := by decide

theorem phase36_range (n : Nat) : phase36 n < 6 :=
  table_phase_range ⟨n%36,Nat.mod_lt _ (by decide)⟩

theorem table_phase_mul :
    ∀ a b : Fin 36, UnitSix a.val → UnitSix b.val →
      phaseResid ((a.val*b.val)%36)=(phaseResid a.val+phaseResid b.val)%6 := by
  unfold UnitSix
  decide

theorem phase36_mul {a b : Nat} (ha : UnitSix a) (hb : UnitSix b) :
    phase36 (a*b)=(phase36 a+phase36 b)%6 := by
  unfold phase36
  rw [Nat.mul_mod]
  exact table_phase_mul ⟨a%36,Nat.mod_lt _ (by decide)⟩
    ⟨b%36,Nat.mod_lt _ (by decide)⟩ (unit_mod36 ha) (unit_mod36 hb)

theorem table_phase_complete :
    ∀ a b : Fin 36, UnitSix a.val → UnitSix b.val →
      (phaseResid a.val=phaseResid b.val ↔ a.val=b.val ∨ a.val+b.val=36) := by
  unfold UnitSix
  decide

/-- Equality of phases is exactly equality up to sign, on units only. -/
theorem phase36_complete {a b : Nat} (ha : UnitSix a) (hb : UnitSix b) :
    phase36 a=phase36 b ↔ a%36=b%36 ∨ a%36+b%36=36 := by
  exact table_phase_complete ⟨a%36,Nat.mod_lt _ (by decide)⟩
    ⟨b%36,Nat.mod_lt _ (by decide)⟩ (unit_mod36 ha) (unit_mod36 hb)

theorem table_inverse_positive :
    ∀ a b : Fin 36, UnitSix a.val → UnitSix b.val →
      (a.val*b.val)%36=1 → b.val=invResid a.val := by
  unfold UnitSix
  decide

theorem table_inverse_negative :
    ∀ a b : Fin 36, UnitSix a.val → UnitSix b.val →
      (a.val*b.val)%36=35 → b.val=36-invResid a.val := by
  unfold UnitSix
  decide

theorem table_inverse_value :
    ∀ a : Fin 36, UnitSix a.val → (a.val*invResid a.val)%36=1 := by
  unfold UnitSix
  decide

theorem inverse_value {n : Nat} (h : UnitSix n) :
    (n*inv36 n)%36=1 := by
  have h0 := table_inverse_value ⟨n%36,Nat.mod_lt _ (by decide)⟩ (unit_mod36 h)
  unfold inv36
  rw [Nat.mul_mod]
  change ((n%36)*invResid (n%36))%36=1 at h0
  rw [Nat.mul_mod] at h0
  simpa only [Nat.mod_mod] using h0

/-- All six residues are obtained by powers of the same generator 5. -/
theorem six_residues : ∀ a : Fin 6, phase36 (5^a.val)=a.val := by decide

theorem phase36_one : phase36 1=0 := rfl

theorem consecutive_product_square (a : Nat) :
    a*(a+2)+1=(a+1)*(a+1) := by
  simp only [Nat.mul_add,Nat.add_mul,Nat.mul_one,Nat.one_mul]
  omega

/-- The signed eligible pair has center a multiple of six. -/
theorem eligible_square {q : Nat} (hq : 5≤q) (hu : UnitSix q) :
    ∃j : Nat, q*eligible q+1=(6*j)*(6*j) := by
  unfold eligible
  split
  · rename_i he
    let a := q-2
    have h1 : a+2=q := by dsimp [a]; omega
    have h2 : a+1=6*(q/6) := by
      dsimp [a]
      omega
    refine ⟨q/6,?_⟩
    change q*a+1=_
    rw [←h1,Nat.mul_comm (a+2) a,consecutive_product_square,h2,h1]
  · rename_i he
    have hm : q%6=5 := hu.resolve_left he
    have h1 : q+1=6*(q/6+1) := by omega
    exact ⟨q/6+1,(consecutive_product_square q).trans (by rw [h1])⟩

theorem eligible_product_mod36 {q : Nat} (hq : 5≤q) (hu : UnitSix q) :
    (q*eligible q)%36=35 := by
  obtain ⟨j,hj⟩ := eligible_square hq hu
  have he : (6*j)*(6*j)=36*(j*j) := by
    change (6*j)*(6*j)=(6*6)*(j*j)
    ac_rfl
  rw [he] at hj
  omega

theorem phase36_eligible {q : Nat} (hq : 5≤q) (hu : UnitSix q) :
    phase36 (eligible q)=(6-phase36 q)%6 := by
  have h := phase36_mul hu (eligible_unit hq hu)
  have h0 : phase36 (q*eligible q)=0 := by
    unfold phase36
    rw [eligible_product_mod36 hq hu]
    rfl
  rw [h0] at h
  have h1 := phase36_range q
  have h2 := phase36_range (eligible q)
  omega

/-- Retain the full multiplicity parity, not merely the ambient group. -/
theorem list_neighbor_product_mod36 {N} (r : NeighborRule N)
    (xs : List Nat) (h : ∀q∈xs,ValidPrime q) :
    (xs.prod*N xs.prod)%36=(if xs.length%2=0 then 1 else 35) := by
  induction xs with
  | nil => simp [r.one]
  | cons q qs ih =>
    have hq := h q (by simp)
    have hs : ∀x∈qs,ValidPrime x := fun x hx => h x (by simp [hx])
    rw [List.prod_cons,r.mul hq.2 (list_unit (fun x hx => (hs x hx).2)),r.prime_value hq]
    have he : (q*qs.prod)*(eligible q*N qs.prod) =
        (q*eligible q)*(qs.prod*N qs.prod) := by ac_rfl
    rw [he,Nat.mul_mod,eligible_product_mod36 (valid_prime_ge hq) hq.2,ih hs]
    simp only [List.length_cons]
    by_cases hp : qs.length%2=0
    · have hp' : (qs.length+1)%2≠0 := by omega
      simp [hp,hp']
    · have hp' : (qs.length+1)%2=0 := by omega
      simp [hp,hp']

/-- Ω is the occurrence count of the actual arithmetic prime list. -/
noncomputable def Omega (n : Nat) : Nat := (chosenPrimes n).length

theorem neighbor_product_mod36 {N} (r : NeighborRule N)
    {n : Nat} (hu : UnitSix n) :
    (n*N n)%36=(if Omega n%2=0 then 1 else 35) := by
  have h := chosenPrimes_data hu
  have h' := list_neighbor_product_mod36 r (chosenPrimes n) h.2
  rw [h.1] at h'
  unfold Omega
  exact h'

theorem neighbor_mod36 {N} (r : NeighborRule N)
    {n : Nat} (hu : UnitSix n) :
    N n%36=(if Omega n%2=0 then inv36 n else 36-inv36 n) := by
  have h := neighbor_product_mod36 r hu
  have hn := neighbor_unit r hu
  rw [Nat.mul_mod] at h
  by_cases hp : Omega n%2=0
  · rw [if_pos hp] at h ⊢
    exact table_inverse_positive ⟨n%36,Nat.mod_lt _ (by decide)⟩
      ⟨N n%36,Nat.mod_lt _ (by decide)⟩ (unit_mod36 hu) (unit_mod36 hn) h
  · rw [if_neg hp] at h ⊢
    exact table_inverse_negative ⟨n%36,Nat.mod_lt _ (by decide)⟩
      ⟨N n%36,Nat.mod_lt _ (by decide)⟩ (unit_mod36 hu) (unit_mod36 hn) h

/-- F is inversion in the six-element quotient. -/
theorem phase36_neighbor {N} (r : NeighborRule N)
    {n : Nat} (hu : UnitSix n) :
    phase36 (N n)=(6-phase36 n)%6 := by
  have h := phase36_mul hu (neighbor_unit r hu)
  have h0 : phase36 (n*N n)=0 := by
    unfold phase36
    rw [neighbor_product_mod36 r hu]
    by_cases hp : Omega n%2=0 <;> simp [hp,phaseResid]
  rw [h0] at h
  have h1 := phase36_range n
  have h2 := phase36_range (N n)
  omega

theorem phase36_neighbor_twice {N} (r : NeighborRule N)
    {n : Nat} (hu : UnitSix n) :
    phase36 (N (N n))=phase36 n := by
  rw [phase36_neighbor r (neighbor_unit r hu),phase36_neighbor r hu]
  have h := phase36_range n
  omega

/-- Exact up-to-sign congruence of every even return; no terminal hypothesis. -/
theorem neighbor_twice_mod36 {N} (r : NeighborRule N)
    {n : Nat} (hu : UnitSix n) :
    N (N n)%36=n%36 ∨ N (N n)%36+n%36=36 :=
  (phase36_complete (neighbor_unit r (neighbor_unit r hu)) hu).mp
    (phase36_neighbor_twice r hu)

theorem neighbor_iter_unit {N} (r : NeighborRule N)
    {n : Nat} (hu : UnitSix n) (k : Nat) :
    UnitSix (iter N k n) := by
  induction k with
  | zero => exact hu
  | succ k ih => exact neighbor_unit r ih

theorem phase36_even_iter {N} (r : NeighborRule N)
    {n : Nat} (hu : UnitSix n) (k : Nat) :
    phase36 (iter N (2*k) n)=phase36 n := by
  induction k with
  | zero => rfl
  | succ k ih =>
    have he : 2*(k+1)=2*k+2 := by omega
    rw [he]
    change phase36 (N (N (iter N (2*k) n)))=phase36 n
    rw [phase36_neighbor_twice r (neighbor_iter_unit r hu (2*k)),ih]

/-- Use the true LOWER endpoint's phase as the color weight.
    The upper endpoint is assigned exactly the negative of this phase.
    Without terminality it remains a residue identity, but is not then
    a terminal color. -/
def signedPhase (q : Nat) : Int :=
  if q%6=5 then Int.ofNat (phase36 q)
  else -(Int.ofNat (phase36 (eligible q)))

theorem signed_phase_mod {q : Nat} (hq : ValidPrime q) :
    signedPhase q%6=Int.ofNat (phase36 q) := by
  unfold signedPhase
  have hr := phase36_range q
  have he := phase36_eligible (valid_prime_ge hq) hq.2
  simp only [Int.ofNat_eq_natCast]
  split
  · omega
  · omega

theorem signed_phase_list (xs : List Nat) (h : ∀q∈xs,ValidPrime q) :
    Int.ofNat (phase36 xs.prod)=((xs.map signedPhase).sum)%6 := by
  induction xs with
  | nil => rfl
  | cons q qs ih =>
    have hq := h q (by simp)
    have hs := ih (fun x hx => h x (by simp [hx]))
    have hu : UnitSix qs.prod := list_unit (fun x hx => (h x (by simp [hx])).2)
    simp only [List.prod_cons,List.map_cons,List.sum_cons]
    rw [phase36_mul hq.2 hu]
    have ht := signed_phase_mod hq
    simp only [Int.ofNat_eq_natCast] at hs ht ⊢
    omega

/-- Once an actual even-step frontier contains only true terminal
    labels, its lower-minus-upper color sum gives the original phase. -/
theorem terminal_even_frontier_phase {n : Nat} (hu : UnitSix n) (k : Nat)
    (hterm : ∀q∈chosenPrimes (iter trueNeighbor (2*k) n),TwinTerminal q) :
    Int.ofNat (phase36 n)=
      (((chosenPrimes (iter trueNeighbor (2*k) n)).map signedPhase).sum)%6 ∧
      ∀q∈chosenPrimes (iter trueNeighbor (2*k) n),ValidPrime q ∧ TwinTerminal q := by
  have h := chosenPrimes_data (neighbor_iter_unit trueNeighbor_rule hu (2*k))
  refine ⟨?_,fun q hq => ⟨h.2 q hq,hterm q hq⟩⟩
  have hp := signed_phase_list _ h.2
  rw [h.1,phase36_even_iter trueNeighbor_rule hu k] at hp
  exact hp

#print axioms phase36_mul
#print axioms phase36_complete
#print axioms inverse_value
#print axioms six_residues
#print axioms eligible_square
#print axioms eligible_product_mod36
#print axioms phase36_eligible
#print axioms list_neighbor_product_mod36
#print axioms neighbor_product_mod36
#print axioms neighbor_mod36
#print axioms phase36_neighbor
#print axioms phase36_neighbor_twice
#print axioms neighbor_twice_mod36
#print axioms phase36_even_iter
#print axioms signed_phase_mod
#print axioms signed_phase_list
#print axioms terminal_even_frontier_phase
end ATG.ResidueCycle36
