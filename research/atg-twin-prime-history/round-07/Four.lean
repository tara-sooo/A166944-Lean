import Wedges

/-! Two rows of primes, with no assumption of a common reduced label. -/
namespace ATG.Four

def det (b c p q : Int) := b*q-c*p

theorem shifted (b c p q : Int) :
    det (b+2) (c+2) (p+2) (q+2) =
      det b c p q + 2*((q-p)-(c-b)) := by
  unfold det
  grind

theorem contact {b c p q Q : Int} (h : Q ∣ c-b) (k : Q ∣ q-p) :
    Q ∣ det b c p q := by
  obtain ⟨x,hx⟩ := h
  obtain ⟨y,hy⟩ := k
  have hc : c = b+Q*x := by omega
  have hq : q = p+Q*y := by omega
  refine ⟨b*y-x*p, ?_⟩
  rw [hc,hq]
  unfold det
  grind

theorem separation {b c p q g t u v r s : Int}
    (hb : b+2 = g*u) (hc : c+2 = g*v)
    (hp : p+2 = t*r) (hq : q+2 = t*s) :
    det b c p q + 2*((q-p)-(c-b)) = g*t*(u*s-v*r) := by
  rw [← shifted,hb,hc,hp,hq]
  unfold det
  grind

theorem common {b c p q g t u v : Int}
    (hb : b+2 = g*u) (hc : c+2 = g*v)
    (hp : p+2 = t*u) (hq : q+2 = t*v) :
    det b c p q = 2*(v-u)*(g-t) := by
  have e : det b c p q = ATG.Wedges.wedge u v g t := by
    unfold det ATG.Wedges.wedge
    rw [← hb,← hc,← hp,← hq]
    grind
  exact e.trans (ATG.Wedges.area u v g t)

/-- In a sorted list of natural cofactors, L gaps greater than d
    would occupy length at least L*(d+1). -/
theorem spaced {d : Nat} (a : Nat) (l : List Nat)
    (h : (a::l).Pairwise (fun g t => g+d < t)) :
    a + l.length*(d+1) ≤ (a::l).getLast (by simp) := by
  induction l generalizing a with
  | nil => simp
  | cons b l ih =>
    obtain ⟨ha,ht⟩ := List.pairwise_cons.mp h
    have h1 := ha b (by simp)
    have h2 := ih b ht
    rw [List.length_cons, Nat.succ_mul, List.getLast_cons (by simp)]
    omega

theorem close {a H d : Nat} {l : List Nat}
    (h : (a::l).Pairwise (fun g t => g < t))
    (cap : (a::l).getLast (by simp) ≤ H)
    (many : H < a + l.length*(d+1)) :
    ∃ g ∈ a::l, ∃ t ∈ a::l, g < t ∧ t ≤ g+d := by
  apply Classical.byContradiction
  intro bad
  have gap : (a::l).Pairwise (fun g t => g+d < t) := by
    apply List.Pairwise.imp_of_mem _ h
    intro g t hg ht hlt
    exact Nat.lt_of_not_ge (fun le => bad ⟨g,hg,t,ht,hlt,le⟩)
  exact Nat.not_le_of_gt many (Nat.le_trans (spaced a l gap) cap)

#print axioms shifted
#print axioms contact
#print axioms separation
#print axioms common
#print axioms spaced
#print axioms close
end ATG.Four
