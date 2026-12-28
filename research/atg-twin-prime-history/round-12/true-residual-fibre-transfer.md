# A physical fibre transfer from the exact one-root content law

Paper argument, 2026-12-28. This note connects [one-root-content](../round-11/one-root-content.md) to the genuine cluster test, without assuming joint prime successes or replacing the prime population by an independent sample. It strengthens the one-root law to a uniform **exact content** law for the full actual upper-terminal set U, including the possibility of infinitely many upper primes. Its collision consequences are on the same physical prime roots. No new upper prime is claimed.

Use B=2^h, h=Q², Q=6^n, L=log B, and the fixed cluster cap B^τ, 0<τ<5/12. Let P_B be the actual primes B/2<p≤B, p≡23 mod30. For each of them define D=p+2, E(p)=gcd(D,M(p)) and R(p)=D/E(p), as in one-root-content. The proven identity is that E is the full U-supported factor of D, and R contains no U factor. In particular we do not compute E by assuming a supplied finite list.

## 1. Exact content law without a finite-palette assumption

Fix 0<σ<5/12 and a fixed smoothness exponent D_0>0. Let e=e(B) be the exceptional exclusion of the [Round 08 individual progression theorem](../round-08/progressions.md), with a fixed slope exponent strictly between σ and 5/12 and a fixed smoothness exponent larger than max(1,D_0). It equals 1 or tends to infinity along exceptional indices. Put
```
y = L/(log L)^2,
A = 25 (prod_{5≤q≤y, q prime, q notin U, q≠e} q)^2,
Pi = A/φ(A),      rho = Pi/L.
```
For large B the exceptional prime is not 5. Thus A has no U factor, A≡1 mod6, 5|A, log A=o(L). The elementary two-prime upper sieve gives ∑_{q∈U}1/q<∞; consequently by Mertens Pi≍log L. No lower distribution theorem for U is used.

For each U-supported integer D≤C B^σ (fixed C), P^+(D)≤L^{D_0}, (D,e)=1, put
```
N_D = #{p in P_B: E(p)=D, A|R(p)}.
```
Uniformly in all these D,
```
N_D = (1+o(1)) [li(B)−li(B/2)] / φ(6AD)
                  × prod_{q∈U}(1−λ_q(D)),
λ_q(D)=1/q if q|D, and 1/(q−1) otherwise.                    (1)
```
In particular, using coprimality of A,D and cancelling the Euler factors for q|D,
```
N_D ≍ [B/(AD)] rho.                                         (2)
```
The constants are absolute after the fixed exponent margins are chosen (and fixed interval constants are accounted for). The infinite product is uniformly bounded away from zero since ∑_U1/q converges. This is an actual full-E law, not the law of the projection E_S onto a known list.

**Proof.** The condition AD|p+2 automatically enforces p mod5; adding p≡5 mod6 defines a reduced class modulo 6AD. Its modulus is smooth and ≤B^{σ+o(1)}. For a fixed T, exclude q|R for the finitely many q∈U, q≤T. When D|p+2, this condition means an additional q divides (p+2)/D; hence the relevant divisibility is ADq|p+2. This is true also when q|D, and A has no U factor. Inclusion-exclusion gives the finite product in (1) by the uniform individual progression estimate, with uniformly relative o_T(1) error. Each extra factor in a modulus is fixed and the exception eventually avoids it.

We must remove all further upper primes in R. Take a fixed 0<γ<1−σ, with a strict margin. For T<q≤B^γ, the joint class mod 6ADq is reduced and the modulus ≤B^{σ+γ+o(1)}. Brun–Titchmarsh bounds its count by O(B/(L φ(6ADq))) uniformly; relative to [li(B)−li(B/2)]/φ(6AD), this costs O(∑_{q∈U,q>T}1/q), which tends to zero as T→∞.

For q>B^γ write p+2=AD r q. Here q, q−2, AD r q−2 are genuine primes, with c=AD r>1 and q lying in an interval at scale X_r=B/(AD r)≥B^γ/2. The three forms in q have distinct generic roots except at prime divisors of 6c(c−1). As in the elementary sieve in [Round 09 §3](../round-09/repetitions.md#3-common-factor-and-prime-form-moments), sieve a small fixed power of X_r. The nonzero exceptional product has log O(L), so its Euler-factor loss is at most a fixed power of log L, by Mertens and the fact that primes >L dividing it have total reciprocal sum O(1/log L). This gives uniformly
```
#{q at this r} ≪ X_r (log L)^C / L³
```
for an absolute C. This estimate does not use any lower bound for the prime triple; it is only an upper sieve. Summing r≤2B/(AD B^γ) contributes at most O(L) harmonically, so the large-q error is O(B/(AD) (log L)^C/L²), which is negligible relative to B Pi/(AD L). Let B→∞ with T fixed and then T→∞. The stated relative asymptotic is uniform since the finite products and the full product are uniformly bounded below. This proves (1), (2).

The same proof, with **no extra presieve selection**, gives the exact full-population law
```
#{p in P_B: E(p)=D} = (1+o(1)) [li(B)−li(B/2)] / φ(30D)
                      × prod_{q∈U}(1−λ_q(D))                 (1a)
```
uniformly for the same allowable D. Use modulus 30D in place of 6AD and omit A; in the large-q step p+2=D r q has 5|r and thus c=Dr>1, as before. In particular the normalized coefficient after multiplying by D is exactly prod_{q∈U,q∤D}(1−1/(q−1))+o(1). This extends the finite-list law of the preceding note to exact *full* E on the original unfiltered population, not merely E_S. The subpopulation A|R used below costs B^{o(1)} and was introduced only so its marginal density matches the uniform upper sieve for pairs at the logarithmic level.

## 2. A collision transfer on the very same physical roots

Let ℰ be any set of distinct allowable D from §1 in a fixed multiplicative shell [Y,CY], Y=B^σ, with σ<τ. Consider the physical cohort of roots E(p)∈ℰ, A|R(p), and put X=B/(AY). The exact-law mass is
```
M = #cohort ≍ X rho |ℰ|.                                     (3)
```
Partition by the exact value R=A t (O(X) integers), the degree Ω(E), E mod Q, and intervals of log E of width at most 1/(8Q). In the shell there are J=O(LQ²)=O(L²) such cells per R. Distinct p in a cell automatically give actual lower-prime cluster pairs: E has only upper factors, M and G on those factors are multiplicative, so equal Ω gives equal degree, and common R gives agreement of the traces through degree minus one. The ratio components are supported on U with reduced numerator ≤CY<B^τ for large B. The two inequalities Q|p'−p and Q(p'−p)≤p for p'>p follow from residue and log bin, since p+2=R E. All these are checks on the actual roots, not surrogate samples.

For δ>0 define K_δ to be the maximum over all D∈ℰ of the number of distinct D'∈ℰ, D'≠D, in its degree/residue/log cell with the reduced denominator of the increasing ratio ≤B^δ (if the order is reversed use the denominator from the smaller entry). The analogous numerator is ≤2B^δ for large n. In particular K_δ is bounded by twice the number of reduced balanced labels in the corresponding short ratio interval, with components ≤2B^δ.

For a given D≠D', consider the actual variable t in the forms ADt−2, AD't−2. The permitted intervals are contained in an interval of length O(X), and both primes exceed B/2. Their nonzero exceptional product 6ADD'|D−D'| (with another power of A harmless) has log O(L). The elementary two-form upper sieve of Round 09 §3 gives an upper count O(X(log L/L)^2)=O(X rho²), uniformly. The extra constraint that t contains no U prime can be discarded in this upper bound; the lower count (1) has not discarded it. This bounds the total number of same-cell **small-denominator** physical pairs by
```
P_near ≪ X rho² |ℰ| K_δ.                                    (4)
```

Call a root bad if there is no greater root in its actual cell with the increasing reduced denominator >B^δ. If two bad roots are in the same cell, their pair is small-denominator, since the smaller would otherwise not be bad. By Cauchy over at most O(XJ) cells, writing M_bad for their number,
```
M_bad²/(C_1 XJ) − M_bad ≪ X rho² |ℰ| K_δ.
```
Together with (3) this yields
```
M_bad/M ≪ sqrt(J K_δ/|ℰ|) + sqrt(J/(rho |ℰ|)).                (5)
```
Thus if both displayed ratios are sufficiently small, a positive fraction of this same one-root cohort are actual minimum primes of two-point cluster shapes, with a large reduced denominator and exactly the same full R(p) as the partner. In particular an upper estimate for K_δ and a genuine lower one-root law imply a joint success, even though no lower estimate on a specified pair of forms has been assumed. The orientation is important: the conclusion counts the minima, not just arbitrary endpoints.

More generally let A_δ bound, for each D∈ℰ and each denominator u>B^δ of the increasing ratio, the number of possible greater D' in its cell with that very denominator. Call a root bad if it has fewer than k different such denominators among its greater actual partners. The same-cell bad pairs split into the near pairs and at most k A_δ M_bad far pairs, oriented at their smaller member. The same argument therefore gives
```
M_bad/M ≪ sqrt(J K_δ/|ℰ|) + sqrt(J(1+k A_δ)/(rho |ℰ|)).       (6)
```
This conclusion guarantees distinct denominators, not merely many numerators sharing one denominator.

## 3. Unconditional specialization to the fixed available palette

Fix a finite S⊂U containing 7,13,19, of r≥7 colours (the 102 checked colours suffice). Keep σ fixed as above and choose a sufficiently small fixed δ>0 depending on S,σ. Let ℰ consist of S-supported D in [B^σ,q_* B^σ], with a fixed q_*∈S\{7,13,19}, and require the log masses of the three anchor coordinates to be at most δL/4 each. There are
```
|ℰ| ≫_{S,σ} δ³ L^{r−1}.                                     (7)
```
Indeed choose the anchor exponents independently from their indicated ranges and the remaining r−4 non-filler exponents from small fixed-proportional intervals of length ≍_{S,σ}L such that the total mass remains ≤σL/2. This is possible for small δ. Choose the last exponent as the least value bringing the log mass to σL, hence D≤q_* B^σ. Distinct choices remain distinct. These are allowable integers in §1, since the fixed colours eventually avoid e.

Use the arbitrarily large **certified** indices of [Round 06 area §2–3](../round-06/area.md), where the anchor-slice count is bounded by an absolute constant. On those indices,
```
K_δ ≪_S (1+δL)^(r−3).                                       (8)
```
Indeed the balanced ratio valuations outside the three anchors have magnitude ≤O(δL) when its numerator and denominator are ≤2B^δ. Fix them and subtract a reference vector among the remaining anchor choices. It has norm O(L), congruence 1 mod Q and log width ≤1/(4Q), so the existing determinant count applies (with the same or harmless enlarged numerical bounds). Thus there are O(1) anchor choices for each of the O((1+δL)^(r−3)) slices. This argument requires certification only along an unbounded subsequence.

Moreover for the distinct-denominator test,
```
A_δ ≪_S L^(r−4).                                             (9)
```
To see this fix the pivot D and an increasing denominator u>B^δ. Its numerator v is supported on S\supp(u), since u,v are coprime, with fixed Ω(v)=Ω(u), residue v≡u mod Q, and log v in an interval of width 1/(8Q). If u has a single prime factor type, it cannot be an anchor because u|D and each anchor mass is ≤δL/4. All three anchors are thus still available for v. Fix the other exponents and use the same certified anchor-slice bound (subtract a reference v), giving O(L^(r−4)) possibilities. If u has s≥2 distinct prime factors, there are at most r−s≤r−2 colours left. Fix all except two exponents; the degree fixes their sum and the log condition picks at most one exponent for large L, since the log of the ratio of two distinct fixed primes is nonzero. Thus there are at most O(L^(r−s−2)) choices if at least two colours remain; with fewer colours the bound O(1) suffices. This proves (9).

Now J K_δ/|ℰ|≪_{S,σ} δ^(r−6)+o(1), arbitrarily small by choosing δ>0 small (r≥7). Also rho≍log L/L, and (7), (9) give J(1+k A_δ)/(rho |ℰ|)=o(1) for k=floor(sqrt(log L)). Thus (6) proves for every sufficiently large certified index,
```
#{actual minimum roots with ≥floor(sqrt(log L)) distinct
  larger reduced denominators >B^δ, sharing the true R and cell}
        ≥ B^(1−σ−o(1)).                                     (10)
```
No assumption that U equals S is used: §1 excluded **all** U factors from the true R on this cohort, even those outside S. The actual E is exactly the selected integer D, not a paletted projection of E. The same root population in (3) has positive proportion satisfying (10).

When U is finite, the shell E∈[B^σ,C B^σ] itself has at most B^(1−σ+o(1)) actual roots (only polylogarithmically many E, and E|p+2). Consequently (10) is power-sharp **for that shell**, without paying another power for the joint true-R and many-denominator property. It does not assert the sharp exponent 1−δ for unrestricted E and separation δ (our δ may be much smaller than σ). It also does not assert these many distinct denominators are pairwise metric-separated, although each is separated from 1 by δ. Unlike the prior fixed-slope cluster lower bounds, the deduction uses a genuine marginal law for the full physical E and a two-form *upper* bound, without prescribing any pair of prime-successful slopes.

## 4. A deterministic shell-to-pair transfer at a positive counting exponent

For a shell E∈[B^θ,C B^θ] with θ<τ, also consider the unfiltered full prime cohort (A not required). Put κ=limsup_{x→∞} log(1+#(U∩[1,x]))/log x. For any s>κ the U-supported product series ∑_{d∈U*}d^(−s) is finite, so #{v∈U*,v≤2B^δ}≪_s B^(sδ). For a fixed pivot E, a small increasing ratio to another E' has denominator dividing E and numerator in U*, ≤2B^δ. The analogous ratio to a smaller entry also has one factor dividing E. Hence the number of possible nearby E' is ≤B^(κδ+o(1)) in exponent notation, using the uniform divisor bound and taking s↓κ after the estimate. There are O(B^(1−θ)L²) true-R/degree/residue/log cells. Without any sieving, the bad roots in one cell are pairwise near, so their number is at most 1+B^(κδ+o(1)). Therefore
```
M_bad ≤ B^(1−θ+κδ+o(1)).                                    (11)
```
In particular a physical marginal shell count ≥B^(1−θ+ν−o(1)) with ν>κδ forces almost all such roots to have larger same-R cluster partners with denominator >B^δ. This is a deterministic consequence on the actual primes; matching the same R is the grouping step, not an independent hypothesis.

When κ>0, take the growing smooth squarefree products from the positive-colour dyadic supply of [Round 10, §4](../round-10/pivot-mass-spectrum.md). Specifically for κ'<κ and large fixed D_0 choose a subsequence with ≫h^{D_0κ'} U-primes in [c h^{D_0},h^{D_0}], avoiding e. Products of d=floor(θL/(D_0 log h)) of them have log mass θL+o(L) and cardinality at least B^{θ(κ'−1/D_0)−o(1)}. Split into O(L) fixed multiplicative shells; one shell has the same exponent and actual shell exponent θ+o(1). By (1)–(3) that shell of genuine E carries ≥B^{1−θ+θ(κ'−1/D_0)−o(1)} physical roots (and already with A|R). For any fixed δ<θ<τ, choose κ' sufficiently close to κ, D_0 sufficiently large so that θ(κ'−1/D_0)>κδ. Equation (11) transfers a positive fraction, indeed almost all even before selecting A, to actual pairs on the same R. Taking θ↓δ and strict margins down gives the sharp aggregate exponent 1−(1−κ)δ of the existing pivot theorem, now through the physical one-root law. It is not a proof of κ>0.

The genuinely new information is the full true-E law and the collision transfer (5), (6), (11). Bare unboundedness of a normalized capped mean at logarithmic rate does not automatically satisfy (5) if the set of E and local label counts is unknown; positivity of a single weighted marginal alone does not imply a prescribed joint partner. Above the finite-colour shell ceiling, (11) gives a direct transfer at a power gain. Below it, the log-level pair-energy argument is needed, as in §3. Neither supplies new colours without an independent lower bound on actual support beyond the existing palette.
