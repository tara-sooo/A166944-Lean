import Mathlib.Tactic

/-!
Round 3 draft: elementary finite bookkeeping interfaces only.
No Lean/Lake execution or axiom audit in this research environment.
The sieve, graph construction and path-disjointness arguments are in README.md.
-/
namespace OpenAITensorArithmeticCoreRound3

theorem medium_excess_decomposition (s h m : ℕ)
    (hs : s ≤ 1) (hshield : s = 1 → h = 0) :
    s + h + m - 1 =
      ((s + h + m - 1) - (s + h - 1)) + (h - 1) := by
  by_cases hzero : s = 0
  · omega
  · have hs1 : s = 1 := by omega
    have hh : h = 0 := hshield hs1
    omega

theorem cleaned_high_capacity (s h : ℕ)
    (hs : s ≤ 1) (hh : h ≤ 1) (hshield : s = 1 → h = 0) :
    s + h ≤ 1 := by
  by_cases hzero : s = 0
  · omega
  · have hs1 : s = 1 := by omega
    have hh0 : h = 0 := hshield hs1
    omega

theorem block_component_bound (n A V M C : ℕ)
    (ledger : n + A = V + M) (graph : V ≤ A + C) :
    n ≤ M + C := by omega

theorem terminal_margin (n M exceptional horizon trueCount : ℕ)
    (packing : n ≤ M + exceptional + horizon + trueCount)
    (strict : M + exceptional + horizon < n) :
    0 < trueCount := by omega

theorem forced_medium_cost (n M exceptional horizon : ℕ)
    (packing : n ≤ M + exceptional + horizon) :
    n - (exceptional + horizon) ≤ M := by omega

theorem common_point_locality (x y v D : ℤ)
    (hx : v ≤ x) (hy : v ≤ y)
    (hxd : x - v ≤ D) (hyd : y - v ≤ D) :
    |x - y| ≤ D := by
  rw [abs_le]
  constructor <;> linarith

end OpenAITensorArithmeticCoreRound3

#print axioms OpenAITensorArithmeticCoreRound3.medium_excess_decomposition
#print axioms OpenAITensorArithmeticCoreRound3.cleaned_high_capacity
#print axioms OpenAITensorArithmeticCoreRound3.block_component_bound
#print axioms OpenAITensorArithmeticCoreRound3.terminal_margin
#print axioms OpenAITensorArithmeticCoreRound3.forced_medium_cost
#print axioms OpenAITensorArithmeticCoreRound3.common_point_locality
