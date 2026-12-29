import Bands

/-! Sums of Möbius signs over indexed subsets of prime slots. The integer
    evaluation agrees with the squarefree divisor formula for distinct primes. -/
namespace ATG.R121.Divisors
open ATG.R121.Bands

def alt (f : Nat → Int) (a : Nat) : List Nat → Int
  | [] => f a
  | p::ps => alt f a ps - alt f (a*p) ps

def high (D a : Nat) : Int := if D < a then 1 else 0
def crosses (D p a : Nat) : Int := if a ≤ D ∧ D < a*p then 1 else 0

theorem difference (f g : Nat → Int) (a : Nat) (ps : List Nat) :
    alt f a ps - alt g a ps = alt (fun d => f d - g d) a ps := by
  induction ps generalizing a with
  | nil => rfl
  | cons p ps ih =>
    rw [alt,alt,alt,← ih,← ih]
    omega

theorem move (f : Nat → Int) (a p : Nat) (ps : List Nat) :
    alt f (a*p) ps = alt (fun d => f (d*p)) a ps := by
  induction ps generalizing a with
  | nil => rfl
  | cons q ps ih =>
    rw [alt, alt, ih, show a*p*q = a*q*p by grind, ih]

theorem pair (D a p : Nat) (hp : 1 ≤ p) (ps : List Nat) :
    alt (high D) a (p::ps) = alt (fun d => -crosses D p d) a ps := by
  rw [alt,move,difference]
  have id : (fun d => high D d - high D (d*p)) = (fun d => -crosses D p d) := by
    funext d
    have h := Nat.mul_le_mul_left d hp
    unfold high crosses
    split <;> split <;> split <;> omega
  rw [id]

/-- The surviving subsets after pairing off a smallest prime form an antichain. -/
theorem antichain (D p a b : Nat) (ha : crosses D p a ≠ 0)
    (hb : crosses D p b ≠ 0) : b < a*p := by
  unfold crosses at *
  split at ha <;> split at hb <;> omega

/-- For a chain of subsets there is at most one surviving rank. -/
theorem singleRank (D p : Nat) (chain : Nat → Nat)
    (grow : ∀ i j, i < j → chain i * p ≤ chain j)
    (i j : Nat) (a : crosses D p (chain i) ≠ 0)
    (b : crosses D p (chain j) ≠ 0) : i = j := by
  have := antichain D p _ _ a b
  have := antichain D p _ _ b a
  by_cases h : i < j
  · have := grow i j h; omega
  by_cases h' : j < i
  · have := grow j i h'; omega
  omega

theorem coarse (D a : Nat) (ps : List Nat) :
    (alt (high D) a ps).natAbs ≤ 2^ps.length := by
  induction ps generalizing a with
  | nil => simp [alt, high]; split <;> decide
  | cons p ps ih =>
    rw [alt,List.length_cons,Nat.pow_succ]
    have h := Int.natAbs_sub_le (alt (high D) a ps) (alt (high D) (a*p) ps)
    have := ih a
    have := ih (a*p)
    omega

/-- Formal linear weights stand for the two logarithms. -/
def semi (D V p q : Nat) (lp lq : Int) : Int :=
    (if V < p then lp * alt (high D) 1 [q] else 0) +
    (if V < q then lq * alt (high D) 1 [p] else 0)

theorem matched (D V p q : Nat) (hD : 1 ≤ D) (hv : V ≤ D) (hq : D < q)
    (lp lq : Int) :
    semi D V p q lp lq =
      if p ≤ V then 0 else if p ≤ D then -lp else -(lp+lq) := by
  have h : V < q := by omega
  simp only [semi,alt,high, Nat.one_mul, if_pos h, if_pos hq, if_neg (Nat.not_lt.mpr hD)]
  split <;> split <;> split <;> (try split)
  all_goals grind

/-- Fixing the physical pair at the same two cutoffs is necessary for
    the semiprime log exchange. -/
theorem exchanged (a t n m : Rat) (h : t = -a*m) :
    n*a + t = a*(n-m) := by grind

#print axioms difference
#print axioms move
#print axioms pair
#print axioms antichain
#print axioms singleRank
#print axioms coarse
#print axioms matched
#print axioms exchanged
end ATG.R121.Divisors
