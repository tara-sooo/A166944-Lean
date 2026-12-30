# Actual prime-partner compensation with polynomially fine position cells

This continues the R135 genuinely named *semiprime* partner comparison in the opposite direction. A true prime partner cannot retain its full individual name: the exact physical difference fixes the other coordinate then. We prove a nontrivial **unconditional** coarsening with polynomially many partner-position cells, retaining a positive prime-only negative core and its required exterior compensation on the same cells. It uses a short-interval prime distribution theorem, not a distribution law for actual prime pairs.

## 1. Definitions and result

Use the original R124 half-slab, orientations y=m+ε, ε=±2, L=log x, H=Π₂ x/L, and the original D={m squarefree: P^-(m)>x^δ}, δ=1/3650. Let W_P=(-B-Z_P-Y_P-X_P)P(y) be precisely the prime-partner portion of W''. The X_P is the original triple correction. No A partner appears in this summand. Choose unordered true pins b=rs, x^δ<r<s≤x^.001. As in R130 the outside counts are incidence counts over all selected pairs, not a partition by the two least primes.

Set

    a0=.002+δ(26·16/15+64/225)=.00967610350076…,
    ν0=.49+a0=.49967610350076…,
    0<κ<.5−ν0.                                              (1)

For each x choose a partition of the partner slab into O(x^κ) consecutive intervals J of lengths at most w=x^(1−κ); in particular the regular grid with this width is allowed. Define separate cells (ε,b,J), and let T_{ε,b,J} be the actual signed sum of W_P on D, b|m, y∈J. Let C be the actual inner two-pin core of R126 with precisely these pin bounds and all other prime factors of m above x^.245. Let I_{ε,b,J}=−Σ_C W_P in the cell and O_{ε,b,J}=Σ_{D\C} W_P in the cell. In particular T=O−I exactly. Then

    limsup Σ_{ε,b,J}|T_{ε,b,J}|/H < .000097,                 (2)
    I_{ε,b,J}≥0,  liminf Σ I_{ε,b,J}/H > .868,              (3)
    limsup Σ|O_{ε,b,J}−I_{ε,b,J}|/H < .000097,
    liminf Σ O_{ε,b,J}/H > .8679.                           (4)

Thus any subcollection of the coarse partner-name cells, even selected after inspecting their signs, keeps the same total discrepancy debit. The positive reference is asserted only in aggregate, not for each individual cell. A concrete choice is κ=.0003, which gives genuine intervals of length x^.9997, much shorter than R126's x exp(−L^(1/4)) matched blocks. No assertion of positivity on every interval is made.

## 2. The actual prime AP input for the refined cells

Use A. Perelli, J. Pintz, S. Salerno, *Bombieri's theorem in short intervals*, Annali SNS Pisa (4) 11 (1984), 529–539, [primary PDF](https://www.numdam.org/article/ASNSP_1984_4_11_4_529_0.pdf), equation (2) on p.529 and Theorem on p.530. In its notation w=x^θ, Q=x^ν/log^B x, with θ>3/5 and ν<θ−1/2, the theorem gives arbitrarily fixed logarithmic saving in

    Σ_{n≤Q} max_{(c,n)=1} max_{h≤w, x/2≤z≤x}
        |ψ(z+h;n,c)−ψ(z;n,c)−h/φ(n)| ≪_A w/L^A.             (5)

These exact exponents and both maxima were checked in the page images. We use θ=1−κ and choose ν strictly between ν0 and θ−1/2, so the log-power restriction on Q still contains every n≤x^ν0. The prime shift ±2 only specifies reduced residue classes at odd n.

The weighted divisor-power version of (5) follows as in R121: the individual discrepancy is O(L^C w/n) by counting multiples (w≫n), and Cauchy with Σ_{n≤x}τ(n)^C/n≪L^{C'} retains arbitrary log precision. Summing the maximum over the O(x^κ) cells then costs only O_A(x/L^A), after choosing A sufficiently large. Partial subintervals of a cell are permitted. Removing prime powers from ψ costs, across the disjoint cells, O(√x L^C) for each n, since each power is counted at most once even when the class/subinterval maximum is taken separately in each cell. Multiply by at most x^ν0+o(1) with the fixed divisor powers, giving a fixed power saving. Apply partial summation in each cell to remove or restore the bounded smooth log weights and replace the deterministic length main by the unconditioned actual prime sum divided by φ(n), using the n=1 estimate of (5). All errors have arbitrary log precision after summation over all cells and all moduli. The partner weights may be multiplied by arbitrary independent bounded scalars in each cell.

The key distinction from the R135 A-name step is that the P source never changes: only its actual interval restriction changes. Each expanded modulus n has b|n. The number of selected unordered b dividing n is bounded by a constant depending on δ, since the two prime factors are both >x^δ. More generally every additional short divisor representation contributes only its fixed divisor-power multiplicity. Thus for an arbitrary array g_ε(b,J), |g|≤1, there is **no** additional factor x^.002 in the distribution discrepancy. Sum its absolute estimates before choosing g. We are not asserting BV for a prime sequence multiplied by an arbitrary function of each individual prime.

## 3. Transfer the original coefficient without changing the fork

Use the original R121 short Vaughan identities for B, R122 singleton correction, R123 pair correction and R124 triple correction, applied to P alone. Their principal cancellations are separate for each source A or P. With a fixed b and J insert the constant g_ε(b,J); any other marked divisor may vary as in the original expansion, and the genuine prime-AP main in this interval is precisely its **own** unconditioned prime count. Thus the same zero principal terms (the T_1 derivative independent of the auxiliary squarefree divisor's choice, T_2 zero, and the short Möbius complements of the correction terms) hold. All lcms include b and are at most x^.49 times the combined auxiliary marked product. Formula (5) with the weighted/partitioned version just proved pays them at arbitrary log precision. The exceptional prime powers and long-largest-factor complement powers in R121 are discarded only at their original power cost; the arbitrary g has modulus at most one, each physical row belongs to one J, and the divisor incidence multiplicity remains the same.

Keep the R130 two-pin cutoff exactly: rank 26+4i in bands of heights δ16^(−i). The total short product exponent is a0 in (1), strictly below 36δ, hence the Möbius principal cancellation has its original positive margin. The signed polynomial properly expanded is therefore arbitrarily log-small, now with the partner interval retained. Its product-cut positive error bound is exactly the one in R130 §1, with multiplier 2 log²(3.65), the original pointwise coefficient bound 242962465351, and the same .38 upper and dominating series. Indeed the sum over J is a partition of actual rows; bounding |g_ε(b,J)| by one introduces no new multiplicity. The P-only positive error can be bounded by the original combined A+P positive upper, not by assuming P and A errors cancel. The squareful deletion on the remaining rough set retains its original power saving. Thus the certified bound <.000097H from R130 is valid for the P part with the arbitrary cell weights. Choosing each g to be the sign of that cell's actual T proves (2).

## 4. The retained actual prime-only negative mass

R126, `two-pins-on-the-same-signed-sum.md` §§1–2, gives on its inner `.245` core W''≤0 and −W''≥L(P+2.5A) except in the two-macro interval with the smaller macro height in (.46−t,.48], t=log b/L. This is a pointwise sign on each actual row, so it applies to our smaller pin ranges and to P alone. The two pins are unique on C. Here t≤.002, so the exceptional region has limiting width at most .022, and the two macro heights there have product at least .458·.518. The true lower sieve at cofactor level x^.56, roughness x^.245, used in R126 §2 applies unchanged with our restricted pins, and on **P alone** its survivor coefficient is

    c0=(25/7) log(9/7).

The actual BFI well-factorable distribution below 4/7 for this fixed shift is used only for the summed positive reference, as in R126, not for any assertion on each small J. The full marked level is now x^.562, strictly smaller than the already-paid x^.57 there. All pin-sharing powers and squareful removals are covered by the same positive error. The actual positive upper on the exceptional two-macro region is at most 4.094 times its ordinary integral (conservative, since only P is used), so the retained negative lower per unit pin measure is at least

    c0−4.094·.022/(.458·.518).

Both orientations and unordered genuine pair pins give harmonic measure log²(.001/δ)=log²(3.65). Indeed the ordinary harmonic square, minus the negligible diagonal, has factor 1/2 from ordering and factor 2 from the two orientations. Hence

    liminf Σ I_{ε,b,J}/H
      ≥ [ (25/7)log(9/7) − 4.094·.022/(.458·.518) ] log²(3.65)
      > .868.                                               (6)

All cutoff boundaries use the same ordinary limiting-integral enlargement as R126. The rational lower check supplied alongside this note uses positive logarithm series at rational inputs and does not rely on floating point. Since all inner-core W_P are nonpositive, I_{ε,b,J}≥0 individually. This proves (3), and T=O−I proves (4), without treating a subset of signed outside rows as an independently favorable credit.

## 5. Exact name obstruction and a real narrow-cell test of the exterior

Retaining the full individual prime name p=y would give at most one m=p−ε in each (ε,b,p) cell. Its variation is then the absolute sum of the physical W_P, at least the negative core (6), and is **not** bounded by .000097H. More generally, for any partition into intervals of length <x^(2δ), each m pinned by b lies in one fixed residue progression with gap b>x^(2δ). Hence there is at most one m per b and cell in this range too, even if an interval contains numerous other primes. This is an exact obstacle to taking the claimed variation all the way down to fully named primes, not a limitation of a particular large-sieve proof. It leaves the large intermediate interval-width gap open.

On the positive side, attach the genuine test E_J=1_{m+ε∈J} to a coarse partner cell y∈J. On the true rows it is identically one. It is no longer automatic in the R126 independent matched blocks of scale ell ≍x exp(−L^(1/4)), since w≪ell. Consider a hybrid restoring the actual C rows and, optionally, their transposes and the original one-pin protected rows, and using on the remaining rough pairs at most a bounded multiple of the positive independent matched-block density. One may attach arbitrary signed coefficients of magnitude at most C_δ L times P(y). For fixed actual prime partner p, its J cell determines the allowed m interval of length ≤w (intersection with its ell-block only decreases the count). With b|m there are at most O(w/b+1) choices. The density bound on the rough coordinates is O_δ(1/ell). Summing over p and b, using π(x)≪x/L, Σ_b1/b=O_δ(1), #b≤x^.002, gives an absolute exterior bound

    O_δ(x(w/ell+x^.002/ell))=o(H).                          (7)

Transposed actual C rows cannot pay a P-part cell, since their partner is the original composite m, and the original restored one-pin protected rows have at most one pin of this small size (their transposes also have composite partner). Thus this bounded-density hybrid fails the **actual** signed constraints (2)–(4) with E_J included: it would need >.8679H of total signed exterior on precisely the named coarse incidences. The proof does not rule out a genuinely singular exterior correction; nor does it bound the total signed R124 ledger by a favorable absolute constant. In particular it is not a twin-prime lower. The localization is an independent actual constraint linking genuine low-degree negative rows to their compulsory balancing exterior, with prime partner positions at polynomially finer scale than the existing matched-block model.
