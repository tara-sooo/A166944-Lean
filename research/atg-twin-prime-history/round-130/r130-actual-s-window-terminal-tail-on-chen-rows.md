# The actual short \(S\)-window on the high-degree signed Chen remainder: a natural-scale terminal-tail bound

This is an unconditional positive bound on rare changes of the **same** R124/R128–129 physical signed rows, not an unweighted independence assertion. It uses no presumed value of the ordinary Collatz basin \(B\), no assumed twin supply, and no individually designated true terminal labels. It establishes a precise limitation of short-window observations in the fixed-degree high remainder. It does not infer a lower for actual twin pairs.

Throughout \(L=\log x,\ H_0=\log L,\ M=\Pi_2 x/L^2,\ H=L M\) with the R124 normalization, \(\delta=1/3650,\ v=.01\). In either orientation let \((m,y)=(n,n+2)\) or \((n+2,n)\), \(x/2\le n\le x-2\), and write \(y=m+\iota,\ \iota=\pm2\). Retain the actual R124 squarefree parent \(\mathcal D=\{P^-(m)>x^\delta,\mu^2(m)=1\}\), and for definiteness \(6\le\Omega(m)\le37\), which is the high-degree signed portion in the question. The partner weight is the genuine \(P(y)\) or \(A(y)\) of R124. Either requires \(P^-(y)>x^v\) on this slab. The original signed summands \(W'\) and \(W''\) are unchanged.

Let \(\mathcal L\) be the actual lower terminal primes as before, and
\[
 S(s)=B(s)\land\exists t\in\mathcal L,\ t\mid s+1,\qquad
 S_{\le Y}(s)=B(s)\land\exists t\in\mathcal L,\ t\le Y,\ t\mid s+1 .
\]
The truncated formula is a mathematical restriction to existing labels, not an assertion that these are all the labels. For a fixed finite window \(J_0\subset\mathbb Z\) form the physical bits \(S(m+j-1)\), \(j\in J_0\), and their truncated versions. The shifts \(j=0,\iota\) correspond to the two actual coordinates themselves. The following estimate holds uniformly in arbitrary selections of the original high-degree rows, including the actual pinned or closed subfamilies:
\[
 \sum_{\text{both orientations in selected rows}}
    |W^{(*)}(m,y)|\,\mathbf1_{\exists j\in J_0:\,
        S(m+j-1)\ne S_{\le Y}(m+j-1)}
 \ \ll_{J_0}\ H\left(\frac1{\log(2Y)}+
                         \frac{(1+H_0)^C}{L}\right),        \tag{1}
\]
where \(W^{(*)}=W'\) or \(W''\), \(Y\ge3\), and the fixed constant \(C\) is independent of \(Y\) and the selected rows. We only need \(Y=Y(x)\to\infty\) slowly, but the uniform upper suffices. For the two literal endpoint shifts alone the stronger upper \(O(H/L)\) holds for occurrence of **any** terminal divisor, without a cutoff \(Y\).

In particular the literal two-bit observation \((S(n-1),S(n+1))\) can be replaced by \((0,0)\) in every bounded functional of the two bits and the already known physical row data, with absolute error \(O(H/L)\) in the high-degree signed sum. For an arbitrary fixed finite window, replacing it by the small-label version costs \(o(H)\) when \(Y\to\infty\). This is at the natural rare-cohort signed scale, not an error relative to all \(x\) integers. The proof is elementary positive upper sieve; no new distribution of true prime pairs is used.

## 1. Uniform elementary sieve for the real affine forms

We record the only analytic upper used here. Take \(z=x^{\delta/100}\) and a square-sieve support length \(R_0=x^{\delta/10}\). In a variable integer interval of length \(U\gg x^\delta\), impose that each of a fixed list of at most four specified affine integer forms has no prime divisor \(\le z\). At primes \(\ell>5\), if an affine form is identically zero the sifted set is empty (the actual values in use exceed \(z\)); otherwise there are \(\nu_\ell\le4\) forbidden classes. Primes at most 5 can be omitted for an upper. The usual dimension-\(\le4\) elementary Selberg square gives an upper
\[
 \ll U\prod_{5<\ell\le z}(1-\nu_\ell/\ell)+O(R_0^6).
\]
For explicit justification as in R121's elementary square calculation, put \(g(\ell)=\nu_\ell/\ell\), omit primes with zero density, and \(h(\ell)=g(\ell)/(1-g(\ell))\). The optimal square's main multiplier is \(1/\sum_{d\le R_0}h(d)\) on squarefree support. Under the unrestricted \(h\)-product, expected \(\log d\) is \(\sum g(\ell)\log\ell\le(4+o(1))\log z\); Markov and \(\log R_0=10\log z\) keep a fixed positive fraction inside the cutoff. The crude coefficient upper \(|\lambda_d|\le d\) gives the stated rounding error. Here \(R_0^6=x^{.6\delta}\), negligible compared with \(U/L^k\) for fixed \(k\le4\).

For two forms with distinct roots at every odd prime away from one unit coefficient, if that coefficient is a prime, omitting its prime contributes only a bounded factor. If it is a product of factors \(>x^\delta\), it has no prime divisor in the sieve range. Thus the two-root upper is \(O(U/L^2)\). For four forms having four distinct roots away from the divisors of a nonzero integer determinant product \(D_x\) of size at most a fixed power of \(x\), the analogous upper is
\[
                 O\bigl(U(1+H_0)^C/L^4\bigr).
\]
Indeed each exceptional prime changes the Euler product by at most \(1+O(1/\ell)\); the sum of reciprocal exceptional primes is \(O(1+\log H_0)\). To see this, primes up to \(L\) give the Mertens bound, and the number of prime divisors \(>L\) of such \(D_x\) is \(O(L/\log L)\). This proves the uniform estimate. With only three distinct nonproportional forms the same proof gives \(O(U(1+H_0)^C/L^3)\). All applications below have strict interval-length slack for the rounding term.

We also use the usual elementary upper sieve for true lower twin labels,
\[
 \pi_{\mathcal L}(T)\ll T/\log^2 T,\qquad
 \sum_{\substack{t\in\mathcal L\\t>Y}}1/t\ll1/\log(2Y).       \tag{2}
\]
The second follows by partial summation; the first is the same classical two-root upper for \(t,t+2\), or the result already used in R128. No conjectural distribution of these labels is assumed.

## 2. Endpoint shifts: use exactly the genuine factors

First consider the event that the actual parent \(m\) has a terminal divisor \(t\). Because \(m\in\mathcal D\), \(t>x^\delta\). For each fixed degree \(k\in[6,37]\), expand as products \(m=t u r\), where \(r\) is any other actual prime factor, and \(u\) is the product of the remaining \(k-2\) factors. We may discard order and distinctness for this positive upper, and pay a fixed combinatorial factor. Fix \(t,u\); the remaining prime \(r>x^\delta\) is in an interval of length comparable to \(U=x/(tu)\gg x^\delta\) on admissible tuples. In addition to primality of \(r\), the actual partner \(tu r+\iota\) is rough at \(x^v\). All prime factors of \(tu\) exceed \(z\). The two forms \(r,\ tu r+\iota\) have distinct roots modulo every odd sieve prime. Therefore the actual row count for this \(t,u\) is \(\ll x/(tuL^2)\). Summing the true terminal \(t\) gives \(O(1/L)\) by (2). The independent \(k-2\) ordinary polynomial prime slots in \(u\) have bounded reciprocal mass by Mertens, since each is at least \(x^\delta\) and at most \(2x\). This proves \(O_{k,\delta}(x/L^3)\) for the event.

Now consider a terminal factor of the partner \(y\). If \(P(y)=1\) and \(y\in\mathcal L\), the physical other coordinate \(m\) cannot belong to our high-degree rough parent at all: \(y+2\) is prime, and \(y-2\) is divisible by 3 as \(y\equiv5\bmod6\). For the latter \(3<x^\delta\) once \(x\) is large. This is an exact exclusion, not an upper model.

If \(A(y)>0\), write \(y=tr\) when its genuine prime factor \(t\) is a terminal label. Both factors exceed \(x^v\). Fix \(t\); the actual other prime \(r\) is in an interval of length comparable to \(x/t\gg x^v\), and \(m=tr-\iota\) is rough above \(x^\delta\). The same elementary two-root upper bounds these actual rows by \(O(x/(tL^2))\). Sum the true terminal \(t>x^v\) using (2), to obtain \(O(x/L^3)\). The upper deliberately counts both label choices when both factors are terminal; this cannot undercount.

Thus the number of actual selected high-degree rows with any terminal divisor of either physical coordinate is \(O(x/L^3)\). On these bounded-degree squarefree parents \(|W'|,|W''|\le C_J L(P(y)+A(y))\le C_J L\). This follows by bounding each literal divisor-subset sum: there are at most \(2^{37}\) subsets and fixed numbers of eligible singleton, pair and triple marks, with fixed coefficient magnitudes at most 30 and slot log heights \(O(L)\). Multiplication gives the endpoint \(O(H/L)\) error claimed above. This proof did not require an assumed lower density or a distribution theorem conditional on a true twin label.

## 3. General fixed short offsets and the high-label tail

For a fixed \(j\ne0,\iota\), consider rows with \(t\mid m+j\) for a genuine terminal \(t>Y\). Both \(m,m+\iota\) have the stated roughness. For an upper we may discard all other parent and partner requirements in this section. Split into \(t\le x^{.9}\) and \(t>x^{.9}\). Write \(m+j=t b\); the positive integer \(b\) exists for all sufficiently large \(x\).

In the first range, fix the real \(t\). The free integer \(b\) ranges over an interval of length comparable to \(x/t\gg x^{.1}\). The two rough forms \(tb-j,tb-j+\iota\) have distinct roots modulo odd sieve primes other than possibly \(t\) itself. If a constant at that exceptional prime vanishes in the sieve range, the roughness is impossible; otherwise we omit its local test with bounded factor. The two-root upper is \(O(x/(t L^2))\). Summing the terminal \(t>Y\) by (2) gives
\[
                            O\bigl(x/(L^2\log(2Y))\bigr).
\]
Uniformly small \(t\)'s which exceed \(Y\) but lie below \(z\) have just been accounted for, not presumed to be units.

In the second range \(b\le2 x^{.1}\). Fix \(b\) instead. The variable now is the **genuine** terminal prime \(t\), so both \(t\) and \(t+2\) are true primes \(>z\), whereas \(bt-j\) and \(bt-j+\iota\) are rough. This is a positive upper for the four literal affine forms
\[
                 t,\quad t+2,\quad bt-j,\quad bt-j+\iota .
\]
Because \(j\ne0,\iota\), their roots over the rationals are distinct except possibly when \(j+2b=0\) or \(j-\iota+2b=0\). These latter collisions occur at only finitely many positive integers \(b\) (depending on \(j,\iota\)); they leave at least three distinct roots. On all other \(b\), outside the prime divisors of the nonzero integer
\[
           2b\,j(j-\iota)(j+2b)(j-\iota+2b),
\]
the four roots are distinct. This determinant quantity has absolute size bounded by a fixed power of \(x\). The four-root estimate from §1 applies on the interval of length comparable to \(x/b\gg x^{.9}\), giving
\[
       O\bigl(x(1+H_0)^C/(b L^4)\bigr).
\]
At each of the finitely many rational-root collision values of \(b\), the three-root estimate instead gives \(O_j(x(1+H_0)^C/L^3)\). Summing the generic \(b\le2x^{.1}\) costs \(O(L)\), giving the same total upper. This switch retains both true primes of the tested terminal; it is not an assumption that the large divisors of general nearby integers behave independently.

For the two endpoint offsets omitted in this section, §2 gives a stronger bound on the actual high-degree signed rows. Combining all fixed window offsets and multiplying by the literal degree-bounded \(C_J L\) proves (1). If either \(S\)-bit differs from its restriction to small true labels, the corresponding number necessarily has a terminal divisor exceeding \(Y\). Thus no assumption about the unknown eventual \(B\)-factor has entered (1); the bound covers complete arbitrary dependence on \(B\).

## 4. Scope for the common signed comparison

In a mixed or pinned statistic one may multiply \(W^{(*)}(m,y)\) by any bounded function of the short-window \(S\)-bits and of the original physical row data. Changing every bit to \(S_{\le Y}\) changes its signed sum by at most twice the bound (1). On the two literal endpoints, setting both bits to zero gives the stronger \(O(H/L)\) absolute change. These are uniform positive error bounds before any signed cancellation of the original coefficient.

For example take \(Y=H_0=\log\log x\). The remaining low-label divisibility part depends on residues modulo the product of those actual labels \(Q_Y\), with
\(\log Q_Y\ll Y/\log Y\) by (2) and partial summation, so \(Q_Y=L^{o(1)}\). This does **not** show that the actual \(B(m+j-1)\) are periodic or decorrelated from the true rare cohort. If ordinary Collatz is true, the truncated label mask is indeed a residue observable; without that hypothesis the eventual factor is still present, and the earlier unweighted fingerprint decorrelation is not a relative estimate on these rows.

The result explains exactly one place where the joint-theory route fails to create a new positive signed contribution: unseen high terminal labels in a fixed nearby window have too little **actual arithmetic mass** on the high-degree false-parent comparison. It does not price the signed correlation of the surviving small-label / genuine \(B\) patterns. Nor does it remove a true twin atom from the target, because the particular endpoint argument was for the specified high-degree rough parents. A genuinely nonlocal observation or an independent positive lower on the required true rows would still be needed. There is no extra \(4.094\) response capacity to spend: (1) is an absolute upper for the selected changed row mass, not a favorable contribution that can be added to the existing ledger. Neither conjecture is proved. This is a paper sieve argument, not a new Lean verification.
