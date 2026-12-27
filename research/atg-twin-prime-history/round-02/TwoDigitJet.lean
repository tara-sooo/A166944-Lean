import Std.Tactic

/-! The denominator-cleared, inhomogeneous two-digit Hermite jet on genuine
    prime-labelled edges. Pure integer identities; no analytic or ATG axioms. -/
namespace ATHistory.TwoDigitJet

def numerator (t : Int) : Int :=
  t * (t^2-1) * (t^2-4) * (35*t^4-155*t^2+72)

def Site (j : Int) : Prop := j = -2 ∨ j = -1 ∨ j = 0 ∨ j = 1 ∨ j = 2

/-- The five sitewise first derivatives are all 288, and the values all zero. -/
theorem lift (j t : Int) (hj : Site j) :
    ∃ u : Int, numerator (j+t) = 288*t+t^2*u := by
  rcases hj with rfl | rfl | rfl | rfl | rfl
  · refine ⟨(((((((35*t + (-630))*t + (4710))*t + (-18900))*t + (43827))*t + (-58590))*t + (41860))*t + (-12600)), ?_⟩
    unfold numerator
    grind
  · refine ⟨(((((((35*t + (-315))*t + (930))*t + (-630))*t + (-1533))*t + (2205))*t + (280))*t + (-1260)), ?_⟩
    unfold numerator
    grind
  · refine ⟨(((((((35*t + (0))*t + (-330))*t + (0))*t + (987))*t + (0))*t + (-980))*t + (0)), ?_⟩
    unfold numerator
    grind
  · refine ⟨(((((((35*t + (315))*t + (930))*t + (630))*t + (-1533))*t + (-2205))*t + (280))*t + (1260)), ?_⟩
    unfold numerator
    grind
  · refine ⟨(((((((35*t + (630))*t + (4710))*t + (18900))*t + (43827))*t + (58590))*t + (41860))*t + (12600)), ?_⟩
    unfold numerator
    grind

/-- x = σ+p k, y = σ+e+p(k-1) are the original pre- and post-firing
    coordinates. This holds for both sides and both signs even without the
    primality hypothesis. To divide 288 locally only p≥5 prime is needed. -/
theorem edge_prime_jet (p k σ e : Int) (hs : σ = -1 ∨ σ = 1)
    (he : e = -1 ∨ e = 1) :
    p^2 ∣ numerator (σ+p*k) - numerator ((σ+e)+p*(k-1)) - 288*p := by
  have h1 : Site σ := by unfold Site; omega
  have h2 : Site (σ+e) := by unfold Site; omega
  obtain ⟨u,hu⟩ := lift σ (p*k) h1
  obtain ⟨v,hv⟩ := lift (σ+e) (p*(k-1)) h2
  refine ⟨k^2*u-(k-1)^2*v, ?_⟩
  rw [hu,hv]
  grind

#print axioms ATHistory.TwoDigitJet.edge_prime_jet

end ATHistory.TwoDigitJet
