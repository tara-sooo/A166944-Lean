import TrialSix
import Fibre
import Pair216
import Four

/-! Four different roots at Q=6, h=36. All six pairings have
    equal degrees, first four traces, and both contacts. -/
namespace ATG.ScaleOne
open ATG.Envelope ATG.ActualPair ATG.StarSeeds ATG.Fibre

def root (n x y z : Nat) : Prop :=
  IsPrime n ∧ History n [7,7,x,y,z] ∧ ¬IsPrime (n+2) ∧
  n+2 = 25*(x*y*z) ∧ n%30 = 23 ∧ 2^35 < n ∧ n ≤ 2^36

theorem make {k x y z : Nat} (hx : Upper x) (hy : Upper y) (hz : Upper z)
    (hp : IsPrime (6*k+5)) (hs : 2 ≤ x*y*z) (he : 25*(x*y*z) = 6*k+7)
    (hw : (6*k+5)%30=23 ∧ 2^35 < 6*k+5 ∧ 6*k+5 ≤ 2^36) :
    root (6*k+5) x y z := by
  have h := split_history (k := k) ATG.Pair216.common
    (History.product (History.product (high hx) (high hy)) (high hz))
    (by decide) hs he hp
  exact ⟨hp, h.1, h.2, he.symm, hw⟩

theorem u433 : Upper 433 :=
  ⟨71,rfl,
    via_interval (k := 5) (by decide) (by decide) (by decide),
    via_interval (k := 5) (by decide) (by decide) (by decide)⟩
theorem u1291 : Upper 1291 :=
  ⟨214,rfl,
    via_interval (k := 6) (by decide) (by decide) (by decide),
    via_interval (k := 6) (by decide) (by decide) (by decide)⟩
theorem u3373 : Upper 3373 :=
  ⟨561,rfl,
    via_interval (k := 6) (by decide) (by decide) (by decide),
    via_interval (k := 6) (by decide) (by decide) (by decide)⟩
theorem u181 : Upper 181 :=
  ⟨29,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩
theorem u2713 : Upper 2713 :=
  ⟨451,rfl,
    via_interval (k := 6) (by decide) (by decide) (by decide),
    via_interval (k := 6) (by decide) (by decide) (by decide)⟩
theorem u3853 : Upper 3853 :=
  ⟨641,rfl,
    via_interval (k := 6) (by decide) (by decide) (by decide),
    via_interval (k := 6) (by decide) (by decide) (by decide)⟩
theorem u199 : Upper 199 :=
  ⟨32,rfl,
    via_interval (k := 4) (by decide) (by decide) (by decide),
    via_interval (k := 4) (by decide) (by decide) (by decide)⟩
theorem u2383 : Upper 2383 :=
  ⟨396,rfl,
    via_interval (k := 6) (by decide) (by decide) (by decide),
    via_interval (k := 6) (by decide) (by decide) (by decide)⟩
theorem u3769 : Upper 3769 :=
  ⟨627,rfl,
    via_interval (k := 6) (by decide) (by decide) (by decide),
    via_interval (k := 6) (by decide) (by decide) (by decide)⟩
theorem u619 : Upper 619 :=
  ⟨102,rfl,
    via_interval (k := 5) (by decide) (by decide) (by decide),
    via_interval (k := 5) (by decide) (by decide) (by decide)⟩
theorem u859 : Upper 859 :=
  ⟨142,rfl,
    via_interval (k := 5) (by decide) (by decide) (by decide),
    via_interval (k := 5) (by decide) (by decide) (by decide)⟩

set_option maxHeartbeats 12000000 in
theorem root47137927973 : root 47137927973 433 1291 3373 :=
  make (k := 7856321328) u433 u1291 u3373
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem root47300680223 : root 47300680223 181 2713 3853 :=
  make (k := 7883446703) u181 u2713 u3853
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem root44683096823 : root 44683096823 199 2383 3769 :=
  make (k := 7447182803) u199 u2383 u3769
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

set_option maxHeartbeats 12000000 in
theorem root44837373323 : root 44837373323 619 859 3373 :=
  make (k := 7472895553) u619 u859 u3373
    (ATG.TrialSix.prime (by decide +kernel) (by decide) (by decide) (by decide))
    (by decide) (by decide) (by decide)

def close (a b : Nat) : Prop := a < b ∧ 6 ∣ b-a ∧ 6*(b-a) ≤ a

theorem contacts :
    close 44683096823 44837373323 ∧
    close 44683096823 47137927973 ∧
    close 44683096823 47300680223 ∧
    close 44837373323 47137927973 ∧
    close 44837373323 47300680223 ∧
    close 47137927973 47300680223 := by
  unfold close
  decide

theorem areas :
    Nat.gcd (47137927973+2) (47300680223+2) = 25 ∧
    Nat.gcd (44683096823+2) (44837373323+2) = 25 ∧
    ATG.Four.det 47137927973 47300680223 44683096823 44837373323 = 15432750 ∧
    ATG.Four.det (47137927973+2) (47300680223+2) (44683096823+2) (44837373323+2) = -1518750 ∧
    15432750^3 < (2^36:Nat)^2 := by decide

/-- The action of (7*x*y*z) H on the ordered leaves 5,5,x,y,z. -/
def act (x y z : Int) (w : Nat → Int) : Nat → Int
  | 0 => x*y*z*(2*w 0-w 1)
  | 1 => 2*x*y*z*w 1 - 7*y*z*w 2
  | 2 => -7*x*z*w 3
  | 3 => -7*x*y*w 4
  | 4 => 2*x*y*z*w 0
  | _ => 0

def col (x y z : Int) (i : Nat) : Nat → Nat → Int
  | 0 => fun j => if j = i then 1 else 0
  | n+1 => act x y z (col x y z i n)

def tr (x y z : Int) (n : Nat) :=
  ((List.range 5).map (fun i => col x y z i n i)).sum

def test (x y z : Int) (n : Nat) : Prop := tr x y z n = 2*(2*x*y*z)^n

def four (x y z : Int) : Prop :=
  test x y z 1 ∧ test x y z 2 ∧ test x y z 3 ∧ test x y z 4

theorem traces :
    four 433 1291 3373 ∧
    four 181 2713 3853 ∧
    four 199 2383 3769 ∧
    four 619 859 3373 := by
  unfold four test
  decide +kernel

#print axioms make
#print axioms u433
#print axioms u1291
#print axioms u3373
#print axioms u181
#print axioms u2713
#print axioms u3853
#print axioms u199
#print axioms u2383
#print axioms u3769
#print axioms u619
#print axioms u859
#print axioms root47137927973
#print axioms root47300680223
#print axioms root44683096823
#print axioms root44837373323
#print axioms contacts
#print axioms areas
#print axioms traces
end ATG.ScaleOne
