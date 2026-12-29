# Positive actual macro profiles and a restricted genuine smooth allocation

The polynomial tracked Chen source gives a balanced genuine Chen alternative on an exact low predecessor profile, with a bounded unrestricted macro-factor residual. It does not force that residual to have the original prescribed largest ordinary slots or the desired even total parity. We prove a constructive combination: exclude every prescribed bounded-small residual count (if the cutoff is chosen sufficiently small), select a positive macro profile with a small macro slot, and perform the original smooth allocation on the remaining consecutive low bands after preassigning this macro slot to the e-side. An alternative actual slot carrier consequently has a proved allocation on a fixed positive interval of small row exponents. Its invariant correlation core has the form required by the original public #011 theorem, with arbitrary bounded residual coefficient. The moving-mark version is conditional on the moving core estimate retaining this universal coefficient class.

This gives partial allocation feasibility beyond bare pigeonhole. It does not prove arbitrary row-target allocation, a complete opposite macro test, prescribed even total predecessor parity, or true twins.

## 1. Strengthening the genuine residual profile

Use the polynomial-cutoff exact Chen source (polynomial-cutoff-exact-chen-stubs-with-bounded-residual.md). For actual p in [x/2,x-2], p==11 mod12, set u=(p-1)/2, N=p+2, L=log x and H=log L. Its genuine Chen neighbor N is prime or P2 with both factors >=x^(1/8). Retain all original ordinary bands with upper prime <=x^epsilon, all original moving groups, and exact prescribed valuations of every prime <=x^epsilon in u. Let d be the selected low profile, with group parity odd and even slot count r0 in every retained ordinary band. Its positive coefficient is lambda_d. The untracked residual m=u/d is x^epsilon-rough and has at most K0=ceil(1/epsilon)+1 prime occurrences.

Choose the ordinary Chen margin and predecessor block accuracy first; then epsilon can be taken arbitrarily sufficiently small with those same fixed margins. The log-prime weighted lower is >>x H_mark/L, or in prime-count weight >>x H_mark/L^2, where H_mark=sum_d lambda_d P_d/phi(d). For the full tracked prime range up to x^epsilon, Mertens gives uniformly in d

    P_d asy 1/(epsilon L),                                (1)

with absolute positive constants (all selected d primes are >=L^20, so their corrections are 1+o(1)). The positive Chen margin and constants in this lower can be uniform for all sufficiently small fixed epsilon after the other sieve data are fixed. Thus the mass is

    >> x/(epsilon L^3) sum_d lambda_d/phi(d).              (2)

Fix an arbitrarily large constant integer J independently of x, before finally choosing epsilon. Rows with Omega(m)<=J have actual mass

    <<_J x/L^3 * [1+log(1/epsilon)]^(J-1)
                                  * sum_d lambda_d/d.     (3)

Indeed log d<=C_Q epsilon L+o(L). Choose epsilon so d<=x^1/4. Then m>=x^(3/4-o(1)), so m>1. Among its j<=J actual prime occurrences choose the numerical largest r. Write m=A r with A the product of the other j-1 prime occurrences, all >x^epsilon. For fixed d,A, r lies in an interval of scale R=x/(dA)>=x^(1/(2J)) for any admissible largest factor. Test true primes r and p=2dAr+1, and the x^(1/8)-roughness of N=2dAr+3. The elementary fixed-dimensional upper sieve at a small fixed power of this polynomial interval gives O_J(x/(dA L^3)). At l>=5 outside 2dA the three residue roots are distinct. Local exceptions at 2,3 cost a constant; d primes exceed L^20 and A primes exceed x^epsilon, so their Euler inflation is bounded uniformly. The tested genuine primes exceed the cutoff, as do the rough neighbor factors. Ignoring exact other low-mask restrictions only enlarges this upper.

Sum A with its actual reciprocal prime weights, costing at most

    (sum_{x^epsilon<q<=x prime} 1/q)^(j-1)
                        <<_J (1+log(1/epsilon))^(j-1).

Overcounting order and repetitions is harmless. Sum d and its original positive weight lambda_d, and then j<=J, proving (3). The ratio of this upper to (2) is O_J(epsilon(1+log(1/epsilon))^(J-1)). Choose epsilon small after J so a fixed fraction of the actual Chen mass survives with J<Omega(m)<=K0. Also the macro factors may be required distinct: raw u multiples of a prime square q² with q>x^epsilon number O(x^(1-epsilon)+sqrt x); their actual profile weight is x^o, so negligible relative to x/L^C. Thus the positive retained source has a smallest macro slot with

    epsilon < log q_min/L <= 1/(J+1).

No largest-slot claim is made.

## 2. Actual positive profile and a distinguished small macro slot

Partition macro exponents log q/L into finitely many intervals of small fixed width w, within [epsilon,1+o(1)]. Use if desired a finite smooth partition of unity whose support intervals have width <=w. Assign these labels independently to each actual macro factor only as a positive decomposition of each root's weight: all label assignments sum to one on that root. Macro count <=K0, so only finitely many patterns of labelled slots occur. One pattern has a fixed positive fraction of the true Chen mass on infinitely many slabs. In each such positive profile select a slot in a bin of the small macro factor proved above (there is only bounded multiplicity to name it). The chosen bin is contained in [b,b+w], with epsilon-O(w)<=b<=1/(J+1)+O(w). This is a real labelled prime slot, not a substituted integer.

Define an alternative candidate carrier for this fixed profile by its actual labelled-prime product weight: the retained lower ordinary slots, the fixed finite list of actual macro slots in those bins, no other ordinary factors, and the usual moving group weight W_ell with its group parity projector. The actual Chen subset already has the exact prescribed group counts and lies in this candidate support. We may relax the group count restriction back to the usual W_ell with selected odd group parity in the analytic carrier, retaining the same actual weight on the exact-group Chen subset. This avoids adding a new exact-count restriction to a graph theorem. Macro repeats may be allowed in the analytic carrier; our actual Chen subset can be chosen squarefree. Overlapping fixed macro bands cause only a bounded permutation/representation count. A smooth overall height weight positive on the original u slab can be chosen or one fixed positive subslab used.

The low ordinary count is even, and the macro count k is fixed in this profile. With odd group parity the full Omega(2u) parity is therefore k mod 2. This is a fixed genuine parity, but not necessarily the desired even one. In the original #011 algebra the Type II estimate for the two group signs is obtained separately and then combined linearly; choosing the opposite projector sign is possible **for a valid carrier using that same correlation input**, but it does not prove positive Chen mass for the opposite group parity on our same macro profile. Neither pigeonhole nor algebra alone selects the desired parity.

The separate prescribed-pad theorem of the sieve research line can alternatively supply one small macro bin with a uniform actual reciprocal mass when its exponent fits that theorem's small polynomial budget. The residual count argument above gives such a small macro slot without prespecifying its value.

## 3. Genuine restricted smooth allocation

Use the exact original #011 geometry, fixed commit 0364b3e06d1c3b91010358658966a9ae79491f15, Prime Predecessors with an Even Number of Prime Factors, sections 04-weights.tex and 05-type-ii.tex in the public repository. Its ordinary prime logarithm scales satisfy

    s_j=s'2^-j L,  c1 s_j<=log p<=c2 s_j,
    (r0-1)c1/2>=c2+1,  last s_j of order H.

The retained low bands form an entire consecutive suffix. The largest retained scale lies between epsilon L/(2c2) and epsilon L/c2, so the total available low slot log mass is at least c_low epsilon L, even after reserving a single sufficiently low designated slot. Reserve such an actual retained ordinary prime with a fixed polynomial height range whose upper exponent is less than b_*/4, where b_*>0 is below our row and column lower height margins. It exists because the retained suffix continues downward to order H. Put that prime and all group factors into h, together with all macro slots **except** the one distinguished small slot q_*; preassign q_* to e.

Take w<c_low epsilon/20 when selecting the macro bins in section 2. Consider row exponents u0 in the fixed interval

    b+2w <= u0 <= b+3w.

Both u0 and 1-u0 have fixed positive margins. Put U=x^u0 and target E0=U exp(-K ell H^2) for the moving carrier, with fixed K (or U L^-K in the fixed-mark proof). The initial residual for allocation of the remaining low slots is R1=log E0-log q_*, lying strictly between (w-o(1))L and 3w L, below their available log mass.

Process only these remaining consecutive low ordinary slots by the original smooth greedy transitions, in increasing band index. With residual R_i and low prime q_i in band j, the taking weight is gamma((R_i-log q_i)/s_j), with the same smooth gamma equal to zero up to 0 and one from 1. A skip on a positive branch leaves R_i<(c2+1)s_j. The next lower band has at least r0-1 unprocessed available slots, total log mass >=(c2+1)s_j by the original invariant. Thus the exact successive residual argument of 05-type-ii.tex applies to this retained suffix, with R1 safely inside its available log mass. At termination the residual is O(H). Every actual tuple on a positive branch has

    u_integer=e h,  E0 L^-C_s <=e<=E0,

for a fixed C_s. This gives a uniform genuine allocation throughout the chosen restricted row interval and on the whole newly defined candidate profile.

The Fourier separation of the low transitions is unchanged. The arguments lie in the same fixed compact interval by the geometric suffix invariant. The only phase change in the original formula is that log q_* is subtracted from the initial log target: it contributes an additional multiplicative phase on the one actual distinguished macro slot. All other macro slot weights remain product factors. There are O(H) low choices and a bounded number of macro slots, so the Fourier L1 and coefficient bounds retain the same fixed logarithmic scales, independent of the moving target K. The groups are wholly in h, and the parity factor remains on that side.

This argument allocates a real positive exponent interval, not merely a pointwise subset-sum approximation. It does not allocate arbitrary row heights. An arbitrary macro pattern can have large gaps between its high subset sums, which a total low log mass of order epsilon L cannot fill.

## 4. Invariant correlation core and restricted Type II scope

After the just-verified smooth allocation, the original separated bilinear expressions have the form

    sum_{e,n} a_e(e) beta_n sum_{mn=2eh+1} alpha_m a_h(h),
    a_h(h)=h^(it) epsilon_group(h) W(h) H_func(h_*),
    H_func(t)=sum_{p r=t, p in designated retained band prime}
                                     p^(i sigma)c_r.

All c_r are actual residual coefficient products with bounded log-power magnitude: the low ordinary slots use their original factorial bound per band, the macro count is fixed with bounded factor assignments and bounded weights, and all separated phases have modulus one. Similarly a_e has the original log-power bound. The actual Chen restriction itself is NOT inserted into this bilinear sum: this is the alternative candidate carrier, with the true positive Chen subset supplied as above. It would be wrong to treat an already true prime p as a nontrivial bilinear P factorization.

The primary public source 03-shifted.tex, Theorem sh:correlation of the same fixed #011 commit, explicitly specifies its invariant core as

    F(n)=sum_{m p r=n_*} alpha_m chi(m)m^(i sigma0)
                      1_{p in I_p prime} p^(i sigma1)c_r,

with arbitrary bounded residual coefficients c_r, a genuine designated prime in its small polynomial interval, the stated Wrough centered-row discrepancy and phases, and the same group weights/sign at both endpoints. It does not require c_r to arise from all the original ordinary bands. Our separated core has this exact form and its coefficient bounds. The original diagonal estimate and off-diagonal determinant identity require the e height, the real row/column ranges and these coefficient bounds; none uses the omitted original macro geometry beyond them. Thus for the original **fixed** group mark setting, its public invariant-core theorem legally supplies the corresponding Type II estimate on this alternative macro carrier in the restricted row interval above. This is not a claim at every row height.

For the moving ell setting this implication is conditional on the audited moving invariant-core estimate retaining arbitrary bounded residual c_r in that same sense, with its stated moving frequency and norm margins. We have checked the source theorem's universal coefficient scope and the new allocation; we do not assume any stronger universality of a later moving graph argument proved only for a particular original profile. Also the polynomial opposite-prime pin comparison and residual nonraw/high-label issues are separate from this fixed-source Type II implication; arbitrary polynomial masking is not supplied by the public fixed-mark theorem alone.

## 5. Explicit arithmetic margin on the positive profile

The selected e macro prime has exponent <=b+w; the row exponent u0>=b+2w leaves a fixed positive gap. If an actual positive e-side pin product includes that macro prime alone, its exponent theta_e<=b+w. Choose a small fixed polynomial opposite-pin exponent delta_pin<w/2 (other genuine e pins must fit the remaining margin). Then the literal RAW row margin delta_pin+theta_e<u0 is possible on this actual supported allocation.

On the h-side leave the remaining macro slots available as a free product. Their aggregate exponent is at least

    A_free >= 1-C_Q epsilon-1/(J+1)-O(w)-o(1),

because only the tracked low mass and one small macro have been removed. The row u0 is at most 1/(J+1)+O(w). Choose J sufficiently large first, then epsilon,w sufficiently small. The direct one-complete-side condition

    3u0 + 2delta_pin + 2theta_h < A_J

is then compatible with the source's whole free macro product and modest opposite extra h-pin exponents theta_h (e.g. below a sufficiently small fixed constant), with fixed slack. Here A_J is the actual free-product allocation exponent of the cited RAW formulation: our free log mass lower is a conservative available source margin, and any pins fixed on that product or other genuine scale factors must be deducted in the application's own A_J calculation. This states a genuine physical allocation opportunity, not that those analytic inequalities imply a polynomial-mask comparison without the other validated RAW hypotheses.

For a complete-target-minus-one macro test, theta_h can instead be nearly the entire opposite macro product except one factor. The condition need not hold on an arbitrary selected positive profile. Our lower count and smallest-prime argument do not force a dominant largest macro factor. Nor can choosing all but the largest macro into e provide a general solution, since that pushes the row height high unless the largest factor dominates. Thus the constructive region is partial, and does not prove arbitrary opposite full-profile comparison.

The genuine Chen source, the bounded and also bounded-below macro count, and this restricted allocation concern the same actual predecessor structure. They do not choose the original even parity, ensure positivity for a prescribed full high profile, or establish the missing polynomial signed prime gate at every row height. Extracting a new true twin endpoint from this actual Chen alternative remains open. Neither original conjecture is proved.
