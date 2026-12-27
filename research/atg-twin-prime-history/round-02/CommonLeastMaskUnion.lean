import CommonLeastMask
namespace ATHistory.CommonMask

/-- A canonical common mask, built from observed endpoint rows, and the exact
    condition under which preserving all earlier actual selections is possible. -/
def usedLabels (g : Graph) (next : Move) (roots : List Site)
    (budget : Site → Nat) : List Label :=
  roots.flatMap fun x => (execute g next (budget x) x).word

def endLabels (g : Graph) (next : Move) (roots : List Site)
    (budget : Site → Nat) : List Label :=
  roots.flatMap fun x => g (execute g next (budget x) x).last

theorem prefix_all_kept {g : Graph} {next : Move} {keep : Label → Bool}
    {x z : Site} {word : List Label} (r : Prefix (masked g keep) next x word z) :
    ∀ q ∈ word, keep q = true := by
  induction r with
  | nil => simp
  | @fire x z p tail qs h rest ih =>
    intro q hq
    rcases List.mem_cons.mp hq with he | ht
    · subst q
      have hm : p ∈ (g x).filter keep := by
        change p ∈ masked g keep x
        rw [h]
        simp
      exact (List.mem_filter.mp hm).2
    · exact ih q ht

theorem empty_mask_forces_deleted {g : Graph} {keep : Label → Bool} {z : Site}
    (h : masked g keep z = []) :
    ∀ q ∈ g z, keep q = false := by
  intro q hq
  cases hc : keep q with
  | false => rfl
  | true =>
    have hm : q ∈ (g z).filter keep := List.mem_filter.mpr ⟨hq, hc⟩
    change q ∈ masked g keep z at hm
    rw [h] at hm
    exact (List.not_mem_nil hm).elim

/-- Every possible common mask contains the full union of endpoint candidates
    and avoids the full union of actual fired labels. No root-independence
    assumption is made: the same label may occur in arbitrary other words. -/
theorem common_mask_exact_constraint (g : Graph) (next : Move) (roots removed : List Nat)
    (budget : Site → Nat)
    (h : ∀ x ∈ roots,
      execute (masked g (keepExcept removed)) next (budget x) x =
        ⟨(execute g next (budget x) x).word, (execute g next (budget x) x).last, true⟩) :
    (∀ q ∈ usedLabels g next roots budget, q ∉ removed) ∧
    (∀ q ∈ endLabels g next roots budget, q ∈ removed) := by
  constructor
  · intro q hq
    obtain ⟨x, hx, hword⟩ := List.mem_flatMap.mp hq
    have hrec := exec_prefix (masked g (keepExcept removed)) next (budget x) x
    rw [h x hx] at hrec
    have hk := prefix_all_kept hrec q hword
    simpa [keepExcept] using hk
  · intro q hq
    obtain ⟨x, hx, hend⟩ := List.mem_flatMap.mp hq
    have hr : (execute (masked g (keepExcept removed)) next (budget x) x).rough = true := by
      rw [h x hx]
    have hnil := (exec_rough_iff_row_empty (masked g (keepExcept removed)) next (budget x) x).mp hr
    rw [h x hx] at hnil
    have hd := empty_mask_forces_deleted hnil q hend
    simpa [keepExcept] using hd

/-- A simultaneous rough-stop replay exists iff no old selected label,
    on any root, occurs at any of the prescribed old endpoints.
    In the positive direction the endpoint-label union itself is the least mask. -/
theorem exists_common_mask_iff (g : Graph) (next : Move) (roots : List Nat)
    (budget : Site → Nat) :
    (∃ removed : List Label, ∀ x ∈ roots,
      execute (masked g (keepExcept removed)) next (budget x) x =
        ⟨(execute g next (budget x) x).word, (execute g next (budget x) x).last, true⟩) ↔
    ∀ q ∈ usedLabels g next roots budget, q ∉ endLabels g next roots budget := by
  constructor
  · rintro ⟨removed, h⟩ q hu he
    obtain ⟨h1,h2⟩ := common_mask_exact_constraint g next roots removed budget h
    exact h1 q hu (h2 q he)
  · intro disjoint
    refine ⟨endLabels g next roots budget, common_mask_all_roots g next roots _ budget ?_ ?_⟩
    · intro x hx q hq
      apply disjoint q
      exact List.mem_flatMap.mpr ⟨x,hx,hq⟩
    · intro x hx q hq
      exact List.mem_flatMap.mpr ⟨x,hx,hq⟩

#print axioms common_mask_exact_constraint
#print axioms exists_common_mask_iff

end ATHistory.CommonMask
