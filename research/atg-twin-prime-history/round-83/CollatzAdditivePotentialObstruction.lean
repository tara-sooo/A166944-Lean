import Std

set_option autoImplicit false

namespace CollatzAdditivePotentialObstruction

/-- The usual unaccelerated positive-integer transition, with 0 unused. -/
def T (n : Nat) : Nat :=
  if n % 2 = 0 then n / 2 else 3 * n + 1

def Additive {α : Type} [Add α] (F : Nat → α) : Prop :=
  ∀ a b : Nat, F (a * b) = F a + F b

/-- Strict decrease along any actual odd-to-odd shortcut. -/
def StrictOdd {α : Type} [LT α] (F : Nat → α) : Prop :=
  ∀ n m k : Nat, 1 < n → n % 2 = 1 → m % 2 = 1 →
    3 * n + 1 = 2 ^ k * m → F m < F n

/-- Five actual odd-collapsed steps, independent of any convergence conjecture. -/
theorem odd7 : 3 * 7 + 1 = 2 ^ 1 * 11 := by decide
theorem odd11 : 3 * 11 + 1 = 2 ^ 1 * 17 := by decide
theorem odd17 : 3 * 17 + 1 = 2 ^ 2 * 13 := by decide
theorem odd13 : 3 * 13 + 1 = 2 ^ 3 * 5 := by decide
theorem odd65 : 3 * 65 + 1 = 2 ^ 2 * 49 := by decide

/-- The corresponding equality of products (multiplicities included). -/
theorem oddProductCertificate :
    (7 : Nat)^2 * 11^2 * 17^2 * 13 * 65 =
      11^2 * 17^2 * 13^2 * 5 * 49 := by decide

/--
A contradiction in any ordered additive codomain with transitivity,
irreflexivity and strictly order-preserving addition.
These hypotheses hold, in particular, in the real numbers.
-/
theorem noStrictOddAdditive
    {α : Type} [Add α] [LT α] (F : Nat → α)
    (transLT : ∀ {a b c : α}, a < b → b < c → a < c)
    (irreflLT : ∀ a : α, ¬ a < a)
    (addLT : ∀ {a b c d : α}, a < b → c < d → a + c < b + d)
    (hAdd : Additive F) (hStrict : StrictOdd F) : False := by
  have h7 : F 11 < F 7 :=
    hStrict 7 11 1 (by decide) (by decide) (by decide) odd7
  have h11 : F 17 < F 11 :=
    hStrict 11 17 1 (by decide) (by decide) (by decide) odd11
  have h17 : F 13 < F 17 :=
    hStrict 17 13 2 (by decide) (by decide) (by decide) odd17
  have h13 : F 5 < F 13 :=
    hStrict 13 5 3 (by decide) (by decide) (by decide) odd13
  have h65 : F 49 < F 65 :=
    hStrict 65 49 2 (by decide) (by decide) (by decide) odd65
  have h13lt7 : F 13 < F 7 := transLT h17 (transLT h11 h7)
  have h5lt7 : F 5 < F 7 := transLT h13 h13lt7
  have hsum : F 5 + F 13 < F 7 + F 7 := addLT h5lt7 h13lt7
  have hadd65 : F 65 = F 5 + F 13 := hAdd 5 13
  have hadd49 : F 49 = F 7 + F 7 := hAdd 7 7
  rw [hadd49, hadd65] at h65
  exact irreflLT _ (transLT h65 hsum)

def StrictRawOutsideCycle {α : Type} [LT α] (F : Nat → α) : Prop :=
  ∀ n : Nat, 0 < n → n ≠ 1 → n ≠ 2 → n ≠ 4 → F (T n) < F n

/-- The same contradiction directly for ordinary forward steps outside 1,2,4. -/
theorem noStrictRawAdditive
    {α : Type} [Add α] [LT α] (F : Nat → α)
    (transLT : ∀ {a b c : α}, a < b → b < c → a < c)
    (irreflLT : ∀ a : α, ¬ a < a)
    (addLT : ∀ {a b c d : α}, a < b → c < d → a + c < b + d)
    (hAdd : Additive F) (hStrict : StrictRawOutsideCycle F) : False := by
  have h7 := hStrict 7 (by decide) (by decide) (by decide) (by decide)
  have h22 := hStrict 22 (by decide) (by decide) (by decide) (by decide)
  have h11 := hStrict 11 (by decide) (by decide) (by decide) (by decide)
  have h34 := hStrict 34 (by decide) (by decide) (by decide) (by decide)
  have h17 := hStrict 17 (by decide) (by decide) (by decide) (by decide)
  have h52 := hStrict 52 (by decide) (by decide) (by decide) (by decide)
  have h26 := hStrict 26 (by decide) (by decide) (by decide) (by decide)
  have h13 := hStrict 13 (by decide) (by decide) (by decide) (by decide)
  have h40 := hStrict 40 (by decide) (by decide) (by decide) (by decide)
  have h20 := hStrict 20 (by decide) (by decide) (by decide) (by decide)
  have h10 := hStrict 10 (by decide) (by decide) (by decide) (by decide)
  have h65 := hStrict 65 (by decide) (by decide) (by decide) (by decide)
  have h196 := hStrict 196 (by decide) (by decide) (by decide) (by decide)
  have h98 := hStrict 98 (by decide) (by decide) (by decide) (by decide)
  change F 22 < F 7 at h7
  change F 11 < F 22 at h22
  change F 34 < F 11 at h11
  change F 17 < F 34 at h34
  change F 52 < F 17 at h17
  change F 26 < F 52 at h52
  change F 13 < F 26 at h26
  change F 40 < F 13 at h13
  change F 20 < F 40 at h40
  change F 10 < F 20 at h20
  change F 5 < F 10 at h10
  change F 196 < F 65 at h65
  change F 98 < F 196 at h196
  change F 49 < F 98 at h98
  have h11lt7 := transLT h22 h7
  have h17lt11 := transLT h34 h11
  have h13lt17 := transLT h26 (transLT h52 h17)
  have h5lt13 := transLT h10 (transLT h20 (transLT h40 h13))
  have h49lt65 := transLT h98 (transLT h196 h65)
  have h13lt7 := transLT h13lt17 (transLT h17lt11 h11lt7)
  have h5lt7 := transLT h5lt13 h13lt7
  have hsum := addLT h5lt7 h13lt7
  have hadd65 : F 65 = F 5 + F 13 := hAdd 5 13
  have hadd49 : F 49 = F 7 + F 7 := hAdd 7 7
  rw [hadd49, hadd65] at h49lt65
  exact irreflLT _ (transLT h49lt65 hsum)

#print axioms odd7
#print axioms odd11
#print axioms odd17
#print axioms odd13
#print axioms odd65
#print axioms oddProductCertificate
#print axioms noStrictOddAdditive
#print axioms noStrictRawAdditive

end CollatzAdditivePotentialObstruction
