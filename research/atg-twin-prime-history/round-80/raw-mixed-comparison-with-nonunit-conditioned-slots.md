# R80: nonunit CRT fibres and actual conditioned all-slot removal in the raw mixed comparison

This extends R79's genuine unbalanced live/prime-proxy cross removal to arbitrary overlap of the selected opposite pin primes with the original slot palette, and also to real h' sharing primes with the shift. The selected opposite mask primes are <=W and coprime to 6k and any fixed external class modulus. The row factors remain W-rough (hence units at these mask primes), but z=m'h need not be a unit there. We account for its **exact nonunit gcd** in each physical residue class by conditioning the real live h-slot product, rather than treating that class as uniformly distributed in units. Its lost totient factor is compensated by the genuine prescribed-prime-power harmonic mass. No live/live or balanced-sector comparison follows.

The inputs and actual original branch conventions are those of R77–R79, in particular the fixed source of original #011 §04–05, published Dirichlet GRH, exact +3 identities, and the explicit universal companion block-sieve polynomials. All estimates below are within the genuine unbalanced raw separated term, not its nonraw ideal-graph continuation.

## 1. Genuine all-slot coefficients conditioned on a divisor

Use the actual h coefficient a_h from an original §05 separated branch (or its conjugate and actual translated phases), h~H_0 of fixed polynomial height. Let \widetilde a_h be its positive same-slot majorant (remove phases and the optional group parity sign, retain the actual labelled slots, factorials and damping). Let g be any supplied divisor of subpower size, g=x^{o(1)}. If some prime of g is outside the actual h palette, the corresponding coefficient is zero. Otherwise the following uniform estimates hold.

For every nonprincipal polynomial-height character eta, every polynomial-height Mellin twist, and any actual product interval,
\[
 \left|\sum_{y\,:\,gy\in I}a_h(gy)\eta(y)y^{it}\right|
                      \ll_\epsilon (H_0/g)^{1/2}x^{\epsilon+o(1)}.
                                                               \tag{1}
\]
This is a claim about the actual conditioned product, not a generic bounded sequence under a divisibility restriction. Its positive harmonic mass satisfies
\[
 \sum_{h\asymp H_0,\,g\mid h}\widetilde a_h(h)
                          \ll H_0 L^C C_*^{\Omega(g)}/g,
                                                               \tag{2}
\]
where C,C_* fixed and \Omega counts prime powers. The same upper applies to the absolute a_h mass. In particular no independence of repeated actual label occurrences after the pin is needed.

Proof of (1). For each specified ordinary prime p of g with exponent a=v_p(g), enforce at least a original occurrences of p in its actual h band. If the band has too few slots the coefficient vanishes. Otherwise choose the first a occurrences in the original fixed slot ordering and specify their positions. Different distinct forced primes have disjoint chosen positions; every actual compatible ordered tuple belongs to one such assignment. The remaining slots before these prescribed occurrences exclude the corresponding prime value; after the last fixed occurrence it is allowed again. Fix the chosen prime variables and divide their product out by g's ordinary part, one factor per prescribed occurrence. The count of assignments is bounded by r_0^{\Omega(g_{\rm ord})}, and the number of finitely excluded labels per interval is at most O(L). GRH prime sums on all remaining original exponent-one slots retain their square-root estimate (the palette primes are >=L^{20}).

For the group part use R77/R78's exact ordered distinct-prime exponent expansion within each original group. Prescribe that each required group prime is present at its unique position, with exponent b>=v_p(g). Factor the given p^{v_p(g)} out of its fixed prime power, retaining the fixed remaining p^{b-v_p(g)} in y. Exclude the already fixed distinct primes from the remaining variables and impose their mutual distinctness by the same partition-lattice Mobius identity as in R77. Group parity and q_0 damping remain those of the **original** exponent/distinct-count pattern, including the forced exponents; they are constants in the expanded term. A forced repeated power is not treated as a new group mark. The total count of group occurrences is O(L^{9/10}) from the physical h support; all possible position, exponent, dyadic and Mobius costs remain exp(O(L^{9/10}\log L)) times the subpower ordinary assignment cost, hence x^{o(1)}. Exclusion of a fixed subpower-divisor's distinct pinned prime list costs harmless O(L) deleted primes in any unpinned true-prime interval. Merged variable exponent >=2 uses the trivial P<=P^{a/2} bound as before, even if eta^a is principal. The product scale of all remaining variable powers, multiplied by their fixed leftover prime powers, meets H_0/g times x^{o(1)}. Mellin separation of the actual y interval and slot phases gives (1), since removing fixed variables can only decrease the square-root product bound. All fixed prime contributions to eta and Mellin factors are retained, with absolute value at most one. No tail of the original group part is discarded.

Proof of (2). Use the normalized harmonic product laws of original §04, for the actual selected ordinary slots and group part. In an ordinary band the joint event that every required prime p occurs at least a_p times is upper bounded by a union over disjoint choices of a_p slots, each fixed occurrence costing 1/(p V_j); V_j is bounded above/below and r_0 fixed. Thus the joint occurrence probability is at most C_*^{\sum a_p}/\prod p^{a_p} for that band. The total ordinary harmonic mass of the selected slots and their actual normalization is L^{O(1)}, also when no slots in a band are selected. For a group with forced prime set S and powers a_p, its unnormalized restricted harmonic generating Euler factor is
\[
 Z_{g,S}(q)=\prod_{p\in S}\frac{q\,p^{-a_p}}{1-1/p}
         \prod_{p\notin S}\left(1+\frac q{p-1}\right).
\]
The actual marked group weight uses its derivative at q_0=1/2 divided by V_g. If S is nonempty, this is bounded by
\[
 \frac{Z_{g,\bar S}(q_0)}{V_g}
  \left(|S|q_0^{|S|-1}+q_0^{|S|+1-1}
      \sum_{p\notin S}\frac1{p-1+q_0}\right)
                    \prod_{p\in S}\frac{p^{-a_p}}{1-1/p}
          \ll \prod_{p\in S} C_* p^{-a_p}.
\]
The derivative contains the usual |S| contribution from a forced mark and the sum over marks outside S; the constants are uniform because V_g and the derivative Euler mass have the original fixed bounds and q_0=1/2. Its unrestricted normalization H_g>=1; if S empty the occurrence probability is one. Multiplying the independent original group parts, then dropping any parity projection for this positive upper, proves an overall harmonic mass O(L^C C_*^{\Omega(g)}/g). Restricting to the actual h dyad and multiplying by h\ll H_0 gives (2). This is an **upper** on actual conditioned harmonic slot mass; it does not impose any conditional prime factor distribution on h after the physical graph.

For precision in later principal boundary smoothing, the divisor envelope of the actual branch is also uniform on this subset:
\[
       |a_h(gy)|\ll L^C\tau(g)\tau(y).
\]
This follows from original |a_h(h)|<<L^C tau(h_*) and the elementary inequality tau(gy)<=tau(g)tau(y); it also holds for the positive majorant. Hence the reindexed endpoint
\[
 F_{\zeta,g}(v)=\sum_{my=v}\alpha_m\zeta(m)a_h(gy)
\]
(with the original phases absorbed) has |F_{\zeta,g}(v)|<<L^C tau(g) tau(v)^2. Its actual even divisor moments on v~Z/g are O_j(L^{C_j}tau(g)^{2j} Z/g). This provides the promised uniform conditional boundary estimates even when the exact h pin is repeatedly present in the original factorization.

## 2. Exact nonunit classes and the genuine short shifted raw sector

Retain R79's physical unbalanced dyad U,H_0, Z~UH_0, H_0<=Z^{1/2-c}, actual live alpha, actual prime proxy B_pr on the other endpoint, and the fixed-logarithmic-power nonzero raw shift k, necessarily even on the odd physical support. This time do **not** require (h',6k)=1 and do not require selected opposite mask primes outside the original palette. Retain only selected primes p<=W, p>3 and p not dividing 6k or the fixed class modulus, so that the true Wrough row factors m,m' are units at all these primes. During the proxy polynomial replacement their unit conditions are imposed exactly.

First take any fixed squarefree r composed of such selected primes, r=x^{o(1)}. Its raw opposite mask may be avoidance or pinning, as in R79. When the physical position z=m'h is nonunit at p|r, the previous rational identities for the ratio rho=m'/m remain valid because **rho and k** are units:
\[
            P=1+(1-1/\rho)z/k,\qquad
            P'=1+(\rho-1)(z+3k)/k .
\]
At z=0 mod p, P=1 (the P pin is impossible) and the P' pin requires rho=2/3, a unit. At z=-3k mod p, P'=1 and the P pin requires rho=3/2. The ordinary two ratios are z/(z+k) and (z+2k)/(z+3k), omitting poles or nonunit ratios. Thus these are actual literal raw local conditions even when z is nonunit. No new inverse of z is asserted and no nonraw homogeneous pattern is substituted. As before, on the Fourier-enlarged grid the local functions are extended only as these same bounded residue predicates; original positivity and integer e,n conditions belong to the original integrated cutoffs.

Let Q_0 denote 6|k| multiplied, if needed, by the fixed external-class factor (it remains a fixed log power and is coprime to r). Approximate the original prime proxy c_pr by its smooth coefficient as in R79 (3) and approximate its true Wrough indicator by the universal block polynomial in primes <=W not dividing Q_0r. Keep m' a unit modulo Q_0 r exactly. Fix a genuine proxy-side h' and a selected squarefree sieve modulus l<=D_W=x^{o(1)}, coprime to Q_0r. Write m'=l t, t in a retained unit class t_0 modulo Q_0r. The exact residue condition is
\[
            z=-3k+h'l t,\qquad
            z\equiv A:=-3k+h'l t_0\pmod{M},\quad
            M=h'l Q_0 r .
\]
We must divide by its actual common divisor, not assume A is a unit. Put M_0=h'Q_0r and t'=l t_0 modulo Q_0r, so
\[
                    g=\gcd(A,M)=\gcd(-3k+h't',M_0).          \tag{3}
\]
Indeed s dividing l is prime to 3k by construction, and A is -3k mod l, hence a unit at every prime of l, also when that prime divides h'. Exact gcd values do not depend on l after the bijective unit reindex t_0->t'. Actual z in this class has exactly this gcd with M, including its possible prime-power part. Since p|r and p not dividing k, any such p dividing h' gives z a unit; otherwise p contributes at most its one power from squarefree r. In particular g_r=gcd(g,r) is a squarefree divisor of r.

For completeness, handle the remaining possible higher powers at shift primes. For a prime p of h' and 3k, set a=v_p(h'), b=v_p(3k). The quotient t' is a unit at p. If a!=b then v_p(-3k+h't')=min(a,b); if a=b, its gcd exponent with h'Q_0 at that prime is at most a+v_p(Q_0)<=2b+O(1) for the fixed-class factors. At a prime of Q_0 not dividing h', the possible gcd is bounded by its exponent in Q_0; at primes of the fixed class outside 3k, h' is a unit for large x because of its growing palette, so any such gcd is a prime of that fixed modulus alone. Primes below the palette cannot actually divide z=m'h since m' is Wrough and h uses only its palette; any class requiring such a prime has zero live coefficient and is discarded. The actual k even and odd row support ensure the same consistency at 2,3. Altogether every nonempty sector has
\[
       g\mid r Q_0^2\quad\text{up to a fixed factor},\qquad
       \Omega(g/g_r)=O(1).
                                                               \tag{4}
\]
For the latter, every nonempty shift-part prime is at least L^{20} and Q_0 is a fixed log power. This bound is uniform in actual h', r and t'; even if h' contains a larger power of a shift prime, the gcd is bounded as above.

All prime divisors of g are <=W. The live row factor m_1 is Wrough, hence g|z=m_1 h forces g|h. Divide exactly by g:
\[
                       z=g v,\qquad
                  v\equiv A/g\pmod{M/g},\qquad (A/g,M/g)=1 .
                                                               \tag{5}
\]
Extra powers of a prime in g are still allowed in v when that prime no longer divides M/g. When it does divide M/g, the unit condition in (5) is exactly the corresponding further exclusion; no exponent beyond the physical gcd is silently removed. This is the needed exact conditioned all-slot sector. It permits h and h' to share original palette primes, and permits h/g to contain a repeated occurrence of a prescribed g prime. We never require m to contain such a prime: its Wrough support forbids that.

## 3. Conditioned endpoint AP estimate and principal compensation

Use the original exact ratio Fourier mask and normalized row congruence characters at moduli 2|k| (and the indicated fixed +3 correction as before). They put a polynomial-modulus character zeta on the actual live m factor. At most one pair of ratio and shift-prime characters makes that live character principal after any fixed class phase; r is coprime to those other moduli. In (5) the live full endpoint is F_{zeta,g}(v) from §1, with the exact actual h coefficient evaluated at g y. Phases h^{i omega},z^{it} give the harmless fixed g phase and retain the log-power Mellin scales in v,y.

By (1), R78's true alpha nonprincipal estimate, and the same two-component Mellin argument, all nonexceptional terms in the character expansion of this **reduced** class modulo M/g have size O(x^{epsilon+o(1)} sqrt(Z/g)). For nonprincipal zeta the two partial-principal characters contribute at most
\[
  \frac{x^{\epsilon+o(1)}}{\phi(M/g)}
      \left((H_0/g)\sqrt U+U\sqrt{H_0/g}\right).
\]
Here an actual conditioned h principal trivial bound follows also by its interval length H_0/g and divisor envelope with tau(g)=x^{o}; no sign cancellation is needed. The product interval and all smooth cutoffs in v have the same logarithmic derivative properties after the fixed scaling g.

For the one fully principal zeta/eta sector, apply the original live alpha low-frequency discrepancy after retaining the exact unit restriction modulo M/g. Its support is Wrough, so additional excluded primes >W delete only O(U L/W+L) terms, as R79. The conditioned positive h principal mass is bounded by H_0 L^C C_*^{\Omega(g)}/g by (2). The sharp interval smoothing in v has boundary cost O((Z/g) L^{-A/2+C} tau(g)) using §1's actual divisor moment. Choose the log-frequency truncation and the live discrepancy exponent before the original proxy cell precision, as in R79; smooth c_pr profile (3) there still avoids a cell-count loss. The exact fully principal AP contribution is therefore
\[
                 O_D\left(\frac{Z L^{-D} C_*^{\Omega(g)}}
                                      {g\,\phi(M/g)}\right).
                                                               \tag{6}
\]
Increase C_* if necessary to absorb tau(g). The crucial elementary inequality
\[
                  \phi(M/g)\ge\phi(M)/g
\]
makes (6) at most Z L^{-D} C_*^{Omega(g)}/phi(M). The possible nonunit determinant class has been paid by its actual h occurrence mass, not by an assumption of uniform density of h in nonunit residues.

We can strengthen the averaging of this loss. Under the unit t' residue in Q_0 r, a prime p|r not dividing h' enters g iff t' is the **one** class 3k/h' mod p, which is a unit. At p|r dividing h' it never enters g. By CRT these separate residue events are independent under the full uniform t' average; any retained model-weight upper may drop further restrictions. Together with the shift part bound (4),
\[
     \frac1{\phi(Q_0r)}\sum_{t'\in U_{Q_0r}\atop\text{eligible}}
          C_*^{\Omega(g(t'))}
       \ll \prod_{p|r}(1+(C_*-1)/(p-1))\ll L^{C'}.
                                                               \tag{7}
\]
Here eligibility can include exclusion of impossible below-palette gcd: on the remaining classes the shift part is bounded, while the positive sum over r coordinates is bounded by its full unit average. This recovers a uniform log factor, not the worst C_*^{omega(r)} on every individual residue.

For a dense fixed raw mask use |c_chi(z)|<=1; for any particular pair of disjoint literal opposite divisor pins s,t, r=st, use |c_chi(z)|<=1/phi(r) even at nonunit z, since each prime permits at most one ratio. Pins overlapping at p not dividing k cannot occur on the same physical row (p|P,P' implies p not dividing e,n but then p|k), exactly as in R79, without assuming e lies in the original palette after Cauchy enlargement. This remains valid on the raw rational residue grid as the two ratio tests are incompatible. Thus all ordinary nonprincipal AP errors sum at most H_0 sqrt Z x^{epsilon+o(1)} over the actual h', subpower modulus and label family and are power-small; all partial-principal errors sum at most (H_0 sqrt U+U sqrt H_0)x^{epsilon+o(1)} after using phi(M/g)>=phi(M)/g with g=x^{o(1)}. The t'-sum of (6), by (7) and phi(h'l Q_0 r)>=phi(h')phi(l)phi(Q_0r), has only the original harmonic factors
\[
                  \frac{Z L^{-D+C'}}{\phi(h')\phi(l)}
\]
for the dense fixed mask, and the same with 1/phi(r) for a pair of pins. Sum h' with its actual divisor-bounded harmonic weights and l over its subpower sieve support. For aggregate bounded opposite divisor coefficients, sum 1/phi(s)phi(t) as in R79. All these costs are fixed log powers. This proves the principal compensation and the mixed upper-polynomial part of R79 on the nonunit sectors, including the genuine h' sharing shift primes.

## 4. Exact positive gap on every conditioned nonunit sector

To restore the actual Wrough prime proxy (and its smooth profile approximation) we need the same positive upper and approximation gap as R79, now with all the original nonunit sectors included. Define the positive conditioned full live core
\[
              \widetilde F_g(v)=\sum_{my=v}|\alpha_m|\widetilde a_h(gy).
\]
Its nonprincipal component estimate is as in (1),(R78 §2), since |\alpha|=I+B_I-2c_I I on the Wrough support and these are the same genuine prime/rough cell tests. Its total mass is at most Z L^C C_*^{Omega(g)}/g by (2). Thus for the reduced class in (5) its exact principal term is
\[
         \frac{1}{\phi(M/g)}
                    \sum_{v\in I/g,\,(v,M/g)=1}\widetilde F_g(v),
                                                               \tag{8}
\]
with nonprincipal square-root error O(x^{epsilon+o(1)} sqrt(Z/g)). Smooth positive cutoffs may be retained by partial summation.

Retain the dense raw opposite mask or the fixed literal s,t pin mask in this positive upper, together with the exact m' unit condition. Drop the original m'/m character congruence and any other cutoff only when it is a positive enlargement by a bounded factor. Expand the retained mask in its ratio character chi. Its nonprincipal sectors, including their partial-principal outer characters, can still use (1) and the true positive |\alpha| nonprincipal estimates; a principal factor is bounded by its actual positive mass/envelope. Their aggregate absolute contribution, summing actual h', subpower sieve and pin moduli and classes, is power-small in Z by the same unbalanced margin. The only delicate term is the fully principal ratio and class character, because its local unit masks cannot be replaced by approximate independent counts at arbitrary requested log precision.

Let c_1(z) be the principal ratio coefficient, a nonnegative periodic function. It is <=1 for the dense mask and <=1/phi(r) for a fixed pair of coprime opposite pins. Put B_g=h'Q_0r/g; g is the exact integer in (3). Since l is coprime to Q_0r, and may only overlap h', we have g coprime to l and
\[
                    M/g=B_g l .
\]
All v interval/smooth weights depend on h',g and the real h' cutoff, not on l or t' separately. In particular the smooth prime proxy approximation c_*(m') and outer physical z weights have this property. Now sum the actual principal expression (8) with the original W-sieve gap coefficients sigma_l (or upper coefficients). Reindex t' = l t_0 modulo Q_0r before doing so. The actual z residue modulo r and its c_1(z), and the gcd g in (3), are independent of l after this reindex. Any fixed residue test imposed on t' can likewise be retained. Hence for every fixed h',t' sector the exact weighted principal sum is
\[
 \frac{c_1(h't'-3k)}{\phi(B_g)}
       \sum_{v\in I/g,(v,B_g)=1}\widetilde F_g(v)
               \sum_l \sigma_l\prod_{p\mid l}G_p(v,B_g),
                                                               \tag{9}
\]
with the same expression for the upper coefficients, where
\[
          G_p(v,B_g)=1_{p\nmid v}\frac{\phi(B_g)}{\phi(B_g p)}
                                             \in\{0,1/p,1/(p-1)\}.
\]
All products l are squarefree. Formula (9) is exact; the occurrence of a prime p already dividing B_g changes its ratio to 1/p, and the exact gcd sector excludes only the units of M/g, not an invented coprimality with g itself. If an integer interval includes an endpoint where original reconstruction has zero smooth weight, the same zero is present before and after this principal reorganization.

Apply the universal independent-model gap bound of the primary companion block sieve to these probabilities, for each fixed actual v,B_g. They satisfy its density hypotheses, since each is at most 1/(p-1), and primes are the same fixed selected W-sieve set. Thus the last sum of (9) with sigma_l the nonnegative gap polynomial is O(e^-h0) times its local survival product, in particular O(e^-h0). For upper coefficients it is O(1). This uses the same universal polynomial at every sector, as its block partition and depth depend only on prime ranges, not on these local values. It introduces no remainder from replacing exact unit mass by an Euler approximation.

Use the conditioned total mass bound following (8) and \phi(B_g)=\phi(h'Q_0r/g)>=\phi(h'Q_0r)/g. The principal positive gap per t' is at most
\[
     O\left(e^{-h_0} ZL^C
              \frac{C_*^{\Omega(g)}c_1(h't'-3k)}
                   {\phi(h'Q_0r)}\right).
\]
Summing t' by the exact average (7) and using \phi(h'Q_0r)>=\phi(h')\phi(Q_0r) gives a bound <=e^-h0 Z L^{C'}/phi(h') for the dense mask, and additionally 1/phi(r) for a literal pair of opposite pins. The upper-polynomial version has the same bound without e^-h0. Weight the real h' via its original harmonic divisor bound, and sum opposite pin coefficients by the exact s,t harmonic denominator as in R79. Since h0~(log L)^2 all gap terms are arbitrarily log-small. Nonprincipal errors were power-small, including every subpower member of the aggregate. These positive upper bounds also pay the inverse-log error of replacing the original full-cell prime proxy coefficient by the actual smooth density in R79 (3), without a factor equal to the number of possible opposite moduli.

In particular no off-palette or h' coprime-to-shift restriction is now needed. The exact sectors required are: actual raw determinant relation and its bounded Fourier-grid extension; original Wrough live support and proxy unit residue conditions; selected opposite mask primes <=W, >3 and coprime to k/fixed class, with their squarefree product subpower. Opposite divisor polynomials over this full allowed selected set may be summed together in the mixed comparison. The harmonic principal compensation remains relative to every required actual positive pin density, not merely the unconditioned A mass.

## 5. Result and remaining boundary

Combining §§1–4 proves the R79 actual unbalanced raw live/prime-proxy cross removal (2) with the stated two restrictions lifted, and for aggregate bounded opposite divisor coefficients of subpower support on any allowed selected primes, including those that appear in the original actual h/h' prime palettes. Both literal endpoint pin conditions, and their density normalization, are retained. In particular the conditional h/g argument has not asserted that its remaining prime factors are independent or that its unit principal mass is given by an unconditional local product.

The theorem remains a **mixed** estimate. The other side is the original prime proxy, not a second live prime indicator; we use its actual Wrough polynomial and smooth density to fix periodic residue classes with the h' weights retained. We have not paid the positive omission of the two entire opposite rough predicates from arbitrary signed opposite divisor polynomials in the simultaneous live/live correlation, nor proved any cold-selector lower. Primes of an opposite mask above W may divide the live m instead of h when the residue is nonunit; the present allocation of g to h would then be invalid and that case is excluded. The balanced H_0~sqrt Z geometry still loses the H_0 sqrt Z margin, and nonraw graph comparison edges require their own correct reconstruction. No twin-prime main term follows.
