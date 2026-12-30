import Std
namespace R131

def step (n : Nat) : Nat := if n % 2 = 0 then n/2 else (3*n+1)/2
def it : Nat → Nat → Nat
  | 0, n => n
  | s+1, n => it s (step n)
def ones : Nat → Nat → Nat
  | 0, _ => 0
  | s+1, n => n % 2 + ones s (step n)
def off : Nat → Nat → Nat
  | 0, _ => 0
  | s+1, n => 3^(ones s (step n)) * (n % 2) + 2 * off s (step n)
def state (s n : Nat) : Nat × Nat := (ones s n, it s n)

theorem oneStep (n : Nat) : 2 * step n = 3^(n%2)*n+n%2 := by
  have h : n%2=0 ∨ n%2=1 := by omega
  rcases h with h|h <;> simp [step,h] <;> omega

theorem oneLift (n j : Nat) :
    step (2*j+n)=3^(n%2)*j+step n := by
  have h : (2*j+n)%2=n%2 := by omega
  have hh : n%2=0 ∨ n%2=1 := by omega
  rcases hh with hh|hh <;> simp [step,h,hh] <;> omega

theorem wordAffine (s n : Nat) :
    2^s * it s n = 3^(ones s n)*n + off s n := by
  induction s generalizing n with
  | zero => simp [it,ones,off]
  | succ s ih =>
    calc
      2^(s+1)*it (s+1) n = 2*(2^s*it s (step n)) := by
        simp only [Nat.pow_succ, it]
        ac_rfl
      _ = 2*(3^(ones s (step n)) * step n + off s (step n)) := by rw [ih]
      _ = 3^(ones s (step n)) * (2*step n) + 2*off s (step n) := by
        rw [Nat.mul_add]; ac_rfl
      _ = 3^(ones (s+1) n)*n + off (s+1) n := by
        rw [oneStep]
        simp only [ones,off,Nat.pow_add,Nat.mul_add]
        ac_rfl

theorem orbitLower (s n : Nat) : n ≤ 2^s * it s n := by
  induction s generalizing n with
  | zero => simp [it]
  | succ s ih =>
    have hh : n≤2*step n := by
      rw [oneStep]
      have hc : n%2=0 ∨ n%2=1 := by omega
      rcases hc with hc|hc <;> simp [hc] <;> omega
    calc
      n ≤ 2*step n := hh
      _ ≤ 2*(2^s*it s (step n)) := Nat.mul_le_mul_left 2 (ih _)
      _ = 2^(s+1)*it (s+1) n := by
        simp only [Nat.pow_succ,it]; ac_rfl

theorem runAdd (s h n : Nat) : it (s+h) n = it h (it s n) := by
  induction s generalizing n with
  | zero => simp [it]
  | succ s ih =>
    rw [Nat.succ_add]
    exact ih (step n)

theorem countsAdd (s h n : Nat) :
    ones (s+h) n = ones s n + ones h (it s n) := by
  induction s generalizing n with
  | zero => simp [ones,it]
  | succ s ih =>
    rw [Nat.succ_add]
    simp only [ones,it,ih (step n),Nat.add_assoc]

theorem stateExtends (s h n m : Nat) (eq : state s n = state s m) :
    state (s+h) n = state (s+h) m := by
  have ha : ones s n = ones s m := congrArg Prod.fst eq
  have hy : it s n = it s m := congrArg Prod.snd eq
  simp [state,runAdd,countsAdd,ha,hy]

theorem equalAfterCommonState (s h n m : Nat) (eq : state s n = state s m) :
    (it (s+h) n=1 ↔ it (s+h) m=1) ∧ ones (s+h) n = ones (s+h) m := by
  have ht := stateExtends s h n m eq
  have hy : it (s+h) n = it (s+h) m := congrArg Prod.snd ht
  have ha : ones (s+h) n = ones (s+h) m := congrArg Prod.fst ht
  exact ⟨by rw [hy],ha⟩

theorem prefixLift (s n j : Nat) :
    ones s (2^s*j+n) = ones s n ∧
    it s (2^s*j+n) = 3^(ones s n)*j + it s n := by
  induction s generalizing n j with
  | zero => simp [ones,it,Nat.add_comm]
  | succ s ih =>
    have hp : 2^(s+1)*j = 2*(2^s*j) := by rw [Nat.pow_succ]; ac_rfl
    have he : (2*(2^s*j)+n)%2 = n%2 := by omega
    have hs : 3^(n%2)*(2^s*j)=2^s*(3^(n%2)*j) := by ac_rfl
    have h := ih (step n) (3^(n%2)*j)
    rw [hp]
    simp only [ones,it,he,oneLift,hs,h.1,h.2]
    constructor
    · trivial
    · rw [Nat.pow_add]; ac_rfl

theorem allOddPrefix (s j : Nat) (hj : j>0) : ones s (2^s*j-1)=s := by
  induction s generalizing j with
  | zero => simp [ones]
  | succ s ih =>
    have h2 : 2^(s+1)*j=2*(2^s*j) := by rw [Nat.pow_succ]; ac_rfl
    have hpos : 0 < 2^s*j := Nat.mul_pos (Nat.pow_pos (by decide : 0 < (2:Nat))) hj
    have hrem : (2*(2^s*j)-1)%2=1 := by omega
    have hstep : step (2*(2^s*j)-1)=2^s*(3*j)-1 := by
      simp only [step,hrem,show ¬(1=0) from by decide,if_false]
      have h3 : 2^s*(3*j)=3*(2^s*j) := by ac_rfl
      rw [h3]; omega
    rw [h2, ones,hrem,hstep,ih (3*j) (by omega)]
    omega

#print axioms oneStep
#print axioms oneLift
#print axioms wordAffine
#print axioms orbitLower
#print axioms runAdd
#print axioms countsAdd
#print axioms stateExtends
#print axioms equalAfterCommonState
#print axioms prefixLift
#print axioms allOddPrefix
end R131
