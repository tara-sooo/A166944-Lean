import TrialSix
import Fibre

/-! Two genuine repeated configurations at Q = 6 and B = 2^36.
    The six-root example has a larger maximum reduced numerator. -/
namespace ATG.Repeated

open ATG.Envelope ATG.ActualPair ATG.StarSeeds ATG.Fibre

def checkPairs (cap : Nat) (ps : List Nat) : Bool :=
  ps.all fun p => ps.all fun q =>
    decide (p < q → (q-p)%6 = 0 ∧ 6*(q-p) ≤ p ∧
      (q+2) / Nat.gcd (p+2) (q+2) ≤ cap)

def sameScale (a b : Nat) (edges : List (Nat × Nat)) : Bool :=
  edges.all fun (x,y) => decide (x < y ∧ (x+2)*b = (y+2)*a)

def Root4 (l : List Nat) (p a b c d : Nat) : Prop :=
  IsPrime p ∧ History p (l ++ [a,b,c,d]) ∧ ¬ IsPrime (p+2) ∧
  Upper a ∧ Upper b ∧ Upper c ∧ Upper d ∧ p+2 = 131485*(a*b*c*d) ∧
  p%30 = 23 ∧ 2^35 < p ∧ p ≤ 2^36

theorem make4 {k a b c d : Nat} {l : List Nat} (h : History 131485 l)
    (ha : Upper a) (hb : Upper b) (hc : Upper c) (hd : Upper d)
    (hp : IsPrime (6*k+5)) (ht : 2 ≤ a*b*c*d) (he : 131485*(a*b*c*d) = 6*k+7)
    (hw : (6*k+5)%30=23 ∧ 2^35 < 6*k+5 ∧ 6*k+5 ≤ 2^36) :
    Root4 l (6*k+5) a b c d := by
  have hh := split_history (k := k) h (History.product (History.product
    (History.product (high ha) (high hb)) (high hc)) (high hd)) (by decide) ht he hp
  exact ⟨hp, hh.1, hh.2, ha, hb, hc, hd, he.symm, hw⟩

set_option maxHeartbeats 12000000 in
theorem r38204676053 {l : List Nat} (h : History 131485 l) :
    Root4 l 38204676053 7 13 31 103 :=
  make4 (k := 6367446008) h upper7 upper13 upper31 upper103
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem r40479892493 {l : List Nat} (h : History 131485 l) :
    Root4 l 40479892493 7 7 61 103 :=
  make4 (k := 6746648748) h upper7 upper7 upper61 upper103
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem r42019844813 {l : List Nat} (h : History 131485 l) :
    Root4 l 42019844813 13 13 31 61 :=
  make4 (k := 7003307468) h upper13 upper13 upper31 upper61
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem r44522267333 {l : List Nat} (h : History 131485 l) :
    Root4 l 44522267333 7 13 61 61 :=
  make4 (k := 7420377888) h upper7 upper13 upper61 upper61
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

theorem four :
    (∃ l, History 131485 l ∧
      Root4 l 38204676053 7 13 31 103 ∧
      Root4 l 40479892493 7 7 61 103 ∧
      Root4 l 42019844813 13 13 31 61 ∧
      Root4 l 44522267333 7 13 61 61) ∧
    [38204676053,40479892493,42019844813,44522267333].Nodup ∧
    checkPairs 5239 [38204676053,40479892493,42019844813,44522267333] = true ∧
    checkPairs 5238 [38204676053,40479892493,42019844813,44522267333] = false ∧
    sameScale 721 793
      [(38204676053,42019844813),(40479892493,44522267333)] = true := by
  obtain ⟨l,h⟩ := history_exists 131485 (by unfold UnitSix; decide)
  exact ⟨⟨l,h,r38204676053 h,
      r40479892493 h,
      r42019844813 h,
      r44522267333 h⟩,
    by decide, by decide, by decide, by decide⟩

theorem u109 : Upper 109 :=
  ⟨17,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩
theorem u139 : Upper 139 :=
  ⟨22,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩
theorem u151 : Upper 151 :=
  ⟨24,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩

theorem u181 : Upper 181 :=
  ⟨29,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩
theorem u193 : Upper 193 :=
  ⟨31,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩

theorem common : History 14425 [7,7,7,7,7,7] := by
  have hf : History 5 [7] := History.low 0
    (via_interval (k := 1) (by decide) (by decide) (by decide))
    (via_interval (k := 1) (by decide) (by decide) (by decide))
  have hs : History 23 [7,7] := History.splitLow (k := 3) (a := 5) (b := 5)
    (via_interval (k := 2) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide) hf hf
  have hh : History 577 [7,7,7,7] := History.splitHigh (k := 95) (a := 25) (b := 23)
    (via_interval (k := 5) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide) (History.product hf hf) hs
  exact History.product (History.product hf hf) hh

def Root3 (p x y z : Nat) : Prop :=
  IsPrime p ∧ History p [7,7,7,7,7,7,x,y,z] ∧ ¬ IsPrime (p+2) ∧
  Upper x ∧ Upper y ∧ Upper z ∧ p+2 = 14425*(x*y*z) ∧
  p%30 = 23 ∧ 2^35 < p ∧ p ≤ 2^36

theorem make3 {k x y z : Nat} (hx : Upper x) (hy : Upper y) (hz : Upper z)
    (hp : IsPrime (6*k+5)) (ht : 2 ≤ x*y*z) (he : 14425*(x*y*z) = 6*k+7)
    (hw : (6*k+5)%30=23 ∧ 2^35 < 6*k+5 ∧ 6*k+5 ≤ 2^36) :
    Root3 (6*k+5) x y z := by
  have h := split_history (k := k) common
    (History.product (History.product (high hx) (high hy)) (high hz)) (by decide) ht he hp
  exact ⟨hp, h.1, h.2, hx, hy, hz, he.symm, hw⟩

set_option maxHeartbeats 12000000 in
theorem r39558124673 : Root3 39558124673 109 181 139 :=
  make3 (k := 6593020778) u109 u181 u139
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem r42084519173 : Root3 42084519173 139 151 139 :=
  make3 (k := 7014086528) u139 u151 u139
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem r42180762773 : Root3 42180762773 109 193 139 :=
  make3 (k := 7030127128) u109 u193 u139
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem r42973214573 : Root3 42973214573 109 181 151 :=
  make3 (k := 7162202428) u109 u181 u151
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem r45717715073 : Root3 45717715073 139 151 151 :=
  make3 (k := 7619619178) u139 u151 u151
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem r45822267473 : Root3 45822267473 109 193 151 :=
  make3 (k := 7637044578) u109 u193 u151
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

theorem six :
    Root3 39558124673 109 181 139 ∧
    Root3 42084519173 139 151 139 ∧
    Root3 42180762773 109 193 139 ∧
    Root3 42973214573 109 181 151 ∧
    Root3 45717715073 139 151 151 ∧
    Root3 45822267473 109 193 151 ∧
    [39558124673,42084519173,42180762773,42973214573,45717715073,45822267473].Nodup ∧
    checkPairs 29143 [39558124673,42084519173,42180762773,42973214573,45717715073,45822267473] = true ∧
    checkPairs 29142 [39558124673,42084519173,42180762773,42973214573,45717715073,45822267473] = false ∧
    sameScale 139 151
      [(39558124673,42973214573),(42084519173,45717715073),(42180762773,45822267473)] = true :=
  ⟨r39558124673,
   r42084519173,
   r42180762773,
   r42973214573,
   r45717715073,
   r45822267473,
   by decide, by decide, by decide, by decide⟩

#print axioms make4
#print axioms r38204676053
#print axioms r40479892493
#print axioms r42019844813
#print axioms r44522267333
#print axioms four
#print axioms u109
#print axioms u139
#print axioms u151
#print axioms u181
#print axioms u193
#print axioms common
#print axioms make3
#print axioms r39558124673
#print axioms r42084519173
#print axioms r42180762773
#print axioms r42973214573
#print axioms r45717715073
#print axioms r45822267473
#print axioms six
end ATG.Repeated
