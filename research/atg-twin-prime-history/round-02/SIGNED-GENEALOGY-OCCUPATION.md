# Where a positive lower bound for the envelope weight must live

2026-12-27. A direct exact reduction on the actual prime descent. This is not a new lower bound at fixed positive beta or a proof of infinitude of twins.

Use `prime-envelope-chen-weight.md` for the common envelope M. Write e(p)=+1 for 1 mod 6, -1 for 5 mod 6, D(p)=p-2e(p), and d(n)=log(M(n)/n)≥0. Thus h_beta(n)=exp(-beta d(n)). Use the unfolded finite genealogy tree for a prime p: stop at either member of a genuine terminal pair, and otherwise replace a prime by all prime factors of D(p), with multiplicities. Every internal vertex has at least two children. All counts below are occurrence counts in this tree, not counts of distinct labels.

## 1. A signed charge without cancellations

For any tree vertex v with prime value also denoted v, set a(v)=log(1+2/v). Define the lower-side inverse occupation

    Q(p)=sum_{vertices v with e(v)=-1} a(v).

A lower terminal has local logarithmic defect exactly a(v), and an upper terminal has zero. For any internal vertex, d(v)=sum_child d(child)+log(D(v)/v). Hence each lower internal node contributes precisely a(v), and each upper internal node contributes -log(1+2/D(v)). Consequently

    d(p)=Q(p)-sum_{upper internal v} log(1+2/D(v)).

Every upper internal vertex has D(v)≡5 (mod 6), so has some lower child q. Because there are at least two children, D(v)≥5q. The upper loss charged to that child satisfies

    log(1+2/D(v)) ≤ 2/(5q)
      ≤ ((q+2)/(5q)) log(1+2/q) ≤ (7/25) a(q),

where log(1+t)≥t/(1+t), and q≥5. The assignments are injective on vertex occurrences, since every child occurrence has a unique parent. Thus

    (18/25) Q(p) ≤ d(p) ≤ Q(p),
    exp(-beta Q(p)) ≤ h_beta(p) ≤ exp(-(18/25)beta Q(p)).       (59)

This is unconditional and includes both terminal signs. It is stronger than summing independent local absolute errors: the cancellation is controlled by an actual child in the same true genealogy. It extends to any integer coprime to 6 by adding the trees of its prime factors. Since 2/(v+2)≤a(v)≤2/v, the occupation may equivalently be measured by the sum of 1/v over lower-sign occurrences, up to absolute multiplicative constants.

For fixed beta>0, a positive weighted lower bound of order X/(log X)^A on an actual dyadic population of primes implies a population of the same order having Q(p)≤C_(A,beta) log log X. Indeed, remove vertices with Q(p)>C log log X, whose individual h_beta≤L^(-(18/25)beta C), and take C large enough that their total over at most 2X primes is o(X/L^A). Each remaining weight is at most 1. Conversely, any lower bound of order X/L^B on actual primes with Q(p)≤C log log X gives a weighted lower bound X/L^(B+beta C). The same implications hold, without changing the population, if all primes are required to lie in the actual rough Chen cohort. Thus the proposed fixed-beta lower is a concrete lower-tail problem for the lower-sign occupation, with no unknown signs or zero weights left in the tree formula.

## 2. The average occupation is not that lower tail

Under the finite-twin hypothesis, let b(p) count occurrences of the lower terminal 5 (not those of its partner 7), and extend by completely additive summation to the units. For every sufficiently large prime p, b(p)=b(D(p)); the only exceptions to using this relation occur on the finitely many terminal primes. The seed b(5)=1, b(7)=0 is enough for the arguments of `PRIME-RELATION-HEIGHT-WITNESSES.md`: a fixed progression forcing 5^a|D(p) contains arbitrarily many nonterminal primes; omitting the finite terminal primes in the successive upper sieves and BV sums is harmless. In particular for each fixed integer k≥1, for all but O_k(X/(log X log log X)) primes ≤X,

    b(p) ≫_k (log log X)^k.

For completeness the induction behind this last statement chooses primes q in [exp(sqrt(log X)), X^(1/10)] satisfying the preceding threshold. The exceptional harmonic sum in this band is O_k(1), the full harmonic sum is (1/2)log log X+O(1), and the first and second actual prime-divisibility moments for q|D(p) (two sign classes mod 6q, and mod 6qr for distinct q,r) give mean ≍log log X and variance O_k(log log X) by ordinary BV. Except for O_k(1/log log X) of the primes there are ≫log log X such divisors, and b(p) is at least the sum of their b(q). The base k=0 is the fixed-seed upper sieve from that note. This uses the relation only at large nonterminal primes. Fixed multiplicity and fixed k are essential.

The same property holds simultaneously on both arms of all but O_{k,eta}(X/(L^2 H)) false rough Chen rows, q,r>X^eta, by the two-prime upper sieve at fixed q and the harmonic exceptional bound over the polynomial band, exactly as in (55) of that note. On such rows b(p)=b(q)+b(r); in either population

    Q(p)≥b(p)log(7/5),    d(p)≥(18/25)b(p)log(7/5).

So the usual average/Jensen lower-bound approach to h at fixed beta cannot get its required occupation bound from typical primes. The required positive contribution must come from rare true genealogies (at scale 1/L^A relative to the full integer population), not merely a density-one distribution result or the average of the ordinary Chen cohort. This does not assert an impossibility for the lower tail itself.

## 3. What is genuinely available uniformly as beta decreases

A completely unconditional crude global bound follows from the true tree. If V is the number of terminal leaf occurrences and I the number of internal occurrences, I≤V-1. Every internal D(v) is a composite unit ≥25, so |log(v/D(v))|≤log(25/23)=c0. Telescoping logs gives V≤log p/(log 5-c0). The leaf-envelope log gain is at most log(7/5) per leaf. Therefore

    0≤d(p)≤C0 log p,
    C0=[log(7/5)+log(25/23)]/[log 5-log(25/23)] < 0.276.

This is independent of the number of terminal colours. For beta=b/log X with fixed b>0, every actual prime X<p≤2X has h_beta(p)≥exp(-C0 b(1+o(1))). In particular the actual full prime population, or any actual Chen population with the established unweighted lower c_eta X/L², has the same order of weighted lower at this varying beta. There is no fixed-beta statement here. More quantitatively, any constants in an estimate

    sum_{X<p≤2X} h_beta(p) ≤ C_B(beta) X/L^B,  B>1,

uniform for all X≥X0 independent of beta, MUST obey C_B(beta) ≫_B beta^(-(B-1)) as beta→0: take X=exp(1/beta) and use the prime number theorem and the displayed pointwise lower. On a rough Chen population with its established dyadic lower the analogous required blow-up for B>2 is beta^(-(B-2)), when the lower is available on those X-scales. An estimate whose initial X itself depends on beta gives even less automatic information. Thus a fixed-beta super-logarithmic saving cannot contradict the positive varying-beta lower by exchanging limits with uncontrolled constants.

No arithmetic result establishing a fixed-beta positive dyadic lower of order X/L^A on the actual primes (let alone the same rough Chen rows) was obtained. In particular a prime in a progression forcing a high power of a fixed upper terminal to divide D(p) is not such a result: its residual cofactor can retain polynomial size and may have large lower occupation. Proving plentiful low-occupation true trees, or supplying a new uniform-in-beta estimate beyond the necessary growth just quantified, is still needed. All observations concern actual prime distributions; no factor-recovery problem is considered.
