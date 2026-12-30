# Broad profile capacity excludes the fixed five-packet hybrid at total amplitude eleven

This is an actual positive-capacity test of the five compensating directions in R129 arithmetic's closure-patch-five-profile-hybrid.md. It is not a new linear-programming model of every outside shape, and it neither assumes nor concludes twin infinitude. The question here is stronger than excluding tiny prescribed boxes: even the whole broad, genuine degree-five sector with the relevant discrete signature cannot carry the needed packet amplitude. We use the unchanged R124 coefficients and the genuine R123 positive shifted upper \(4.094\) for \(P+A\).

## 1. The amplitude demand uses only two exact correction equations

Write \(c_i\ge0\) for the normalized amplitudes of the five proposed compensating packet types, in units of \(H\) of their genuine \(L A(y)\) mass with the parent orientation specified. The R129 hybrid used the total \(\sum_i c_i=11\). For the actual original \(Z_A/L,Y_A/L\) coefficients in those types the rows are exactly
\[
 \begin{array}{c|rrrrr}
 i&1&2&3&4&5\\\hline
 Z_A/L&2&1&-2&4&-7\\
 Y_A/L&0&0&7.5&-19.5&20 .
 \end{array}
\]
The genuine added closed rows of the R129 construction have changes \(D_Z,D_Y\) satisfying \(|D_Z|<1.75,\ |D_Y|<3.56\). To restore the original correction sums one must have
\[
 Z_{\rm packet}=-D_Z,\qquad Y_{\rm packet}=-D_Y .
\]
No first-row raw \(B\) constraint or \(X\)-cancellation equation is needed for the following inequality. If \(T_0=\sum_i c_i\), nonnegativity gives
\[
 \begin{aligned}
 -D_Z
 &=2c_1+c_2-2c_3+4c_4-7c_5\\
 &\ge T_0-3c_3+3c_4-8c_5 .
 \end{aligned}
\]
Thus \(3c_3+8c_5\ge T_0-1.75+3c_4\). Applying the exact other row,
\[
 -D_Y=2.5(3c_3+8c_5)-19.5c_4
          \ge 2.5(T_0-1.75)-12c_4.
\]
At \(T_0=11\) this forces
\[
                 c_4\ge\frac{23.125-3.56}{12}
                     =1.6304166\ldots .                    \tag{1}
\]
It holds even if the raw coefficients in the packet profiles are allowed to vary over arbitrary intervals, provided these two discrete signature rows and total are kept. Thus no fragile perturbation of a narrow-box inverse matrix is needed for this demand.

## 2. Whole genuine profile region of packet four

Packet four is a squarefree parent of degree five, its least prime exponent strictly above .08, with genuine semiprime partner \(A\), and exact discrete signature
\[
                     Z_A/L=4,\quad Y_A/L=-19.5,\quad X_A/L=120 .
                                                               \tag{2}
\]
Enlarge the proposed compensating packet to **all actual shifted rows with this degree, least-prime condition and signature**, both physical orientations permitted. We do not impose any narrow interval on the partner, any accuracy of the \(B\)-coefficient, or any of the additional geometry of the original example.

Let \(a\le b\le c\le d\le e\) denote the five true prime log ratios in units of \(L\), and \(\sigma=\log m/L=1+O(1/L)\). Work first on actual \(\sigma>.99\). Call a triple short if its sum is \(\le .48\). Any two short triples intersect in two slots: if their union were all five, \(\sigma\le .96\) would be necessary. Thus their complementary two-element sets intersect pairwise. There are at most four short triples; if there are four, the complementary edges form a star, and by the coordinate order the triples are exactly the four triples on the first four slots. These are the same elementary incidence facts as in R124 transfer.md.

At degree five a triple test has \(V_T\) either 0 or 1, since of the two complementary singleton extensions at most one can enter the short cutoff. Its positive weight in \(X_A/L\) is at most 30, with 30 attained only in the lower range of the triple correction. (There is no omission of a triple due to the tiny-pin table when the least prime exceeds .08.) Thus \(X_A/L=120\) forces exactly the four triples described above, each of weight 30 and \(V_T=1\). In particular every triple of the first four factors sums to \(\le .46\). With \(h=a+b+c+d\),
\[
               h>.48,\qquad 3h\le4(.46),\qquad d\le .46-2(.08)=.30 .
                                                               \tag{3}
\]
The strict first inequality follows because the remaining fourth small prime could otherwise extend its tagged triple into the .48 cutoff, making its \(V_T=0\). Since \(e=\sigma-h>.376\) for sufficiently large \(x\), it is ineligible for the singleton marks (the criterion is \(e\le1/3\) in exponent units). Every one of the first four primes is eligible.

For each small singleton, the allowed other small subsets include the zero term, all three singletons and all three pairs, but not all three other small slots by \(h>.48\). Their alternating sum is \(1-3+3=1\). The large singleton \(e\) can additionally enter only when its sum with that selected small prime is \(\le.48\); a subset with the large prime and another small one is too large (because \(e+2(.08)>.48\)). Thus \(Z_A/L=4\) forces every pair joining \(e\) and a small slot to be long, strictly above .48.

All six pairs of the first four coordinates are lower-range eligible: their sum is at most \(h-2(.08)\le4(.46)/3-.16<.46\). Their two complementary small singleton extensions both enter since the corresponding triples are \(\le.46\); their joint extension is excluded by \(h>.48\). No large-slot extension enters. Hence each of their \(V_Q=-1\). The large-slot pairs are not selected. If \(f\) is the number of small pairs with sum \(\le.20\), then \(Y_A/L=-24+1.5 f\). The last exact signature in (2) forces \(f=3\).

These three edges on the four small slots have no disjoint pair, because \(h>.48>.40\). They cannot form a star: the common endpoint \(a_0>.08\) would give \(h\le .60-2a_0<.44\). Thus they form a triangle, necessarily on the first three slots by ordering. Consequently
\[
 b+c\le .20,\qquad a+b+c\le .30,\qquad a\le .10.
\]
The fourth small slot satisfies \(d>.18\) (since \(h>.48\)) and, from the short triple \(b+c+d\), \(d\le .46-b-c\). For given \(a,b,c\) its interval length is therefore at most \(a-.02\le .08\). Also \(h\le.46+a\le.56\), so \(e\ge.44+o(1)\).

These inequalities hold for the actual coordinate signature; replacing \(\sigma\) by 1 in the ensuing upper volume is justified by arbitrarily small external enlargements of the fixed coordinate cutoffs, followed by a limit. All the relevant subset thresholds have fixed linear boundaries of zero projected measure.

## 3. Explicit broad positive-capacity upper

For the ordinary bare prime-product simplex use the four free coordinates \(a,b,c,d\). Put \(u_1=a-.08,u_2=b-.08,u_3=c-.08\). The ordered \(u_i\) are nonnegative and \(u_2+u_3\le.04\). Their projected volume equals \((.04)^3/24\): with \(u_3=s\), integrate \(0\le u_2\le\min(s,.04-s)\) and \(0\le u_1\le u_2\). The remaining \(d\)-length is at most .08. In the limiting simplex the denominator satisfies
\[
                   a b c d e\ge .08^3(.18)(.44).
\]
Thus the full **broad** ordinary integral for (2) is at most
\[
 I_4\le\frac{(.04)^3(.08)}{24(.08)^3(.18)(.44)}
          =.0052609427609\ldots .
\]
This is an upper even after discarding other restrictions from the original packet, including the narrow partner interval. The actual R123 positive shifted-product estimate with multiplier 4.094 for \(P+A\) applies to the nonnegative weight on this degree-five sector; all prime slots have fixed positive lower exponent and the finitely many subset cuts are the ordinary allowed product geometry. It bounds the genuine \(L A(y)\)-mass by \(4.094H I_4\) in one orientation. We generously allow both orientations. Hence
\[
                        c_4\le 2(4.094) I_4+o(1)
                              <.043077+o(1).                \tag{4}
\]
The full real positive profile capacity is therefore hundreds of times smaller than the center-normalized hybrid mass and already far below (1). This argument does not suppose the actual shifted rows attain the upper.

Even without the pair-triangle refinement, using only (3) would give
\[
 I_4\le
 \frac{(4(.46)/3-.32)^4-(.48-.32)^4}
      {(4!)^2(.08)^3(.24)(.52)}
 <.183353.
\]
Here the small-four product bound follows by moving all excess over .08 into one slot, and \((h-.24)(1-h)\) increases over this interval. It gives \(2(4.094)I_4<1.50130\), already less than (1). The sharper bound (4) shows the small-pair signature provides substantial additional geometric restriction.

## 4. What is ruled out, quantitatively

The specified five-direction compensation system with total normalized amplitude 11 cannot satisfy these actual positive capacity bounds even if every packet is widened from its tiny box and its \(B\)-coordinate is allowed to vary, so long as the degree/least-prime/discrete signature conditions retained in (2) and the two \(Z,Y\) signature rows are kept. It fails at packet four before using the raw residual equation or signed \(X\)-equation. This is much stronger than the narrow-box capacity failure alone.

More generally the same calculation forces
\[
 T_0\le1.75+(3.56+12(.043077))/2.5+o(1)<3.381+o(1).
\]
If the actual closure increment uses \(D_Y\ge0\), the upper can be tightened to \(1.75+12(.043077)/2.5+o(1)<1.957+o(1)\). These are necessary conditions for the same two correction rows with the stated capacity. They do not establish that a different, smaller total amplitude is feasible, nor that it is infeasible. Additional profiles, changed signature directions, or the actual cofactor distribution could compensate differently. The requested whole signed upper in R124 is not derived from excluding this particular constrained cone.

The accompanying script checks the rational inequalities and the finite incidence facts; it does not construct any simultaneous prime products, prove a profile lower, or constitute Lean formalization. The analytic bound uses the genuine R123 positive shifted estimate on this broad region. All distinct profile packets are kept separate from the true negative closure credit; no unavailable capacity is silently assigned to new rows.
