import Std

namespace R129

def step (n : Nat) : Nat :=
  if n % 2 = 0 then n / 2 else (3*n+1)/2

def iter : Nat → Nat → Nat
  | 0, n => n
  | k+1, n => iter k (step n)

def coef : Nat → Nat → Nat
  | 0, _ => 1
  | k+1, n => coef k (step n) * (if n % 2 = 0 then 1 else 3)

theorem stepLift (q n : Nat) :
    step (2*q+n) = (if n % 2 = 0 then 1 else 3)*q + step n := by
  have h : (2*q+n) % 2 = n % 2 := by omega
  by_cases hz : n % 2 = 0 <;> simp [step,h,hz] <;> omega

theorem affineLift (k n j : Nat) :
    iter k (2^k*j+n) = coef k n*j+iter k n := by
  induction k generalizing n j with
  | zero => simp [iter,coef,Nat.add_comm]
  | succ k ih =>
    have h : 2^(k+1)*j = 2*(2^k*j) := by
      rw [Nat.pow_succ]
      ac_rfl
    rw [h,iter,stepLift]
    let a : Nat := if n%2=0 then 1 else 3
    change iter k (a*(2^k*j)+step n) = (coef k (step n)*a)*j+iter k (step n)
    have h' : a*(2^k*j)=2^k*(a*j) := by ac_rfl
    rw [h',ih,Nat.mul_assoc]

theorem fiveBase (i : Nat) (h : i<5) :
    coef 8 (98+i)=27 ∧ iter 8 (98+i)=11 := by
  have casesI : i=0 ∨ i=1 ∨ i=2 ∨ i=3 ∨ i=4 := by omega
  rcases casesI with h0|h1|h2|h3|h4
  all_goals subst i <;> decide

theorem fiveCylinder (j i : Nat) (hi : i<5) :
    iter 8 (256*j+98+i)=27*j+11 := by
  have hp : (2:Nat)^8=256 := by decide
  have hf := fiveBase i hi
  have hh := affineLift 8 (98+i) j
  simp only [hp,hf.1,hf.2] at hh
  exact (congrArg (iter 8) (Nat.add_assoc (256*j) 98 i)).trans hh

theorem invariantIter {α : Type} (f : Nat → α)
    (hi : ∀ n, f (step n)=f n) (k n : Nat) : f (iter k n)= f n := by
  induction k generalizing n with
  | zero => rfl
  | succ k ih => exact (ih (step n)).trans (hi n)

theorem fiveInvariant {α : Type} (f : Nat → α)
    (hi : ∀ n, f (step n)=f n) (j i : Nat) (hlen : i<5) :
    f (256*j+98+i)=f (27*j+11) := by
  rw [← invariantIter f hi 8 (256*j+98+i),fiveCylinder j i hlen]

#print axioms stepLift
#print axioms affineLift
#print axioms fiveBase
#print axioms fiveCylinder
#print axioms invariantIter
#print axioms fiveInvariant

end R129
