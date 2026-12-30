# What a true adjacent generalized-Mangoldt test would have to supply

Keep the original R120--R136 actual half-slab, both orientations at the fixed shift 2, H=Pi_2 x/L, M=H/L, T=N_2/M, v=.01 and a=log(33/16). In particular A is exactly the old weighted true squarefree semiprime function (least prime height >v, weight log r/log m up to .48, weight 1 above). This note isolates the relevant joint signed input and gives a genuine upper payment for transferring a different same-parity test to that carrier. It does not optimize another mixed lower cut, assume a new full-level distribution, or prove an upper of D.

## 1. The actual two-source matrix and a correctly oriented upper

Write q=Q_PP/H, s=S/H, b=Q_AA/H; q=2T+o(1). Take the real source functions

    F=P+A/a,           G=P-A/a,

with the arithmetic labels unchanged. For i,j in {F,G}, put C_ij=(L/H) sum_(both genuine orientations) i(m) j(y). All terms have the original physical relation y=m±2. Up to o(1) from the bounded shift in the endpoint logarithms (the existing fixed-positive-height pair uppers pay the replacement), their matrix is

    C_FF = q+2s/a+b/a^2,
    C_GG = q-2s/a+b/a^2,
    C_FG = C_GF = q-b/a^2.                              (1)

C_FG is an actual *difference* between the two balanced-source rows, not a difference of two upper bounds. The equality C_FG=C_GF uses both literal orientations. From the original D/H=b+(1-a)s-aq+o(1) we obtain

    D/H = -a/2[(1-a) C_GG+(1+a) C_FG]+o(1),            (2)
    (D-Q_AA)/H =
           -a^2 C_FF/4-a(2-a) C_GG/4-a C_FG/2+o(1).   (3)

Consequently an independently proved actual pair lower C_GG>=-tau, C_FG>=-epsilon would give a genuine upper, with the correct sign, on D/H of a[(1-a)tau+(1+a)epsilon]/2. For example tau=2.5, epsilon=.01 would give D/H<.2562 and hence pay the R135 D threshold .26. No such bounds are available from these identities alone.

The positive matrix entry in (3) also has an unconditional true bound in the useful direction. The already proved R135 inequalities s>=s0-2T/3+o(1), s+b/.19>=K+o(1), with s0=.583974674154 and K=1.137348756557, imply

    C_FF >= 2T+2s/a+.19(K-s)/a^2+o(1)
          >= 1.813+.399 T+o(1).                        (4)

Here 2/a-.19/a^2>0. Thus C_GG>=-1.6 and C_FG>=-.01 would give (D-Q_AA)/H<.136 from (3)--(4) (both hypotheses are additional, not asserted). This uses a lower of a *positive* entry with its negative coefficient; no upper on Q_AA is subtracted. The simple numerical assertions below are checked rationally.

In particular a positive lower on AA alone does not yield an upper on D: it enters D with a positive sign and cancels from D-Q_AA. A same-parity observation must either include a certified positive PP part or be paired with independent information linking PP and AA, as C_FG does. This is the role of the second signed comparison in (2).

## 2. An actual upper transfer for a different same-parity test

Let h=.003 as in the R136 high-rough complement. For n in the original dyads set F_2(n)=Lambda_2(n)/(log n)^2, where Lambda_2=mu*log^2. On squarefree n,

    F_2(n)=P(n)+B_2(n),
    B_2(rs)=2 (log r/log(rs))(log s/log(rs))
                         for distinct true primes r<s,

and B_2 is zero off those semiprimes. This is the elementary exact convolution identity, with no prime estimate. Degree >=3 contributes zero; F_2 is nonnegative and at most 1 on all n (Lambda_2=Lambda log+Lambda*Lambda, and Lambda_2*1=log^2). On the h-rough set the squareful exceptions have O(x sum_{p>x^h}1/p^2)=o(M) possible m, and their bounded product weight is negligible. Let

    J_2 = (L/H) sum_(both orientations)
            1_{m,y both x^h-rough} F_2(m)F_2(y)
                         1_{lambda(m)=lambda(y)},       (5)

where lambda is Liouville, and both endpoints are the genuine fixed-shift integers. Up to o(1), this consists only of prime-prime and B_2-weighted semiprime--semiprime rows. It excludes all mixed prime--semiprime rows. It is a different test from an unconditioned positive Lambda_2 x Lambda_2 correlation.

We prove the unconditional upper

    J_2 <= Q_PP/H + 4 Q_AA/H + .20 + o(1).               (6)

The loss .20 is a real one-sided sieve estimate, not an assumed factorization model. On the old A support v<t=log r/L<=.48, B_2(rs)<=2A(rs); above .48, B_2<=1/2<=2A. Hence same-parity rows in (5) on the old A support in both coordinates are paid by Q_PP and 4Q_AA. It remains to remove true semiprime pairs with at least one endpoint having smallest prime exponent h<t<=v.

In one orientation take m=rp with genuine r in a fixed fine exponent strip [l,k] contained in [h,v], and p a true prime of height >=1-v+o(1). The opposite y source is the *actual* h-rough B_2-weighted squarefree semiprime sequence. Its ordinary bare coefficient in units x/(2L) is

    I_B= int_h^(1/2) 2t(1-t)/(t(1-t)) dt = 1-2h <=1.

Compact positive factor heights justify the bare ordinary interval product integral; the log ratio differs uniformly by O(1/L) from its limiting coordinate. Keep the actual y product and its literal slab, and upper-sieve the true cofactor p=m/r only after inserting its positive upper weight, exactly as R127 well-factorable-pinned-completion-full-response.md §§1--2. Use the common residual Iwaniec level x^(B-k), B=.5709, and cutoff x^((B-k)/2) (s=2). All the original large p primes survive this cutoff. For each full strip the true r-prime indicator attaches to the bounded well-factorable remainder by placing the entire pin on the larger capacity side in any factorization: k<=v<B/2. The remaining split has product x^(B-k); the coefficient multiplicity is bounded because r>=x^h. Apply Wu's Lemme 7 at the fixed reduced residue ±2 on the actual two-prime y sequence (with B_2's bounded smooth ratio weight separated in independent actual prime boxes). This is the genuine product upper, not a BFI prime-only input on a different sequence. The common low support/squarefree remainder remedy and arbitrary-log summation are the already paid R127 construction.

Here r may be in the residual sieve divisor support. Its r^2 overlap, including the difference of the reference totient factor, is power-small by the same R127 §2 estimate with h in place of the smaller-slot cutoff there: raw counts x/(r^2 d')+1 summed over the genuine r and residual d' save x^h up to log powers, and any shared y-source prime is at least x^h so the usual reciprocal-square unit correction applies. One need not introduce an independent r-dependent sieve coefficient. The local factor is 1/(p'-1) for the odd sieve prime p'; its s=2 prime upper product is 4Pi_2/[(B-k)L]. This gives the coefficient 2I_B/[t(B-t)] per dt in units M, by true prime reciprocal summation over r, with the upper strip endpoint in the denominator before refining the fixed mesh. Multiply by B_2(m)<=2t+O(1/L) on this actual strip. In one orientation the small-endpoint weighted upper is therefore

    4 int_h^v dt/(B-t) <= 4(v-h)/(B-v).

Take both orientations. To pay the union of either endpoint being below the old cutoff, double this bound once more; the two endpoint possibilities are interchanged by the true transpose. This gives

    16(v-h)/(B-v) = .112/.5609 < .20.

This establishes (6). The endpoint log replacements and squareful loss cost o(1): the above positive upper covers the small sector at O(M), while the remaining weight is at most the already upper-bounded old PP/AA mass. There is no joint true-semiprime AP hypothesis; the upper is a genuine one-source product plus one small-prime pin.

As a consequence, **if** a new simultaneous-source theorem yields J_2>.20+eta on an unbounded sequence, and independently the actual C_FG>=-epsilon+o(1) there, then (1) gives b<=a^2(q+epsilon)+o(1), so (6) yields

    q >= (eta-4a^2 epsilon)/(1+4a^2)+o(1).              (7)

For instance a lower J_2>=.23 and lower C_FG>=-.01 would give T>.00145 eventually on those slabs. This shows that a distinct same-parity test on fixed-power-rough endpoints need not prove the exact old weighted AA asymptotic. But it still needs a true lower on that same-parity component and an independent small mixed discrepancy. Neither has been proved here. A same-parity count carried instead by degree >=3 does not contribute to (5); replacing Lambda_2 by a high-order Lambda_k and ignoring those rows would not establish (7).

## 3. Primary analytic checks: which parity information is supplied?

* Kevin Ford, On Bombieri's asymptotic sieve, Trans. AMS 357 (2005), 1663--1674, pp.1664--1665, formulas (1.2)--(1.6), Theorems 1--2, primary PDF https://ford126.web.illinois.edu/wwwpapers/asymsieve.pdf . For a source with sufficiently good divisor distribution at **every fixed exponent below 1**, Bombieri's generalized Mangoldt asymptotic (1.3) has the parity-balanced character described there. For a fixed exponent below 1, Ford constructs counterexamples to that inference for the generalized weights, including examples with very small global Mobius mean. The genuine favorable Bombieri large-k estimate on shifted prime sources has relative error c_k tending to zero as k increases, at fixed ordinary BV level; it is a positive one-source result with degree up to k, not a two-source same-parity estimate at degree two. Bombieri's actual source in On twin almost primes, Acta Arith.28 (1975), 177--193, DOI 10.4064/aa-28-2-177-193, is Lambda(n+2); the paper's first theorem invokes BV and its fixed-k asymptotics invoke the full Halberstam--Richert distribution conjecture. The direct original PDF could only be indexed pagewise in the present check; the cited Ford primary supplies the explicit formulas and limitations. Neither full EH nor a bilinear parity-breaking hypothesis follows from the already used GRH/BV/Pascadi inputs. The separate Friedlander--Iwaniec parity-breaking sieve in Ford p.1665, (1.4), requires a genuine signed bilinear estimate as well as its distribution hypotheses; no such estimate for this shifted-prime/semiprime source is supplied by the positive results.

* Nathalie Debouzy, arXiv:1907.06393v1, primary PDF https://arxiv.org/pdf/1907.06393 , Theorem 0.2 and hypothesis (1): a localized prime/prime-or-semiprime **conditional** comparison. It explicitly assumes the fixed-residue EH-type level 1-delta for every fixed delta>0, and the result carries one true Lambda(n+2). It does not supply an independent simultaneous parity-sensitive source. We do not use its printed numerical normalization (at the full divisor interval, the displayed prime-plus-product weight would recover Lambda_2/log n, for which the usual Bombieri k=2 constant is twice the printed 2Pi_2).

* Natalie Evans, Correlations of almost primes, primary final journal https://doi.org/10.1017/S0305004122000251 , Theorems 1.1, 1.3, 1.4 and definition 3.1. The genuine E2 x E2 correlations are asymptotic for almost all shifts in ranges, not the fixed shift 2. Theorem 1.1 uses an additional restriction of a prime factor to a polylogarithmic/subpower range, and H>=log^(19+epsilon)X; unrestricted E2 result Theorem 1.3 uses H>=exp((log X)^(1-epsilon)); E2 x prime Theorem 1.4 uses H>=X^(1/6+epsilon). A fixed shift 2 may always belong to their exceptional sets. Moreover their typical small-factor sector is not a fixed-power-rough conditioned source. We have not inserted either input into the fixed-shift comparison.

* Lü--Wang--Wu, arXiv:2610.20242v1, primary https://arxiv.org/html/2610.20242v1 , Theorems 1--2, proof (5.18)--(5.19): the preprint claims cancellation of mu(p+2) over primes and a global squarefree sign split. Even accepting that claim (not independently re-proved here), its final global error is o(pi(x)); the intermediate arbitrary-log signed estimate is after multiplying by marks from finitely many subpower-prime lists, then deweighted by a fixed-number averaging limit. On a fixed-power-rough parent these marks vanish for large x. It is not the unrestricted high-rough signed error o(M) on the actual source. Likewise ordinary or logarithmic Chowla on all integers does not itself provide (5)'s positive high-rough same-parity portion at its natural scale.

A useful exact distinction is visible in the existing R126/R136 countermeasure. For unrestricted squarefree Lambda_2 normalized by log^2, the ordinary prime part has bare coefficient 1 and the semiprime B_2 part also has bare coefficient int_0^(1/2)2dt=1. A parity-opposite-only measure can reproduce the usual balanced positive one-source and two-source Lambda_2 main terms by doubling just the mixed rows. Small prime factors below the countermeasure's subpower cutoff carry o(1) of this normalized B_2 profile; matched-block ordinary product bounds justify that observation. In particular at exact old source weights F=P+A/a, its both-orientation C_FF tends to 8, C_GG to -8, and C_FG to zero. Thus full positive balanced agreement does not pay the lower in (2). R136 copies all small-pin named rows but preserves these three P/A atom correlations on the complement, so this observation is still applicable to those actual named constraints.

There is a subtle different case for the **fixed h-rough** restriction of F_2: its ordinary semiprime coefficient is b_h=1-2h, not 1. The opposite-only model's both-orientation positive F_2 correlation on that rough set is 8b_h, whereas the independent Hardy--Littlewood-type main would be 2(1+b_h)^2. Their difference is 2(1-b_h)^2=8h^2, i.e. .000072 in M units at h=.003. Thus even the positive high-rough Lambda_2 x Lambda_2 asymptotic at full relative precision would already be a new parity-sensitive distinction. It is not the usual unconditional/conditional balanced assertion just cited. The small numerical defect alone is not a bound of strength (2), (3), or (7).

## 4. Scope

The new exact upper payment (6) shows one way to use a different simultaneous same-parity test, with an explicit actual small-factor error, rather than requiring the old AA atom itself. Equations (2)--(4) specify the sign and precision a useful joint result would need. None of the checked primary results supplies either required true fixed-power-rough signed correlation. In particular an observed positive same-parity mass at a weaker scale or higher degree cannot be inserted in (7). The genuinely high-rough complementary raw D comparison is still unpaid. This is not another lower-cut optimization; nor is it a proof of the twins.

Replay: python same-parity-transfer-certificate.py. The finite constants only are checked; the external analytic inputs are as in the audited original R118/R127 proofs.
