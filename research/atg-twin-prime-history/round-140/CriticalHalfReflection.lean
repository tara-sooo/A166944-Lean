import Std

namespace R140

/-- Signed sum over all subsets of the positions of `ws`, with repeated
    weights still regarded as distinct choices. -/
def signedSub (ws : List Int) (f : Int → Int) (t : Int) : Int :=
  match ws with
  | [] => f t
  | w :: rest => signedSub rest f t - signedSub rest f (t+w)

/-- The explicit list of subset sums with their signs. -/
def signedChoices : List Int → List (Int × Int)
  | [] => [(0,1)]
  | w :: ws => signedChoices ws ++ (signedChoices ws).map (fun sc => (sc.1+w, -sc.2))

def evalChoices (f : Int → Int) (t : Int) : List (Int × Int) → Int
  | [] => 0
  | sc :: rest => sc.2 * f (t+sc.1) + evalChoices f t rest

theorem evalChoices_append (f : Int → Int) (t : Int) (xs ys : List (Int × Int)) :
    evalChoices f t (xs ++ ys) = evalChoices f t xs + evalChoices f t ys := by
  induction xs with
  | nil => simp [evalChoices]
  | cons sc xs ih => simp [evalChoices, ih, Int.add_assoc]

theorem evalChoices_shiftNeg (f : Int → Int) (t w : Int) (xs : List (Int × Int)) :
    evalChoices f t (xs.map (fun sc => (sc.1+w,-sc.2))) = -evalChoices f (t+w) xs := by
  induction xs with
  | nil => simp [evalChoices]
  | cons sc xs ih =>
    simp only [List.map_cons, evalChoices, ih, Int.neg_mul]
    have h : t + (sc.1+w) = t+w+sc.1 := by omega
    rw [h]
    omega

theorem signedSub_enum (ws : List Int) (f : Int → Int) (t : Int) :
    evalChoices f t (signedChoices ws) = signedSub ws f t := by
  induction ws generalizing t with
  | nil => simp [signedChoices, evalChoices, signedSub]
  | cons w ws ih => simp [signedChoices, evalChoices_append, evalChoices_shiftNeg, ih, signedSub, Int.sub_eq_add_neg]

/-- The sign of the complement of a subset relative to the subset itself. -/
def complementSign : List Int → Int
  | [] => 1
  | _ :: ws => -complementSign ws

theorem sign_parity (ws : List Int) :
    complementSign ws = if ws.length % 2 = 0 then 1 else -1 := by
  induction ws with
  | nil => simp [complementSign]
  | cons w ws ih =>
    simp only [complementSign, ih, List.length_cons]
    split <;> split <;> omega

theorem signedSub_reflect (ws : List Int) (f : Int → Int) (A t : Int) :
    signedSub ws (fun x => f (A-x)) t =
      complementSign ws * signedSub ws f (A-t-ws.sum) := by
  induction ws generalizing t with
  | nil => simp [signedSub, complementSign]
  | cons w ws ih =>
    simp only [signedSub, ih, complementSign, List.sum_cons]
    have h1 : A-t-ws.sum = A-t-(w+ws.sum)+w := by omega
    have h2 : A-(t+w)-ws.sum = A-t-(w+ws.sum) := by omega
    rw [h1, h2]
    simp only [Int.neg_mul, Int.mul_sub]
    omega

theorem signedSub_sub (ws : List Int) (f g : Int → Int) (t : Int) :
    signedSub ws (fun x => f x-g x) t = signedSub ws f t-signedSub ws g t := by
  induction ws generalizing t with
  | nil => rfl
  | cons w ws ih => simp only [signedSub, ih]; omega

/-- Strict lower half relative to center A/2. No integrality of A/2 is needed. -/
def lowerHalf (A : Int) (f : Int → Int) (x : Int) : Int :=
  if 2*x < A then f x else 0

theorem anti_center_zero (f : Int → Int) (A x : Int)
    (hanti : ∀ y, f (A-y) = -f y) (hc : 2*x=A) : f x = 0 := by
  have h : A-x=x := by omega
  have h' := hanti x
  rw [h] at h'
  omega

theorem anti_split (f : Int → Int) (A : Int)
    (hanti : ∀ y, f (A-y) = -f y) (x : Int) :
    f x = lowerHalf A f x - lowerHalf A f (A-x) := by
  unfold lowerHalf
  split <;> split
  · omega
  · omega
  · rw [hanti]
    omega
  · have hc : 2*x=A := by omega
    have hz := anti_center_zero f A x hanti hc
    omega

/-- Complement pairs contribute twice their lower-half signed contribution
    for odd number of weights. The midpoint contribution vanishes automatically. -/
theorem odd_half_double (ws : List Int) (f : Int → Int) (A t : Int)
    (hc : A=2*t+ws.sum) (hodd : ws.length % 2=1)
    (hanti : ∀ x, f (A-x) = -f x) :
    2 * signedSub ws (lowerHalf A f) t = signedSub ws f t := by
  have hf : f = fun x => lowerHalf A f x - lowerHalf A f (A-x) := funext (anti_split f A hanti)
  have hs : complementSign ws = -1 := by rw [sign_parity, hodd]; decide
  have href := signedSub_reflect ws (lowerHalf A f) A t
  have ht : A-t-ws.sum=t := by omega
  rw [ht,hs] at href
  calc
    2 * signedSub ws (lowerHalf A f) t =
      signedSub ws (lowerHalf A f) t - signedSub ws (fun x => lowerHalf A f (A-x)) t := by
        rw [href]
        simp only [Int.neg_one_mul]
        omega
    _ = signedSub ws (fun x => lowerHalf A f x - lowerHalf A f (A-x)) t :=
      (signedSub_sub ws (lowerHalf A f) (fun x => lowerHalf A f (A-x)) t).symm
    _ = signedSub ws f t := by rw [←hf]

/-- Unit finite difference, in the same sign convention as signedSub. -/
def unitDiff (f : Int → Int) (x : Int) : Int := f x-f (x+1)

def iterDiff : Nat → (Int → Int) → Int → Int
  | 0, f => f
  | n+1, f => iterDiff n (unitDiff f)

theorem signedSub_unitDiff (ws : List Int) (f : Int → Int) (t : Int) :
    signedSub ws (unitDiff f) t = unitDiff (fun x => signedSub ws f x) t := by
  induction ws generalizing t with
  | nil => rfl
  | cons w ws ih =>
    simp only [signedSub, ih, unitDiff]
    have h : t+w+1=t+1+w := by omega
    rw [h]
    omega

theorem unitDiff_zero_addNat (g : Int → Int) (h : ∀ x, unitDiff g x = 0) (x : Int) (k : Nat) :
    g (x+(k:Int))=g x := by
  induction k with
  | zero => simp
  | succ k ih =>
    have he : x+((k+1:Nat):Int)=x+(k:Int)+1 := by omega
    rw [he]
    have h' := h (x+(k:Int))
    unfold unitDiff at h'
    omega

theorem unitDiff_zero_shift (g : Int → Int) (h : ∀ x, unitDiff g x = 0) (x w : Int) :
    g x=g (x+w) := by
  by_cases hw : 0≤w
  · have hk : (w.toNat:Int)=w := by omega
    have h' := unitDiff_zero_addNat g h x w.toNat
    rw [hk] at h'
    exact h'.symm
  · have hk : ((-w).toNat:Int)=-w := by omega
    have h' := unitDiff_zero_addNat g h (x+w) (-w).toNat
    rw [hk] at h'
    have he : x+w+(-w)=x := by omega
    rwa [he] at h'

theorem signedSub_zero_fun (ws : List Int) (f : Int → Int) (h : ∀ x, f x=0) (t : Int) :
    signedSub ws f t=0 := by
  induction ws generalizing t with
  | nil => exact h t
  | cons w ws ih => simp [signedSub, ih]

/-- Vanishing of the n-th unit finite difference implies vanishing of
    every signed mixed subset sum with at least n arbitrary integer weights. -/
theorem mixed_zero_of_unitDiff (n : Nat) (f : Int → Int) (ws : List Int)
    (hlen : n≤ws.length) (h : ∀ x, iterDiff n f x=0) (t : Int) :
    signedSub ws f t=0 := by
  induction n generalizing f ws t with
  | zero => exact signedSub_zero_fun ws f h t
  | succ n ih =>
    cases ws with
    | nil => simp at hlen
    | cons w rest =>
      have hlen' : n≤rest.length := by simpa using hlen
      have hz : ∀ x, signedSub rest (unitDiff f) x=0 := by
        intro x
        exact ih (unitDiff f) rest hlen' h x
      have hunit : ∀ x, unitDiff (fun x => signedSub rest f x) x=0 := by
        intro x
        rw [←signedSub_unitDiff]
        exact hz x
      have he := unitDiff_zero_shift (fun x => signedSub rest f x) hunit t w
      simp only [signedSub]
      omega

theorem odd_half_zero_of_unitDiff (n : Nat) (ws : List Int) (f : Int → Int) (A t : Int)
    (hc : A=2*t+ws.sum) (hodd : ws.length % 2=1)
    (hanti : ∀ x, f (A-x) = -f x) (hlen : n≤ws.length)
    (h : ∀ x, iterDiff n f x=0) :
    signedSub ws (lowerHalf A f) t=0 := by
  have hd := odd_half_double ws f A t hc hodd hanti
  have hz := mixed_zero_of_unitDiff n f ws hlen h t
  omega

/-- Integer falling factorials; no division and no coefficient integrality
    assumption beyond the displayed integer-valued function. -/
def falling : Nat → Int → Int
  | 0, _ => 1
  | n+1, x => (x-(n:Int))*falling n x

theorem falling_succ_shift (n : Nat) (x : Int) :
    falling (n+1) (x+1)=(x+1)*falling n x := by
  induction n with
  | zero => simp [falling]
  | succ n ih =>
    change (x+1-((n+1:Nat):Int))*falling (n+1) (x+1) = (x+1)*falling (n+1) x
    rw [ih]
    have he : x+1-((n+1:Nat):Int)=x-(n:Int) := by omega
    rw [he]
    simp only [falling]
    ac_rfl

theorem unitDiff_falling_succ (n : Nat) (x : Int) :
    unitDiff (falling (n+1)) x = -((n+1:Nat):Int)*falling n x := by
  unfold unitDiff
  rw [falling_succ_shift]
  simp only [falling]
  rw [←Int.sub_mul]
  congr 1
  omega

theorem unitDiff_scale (c : Int) (f : Int → Int) :
    unitDiff (fun x => c*f x) = fun x => c*unitDiff f x := by
  funext x
  simp [unitDiff, Int.mul_sub]

theorem iterDiff_scale (d : Nat) (c : Int) (f : Int → Int) (t : Int) :
    iterDiff d (fun x => c*f x) t = c*iterDiff d f t := by
  induction d generalizing f with
  | zero => rfl
  | succ d ih =>
    simp only [iterDiff, unitDiff_scale, ih]

theorem unitDiff_addFun (f g : Int → Int) :
    unitDiff (fun x => f x+g x)=fun x => unitDiff f x+unitDiff g x := by
  funext x
  simp only [unitDiff]
  omega

theorem iterDiff_addFun (d : Nat) (f g : Int → Int) (t : Int) :
    iterDiff d (fun x => f x+g x) t=iterDiff d f t+iterDiff d g t := by
  induction d generalizing f g with
  | zero => rfl
  | succ d ih => simp only [iterDiff, unitDiff_addFun, ih]

theorem iterDiff_zero (n : Nat) (x : Int) : iterDiff n (fun _ => 0) x=0 := by
  induction n with
  | zero => rfl
  | succ n ih =>
    have hz : unitDiff (fun _ => 0)=fun _ => 0 := by funext x; simp [unitDiff]
    simp only [iterDiff, hz, ih]

theorem iterDiff_comp (n k : Nat) (f : Int → Int) :
    iterDiff (n+k) f=iterDiff k (iterDiff n f) := by
  induction n generalizing f with
  | zero => simp [iterDiff]
  | succ n ih =>
    have he : n+1+k=(n+k)+1 := by omega
    rw [he]
    simp only [iterDiff, ih]

theorem iterDiff_zero_ge (n m : Nat) (f : Int → Int) (hnm : n≤m)
    (h : ∀ x, iterDiff n f x=0) (x : Int) : iterDiff m f x=0 := by
  have he : m=n+(m-n) := by omega
  have hz : iterDiff n f=fun _ => 0 := funext h
  rw [he, iterDiff_comp, hz]
  exact iterDiff_zero (m-n) x

theorem falling_diff_zero (n : Nat) (x : Int) : iterDiff (n+1) (falling n) x=0 := by
  induction n generalizing x with
  | zero => simp [iterDiff, unitDiff, falling]
  | succ n ih =>
    have he : unitDiff (falling (n+1)) = fun x => -((n+1:Nat):Int)*falling n x :=
      funext (unitDiff_falling_succ n)
    change iterDiff (n+1) (unitDiff (falling (n+1))) x=0
    rw [he, iterDiff_scale, ih, Int.mul_zero]

/-- Arbitrary finite linear combination of falling-factorial monomials.
    Entries are (degree, coefficient). -/
def fallingPoly : List (Nat × Int) → Int → Int
  | [], _ => 0
  | (n,c)::ps, x => c*falling n x + fallingPoly ps x

theorem fallingPoly_diff_zero (d : Nat) (ps : List (Nat × Int))
    (h : ∀ p ∈ ps, p.1<d) (x : Int) : iterDiff d (fallingPoly ps) x=0 := by
  induction ps with
  | nil => exact iterDiff_zero d x
  | cons p ps ih =>
    have hp : p.1<d := h p (by simp)
    have hs : ∀ q ∈ ps, q.1<d := by intro q hq; exact h q (by simp [hq])
    have hz := iterDiff_zero_ge (p.1+1) d (falling p.1) (by omega) (falling_diff_zero p.1) x
    rcases p with ⟨n,c⟩
    change iterDiff d (fun x => c*falling n x+fallingPoly ps x) x=0
    rw [iterDiff_addFun, iterDiff_scale, hz, ih hs]
    simp

theorem odd_half_zero_fallingPoly (ws : List Int) (ps : List (Nat × Int)) (A t : Int)
    (hc : A=2*t+ws.sum) (hodd : ws.length % 2=1)
    (hanti : ∀ x, fallingPoly ps (A-x) = -fallingPoly ps x)
    (hdeg : ∀ p ∈ ps, p.1<ws.length) :
    signedSub ws (lowerHalf A (fallingPoly ps)) t=0 := by
  exact odd_half_zero_of_unitDiff ws.length ws (fallingPoly ps) A t hc hodd hanti
    (Nat.le_refl _) (fallingPoly_diff_zero ws.length ps hdeg)

/-- A common nonzero integer denominator may be cleared. This covers an
    integer-grid function represented by a rational falling-factorial expansion
    after it has been multiplied by an integer. -/
theorem cleared_fallingPoly_diff_zero (d : Nat) (ps : List (Nat × Int))
    (f : Int → Int) (c : Int) (hc : c≠0)
    (hrepr : ∀ x, c*f x=fallingPoly ps x)
    (hdeg : ∀ p ∈ ps, p.1<d) (x : Int) : iterDiff d f x=0 := by
  have he : (fun x => c*f x)=fallingPoly ps := funext hrepr
  have hz := fallingPoly_diff_zero d ps hdeg x
  rw [←he, iterDiff_scale] at hz
  exact (Int.mul_eq_zero.mp hz).resolve_left hc

theorem odd_half_zero_cleared_fallingPoly (ws : List Int) (ps : List (Nat × Int))
    (f : Int → Int) (c A t : Int) (hclear : c≠0)
    (hrepr : ∀ x, c*f x=fallingPoly ps x)
    (hc : A=2*t+ws.sum) (hodd : ws.length % 2=1)
    (hanti : ∀ x, f (A-x) = -f x)
    (hdeg : ∀ p ∈ ps, p.1<ws.length) :
    signedSub ws (lowerHalf A f) t=0 := by
  exact odd_half_zero_of_unitDiff ws.length ws f A t hc hodd hanti
    (Nat.le_refl _) (cleared_fallingPoly_diff_zero ws.length ps f c hclear hrepr hdeg)

#print axioms signedSub
#print axioms signedChoices
#print axioms evalChoices
#print axioms evalChoices_append
#print axioms evalChoices_shiftNeg
#print axioms signedSub_enum
#print axioms complementSign
#print axioms sign_parity
#print axioms signedSub_reflect
#print axioms signedSub_sub
#print axioms lowerHalf
#print axioms anti_center_zero
#print axioms anti_split
#print axioms odd_half_double
#print axioms unitDiff
#print axioms iterDiff
#print axioms signedSub_unitDiff
#print axioms unitDiff_zero_addNat
#print axioms unitDiff_zero_shift
#print axioms signedSub_zero_fun
#print axioms mixed_zero_of_unitDiff
#print axioms odd_half_zero_of_unitDiff
#print axioms falling
#print axioms falling_succ_shift
#print axioms unitDiff_falling_succ
#print axioms unitDiff_scale
#print axioms iterDiff_scale
#print axioms unitDiff_addFun
#print axioms iterDiff_addFun
#print axioms iterDiff_zero
#print axioms iterDiff_comp
#print axioms iterDiff_zero_ge
#print axioms falling_diff_zero
#print axioms fallingPoly
#print axioms fallingPoly_diff_zero
#print axioms odd_half_zero_fallingPoly
#print axioms cleared_fallingPoly_diff_zero
#print axioms odd_half_zero_cleared_fallingPoly

end R140
