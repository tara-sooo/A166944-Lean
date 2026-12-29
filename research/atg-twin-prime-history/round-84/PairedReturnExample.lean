import Lean

namespace PairedReturnExample

def T (n : Nat) : Nat := if n % 2 = 0 then n / 2 else (3*n+1)/2

def iter (f : α → α) : Nat → α → α
  | 0, x => x
  | n+1, x => f (iter f n x)

theorem left_return (k : Nat) : iter T 12 (4096*k+2830) = 81*k+56 := by
  have h1 : T (4096*k+2830) = 2048*k+1415 := by unfold T; split <;> omega
  have h2 : T (2048*k+1415) = 3072*k+2123 := by unfold T; split <;> omega
  have h3 : T (3072*k+2123) = 4608*k+3185 := by unfold T; split <;> omega
  have h4 : T (4608*k+3185) = 6912*k+4778 := by unfold T; split <;> omega
  have h5 : T (6912*k+4778) = 3456*k+2389 := by unfold T; split <;> omega
  have h6 : T (3456*k+2389) = 5184*k+3584 := by unfold T; split <;> omega
  have h7 : T (5184*k+3584) = 2592*k+1792 := by unfold T; split <;> omega
  have h8 : T (2592*k+1792) = 1296*k+896 := by unfold T; split <;> omega
  have h9 : T (1296*k+896) = 648*k+448 := by unfold T; split <;> omega
  have h10 : T (648*k+448) = 324*k+224 := by unfold T; split <;> omega
  have h11 : T (324*k+224) = 162*k+112 := by unfold T; split <;> omega
  have h12 : T (162*k+112) = 81*k+56 := by unfold T; split <;> omega
  simp only [iter,h1,h2,h3,h4,h5,h6,h7,h8,h9,h10,h11,h12]

theorem right_return (k : Nat) : iter T 12 (24576*k+16981) = 486*k+337 := by
  have h1 : T (24576*k+16981) = 36864*k+25472 := by unfold T; split <;> omega
  have h2 : T (36864*k+25472) = 18432*k+12736 := by unfold T; split <;> omega
  have h3 : T (18432*k+12736) = 9216*k+6368 := by unfold T; split <;> omega
  have h4 : T (9216*k+6368) = 4608*k+3184 := by unfold T; split <;> omega
  have h5 : T (4608*k+3184) = 2304*k+1592 := by unfold T; split <;> omega
  have h6 : T (2304*k+1592) = 1152*k+796 := by unfold T; split <;> omega
  have h7 : T (1152*k+796) = 576*k+398 := by unfold T; split <;> omega
  have h8 : T (576*k+398) = 288*k+199 := by unfold T; split <;> omega
  have h9 : T (288*k+199) = 432*k+299 := by unfold T; split <;> omega
  have h10 : T (432*k+299) = 648*k+449 := by unfold T; split <;> omega
  have h11 : T (648*k+449) = 972*k+674 := by unfold T; split <;> omega
  have h12 : T (972*k+674) = 486*k+337 := by unfold T; split <;> omega
  simp only [iter,h1,h2,h3,h4,h5,h6,h7,h8,h9,h10,h11,h12]

theorem paired_return (k : Nat) :
    iter T 12 (6*(4096*k+2830)+1) = 6*iter T 12 (4096*k+2830)+1 := by
  have h : 6*(4096*k+2830)+1 = 24576*k+16981 := by omega
  rw [h, right_return, left_return]
  omega

theorem repair_cylinder_witness :
    iter T 6 46 = iter T 6 (9*46+2) ∧
    ∀ j : Nat, 1 ≤ j → j ≤ 6 →
      iter T j (9*46+2) ≠ 9*iter T j 46+2 ∧
      iter T j 46 ≠ 9*iter T j (9*46+2)+2 := by
  constructor
  · decide
  · intro j hj hk
    have hc : j = 1 ∨ j = 2 ∨ j = 3 ∨ j = 4 ∨ j = 5 ∨ j = 6 := by omega
    rcases hc with h | h | h | h | h | h <;> subst j <;> decide

end PairedReturnExample

#print axioms PairedReturnExample.paired_return
#print axioms PairedReturnExample.repair_cylinder_witness
