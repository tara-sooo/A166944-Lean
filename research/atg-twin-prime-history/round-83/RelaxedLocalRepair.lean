import Lean

namespace RelaxedLocalRepair

def iter (f : α → α) : Nat → α → α
  | 0, x => x
  | n+1, x => f (iter f n x)

theorem iter_add (f : α → α) (x : α) (m n : Nat) :
    iter f (m+n) x = iter f n (iter f m x) := by
  induction n with
  | zero => rfl
  | succ n ih =>
      change f (iter f (m+n) x) = f (iter f n (iter f m x))
      rw [ih]

def Join (f : α → α) (x y : α) : Prop :=
  ∃ i j : Nat, iter f i x = iter f j y

theorem join_refl (f : α → α) (x : α) : Join f x x :=
  ⟨0, 0, rfl⟩

theorem join_symm (f : α → α) {x y : α} (h : Join f x y) : Join f y x := by
  obtain ⟨i,j,hij⟩ := h
  exact ⟨j,i,hij.symm⟩

theorem join_step (f : α → α) (x : α) : Join f x (f x) :=
  ⟨1,0,rfl⟩

theorem join_trans (f : α → α) {x y z : α}
    (hxy : Join f x y) (hyz : Join f y z) : Join f x z := by
  obtain ⟨a,b,h₁⟩ := hxy
  obtain ⟨c,d,h₂⟩ := hyz
  refine ⟨a+c,d+b,?_⟩
  calc
    iter f (a+c) x = iter f c (iter f a x) := iter_add f x a c
    _ = iter f c (iter f b y) := congrArg (iter f c) h₁
    _ = iter f (b+c) y := (iter_add f y b c).symm
    _ = iter f (c+b) y := by rw [Nat.add_comm b c]
    _ = iter f b (iter f c y) := iter_add f y c b
    _ = iter f b (iter f d z) := congrArg (iter f b) h₂
    _ = iter f (d+b) z := (iter_add f z d b).symm

def C (n : Nat) : Nat := if n % 2 = 0 then n / 2 else 3*n+1

def T (n : Nat) : Nat := if n % 2 = 0 then n / 2 else (3*n+1)/2

inductive RelaxedStep : Nat → Nat → Prop
  | up (n : Nat) : RelaxedStep n (3*n+1)
  | down (m : Nat) : RelaxedStep (2*m) m

inductive RelaxedReach : Nat → Nat → Prop
  | refl (n : Nat) : RelaxedReach n n
  | cons {x y z : Nat} : RelaxedStep x y → RelaxedReach y z → RelaxedReach x z

def LocalRepair : Prop := ∀ m : Nat, 0 < m → Join C m (6*m+1)

def Classical : Prop := ∀ n : Nat, 0 < n → ∃ i : Nat, iter C i n = 1

def RelaxedToOne : Prop := ∀ n : Nat, 0 < n → RelaxedReach n 1

theorem relaxed_step_pos {x y : Nat} (h : RelaxedStep x y) (hx : 0 < x) :
    0 < y := by
  cases h <;> omega

theorem local_repair_step (hlocal : LocalRepair) {x y : Nat}
    (h : RelaxedStep x y) (hx : 0 < x) : Join C x y := by
  cases h with
  | up =>
      by_cases he : x % 2 = 0
      · have hm : 0 < x/2 := by omega
        have heq : C x = x/2 := by simp [C,he]
        have hstep : Join C x (x/2) := by
          simpa only [heq] using join_step C x
        have htarget : 6*(x/2)+1 = 3*x+1 := by omega
        have hl : Join C (x/2) (3*x+1) := by
          simpa only [htarget] using hlocal (x/2) hm
        exact join_trans C hstep hl
      · have heq : C x = 3*x+1 := by simp [C,he]
        simpa only [heq] using join_step C x
  | down =>
      have he : C (2*y) = y := by unfold C; split <;> omega
      simpa only [he] using join_step C (2*y)

theorem local_repair_reach (hlocal : LocalRepair) {x y : Nat}
    (h : RelaxedReach x y) (hx : 0 < x) : Join C x y := by
  induction h with
  | refl n => exact join_refl C n
  | cons hstep hreach ih =>
      exact join_trans C (local_repair_step hlocal hstep hx)
        (ih (relaxed_step_pos hstep hx))

theorem cycle_one (j : Nat) :
    iter C j 1 = 1 ∨ iter C j 1 = 2 ∨ iter C j 1 = 4 := by
  induction j with
  | zero => exact Or.inl rfl
  | succ j ih =>
      rcases ih with h | h | h
      · exact Or.inr (Or.inr (by simp [iter,h,C]))
      · exact Or.inl (by simp [iter,h,C])
      · exact Or.inr (Or.inl (by simp [iter,h,C]))

theorem join_one_reaches_one {n : Nat} (h : Join C n 1) :
    ∃ i : Nat, iter C i n = 1 := by
  obtain ⟨i,j,hij⟩ := h
  rcases cycle_one j with hj | hj | hj
  · exact ⟨i,hij.trans hj⟩
  · refine ⟨i+1,?_⟩
    simp [iter,hij,hj,C]
  · refine ⟨i+2,?_⟩
    rw [iter_add C n i 2, hij, hj]
    decide

theorem local_repair_iff_classical (hrelaxed : RelaxedToOne) :
    LocalRepair ↔ Classical := by
  constructor
  · intro hlocal n hn
    exact join_one_reaches_one (local_repair_reach hlocal (hrelaxed n hn) hn)
  · intro hclass m hm
    obtain ⟨i,hi⟩ := hclass m hm
    obtain ⟨j,hj⟩ := hclass (6*m+1) (by omega)
    exact ⟨i,j,hi.trans hj.symm⟩

theorem affine_repair_46 (k : Nat) :
    iter T 6 (64*k+46) = iter T 7 (6*(64*k+46)+1) := by
  have h1 : T (64*k+46) = 32*k+23 := by unfold T; split <;> omega
  have h2 : T (32*k+23) = 48*k+35 := by unfold T; split <;> omega
  have h3 : T (48*k+35) = 72*k+53 := by unfold T; split <;> omega
  have h4 : T (72*k+53) = 108*k+80 := by unfold T; split <;> omega
  have h5 : T (108*k+80) = 54*k+40 := by unfold T; split <;> omega
  have h6 : T (54*k+40) = 27*k+20 := by unfold T; split <;> omega
  have j0 : 6*(64*k+46)+1 = 384*k+277 := by omega
  have j1 : T (384*k+277) = 576*k+416 := by unfold T; split <;> omega
  have j2 : T (576*k+416) = 288*k+208 := by unfold T; split <;> omega
  have j3 : T (288*k+208) = 144*k+104 := by unfold T; split <;> omega
  have j4 : T (144*k+104) = 72*k+52 := by unfold T; split <;> omega
  have j5 : T (72*k+52) = 36*k+26 := by unfold T; split <;> omega
  have j6 : T (36*k+26) = 18*k+13 := by unfold T; split <;> omega
  have j7 : T (18*k+13) = 27*k+20 := by unfold T; split <;> omega
  simp only [iter, h1,h2,h3,h4,h5,h6,j0,j1,j2,j3,j4,j5,j6,j7]


theorem translation_even (u v : Nat) :
    T (2*u+2*v) = T (2*u)+v := by
  unfold T
  split <;> split <;> omega

theorem translation_mod3 (u v : Nat) :
    iter T 2 (4*u+2+(4*v+3)) = iter T 2 (4*u+2)+(3*v+2) := by
  have x1 : T (4*u+2) = 2*u+1 := by unfold T; split <;> omega
  have x2 : T (2*u+1) = 3*u+2 := by unfold T; split <;> omega
  have y1 : T (4*u+2+(4*v+3)) = 6*u+6*v+8 := by
    unfold T; split <;> omega
  have y2 : T (6*u+6*v+8) = 3*u+3*v+4 := by
    unfold T; split <;> omega
  simp only [iter,x1,x2,y1,y2]
  omega

theorem translation_mod1 (u v : Nat) :
    iter T 2 (4*u+1+(4*v+1)) = iter T 2 (4*u+1)+(3*v+1) := by
  have x1 : T (4*u+1) = 6*u+2 := by unfold T; split <;> omega
  have x2 : T (6*u+2) = 3*u+1 := by unfold T; split <;> omega
  have y1 : T (4*u+1+(4*v+1)) = 2*u+2*v+1 := by
    unfold T; split <;> omega
  have y2 : T (2*u+2*v+1) = 3*u+3*v+2 := by
    unfold T; split <;> omega
  simp only [iter,x1,x2,y1,y2]
  omega

theorem translation_one (u : Nat) :
    iter T 3 (8*u+4) = iter T 3 (8*u+5) := by
  have x1 : T (8*u+4) = 4*u+2 := by unfold T; split <;> omega
  have x2 : T (4*u+2) = 2*u+1 := by unfold T; split <;> omega
  have x3 : T (2*u+1) = 3*u+2 := by unfold T; split <;> omega
  have y1 : T (8*u+5) = 12*u+8 := by unfold T; split <;> omega
  have y2 : T (12*u+8) = 6*u+4 := by unfold T; split <;> omega
  have y3 : T (6*u+4) = 3*u+2 := by unfold T; split <;> omega
  simp only [iter,x1,x2,x3,y1,y2,y3]

end RelaxedLocalRepair

#print axioms RelaxedLocalRepair.local_repair_iff_classical
#print axioms RelaxedLocalRepair.affine_repair_46

#print axioms RelaxedLocalRepair.translation_even
#print axioms RelaxedLocalRepair.translation_mod3
#print axioms RelaxedLocalRepair.translation_mod1
#print axioms RelaxedLocalRepair.translation_one
