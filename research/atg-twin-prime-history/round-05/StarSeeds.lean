import ActualPair

/-! Actual terminal and composite-neighbour witnesses. No assumption on the
    existence or density of primes beyond the integers checked here. -/
namespace ATG.StarSeeds

open ATG.Envelope ATG.EightLeaves ATG.ActualPair

def Star (j u : Nat) : Prop :=
  let A := 7^(j-1) * u
  let v := List.replicate (j-1) 7 ++ [u]
  IsPrime (A-2) ∧ Upper u ∧ History A v ∧ History (A-2) v

theorem lift {j u k : Nat} (hu : Upper u) (hj : 2 ≤ 7^j)
    (eq : 7^j*u = 6*k+7) (hp : IsPrime (6*k+5)) : Star (j+1) u := by
  rcases hu with ⟨n,rfl,hl,hh⟩
  have ht := History.high n hl hh
  have hw := History.product (sevens j) ht
  have hs := History.splitLow hp hj hh.1 eq (sevens j) ht
  change IsPrime (7^j*(6*n+7)-2) ∧ _ ∧ History (7^j*(6*n+7)) _ ∧ History (7^j*(6*n+7)-2) _
  have he : 7^j*(6*n+7)-2 = 6*k+5 := by omega
  rw [he]
  exact ⟨hp, ⟨n,rfl,hl,hh⟩, hw, hs⟩

theorem high {u : Nat} (h : Upper u) : History u [u] := by
  rcases h with ⟨n,rfl,hl,hh⟩
  exact History.high n hl hh

theorem upper7 : Upper 7 :=
  ⟨0,rfl,
    via_interval (k := 1) (by decide) (by decide) (by decide),
    via_interval (k := 1) (by decide) (by decide) (by decide)⟩

theorem upper13 : Upper 13 :=
  ⟨1,rfl,
    via_interval (k := 2) (by decide) (by decide) (by decide),
    via_interval (k := 2) (by decide) (by decide) (by decide)⟩

theorem upper19 : Upper 19 :=
  ⟨2,rfl,
    via_interval (k := 3) (by decide) (by decide) (by decide),
    via_interval (k := 3) (by decide) (by decide) (by decide)⟩

theorem upper31 : Upper 31 :=
  ⟨4,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩

theorem upper43 : Upper 43 :=
  ⟨6,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩

theorem upper61 : Upper 61 :=
  ⟨9,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩

theorem upper103 : Upper 103 :=
  ⟨16,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩

theorem upper313 : Upper 313 :=
  ⟨51,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩

theorem first : Star 1 7 := by
  have h := upper7
  obtain ⟨n,he,hl,hh⟩ := h
  have : n = 0 := by omega
  subst n
  exact ⟨hl, upper7, seven, History.low 0 hl hh⟩

set_option maxHeartbeats 4000000 in
theorem star2 : Star 2 7 :=
  lift (j := 1) (k := 7) upper7 (by decide) (by decide)
    (via_interval (k := 3) (by decide +kernel) (by decide) (by decide))

set_option maxHeartbeats 4000000 in
theorem star3 : Star 3 19 :=
  lift (j := 2) (k := 154) upper19 (by decide) (by decide)
    (via_interval (k := 5) (by decide +kernel) (by decide) (by decide))

set_option maxHeartbeats 4000000 in
theorem star4 : Star 4 7 :=
  lift (j := 3) (k := 399) upper7 (by decide) (by decide)
    (via_interval (k := 6) (by decide +kernel) (by decide) (by decide))

set_option maxHeartbeats 4000000 in
theorem star5 : Star 5 103 :=
  lift (j := 4) (k := 41216) upper103 (by decide) (by decide)
    (via_interval (k := 9) (by decide +kernel) (by decide) (by decide))

set_option maxHeartbeats 4000000 in
theorem star6 : Star 6 313 :=
  lift (j := 5) (k := 876764) upper313 (by decide) (by decide)
    (via_interval (k := 12) (by decide +kernel) (by decide) (by decide))

set_option maxHeartbeats 4000000 in
theorem star7 : Star 7 7 :=
  lift (j := 6) (k := 137256) upper7 (by decide) (by decide)
    (via_interval (k := 10) (by decide +kernel) (by decide) (by decide))

set_option maxHeartbeats 4000000 in
theorem star8 : Star 8 7 :=
  lift (j := 7) (k := 960799) upper7 (by decide) (by decide)
    (via_interval (k := 12) (by decide +kernel) (by decide) (by decide))

set_option maxHeartbeats 4000000 in
theorem star9 : Star 9 13 :=
  lift (j := 8) (k := 12490401) upper13 (by decide) (by decide)
    (via_interval (k := 14) (by decide +kernel) (by decide) (by decide))

theorem seeds :
    Star 1 7 ∧ Star 2 7 ∧ Star 3 19 ∧ Star 4 7 ∧ Star 5 103 ∧
    Star 6 313 ∧ Star 7 7 ∧ Star 8 7 ∧ Star 9 13 :=
  ⟨first, star2, star3, star4, star5, star6, star7, star8, star9⟩

#print axioms lift
#print axioms seeds

end ATG.StarSeeds
