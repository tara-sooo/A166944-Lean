import Lean
set_option autoImplicit false
namespace FastPrimeChildJoin

def step (x : Nat) := if x % 2 = 0 then x / 2 else (3*x+1)/2
def run : Nat → Nat → Nat
  | 0, x => x
  | n+1, x => step (run n x)

theorem word (n x : Nat) : ∃ a b : Nat, a ≤ n ∧ b+2^n ≤ 3^n ∧
    2^n * run n x = 3^a*x+b := by
  induction n with
  | zero => exact ⟨0,0,by decide,by decide,by simp [run]⟩
  | succ n ih =>
    obtain ⟨a,b,ha,hb,he⟩ := ih
    let y := run n x
    have hy : 2^n*y=3^a*x+b := he
    have h23 : (2:Nat)^n ≤ 3^n := Nat.pow_le_pow_left (by decide) n
    change ∃ a b : Nat, a ≤ n+1 ∧ b+2^(n+1) ≤ 3^(n+1) ∧
        2^(n+1)*step y = 3^a*x+b
    by_cases ev : y%2=0
    · have ht : 2*step y=y := by simp [step,ev]; omega
      refine ⟨a,b,by omega,?_,?_⟩
      · simp only [Nat.pow_succ]; omega
      · rw [Nat.pow_succ, Nat.mul_assoc, ht, hy]
    · have ht : 2*step y=3*y+1 := by simp [step,ev]; omega
      refine ⟨a+1,3*b+2^n,by omega,?_,?_⟩
      · simp only [Nat.pow_succ]; omega
      · rw [Nat.pow_succ 2, Nat.mul_assoc, ht, Nat.mul_add, Nat.mul_one]
        have t : 2^n*(3*y)=3*(2^n*y) := by ac_rfl
        rw [t,hy,Nat.mul_add,Nat.pow_succ]
        simp [Nat.mul_left_comm,Nat.mul_comm,Nat.add_assoc]

theorem skew {u v x A B : Nat} (ne : u ≠ v) (eq : u*x+A=v*x+B) :
    x ≤ A+B := by
  rcases Nat.lt_or_gt_of_ne ne with h|h
  · have m := Nat.mul_le_mul_right x h
    change (u+1)*x≤v*x at m
    rw [Nat.add_mul,Nat.one_mul] at m
    omega
  · have m := Nat.mul_le_mul_right x h
    change (v+1)*x≤u*x at m
    rw [Nat.add_mul,Nat.one_mul] at m
    omega

theorem unaligned {s i j a b : Nat} (h : Nat.Coprime s 6) (ns : s≠1) :
    2^j*3^a*s ≠ 2^i*3^b := by
  intro eq
  have h23 : Nat.Coprime s (2*3) := h
  have pair := Nat.coprime_mul_iff_right.mp h23
  have h0 : Nat.Coprime s (2^i*3^b) :=
    Nat.coprime_mul_iff_right.mpr ⟨pair.1.pow_right i,pair.2.pow_right b⟩
  apply ns (h0.eq_one_of_dvd ?_)
  rw [←eq]
  exact Nat.dvd_mul_left _ _

theorem stretch {i j h z q : Nat} (hi : i≤h) (hj : j≤h)
    (hz : 2^j*(z+1) ≤ 3^j*(q+1)) :
    2^i*(z+1) ≤ 3^h*(q+1) := by
  obtain ⟨k,hk⟩ := Nat.exists_eq_add_of_le hj
  calc
    2^i*(z+1) ≤ 2^h*(z+1) := Nat.mul_le_mul_right _ (Nat.pow_le_pow_right (by decide) hi)
    _ = 2^k*(2^j*(z+1)) := by rw [hk,Nat.pow_add]; ac_rfl
    _ ≤ 3^k*(3^j*(q+1)) := Nat.mul_le_mul (Nat.pow_le_pow_left (by decide) k) hz
    _ = 3^h*(q+1) := by rw [hk,Nat.pow_add]; ac_rfl

/-- At these actual integer endpoints, a joint early vertex forces cofactor one. -/
theorem fast_forces_unit {p q s i j h : Nat} (hp : p+2=s*q)
    (hcop : Nat.Coprime s 6) (hi : i≤h) (hj : j≤h)
    (meet : run i p = run j q) (big : 5*18^h < p) : s=1 := by
  apply Classical.byContradiction
  intro ns
  obtain ⟨a,B,hai,hB,wo⟩ := word i p
  obtain ⟨b,C,hbj,hC,wt⟩ := word j q
  have cross : (2^j*3^a*s)*q+2^j*B = (2^i*3^b)*q + (2^i*C+2*(2^j*3^a)) := by
    calc
      (2^j*3^a*s)*q+2^j*B = 2^j*(3^a*(p+2)+B) := by
        rw [hp,Nat.mul_add]; ac_rfl
      _ = 2^j*(3^a*p+B)+2*(2^j*3^a) := by
        simp only [Nat.mul_add]; ac_rfl
      _ = 2^i*(2^j*run j q)+2*(2^j*3^a) := by rw [←wo,meet]; ac_rfl
      _ = (2^i*3^b)*q+(2^i*C+2*(2^j*3^a)) := by rw [wt,Nat.mul_add]; ac_rfl
  have base : (2:Nat)^h*3^h=6^h := (Nat.mul_pow 2 3 h).symm
  have ga : 3^a≤(3:Nat)^h := Nat.pow_le_pow_right (by decide) (Nat.le_trans hai hi)
  have gb : 3^b≤(3:Nat)^j := Nat.pow_le_pow_right (by decide) hbj
  have H1 : 2^j*B≤6^h := by
    rw [←base]; exact Nat.mul_le_mul (Nat.pow_le_pow_right (by decide) hj)
      (Nat.le_trans (Nat.le_trans (Nat.le_add_right B _) hB) (Nat.pow_le_pow_right (by decide) hi))
  have H2 : 2^i*C≤6^h := by
    rw [←base]; exact Nat.mul_le_mul (Nat.pow_le_pow_right (by decide) hi)
      (Nat.le_trans (Nat.le_trans (Nat.le_add_right C _) hC) (Nat.pow_le_pow_right (by decide) hj))
  have H3 : 2^j*3^a≤6^h := by
    rw [←base]; exact Nat.mul_le_mul (Nat.pow_le_pow_right (by decide) hj) ga
  have hq : q≤4*6^h := by
    have z := skew (unaligned hcop ns) cross
    omega
  have hnext : 2^j*(run j q+1)≤3^j*(q+1) := by
    have hh := Nat.mul_le_mul_right q gb
    rw [Nat.mul_add,Nat.mul_one,wt,Nat.mul_add,Nat.mul_one]
    omega
  have upper := stretch hi hj hnext
  have low : p≤2^i*(run j q+1) := by
    have hpos : (1:Nat)≤3^a := Nat.pow_pos (by decide)
    have hh := Nat.mul_le_mul_right p hpos
    rw [Nat.one_mul] at hh
    rw [Nat.mul_add,Nat.mul_one,←meet,wo]
    exact Nat.le_trans (Nat.le_trans hh (Nat.le_add_right _ _)) (Nat.le_add_right _ _)
  have one6 : (1:Nat)≤6^h := Nat.pow_pos (by decide)
  have top : 3^h*(q+1) ≤ 3^h*(5*6^h) := Nat.mul_le_mul_left _ (by omega)
  have e : (3:Nat)^h*(5*6^h)=5*18^h := by
    have t : (18:Nat)^h=3^h*6^h := Nat.mul_pow 3 6 h
    rw [t]; ac_rfl
  omega

#print axioms word
#print axioms skew
#print axioms unaligned
#print axioms stretch
#print axioms fast_forces_unit

theorem four_template (k : Nat) : run 4 (16*k+8)=run 4 (16*k+10) := by
  have he (v : Nat) : step (2*v)=v := by simp [step]
  have ho (v : Nat) : step (2*v+1)=3*v+2 := by
    simp only [step]; split <;> omega
  have a1 : step (16*k+8)=8*k+4 := by
    have e : 16*k+8=2*(8*k+4) := by omega
    rw [e,he]
  have a2 : step (8*k+4)=4*k+2 := by
    have e : 8*k+4=2*(4*k+2) := by omega
    rw [e,he]
  have a3 : step (4*k+2)=2*k+1 := by
    have e : 4*k+2=2*(2*k+1) := by omega
    rw [e,he]
  have b1 : step (16*k+10)=8*k+5 := by
    have e : 16*k+10=2*(8*k+5) := by omega
    rw [e,he]
  have b2 : step (8*k+5)=12*k+8 := by
    have e : 8*k+5=2*(4*k+2)+1 := by omega
    rw [e,ho]; omega
  have b3 : step (12*k+8)=6*k+4 := by
    have e : 12*k+8=2*(6*k+4) := by omega
    rw [e,he]
  have b4 : step (6*k+4)=3*k+2 := by
    have e : 6*k+4=2*(3*k+2) := by omega
    rw [e,he]
  change step (step (step (step (16*k+8))))=step (step (step (step (16*k+10))))
  rw [a1,a2,a3,ho,b1,b2,b3,b4]

theorem choose_translation (p : Nat) : ∃ t k, t≤15 ∧ p+t=16*k+8 := by
  by_cases h : p%16≤8
  · exact ⟨8-p%16,p/16,by omega,by omega⟩
  · exact ⟨24-p%16,p/16+1,by omega,by omega⟩

theorem translated_four_forces_unit {p q s t : Nat} (hp : p+2=s*q)
    (hcop : Nat.Coprime s 6) (ht : t≤15)
    (meet : run 4 (p+t)=run 4 (q+t)) (big : 225000<p) : s=1 := by
  apply Classical.byContradiction
  intro ns
  obtain ⟨a,B,ha,hB,wo⟩ := word 4 (p+t)
  obtain ⟨b,C,hb,hC,wt⟩ := word 4 (q+t)
  have ga : 3^a≤81 := Nat.pow_le_pow_right (by decide) ha
  have gb : 3^b≤81 := Nat.pow_le_pow_right (by decide) hb
  have gB : B≤65 := by omega
  have gC : C≤65 := by omega
  have m : 3^a*(p+t)+B=3^b*(q+t)+C := by rw [←wo,←wt,meet]
  have e : (3^a*s)*q+(3^a*t+B) = (3^b)*q+(3^b*t+C+2*3^a) := by
    calc
      (3^a*s)*q+(3^a*t+B) = 3^a*((p+2)+t)+B := by rw [hp,Nat.mul_add]; ac_rfl
      _ = (3^a*(p+t)+B)+2*3^a := by simp only [Nat.mul_add]; ac_rfl
      _ = 3^b*q+(3^b*t+C+2*3^a) := by rw [m,Nat.mul_add]; ac_rfl
  have un : 3^a*s ≠ 3^b := by
    simpa only [Nat.pow_zero,Nat.one_mul] using (unaligned (i:=0) (j:=0) (a:=a) (b:=b) hcop ns)
  have sk := skew un e
  have atmax := Nat.mul_le_mul ga ht
  have btmax := Nat.mul_le_mul gb ht
  have hq : q≤2754 := by omega
  have qsum : q+t≤2769 := by omega
  have sup := Nat.mul_le_mul gb qsum
  have hpos : (1:Nat)≤3^a := Nat.pow_pos (by decide)
  have low := Nat.mul_le_mul_right (p+t) hpos
  rw [Nat.one_mul] at low
  exact (by omega : False)

theorem label_iff_four {p : Nat} (L : Nat → Prop)
    (hu : Nat.Coprime (p+2) 6) (hp : 225000<p) :
    L (p+2) ↔ ∃ q s t : Nat, L q ∧ p+2=s*q ∧ t≤15 ∧
      run 4 (p+t)=run 4 (q+t) := by
  constructor
  · intro h
    obtain ⟨t,k,ht,he⟩ := choose_translation p
    refine ⟨p+2,1,t,h,by simp,ht,?_⟩
    have h2 : p+2+t=16*k+10 := by omega
    rw [he,h2]; exact four_template k
  · rintro ⟨q,s,t,hq,hs,ht,hm⟩
    have hprod : Nat.Coprime (s*q) 6 := hs ▸ hu
    have one := translated_four_forces_unit hs hprod.coprime_mul_right ht hm hp
    rw [one,Nat.one_mul] at hs
    rwa [hs]

def primeLabel (n : Nat) : Prop :=
  2≤n ∧ ∀ d : Nat, d∣n → d=1 ∨ d=n

theorem prime_iff_four {p : Nat} (hu : Nat.Coprime (p+2) 6) (hp : 225000<p) :
    primeLabel (p+2) ↔ ∃ q s t : Nat, primeLabel q ∧ p+2=s*q ∧ t≤15 ∧
      run 4 (p+t)=run 4 (q+t) := label_iff_four primeLabel hu hp

#print axioms four_template
#print axioms choose_translation
#print axioms translated_four_forces_unit
#print axioms label_iff_four
#print axioms prime_iff_four
end FastPrimeChildJoin
