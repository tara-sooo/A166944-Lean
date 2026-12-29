# Round 83 independent auditor contribution: general two-ended certificates, prime-validity obstruction, and a shared-potential conflict

This exact paper argument was supplied independently by the audit researcher. It abstracts the endpoint-validity property used by the two relaxed Collatz proofs and also tests a tempting common sufficient-condition mechanism. It does not assume a common proof of the original conjectures exists.

## 1. Denominator persistence

Fix finitely many primes S and R=Z[S^{-1}]. Let generators T_j(x)=a_j x+b_j, a_j>0 in R, b_j in Z_{>=0}, and v_p(a_j)<=0 for every p in S. In particular multiplication by a positive integer coprime to every prime in S with an integer translation and division by S-smooth integers satisfy this. For any rational word starting at an integer, all intermediate values lie in R. If some intermediate x has v_p(x)<0 then v_p(a_j x+b_j)=v_p(a_j)+v_p(x)<0 by unequal valuations (also when b_j=0). It stays negative for every suffix. Thus integer endpoints imply all intermediate integers, without checking the word length or individual divisions. Positive starting point gives positivity throughout.

More abstractly, for any ambient directed graph and designated valid vertices V, every valid-endpoint path consists entirely of valid vertices if and only if

    Reach^+(V) intersect Reach^-(V) is contained in V.

Here Reach^+ and Reach^- allow a zero-length path. If an invalid vertex belongs to both sets, concatenate its two endpoint paths to get a counterexample; the converse follows by taking any intermediate vertex of a valid-endpoint path. Persistence is an independently checkable sufficient condition for this directed convexity; it is not implied by reachability alone.

## 2. General finite two-ended certificate

Fix finitely many of the above generator types j=1,...,s; a resource vector c in N^s prescribes the exact occurrence counts. Put A_c=product a_j^{c_j}, r_c=1/A_c. For T_w(x)=A_w x+B_w define defect d=r_c y-x. Take a proof domain consisting of all positive integer x,y and c with (r_c,d) in a fixed bounded rational polygonal set D in R_+ cross R, and specified allowed coarse endpoint residues modulo M0. Allow additionally any fixed finite residue-based vertex/edge legality (e.g. odd-only U for ordinary Collatz). Claim: if the finite certificate below exists, every tuple in this domain has a legal word with resource c from x to y.

Base. For |c|<=C0 there are finitely many c, and for each c the possible defects r_c y-x in bounded D lie in a finite rational lattice. For each attainable defect and endpoint residue stratum exhibit a legal word of that resource carrying x to y. This is a finite check: enumerate the finite base words, check B_w/A_c=d, and test the intermediate congruences on a common finite refinement of the starting residues containing all base prefix denominators. If an intermediate prefix is (u x+v)/q its integrality and residue mod M0 (or any fixed legality modulus) are determined by x mod qM0. Attainability of a rational linear relation y=A_c x+B_c together with endpoint residues reduces to integer linear congruences. Positivity is automatic for the chosen generators.

Inductive chart. Specify a prefix u and suffix v with combined nonzero resource p+s<=c. The new endpoints are x'=A_u x+B_u and y'=(y-B_v)/A_v (require integers >0), and c'=c-p-s. Exactly

    r'=r A_u A_v,
    d'=r'y'-x'=A_u(d-r B_v)-B_u.

The transformation on (r,d) is rational-affine, so chart inclusion in a rational polygonal domain is a finite rational linear-inequality or polyhedral-cover check. Check endpoint congruence/legal prefix and suffix conditions on refined residues modulo a common finite M1; a suffix is checked by substituting the affine rational y'(y) in each of its prefixes. The refined modulus need only determine the coarse allowed image residues mod M0; at the next stage actual integer endpoints choose a fresh refined residue. No demand that divisions preserve congruence mod the same full M1. For y'>0 it is enough to check y>B_v; each finite chart has a fixed threshold, so finite small-y exact cases and the large-y case suffice. Cover D (or a certified subset containing every attainable domain tuple) by finitely many such charts for every endpoint residue refinement and every relevant resource type (truncate each count at a fixed threshold containing all chart demands). Choices requiring exact small count values may be separated in this finite pattern. Each chart consumes at least one generator and its image must satisfy the same coarse domain.

Then strong induction on |c| proves the claim: concatenate u, induction word, v. Section 1 supplies intermediate integrality automatically; finite residue legality additional to integrality is verified for the chosen prefix/suffix and the inductive/base words, not silently ignored. This is a checkable criterion with no reachability premise above finite base. It does not assert that such a cover exists for arbitrary generators or ordinary Collatz. For a pair of slopes a>1,1/d0 with log a/log d0 irrational, the ratios d0^m/a^n with m,n arbitrarily large are dense in R_+ by irrational rotation. Therefore if for given x,y the line (r,r y-x) meets the interior of a certified domain and any resource-type requirements eventually hold, one obtains reachability. This isolates the finite cover and slope approximation components of the relaxed-Collatz proofs without claiming a new instance automatically.

## 3. Prime-validity recovery destroys the endpoint principle

Fix any finite modulus M divisible by 6 and depth k>=2. For each j=0,...,k fix residues r_j mod M with r_j and r_j-2e_j units, where e_j=r_j mod6 interpreted as +1 or -1. Choose a sufficiently large prime x_0=r_0 mod M. For j=1,...,k-1 choose a fresh prime ell_j not dividing M x_{j-1}; impose a_j x_{j-1}+2e_j=r_j mod M and =0 mod ell_j. CRT gives a reduced class of a_j modulo M ell_j, since x_{j-1} is a unit mod M ell_j and both r_j-2e_j and 2e_j are units at the respective primes. By Dirichlet choose a_j itself a genuine arbitrarily large prime in that class. Then x_j=a_j x_{j-1}+2e_j is arbitrarily large composite divisible by ell_j and is in the prescribed allowed class mod M; D(x_j)=a_j x_{j-1} is also a unit mod M.

At the last step choose x_k prime with x_k=2e_k mod x_{k-1}, x_k=r_k mod M. This is a reduced CRT progression (x_{k-1} is six-unit and coprime M); Dirichlet yields arbitrarily large such x_k, with integer a_k=(x_k-2e_k)/x_{k-1}>=5 and six-unit. We do not assert the final a_k prime. Thus even with true prime endpoints, arbitrary prescribed compatible finite residue data, real affine edge identities, and all but final auxiliary multipliers true primes, a relaxed arithmetic chain can have EVERY interior vertex composite. Primality is not an absorbing-defect property: adding plus or minus 2 can remove a hidden divisor. The chain is not a legal genuine ATG prime-child path.

Conversely every finite chain of prescribed compatible states can be lifted at each step to true prime vertices using the same reduced CRT progression and Dirichlet, paying unrestricted height (no near-full density estimate). These contrasting families show exactly what finite local legality does and does not certify; they do not disprove general sufficient-condition theorems that include independent actual prime supply.

## 4. Ordinary Collatz and ATG scopes

The relaxed U=3x+1 at any parity and D=x/2 when even satisfy Section 1. Standard parity legality is finite residue edge data, so Section 2 could prove ordinary reachability if a NEW cover with odd-only U exists (existing relaxed cover not asserted to do so). Let B be the ordinary basin of 1. Using the published relaxed reachability to 1, ordinary Collatz is equivalent to the single additional backward closure

    6m+1 in B => m in B for all m>=1.

B is already closed under legal predecessors, and this is exactly the omitted even-U predecessor 2m->6m+1 since 2m in B iff m in B. Backward induction on any actual relaxed path to 1 gives the implication; converse trivial if B=N. This is a precise repair criterion, not its proof. Simulating every extra relaxed move as an exact ordinary directed path is impossible (ordinary orbit of 1 is its known 1,4,2 cycle, relaxed reachability from 1 reaches every positive three-unit target).

For actual ATG prime descent, the infinite-place validity defect is recoverable as Section 3 demonstrates, and R82's genuine-support low-congruence countercontrols together with R79/80 entropy/source-rate barriers show separate actual prime lifting AND unmarked new terminal supply are required. Neither denominator theorem nor finite certificate criterion alone forces new terminal labels.

## 5. A common strict potential cannot satisfy the naive two sufficient directions

There are two genuine sufficient conditions using real functions V on positive integers (or their restriction to prime states).

* Collatz: if V is proper (finite sublevel sets) and strictly decreases on EVERY standard forward edge outside its known cycle 1,4,2, then any orbit must enter that cycle, by finiteness of its initial sublevel set.
* ATG: if V is unbounded above on actual primes and is subharmonic for the true log-weighted child transition at every actual nonterminal prime, then the terminal palette is infinite. Indeed if the terminal set were finite, the maximum of V on that set would be a uniform upper bound on V on every prime, by induction down the genuine finite prime tree. This contradicts unboundedness.

It is tempting to find one real potential accomplishing both objectives by opposite inequalities for the two dynamics. There is an exact finite arithmetic conflict, which does not rely on any unproved asymptotic statement. The actual prime p=23 has epsilon=-1, D(23)=25=5^2. Its log-weighted actual child law is the point mass at 5, so any such ATG subharmonic potential obeys V(23)<=V(5). But the ordinary Collatz path

    23 -> 70 -> 35 -> 106 -> 53 -> 160 -> 80 -> 40 -> 20 -> 10 -> 5

never enters the known cycle before reaching 5. Strict Collatz decrease on these actual edges implies V(23)>V(5). This contradicts the required ATG inequality. The conflict holds even without properness/unboundedness or terminal-pair equality.

Hence a single function with these two pointwise directional inequalities cannot supply the two sufficient conditions simultaneously. Different functions, finitely exceptional edges with independently controlled repairs, additional state variables or different higher-order global conditions are not ruled out. This is a concrete distinction between shared proof language and a genuinely common sufficient hypothesis. It neither asserts general logical independence of the two conjectures nor proves either one.
