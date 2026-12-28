# Primary-text check: two Collatz/twin-prime working papers

2026-12-28. This is an independent mathematical source check, not a claim of a proof of either conjecture. Both actual manuscript texts were retrieved; the assessments below concern their printed expressions.

## Budee U. Zaman (2023)

*Collatz Conjecture Proof for Special Integer Subsets and a Unified Criterion for Twin Prime Identification*. [EasyChair Preprint 11389, official full text](https://easychair.org/publications/preprint/lCVm/open), cover date 26 November 2023 (manuscript body September 2023). A preprint listing, not evidence of peer-reviewed journal publication.

**Section 2 (valid special family):** for true p>3 prime, Fermat and p−1 even give

    N = p u = (2^(p−1)−1)/3,    u=(2^(p−1)−1)/(3p).

Here u is an odd positive integer. Then 3N+1=2^(p−1), followed by p−1 halvings to 1. This is exactly a subfamily of the ordinary one-odd-step direct preimages (2^(2m)−1)/3, with m=(p−1)/2. Primality of p ensures that the displayed N has the stated factor p; it is not needed for the elementary descent of that integer when the exponent is even.

**Section 3, printed final result (PDF body p. 4):** the expression stated as necessary for a twin pair p,p+2 is

    3p(p+2) divides 2^(p+1)−3p−8.

The original page image confirms exponent p+1. This fails for EVERY true prime p>3: by Fermat the numerator is −4 mod p. In particular it fails for the genuine twin p=11,p+2=13 (numerator 4055, denominator 429).

The immediately preceding algebra would instead yield

    v=(2^(p+1)−1)/(3(p+2)),
    w=(4v−2)/p = 2(2^(p+2)−3p−8)/(3p(p+2)).

Thus there is a factor-of-two error in the printed final power. The corrected divisibility is necessary for true twins by the original uses of Fermat at BOTH p and p+2. It is not sufficient even with p already prime. For the explicit pair p=1103, p+2=1105=5·13·17, p is prime (check the primes up to its square root); 4,12,16 all divide 1104, so CRT and Fermat at 5,13,17 give 2^1104≡1 mod 1105. Since p≡5 mod6, Fermat mod p and this relation mod p+2, together with mod3, imply

    3p(p+2) divides 2^(p+2)−3p−8.

Thus the corrected necessary expression passes this actual composite mate. No general primality or sufficiency statement follows. The starting decomposition 2^(p−2)=pu+v is not unique without a restriction on u,v; if the ordinary Euclidean remainder 0≤v<p is intended, the later v above differs from that remainder in general (p=11 gives v=105, whereas the Euclidean remainder is 6). This does not spoil the independent exact one-step family in Section 2.

## Payam Danesh / Raoul Bianchetti (2026)

*Proposed framework on Collatz conjecture*, [official Cambridge Open Engage listing](https://www.cambridge.org/engage/coe/article-details/6a43b2504770e67d926b34d2), version 1, 3 July 2026, DOI 10.33774/coe-2026-5k4jv. The listing calls it a Working Paper, explicitly not peer-reviewed, with CC BY-NC-ND 4.0; the listing gives Payam Danesh as author, while the [actual linked manuscript PDF](https://www.cambridge.org/engage/api-gateway/coe/assets/orp/resource/item/6a43b2504770e67d926b34d2/original/proposed-framework-on-collatz-conjecture.pdf) lists Payam Danesh and Raoul Bianchetti. We distinguish that metadata observation from any mathematical conclusion.

- Section 2, Lemma 1: the equation 3x+1=2^c has positive integer x precisely for even positive c. This gives the same direct-preimage family just described; no primality restriction or arbitrary-orbit convergence.
- Section 3, Theorem 1: with d=q−p, Q_n(p,q)=(p^n−(−d)^n)/q is integral. This follows directly because p−(−d)=q divides the difference of the two nth powers. The printed coprimality assumption is not needed for this integrality. Neither p nor q needs to be prime.
- Section 5: for a fixed already-known twin pair (b,b+2), the sequences M_k=(b^(2k+1)+2^(2k+1))/(b+2) and L_k=(b^(2k)−2^(2k))/(b+2) and their five ratio limits follow by factoring b^n. In fact these formulas and limits hold for every integer b>2. For the actual prime b=23 with composite mate 25, M_1=487,L_1=21 and the same exponential relative-error formulas and asymptotic ratios apply. They do not distinguish a twin prime from this composite mate. The authors themselves explicitly exclude primality-test or twin-generation claims for these sequences.
- Section 4 defines the integer map Φ(n)=n/p when p|n, and otherwise Φ(n)=ceil(qn/p) for coprime p,q, by selecting the residue correction. This is well-defined without their being prime. Even a true twin choice (p,q)=(3,5) yields the actual nontrivial cycle 4→7→12→4. That is not a counterexample to their stated integrality proposition, and they do not claim arbitrary-orbit convergence for this generalized map.

## Relevance to the ATG twin-history project

The verified one-step Collatz family and difference-of-powers divisibility are genuine elementary identities. The first paper's printed screening conclusion is arithmetically false; its corrected version is only necessary and admits a true-prime/composite-mate example. The second paper deliberately states its quotient identities independently of the unresolved convergence and twin-infinitude questions. None supplies a positive lower count on the same actual prime + prime-neighbour rows, a new terminal support point, or a missing analytic correlation in Round 22. The real prime-history entrance, first-passage and concentration results remain logically separate from these identities.
