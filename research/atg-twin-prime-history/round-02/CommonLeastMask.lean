/- Core-only deterministic least-prefix replay under a single fixed label mask.
   A rough stop means the supplied candidate row is empty after filtering.
   For roughness with respect to all primes up to a cutoff, supply that full ordered row.
   No arithmetic abundance or screening assertion is imported. -/
namespace ATHistory.CommonMask

abbrev Label := Nat
abbrev Site := Nat
abbrev Graph := Site → List Label
abbrev Move := Site → Label → Site

/-- keep is fixed before replay, not selected separately at each start. -/
def masked (g : Graph) (keep : Label → Bool) : Graph :=
  fun x => (g x).filter keep

/-- Turning a common finite list of removed labels into a mask. -/
def keepExcept (removed : List Label) (q : Label) : Bool :=
  !(removed.contains q)

/-- The actual prefix uses the head of the candidate row, not an arbitrary legal label.
    In the integer application the candidate rows are in increasing order. -/
inductive Prefix (g : Graph) (next : Move) : Site → List Label → Site → Prop where
  | nil (x : Site) : Prefix g next x [] x
  | fire {x z : Site} {q : Label} {tail : List Label} {qs : List Label}
      (h : g x = q :: qs) (rest : Prefix g next (next x q) tail z) :
      Prefix g next x (q :: tail) z

/-- A step-fuel run distinguishes a genuine stop from exhaustion.
    The candidate row is read even when the remaining fuel is zero. -/
structure Run where
  word : List Label
  last : Site
  rough : Bool
  deriving DecidableEq, Repr

def execute (g : Graph) (next : Move) : Nat → Site → Run
  | 0, x => match g x with
    | [] => ⟨[], x, true⟩
    | _ :: _ => ⟨[], x, false⟩
  | fuel + 1, x => match g x with
    | [] => ⟨[], x, true⟩
    | q :: _ =>
      let t := execute g next fuel (next x q)
      ⟨q :: t.word, t.last, t.rough⟩

theorem filter_eq_nil_of_all_false (keep : Label → Bool) (qs : List Label)
    (h : ∀ q ∈ qs, keep q = false) : qs.filter keep = [] := by
  induction qs with
  | nil => rfl
  | cons q qs ih =>
    have hq : keep q = false := h q (by simp)
    have ht : ∀ r ∈ qs, keep r = false := fun r hr => h r (by simp [hr])
    simp [List.filter, hq, ih ht]

/-- No earlier selection is invalidated: each old head is still the new head.
    Filtering other labels, even several at a site, cannot promote a competitor. -/
theorem prefix_mask {g : Graph} {next : Move} {x z : Site} {word : List Label}
    (rec : Prefix g next x word z) (keep : Label → Bool)
    (hkeep : ∀ q ∈ word, keep q = true) :
    Prefix (masked g keep) next x word z := by
  induction rec with
  | nil x => exact Prefix.nil x
  | @fire x z q tail qs h rest ih =>
    have H : keep q = true := hkeep q (by simp)
    have Ht : ∀ p ∈ tail, keep p = true := fun p hp => hkeep p (by simp [hp])
    exact Prefix.fire (qs := qs.filter keep) (by simp [masked, h, H]) (ih Ht)

/-- A recorded prefix followed by an empty row gives that precise full executable
    run, with a genuine empty-row stop, for *all* budgets covering the word. -/
theorem exec_of_prefix {g : Graph} {next : Move} {x z : Site} {word : List Label}
    (rec : Prefix g next x word z) (done : g z = []) (fuel : Nat)
    (enough : word.length ≤ fuel) :
    execute g next fuel x = ⟨word, z, true⟩ := by
  induction rec generalizing fuel with
  | nil x =>
    cases fuel <;> simp [execute, done]
  | @fire x z q tail qs h rest ih =>
    cases fuel with
    | zero => simp at enough
    | succ f =>
      have hf : tail.length ≤ f := by simp at enough; exact enough
      simp [execute, h, ih done f hf]

/-- In particular, a previously nonempty original row can become the unique
    masked rough stop; endpoint identity is proved from the whole earlier record. -/
theorem exec_masked_of_prefix {g : Graph} {next : Move} {x z : Site} {word : List Label}
    (rec : Prefix g next x word z) (keep : Label → Bool)
    (hkeep : ∀ q ∈ word, keep q = true)
    (removedAtEnd : ∀ q ∈ g z, keep q = false)
    (fuel : Nat) (enough : word.length ≤ fuel) :
    execute (masked g keep) next fuel x = ⟨word, z, true⟩ := by
  exact exec_of_prefix (prefix_mask rec keep hkeep)
    (filter_eq_nil_of_all_false keep (g z) removedAtEnd) fuel enough

/-- Every executable run bears a genuine original least-prefix record, including
    when its last row was still nonempty at the fuel cut. -/
theorem exec_prefix (g : Graph) (next : Move) (fuel : Nat) (x : Site) :
    Prefix g next x (execute g next fuel x).word (execute g next fuel x).last := by
  induction fuel generalizing x with
  | zero =>
    cases h : g x with
    | nil => simpa [execute, h] using (Prefix.nil (g := g) (next := next) x)
    | cons q qs => simpa [execute, h] using (Prefix.nil (g := g) (next := next) x)
  | succ fuel ih =>
    cases h : g x with
    | nil => simpa [execute, h] using (Prefix.nil (g := g) (next := next) x)
    | cons q qs =>
      simpa [execute, h] using (Prefix.fire h (ih (next x q)))

theorem exec_length_le (g : Graph) (next : Move) (fuel : Nat) (x : Site) :
    (execute g next fuel x).word.length ≤ fuel := by
  induction fuel generalizing x with
  | zero => cases h : g x <;> simp [execute, h]
  | succ fuel ih =>
    cases h : g x with
    | nil => simp [execute, h]
    | cons q qs =>
      simpa [execute, h] using Nat.succ_le_succ (ih (next x q))

/-- A direct replay theorem taking only an earlier actual run as input, not
    assuming hand-picked route equality. The old fuel-cut site can have
    arbitrarily many deleted candidates. -/
theorem exec_masked_of_run (g : Graph) (next : Move) (keep : Label → Bool)
    (fuel : Nat) (x : Site)
    (hkeep : ∀ q ∈ (execute g next fuel x).word, keep q = true)
    (hend : ∀ q ∈ g (execute g next fuel x).last, keep q = false) :
    execute (masked g keep) next fuel x =
      ⟨(execute g next fuel x).word, (execute g next fuel x).last, true⟩ :=
  exec_masked_of_prefix (exec_prefix g next fuel x) keep hkeep hend fuel
    (exec_length_le g next fuel x)

/-- The same removed-prime list works at every supplied root; their words and
    exact physical last-coordinate values are preserved, not just their counts. -/
theorem common_mask_all_roots (g : Graph) (next : Move) (roots removed : List Nat)
    (budget : Site → Nat)
    (untouched : ∀ x ∈ roots, ∀ q ∈ (execute g next (budget x) x).word, q ∉ removed)
    (endDeleted : ∀ x ∈ roots, ∀ q ∈ g (execute g next (budget x) x).last, q ∈ removed) :
    ∀ x ∈ roots,
      execute (masked g (keepExcept removed)) next (budget x) x =
        ⟨(execute g next (budget x) x).word, (execute g next (budget x) x).last, true⟩ := by
  intro x hx
  apply exec_masked_of_run
  · intro q hq
    simpa [keepExcept] using (untouched x hx q hq)
  · intro q hq
    simpa [keepExcept] using (endDeleted x hx q hq)

/-- Filtering keeps the original order; consequently heads are actual least
    surviving candidates whenever the original rows are sorted. -/
theorem masked_sorted (g : Graph) (keep : Label → Bool)
    (sorted : ∀ x, (g x).Pairwise (· ≤ ·)) :
    ∀ x, ((masked g keep) x).Pairwise (· ≤ ·) := by
  intro x
  exact (sorted x).filter keep

theorem masked_head_least (g : Graph) (keep : Label → Bool)
    (sorted : ∀ x, (g x).Pairwise (· ≤ ·))
    {x : Site} {q : Label} {qs : List Label}
    (h : masked g keep x = q :: qs) : ∀ r ∈ masked g keep x, q ≤ r := by
  have hs := masked_sorted g keep sorted x
  rw [h] at hs
  intro r hr
  rw [h] at hr
  rcases List.mem_cons.mp hr with he | hmem
  · subst r; exact Nat.le_refl q
  · exact (List.pairwise_cons.mp hs).1 r hmem

/-- A true rough flag distinguishes the run from an ordinary fuel cut. -/
theorem exec_rough_iff_row_empty (g : Graph) (next : Move) (fuel : Nat) (x : Site) :
    (execute g next fuel x).rough = true ↔ g (execute g next fuel x).last = [] := by
  induction fuel generalizing x with
  | zero => cases h : g x <;> simp [execute, h]
  | succ fuel ih =>
    cases h : g x with
    | nil => simp [execute, h]
    | cons q qs => simpa [execute, h] using ih (next x q)

/-- All larger budgets also give the same physical stopped history.
    In particular this permits one common fuel for the entire root cohort. -/
theorem common_mask_all_larger_budgets (g : Graph) (next : Move)
    (roots removed : List Nat) (oldBudget : Site → Nat)
    (untouched : ∀ x ∈ roots, ∀ q ∈ (execute g next (oldBudget x) x).word, q ∉ removed)
    (endDeleted : ∀ x ∈ roots, ∀ q ∈ g (execute g next (oldBudget x) x).last, q ∈ removed) :
    ∀ x ∈ roots, ∀ fuel, oldBudget x ≤ fuel →
      execute (masked g (keepExcept removed)) next fuel x =
        ⟨(execute g next (oldBudget x) x).word,
          (execute g next (oldBudget x) x).last, true⟩ := by
  intro x hx fuel hf
  apply exec_masked_of_prefix (exec_prefix g next (oldBudget x) x)
  · intro q hq
    simpa [keepExcept] using (untouched x hx q hq)
  · intro q hq
    simpa [keepExcept] using (endDeleted x hx q hq)
  · exact Nat.le_trans (exec_length_le g next (oldBudget x) x) hf

/-- Finite word determines every intermediate physical site, not just the end. -/
def sites (next : Move) (x : Site) : List Label → List Site
  | [] => [x]
  | q :: qs => x :: sites next (next x q) qs

theorem sites_eq_of_word_eq (next : Move) (x : Site) {a b : Run}
    (h : a.word = b.word) : sites next x a.word = sites next x b.word := by rw [h]

#print axioms masked_sorted
#print axioms masked_head_least
#print axioms exec_rough_iff_row_empty
#print axioms common_mask_all_larger_budgets
#print axioms prefix_mask
#print axioms exec_of_prefix
#print axioms exec_prefix
#print axioms common_mask_all_roots
namespace SmallActualReplay

/-- Exact original legal rows on the union of the three prefixes in the
    w=160, cut=912 control. Outside that union arbitrary empty rows play
    no role. Original-row provenance is also replayed independently in Python. -/
def realRows : Graph
  | 1332 => [11, 31, 43]
  | 1338 => [7, 13]
  | 1344 => [5, 17]
  | 1350 => [7, 19]
  | 1356 => [5, 23]
  | 1362 => [29, 47]
  | 1368 => [37]
  | 1374 => [5, 11]
  | 1380 => [7]
  | 1386 => [5, 19]
  | 1392 => [7, 13]
  | _ => []

def move (x q : Nat) : Nat := x - (if q % 6 = 1 then q - 1 else q + 1)

def remove : List Label := [11,31,43]

theorem old1392 : execute realRows move 5 1392 = ⟨[7,5,7,5,37],1332,false⟩ := by decide
theorem old1362 : execute realRows move 1 1362 = ⟨[29],1332,false⟩ := by decide
theorem old1356 : execute realRows move 4 1356 = ⟨[5,7,5,7],1332,false⟩ := by decide

theorem allThree (x : Site) (hx : x ∈ [1392,1362,1356]) :
    ∀ f, 5 ≤ f →
      execute (masked realRows (keepExcept remove)) move f x =
        ⟨(execute realRows move
          (if x = 1392 then 5 else if x = 1362 then 1 else 4) x).word, 1332, true⟩ := by
  intro f hf
  have h := common_mask_all_larger_budgets realRows move [1392,1362,1356] remove
    (fun y => if y = 1392 then 5 else if y = 1362 then 1 else 4)
    (by
      intro y hy q hq
      simp only [List.mem_cons, List.not_mem_nil, or_false] at hy
      rcases hy with e | e | e
      · subst y
        simp [old1392] at hq
        rcases hq with rfl | rfl | rfl | rfl | rfl <;> decide
      · subst y
        simp [old1362] at hq
        subst q; decide
      · subst y
        simp [old1356] at hq
        rcases hq with rfl | rfl | rfl | rfl <;> decide)
    (by
      intro y hy q hq
      simp only [List.mem_cons, List.not_mem_nil, or_false] at hy
      rcases hy with e | e | e <;> subst y <;>
        simpa [old1392, old1362, old1356, realRows, remove] using hq)
      x hx f (by by_cases h1 : x = 1392 <;> by_cases h2 : x = 1362 <;> simp [h1, h2] <;> omega)
  simp only [List.mem_cons, List.not_mem_nil, or_false] at hx
  rcases hx with e | e | e <;> subst x <;>
    simpa [old1392, old1362, old1356] using h

#print axioms allThree
end SmallActualReplay
end ATHistory.CommonMask
