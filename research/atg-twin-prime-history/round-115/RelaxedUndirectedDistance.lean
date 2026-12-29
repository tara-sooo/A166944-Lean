import Lean
set_option autoImplicit false

/- Finite relaxed-Collatz graph kernel.  The graph below is UNDIRECTED.
A doubling is the reversal of an exact halving; an inverse U is used
only on an actual positive image of U.  No new forward-only bound is
claimed. -/
namespace RelaxedGraphDistances

def Edge (x y : Nat) : Prop :=
  0 < x ∧ 0 < y ∧ (y = 3*x+1 ∨ x = 3*y+1 ∨ y = 2*x ∨ x = 2*y)

theorem edge_symm {x y : Nat} (h : Edge x y) : Edge y x := by
  unfold Edge at *
  omega

inductive Walk : Nat → Nat → Nat → Prop where
  | nil (n : Nat) : Walk 0 n n
  | step {h x y z : Nat} : Edge x y → Walk h y z → Walk (h+1) x z
  | append {h k x y z : Nat} : Walk h x y → Walk k y z → Walk (h+k) x z

theorem walk_rev {h x y : Nat} (p : Walk h x y) : Walk h y x := by
  induction p with
  | nil n => exact .nil n
  | @step h x y z e _ ih =>
    exact .append ih (.step (edge_symm e) (.nil x))
  | append _ _ ih jp =>
    simpa only [Nat.add_comm] using Walk.append jp ih

theorem mult_three_walk (k : Nat) (hk : 0 < k) : Walk 6 (3*k) (2*k) := by
  refine .step (y := 9*k+1) ?_ (.step (y := 18*k+2) ?_
    (.step (y := 36*k+4) ?_ (.step (y := 12*k+1) ?_
    (.step (y := 4*k) ?_ (.step ?_ (.nil (2*k)))))))
  all_goals unfold Edge; omega

theorem one_mod_three_walk (k : Nat) (hk : 0 < k) : Walk 1 (3*k+1) k := by
  apply Walk.step (y := k) _ (.nil k)
  unfold Edge; omega

theorem two_mod_three_walk (k : Nat) : Walk 2 (3*k+2) (2*k+1) := by
  refine .step (y := 6*k+4) ?_ (.step ?_ (.nil (2*k+1)))
  all_goals unfold Edge; omega

theorem decrease {x : Nat} (hx : 1 < x) :
    ∃ y h, 0 < y ∧ 3*y ≤ 2*x ∧ h ≤ 6 ∧ Walk h x y := by
  have de : x = 3*(x/3) + x%3 := by omega
  rcases (show x%3=0 ∨ x%3=1 ∨ x%3=2 by omega) with h|h|h
  · have e : x=3*(x/3) := by omega
    refine ⟨2*(x/3),6,by omega,by omega,by decide,?_⟩
    exact (congrArg (fun a => Walk 6 a (2*(x/3))) e).symm ▸ mult_three_walk (x/3) (by omega)
  · have e : x=3*(x/3)+1 := by omega
    refine ⟨x/3,1,by omega,by omega,by decide,?_⟩
    exact (congrArg (fun a => Walk 1 a (x/3)) e).symm ▸ one_mod_three_walk (x/3) (by omega)
  · have e : x=3*(x/3)+2 := by omega
    refine ⟨2*(x/3)+1,2,by omega,by omega,by decide,?_⟩
    exact (congrArg (fun a => Walk 2 a (2*(x/3)+1)) e).symm ▸ two_mod_three_walk (x/3)

theorem power_budget_step {k x y : Nat} (xy : 3*y ≤ 2*x)
    (cap : 2^(k+1)*x ≤ 3^(k+1)) : 2^k*y ≤ 3^k := by
  have h := Nat.mul_le_mul_left (2^k) xy
  have h1 : 2^k*(3*y) = 3*(2^k*y) := by ac_rfl
  have h2 : 2^k*(2*x) = 2^(k+1)*x := by rw [Nat.pow_succ, Nat.mul_assoc]
  have h3 : 3^(k+1) = 3*(3^k) := by rw [Nat.pow_succ, Nat.mul_comm]
  rw [h1,h2] at h
  rw [h3] at cap
  omega

theorem bounded_walk_to_one (k : Nat) : ∀ x : Nat, 0 < x → 2^k*x ≤ 3^k →
    ∃ h ≤ 6*k, Walk h x 1 := by
  induction k with
  | zero =>
    intro x hx cap
    simp at cap
    have e : x=1 := by omega
    subst x
    exact ⟨0,by decide,.nil 1⟩
  | succ k ih =>
    intro x hx cap
    by_cases e : x=1
    · subst x
      exact ⟨0,Nat.zero_le _,.nil 1⟩
    rcases decrease (x := x) (by omega) with ⟨y,h,hy,hxy,hlen,p⟩
    rcases ih y hy (power_budget_step hxy cap) with ⟨j,hj,q⟩
    exact ⟨h+j,by omega,.append p q⟩

theorem bounded_walk_between {x y k j : Nat} (hx : 0 < x) (hy : 0 < y)
    (bx : 2^k*x ≤ 3^k) (by' : 2^j*y ≤ 3^j) :
    ∃ h ≤ 6*(k+j), Walk h x y := by
  rcases bounded_walk_to_one k x hx bx with ⟨a,ha,p⟩
  rcases bounded_walk_to_one j y hy by' with ⟨b,hb,q⟩
  exact ⟨a+b,by omega,.append p (walk_rev q)⟩

#print axioms edge_symm
#print axioms walk_rev
#print axioms mult_three_walk
#print axioms one_mod_three_walk
#print axioms two_mod_three_walk
#print axioms decrease
#print axioms power_budget_step
#print axioms bounded_walk_to_one
#print axioms bounded_walk_between
end RelaxedGraphDistances
