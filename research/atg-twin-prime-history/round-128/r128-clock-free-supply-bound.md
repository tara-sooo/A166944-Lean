# Consequence of the clock-free code: a precise supply condition, not a finite-oracle equivalence

This brief supplement uses the exact formula \(\Psi(n)\) of R128 clock-free-terminal-divisibility-reduct.md §2, with standard eventual \(B\) and direct terminal-divisibility reduct \(V\). It adds no external input.

A necessary condition for every \(\Psi(n)\) witness is a labeled first modulus \(a>n\). All positive powers of two actually belong to \(B\), without any Collatz conjecture. Therefore on the standard naturals the following are equivalent:
\[
\begin{split}
&\mathcal L\text{ is infinite};\\
&\{n:\Psi(n)\}\text{ is unbounded};\\
&\Psi(2^j)\text{ holds for every }j\ge0;\\
&\Psi(n)\text{ agrees with }B(n)\text{ for every positive }n .
\end{split}
\]
The reverse implications follow already from the first-modulus condition and the unbounded true powers of two; the forward implications use the direct CRT coding proof. Consequently the conjunction of ordinary Collatz and twin infinitude is equivalent to the single clock-free first-order sentence
\[
                      \forall n>0\ \Psi(n)
\]
in the actual \(+,V\)-structure. This is a semantic equivalence, not a proof of that sentence or an ability to compute its truth uniformly.

The finite-witness obstruction is quantitative. Under the shortcut map the deterministic first arrival time of \(2^j\) at 1 is exactly \(j\), by its repeated halvings. Any witness to \(\Psi(2^j)\) needs a label interval with at least \(j+1\) labels, each greater than \(2^j\). A construction restricting its labels to \(t\le Y\) must therefore have
\[
            \#\bigl(\mathcal L\cap(2^j,Y]\bigr)\ge j+1 .
\]
This is a necessary condition for that witness scheme even on these already terminating starts. It is not supplied by a statement of infinitude alone. In the finite-palette alternative no \(Y\) can work on powers greater than the largest label. For an arbitrary abstract infinite palette of pairwise coprime moduli, one can leave arbitrarily large gaps between successive labels, so infinitude alone likewise supplies no prescribed uniform witness-height estimate. No such gaps are asserted for the actual terminal prime set.

There is also a distinct limitation concerning local-place access. Name **every existing terminal label separately** by its unary predicate \(D_t(n)=[t\mid n]\), with fixed numeral \(t\), even if there are infinitely many labels. In this expansion of addition every individual first-order formula uses only finitely many of these predicates. Each is a fixed congruence, hence that formula is Presburger-definable. Thus even this full family of individually named places cannot define the variable-place relation \(V(n,t)\) on the same standard domain if labels are infinite (the common fiber-period obstruction of R128), nor a nonconstant eventual \(B\) (its aperiodicity obstruction). The variable relation \(V(n,t)\), accessible uniformly with a logical variable for its label, is essential in the CRT witness construction. This statement concerns each formula, not a uniform effective enumeration of an unknown infinite collection of relation symbols.

These are all statements about the already defined standard arithmetic structures. They do not assert that a global analytic adelic inequality reduces to first-order local tests, and do not rule out other higher-order methods. In particular the shared CRT coding mechanism cannot convert the known finite repair identities into the missing true shift-2 signed mass without a new arithmetic argument.
