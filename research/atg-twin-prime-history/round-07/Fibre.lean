import PowerPairs
import StarSeeds

/-! Arithmetic of a single reduced ratio, with the analytic production
    of primes kept separate. The second lift uses the inner primes as
    the reduced factors of two new neighbours. -/
namespace ATG.Fibre

open ATG.Envelope ATG.PowerPairs

theorem capacity {B v : Nat} {gs : List Nat} (h : gs.Nodup) (hv : 0 < v)
    (window : ∀ g ∈ gs, 0 < g ∧ g*v ≤ B+2) :
    gs.length * v ≤ B+2 := by
  apply (Nat.le_div_iff_mul_le hv).mp
  have sub : gs ⊆ (List.range ((B+2)/v)).map Nat.succ := by
    intro g hg
    obtain ⟨pos,le⟩ := window g hg
    have lt := (Nat.le_div_iff_mul_le hv).mpr le
    exact List.mem_map.mpr ⟨g-1, List.mem_range.mpr (by omega), by omega⟩
  simpa using h.length_le_of_subset sub

theorem contacts {u v Q b c g : Nat}
    (hb : b+2 = g*u) (hc : c+2 = g*v) (h : u < v)
    (hg : 1 < g) (hq : Q ∣ v-u) (hr : 2*Q*(v-u) ≤ u) (pos : 2 ≤ b) :
    b < c ∧ c-b = g*(v-u) ∧ Q ∣ c-b ∧ Q*(c-b) ≤ b := by
  have ht := Nat.mul_lt_mul_of_pos_left h (show 0 < g by omega)
  have gap : c-b = g*(v-u) := by rw [Nat.mul_sub, ← hb, ← hc]; omega
  have hh := Nat.mul_le_mul_left g hr
  have move : g*(2*Q*(v-u)) = 2*(Q*(g*(v-u))) := by ac_rfl
  rw [move, ← hb, ← gap] at hh
  exact ⟨by omega, gap, gap.symm ▸ Nat.dvd_mul_left_of_dvd hq g, by omega⟩

theorem inner {b c u v a i j K : Nat} (hi : i+j ≤ K) (hc : Nat.Coprime u v)
    (hb : b+2 = a * mult u v i K) (ht : c+2 = a * mult u v (i+j) K) :
    ∃ g, Nat.gcd (b+2) (c+2) = g ∧ b+2 = g*u^j ∧ c+2 = g*v^j ∧
      Nat.Coprime (u^j) (v^j) :=
  ⟨_, (actual hi hc hb ht).1, (actual hi hc hb ht).2.1,
    (actual hi hc hb ht).2.2, hc.pow j j⟩

theorem split_history {a b k : Nat} {A B : List Nat}
    (ha : History a A) (hb : History b B)
    (hs : 2 ≤ a) (ht : 2 ≤ b) (he : a*b = 6*k+7)
    (hp : IsPrime (6*k+5)) :
    History (6*k+5) (A++B) ∧ ¬IsPrime (6*k+5+2) :=
  ⟨History.splitLow hp hs ht he ha hb, fun h => h.2 a b hs ht he⟩

theorem outer {p q a b c : Nat} (hab : p+2 = a*b)
    (hac : q+2 = a*c) (h : Nat.Coprime b c) :
    Nat.gcd (p+2) (q+2) = a := by
  rw [hab,hac,Nat.gcd_mul_left,h.gcd_eq_one,Nat.mul_one]

theorem different_rows {g t u v b c d e : Nat}
    (hb : b+2 = g*u) (hc : c+2 = g*v)
    (hd : d+2 = t*u) (he : e+2 = t*v)
    (h : u < v) (hg : g < t) : c*d > b*e := by
  have hv := Nat.mul_lt_mul_of_pos_left h (show 0 < t-g by omega)
  rw [Nat.sub_mul,Nat.sub_mul] at hv
  have e1 : (b+2)*(e+2) = (c+2)*(d+2) := by rw [hb,he,hc,hd]; ac_rfl
  have e2 : g*u ≤ t*u := Nat.mul_le_mul_right u (Nat.le_of_lt hg)
  have e3 : g*v ≤ t*v := Nat.mul_le_mul_right v (Nat.le_of_lt hg)
  simp only [Nat.add_mul, Nat.mul_add] at e1
  omega

#print axioms capacity
#print axioms contacts
#print axioms inner
#print axioms split_history
#print axioms outer
#print axioms different_rows

end ATG.Fibre
