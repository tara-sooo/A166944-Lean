# A physical boundary pencil: two different p-adic lifting laws

This is one actual legal forest and one observable throughout. It refines a finite test, not the asymptotic absorption estimate. Reference commit ac1fe6e3c88105112850aedb57e1742155d7f254. Use the w=90, cut 444 greatest-policy six-fork forest of green-boundary.md with five actual ends (all label-free in this control).

## One coefficient, one hidden scalar per end

Take a single parameter T. On a physical edge x→y with genuine label q and displacement d(q), let z_x=z_y and a_x=a_y+(q+T d(q))z_y; the terminal condition is a_τ=(1+Tτ)z_τ. This is unimodular integral transport over Z[T]. Define ν_τ=0, ν_x=ν_y+q. Then a_v=(1+ν_v+Tv)z_τ. The one signed start observable gives the raw matrix
  J(T)[i,:]=(1+ν_s+Ts)e_{τ(s)}−(1+ν_u+Tu)e_{τ(u)} .
Thus J(T)·1=Δν+TΔx with the same true boundary scalar at every use of each terminal. This is *one* polynomial-valued tested column, not a simultaneous factorization of the two separate coefficient columns through the same constant matrix; ranks from different specializations cannot be added. For integer T the raw Frobenius height is bounded by (1/2)log(2n)+log(1+max|ν|+|T|max|v|). Subtracting a common cut from v would give another legitimate pencil and retain the observed differences, but changes its minors: the computation here uses the actual raw site v. On the two residue branches considered below, all columns remain primitive at the tested prime even *before* differencing (T≡0 and the exposed column gcds at zero are 1).

## Exact maximal-minor ideal near T=0

Order terminal columns 462,522,618,642,660. Use the following four core rows in columns 1,2,3:
  (u,−v,0), (0,w,−z), (−d,0,c), (e,0,−c)
with u=148+612T, v=70+594T, w=107+630T, z=8+624T,
d=127+588T, c=21+636T, e=216+678T.
The two remaining rows are (0,0,0,−(1+642T),1+660T) and (0,0,−(74+690T),68+708T,0). In every nonzero maximal minor those two rows are forced by columns 4 and 5. The full maximal-minor ideal therefore is
  (1+660T)(68+708T) · I_3(core).
The sum of the last two core rows is (e−d,0,0)=(89+90T,0,0). When this pivot is a unit, integral elimination gives I_3(core)=(vz,vc,wc), the two-column minors left after this pivot.

* **At 7 and T≡0 mod 7:** both outer factors, 89+90T, z and w are units. Hence four Smith factors are units (rank mod 7 is 4 as at zero), and the last exponent is
  min(v_7(70+594T),v_7(21+636T)).
Both slopes are units. Their respective roots coincide modulo 49 at T≡21, but not modulo 343: 70·636−21·594=32046 has 7-valuation exactly 2. Thus the exponent is exactly 2 at T≡21 mod 49, and exactly 1 at every other T≡0 mod 7. There is no common third-digit lift.
* **At 17 and T≡0 mod 17:** (e−d), w, c and 1+660T are units. The core has a unit maximal minor. With four unit Smith factors, the last exponent is exactly v_17(68+708T). The common root above zero lifts uniquely to every p-adic order, T=−17/177; its second- and third-digit representatives are 204 mod 289 and 1360 mod 4913. At the *exact rational* root the global rational rank is 4, so that value cannot be used while claiming full real rank. Every nonnegative integer specialization has rational rank 5: all relevant outer factors, (e−d), w and c are strictly positive.

This is a quantitative difference between sites of a *single* physically shared observable. More generally, the first lifting test for a fixed integer matrix pencil with maximal minors f_j, all divisible by p at T=0, is the simultaneous system f_j(0)/p+t f'_j(0)≡0 mod p for T=pt. It is not permissible to choose different t for different minors.

## Distinguish a lifted global minor from a lifted local edge equality

Take the single integer T=5117 (21 mod 49, 204 mod 289). Over Q J(T) has rank 5; both the 7- and 17-local Smith lists have four units and last exponent **exactly two**. Nevertheless an actual edge with label p has increment p+T d(p), not p alone. Its valuation in this example is exactly 1 at both p=7 and p=17. To keep the *same increment as at T=0* modulo p² requires T≡0 mod p²; to make the actual equality a_x=a_y hold modulo p² for a unit z requires T≡−p/d(p) mod p², giving 7 mod 49 for p=7 and 272 mod 289 for p=17. Neither equals the corresponding global second-order lift. The difference is structural: two-site high precision in a boundary minor does not turn either underlying deep edge into a twice-divisible edge. For arbitrarily high finite 17-precision one may use ordinary positive integer CRT lifts with the fixed 7-class, but |T| and its height must be paid; this does not bound the number of paid endpoints.

Verification: python3 -B boundary_pencil.py /path/to/pinned/repo (siblings green_boundary.py, fork_boundary.py and shared_boundary.py). Exact raw rows from the legal graph, direct maximal minors/Smith data and both sets of lifts were checked. See boundary-pencil-results.json. Paper formulas cover all orders on these two branches; the replay also enumerates their roots through the third power. No Lean or infinite-family claim.
