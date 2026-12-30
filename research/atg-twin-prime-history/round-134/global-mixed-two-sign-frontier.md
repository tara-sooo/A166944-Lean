# Sharper genuine mixed lower and a joint signed frontier for the unchanged R

This is an actual whole-population comparison. Use the original R120/R127 P(y), weighted squarefree semiprime A(y), half-dyad and both orientations, H=Pi_2 x/L, M=H/L and T=N_2/M. No new shape correction or local cell is added to the original signed score. As in R132 write

    a=log(33/16), beta=2(1-a),
    R_P=sum B(m)P(y), R_A=sum B(m)A(y), R=R_A-R_P,
    D=R_A-aR_P,
    S=sum_(orientations) A(m) log(m) P(y).

The true mixed population contributes once to S. Use the two exact signed identities, proved separately in R132 whole-macro-contrast.md on the same genuine P/A sources:

    R_P/H = S/H + Q_PP/H - 2 + o(1),
    R_A/H = S/H + Q_AA/H - 2a + o(1).

Hence, with Q_PP/H=2T+o(1),

    R/H = beta+Q_AA/H-2T+o(1),
    (D-Q_AA)/H = (1-a)S/H-2aT+o(1).                    (1)

All conclusions below preserve both orientations, true prime corrections, and the same actual Q_AA. The new lower and upper constraints have opposite logical roles; no two positive upper bounds are subtracted.

## 1. Actual lower witnesses, simultaneously on the same shifted prime source

Use the fixed signed Chen score W of R117/R118 with C_W/M >= .89719-o(1) in each orientation, as already used in R127 global-mixed-chen-response.md. On eligible semiprimes of least height t in [.125,1/3], W=1/2, above 1/3 it is 1, below .125 its semiprime value is zero; outside primes and semiprimes its value is nonpositive on the retained support. On prime m its value is 1. The source and the triple subtraction are unchanged.

For each fixed .2<=u<=.27 let C(u) be the genuine count on this same orientation with y prime and m either prime or a squarefree semiprime of least height>u. The individual true lower of R127 equation (2) is

    C(u)/M >= (2/B)[log(B/u-1)-I3(u)-U4(u)]-o(1),
    B=.5709,
    I3(u)=(1/3) int_u^(1-2u) log((1-u-t)/u)/(t(1-t)) dt,
    U4(u)=(1-4u)_+^3/[144 u^3(1-3u)].

It is from the actual lower linear sieve and the genuine Wu fixed-product upper subtractions at levels strictly below the stated capacities. For u=.25 retain the sharper .35876 lower of R120. Only finitely many rational cuts are used, so all analytic errors can be taken uniformly over that finite family. The same proofs allow the stated new finite cuts: the ranges keep the strict exponent / support conditions of R127, five factors >x^u cannot fit, and the lower sieve base log term is in its valid range. We do not assume continuity or an exact asymptotic for C(u).

Use all 141 grid cuts u=i/2000 for i=400,...,540, and the additional cut 5/24. The companion verifier computes a conservative rational lower c(u) from the preceding integral by upper rectangles (on each cell use the larger logarithm at the left endpoint, and the smaller of the two endpoint denominators); it retains the 640-cell computation on the old eight R127 cuts and at .205,5/24; the remaining new cuts use 320 cells. Set c_*(u_i)=max_(j>=i)c(u_j). This is a genuine lower for C(u_i)/M because the actual rough semiprime-or-prime cohorts are nested. The sequence c_* is nonincreasing and its maximum <.70, less than C_W's certified .89719.

For a nonnegative semiprime score f(t), choose alpha>=0 such that f(t)-alpha W(t)>=0 at all t. On t>=u_i put

    r_alpha(u_i)=inf_(t>=u_i) [f(t)-alpha W(t)].

On the semiprime support r_alpha is nonnegative and nondecreasing. Set r_alpha(u_0)=0 for the first increment, and take v_i=r_alpha(u_i)-r_alpha(u_(i-1)). Then pointwise on the physical m

    f(m) >= alpha W(m)+sum_i v_i 1_(m in C(u_i))
                        -(alpha+sum_i v_i)P(m).           (2)

Here on a pair with true y-prime the indicator denotes that actual membership. For other composites the right side is nonpositive because the threshold indicators vanish and W<=0. At a genuine prime the debit is exactly one common debit, paying all those occurrences of the same twin. Multiplying by the actual prime partner and summing both orientations gives, in units H,

    L sum_(orientations) f(m)P(y)/H
             >= ell_f-kappa_f T+o(1),
    ell_f=2[alpha*.89719+sum_i v_i c_*(u_i)],
    kappa_f=2(alpha+r_alpha(u_last)).                     (3)

This uses the original same lower witnesses rather than independently assigning the best mixed rows to each f.

Within this finite monotonically layered construction the maximum permitted alpha optimizes ell_f: if alpha increases by Delta, every r_alpha decreases by at most Delta because 0<=W<=1 on the semiprime support. Summation by parts writes the layer contribution as sum_i r_alpha(u_i)(c_*(u_i)-c_*(u_(i+1))) with nonnegative coefficients (last c_*=0). Its total loss is at most Delta max c_*, strictly less than the gain Delta*.89719. For fixed alpha taking all the allowed cumulative r_alpha at the cuts is itself optimal for this layer class by the same summation by parts. This is an optimization of legitimate finite actual witnesses, not an optimization over unverified models of the pair distribution.

## 2. Improved compulsory mixed contrast

For f=A, the maximal alpha is 1/4. On every cut up to .27,

    r_alpha(u)=min(u-alpha/2,1/3-alpha).

Indeed W has its only further upward jump at 1/3, where A is at least 1/3, and the later A jump at .48 can only increase the score. Thus at the last relevant threshold the allowable extra weight saturates at 1/12; the prime exception total is alpha+1/12=1/3. Equation (3) and the exact rational grid computation give

    S/H >= .561704831958 - (2/3)T + o(1).                 (4)

This is a genuine stronger whole mixed count: R132 previously used .448595-(1/2)T. As always the two logs at an endpoint differ by O(1/L) after normalization, and the original bounded true pair sieve upper makes this error o(1).

Inserting (4) in the exact signed identity (1), with both factors positive where multiplied, gives

    (D-Q_AA)/H >= .155076122019 - 1.631891785636 T
                       + o(1).                           (5)

For example a proved independent upper for (D-Q_AA)/H on unbounded slabs of:

    U_D=.150 -> N_2 > .00310 M,
    U_D=.145 -> N_2 > .00616 M,
    U_D=.140 -> N_2 > .00922 M

would suffice, after passing to sufficiently large members of that sequence. This follows algebraically from (5); the rational verifier checks the strict ratios before outward display rounding. None of these proposed uppers is asserted. They sharpen the earlier R132 .12384 threshold, by lower-bounding the genuine mixed term in the same original score.

## 3. The positive response and its actual symmetric slack

Keep precisely the frozen R123/R127 g=A^2/w, w and actual P, A on their supports. Define G=L sum_(orientations) g(m)P(y). The R127 six-scale response gives on exactly these rows

    L sum_(orientations) g(m)(P(y)+w(y))/H
                                <= 2.797930 + o(1).       (6)

There is a positive term besides Q_AA in the AA part. Define the actual nonnegative slack

    E/H=(L/H) sum_(physical semiprime--semiprime pairs m,y)
                ( sqrt(g(m)w(y))-sqrt(g(y)w(m)) )^2.

Since sqrt(g(m)w(m))=A(m), for each actual AA pair the sum of the two g-w products minus 2 A(m)A(y) is exactly the displayed square. Using the true dyad logarithms (which differ from L by O(1)), the AA contribution in (6) is Q_AA/H+E/H+o(1) in the usual weighted count normalization. Thus the unchanged positive response actually provides

    Q_AA/H + G/H + E/H <= 2.797930+o(1).                 (7)

We retain E; it is not declared large without an independent paired-factor lower. This equality uses the two physical orientations of each genuine pair, not a symmetry assumption on separate samples.

## 4. Whole signed frontier coupling the mixed counts

For 0<=c<=1/4 apply (2)-(3) to f_c(t)=g(t)-c A(t), keeping the same genuine mixed source and same frozen response.

First f_c>=0 everywhere on the semiprime support. The ratio g/A=A/w is at least 1/4: on t<=.07 it equals 1/(k^2 b) with the R123 k=5.105,b=.07; up to .08 it remains greater than 1/4; on [.08,.25] it is t/(3.48t+.13)^2, whose minimum there is 1/4 at .25; on [.25,.48] it is t; beyond .48 it is one. This also handles every t below the first Chen cut.

On t in [.125,.25], f_c(t)=(t/(3.48t+.13))^2-ct is concave (the second derivative of the first term has sign .13-2*3.48*t). On [.25,1/3] it is t^2-ct and increasing for the stated c. Above 1/3 it is still increasing until .48, followed by an upward jump. Thus let

    m_c(t)=min(f_c(t), f_c(.25)) if t<=.25, else f_c(t),
    alpha_c=min(2 m_c(.125), f_c(1/3)),
    r_c(u)=min(m_c(u)-alpha_c/2, f_c(1/3)-alpha_c).

These are the exact allowable minima for the fixed cuts; the alpha optimization argument of §1 applies. In the verifier f_c(t)=g(t)-ct at all displayed ordinary cuts because t<.48. Equation (3) now gives, with c fixed before x tends to infinity,

    G/H >= c S/H + ell(c)-kappa(c) T + o(1).              (8)

Combining with (7) is the required upper on the same true full cohort:

    Q_AA/H + E/H + c S/H
                          <= 2.797930-ell(c)+kappa(c)T+o(1). (9)

In signed coordinates (1), equivalently

    R/H + c R_P/H + E/H + (2-2c-kappa(c)) T
                    <= beta+2.797930-ell(c)-2c+o(1).     (10)

This is a genuine family of simultaneous upper inequalities on whole global signed quantities. The subtraction of R_P here is an exact component identity, not the subtraction of its unrelated upper estimate. In particular if S is large, the same positive response has spent more on actual mixed pairs, so there is less left for the AA term.

Some outward-certified coefficients are:

| c | ell(c) lower | kappa(c) | threshold S/H above which (9) improves c=0, T=0 |
|---|---:|---:|---:|
| 0 | .193022704403 | 2/9 | -- |
| .025 | .178585552438 | .205555555556 (up) | .577486078628 |
| .05 | .164071059063 | .188888888889 (up) | .579032906797 |
| .10 | .134491333120 | .155555555556 (up) | .585313712832 |
| .15 | .092994948784 | .1148 | .666851704130 |
| .20 | .047687864332 | .0628 | .726674200359 |
| .25 | .002380779879 | .0108 | .762567698096 |

The threshold in each row is (ell(0)-ell(c))/c, conservatively rounded up. The exact values used for the frontier and examples are regenerated by the rational certificate. All displayed c rows are valid simultaneously by taking the error maxima over a finite set of choices. For instance c=0 alone gives

    R/H + E/H + (16/9)T < 3.157070 + o(1),

a strict small improvement over the R127 3.157306 using the unchanged six-length response (do not add its old nested lower again). If S/H>=.65, c=.05 additionally decreases the permissible R upper by more than .003H relative to this new c=0 row; the coefficient kappa(.05)<kappa(0) improves this trade further when twins are present. This is conditional on genuine measured mixed mass, not a lower bound claiming S/H>=.65 from (4).

## 5. Exact directions and what remains unpaid

For c>0, (9) and the exact D-Q_AA identity yield

    (D-Q_AA)/H
       <= [(1-a)/c]*(2.797930-ell(c)-Q_AA/H-E/H)
          + ( [(1-a)/c]*kappa(c)-2a ) T + o(1).          (11)

This is a valid upper when the actual Q_AA and E are retained or independently lower-bounded. It MUST NOT be made smaller by inserting an upper for Q_AA on the right. Formula (5) is a lower, on the same signed contrast; its opposite direction is now more sharply specified. Likewise the (R,R_P) upper (10) does not automatically give an upper for D=R+(1-a)R_P from the new lower of R_P: every c here is at most .25, while 1-a>.276, so the remaining R_P coefficient has the wrong sign for doing that.

The numbers available at present do not close the proof. In particular (4) guarantees S/H>.5617-(2/3)T; under finite twins that lower is below the first thresholds in the displayed frontier where c>0 would give an unconditional improvement over c=0. No lower for E is proved. There is also no contradiction in these scalar inequalities alone if T=0: for instance S/H=.57, Q_AA=E=0, G/H=.3 obey all the displayed mixed lower and upper inequalities, and (1) then specifies R,R_P,D consistently. This is just a numerical feasible point of this limited system, NOT a new model of actual shifted pairs. The needed extra inequality must supply genuine joint signed information or a true lower of the AA contribution and/or its paired-response slack, not another independent positive upper.

The R132 exact two-tag signed deletion / higher rough threshold and the R133 neutralized crossing change remain compatible with the *original* whole identities here. We do not add their negative cores, or identify their corrected local components with R_A or R_P without an independent separate signed comparison. Similarly neither (5) nor (10) claims a new actual lower of twins by itself. The conditional numerical thresholds stated in §2 explain exactly what additional same-ledger upper U_D would suffice.

Replay:

    python global-mixed-frontier-certificate.py

All newly used constants are finite rational computations from the existing true-source lower and positive-response upper. The distribution theorems themselves remain the paper-level input of R118/R120/R127.
