import Std

namespace R130

def step (n : Nat) : Nat := if n % 2 = 0 then n / 2 else (3*n+1)/2
def it : Nat → Nat → Nat
  | 0, n => n
  | k+1, n => it k (step n)

def total {α : Type} (xs : List α) (f : α → Nat) : Nat :=
  match xs with
  | [] => 0
  | x::ys => f x + total ys f

theorem invariantIter {α : Type} (f : Nat → α) (hi : ∀ n, f (step n) = f n)
    (k n : Nat) : f (it k n) = f n := by
  induction k generalizing n with
  | zero => rfl
  | succ k ih => exact (ih (step n)).trans (hi n)

theorem sumAdd {α : Type} (xs : List α) (f g : α → Nat) :
    total xs (fun x => f x + g x) = total xs f + total xs g := by
  induction xs with
  | nil => rfl
  | cons z zs ih =>
    simp only [total, ih]
    omega

theorem sumZero {α : Type} (xs : List α) : total xs (fun _ => 0) = 0 := by
  induction xs with
  | nil => rfl
  | cons z zs ih => simp [total, ih]

theorem sumMono {α : Type} (xs : List α) (f g : α → Nat)
    (h : ∀ x, f x ≤ g x) : total xs f ≤ total xs g := by
  induction xs with
  | nil => exact Nat.le_refl _
  | cons z zs ih => exact Nat.add_le_add (h z) ih

theorem interchange (as bs : List Nat) (w : Nat → Nat → Nat) :
    total as (fun a => total bs (w a)) =
    total bs (fun b => total as (fun a => w a b)) := by
  induction as with
  | nil => exact (sumZero bs).symm
  | cons a as ih =>
    simp only [total]
    rw [sumAdd, ih]

def takeB (b : Bool) (v : Nat) : Nat := if b then v else 0

theorem takeSum {α : Type} (xs : List α) (f : α → Nat) (b : Bool) :
    total xs (fun x => takeB b (f x)) = takeB b (total xs f) := by
  cases b <;> simp [takeB, sumZero]

def bad (w l r : Nat → Nat → Nat) (a b : Nat) : Nat :=
  if it (l a b) a = it (r a b) b then 0 else w a b

theorem edgeBound (f : Nat → Bool) (hi : ∀ n, f (step n) = f n)
    (w l r : Nat → Nat → Nat) (a b : Nat) :
    takeB (f a) (w a b) ≤ takeB (f b) (w a b) + bad w l r a b ∧
    takeB (f b) (w a b) ≤ takeB (f a) (w a b) + bad w l r a b := by
  by_cases h : it (l a b) a = it (r a b) b
  · have eq : f a = f b :=
      (invariantIter f hi (l a b) a).symm.trans ((congrArg f h).trans
        (invariantIter f hi (r a b) b))
    simp [bad, h, eq]
  · cases h1 : f a <;> cases h2 : f b <;> simp [takeB, bad, h]

def mass (as bs : List Nat) (u : Nat → Nat → Nat) : Nat :=
  total as (fun a => total bs (u a))

theorem massBound (as bs : List Nat) (u v e : Nat → Nat → Nat)
    (h : ∀ a b, u a b ≤ v a b + e a b) :
    mass as bs u ≤ mass as bs v + mass as bs e := by
  have per (a : Nat) : total bs (u a) ≤ total bs (v a) + total bs (e a) := by
    rw [← sumAdd bs]
    exact sumMono bs _ _ (h a)
  unfold mass
  rw [← sumAdd as]
  exact sumMono as _ _ per

def err (x y : Nat) : Nat := (x-y)+(y-x)

theorem takeErr (b : Bool) (x y : Nat) :
    takeB b x ≤ takeB b y + err x y ∧ takeB b y ≤ takeB b x + err x y := by
  cases b <;> simp [takeB,err] <;> omega

-- The source row mass may incorporate any literal prime/sieve mask.
-- The comparator is a general target load target b (not assumed constant).
-- The conclusion holds for each binary set of components with the same error.
theorem componentTransfer (as bs : List Nat) (w l r : Nat → Nat → Nat)
    (target : Nat → Nat) (f : Nat → Bool) (hi : ∀ n, f (step n) = f n) :
    let src := total as (fun a => takeB (f a) (total bs (w a)))
    let dst := total bs (fun b => takeB (f b) (target b))
    let mismatch := mass as bs (bad w l r)
    let loadError := total bs (fun b => err (total as (fun a => w a b)) (target b))
    src ≤ dst + mismatch + loadError ∧ dst ≤ src + mismatch + loadError := by
  dsimp only
  let u (a b : Nat) := takeB (f a) (w a b)
  let v (a b : Nat) := takeB (f b) (w a b)
  have left := massBound as bs u v (bad w l r) (fun a b => (edgeBound f hi w l r a b).1)
  have right := massBound as bs v u (bad w l r) (fun a b => (edgeBound f hi w l r a b).2)
  have eu : mass as bs u = total as (fun a => takeB (f a) (total bs (w a))) := by
    simp only [mass, u, takeSum]
  have ev : mass as bs v = total bs (fun b => takeB (f b) (total as (fun a => w a b))) := by
    unfold mass
    rw [interchange]
    simp only [v, takeSum]
  rw [eu, ev] at left right
  have p := sumMono bs _ _ (fun b => (takeErr (f b) (total as (fun a => w a b)) (target b)).1)
  have q := sumMono bs _ _ (fun b => (takeErr (f b) (total as (fun a => w a b)) (target b)).2)
  rw [sumAdd] at p q
  omega

#print axioms invariantIter
#print axioms sumAdd
#print axioms sumZero
#print axioms sumMono
#print axioms interchange
#print axioms takeSum
#print axioms edgeBound
#print axioms massBound
#print axioms takeErr
#print axioms componentTransfer

end R130
