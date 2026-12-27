import Lean

/-! Exact finite-list residue correlations, with ordered pairs counted with
    multiplicity. No distribution assumption about the input list is used. -/

namespace ATHistory.TwinResidue

def isum (xs : List α) (f : α → Int) : Int := (xs.map f).sum

theorem isum_nil (f : α → Int) : isum [] f = 0 := rfl

theorem isum_cons (x : α) (xs : List α) (f : α → Int) :
    isum (x :: xs) f = f x + isum xs f := rfl

theorem isum_congr (xs : List α) (f g : α → Int)
    (h : ∀ x ∈ xs, f x = g x) : isum xs f = isum xs g := by
  induction xs with
  | nil => rfl
  | cons x xs ih =>
    rw [isum_cons, isum_cons, h x (by simp), ih (fun y hy => h y (by simp [hy]))]

theorem isum_add (xs : List α) (f g : α → Int) :
    isum xs (fun x => f x + g x) = isum xs f + isum xs g := by
  induction xs with
  | nil => simp [isum]
  | cons x xs ih =>
    simp only [isum_cons, ih]
    omega

theorem isum_mul (xs : List α) (f : α → Int) (c : Int) :
    isum xs (fun x => f x * c) = isum xs f * c := by
  induction xs with
  | nil => simp [isum]
  | cons x xs ih =>
    simp only [isum_cons, ih]
    grind

theorem isum_map (xs : List α) (g : α → β) (f : β → Int) :
    isum (xs.map g) f = isum xs (fun x => f (g x)) := by
  induction xs with
  | nil => rfl
  | cons x xs ih => simp only [List.map_cons, isum_cons, ih]

theorem isum_perm (f : α → Int) {xs ys : List α} (h : xs.Perm ys) :
    isum xs f = isum ys f := by
  induction h with
  | nil => rfl
  | cons x h ih => simp only [isum_cons, ih]
  | swap x y l => simp only [isum_cons]; omega
  | trans h₁ h₂ ih₁ ih₂ => exact ih₁.trans ih₂

theorem isum_count [BEq α] [LawfulBEq α] [DecidableEq α] (xs : List α) (a : α) :
    isum xs (fun b => if b = a then 1 else 0) = ↑(xs.count a) := by
  induction xs with
  | nil => rfl
  | cons x xs ih =>
    rw [isum_cons, ih, List.count_cons, Int.natCast_add]
    by_cases h : x = a <;> simp [h] <;> omega

theorem isum_onehot (rs : List Nat) (a : Nat) (f : Nat → Int)
    (hn : rs.Nodup) (ha : a ∈ rs) :
    isum rs (fun b => (if a = b then 1 else 0) * f b) = f a := by
  have h : isum rs (fun b => (if a = b then 1 else 0) * f b) =
      isum rs (fun b => (if b = a then 1 else 0) * f a) := by
    apply isum_congr
    intro b _
    by_cases he : a = b
    · simp [he]
    · have he' : b ≠ a := Ne.symm he
      simp [he, he']
  rw [h, isum_mul, isum_count, hn.count, if_pos ha]
  simp

/-- Group a finite sequence by its integer-valued counts, without losing duplicates. -/
theorem group_residue_sum (ps rs : List Nat) (hn : rs.Nodup)
    (hs : ∀ a ∈ ps, a ∈ rs) (f : Nat → Int) :
    isum ps f = isum rs (fun a => (ps.count a : Int) * f a) := by
  induction ps with
  | nil =>
    symm
    simpa [isum_nil] using (isum_mul rs (fun _ => (0 : Int)) 0)
  | cons b ps ih =>
    have h : ∀ a ∈ ps, a ∈ rs := fun a ha => hs a (by simp [ha])
    have hb : b ∈ rs := hs b (by simp)
    rw [isum_cons, ih h]
    have hexpand : isum rs (fun a => ((b :: ps).count a : Int) * f a) =
        isum rs (fun a => (ps.count a : Int) * f a +
          (if b = a then 1 else 0) * f a) := by
      apply isum_congr
      intro a _
      rw [List.count_cons, Int.natCast_add]
      by_cases he : b = a <;> simp [he] <;> grind
    rw [hexpand, isum_add, isum_onehot rs b f hn hb]
    omega

/-- Canonical residue in 0,...,q-1, also for a negative input integer. -/
def residue (q : Nat) (p : Int) : Nat := (p % (q : Int)).toNat

def shift (q : Nat) (h : Int) (a : Nat) : Nat := residue q ((a : Int) + h)

theorem residue_cast {q : Nat} (hq : 0 < q) (p : Int) :
    (residue q p : Int) = p % (q : Int) := by
  unfold residue
  exact Int.toNat_of_nonneg (Int.emod_nonneg _ (by omega))

theorem residue_lt {q : Nat} (hq : 0 < q) (p : Int) :
    residue q p < q := by
  have h := Int.emod_lt_of_pos p (show 0 < (q : Int) by omega)
  rw [← residue_cast hq] at h
  omega

theorem residue_nat {q a : Nat} (ha : a < q) :
    residue q (a : Int) = a := by
  unfold residue
  rw [Int.emod_eq_of_lt (by omega) (by omega)]
  simp

theorem residue_add {q : Nat} (hq : 0 < q) (p h : Int) :
    residue q (p + h) = shift q h (residue q p) := by
  unfold shift residue
  change ((p + h) % (q : Int)).toNat =
    (((residue q p : Int) + h) % (q : Int)).toNat
  rw [residue_cast hq, Int.emod_add_emod]

/-- The congruence is equivalently equality with the wrapped shift of the first residue. -/
theorem residue_shift_iff {q : Nat} (hq : 0 < q) (h p p' : Int) :
    residue q p' = shift q h (residue q p) ↔
      (p' - p) % (q : Int) = h % (q : Int) := by
  rw [← residue_add hq]
  have he : residue q p' = residue q (p+h) ↔
      p' % (q : Int) = (p+h) % (q : Int) := by
    constructor
    · intro hh
      rw [← residue_cast hq, ← residue_cast hq, hh]
    · intro hh
      simp [residue, hh]
  rw [he, Int.emod_eq_emod_iff_emod_sub_eq_zero, Int.emod_eq_emod_iff_emod_sub_eq_zero]
  have hh : p' - (p+h) = (p'-p)-h := by omega
  rw [hh]

theorem shift_inverse {q : Nat} (hq : 0 < q) (h : Int) {a : Nat} (ha : a < q) :
    shift q (-h) (shift q h a) = a := by
  change shift q (-h) (residue q ((a : Int) + h)) = a
  rw [← residue_add hq]
  have hh : ((a : Int) + h) + -h = a := by omega
  rw [hh, residue_nat ha]

/-- The shift is a permutation of exactly the q canonical residues. -/
theorem shift_perm {q : Nat} (hq : 0 < q) (h : Int) :
    ((List.range q).map (shift q h)).Perm (List.range q) := by
  have hn : ((List.range q).map (shift q h)).Nodup := by
    change List.Pairwise (fun a b => a ≠ b) _
    rw [List.pairwise_map]
    exact List.Pairwise.imp_of_mem (fun ha hb hne he =>
      hne ((shift_inverse hq h (List.mem_range.mp ha)).symm.trans
        ((congrArg (shift q (-h)) he).trans (shift_inverse hq h (List.mem_range.mp hb)))))
      List.nodup_range
  rw [List.perm_iff_count]
  intro a
  rw [hn.count, List.nodup_range.count]
  have he : a ∈ (List.range q).map (shift q h) ↔ a ∈ List.range q := by
    rw [List.mem_map, List.mem_range]
    constructor
    · rintro ⟨b, hb, rfl⟩
      exact residue_lt hq _
    · intro ha
      refine ⟨shift q (-h) a, List.mem_range.mpr (residue_lt hq _), ?_⟩
      simpa using (shift_inverse hq (-h) ha)
  simp only [he]

theorem isum_shift {q : Nat} (hq : 0 < q) (h : Int) (f : Nat → Int) :
    isum (List.range q) (fun a => f (shift q h a)) = isum (List.range q) f := by
  rw [← isum_map]
  exact isum_perm f (shift_perm hq h)

/-- N_a on the actual input, preserving multiplicity and the original signed values. -/
def residueCount (q : Nat) (ps : List Int) (a : Nat) : Int :=
  ((ps.map (residue q)).count a : Int)

theorem residueCount_indicator (q : Nat) (ps : List Int) (a : Nat) :
    residueCount q ps a = isum ps (fun p => if residue q p = a then 1 else 0) := by
  unfold residueCount
  rw [← isum_count, isum_map]

theorem group_integer_sum {q : Nat} (hq : 0 < q) (ps : List Int) (f : Nat → Int) :
    isum ps (fun p => f (residue q p)) =
      isum (List.range q) (fun a => residueCount q ps a * f a) := by
  rw [← isum_map]
  apply group_residue_sum (ps.map (residue q)) (List.range q) List.nodup_range
  intro a ha
  obtain ⟨p, hp, rfl⟩ := List.mem_map.mp ha
  exact List.mem_range.mpr (residue_lt hq p)

/-- Every pair of physical list positions, including diagonal and duplicate-value pairs. -/
def orderedPairs (ps : List Int) : List (Int × Int) :=
  ps.flatMap (fun p => ps.map (fun p' => (p,p')))

/-- Number of occurrences in a list satisfying a Boolean condition. -/
def num (xs : List α) (test : α → Bool) : Int :=
  ↑(xs.countP test)

theorem num_isum (xs : List α) (test : α → Bool) :
    num xs test = isum xs (fun x => if test x then 1 else 0) := by
  induction xs with
  | nil => rfl
  | cons x xs ih =>
    rw [isum_cons, num, List.countP_cons, Int.natCast_add, ← num, ih]
    cases test x <;> simp <;> omega

theorem isum_append (xs ys : List α) (f : α → Int) :
    isum (xs ++ ys) f = isum xs f + isum ys f := by
  simp [isum, List.sum_append]

theorem isum_flatMap (xs : List α) (g : α → List β) (f : β → Int) :
    isum (xs.flatMap g) f = isum xs (fun x => isum (g x) f) := by
  induction xs with
  | nil => rfl
  | cons x xs ih =>
    simp only [List.flatMap_cons, isum_append, isum_cons, ih]

def congruentCount (q : Nat) (h : Int) (ps : List Int) : Int :=
  num (orderedPairs ps) (fun z => decide ((z.2-z.1) % (q : Int) = h % (q : Int)))

def exactCount (h : Int) (ps : List Int) : Int :=
  num (orderedPairs ps) (fun z => decide (z.2-z.1 = h))

def aliasCount (q : Nat) (h : Int) (ps : List Int) : Int :=
  num (orderedPairs ps)
    (fun z => decide ((z.2-z.1) % (q : Int) = h % (q : Int) ∧ z.2-z.1 ≠ h))

/-- The shifted residue autocorrelation counts exactly all ordered position
    pairs with the indicated physical congruence, not just distinct values. -/
theorem correlation_eq_pairs {q : Nat} (hq : 0 < q) (h : Int) (ps : List Int) :
    isum (List.range q) (fun a => residueCount q ps a * residueCount q ps (shift q h a)) =
      congruentCount q h ps := by
  rw [← group_integer_sum hq]
  unfold congruentCount orderedPairs
  rw [num_isum, isum_flatMap]
  apply isum_congr
  intro p _
  rw [residueCount_indicator, isum_map]
  apply isum_congr
  intro p' _
  simp only [decide_eq_true_eq]
  simp only [residue_shift_iff hq]

/-- The finite variance identity for a completely arbitrary count vector,
    with the shift modulo q implemented by a permutation of the real residue range. -/
theorem shifted_variance {q : Nat} (hq : 0 < q) (h : Int) (f : Nat → Int) :
    2 * isum (List.range q) (fun a => f a * (f a - f (shift q h a))) =
      isum (List.range q) (fun a => (f a - f (shift q h a)) * (f a - f (shift q h a))) := by
  have hp : isum (List.range q) (fun a => f (shift q h a) * f (shift q h a)) =
      isum (List.range q) (fun a => f a * f a) :=
    isum_shift hq h (fun a => f a * f a)
  have he : isum (List.range q) (fun a =>
      2 * (f a * (f a - f (shift q h a))) + f (shift q h a) * f (shift q h a)) =
      isum (List.range q) (fun a =>
        (f a - f (shift q h a)) * (f a - f (shift q h a)) + f a * f a) := by
    apply isum_congr
    intro a _
    grind
  have hm : isum (List.range q) (fun a => 2 * (f a * (f a - f (shift q h a)))) =
      2 * isum (List.range q) (fun a => f a * (f a - f (shift q h a))) := by
    rw [Int.mul_comm]
    rw [← isum_mul]
    apply isum_congr
    intro a _
    grind
  rw [isum_add, isum_add, hm, hp] at he
  omega

/-- Exact difference and the aliasing part form a disjoint partition, for any finite sequence. -/
theorem congruent_eq_exact_add_alias (q : Nat) (h : Int) (ps : List Int) :
    congruentCount q h ps = exactCount h ps + aliasCount q h ps := by
  unfold congruentCount exactCount aliasCount
  rw [num_isum, num_isum, num_isum, ← isum_add]
  apply isum_congr
  intro z _
  by_cases he : z.2 - z.1 = h
  · simp [he]
  · by_cases hc : (z.2-z.1) % (q : Int) = h % (q : Int) <;> simp [he,hc]

/-- Zero shift is the square sum; all pairs of equal residue are retained. -/
theorem zero_correlation_eq_pairs {q : Nat} (hq : 0 < q) (ps : List Int) :
    isum (List.range q) (fun a => residueCount q ps a * residueCount q ps a) =
      congruentCount q 0 ps := by
  rw [← correlation_eq_pairs hq]
  apply isum_congr
  intro a ha
  have h0 : shift q 0 a = a := by
    unfold shift
    rw [Int.add_zero, residue_nat (List.mem_range.mp ha)]
  rw [h0]

/-- The variance is exactly twice the deficit in physical congruent-pair counts. -/
theorem variance_eq_pair_deficit {q : Nat} (hq : 0 < q) (h : Int) (ps : List Int) :
    2 * (congruentCount q 0 ps - congruentCount q h ps) =
      isum (List.range q) (fun a =>
        (residueCount q ps a - residueCount q ps (shift q h a)) *
        (residueCount q ps a - residueCount q ps (shift q h a))) := by
  rw [← zero_correlation_eq_pairs hq, ← correlation_eq_pairs hq]
  rw [← shifted_variance hq h (residueCount q ps)]
  have he : isum (List.range q) (fun a =>
      residueCount q ps a * (residueCount q ps a-residueCount q ps (shift q h a))) +
      isum (List.range q) (fun a =>
        residueCount q ps a * residueCount q ps (shift q h a)) =
      isum (List.range q) (fun a => residueCount q ps a * residueCount q ps a) := by
    rw [← isum_add]
    apply isum_congr
    intro a _
    grind
  omega

/-- For q>2, no diagonal pair (even an equal-value duplicate) contributes
    to the shift-2 congruent count. -/
theorem diagonal_not_shift_two {q : Nat} (hq : 2 < q) (p : Int) :
    ¬ ((p-p) % (q : Int) = (2 : Int) % (q : Int)) := by
  rw [Int.sub_self, Int.zero_emod, Int.emod_eq_of_lt (by omega) (by omega)]
  decide

/-- Exact difference zero consists of the diagonal positions when the input
    is duplicate-free; repeated input values are intentionally not discarded. -/
theorem isum_ones (xs : List α) : isum xs (fun _ => 1) = (xs.length : Int) := by
  induction xs with
  | nil => rfl
  | cons x xs ih =>
    rw [isum_cons, ih, List.length_cons, Int.natCast_add]
    omega

theorem exact_zero_is_diagonal (ps : List Int) (hn : ps.Nodup) :
    exactCount 0 ps = (ps.length : Int) := by
  unfold exactCount orderedPairs
  rw [num_isum, isum_flatMap]
  have he : isum ps (fun p => isum (ps.map (fun p' => (p,p')))
      (fun z => if decide (z.2-z.1 = 0) then 1 else 0)) = isum ps (fun _ => 1) := by
    apply isum_congr
    intro p hp
    rw [isum_map]
    have hc : isum ps (fun p' => if decide (p'-p = 0) then 1 else 0) = (ps.count p : Int) := by
      rw [← isum_count]
      apply isum_congr
      intro p' _
      by_cases he : p' = p
      · simp [he]
      · have he' : p' - p ≠ 0 := by omega
        simp [he, he']
    rw [hc, hn.count, if_pos hp]
    rfl
  rw [he, isum_ones]

/-- On a duplicate-free input, isolate true difference 2 from alias pairs.
    This is an identity, not an assumption or asymptotic bound on the aliases. -/
theorem twin_pair_variance {q : Nat} (hq : 0 < q) (ps : List Int) (hn : ps.Nodup) :
    2 * ((ps.length : Int) + aliasCount q 0 ps - exactCount 2 ps - aliasCount q 2 ps) =
      isum (List.range q) (fun a =>
        (residueCount q ps a - residueCount q ps (shift q 2 a)) *
        (residueCount q ps a - residueCount q ps (shift q 2 a))) := by
  rw [← variance_eq_pair_deficit hq]
  rw [congruent_eq_exact_add_alias q 0 ps, exact_zero_is_diagonal ps hn,
    congruent_eq_exact_add_alias q 2 ps]
  omega

#print axioms correlation_eq_pairs
#print axioms shifted_variance
#print axioms congruent_eq_exact_add_alias
#print axioms variance_eq_pair_deficit
#print axioms diagonal_not_shift_two
#print axioms exact_zero_is_diagonal
#print axioms twin_pair_variance

end ATHistory.TwinResidue
