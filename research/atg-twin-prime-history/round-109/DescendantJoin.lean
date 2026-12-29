import FastPrimeChildJoin
set_option autoImplicit false
namespace DescendantJoin
open FastPrimeChildJoin

/-- A signed affine cofactor with total offset at most three times its
    six-unit multiplier cannot produce a short translated Collatz meeting
    at a large ancestor, unless its multiplier is one. -/
theorem affine_forces_unit {p q s c d t i j h : Nat}
    (hp : p+d=s*q+c) (hc : c+d≤3*s)
    (hq : 5≤q) (hcop : Nat.Coprime s 6)
    (ht : t≤15) (hi : i≤h) (hj : j≤h)
    (meet : run i (p+t)=run j (q+t))
    (big : 100*54^h<p) : s=1 := by
  apply Classical.byContradiction
  intro ns
  obtain ⟨a,B,ha,hB,wo⟩ := word i (p+t)
  obtain ⟨b,C,hb,hC,wt⟩ := word j (q+t)
  have gb : 3^b ≤ (3:Nat)^j := Nat.pow_le_pow_right (by decide) hb
  have hnext : 2^j*(run j (q+t)+1)≤3^j*(q+t+1) := by
    have hh := Nat.mul_le_mul_right (q+t) gb
    calc
      2^j*(run j (q+t)+1) = 3^b*(q+t)+C+2^j := by
        rw [Nat.mul_add,Nat.mul_one,wt]
      _ ≤ 3^j*(q+t)+3^j := by omega
      _ = 3^j*(q+t+1) := by simp only [Nat.mul_add,Nat.mul_one]
  have upper := stretch hi hj hnext
  have low : p≤2^i*(run j (q+t)+1) := by
    have hpos : (1:Nat)≤3^a := Nat.pow_pos (by decide)
    have hh := Nat.mul_le_mul_right (p+t) hpos
    rw [Nat.one_mul] at hh
    calc
      p≤p+t := Nat.le_add_right _ _
      _ ≤3^a*(p+t) := hh
      _ ≤3^a*(p+t)+B+2^i := Nat.le_trans (Nat.le_add_right _ _) (Nat.le_add_right _ _)
      _ = 2^i*(run j (q+t)+1) := by
        calc
          3^a*(p+t)+B+2^i = (2^i*run i (p+t))+2^i := by rw [wo]
          _ = 2^i*(run i (p+t)+1) := by simp only [Nat.mul_add,Nat.mul_one]
          _ = _ := by rw [meet]
  have pbound : p≤3^h*(q+t+1) := Nat.le_trans low upper
  have p5 : p≤5*3^h*q := by
    calc
      p≤3^h*(q+t+1) := pbound
      _ ≤ 3^h*(5*q) := Nat.mul_le_mul_left _ (by omega)
      _ = 5*3^h*q := by ac_rfl
  have nine : 9*s≤2*(s*q) := by
    calc
      9*s=s*9 := by ac_rfl
      _ ≤ s*(2*q) := Nat.mul_le_mul_left _ (by omega)
      _ = 2*(s*q) := by ac_rfl
  have sqp : s*q≤3*p := by omega
  have sqmax : s*q≤15*3^h*q := by
    calc
      s*q≤3*p := sqp
      _ ≤ 3*(5*3^h*q) := Nat.mul_le_mul_left _ p5
      _ = 15*3^h*q := by simp only [←Nat.mul_assoc]
  have hs : s≤15*3^h := Nat.le_of_mul_le_mul_right sqmax (by omega)
  have cross : (2^j*3^a*s)*q+(2^j*3^a*(c+t)+2^j*B)
      = (2^i*3^b)*q+(2^i*3^b*t+2^i*C+2^j*3^a*d) := by
    calc
      (2^j*3^a*s)*q+(2^j*3^a*(c+t)+2^j*B)
          = 2^j*(3^a*(s*q+c+t)+B) := by simp only [Nat.mul_add]; ac_rfl
      _ = 2^j*(3^a*(p+t+d)+B) := by rw [←hp]; ac_rfl
      _ = 2^j*(3^a*(p+t)+B)+2^j*3^a*d := by simp only [Nat.mul_add]; ac_rfl
      _ = 2^i*(2^j*run j (q+t))+2^j*3^a*d := by rw [←wo,meet]; ac_rfl
      _ = (2^i*3^b)*q+(2^i*3^b*t+2^i*C+2^j*3^a*d) := by
          rw [wt]; simp only [Nat.mul_add]; ac_rfl
  have sk := skew (unaligned hcop ns) cross
  have base : (2:Nat)^h*3^h=6^h := (Nat.mul_pow 2 3 h).symm
  have ga : 3^a≤(3:Nat)^h := Nat.pow_le_pow_right (by decide) (Nat.le_trans ha hi)
  have gbh : 3^b≤(3:Nat)^h := Nat.pow_le_pow_right (by decide) (Nat.le_trans hb hj)
  have H1 : 2^j*B≤6^h := by
    rw [←base]; exact Nat.mul_le_mul (Nat.pow_le_pow_right (by decide) hj)
      (Nat.le_trans (Nat.le_trans (Nat.le_add_right B _) hB) (Nat.pow_le_pow_right (by decide) hi))
  have H2 : 2^i*C≤6^h := by
    rw [←base]; exact Nat.mul_le_mul (Nat.pow_le_pow_right (by decide) hi)
      (Nat.le_trans (Nat.le_trans (Nat.le_add_right C _) hC) (Nat.pow_le_pow_right (by decide) hj))
  have H3 : 2^j*3^a≤6^h := by
    rw [←base]; exact Nat.mul_le_mul (Nat.pow_le_pow_right (by decide) hj) ga
  have H4 : 2^i*3^b≤6^h := by
    rw [←base]; exact Nat.mul_le_mul (Nat.pow_le_pow_right (by decide) hi) gbh
  have H5 := Nat.mul_le_mul_right (c+t) H3
  have H6 := Nat.mul_le_mul_right t H4
  have H7 := Nat.mul_le_mul_right d H3
  have qbound : q≤6^h*(c+d+t+t+2) := by
    calc
      q≤(2^j*3^a*(c+t)+2^j*B)+(2^i*3^b*t+2^i*C+2^j*3^a*d) := sk
      _ ≤ (6^h*(c+t)+6^h)+(6^h*t+6^h+6^h*d) :=
        Nat.add_le_add (Nat.add_le_add H5 H1) (Nat.add_le_add (Nat.add_le_add H6 H2) H7)
      _ = 6^h*(c+d+t+t+2) := by simp only [Nat.mul_add]; omega
  have qbound2 : q≤6^h*(77*3^h) := by
    apply Nat.le_trans qbound
    apply Nat.mul_le_mul_left
    have hpos : (1:Nat)≤3^h := Nat.pow_pos (by decide)
    omega
  have pow18 : (6:Nat)^h*3^h=18^h := (Nat.mul_pow 6 3 h).symm
  have qmax : q≤77*18^h := by
    calc
      q≤6^h*(77*3^h) := qbound2
      _ = 77*(6^h*3^h) := by ac_rfl
      _ = 77*18^h := by rw [pow18]
  have pmax : p≤93*54^h := by
    have hpos : (1:Nat)≤18^h := Nat.pow_pos (by decide)
    calc
      p≤3^h*(q+t+1) := pbound
      _ ≤3^h*(93*18^h) := Nat.mul_le_mul_left _ (by omega)
      _ = 93*(3^h*18^h) := by ac_rfl
      _ = 93*54^h := by rw [←Nat.mul_pow]
  omega

#print axioms affine_forces_unit

/-- Finite sequence of genuine proper-child affine steps.  Each multiplier
    is a six-unit at least five; the signed offset is at most two. -/
inductive Descent : Nat → Nat → Nat → Prop
  | zero (p : Nat) : Descent 0 p p
  | next {k p q r b c d : Nat} :
      Descent k p q → 5≤b → Nat.Coprime b 6 → c+d≤2 →
      q+d=b*r+c → Descent (k+1) p r

theorem descent_affine {k p q : Nat} (hp : Descent k p q) :
    ∃ s c d : Nat, p+d=s*q+c ∧ 2*(c+d)≤s ∧ Nat.Coprime s 6 ∧
      1≤s ∧ (k=0 ∨ 2≤s) := by
  induction hp with
  | zero p => exact ⟨1,0,0,by simp,by decide,by decide,by decide,Or.inl rfl⟩
  | @next k p q r b c' d' path hb hcop hc' hs' ih =>
    obtain ⟨s,c,d,hs,hcd,hscop,hspos,hk⟩ := ih
    refine ⟨s*b,c+s*c',d+s*d',?_,?_,hscop.mul_left hcop,?_,Or.inr ?_⟩
    · calc
        p+(d+s*d') = (p+d)+s*d' := by ac_rfl
        _ = (s*q+c)+s*d' := by rw [hs]
        _ = s*(q+d')+c := by simp only [Nat.mul_add]; ac_rfl
        _ = s*(b*r+c')+c := by rw [hs']
        _ = (s*b)*r+(c+s*c') := by simp only [Nat.mul_add]; ac_rfl
    · calc
        2*(c+s*c'+(d+s*d')) = 2*(c+d)+2*(s*(c'+d')) := by
          simp only [Nat.mul_add]; ac_rfl
        _ ≤ s+2*(s*2) := Nat.add_le_add hcd (Nat.mul_le_mul_left 2 (Nat.mul_le_mul_left s hc'))
        _ = 5*s := by omega
        _ ≤ s*b := by
          calc
            5*s = s*5 := by ac_rfl
            _ ≤ s*b := Nat.mul_le_mul_left s hb
    · have hh := Nat.mul_le_mul hspos hb
      omega
    · have hh := Nat.mul_le_mul hspos hb
      omega

/-- Any nonempty proper descent, followed by a displacement of at most
    two (in particular any number of terminal mate swaps), is separated
    from its ancestor at every short translated actual Collatz meeting. -/
theorem descent_no_fast_join {k p q r c' d' t i j h : Nat}
    (hp : Descent k p q) (hk : 0<k)
    (swap : q+d'=r+c') (hswap : c'+d'≤2)
    (hr : 5≤r) (ht : t≤15) (hi : i≤h) (hj : j≤h)
    (big : 100*54^h<p) : run i (p+t) ≠ run j (r+t) := by
  intro meet
  obtain ⟨s,c,d,hs,hcd,hcop,hspos,hn⟩ := descent_affine hp
  have hs2 : 2≤s := by rcases hn with hz|hn; omega; exact hn
  have affine : p+(d+s*d')=s*r+(c+s*c') := by
    calc
      p+(d+s*d') = (p+d)+s*d' := by ac_rfl
      _ = (s*q+c)+s*d' := by rw [hs]
      _ = s*(q+d')+c := by simp only [Nat.mul_add]; ac_rfl
      _ = s*(r+c')+c := by rw [swap]
      _ = s*r+(c+s*c') := by simp only [Nat.mul_add]; ac_rfl
  have offset : (c+s*c')+(d+s*d')≤3*s := by
    calc
      c+s*c'+(d+s*d') = c+d+s*(c'+d') := by simp only [Nat.mul_add]; ac_rfl
      _ ≤ s+s*2 := Nat.add_le_add (by omega) (Nat.mul_le_mul_left s hswap)
      _ = 3*s := by omega
  have one := affine_forces_unit affine offset hr hcop ht hi hj meet big
  omega

#print axioms descent_affine
#print axioms descent_no_fast_join
end DescendantJoin
