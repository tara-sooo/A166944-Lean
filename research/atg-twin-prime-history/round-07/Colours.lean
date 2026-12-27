import ActualPair

/-! Finite input to the exponent 1/100. Test every potential upper
    member through 3931. Only soundness of the filter is needed. -/
namespace ATG.Colours
open ATG.Envelope ATG.ActualPair

def depth (n : Nat) : Nat :=
  if n < 16 then 1 else if n < 36 then 2 else if n < 100 then 3
  else if n < 324 then 4 else if n < 1156 then 5 else 6

def small (n : Nat) : Bool :=
  decide (n < (2+2^depth n)*(2+2^depth n)) && interval n (depth n) 2

theorem checked {n : Nat} (lo : 2 ≤ n) (h : small n = true) : IsPrime n := by
  obtain ⟨hi,hp⟩ := (Bool.and_eq_true _ _).mp h
  exact via_interval hp lo (of_decide_eq_true hi)

def test (i : Nat) : Bool := small (6*i+5) && small (6*i+7)

def known : List Nat :=
  ((List.range 655).filter test).map (fun i => 6*i+7)

theorem sound {u : Nat} (h : u ∈ known) : Upper u := by
  obtain ⟨i,hi,rfl⟩ := List.mem_map.mp h
  have ht := (List.mem_filter.mp hi).2
  obtain ⟨hl,hu⟩ := Bool.and_eq_true _ _ |>.mp ht
  exact ⟨i, rfl, checked (by omega) hl, checked (by omega) hu⟩

theorem distinct : known.Nodup := by
  apply List.pairwise_map.mpr
  have h := (List.filter_sublist (p := test) (l := List.range 655))
  exact (List.pairwise_lt_range.sublist h).imp (by intros; omega)

set_option maxRecDepth 8000 in
set_option maxHeartbeats 4000000 in
theorem size : known.length = 102 := by decide +kernel

theorem supply :
    ∃ s : List Nat, s.Nodup ∧ s.length = 102 ∧ ∀ u ∈ s, Upper u :=
  ⟨known,distinct,size, fun _ hu => sound hu⟩

#print axioms checked
#print axioms sound
#print axioms distinct
#print axioms size
#print axioms supply
end ATG.Colours
