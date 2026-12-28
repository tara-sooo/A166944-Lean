import FixedFiveGate

/-! The finite characteristic-two kernel of the real gap-two map.
    All prime lists below are given or supplied by arithmetic existence,
    and the integer Gamma is the exact paper specification. -/
namespace ATG.TwinSquareParity

open ATG.Envelope ATG.FiveGate

def image (F : Nat → List Nat) (xs : List Nat) : List Nat := xs.flatMap F
def gammaImage (F : Nat → List Nat) (xs : List Nat) : List Nat :=
  image (fun q => q :: F q) xs
def EvenList (xs : List Nat) : Prop := ∀q, xs.count q % 2 = 0

theorem count_gammaImage (F : Nat → List Nat) (xs : List Nat) (q : Nat) :
    (gammaImage F xs).count q = xs.count q + (image F xs).count q := by
  induction xs with
  | nil => rfl
  | cons x xs ih =>
    simp only [gammaImage, image, List.flatMap_cons, List.count_append, List.count_cons] at ih ⊢
    omega

theorem count_image_gamma (F : Nat → List Nat) (xs : List Nat) (q : Nat) :
    (image F (gammaImage F xs)).count q =
      (image F xs).count q + (image F (image F xs)).count q := by
  induction xs with
  | nil => rfl
  | cons x xs ih =>
    simp only [gammaImage, image, List.flatMap_cons, List.flatMap_append,
      List.count_append] at ih ⊢
    omega

/-- Over parity, the two cross occurrences of F cancel exactly. -/
theorem count_gamma_twice (F : Nat → List Nat) (xs : List Nat) (q : Nat) :
    (gammaImage F (gammaImage F xs)).count q =
      xs.count q + 2*(image F xs).count q + (image F (image F xs)).count q := by
  rw [count_gammaImage, count_gammaImage, count_image_gamma]
  omega

theorem parity_gamma_twice (F : Nat → List Nat) (xs : List Nat) (q : Nat) :
    (gammaImage F (gammaImage F xs)).count q % 2 =
      (xs.count q + (image F (image F xs)).count q) % 2 := by
  rw [count_gamma_twice]
  omega

theorem count_image_erase (F : Nat → List Nat) {xs : List Nat} {p : Nat}
    (hp : p∈xs) (q : Nat) :
    (image F xs).count q = (F p).count q + (image F (xs.erase p)).count q := by
  have h := (List.Perm.flatMap_right F (List.perm_cons_erase hp)).count_eq q
  simpa only [image,List.flatMap_cons,List.count_append] using h

/-- Any doubled occurrence cancels even after an arbitrary child map. -/
theorem even_image (F : Nat → List Nat) (xs : List Nat) (he : EvenList xs) :
    EvenList (image F xs) := by
  have aux : ∀ n : Nat, ∀ ys : List Nat, ys.length=n →
      EvenList ys → EvenList (image F ys) := by
    intro n
    induction n using Nat.strongRecOn with
    | ind n ih =>
      intro ys hn hey q
      cases ys with
      | nil => rfl
      | cons p ps =>
        have hc := hey p
        rw [List.count_cons_self] at hc
        have hp : p∈ps := List.count_pos_iff.mp (by omega)
        let zs := ps.erase p
        have hl : zs.length < n := by
          dsimp [zs]
          have le := List.length_erase_le (a:=p) (l:=ps)
          simp only [List.length_cons] at hn
          omega
        have hez : EvenList zs := by
          intro t
          by_cases ht : t=p
          · subst t
            dsimp [zs]
            rw [List.count_erase_self]
            omega
          · dsimp [zs]
            rw [List.count_erase_of_ne ht]
            have hh := hey t
            rw [List.count_cons_of_ne (Ne.symm ht)] at hh
            exact hh
        have hz := ih zs.length hl zs rfl hez q
        have hps : (image F ps).count q = (F p).count q + (image F zs).count q := count_image_erase F hp q
        change (image F (p::ps)).count q % 2=0
        simp only [image,List.flatMap_cons,List.count_append] at hps hz ⊢
        omega
  exact aux xs.length xs rfl he

theorem parity_image_congr (F : Nat → List Nat) {xs ys : List Nat}
    (h : ∀q, xs.count q % 2=ys.count q % 2) :
    ∀q, (image F xs).count q % 2=(image F ys).count q % 2 := by
  have he : EvenList (xs++ys) := by
    intro q
    rw [List.count_append]
    have hh := h q
    omega
  intro q
  have h' := even_image F (xs++ys) he q
  simp only [image,List.flatMap_append,List.count_append] at h' ⊢
  omega

/-- Abstract properties of the given genuine prime-child lists. -/
structure ChildRule (F : Nat → List Nat) (Valid Terminal : Nat → Prop) : Prop where
  valid_child : ∀{p}, Valid p → ∀q∈F p, Valid q
  terminal_pair : ∀{p}, Valid p → Terminal p →
    ∃q, Valid q ∧ Terminal q ∧ F p=[q] ∧ F q=[p]
  nonterminal_lt : ∀{p}, Valid p → ¬ Terminal p → ∀q∈F p, q<p

theorem maximal_nonterminal (T : Nat → Prop) (xs : List Nat)
    (h : ∃q∈xs, ¬T q) :
    ∃q∈xs, ¬T q ∧ ∀p∈xs, ¬T p → p≤q := by
  classical
  induction xs with
  | nil => simp at h
  | cons p ps ih =>
    by_cases ht : ∃q∈ps, ¬T q
    · obtain ⟨q,hq,hnq,hmax⟩ := ih ht
      by_cases hp : T p
      · refine ⟨q,by simp [hq],hnq,?_⟩
        intro x hx hn
        rcases List.mem_cons.mp hx with e|hm
        · subst x; exact False.elim (hn hp)
        · exact hmax x hm hn
      · rcases Nat.le_total p q with le|ge
        · refine ⟨q,by simp [hq],hnq,?_⟩
          intro x hx hn
          rcases List.mem_cons.mp hx with e|hm
          · subst x; exact le
          · exact hmax x hm hn
        · refine ⟨p,by simp,hp,?_⟩
          intro x hx hn
          rcases List.mem_cons.mp hx with e|hm
          · subst x; exact Nat.le_refl _
          · exact Nat.le_trans (hmax x hm hn) ge
    · obtain ⟨q,hq,hnt⟩ := h
      rcases List.mem_cons.mp hq with e|hm
      · subst q
        refine ⟨p,by simp,hnt,?_⟩
        intro x hx hn
        rcases List.mem_cons.mp hx with e|hm
        · subst x; exact Nat.le_refl _
        · exact False.elim (ht ⟨x,hm,hn⟩)
      · exact False.elim (ht ⟨q,hm,hnt⟩)

theorem terminal_image_twice {F V T} (r : ChildRule F V T)
    {p : Nat} (hp : V p) (ht : T p) :
    image F (F p)=[p] := by
  obtain ⟨q,hq,hqt,e1,e2⟩ := r.terminal_pair hp ht
  simp [image,e1,e2]

theorem nonterminal_not_reached {F V T} (r : ChildRule F V T)
    {p q : Nat} (hp : V p) (hnq : ¬T q) (hl : T p ∨ p≤q) :
    q ∉ image F (F p) := by
  intro hm
  by_cases ht : T p
  · rw [terminal_image_twice r hp ht] at hm
    have e : q=p := by simpa using hm
    exact hnq (e ▸ ht)
  · have le := hl.resolve_left ht
    obtain ⟨x,hx,hqx⟩ := List.mem_flatMap.mp hm
    have hvx := r.valid_child hp x hx
    have lx := r.nonterminal_lt hp ht x hx
    by_cases htx : T x
    · obtain ⟨y,hy,hty,e1,e2⟩ := r.terminal_pair hvx htx
      rw [e1] at hqx
      have e : q=y := by simpa using hqx
      exact hnq (e ▸ hty)
    · have lq := r.nonterminal_lt hvx htx q hqx
      omega

theorem image_twice_terminals {F V T} (r : ChildRule F V T)
    (xs : List Nat) (h : ∀p∈xs, V p ∧ T p) :
    image F (image F xs)=xs := by
  induction xs with
  | nil => rfl
  | cons p ps ih =>
    have hp := h p (by simp)
    have hs : ∀q∈ps, V q ∧ T q := fun q hq => h q (by simp [hq])
    change image F (F p ++ image F ps)=p::ps
    have eq : image F (F p ++ image F ps)=
        image F (F p)++image F (image F ps) := List.flatMap_append
    rw [eq,terminal_image_twice r hp.1 hp.2,ih hs]
    rfl

/-- For a squarefree label list, the kernel of Id+F^2 consists
    exactly of subsets of the genuine terminal labels. -/
theorem squarefree_parity_kernel {F V T} (r : ChildRule F V T)
    (xs : List Nat) (hv : ∀p∈xs,V p) (hd : xs.Nodup) :
    EvenList (gammaImage F (gammaImage F xs)) ↔ ∀q∈xs,T q := by
  classical
  constructor
  · intro he q hq
    by_cases ht : T q
    · exact ht
    · obtain ⟨m,hm,hnm,hmax⟩ := maximal_nonterminal T xs ⟨q,hq,ht⟩
      have hn : m ∉ image F (image F xs) := by
        intro hx
        obtain ⟨u,hu,hmu⟩ := List.mem_flatMap.mp hx
        obtain ⟨p,hp,hup⟩ := List.mem_flatMap.mp hu
        have hl : T p ∨ p≤m := by
          by_cases htp : T p
          · exact Or.inl htp
          · exact Or.inr (hmax p hp htp)
        exact nonterminal_not_reached r (hv p hp) hnm hl
          (List.mem_flatMap.mpr ⟨u,hup,hmu⟩)
      have hcount := hd.count (a:=m)
      rw [if_pos hm] at hcount
      have hz := List.count_eq_zero.mpr hn
      have hh := he m
      rw [parity_gamma_twice,hcount,hz] at hh
      exact False.elim (by omega)
  · intro ht q
    rw [parity_gamma_twice,image_twice_terminals r xs (fun p hp => ⟨hv p hp,ht p hp⟩)]
    omega

/-- A supplied squarefree parity representative of any multiset has
    the same Gamma^2 parity output, with no loss from repeated factors. -/
theorem parity_kernel_with_representative {F V T} (r : ChildRule F V T)
    (xs ks : List Nat) (hv : ∀p∈xs,V p) (hk : ks.Nodup)
    (he : ∀q,xs.count q%2=ks.count q%2) :
    EvenList (gammaImage F (gammaImage F xs)) ↔ ∀q∈ks,T q := by
  have hvk : ∀q∈ks,V q := by
    intro q hq
    have hh := he q
    rw [hk.count,if_pos hq] at hh
    exact hv q (List.count_pos_iff.mp (by omega))
  have h1 := parity_image_congr (fun q => q::F q) he
  have h2 := parity_image_congr (fun q => q::F q) h1
  change (∀q, (gammaImage F (gammaImage F xs)).count q%2=0) ↔ _
  have hh : (∀q, (gammaImage F (gammaImage F xs)).count q%2=0) ↔
      EvenList (gammaImage F (gammaImage F ks)) := by
    constructor <;> intro h q
    · exact (h2 q).symm.trans (h q)
    · exact (h2 q).trans (h q)
  exact hh.trans (squarefree_parity_kernel r ks hvk hk)

/-! Connection to the actual lawful prime-child lists and integer square
    readout. No factor-finding operation is used. -/

def ValidPrime (p : Nat) : Prop := IsPrime p ∧ UnitSix p
def TwinTerminal (p : Nat) : Prop := IsPrime (eligible p)

structure PrimeChildData (F : Nat → List Nat) : Prop where
  prod_eq : ∀{p}, ValidPrime p → (F p).prod=eligible p
  valid_child : ∀{p}, ValidPrime p → ∀q∈F p, ValidPrime q

theorem valid_prime_ge {p} (h : ValidPrime p) : 5 ≤ p :=
  prime_ge_five h.1 h.2

theorem list_prod_pos {xs : List Nat} (h : ∀q∈xs,ValidPrime q) : 0 < xs.prod := by
  induction xs with
  | nil => decide
  | cons q qs ih =>
    have hq := valid_prime_ge (h q (by simp))
    exact Nat.mul_pos (by omega) (ih (fun x hx => h x (by simp [hx])))

theorem nonempty_prod_ge {xs : List Nat} (h : ∀q∈xs,ValidPrime q)
    (hne : xs≠[]) : 5≤xs.prod := by
  cases xs with
  | nil => exact False.elim (hne rfl)
  | cons q qs =>
    have hr := valid_prime_ge (h q (by simp))
    have hs := list_prod_pos (xs:=qs) (fun x hx => h x (by simp [hx]))
    have hm := Nat.mul_le_mul_left q (show 1≤qs.prod from hs)
    simp only [Nat.mul_one] at hm
    exact Nat.le_trans hr hm

theorem prod_erase_factor {p : Nat} {xs : List Nat} (h : p∈xs) :
    xs.prod=p*(xs.erase p).prod := by
  induction xs with
  | nil => simp at h
  | cons q qs ih =>
    by_cases e : q=p
    · subst q; rw [List.erase_cons_head,List.prod_cons]
    · have hp : p∈qs := by
        rcases List.mem_cons.mp h with he|hp
        · exact False.elim (e he.symm)
        · exact hp
      rw [List.erase_cons_tail (by simpa using e),List.prod_cons,List.prod_cons,ih hp]
      ac_rfl

theorem prime_product_singleton {xs : List Nat} (h : ∀q∈xs,ValidPrime q)
    (hp : IsPrime xs.prod) : xs=[xs.prod] := by
  cases xs with
  | nil =>
    have := hp.1
    simp at this
  | cons q qs =>
    have hq := valid_prime_ge (h q (by simp))
    by_cases he : qs=[]
    · subst qs; simp
    · have hb := nonempty_prod_ge (fun x hx => h x (by simp [hx])) he
      exact False.elim (hp.2 q qs.prod (by omega) (by omega) rfl)

theorem eligible_involutive {p : Nat} (hp : 5≤p) (hu : UnitSix p) :
    eligible (eligible p)=p := by
  unfold eligible UnitSix at *
  split <;> split <;> omega

theorem actual_child_rule {F : Nat → List Nat} (d : PrimeChildData F) :
    ChildRule F ValidPrime TwinTerminal := by
  refine ⟨d.valid_child, ?_, ?_⟩
  · intro p hp ht
    have eq : (F p).prod=eligible p := d.prod_eq hp
    have e : F p=[eligible p] := by
      have h := prime_product_singleton (d.valid_child hp) (eq.symm ▸ ht)
      rw [eq] at h
      exact h
    have qv : ValidPrime (eligible p) := d.valid_child hp _ (by simp [e])
    have elig := eligible_involutive (valid_prime_ge hp) hp.2
    have qt : TwinTerminal (eligible p) := by
      unfold TwinTerminal
      rw [elig]
      exact hp.1
    have e2 : F (eligible p)=[p] := by
      have eq2 := d.prod_eq qv
      rw [elig] at eq2
      have hh := prime_product_singleton (d.valid_child qv) (eq2.symm ▸ hp.1)
      rw [eq2] at hh
      exact hh
    exact ⟨eligible p,qv,qt,e,e2⟩
  · intro p hp ht q hq
    have eq := prod_erase_factor hq
    have dprod := d.prod_eq hp
    have hv : ∀x∈(F p).erase q, ValidPrime x :=
      fun x hx => d.valid_child hp x (List.mem_of_mem_erase hx)
    have hne : (F p).erase q≠[] := by
      intro he
      rw [he] at eq
      simp at eq
      have hprime := (d.valid_child hp q hq).1
      unfold TwinTerminal at ht
      exact ht ((dprod.symm.trans eq) ▸ hprime)
    have hrest := nonempty_prod_ge hv hne
    have hm := Nat.mul_le_mul_left q hrest
    rw [← eq,dprod] at hm
    have hp5 := valid_prime_ge hp
    unfold eligible at hm
    split at hm <;> omega

/-- The paper's multiplicative Gamma evaluated on the image of a
    supplied prime list: literal integer product, not just parity. -/
theorem gammaImage_prod {Gamma F} (g : GammaRule Gamma)
    (d : PrimeChildData F) (xs : List Nat) (h : ∀q∈xs,ValidPrime q) :
    (gammaImage F xs).prod=Gamma xs.prod := by
  induction xs with
  | nil => exact g.one.symm
  | cons q qs ih =>
    have hq := h q (by simp)
    have hs : ∀x∈qs,ValidPrime x := fun x hx => h x (by simp [hx])
    simp only [gammaImage,image,List.flatMap_cons,List.prod_append,List.prod_cons] at ih ⊢
    rw [d.prod_eq hq,ih hs,g.mul hq.2 (list_unit (fun x hx => (hs x hx).2)),g.prime_value hq.1 hq.2]

theorem gammaImage_valid {F} (d : PrimeChildData F) {xs : List Nat}
    (h : ∀q∈xs,ValidPrime q) : ∀q∈gammaImage F xs,ValidPrime q := by
  intro q hq
  obtain ⟨p,hp,hqp⟩ := List.mem_flatMap.mp hq
  rcases List.mem_cons.mp hqp with e|hm
  · subst q; exact h p hp
  · exact d.valid_child (h p hp) q hm

theorem gamma_twice_prod {Gamma F} (g : GammaRule Gamma) (d : PrimeChildData F)
    (xs : List Nat) (h : ∀q∈xs,ValidPrime q) :
    (gammaImage F (gammaImage F xs)).prod=iter Gamma 2 xs.prod := by
  rw [gammaImage_prod g d _ (gammaImage_valid d h),gammaImage_prod g d xs h]
  rfl

/-- A supplied valid prime list is unique up to permutation, by ordinary
    prime divisibility. These lemmas connect parity to integer squares. -/
theorem prime_divisor_eq_one_or_self {p d : Nat} (hp : IsPrime p)
    (hd : d∣p) : d=1 ∨ d=p := by
  obtain ⟨k,e⟩ := hd
  by_cases h1 : d=1
  · exact Or.inl h1
  · right
    have hd0 : d≠0 := by
      intro hz
      subst d
      have := hp.1
      simp at e
      omega
    have hk : k=1 := by
      by_cases hk1 : k=1
      · exact hk1
      · have hk0 : k≠0 := by
          intro hz
          subst k
          have := hp.1
          simp at e
          omega
        exact False.elim (hp.2 d k (by omega) (by omega) e.symm)
    rw [hk,Nat.mul_one] at e
    exact e.symm

theorem distinct_prime_coprime {p q : Nat} (hp : IsPrime p) (hq : IsPrime q)
    (hne : p≠q) : p.Coprime q := by
  change p.gcd q=1
  rcases prime_divisor_eq_one_or_self hp (Nat.gcd_dvd_left p q) with h|h
  · exact h
  · rcases prime_divisor_eq_one_or_self hq (Nat.gcd_dvd_right p q) with h'|h'
    · have e := h.symm.trans h'
      have := hp.1
      omega
    · exact False.elim (hne (h.symm.trans h'))

theorem prime_dvd_list {p : Nat} (hp : IsPrime p) (xs : List Nat)
    (h : ∀q∈xs,ValidPrime q) (hd : p∣xs.prod) : p∈xs := by
  induction xs with
  | nil =>
    have e := Nat.dvd_one.mp hd
    have := hp.1
    omega
  | cons q qs ih =>
    by_cases e : p=q
    · exact List.mem_cons.mpr (Or.inl e)
    · have hc := distinct_prime_coprime hp (h q (by simp)).1 e
      have hh := hc.dvd_of_dvd_mul_left hd
      exact List.mem_cons.mpr (Or.inr (ih (fun x hx => h x (by simp [hx])) hh))

theorem prime_list_perm (xs ys : List Nat)
    (hx : ∀q∈xs,ValidPrime q) (hy : ∀q∈ys,ValidPrime q)
    (he : xs.prod=ys.prod) : xs.Perm ys := by
  induction xs generalizing ys with
  | nil =>
    by_cases h : ys=[]
    · subst ys; exact List.Perm.nil
    · have hg := nonempty_prod_ge hy h
      simp at he
      omega
  | cons p ps ih =>
    have hp := hx p (by simp)
    have dp : p∣ys.prod := by
      refine ⟨ps.prod,?_⟩
      exact he.symm
    have hm := prime_dvd_list hp.1 ys hy dp
    have hep := prod_erase_factor hm
    have heq : p*ps.prod=p*(ys.erase p).prod := he.trans hep
    have hpos : 0<p := by have := hp.1.1; omega
    have htail := Nat.mul_left_cancel hpos heq
    have per := ih (ys.erase p) (fun q hq => hx q (by simp [hq]))
      (fun q hq => hy q (List.mem_of_mem_erase hq)) htail
    exact (List.Perm.cons p per).trans (List.perm_cons_erase hm).symm

theorem square_of_even_list (xs : List Nat) (he : EvenList xs) :
    ∃m : Nat, xs.prod=m*m := by
  have aux : ∀ n : Nat, ∀ ys : List Nat, ys.length=n →
      EvenList ys → ∃ m : Nat, ys.prod=m*m := by
    intro n
    induction n using Nat.strongRecOn with
    | ind n ih =>
      intro ys hn hey
      cases ys with
      | nil => exact ⟨1,rfl⟩
      | cons p ps =>
        have hc := hey p
        rw [List.count_cons_self] at hc
        have hp : p∈ps := List.count_pos_iff.mp (by omega)
        let zs := ps.erase p
        have hl : zs.length < n := by
          dsimp [zs]
          have le := List.length_erase_le (a:=p) (l:=ps)
          simp only [List.length_cons] at hn
          omega
        have hez : EvenList zs := by
          intro t
          by_cases ht : t=p
          · subst t
            dsimp [zs]
            rw [List.count_erase_self]
            omega
          · dsimp [zs]
            rw [List.count_erase_of_ne ht]
            have hh := hey t
            rw [List.count_cons_of_ne (Ne.symm ht)] at hh
            exact hh
        obtain ⟨m,hm⟩ := ih zs.length hl zs rfl hez
        have eq : ps.prod=p*zs.prod := prod_erase_factor hp
        refine ⟨p*m,?_⟩
        rw [List.prod_cons,eq,hm]
        ac_rfl
  exact aux xs.length xs rfl he

theorem square_iff_even_list (xs : List Nat) (hx : ∀q∈xs,ValidPrime q) :
    (∃m : Nat, xs.prod=m*m) ↔ EvenList xs := by
  constructor
  · rintro ⟨m,hm⟩
    have hu := list_unit (fun q hq => (hx q hq).2)
    rw [hm] at hu
    have um := (unit_factors hu).1
    obtain ⟨ys,hy,hs⟩ := prime_list_exists m um
    have eq : xs.prod=(ys++ys).prod := by rw [List.prod_append,hy,hm]
    have perm := prime_list_perm xs (ys++ys) hx
      (fun q hq => by rcases List.mem_append.mp hq with hq|hq <;> exact hs q hq) eq
    intro q
    rw [perm.count_eq,List.count_append]
    omega
  · exact square_of_even_list xs

theorem parity_representative (xs : List Nat) :
    ∃ks : List Nat, ks.Nodup ∧ ∀q,xs.count q%2=ks.count q%2 := by
  induction xs with
  | nil => exact ⟨[],by simp,by intro q; rfl⟩
  | cons p ps ih =>
    obtain ⟨ks,hn,he⟩ := ih
    by_cases hp : p∈ks
    · refine ⟨ks.erase p, List.Nodup.erase p hn, ?_⟩
      intro q
      by_cases e : q=p
      · subst q
        have hc := hn.count (a:=p)
        rw [if_pos hp] at hc
        have hh := he p
        rw [List.count_cons_self,List.count_erase_self,hc]
        omega
      · rw [List.count_cons_of_ne (Ne.symm e),List.count_erase_of_ne e]
        exact he q
    · refine ⟨p::ks,List.nodup_cons.mpr ⟨hp,hn⟩,?_⟩
      intro q
      by_cases e : q=p
      · subst q
        rw [List.count_cons_self,List.count_cons_self]
        have hh := he p
        omega
      · rw [List.count_cons_of_ne (Ne.symm e),List.count_cons_of_ne (Ne.symm e)]
        exact he q

/-- Integer square readout on any supplied actual prime-factor list.
    Odd multiplicity of a genuine nonterminal is exactly the obstruction. -/
theorem actual_square_kernel {Gamma F} (g : GammaRule Gamma) (d : PrimeChildData F)
    (xs : List Nat) (h : ∀q∈xs,ValidPrime q) :
    (∃m : Nat, iter Gamma 2 xs.prod=m*m) ↔
      ∀q, xs.count q%2=1 → TwinTerminal q := by
  rw [← gamma_twice_prod g d xs h,
      square_iff_even_list _ (gammaImage_valid d (gammaImage_valid d h))]
  obtain ⟨ks,hk,he⟩ := parity_representative xs
  rw [parity_kernel_with_representative (actual_child_rule d) xs ks h hk he]
  constructor
  · intro ht q hodd
    have hc := he q
    have hq : q∈ks := by
      by_cases hmem : q∈ks
      · exact hmem
      · have hzero := List.count_eq_zero.mpr hmem
        rw [hzero,Nat.zero_mod] at hc
        omega
    exact ht q hq
  · intro ht q hq
    apply ht q
    have hc := hk.count (a:=q)
    rw [if_pos hq] at hc
    rw [he q,hc]

/-! Existence and uniqueness of the specified map can also be closed
    without a computational prime-list extraction: use classical choice
    of the arithmetic existence witness and the proved permutation law. -/

noncomputable def chosenPrimes (n : Nat) : List Nat := by
  classical
  exact if h : UnitSix n then Classical.choose (prime_list_exists n h) else []

theorem chosenPrimes_data {n : Nat} (hu : UnitSix n) :
    (chosenPrimes n).prod=n ∧ ∀q∈chosenPrimes n,ValidPrime q := by
  classical
  unfold chosenPrimes
  rw [dif_pos hu]
  exact Classical.choose_spec (prime_list_exists n hu)

theorem perm_prod_nat {xs ys : List Nat} (h : xs.Perm ys) :
    xs.prod=ys.prod := by
  induction h with
  | nil => rfl
  | cons a h ih => simp [List.prod_cons,ih]
  | swap a b xs => simp only [List.prod_cons]; ac_rfl
  | trans h1 h2 ih1 ih2 => exact ih1.trans ih2

noncomputable def trueChildren (p : Nat) : List Nat := chosenPrimes (eligible p)

theorem trueChildren_data : PrimeChildData trueChildren := by
  constructor
  · intro p hp
    exact (chosenPrimes_data (eligible_unit (valid_prime_ge hp) hp.2)).1
  · intro p hp q hq
    exact (chosenPrimes_data (eligible_unit (valid_prime_ge hp) hp.2)).2 q hq

noncomputable def trueGamma (n : Nat) : Nat :=
    ((chosenPrimes n).map (fun q => q*eligible q)).prod

theorem trueGamma_rule : GammaRule trueGamma := by
  constructor
  · have h := chosenPrimes_data (n:=1) one_unit
    have he : chosenPrimes 1=[] := by
      by_cases hh : chosenPrimes 1=[]
      · exact hh
      · have hge := nonempty_prod_ge h.2 hh
        rw [h.1] at hge
        omega
    simp [trueGamma,he]
  · intro a b ha hb
    have hA := chosenPrimes_data ha
    have hB := chosenPrimes_data hb
    have hAB := chosenPrimes_data (unit_mul ha hb)
    have eq : (chosenPrimes (a*b)).prod=(chosenPrimes a++chosenPrimes b).prod := by
      rw [hAB.1,List.prod_append,hA.1,hB.1]
    have perm := prime_list_perm _ _ hAB.2
      (fun q hq => by rcases List.mem_append.mp hq with hq|hq <;> first | exact hA.2 q hq | exact hB.2 q hq) eq
    have e := perm_prod_nat (List.Perm.map (fun q => q*eligible q) perm)
    simpa [trueGamma,List.map_append,List.prod_append] using e
  · intro q hp hu
    have h := chosenPrimes_data hu
    have eq := prime_product_singleton h.2 (h.1.symm ▸ hp)
    rw [h.1] at eq
    simp [trueGamma,eq]

theorem gamma_spec_unique {G1 G2 : Nat → Nat} (r1 : GammaRule G1)
    (r2 : GammaRule G2) {n : Nat} (hu : UnitSix n) : G1 n=G2 n := by
  obtain ⟨xs,hx,hs⟩ := prime_list_exists n hu
  rw [← hx,gamma_prime_list r1 xs hs,gamma_prime_list r2 xs hs]

/-- The canonical integer Gamma^2 readout on every positive unit of 6. -/
theorem true_gamma_square_kernel {n : Nat} (hu : UnitSix n) :
    (∃m : Nat, iter trueGamma 2 n=m*m) ↔
      ∀q, (chosenPrimes n).count q%2=1 → TwinTerminal q := by
  have h := chosenPrimes_data hu
  simpa only [h.1] using actual_square_kernel trueGamma_rule
      trueChildren_data (chosenPrimes n) h.2

/-- At an actual prime the same integer-square readout is precisely
    the true eligible-neighbour prime event. -/
theorem true_prime_square_selector {p : Nat} (hp : ValidPrime p) :
    (∃m : Nat, iter trueGamma 2 p=m*m) ↔ TwinTerminal p := by
  have hh := actual_square_kernel trueGamma_rule trueChildren_data [p]
    (by intro q hq; have he : q=p := List.mem_singleton.mp hq; subst q; exact hp)
  simp only [List.prod_cons,List.prod_nil,Nat.mul_one] at hh
  rw [hh]
  constructor
  · intro h; exact h p (by simp)
  · intro h q hq
    by_cases e : q=p
    · subst q; exact h
    · have he : q∉[p] := by simpa using e
      rw [List.count_eq_zero.mpr he] at hq
      omega

#print axioms parity_gamma_twice
#print axioms even_image
#print axioms parity_image_congr
#print axioms maximal_nonterminal
#print axioms nonterminal_not_reached
#print axioms image_twice_terminals
#print axioms squarefree_parity_kernel
#print axioms parity_kernel_with_representative
#print axioms actual_child_rule
#print axioms gamma_twice_prod
#print axioms prime_list_perm
#print axioms square_iff_even_list
#print axioms parity_representative
#print axioms actual_square_kernel
#print axioms chosenPrimes_data
#print axioms trueChildren_data
#print axioms trueGamma_rule
#print axioms gamma_spec_unique
#print axioms true_gamma_square_kernel
#print axioms true_prime_square_selector
end ATG.TwinSquareParity
