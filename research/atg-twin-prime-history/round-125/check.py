"""Reproduce the R125 finite checks with Python 3.11+ and assertions enabled."""

from itertools import product


def step(x):
    return (3*x+1)//2 if x % 2 else x//2


def affine(a, b, k):
    # T(x) on the entire progression a*u+b, with u still free.
    for _ in range(k):
        assert a % 2 == 0
        a, b = (3*a//2, (3*b+1)//2) if b % 2 else (a//2, b//2)
    return a, b


def grid():
    for code, k, a in [('00', 10, 537), ('10', 10, 535), ('01', 11, 315),
                       ('11', 12, 345), ('11', 12, 3649)]:
        rows = [(affine(1 << k, a+i, k),
                 affine(6 << k, 6*(a+i)+1, k+1)) for i in [0, 2]]
        assert ''.join(str(int(x != y)) for x, y in rows) == code
        assert len({x for xy in rows for x in xy}) == 2
        if a == 3649:
            assert rows == [((243, 217), (729, 650))]*2
        print(code, k, a, rows)


def hits(x, t, raw):
    for _ in range(t):
        if x == 1:
            return True
        x = 3*x+1 if raw and x % 2 else step(x)
    return x == 1


def fusion(d):
    # Emit root parities in the original order, then invert the word modulo 2^m.
    bits = []
    while d:
        if d % 2 == 0:
            bits.append((0, 0))
            d //= 2
        else:
            bits.append((0, 1))
            b = (3*d+1)//2
            while b % 2 == 0:
                bits.append((0, 0))
                b //= 2
            bits.append((1, 0))
            d = (b-1)//2
    bits.append((0, 0))
    m = len(bits)
    h = sum(p for p, _ in bits)
    assert h == sum(q for _, q in bits)
    assert all(p*r+q*s == 0 for (p, q), (r, s) in zip(bits, bits[1:]))
    residue = 0
    for size, (p, _) in enumerate(reversed(bits), 1):
        modulus = 1 << size
        residue = ((2*residue-p)*pow(3**p, -1, modulus)) % modulus
    return residue, m, h


def clock_tests():
    arms = 0
    for d in range(257):
        r, m, h = fusion(d)
        a, c = affine(1 << m, r, m)
        assert a == 3**h and (a, c) == affine(1 << m, r+d, m)
        j = max(20, c.bit_length()+2)
        while (2**j-c) % a:
            j += 1
        v = (2**j-c)//a
        u = r+(v << m)
        for gap, k in product((0, d), range(1, 7)):
            z = (u+gap) << k
            assert z > 2**k
            for raw in (False, True):
                assert hits(z, k+m+j+h*raw, raw)
            for i in range(k):
                slope, offset = affine(3 << (m+k), 3*((r+gap) << k)+(1 << i), m+k)
                factor, rem = divmod(slope, a)
                assert rem == 0 and factor >= 3 and offset != factor*c
                for raw in (False, True):
                    assert not hits(3*z+(1 << i), k+m+j+h*raw, raw)
                arms += 1
    print('clock differences 0..256, k=1..6, two clocks, alternatives per clock', arms)


def meeting_time(x, y, cap):
    # Separate clocks. First common budget equals min over meetings of max(i,j).
    left, right = {x}, {y}
    if x == y:
        return 0
    for t in range(1, cap+1):
        x, y = step(x), step(y)
        if x == y or x in right or y in left:
            return t
        left.add(x)
        right.add(y)
    return cap+1


def pair_counts():
    size = 2**15
    deadlines = [12, 16, 24, 32, 64, 128, 256, 512]
    counts = [[0, 0, 0] for _ in deadlines]
    for u in range(size, 2*size):
        m = 4096*u+3649
        a, b = [meeting_time(x, 6*x+1, deadlines[-1]) for x in (m, m+2)]
        for t, cells in zip(deadlines, counts):
            cells[0] += a > t
            cells[1] += b > t
            cells[2] += min(a, b) > t
    print('u in [32768,65536), deadline, first, second, both, product/N (comparison only)')
    for t, (x, y, z) in zip(deadlines, counts):
        print(t, x, y, z, f'{x*y/size:.3f}')


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('checks require assertions')
    grid()
    clock_tests()
    pair_counts()
