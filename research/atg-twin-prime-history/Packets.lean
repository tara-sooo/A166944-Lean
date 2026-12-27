/-
Finite core of the history-packet argument. Lean v4.33.1, implicit Init only.
A tree is an ordered record of binary joins, without any hypothesis about
primes. A contact contributes twice its cross-pair count above a cutoff.
The embedding into the integer graph and the sieve estimates are on paper.
-/
namespace HistoryPackets

inductive Tree where
  | empty
  | seed
  | join (l r : Tree)

def mass : Tree → Nat
  | .empty => 0
  | .seed => 1
  | .join l r => mass l + mass r

def toll (k : Nat) : Tree → Nat
  | .empty | .seed => 0
  | .join l r => toll k l + toll k r +
      if k < mass l + mass r then 2 * mass l * mass r else 0

theorem square_join (a b : Nat) :
    (a+b)*(a+b) = a*a + b*b + 2*a*b := by
  rw [Nat.add_mul, Nat.mul_add, Nat.mul_add, Nat.mul_comm b a,
    Nat.two_mul, Nat.add_mul]
  omega

theorem tree_bound (k : Nat) (hk : 0 < k) (t : Tree) :
    mass t * mass t ≤ k * mass t + toll k t := by
  induction t with
  | empty => simp [mass, toll]
  | seed => simp [mass, toll]; omega
  | join l r il ir =>
    simp only [mass, toll]
    split
    · rw [square_join, Nat.mul_add k]
      omega
    · exact Nat.le_trans (Nat.mul_le_mul_right _ (by omega : mass l + mass r ≤ k))
        (Nat.le_add_right _ _)

def total (ts : List Tree) : Nat := (ts.map mass).sum

/-- Emit a whole tree as soon as the running mass reaches h.
    A physical incoming edge is never divided between two trees. -/
def pack (h : Nat) (acc : Tree) : List Tree → List Tree × Tree
  | [] => ([], acc)
  | t :: ts =>
    let u := Tree.join acc t
    if h ≤ mass u then
      let z := pack h .empty ts
      (u :: z.1, z.2)
    else pack h u ts

theorem pack_spec (h : Nat) (ts : List Tree) (acc : Tree)
    (ha : mass acc < h) (hin : ∀ t ∈ ts, mass t < h) :
    let z := pack h acc ts
    total z.1 + mass z.2 = mass acc + total ts ∧ mass z.2 < h ∧
      ∀ t ∈ z.1, h ≤ mass t ∧ mass t ≤ 2 * (h - 1) := by
  induction ts generalizing acc with
  | nil => simp [pack, total, ha]
  | cons t ts ih =>
    have ht := hin t (by simp)
    have hr : ∀ u ∈ ts, mass u < h := fun u hu => hin u (by simp [hu])
    simp only [pack]
    split
    · obtain ⟨he, hm, hb⟩ := ih .empty (by simp [mass]; omega) hr
      refine ⟨?_, hm, ?_⟩
      · simp only [total, List.map_cons, List.sum_cons, mass] at he ⊢
        omega
      · intro u hu
        rcases List.mem_cons.mp hu with hfirst | hrest
        · subst u
          exact ⟨by assumption, by simp only [mass]; omega⟩
        · exact hb u hrest
    · obtain ⟨he, hm, hb⟩ := ih (.join acc t) (by omega) hr
      refine ⟨?_, hm, hb⟩
      simp only [total, List.map_cons, List.sum_cons, mass] at he ⊢
      omega

theorem packets_bound (h k : Nat) (hk : 0 < k) (ts : List Tree)
    (hm : ∀ t ∈ ts, h ≤ mass t) :
    (h - k) * total ts ≤ (ts.map (toll k)).sum := by
  induction ts with
  | nil => simp [total]
  | cons t ts ih =>
    have h1 := hm t (by simp)
    have h2 := tree_bound k hk t
    have h3 := Nat.mul_le_mul_right (mass t) h1
    have h4 := ih (fun u hu => hm u (by simp [hu]))
    simp only [total, List.map_cons, List.sum_cons] at h4 ⊢
    rw [Nat.mul_add, Nat.sub_mul]
    omega

/-- B exceptional or boundary vertices and Z true vertices keep < h each.
    R packets are discarded for total length. W bounds the retained toll. -/
theorem terminal_margin (h k n B Z R W : Nat) (hk : 0 < k) (ts : List Tree)
    (large : ∀ t ∈ ts, h ≤ mass t)
    (cover : n ≤ total ts + (h - 1) * (B + Z + 2 * R))
    (localCost : (ts.map (toll k)).sum ≤ W)
    (test : W < (h - k) * (n - (h - 1) * (B + 2 * R))) : 0 < Z := by
  have bound := Nat.le_trans (packets_bound h k hk ts large) localCost
  by_cases hz : Z = 0
  · subst Z
    simp only [Nat.add_zero] at cover
    have aux : n - (h - 1) * (B + 2 * R) ≤ total ts := by omega
    have impossible := Nat.le_trans (Nat.mul_le_mul_left (h - k) aux) bound
    omega
  · omega


theorem total_perm {xs ys : List Tree} (hp : xs.Perm ys) :
    total xs = total ys := by
  induction hp with
  | nil => rfl
  | cons _ _ ih => simp [total] at *; exact ih
  | swap => simp only [total, List.map_cons, List.sum_cons]; omega
  | trans _ _ ih ij => exact ih.trans ij

/-- Forget addresses after routing. At each vertex, `take` is the list of
    incoming residual trees (including any birth). All other trees wait.
    A stop consumes one residual, even if it is empty. An actual finite
    descending routing supplies such a trace in topological order. -/
inductive Run (h : Nat) : List Tree → List Tree → Nat → Prop
  | done : Run h [] [] 0
  | park {acc : Tree} {waiting out : List Tree} {s : Nat} :
      Run h waiting out s → Run h (acc :: waiting) out (s+1)
  | route {pool take waiting out bins : List Tree} {rest : Tree} {s : Nat} :
      pool.Perm (take ++ waiting) →
      pack h .empty take = (bins, rest) →
      Run h (rest :: waiting) out s →
      Run h pool (bins ++ out) s

theorem run_bound {h s : Nat} (hh : 1 < h) {pool out : List Tree}
    (r : Run h pool out s) (hin : ∀ t ∈ pool, mass t < h) :
    total pool ≤ total out + (h-1)*s ∧
    ∀ t ∈ out, h ≤ mass t ∧ mass t ≤ 2*(h-1) := by
  induction r with
  | done => simp [total]
  | @park acc waiting out s _ ih =>
    have ha := hin acc (by simp)
    obtain ⟨hc, hb⟩ := ih (fun t ht => hin t (by simp [ht]))
    refine ⟨?_, hb⟩
    rw [Nat.mul_succ]
    simp only [total, List.map_cons, List.sum_cons] at hc ⊢
    omega
  | @route pool take waiting out bins rest s hp he _ ih =>
    have allsmall : ∀ t ∈ take ++ waiting, mass t < h :=
      fun t ht => hin t (hp.mem_iff.mpr ht)
    have spec := pack_spec h take .empty (by simp [mass]; omega)
      (fun t ht => allsmall t (by simp [ht]))
    rw [he] at spec
    obtain ⟨hs, hr, hb⟩ := spec
    have small : ∀ t ∈ rest :: waiting, mass t < h := by
      intro t ht
      rcases List.mem_cons.mp ht with h1 | h2
      · subst t; exact hr
      · exact allsmall t (by simp [h2])
    obtain ⟨hc, ho⟩ := ih small
    constructor
    · rw [total_perm hp]
      simp only [total, List.map_append, List.sum_append, List.map_cons,
        List.sum_cons, mass] at hs hc ⊢
      omega
    · intro t ht
      exact (List.mem_append.mp ht).elim (hb t) (ho t)

theorem total_upper (b : Nat) (xs : List Tree) (hx : ∀ t ∈ xs, mass t ≤ b) :
    total xs ≤ b * xs.length := by
  induction xs with
  | nil => simp [total]
  | cons t ts ih =>
    have ht := hx t (by simp)
    have hr := ih (fun u hu => hx u (by simp [hu]))
    rw [List.length_cons, Nat.mul_succ]
    simp only [total, List.map_cons, List.sum_cons] at hr ⊢
    omega

theorem trace_certificate {h k n B Z W : Nat} (hh : 1 < h) (hk : 0 < k)
    {out kept dropped : List Tree}
    (r : Run h (List.replicate n .seed) out (B+Z))
    (splitOut : out.Perm (kept ++ dropped))
    (localCost : (kept.map (toll k)).sum ≤ W)
    (test : W < (h-k) * (n - (h-1) * (B + 2 * dropped.length))) : 0 < Z := by
  have hseeds : ∀ t ∈ List.replicate n Tree.seed, mass t < h := by
    intro t ht
    rw [(List.mem_replicate.mp ht).2]
    exact hh
  obtain ⟨hc, ho⟩ := run_bound hh r hseeds
  have cols := fun (t : Tree) (ht : t ∈ kept ++ dropped) => ho t (splitOut.mem_iff.mpr ht)
  have small := total_upper (2*(h-1)) dropped
    (fun t ht => (cols t (by simp [ht])).2)
  have start : total (List.replicate n Tree.seed) = n := by
    suffices ∀ m, total (List.replicate m Tree.seed) = m from this n
    intro m
    induction m with
    | zero => rfl
    | succ i ih =>
      simp only [List.replicate_succ, total, List.map_cons, List.sum_cons, mass] at ih ⊢
      omega
  apply terminal_margin h k n B Z dropped.length W hk kept
    (fun t ht => (cols t (by simp [ht])).1) _ localCost test
  rw [start, total_perm splitOut] at hc
  rw [Nat.mul_add (h-1) (B+Z), Nat.mul_left_comm (h-1) 2]
  rw [Nat.mul_assoc] at small
  simp only [total, List.map_append, List.sum_append] at hc small ⊢
  omega

#print axioms square_join
#print axioms tree_bound
#print axioms pack_spec
#print axioms packets_bound
#print axioms terminal_margin
#print axioms total_perm
#print axioms run_bound
#print axioms total_upper
#print axioms trace_certificate
end HistoryPackets
