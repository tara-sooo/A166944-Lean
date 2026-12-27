import LocalArea

/-! Exact finite bound for one translated fibre. The real strip estimate
    supplies the input |area| ≤ 96 Q. All divisions are checked integral. -/
namespace ATG.Packing

open ATG.LocalArea

abbrev Vec := Int × Int
def det (z w : Vec) := area z.1 z.2 w.1 w.2
def belongs (a b : Nat) (z : Vec) := Kernel (2^a * 3^b) z.1 z.2
def coord (Q : Nat) (z w : Vec) := 12 * det z w / (Q : Int)

theorem exact_coord {a b : Nat} {z w : Vec}
    (hz : belongs a b z) (hw : belongs a b w) :
    coord (2^a * 3^b) z w * ((2^a * 3^b : Nat) : Int) = 12 * det z w := by
  apply Int.ediv_mul_cancel
  rw [Int.ofNat_dvd_left, Int.natAbs_mul]
  exact mixed_area hz hw

theorem bounded {a b : Nat} {z w : Vec}
    (hz : belongs a b z) (hw : belongs a b w)
    (h : (det z w).natAbs ≤ 96*(2^a * 3^b)) :
    -1152 ≤ coord (2^a*3^b) z w ∧ coord (2^a*3^b) z w ≤ 1152 := by
  have he := congrArg Int.natAbs (exact_coord hz hw)
  rw [Int.natAbs_mul, Int.natAbs_mul] at he
  let Q := 2^a * 3^b
  change (coord Q z w).natAbs * Q = 12 * (det z w).natAbs at he
  have hq : 0 < Q := Nat.mul_pos (Nat.two_pow_pos _) (Nat.pow_pos (by decide))
  have hd : (coord Q z w).natAbs ≤ 1152 := by
    apply Nat.le_of_mul_le_mul_right _ hq
    rw [he]
    change (det z w).natAbs ≤ 96*Q at h
    omega
  change -1152 ≤ coord Q z w ∧ coord Q z w ≤ 1152
  omega

theorem reconstruct {v w z t : Vec} (hne : det v w ≠ 0)
    (h : det z v = det t v) (g : det z w = det t w) : z = t := by
  apply Prod.ext
  · apply Int.eq_of_mul_eq_mul_left hne
    have aux (p : Vec) : det v w * p.1 = v.1 * det p w - w.1 * det p v := by
      unfold det area
      grind
    rw [aux z, aux t, h, g]
  · apply Int.eq_of_mul_eq_mul_left hne
    have aux (p : Vec) : det v w * p.2 = v.2 * det p w - w.2 * det p v := by
      unfold det area
      grind
    rw [aux z, aux t, h, g]

def code (Q : Nat) (v w z : Vec) : Nat :=
  ((coord Q z v + 1152) * 2305 + (coord Q z w + 1152)).toNat

theorem capacity {a b : Nat} {v w : Vec} (hv : belongs a b v) (hw : belongs a b w)
    (hne : det v w ≠ 0)
    (points : List Vec) (nd : points.Nodup)
    (ok : ∀ z ∈ points, belongs a b z ∧
      (det z v).natAbs ≤ 96*(2^a*3^b) ∧ (det z w).natAbs ≤ 96*(2^a*3^b)) :
    points.length ≤ 2305^2 := by
  let Q := 2^a * 3^b
  have box (z : Vec) (hz : z ∈ points) :
      (-1152 ≤ coord Q z v ∧ coord Q z v ≤ 1152) ∧
      (-1152 ≤ coord Q z w ∧ coord Q z w ≤ 1152) := by
    obtain ⟨h,h₁,h₂⟩ := ok z hz
    exact ⟨bounded h hv h₁, bounded h hw h₂⟩
  have inj (z t : Vec) (hz : z ∈ points) (ht : t ∈ points)
      (he : code Q v w z = code Q v w t) : z = t := by
    have bz := box z hz
    have bt := box t ht
    unfold code at he
    have h₁ : coord Q z v = coord Q t v := by omega
    have h₂ : coord Q z w = coord Q t w := by omega
    have hvz := exact_coord (ok z hz).1 hv
    have hvt := exact_coord (ok t ht).1 hv
    have hwz := exact_coord (ok z hz).1 hw
    have hwt := exact_coord (ok t ht).1 hw
    unfold Q at h₁ h₂
    rw [h₁, hvt] at hvz
    rw [h₂, hwt] at hwz
    exact reconstruct hne (by omega) (by omega)
  have nm : (points.map (code Q v w)).Nodup := by
    rw [List.nodup_iff_pairwise_ne, List.pairwise_map]
    apply List.Pairwise.imp_of_mem _ nd
    intro z t hz ht hn he
    exact hn (inj z t hz ht he)
  have sub : points.map (code Q v w) ⊆ List.range (2305^2) := by
    intro m hm
    obtain ⟨z,hz,rfl⟩ := List.mem_map.mp hm
    have := box z hz
    rw [List.mem_range]
    unfold code
    omega
  simpa using nm.length_le_of_subset sub

#print axioms exact_coord
#print axioms bounded
#print axioms reconstruct
#print axioms capacity

end ATG.Packing
