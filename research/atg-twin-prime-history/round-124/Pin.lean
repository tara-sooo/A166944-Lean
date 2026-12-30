import Std

/-! Log coordinates in units of L/100. The hypotheses are the local
inequalities from the divisor expansion, not prime distribution. -/
namespace ATG.R124.Pin

theorem opposite (t a b c d : Rat) (total : 99 < t+a+b+c+d)
    (edge : t+a+b ≤ 48) : 48 < c+d := by grind

/-- The three pairs of opposite edges each have exactly one edge of F
when f = 3. G cannot use a pair already occupied by F. -/
theorem graph (f g : Int) (q : 0 ≤ g) (bound : 2*f+g ≤ 6) :
    f ≤ 3 ∧ (f=3 → g=0) ∧ (f=2 → g≤2) ∧ (f=1 → g≤4) := by omega

theorem tiny (t i j k l : Rat) (top : t+i+j+k+l ≤ 100)
    (pair : t+i ≤ 20) (least : j ≤ k) (other : j ≤ l) :
    t+i+j ≤ 48 := by grind

theorem late (t a b c d : Rat) (ht : t ≤ 8) (ha : 17 ≤ a)
    (hb : 17 ≤ b) (hc : 17 ≤ c) (top : t+a+b+c+d ≤ 100)
    (exceptional : 46 < t+d) :
    t+a+b ≤ 48 ∧ t+a+c ≤ 48 ∧ t+b+c ≤ 48 ∧ 38 < d := by grind

/-- A gap edge ij has cost s = sigma - i - j - (t-tau).
Its A debit is 2-s minus any edge payment. -/
theorem gap (t tau i j sigma s : Rat) (hi : sigma ≤ 100) (lo : 99 < sigma)
    (small : t ≤ 8) (gate : 0 ≤ t-tau ∧ t-tau ≤ 1) (short : i+j ≤ 48)
    (miss : 48 < t+i+j) (id : s = sigma-i-j-(t-tau)) :
    50 < s ∧ s ≤ 60 ∧ (t+i+j ≤ 49 → 50+tau < s) := by grind

theorem paid (t i j : Rat) (large : 3 < t) (wide : 46 < i+j) :
    49 < t+i+j := by grind

theorem disjointGap (t a b c d sigma : Rat) (lo : 99 < sigma)
    (id : sigma=t+a+b+c+d) (ab : a+b ≤ 48) (cd : c+d ≤ 48) :
    3 < t ∧ sigma-t ≤ 96 ∧ (sigma-a-b)+(sigma-c-d)=sigma+t := by grind

theorem zero (tau s debit : Rat)
    (ht : tau ≤ 8) (ps : s ≤ 360) (ad : debit ≤ 900) :
    -1300+3*tau+debit ≤ 0 ∧ -400+s ≤ 0 := by grind

theorem oneSparse (tau s debit : Rat)
    (ht : tau ≤ 8) (ps : s ≤ 180) (ad : debit ≤ 450) :
    -600+2*tau+debit ≤ 0 ∧ -200+s ≤ 0 := by grind

theorem oneFull (t sigma s paid : Rat) (hi : sigma ≤ 100)
    (lo : 99 < sigma) (all : s=2*(sigma+t)) (pay : 400 ≤ paid) :
    -600+2*t+(800-s-paid) ≤ 0 ∧ -200-2*t+s ≤ 0 := by grind

theorem twoSparse (tau s debit : Rat)
    (ps : s ≤ 60)
    (ad : debit ≤ 150-tau) :
    100+tau+debit ≤ 250 ∧ s ≤ 250 := by grind

theorem twoPaid (tau s debit : Rat)
    (ht : tau ≤ 8) (ps : s ≤ 60) (ad : debit ≤ 50) :
    100+tau+debit ≤ 201 ∧ s ≤ 201 := by grind

theorem twoFull (t sigma s paid : Rat) (hi : sigma ≤ 100)
    (lo : 99 < sigma) (all : s=sigma+t) (pay : 200 ≤ paid) :
    100+t+(400-s-paid) ≤ 201 ∧ -t+s ≤ 201 := by grind

theorem three (a p : Rat) (ha : -800 ≤ a) (hp : -200 ≤ p) :
    -a ≤ 800 ∧ -p ≤ 200 := by grind

theorem lateMissing (u a p : Rat) (mass : 0 ≤ u ∧ u ≤ 100)
    (ha : -1200 ≤ a) (hp : -300 ≤ p) :
    u-100-a ≤ 1200 ∧ -u-p ≤ 1200 := by grind

theorem six (g b y z : Rat)
    (count : 0 ≤ g) (raw : -48-100*g ≤ b ∧ b ≤ 0)
    (pay : -6000+400*g ≤ y) (prime : -32 ≤ z) :
    b-(600-300*g)-y ≤ 6000 ∧ -y ≤ 6000 ∧
    -b-z-(-1500+300*g) ≤ 6000 ∧ 1500-300*g ≤ 6000 := by grind

#print axioms opposite
#print axioms graph
#print axioms tiny
#print axioms late
#print axioms gap
#print axioms paid
#print axioms disjointGap
#print axioms zero
#print axioms oneSparse
#print axioms oneFull
#print axioms twoSparse
#print axioms twoPaid
#print axioms twoFull
#print axioms three
#print axioms lateMissing
#print axioms six
end ATG.R124.Pin
