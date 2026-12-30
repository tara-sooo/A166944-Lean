import Std

/-!
R125. Positive shortcut trajectories (extended by T 0 = 0).
The fixed offset 2 grid consists of two genuine local repair comparisons.
No primality, inverse-edge, asymptotic or label-density hypotheses.
-/
namespace R125

def T (x : Nat) : Nat := if x % 2 = 0 then x / 2 else (3*x+1) / 2

def it (f : Nat → Nat) : Nat → Nat → Nat
  | 0, x => x
  | k+1, x => it f k (f x)

def Meet (x y : Nat) : Prop := ∃ i j, it T i x = it T j y
def Bad (x : Nat) : Prop := ¬ Meet x (6*x+1)

theorem act (f : Nat → Nat) (k x : Nat) :
    f (it f k x) = it f k (f x) := by
  induction k generalizing x with
  | zero => rfl
  | succ k ih => exact ih (f x)

theorem move (x y : Nat) : Meet (T x) y ↔ Meet x y := by
  constructor
  · rintro ⟨i,j,h⟩
    exact ⟨i+1,j,h⟩
  · rintro ⟨i,j,h⟩
    exact ⟨i,j+1,(act T i x).symm.trans ((congrArg T h).trans (act T j y))⟩

theorem swap (x y : Nat) : Meet x y ↔ Meet y x :=
  ⟨fun ⟨i,j,h⟩ => ⟨j,i,h.symm⟩, fun ⟨i,j,h⟩ => ⟨j,i,h.symm⟩⟩

theorem moveMany (k x y : Nat) : Meet (it T k x) y ↔ Meet x y := by
  induction k generalizing x with
  | zero => rfl
  | succ k ih => exact (ih (T x)).trans (move x y)

theorem advance (i j x y : Nat) : Meet x y ↔ Meet (it T i x) (it T j y) :=
  (moveMany i x y).symm.trans ((swap _ _).trans
    ((moveMany j y _).symm.trans (swap _ _)))

theorem te (x a : Nat) (h : x = a+a) : T x = a := by
  unfold T
  split <;> omega

theorem toOdd (x a : Nat) (h : 3*x+1 = a+a) (ho : x%2 = 1) : T x = a := by
  unfold T
  split <;> omega

def m (u : Nat) := 4096*u+3649
def lo (u : Nat) := 243*u+217
def hi (u : Nat) := 729*u+650

theorem root0 (u : Nat) : it T 12 (m u) = lo u := by
  unfold m lo
  rw [it, toOdd _ (6144*u+5474) (by omega) (by omega)]
  rw [it, te _ (3072*u+2737) (by omega)]
  rw [it, toOdd _ (4608*u+4106) (by omega) (by omega)]
  rw [it, te _ (2304*u+2053) (by omega)]
  rw [it, toOdd _ (3456*u+3080) (by omega) (by omega)]
  rw [it, te _ (1728*u+1540) (by omega)]
  rw [it, te _ (864*u+770) (by omega)]
  rw [it, te _ (432*u+385) (by omega)]
  rw [it, toOdd _ (648*u+578) (by omega) (by omega)]
  rw [it, te _ (324*u+289) (by omega)]
  rw [it, toOdd _ (486*u+434) (by omega) (by omega)]
  rw [it, te _ (243*u+217) (by omega)]
  rfl

theorem root2 (u : Nat) : it T 12 (m u + 2) = lo u := by
  unfold m lo
  rw [it, toOdd _ (6144*u+5477) (by omega) (by omega)]
  rw [it, toOdd _ (9216*u+8216) (by omega) (by omega)]
  rw [it, te _ (4608*u+4108) (by omega)]
  rw [it, te _ (2304*u+2054) (by omega)]
  rw [it, te _ (1152*u+1027) (by omega)]
  rw [it, toOdd _ (1728*u+1541) (by omega) (by omega)]
  rw [it, toOdd _ (2592*u+2312) (by omega) (by omega)]
  rw [it, te _ (1296*u+1156) (by omega)]
  rw [it, te _ (648*u+578) (by omega)]
  rw [it, te _ (324*u+289) (by omega)]
  rw [it, toOdd _ (486*u+434) (by omega) (by omega)]
  rw [it, te _ (243*u+217) (by omega)]
  rfl

theorem side0 (u : Nat) : it T 13 (6*m u+1) = hi u := by
  unfold m hi
  rw [it, toOdd _ (36864*u+32843) (by omega) (by omega)]
  rw [it, toOdd _ (55296*u+49265) (by omega) (by omega)]
  rw [it, toOdd _ (82944*u+73898) (by omega) (by omega)]
  rw [it, te _ (41472*u+36949) (by omega)]
  rw [it, toOdd _ (62208*u+55424) (by omega) (by omega)]
  rw [it, te _ (31104*u+27712) (by omega)]
  rw [it, te _ (15552*u+13856) (by omega)]
  rw [it, te _ (7776*u+6928) (by omega)]
  rw [it, te _ (3888*u+3464) (by omega)]
  rw [it, te _ (1944*u+1732) (by omega)]
  rw [it, te _ (972*u+866) (by omega)]
  rw [it, te _ (486*u+433) (by omega)]
  rw [it, toOdd _ (729*u+650) (by omega) (by omega)]
  rfl

theorem side2 (u : Nat) : it T 13 (6*(m u+2)+1) = hi u := by
  unfold m hi
  rw [it, toOdd _ (36864*u+32861) (by omega) (by omega)]
  rw [it, toOdd _ (55296*u+49292) (by omega) (by omega)]
  rw [it, te _ (27648*u+24646) (by omega)]
  rw [it, te _ (13824*u+12323) (by omega)]
  rw [it, toOdd _ (20736*u+18485) (by omega) (by omega)]
  rw [it, toOdd _ (31104*u+27728) (by omega) (by omega)]
  rw [it, te _ (15552*u+13864) (by omega)]
  rw [it, te _ (7776*u+6932) (by omega)]
  rw [it, te _ (3888*u+3466) (by omega)]
  rw [it, te _ (1944*u+1733) (by omega)]
  rw [it, toOdd _ (2916*u+2600) (by omega) (by omega)]
  rw [it, te _ (1458*u+1300) (by omega)]
  rw [it, te _ (729*u+650) (by omega)]
  rfl

theorem both (u : Nat) :
    (Bad (m u) ↔ ¬ Meet (lo u) (hi u)) ∧
    (Bad (m u+2) ↔ ¬ Meet (lo u) (hi u)) := by
  constructor
  · unfold Bad
    rw [advance 12 13, root0, side0]
  · unfold Bad
    rw [advance 12 13, root2, side2]

theorem sameBad (u : Nat) : Bad (m u) ↔ Bad (m u + 2) :=
  (both u).1.trans (both u).2.symm

theorem fixedOffset (u : Nat) : hi u + 1 = 3 * lo u := by
  unfold lo hi
  omega

section Labels

variable {α : Type} (g : Nat → α) (hg : ∀ n, g (T n) = g n)
include hg

theorem advanceLabel (k x : Nat) : g (it T k x) = g x := by
  induction k generalizing x with
  | zero => rfl
  | succ k ih => exact (ih (T x)).trans (hg x)

theorem allLabels (u : Nat) :
    g (m u) = g (lo u) ∧ g (m u+2) = g (lo u) ∧
    g (6*m u+1) = g (hi u) ∧ g (6*(m u+2)+1) = g (hi u) := by
  have h0 := advanceLabel g hg 12 (m u)
  have h2 := advanceLabel g hg 12 (m u+2)
  have k0 := advanceLabel g hg 13 (6*m u+1)
  have k2 := advanceLabel g hg 13 (6*(m u+2)+1)
  rw [root0] at h0
  rw [root2] at h2
  rw [side0] at k0
  rw [side2] at k2
  exact ⟨h0.symm,h2.symm,k0.symm,k2.symm⟩

theorem oddPlus (k : Nat) : g (3*(2*k+1)+1) = g (2*k+1) := by
  have a := hg (3*(2*k+1)+1)
  have b := hg (2*k+1)
  rw [te _ (3*k+2) (by omega)] at a
  rw [toOdd _ (3*k+2) (by omega) (by omega)] at b
  exact a.symm.trans b

theorem oddMinus (k : Nat) : g (3*(2*k+1)-1) = g (3*k+1) := by
  have a := hg (3*(2*k+1)-1)
  rw [te _ (3*k+1) (by omega)] at a
  exact a.symm

theorem evenPlus (k : Nat) : g (3*(2*k)+1) = g (3*(3*k)+2) := by
  have a := hg (3*(2*k)+1)
  rw [toOdd _ (3*(3*k)+2) (by omega) (by omega)] at a
  exact a.symm

theorem evenMinus (k : Nat) (hk : 0 < k) : g (3*(2*k)-1) = g (3*(3*k)-1) := by
  have a := hg (3*(2*k)-1)
  rw [toOdd _ (3*(3*k)-1) (by omega) (by omega)] at a
  exact a.symm

end Labels

def Hit (f : Nat → Nat) (n t : Nat) := ∃ i ≤ t, it f i n = 1

theorem reachMax (f : Nat → Nat) (le : ∀ x, x ≤ f x + f x)
    (half : ∀ x, f (x+x) = x) (t : Nat) :
    Hit f (2^t) t ∧ ∀ n, Hit f n t → n ≤ 2^t := by
  have step : ∀ i n, it f i n = 1 → n ≤ 2^i := by
    intro i
    induction i with
    | zero => intro n h; exact Nat.le_of_eq h
    | succ i ih =>
      intro n h
      have hn := ih (f n) h
      rw [Nat.pow_succ]
      have := le n
      omega
  have top : ∀ i, it f i (2^i) = 1 := by
    intro i
    induction i with
    | zero => rfl
    | succ i ih => rw [Nat.pow_succ, Nat.mul_two, it, half, ih]
  refine ⟨⟨t, Nat.le_refl _, top t⟩, ?_⟩
  rintro n ⟨i,hi,h⟩
  exact Nat.le_trans (step i n h) (Nat.pow_le_pow_right (by decide) hi)

def raw (x : Nat) := if x%2 = 0 then x/2 else 3*x+1

theorem bothClocks (t : Nat) :
    (Hit T (2^t) t ∧ ∀ n, Hit T n t → n ≤ 2^t) ∧
    (Hit raw (2^t) t ∧ ∀ n, Hit raw n t → n ≤ 2^t) := by
  constructor
  · apply reachMax
    · intro x; unfold T; split <;> omega
    · intro x; exact te _ _ rfl
  · apply reachMax
    · intro x; unfold raw; split <;> omega
    · intro x; unfold raw; split <;> omega

#print axioms sameBad
#print axioms allLabels
#print axioms oddPlus
#print axioms oddMinus
#print axioms evenPlus
#print axioms evenMinus
#print axioms bothClocks
end R125
