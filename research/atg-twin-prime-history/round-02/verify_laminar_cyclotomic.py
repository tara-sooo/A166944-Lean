"""Small exact algebra checks on explicitly supplied genuine prime trees."""
import sympy as sp
from sympy.matrices.normalforms import smith_normal_form


def main():
    z = sp.symbols("Z")
    a = sp.Matrix([[11, 1, 0], [0, 5, 1], [-2, 2, 5]])
    ident = sp.eye(3)
    assert a.det() == 251 and a[1:3, 1:3].det() == 23
    assert sp.expand(a.charpoly(z).as_expr() - (z-11)*((z-5)**2-2)) == 2
    def smith_abs(m):
        return [abs(int(x)) for x in smith_normal_form(m, domain=sp.ZZ).diagonal()]
    assert smith_abs(a-11*ident) == [1, 1, 2]
    assert smith_abs((a-5*ident)**2-2*ident) == [1, 2, 2]
    c7 = sum(z**k for k in range(7))
    c13 = sum(z**k for k in range(13))
    p5, p11 = c7-2, c13-2
    p23 = p5**2-2
    p251 = sp.expand(p11*p23-2)
    assert (p251.subs(z, 0), p251.subs(z, 1), sp.degree(p251, z)) == (-1, 251, 24)
    assert sp.Poly(p251-c13*c7**2, z, modulus=2).is_zero
    assert abs(sp.resultant(p23, p251, z)) == 2**12
    assert abs(sp.resultant(p11, p251, z)) == 2**12
    p37 = p5*c7+2
    p853 = p23*p37+2
    assert (p37.subs(z, 1), p853.subs(z, 1)) == (37, 853)
    quarter = sp.cyclotomic_poly(28, z)
    for f, exp in ((p853, 12), (c7**4, 24), (c13, 0)):
        norm = int(abs(sp.resultant(quarter, f, z)))
        assert norm and (norm & -norm).bit_length()-1 == exp
    print("251: Smith and both whole resultants; 853: quarter-root norm exponents 12 and 24. PASS")


if __name__ == "__main__":
    main()
