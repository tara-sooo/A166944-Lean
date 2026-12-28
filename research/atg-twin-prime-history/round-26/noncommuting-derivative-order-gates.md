# Actual noncommuting derivative order gates: positive values and exact budgets

Paper calculation in the same true prime p, m=p+2 dyad of Round 25. The arithmetic derivative is d(m)=partial m. Put delta=d(m)-1, E=e_12, E^2=0, and use the fixed swap matrix G=[[0,1],[1,0]], which does not commute with E. The simultaneous actual J-history has
```
J(m)=m I+d(m) E,
J(p)=p I+E,
U_delta=J(m)-J(p)-I=I+delta E.
```
There is no division by the root prime in U_delta, and no inserted primality marker. At a genuine twin delta=0; for a composite m, delta>=2 sqrt(m)-1 by the elementary derivative bound. The following positive local values are **not** an independent twin lower bound.

Write f(v)=log 2-log(1+exp(-v)). In the finite-place price laws let v= -lambda log|delta|_ell=lambda v_ell(delta) log ell for nonzero integer delta. All geometric lengths and logarithms below use natural-log units. We use only the exact two-site diagonal price, integral-point maps and their tensor products, and the polynomial Gauss extension / Newton-cut budget of the pinned official [December 14 ATG manuscript](https://github.com/openai/math/blob/0364b3e06d1c3b91010358658966a9ae79491f15/preprints/Simultaneous-adelic-comparison-and-arithmetic-tensor-geometry-December-14-2026/build/main.tex), Def. A-price, Propositions A4 and A5.

## 1. Three sites: the two actual orders of a fixed noncommuting gate

Place A--B--C along a line, at gaps a,c>0 and width w=a+c. Use the common tensor
```
T_delta = e_0@A tensor (G U_delta)@B,C
                  + e_1@A tensor (U_delta G)@B,C
        = e_0 tensor (G+delta e_22)
                  + e_1 tensor (G+delta e_11).
```
The two products are not replaced by their scalar commutator. Contract at B against the first coordinate covector. The resulting long A--C matrix is [[0,1],[delta,1]], with determinant -delta. Hence for delta!=0 the generic geometric value is w log 2: this contraction gives the long rank-two wire lower bound, and the upper bound is the ordinary two wires A--B and B--C and the core contraction at B.

At a finite place its same long-wire contraction has Smith factors (1,delta), giving
```
P_ell(T_delta) >= w log(1+exp(-v/w)).
```
For the upper bound use the integral unimodular A-basis f0=e0+e1, f1=e1:
```
T_delta = f0 tensor (G+delta e_22)
                    + delta f1 tensor (e_11-e_22).
```
Prepare a weighted A--B wire (1,delta) and an ordinary B--C wire; perform the displayed integral core readout at B. Thus
```
P_ell(T_delta) <= a log(1+exp(-v/a)) + c log 2.
```
The positive deficit in this genuinely three-site order tensor is therefore
```
a f(v/a) <= w log 2-P_ell(T_delta) <= w f(v/w).               (1)
```
If delta is an ell-adic unit this reads exact zero, including at 2. At a genuine twin delta=0 the tensor is just a fixed A vector times the B--C wire, with geometric and all local prices c log 2; (1) refers to the nonzero-delta generic value.

For delta!=0 the finite-place sum is supported on its prime divisors. Taking the right derivative at lambda=0 in (1) gives exactly (1/2)log|delta| for the summed deficit. For finite lambda its total is at most (lambda/2)log|delta|. Its archimedean Frobenius norm squared in the original basis is 4+2delta^2, so the direct global comparison does not yield a strict surplus: the real logarithmic cost is of order log|delta|, even though the local gains are genuinely positive.

The A5 Archimedean deformation discount also has an exact check here. Use the same polynomial S(V)=T_V and specialize V=delta. For a negative Gauss weight -u on V, u>0, its highest coefficient
```
Z=e0 tensor e22 + e1 tensor e11
```
is a shared binary index at all three points, hence H(Z)=w log 2. The top coefficient of S(V)^(tensor n) is exactly Z^(tensor n), so A4 gives H_{-u}(S)>=w log 2+u. Conversely V^-1 S(V) has integral coefficients in that Gauss valuation, and the two-wire upper bound gives H_{-u}(S)<=w log 2+u. Therefore
```
H_{-u}(S)=w log 2+u.
```
In A5 choose this state with mass lambda log|delta|/u and log radius zero. The norm on the unit circle is sqrt(6). The corresponding bound is lambda(log sqrt(6)+log|delta|), not half the height. There is no omitted pole, but also no additional positive room from discounting this branch.

## 2. Four sites: two controlled noncommuting insertions and a true height discount

Here actually retain both independent control legs, not a matrix flattening of their signed sum. Place A--B--C--D collinearly with gaps a,c,b>0, width w=a+c+b. Use
```
S_delta = sum_{i,j in {0,1}}
 e_i@A tensor (U_delta^i G U_delta^j)@B,C tensor e_j@D.
```
At both controls choose the same integral basis f0=e0+e1, f1=e1. In that basis the four control coefficients on B,C are respectively
```
G,    delta E G,    delta G E,    delta^2 E G E,
```
with EG=e11, GE=e22, EGE=E. These are the actual ordered products using the fixed noncommuting gate. Contract B with its first covector and C with its second; the resulting long A--D matrix in the control bases is exactly diag(1,delta^2). Thus for nonzero delta, H=w log 2: the long wire is a lower bound, while the three wires A--B, B--C, C--D are an upper bound, with the local maps E^i and E^j and the fixed G in the core.

At any finite place of this integer tensor the long contraction gives a lower price w log(1+exp(-2v/w)). For its upper price, put the weighted wire (1,delta) along each of A--B and D--C, and an ordinary wire of size 2 along B--C. At the two internal positions the coefficient maps E^i, E^j and G are integral. Consequently
```
a f(v/a)+b f(v/b) <= w log 2-P_ell(S_delta)
                                  <= w f(2v/w).             (2)
```
Both bounds have first derivative 1 with respect to v at zero, and the upper bound is <=v for each v>=0. Therefore the summed finite-place right derivative is exactly log|delta|. All these finite-place losses vanish where delta is a unit. At such a place the control diagonal scalings by delta are integral equivalences; this carrier has no further special unit-parameter degenerations.

There is a genuine **Archimedean discount by A5** in this four-site configuration. In the unimodular control bases the polynomial S(V) has five nonzero unit monomials, so its unit-circle Frobenius norm is sqrt(5). At weight -u, the same two weighted control wires and ordinary internal wire are valid, as the V factors are supplied by the wires instead of the integer core. Conversely the long A--D contraction is still diag(1,V^2). Hence
```
w log(1+exp(2u/w)) <= H_{-u}(S)
 <= a log(1+exp(u/a))+c log 2+b log(1+exp(u/b)).
```
In particular (H_{-u}(S)-w log 2)/u tends to 1 as u decreases to zero. Apply A5 at infinity with this state, mass lambda log|delta|/u and log radius zero. Passing to the small-u limit yields the budget
```
lambda (log sqrt(5)+log|delta|).
```
The naive raw Frobenius log cost on S_delta was approximately 2 log|delta|, so this is a real improvement from a common nonflattening placement and one polynomial deformation, with no row-dependent choice of denominator place. But the sum of positive finite deficits in (2) is <=lambda log|delta|, exactly the leading Arch budget; no strict surplus results. This comparison is about the same four-site tensor and is not a sum of differently chosen configurations for different places.

## 3. Optional residue information, and the remaining gap

For example if all prime factors q of m are congruent to the same unit r modulo a fixed odd M, and Omega(m) is 1 modulo lcm(M,ord_M(r)), the actual derivative identity gives d(m) congruent to Omega(m) r^(Omega(m)-1) congruent to 1 modulo M. Thus delta is divisible by M on those same rows. Equations (1) and (2) then read the genuine local contacts on the same fixed objects, not on an external new sample. This observation supplies no lower on the number of such true shifted-prime rows, and each forced contact is still included in log|delta| and the budgets just calculated.

**Status.** These are new noncommuting three- and four-site order-gate comparisons on the actual arithmetic-derivative history. Positive finite-place loss, its exact first derivative, and the four-site nonlinear Gauss archimedean discount are proved. There is no independent lower forcing a strict excess beyond the finite/Arch cost. Neither the true prime-pair count nor a new positive return mass has been established.
