import Visits

/-! Check all R02 witnesses up to 128 before evaluating the signed gap. -/
namespace ATG.Window
open ATG.Envelope ATG.Visits

def visits (n : Nat) : Nat := if n = 23 ∨ n = 113 ∨ n = 115 then 1 else 0

private theorem factors {a b : Nat} (ua : UnitSix a) (ub : UnitSix b)
    (ha : 2 ≤ a) (hb : 2 ≤ b) (bd : a*b ≤ 130) :
    a ≤ 26 ∧ b ≤ 26 ∧ visits a + visits b = if a*b = 115 then 1 else 0 := by
  unfold UnitSix at ua ub
  have l : 5*a ≤ a*b := by
    simpa only [Nat.mul_comm 5 a] using Nat.mul_le_mul_left a (show 5 ≤ b by omega)
  have r := Nat.mul_le_mul_right b (show 5 ≤ a by omega)
  have one : a ≤ 11 ∨ b ≤ 11 := by
    by_cases e : a ≤ 11
    · exact Or.inl e
    by_cases f : b ≤ 11
    · exact Or.inr f
    have := Nat.mul_le_mul (show 12 ≤ a by omega) (show 12 ≤ b by omega)
    omega
  refine ⟨by omega,by omega,?_⟩
  unfold visits
  rcases one with e|e
  · have : a=5 ∨ a=7 ∨ a=11 := by omega
    rcases this with rfl|rfl|rfl <;> split <;> split <;> split <;> omega
  · have : b=5 ∨ b=7 ∨ b=11 := by omega
    rcases this with rfl|rfl|rfl <;> split <;> split <;> split <;> omega

private theorem notLow {k} (u : IsPrime (6*k+7)) :
    6*k+5 ≠ 23 ∧ 6*k+5 ≠ 113 := by
  constructor
  · intro e; exact u.2 5 5 (by decide) (by decide) (by omega)
  · intro e; exact u.2 5 23 (by decide) (by decide) (by omega)

theorem exactCalls {n V A} (r : Recorded n V A) (h : n ≤ 128) :
    V.count 23 = visits n := by
  induction r with
  | one => rfl
  | low k l u =>
    have := notLow u
    rw [List.count_cons]
    simp only [beq_iff_eq, List.count_nil, visits]
    split <;> split <;> omega
  | high k l u =>
    have ne : 6*k+7 ≠ 115 := fun e => u.2 5 23 (by decide) (by decide) (by omega)
    rw [List.count_cons]
    simp only [beq_iff_eq, List.count_nil, visits]
    split <;> split <;> omega
  | @product a b V W A B ca cb ia ib =>
    rw [List.count_append]
    have ua := history_unit (erase ca)
    have ub := history_unit (erase cb)
    by_cases e : a=1
    · subst a; rw [Nat.one_mul] at h ⊢; rw [ia (by decide), ib h]; exact Nat.zero_add _
    by_cases f : b=1
    · subst b; rw [Nat.mul_one] at h ⊢; rw [ia h, ib (by decide)]; rfl
    have ha : 2 ≤ a := by unfold UnitSix at ua; omega
    have hb : 2 ≤ b := by unfold UnitSix at ub; omega
    obtain ⟨l,r,z⟩ := factors ua ub ha hb (by omega)
    rw [ia (by omega), ib (by omega), z]
    have excl23 : a*b ≠ 23 := by
      unfold UnitSix at ua ub
      have := Nat.mul_le_mul (show 5 ≤ a by omega) (show 5 ≤ b by omega)
      omega
    have excl113 : a*b ≠ 113 := by
      have alt : a ≤ 11 ∨ b ≤ 11 := by
        by_cases c : a ≤ 11
        · exact Or.inl c
        by_cases d : b ≤ 11
        · exact Or.inr d
        have := Nat.mul_le_mul (show 12 ≤ a by omega) (show 12 ≤ b by omega)
        omega
      unfold UnitSix at ua ub
      have : a=5 ∨ a=7 ∨ a=11 ∨ b=5 ∨ b=7 ∨ b=11 := by omega
      rcases this with e|e|e|e|e|e <;> rw [e] <;> omega
    simp [visits,excl23,excl113]
  | splitLow hp ha hb eq ca cb ia ib | splitHigh hp ha hb eq ca cb ia ib =>
    obtain ⟨l,r,z⟩ := factors (history_unit (erase ca)) (history_unit (erase cb)) ha hb (by omega)
    rw [List.count_cons,List.count_append,ia (by omega),ib (by omega),z,eq]
    simp only [beq_iff_eq, visits]
    all_goals
      have ne : ∀ m, IsPrime m → m ≠ 115 :=
        fun _ hp e => hp.2 5 23 (by decide) (by decide) (by omega)
      have := ne _ hp
      split <;> split <;> split <;> omega

#print axioms exactCalls

def unitTest (n : Nat) : Bool := n % 6 == 1 || n % 6 == 5

def primeTest (n : Nat) : Bool :=
  unitTest n && (n == 5 || n == 7 || n == 11 || (n%5 != 0 && n%7 != 0 && n%11 != 0))

private theorem avoid {n a : Nat} (hp : IsPrime n) (lo : 2 ≤ a) (h : a < n) :
    n%a ≠ 0 := by
  intro he
  have id := Nat.div_add_mod n a
  have eq : a*(n/a)=n := by omega
  have hb : 2 ≤ n/a := by
    by_cases h1 : n/a ≤ 1
    · have := Nat.mul_le_mul_left a h1
      omega
    · omega
  exact hp.2 a _ lo hb eq

theorem sound {n} (lo : 5 ≤ n) (hi : n ≤ 130) :
    primeTest n = true ↔ IsPrime n := by
  simp only [primeTest,unitTest,Bool.and_eq_true,Bool.or_eq_true,beq_iff_eq,bne_iff_ne]
  constructor
  · rintro ⟨h,pr⟩
    refine ⟨by omega,?_⟩
    intro a b ha hb he
    obtain ⟨ua,ub⟩ := unit_factors (a:=a) (b:=b) (by rw [he]; exact h)
    have alt : a ≤ 11 ∨ b ≤ 11 := by
      by_cases c : a ≤ 11
      · exact Or.inl c
      by_cases d : b ≤ 11
      · exact Or.inr d
      have := Nat.mul_le_mul (show 12 ≤ a by omega) (show 12 ≤ b by omega)
      omega
    unfold UnitSix at ua ub
    have : a=5 ∨ a=7 ∨ a=11 ∨ b=5 ∨ b=7 ∨ b=11 := by omega
    rcases this with e|e|e|e|e|e <;> rw [e] at he <;> omega
  · intro hp
    have := avoid hp (a:=2) (by decide) (by omega)
    have := avoid hp (a:=3) (by decide) (by omega)
    have := avoid hp (a:=5) (by decide)
    have := avoid hp (a:=7) (by decide)
    have := avoid hp (a:=11) (by decide)
    omega

def units (X : Nat) := ((List.range X).map (fun i => X+1+i)).filter unitTest
def primes (X : Nat) := (units X).filter primeTest
def pairs (X : Nat) := (primes X).filter (fun p => primeTest (p+2))

theorem inUnits (X n : Nat) : n ∈ units X ↔ X < n ∧ n ≤ 2*X ∧ UnitSix n := by
  simp only [units,List.mem_filter,List.mem_map,List.mem_range,unitTest,
    Bool.or_eq_true,beq_iff_eq,UnitSix]
  constructor
  · rintro ⟨⟨i,h,rfl⟩,u⟩
    exact ⟨by omega,by omega,u⟩
  · rintro ⟨a,b,c⟩
    exact ⟨⟨n-X-1,by omega,by omega⟩,c⟩

theorem inPrimes (X n : Nat) (a : 4 ≤ X) (b : X ≤ 64) :
    n ∈ primes X ↔ X < n ∧ n ≤ 2*X ∧ IsPrime n := by
  rw [primes,List.mem_filter,inUnits]
  constructor
  · rintro ⟨⟨l,r,_⟩,p⟩
    exact ⟨l,r,(sound (by omega) (by omega)).mp p⟩
  · rintro ⟨l,r,p⟩
    have h := (sound (n:=n) (by omega) (by omega)).mpr p
    refine ⟨⟨l,r,?_⟩,h⟩
    simpa only [unitTest,Bool.or_eq_true,beq_iff_eq,UnitSix] using
      ((Bool.and_eq_true _ _).mp h).1

theorem inPairs (X n : Nat) (a : 4 ≤ X) (b : X ≤ 64) :
    n ∈ pairs X ↔ X < n ∧ n ≤ 2*X ∧ IsPrime n ∧ IsPrime (n+2) := by
  rw [pairs,List.mem_filter,inPrimes X n a b]
  constructor
  · rintro ⟨⟨l,r,p⟩,q⟩
    exact ⟨l,r,p,(sound (by omega) (by omega)).mp q⟩
  · rintro ⟨l,r,p,q⟩
    exact ⟨⟨l,r,p⟩,(sound (by omega) (by omega)).mpr q⟩

def size (ns : List Nat) : Int := ns.length
def total (ns : List Nat) : Int := (ns.map visits).sum
def sq (ns : List Nat) : Int := (ns.map (fun n => visits n * visits n)).sum
def scatter (ns : List Nat) := size ns * sq ns - total ns ^ 2
def num (X : Nat) : Int :=
  size (primes X) * (size (units X)^2 * scatter (primes X) -
                       size (primes X)^2 * scatter (units X))
def den (X : Nat) : Int := 2 * size (units X)^2 * total (primes X)^2

theorem small :
    primes 16 = [17,19,23,29,31] ∧ pairs 16 = [17,29] ∧
    0 < den 16 ∧ 72 * num 16 = 95 * den 16 := by decide +kernel

theorem negative :
    pairs 64 = [71,101,107] ∧ size (primes 64) = 13 ∧ size (units 64) = 22 ∧
    (primes 64).filter (fun n => visits n != 0) = [113] ∧
    (units 64).filter (fun n => visits n != 0) = [113,115] ∧
    0 < den 64 ∧ 121 * num 64 = (-1547) * den 64 ∧ num 64 < 0 := by decide +kernel

#print axioms sound
#print axioms inUnits
#print axioms inPrimes
#print axioms inPairs
#print axioms small
#print axioms negative
end ATG.Window
