# Real prime cubes, split factors, and a cheap shared quadratic observation

These are counting results on actual primes in a dyadic interval. No prime-pair lower bound is obtained. Write L=log X, H=log L; a "center" v has neighbors v-1 and v+1. All fixed powers in this note can be replaced by nearby constants with the displayed strict inequalities.

## 1. A genuine nonlinear same-input measurement of factor splitting

Suppose k distinct centers v in an interval of length X^delta subset [X,2X] have v-1 prime, v+1 squarefree, and all prime factors of each neighbor exceed X^eta, where 0<delta<eta. Distinct centers are multiples of 6. Consequently every prime factor appearing at any one neighbor occurs at no other neighbor: a common factor would divide a nonzero difference of size at most X^delta+2. The k centers can be a whole cube, not necessarily distinct origins chosen for different places.

For an integer diagonal matrix A with these k neighbors as entries, take t>0 fixed and lambda=t/L. At a genuine private place q its positive soft Smith loss is

    log[k/(k-1+q^(-lambda))].

Let G_minus, G_plus denote the sums of these losses at all places for the minus and plus matrices. Each prime factor with log(q)/L=theta contributes (1-exp(-t theta))/k+O_t(1/k^2). There are O_eta(k) of them. It follows that

    G_minus=1-exp(-t)+O_{eta,t}(1/k+1/L).

A false squarefree Chen neighbor v+1 with exactly two factors r,s contributes to G_plus minus its corresponding minus-site value

    [ (1-exp(-t log(r)/L))(1-exp(-t log(s)/L)) + O_t(1/k+1/L) ] / k.

This is bounded below by a positive constant divided by k on any fixed polynomially rough cohort. Splitting either factor further into distinct factors cannot decrease the soft sum, since (1-u)+(1-v)-(1-uv)=(1-u)(1-v)>=0 for u,v in [0,1]. In contrast the linear first derivative at t=0 only sees log(v+1)-log(v-1)=O(1/X). Thus the nonlinear finite-place statistic detects factor splitting on the same physical points. This is not an upper bound or contradiction: the usual rational matrix quotient introduces pole terms with e^t-1 rather than 1-e^(-t).

## 2. The positive split excess and all the real affine relations occur unconditionally

There are >> X/L^2 actual primes p in [X,2X] such that p+2 is squarefree, every prime factor of p+2 exceeds X^.145, and p+2 has a factor s in [X^.150,X^.155]. In particular p+2 is composite, with between two and six prime factors. Indeed the residual cofactor is <=3X^.850 and cannot have six factors each >X^.145.

For the lower bound sum over primes s in the indicated band. In primes p=-2 mod s sift p+2 by the odd primes below z=X^.145, using the ordinary lower linear sieve at level D=X^.33. The local density is 1/(ell-1), and all ell in this presieve differ from s. Its product is of order 1/L, and the lower linear sieve has positive constant because log D/log z>2. The main terms for the original prime weights have scale X/(s-1); summing over s gives >>X/L, since the reciprocals in this fixed power band have a positive limit. The Rosser lower weights are bounded by one; the progression remainders summed in absolute value cost O_A(X/L^A) by Bombieri--Vinogradov since sD<=X^.485, and each modulus has O(1) representations as sd (its possible s divide it and exceed X^.150). Removing prime weights costs one factor L. Multiple choices of s overcount by O(1). Removing p+2 divisible by the square of any prime >z costs O(X/z+sqrt X) physical integers. In particular this proof does not presume that the exactly-two alternative alone has positive mass.

These actual centers p+1 are all in 6Z for X large. For 0<delta<.145, find a length D0=X^delta interval in which the center density is >>1/L^2. Embed the interval in a cyclic group of size N between 5dD0 and 10dD0, and put rho>>1/(dL^2). Repeated Cauchy--Schwarz gives at least N^(d+1)rho^(2^d) additive cubes. The cubes with some distinct index-set pair within distance G=X^delta', including coincidence, number at most 3^d(2G+1)N^d: fix the nonzero {-1,0,1} difference of directions and all but one of the corresponding variables. Let 0<delta'<delta and choose k=2^d of order cL/H with 2c<delta-delta'. Then the bad bound is smaller than the cube supply. The actual lifts are correct since every direction can be taken with absolute value <=D0 and N>4dD0. We obtain a true separated Hilbert cube with all k named shifted neighbors. It has all exact affine identities of such a cube and all the resulting high alternating log-difference bounds, with a uniformly positive nonlinear excess from section 1 even without a no-twins assumption.

The first true least movements can also be made mutually separated. Take delta+zeta<.145. If two distinct centers v,v+a within distance D0 have least factors r,r' and either |r-r'|<=X^zeta or their first landing distance is <=X^zeta, then r' lies within O(X^zeta) possibilities for each a,r and r' is comparable to r. Indeed a=O(X^delta), r,r'>X^.145 and the signed shift corrections in d(r)=r-e(r) are bounded. Equal factors are impossible across distinct centers. For each pair, v+1 is 0 mod r and v+a+1 is 0 mod r', giving O(X/(rr')+1) roots. The total number of affected roots is O(X^(1+delta+zeta-.145)+X^(.5+delta+zeta))=o(X/L^2), using r<=sqrt(3X). One may delete them before selecting the cube.

Consequently a universal assertion that nearby *genuine prime* minus-neighbors, affine cube relations, common real high-order small differences, polynomially large private factors, and separated first landings force the soft excess to vanish is false. An argument using the upper bound of **exactly two** plus-factors is not refuted by this 2-to-6 control. The stronger actual Chen cohort in [Green--Tao, Theorem 6.1 and footnote 3](https://www.numdam.org/article/JTNB_2006__18_1_147_0.pdf#page=19) has cutoff 3/11; replacing that numeric exponent by .145 is a genuine difference between the control and the Chen input.

## 3. One genuine small prime and a whole cube: no Dirichlet GRH needed for the reselection

On any polynomially rough false Chen cohort p+2=rt with r,t prime, r<t, r>=X^eta, p=rt-2 prime, suppose the population is >>X/L^2 (for example as supplied under finite twins). Choose U=L^8 and the ordinary primes ell in [U,2U], optionally congruent to 1 mod 4. Their number R is >>U/log U. For all but o(X/L^2) of those roots the three Legendre signs (r/ell),(t/ell),(p/ell), as ell varies, have each of their eight joint patterns with frequency 1/8+O(1/L). This is on the same physical r,t,p and uses ordinary PNT only for the number of observer primes.

Proof: for each nonzero (a,b,c) in {0,1}^3 use the polynomial F(r,t)=r^a t^b(rt-2)^c. When r,t are units modulo ell set u=rt. The complete character sum of F in two variables on units factors as

    sum_{r unit} (r/ell)^(a-b) * sum_{u unit} (u/ell)^b ((u-2)/ell)^c,

with the convention that exponent zero is the constant 1. When a=b the second sum is O(1) unless b=c=0 (which would force all exponents zero); if b=c=1 use the elementary quadratic sum over u(u-2), equal to -1 on the full field. The omitted zero-variable rows and columns cost O(ell). Thus the complete normalized mean is O(1/ell). For two distinct observer primes the cross mean is O(1/(ell ell')) by CRT.

Group r in dyadic boxes: r in [V,2V] and t in an interval of length O(X/V) containing all t at the desired product size. There are O(L) boxes of O(X) area and both side lengths >>X^eta (use the genuine smaller factor as r). Discard the primality conditions when majorizing the nonnegative square. The per-box average of |sum_ell (F(r,t)/ell)/R|^2 is O(1/R+1/U^2+U^2/X^eta): tile by complete periods ell ell' in each side, bounding the boundary trivially. Taking the threshold 1/L gives at most O(XL^3(1/R+1/U^2+U^2/X^eta))=o(X/L^2) physical roots. The seven nonempty monomials and finite Fourier inversion on the sign cube prove the claim. The genuine roots have no zero observer signs. The same proof works on any chosen subpopulation of the stipulated order, without asserting a false natural-density transfer to thin prime pairs.

Consequently for any one prescribed triple of signs there is ONE actual observer prime ell of size (log X)^8 simultaneously realizing those signs on >>X/L^2 such roots. A separated growing Hilbert cube can be chosen *within these roots*. If desired all centers can also be put into one residue class mod the common ell at an additional factor O(L^8) in density; then choose a proportionately smaller fixed c in k of order cL/H. For example all three factors can be required nonresidues at the same ell, so every actual prime lower neighbor is a nonresidue and every product upper neighbor is a residue. This statement first selects the observer and then the cube: it does not prescribe all 3k independent signs on a pre-existing cube, or distinguish two nonresidues from two residues by observing the product residue alone.

## 4. A fixed three-field joint norm moment as an exact positive target

Choose independent fixed primitive quadratic characters chi_1,chi_2 (e.g. the primitive characters of discriminants -4 and 5) and their induced primitive product chi_3. Work on n coprime to the three conductors. Put a_j(n)=sum_{d|n}chi_j(d), the coefficient of zeta(s)L(s,chi_j); equivalently this is the count of integral ideals of norm n in the corresponding quadratic field. For squarefree n, a_j(n) equals 2^Omega(n) if all its prime factors split at j and zero otherwise. Define w(n) to be the number of positive signs among chi_1(n),chi_2(n),chi_3(n). Then w=1 or 3, an explicitly known fixed-period weight.

On the squarefree Chen domain Omega(n)<=2, with n>1, one has the POINTWISE identity

    1_(n is prime) = sum_{j=1,2,3} [a_j(n)(4-a_j(n))/4] / w(n).

For n prime exactly w(n) summands are 1; for squarefree n with two factors every summand is zero, whether the factors are split or not. More generally for known Omega(n)<=M replace the bracket by the unique interpolation polynomial of degree M with value 1 at 2 and 0 at 0 and 2^2,...,2^M. For a fixed roughness threshold n with every prime factor >X^eta automatically has such a fixed M; the squareful exceptions of size O(X^(1-eta)+sqrt X) can either be dropped or explicitly excluded. This removes the need to guess an individual splitting field for each prime n, or assume independent Frobenius laws at neighboring true primes.

This is a concrete *correlation target*, not a proven positive population. For example the first two individual ideal-count Dirichlet series are zeta(s)L(s,chi) and

    sum_n a_chi(n)^2/n^s = zeta(s)^2 L(s,chi)^2/zeta(2s)
                              * product_{ell|cond chi} (1+ell^(-s))^(-1).

The local identity follows by checking split coefficients (e+1)^2, inert coefficients 1 for even exponents only, and ramified coefficient 1. Knowing these one-variable Euler products, even with Dirichlet GRH, does not evaluate the needed difference of first and second *shifted*, same-rough-cohort moments against genuine primes p=n-2. [Assing--Blomer--Li](https://doi.org/10.1016/j.aim.2021.108076) includes unconditional unmasked shifted-prime divisor sums for sums of two squares, not this polynomially rough two-moment inequality. [Van Rijn, November 2026](https://hexagonmath.org/2611.00672v1) treats numerical-value semigroup indicators under additional analytic inputs; it explicitly distinguishes them from multiplicities of ideals. No theorem about these different targets has been silently substituted. Nonlinear splitting, a true common small place, and the exact fixed-field test still do not establish any twin pair at a new scale.

**In the actual six-lattice problem only one fixed field is necessary (research lead's simplification).** Here n=v+1 is always 1 mod 3. For the Eisenstein field, chi=chi_{-3}, every prime n in this residue class splits, so a(n)=2 in every true case, with no misses. The simply normalized polynomial a(n)(4-a(n))/4 is exactly the prime indicator on this entire squarefree Chen cohort. The three-field construction above is relevant only if no favorable fixed residue class has already been selected. In the cube setting the unconditional composite control in section 2 should not be substituted for the genuine Chen bound Omega<=2.
