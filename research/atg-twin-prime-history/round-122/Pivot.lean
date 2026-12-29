import Std

/-! Finite changes of the distinguished factor, in additive coordinates.
    Coordinates here are formal rationals. No limiting distribution is assumed. -/
namespace ATG.R122.Pivot

def mass : List Rat → Rat
  | [] => 0
  | a::as => a + mass as

def signs (f : Rat → Int) (b : Rat) : List Rat → Int
  | [] => f b
  | a::as => signs f b as - signs f (b+a) as

/-- Pass to complementary subsets, including the sign of the full set. -/
theorem reflect (f : Rat → Int) (ps : List Rat) (a b : Rat) :
    signs f a ps = (-1:Int)^ps.length *
      signs (fun d => f (a+b+mass ps-d)) b ps := by
  induction ps generalizing a b with
  | nil =>
    rw [signs, signs, mass, List.length_nil, Int.pow_zero, Int.one_mul,
      show a+b+0-b = a by grind]
  | cons p ps ih =>
    rw [signs,List.length_cons,Int.pow_succ, signs, mass, ih a (b+p), ih (a+p) b]
    rw [show a+(b+p)+mass ps = a+b+(p+mass ps) by grind,
        show a+p+b+mass ps = a+b+(p+mass ps) by grind]
    grind

def atMost (w d : Rat) : Int := if d ≤ w then 1 else 0
def atLeast (w d : Rat) : Int := if w ≤ d then 1 else 0

/-- The full cutoff with a second log-weighted slot r splits into two
    cutoffs, each independent of r once the total mass M is fixed. -/
theorem splitMark (q r M u : Rat) (ps : List Rat) (h : M = q+r+mass ps) :
    signs (atMost u) q (r::ps) =
       signs (atMost (u-q)) 0 ps -
       (-1:Int)^ps.length * signs (atLeast (M-u)) 0 ps := by
  have shift (as : List Rat) (b : Rat) :
      signs (atMost u) (q+b) as = signs (atMost (u-q)) b as := by
    induction as generalizing b with
    | nil =>
      simp only [signs,atMost]
      split <;> split <;> grind
    | cons p as ih =>
      rw [signs, signs, ih, show q+b+p = q+(b+p) by grind, ih]
  have cut : (fun d => atMost u (q+r+0+mass ps-d)) = atLeast (M-u) := by
    funext d
    simp only [atMost,atLeast]
    split <;> split <;> grind
  have first := shift ps 0
  rw [Rat.add_zero] at first
  rw [signs, first, reflect (atMost u) ps (q+r) 0, cut]

theorem sameMark (q M u : Rat) (ps : List Rat) (h : M = q+mass ps) :
    signs (atMost u) q ps =
      (-1:Int)^ps.length * signs (atLeast (M-u)) 0 ps := by
  rw [reflect (atMost u) ps q 0]
  have cut : (fun d => atMost u (q+0+mass ps-d)) = atLeast (M-u) := by
    funext d
    simp only [atMost,atLeast]
    split <;> split <;> grind
  rw [cut]

/-- Only the two log-weighted terms on the right require a distinguished
    slot in the analytic estimate. -/
theorem logSplit (w q t : Rat) : w*(q+t) = q*w + t*w := by grind

#print axioms reflect
#print axioms splitMark
#print axioms sameMark
#print axioms logSplit
end ATG.R122.Pivot
