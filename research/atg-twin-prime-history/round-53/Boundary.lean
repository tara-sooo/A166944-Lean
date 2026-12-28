import PrimeGraph

/-! The graph embeds in the genuine round-02 grammar, including the
    cofactor. Uniqueness is for unordered major labels, not for history lists. -/
namespace ATG.Boundary
open ATG.Envelope ATG.PrimeGraph

private theorem divisor {t n : Nat} (hp : IsPrime n) (ht : 2 ≤ t) (hd : t ∣ n) :
    t = n := by
  obtain ⟨b, hb⟩ := hd
  have hn := hp.1
  have ht' : b < 2 := Nat.lt_of_not_ge (fun h => hp.2 t b ht h hb.symm)
  rcases (show b = 0 ∨ b = 1 by omega) with h|h
  · rw [h, Nat.mul_zero] at hb
    omega
  · rw [h, Nat.mul_one] at hb
    exact hb.symm

private theorem split {t a b : Nat} (hp : IsPrime t) (hd : t ∣ a*b) :
    t ∣ a ∨ t ∣ b := by
  by_cases h : t ∣ a
  · exact .inl h
  have hh := hp.1
  have pos := Nat.gcd_pos_of_pos_left a (show 0 < t by omega)
  have co : t.Coprime a := by
    apply Nat.coprime_iff_gcd_eq_one.mpr
    apply Classical.byContradiction
    intro hne
    have he := divisor hp (show 2 ≤ t.gcd a by omega) (Nat.gcd_dvd_left t a)
    exact h (he ▸ Nat.gcd_dvd_right t a)
  exact .inr (co.dvd_of_dvd_mul_left hd)

theorem onlyMajor {q r b t y : Nat} (hq : IsPrime q) (hr : IsPrime r)
    (hb : 1 ≤ b) (small : b < y) (ht : IsPrime t) (large : y < t) :
    t ∣ q*r*b ↔ t = q ∨ t = r := by
  constructor
  · intro h
    rcases split ht h with hqr|hsmall
    · rcases split ht hqr with hq'|hr'
      · exact .inl (divisor hq ht.1 hq')
      · exact .inr (divisor hr ht.1 hr')
    · have := Nat.le_of_dvd hb hsmall
      omega
  · rintro (rfl|rfl)
    · exact Nat.dvd_trans (Nat.dvd_mul_right _ _) (Nat.dvd_mul_right _ _)
    · exact Nat.dvd_trans (Nat.dvd_mul_left _ _) (Nat.dvd_mul_right _ _)

theorem uniquePair {q r b s t c y : Nat}
    (hq : IsPrime q) (hr : IsPrime r) (hs : IsPrime s) (ht : IsPrime t)
    (hq' : y < q) (ord : q < r) (ord' : s < t)
    (hb : 1 ≤ c) (small : c < y) (eq : q*r*b = s*t*c) :
    q = s ∧ r = t := by
  have a := (onlyMajor hs ht hb small hq hq').mp (by
    rw [← eq]
    exact Nat.dvd_trans (Nat.dvd_mul_right _ _) (Nat.dvd_mul_right _ _))
  have d := (onlyMajor hs ht hb small hr (Nat.lt_trans hq' ord)).mp (by
    rw [← eq]
    exact Nat.dvd_trans (Nat.dvd_mul_left _ _) (Nat.dvd_mul_right _ _))
  omega

theorem graft {p q r b : Nat} (hp : IsPrime p) (res : p%6 = 5)
    (hq : 2 ≤ q) (hr : 2 ≤ r) (hb : 1 ≤ b) (eq : q*r*b = p+2) :
    ∃ A B C, History q A ∧ History r B ∧ History b C ∧ History p (A ++ (B ++ C)) := by
  have hu : UnitSix (q*(r*b)) := by
    rw [← Nat.mul_assoc,eq]
    exact .inl (by omega)
  obtain ⟨uq,urb⟩ := unit_factors hu
  obtain ⟨ur,ub⟩ := unit_factors urb
  obtain ⟨A,hA⟩ := history_exists q uq
  obtain ⟨B,hB⟩ := history_exists r ur
  obtain ⟨C,hC⟩ := history_exists b ub
  have he : p = 6*(p/6)+5 := by omega
  have rb := Nat.mul_le_mul hr hb
  have ee : q*(r*b) = 6*(p/6)+7 := by rw [← Nat.mul_assoc,eq]; omega
  have hc := History.splitLow (he ▸ hp) hq rb ee hA (.product hB hC)
  exact ⟨A,B,C,hA,hB,hC,he.symm ▸ hc⟩

theorem physical {q r : Nat} (hq : q ∈ kids) (hr : r ∈ kids) (lt : q < r)
    (ok : ¬(q = 1783 ∧ r = 1847)) :
    ∃ p b A B C, X < p ∧ p ≤ 2*X ∧ IsPrime p ∧ shifted p = q*r*b ∧
      (∀ t, IsPrime t → Y < t → (t ∣ shifted p ↔ t = q ∨ t = r)) ∧
      History q A ∧ History r B ∧ History b C ∧ History p (A ++ (B ++ C)) := by
  obtain ⟨b,⟨hb,small,lo,hi,res⟩,hp⟩ := (graph hq hr lt).mpr ok
  have pq := (children q hq).2.2.1
  have pr := (children r hr).2.2.1
  have eq : q*r*b = q*r*b-2+2 := by omega
  obtain ⟨A,B,C,h⟩ := graft hp res pq.1 pr.1 hb eq
  have he : shifted (q*r*b-2) = q*r*b := by
    unfold shifted
    rw [if_neg (by omega)]
    exact eq.symm
  refine ⟨_,b,A,B,C,by omega,by omega,hp,he,?_,h⟩
  intro t pt large
  rw [he]
  exact onlyMajor pq pr hb small pt large

#print axioms onlyMajor
#print axioms uniquePair
#print axioms graft
#print axioms physical
end ATG.Boundary
