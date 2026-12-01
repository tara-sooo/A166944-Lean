# Many exact square-root tests before a failed path can reach a small root

This is a further use of the [one-sided factor detector](square-root-factor-transport.md) and the [terminal cut](square-root-tail-cut.md). 2026-12-01 JST. Paper derivation. Set Y=sqrt(2X+1), u=(log X)/10, Z=Yu and J=[Z/2,3Z/4]. The logarithm is natural. A trial is a visited positive vertex s in J at which the true least label p(s)>u. This includes the final positive twin vertex when it belongs to J.

## Exact detection before the square-root sweep finishes

At a trial, each neighbor s+e is >Y and <Yu. If a prime Q>Y divides it, a complementary factor >1 would have a prime divisor >u, because the vertex is u-rough. Then s+e>Yu. Thus at that vertex

    A_e(s) = 1_{s+e is prime},   A_-(s) A_+(s) = 1_{s is the twin root}.

Every visit counted on the right produces the requested actual strict record >Y. This works at the local roughness cutoff u, much smaller than Y. It does not require transporting a complete word of labels up to Y.

## How many trials does failure require?

Every trajectory from the seed slab that fails the record test ends at a positive root <=Y+1. It starts above J and must traverse J by non-twin edges. An edge entering or leaving the interior of J has length O(sqrt Z): if b-d<=3Z/4<b, the non-twin bound d<=sqrt(b+1)+1 first implies b<=3Z/4+O(sqrt Z), and likewise at the lower endpoint. All edges starting inside J satisfy the same length bound.

Between two successive trial firings the intervening <=u steps have total displacement at most P_u=prod_{p<=u}p. Indeed no such path passes a multiple of P_u; it can stop there. Apply the same bound to the initial and final low-label parts of a crossing. Up to O(sqrt Z) at the two strip boundaries, distance Z/4 is covered by at most one high jump of size O(sqrt Z) per trial and one low run of length <=P_u per gap. Since P_u=X^(1/10+o(1))=o(sqrt Z), every failure visits at least

    c sqrt Z  >= c' X^(1/4) sqrt(log X)

distinct exact test vertices. This holds separately on every path; different origins may visit the same tests. There is no independence assumption.

Take any chosen nonempty finite family of actual seeds, including the full fixed-7 population or the many-mark leaves. Let p_X be its gate probability, A the total number of trial visits counting origin multiplicity, and H the number of such visits at a twin. H is exactly the number of origins whose terminal root lies in J, hence H<=N p_X. Put r_X=H/A if A>0, and 0 otherwise. With a single absolute c>0 for sufficiently large X,

    A >= c N (1-p_X) sqrt Z,
    p_X >= [c r_X sqrt Z] / [1+c r_X sqrt Z].

In particular a visit-weighted joint-primality lower bound r_X>=c_1 X^(-1/4)/sqrt(log X) on unbounded scales would yield a positive lower bound for the gate probability of that population. At positive r_X of any size on unbounded scales there would already be unbounded twin roots. This criterion counts actual visits and is sufficient even if only some successful paths terminate inside J. The inequality itself provides a denominator bound and supplies no positive numerator.

## What Dirichlet GRH gives in the same strip

Compare with the unweighted counting measure on u-rough lattice points s in J. There are asymp Z/(log u)^2 of them by the two-form sieve on 6Z. The count with a given side prime is asymp Z/(log Z log u): write p=s+e, a prime in the reduced residue e mod 6, and sieve the single shifted form p-2e for primes between 5 and u. At each such prime one reduced residue is forbidden. The fundamental lemma at level Z^0.1 has level-to-sifting logarithm tending to infinity, and the sum of GRH prime progression errors is Z^(0.6+o(1)), smaller than the main term. The analogous ordinary integer sieve has absorbed divisor remainders. Consequently the unweighted one-side probability has order log u/log Z and tends to zero. The early, macroscopic argument using two one-side probabilities exceeding 1/2 no longer yields their intersection here. Even these single-side means refer to counting vertices once, while r_X counts each origin reaching them. An estimate of their simultaneous primality under the actual visitation weights, or an upper bound on the disjoint-history merger mass in the preceding note, is missing. No twin-pair lower bound in this strip is assumed.

## Trials after repeated labels have already occurred

The lower bound on the number of trials also holds after imposing the following condition on their **past**, so an eligible next label can still be a new twin record. Let n_r be the number of earlier non-twin trial firings of label r within J on this same path. Fix a sufficiently small absolute b>0 and put h=floor(b log Z). Only O(sqrt Z/log Z) different non-twin primes are possible inside J, by r<=sqrt(3Z/4+1) and the prime number theorem. Therefore, after j prior non-twin trials,

    sum_r (n_r-h)_+ >= j - h O(sqrt Z/log Z).

On a failure there are at least c sqrt Z trials. For its last half, taking b sufficiently small makes the right side >=c' sqrt Z. In particular at least one label has fired more than h times already. Retain trials with this accumulated excess >=c' sqrt Z; every failure still contributes >=c'' sqrt Z visits. The same rate inequality holds with r_X computed only on these retained visits and with c''. This locates a possible sufficient input after many repeats without requiring the prospective terminal prime itself to be a repeated label.

Finite checks for fixed u=5,7,11 at X=300000 independently factor both sides at every rough strip vertex. The 319 trial vertices and 2,591 origin-weighted visits in these three checks distinguish vertex counts from path counts. The finite parameters are chosen to exercise both prime and composite sides. [Verification code](square_root_factor_audit.py) · [Observed counts](square-root-factor-results.json)
