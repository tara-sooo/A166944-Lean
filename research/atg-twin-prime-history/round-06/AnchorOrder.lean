import Lean

/-! The two fixed places of the ratio 13/7. The inputs are ordinary natural
    divisibility statements. No primality or distribution oracle is used. -/
namespace ATG.AnchorOrder

theorem cycle {a d q : Nat} (hd : a^d % q = 1) (n : Nat) :
    a^n % q = a^(n%d) % q := by
  have he : a^n = a^(n%d)*(a^d)^(n/d) := by
    rw [← Nat.pow_mul, ← Nat.pow_add, Nat.mod_add_div]
  rw [he, Nat.mul_mod, Nat.pow_mod (a^d), hd, Nat.one_pow, Nat.mul_mod,
      Nat.mod_mod, Nat.mod_mod, ← Nat.mul_mod, Nat.mul_one]

private theorem mod16 (n : Nat) (h : 16 ∣ 13^n - 7^n) : 4 ∣ n := by
  have hn := Nat.pow_le_pow_left (show 7 ≤ 13 by decide) n
  have h1 := cycle (a := 13) (d := 4) (q := 16) (by decide) n
  have h2 := cycle (a := 7) (d := 4) (q := 16) (by decide) n
  rcases (show n%4 = 0 ∨ n%4 = 1 ∨ n%4 = 2 ∨ n%4 = 3 by omega)
    with e|e|e|e
  · exact Nat.dvd_of_mod_eq_zero e
  all_goals rw [e] at h1 h2
  all_goals simp only [Nat.reducePow, Nat.reduceMod] at h1 h2 <;> omega

private theorem mod9 (n : Nat) (h : 9 ∣ 13^n - 7^n) : 3 ∣ n := by
  have hn := Nat.pow_le_pow_left (show 7 ≤ 13 by decide) n
  have h1 := cycle (a := 13) (d := 3) (q := 9) (by decide) n
  have h2 := cycle (a := 7) (d := 3) (q := 9) (by decide) n
  rcases (show n%3 = 0 ∨ n%3 = 1 ∨ n%3 = 2 by omega) with e|e|e
  · exact Nat.dvd_of_mod_eq_zero e
  all_goals rw [e] at h1 h2
  all_goals simp only [Nat.reducePow, Nat.reduceMod] at h1 h2 <;> omega

theorem descend {p t d a : Nat} (hp : 0 < p) (hc : Nat.Coprime p t)
    (h : p^(a+1) ∣ d*(p*t)) : p^a ∣ d := by
  rw [Nat.pow_succ', ← Nat.mul_assoc, Nat.mul_comm d p, Nat.mul_assoc] at h
  exact (hc.pow_left a).dvd_of_dvd_mul_right (Nat.dvd_of_mul_dvd_mul_left hp h)

private theorem factor_two {m : Nat} (hm : 2 ∣ m) :
    ∃ t, Nat.Coprime 2 t ∧ 13^(2*m) - 7^(2*m) = (13^m-7^m)*(2*t) := by
  have x := cycle (a := 13) (d := 2) (q := 4) (by decide) m
  have y := cycle (a := 7) (d := 2) (q := 4) (by decide) m
  rw [Nat.mod_eq_zero_of_dvd hm] at x y
  have ht : ∃ t, 13^m + 7^m = 2*t ∧ t%2 = 1 := by
    refine ⟨(13^m+7^m)/2, ?_⟩
    omega
  obtain ⟨t, ht, ht'⟩ := ht
  have hn := Nat.pow_le_pow_left (show 7 ≤ 13 by decide) m
  refine ⟨t, ?_, ?_⟩
  · unfold Nat.Coprime
    rw [Nat.gcd_rec, ht']
    decide
  · rw [← ht, Nat.mul_comm 2 m, Nat.pow_mul, Nat.pow_mul]
    apply Nat.sub_eq_of_eq_add
    have h1 := Nat.sub_add_cancel hn
    generalize 13^m = u, 7^m = v at *
    grind

private theorem factor_three (m : Nat) :
    ∃ t, Nat.Coprime 3 t ∧ 13^(3*m) - 7^(3*m) = (13^m-7^m)*(3*t) := by
  have x := cycle (a := 13) (d := 1) (q := 3) (by decide) m
  have y := cycle (a := 7) (d := 1) (q := 3) (by decide) m
  rw [Nat.mod_one] at x y
  have hx : 13^m = 3*(13^m/3)+1 := by omega
  have hy : 7^m = 3*(7^m/3)+1 := by omega
  have ht : ∃ t, (13^m)^2 + 13^m*7^m + (7^m)^2 = 3*t ∧ t%3 = 1 := by
    generalize 13^m = u, 7^m = v at *
    generalize u/3 = r, v/3 = s at *
    refine ⟨3*(r^2+r*s+s^2+r+s)+1, ?_, ?_⟩
    · grind
    · omega
  obtain ⟨t, ht, ht'⟩ := ht
  refine ⟨t, ?_, ?_⟩
  · unfold Nat.Coprime
    rw [Nat.gcd_rec, ht']
    decide
  · rw [← ht, Nat.mul_comm 3 m, Nat.pow_mul, Nat.pow_mul]
    apply Nat.sub_eq_of_eq_add
    have h1 := Nat.sub_add_cancel (Nat.pow_le_pow_left (show 7 ≤ 13 by decide) m)
    generalize 13^m = u, 7^m = v at *
    grind

theorem two (a n : Nat) (h : 2^a ∣ 13^n - 7^n) : 2^a ∣ 4*n := by
  induction a generalizing n with
  | zero => simp
  | succ a ih =>
    by_cases ha : 3 ≤ a
    · obtain ⟨j,rfl⟩ := mod16 n (Nat.dvd_trans (Nat.pow_dvd_pow 2
        (show 4 ≤ a+1 by omega)) h)
      rw [show 4*j = 2*(2*j) by omega] at *
      obtain ⟨t,ht,he⟩ := factor_two (m := 2*j) (by omega)
      rw [he] at h
      have hd := ih (2*j) (descend (by decide) ht h)
      rw [Nat.pow_succ', show 4*(2*(2*j)) = 2*(4*(2*j)) by omega]
      exact Nat.mul_dvd_mul_left 2 hd
    · by_cases hl : a ≤ 1
      · exact Nat.dvd_trans (Nat.pow_dvd_pow 2 (show a+1 ≤ 2 by omega)) (Nat.dvd_mul_right 4 n)
      · have he : a = 2 := by omega
        subst a
        have hn := Nat.pow_le_pow_left (show 7 ≤ 13 by decide) n
        have h1 := cycle (a := 13) (d := 2) (q := 4) (by decide) n
        have h2 := cycle (a := 7) (d := 2) (q := 4) (by decide) n
        rcases (show n%2 = 0 ∨ n%2 = 1 by omega) with e|e
        · omega
        rw [e] at h1 h2
        simp only [Nat.reducePow, Nat.reduceMod] at h1 h2 <;> omega

theorem three (a n : Nat) (h : 3^a ∣ 13^n - 7^n) : 3^a ∣ 3*n := by
  induction a generalizing n with
  | zero => simp
  | succ a ih =>
    by_cases ha : 1 ≤ a
    · obtain ⟨j,rfl⟩ := mod9 n (Nat.dvd_trans (Nat.pow_dvd_pow 3
        (show 2 ≤ a+1 by omega)) h)
      obtain ⟨t,ht,he⟩ := factor_three j
      rw [he] at h
      rw [Nat.pow_succ']
      exact Nat.mul_dvd_mul_left 3 (ih j (descend (by decide) ht h))
    · have he : a = 0 := by omega
      subst a
      exact Nat.dvd_mul_right 3 n

theorem mixed (a b n : Nat) (h : 2^a*3^b ∣ 13^n - 7^n) :
    2^a*3^b ∣ 12*n := by
  have u := two a n (Nat.dvd_trans (Nat.dvd_mul_right _ _) h)
  have v := three b n (Nat.dvd_trans (Nat.dvd_mul_left _ _) h)
  apply ((show Nat.Coprime 2 3 by decide).pow a b).mul_dvd_of_dvd_of_dvd
  · rw [show 12*n = 3*(4*n) by omega]
    exact Nat.dvd_trans u (Nat.dvd_mul_left _ _)
  · rw [show 12*n = 4*(3*n) by omega]
    exact Nat.dvd_trans v (Nat.dvd_mul_left _ _)

#print axioms cycle
#print axioms descend
#print axioms two
#print axioms three
#print axioms mixed

end ATG.AnchorOrder
