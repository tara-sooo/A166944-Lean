"""Finite checks for the two actual waits. Python 3.10+, standard library."""
from collections import Counter
from math import gcd, isqrt


def primes_to(n):
    sieve = bytearray([1]) * (n+1)
    sieve[0:2] = bytes(2)
    for p in range(2, isqrt(n)+1):
        if sieve[p]:
            sieve[p*p::p] = bytes((n-p*p)//p+1)
    return [p for p in range(2, n+1) if sieve[p]]


def crt_residue(primes, active):
    v, mod = 3, 4
    for p in primes:
        a = 2 if p in active else 1
        v += mod * (((a-v) * pow(mod, -1, p)) % p)
        mod *= p
    return v, mod


def tick_at(x, h, primes):
    """Literal canonical temporal/spatial gcd, with a separately audited factor bound."""
    clock = h-x//2+1
    sign = 1 if clock % 2 == 0 else -1
    d = gcd(x+sign, clock if sign == 1 else clock-2)
    if d == 1:
        return None
    for p in primes:
        if d % p == 0:
            return p, sign
    raise AssertionError("factor table insufficient for an actual winner")


def next_by_ticks(x, h, primes, limit):
    for w in range(1, limit+1):
        event = tick_at(x, h+w-1, primes)
        if event:
            return w, *event
    return None


def collision_identities():
    pr = primes_to(2000)
    counts = Counter()
    for p in (61, 181, 241, 421):
        for q in pr:
            if q <= 7 or q == p or q > 500:
                continue
            for j in range(1, 15):
                for k in (0, 1):
                    for sign, affine in ((1, 1), (-1, 3)):
                        rmod = (p-1-sign) % q
                        test = (2*(rmod+1+k*p)+2*j+(1 if sign==1 else -5)) % q
                        candidate = ((2+2*k)*p+2*j-affine) % q
                        assert test == candidate
                        counts["identities"] += 1
                        counts["positive_collisions"] += test == 0
    print("post-landing clock and spatial restrictions", dict(sorted(counts.items())))


def actual_witnesses():
    Z, W = 401, 12
    J = (61, 181, 241)
    small = primes_to(Z)[1:]
    v0, mod = crt_residue(small, J)
    prime_table = primes_to(200_000)
    counts = Counter()
    example = None
    for r in prime_table:
        if r <= Z or r > 40_000 or not any((r+1) % p == 0 for p in J):
            continue
        if any((r*v0-2) % q == 0 for q in small):
            continue
        bound = 4*r
        tests = [q for q in prime_table if Z < q <= bound]
        # Record the prescribed residue and screen the actual old forms, without
        # asserting primality of the very large long factor.
        for n in range(1, 120):
            v = v0+n*mod
            if any(v % q == 0 or (r*v-2) % q == 0 for q in tests):
                continue
            A = r*v-1
            assert A % 6 == 0 and v % 12 == 7
            birth = next_by_ticks(A, 3, prime_table, (3*r-7)//2)
            assert birth == ((3*r-7)//2, r, 1)
            X = A-r+1
            e = next_by_ticks(X, r, prime_table, 2*max(J))
            assert e is not None
            w, p, sign = e
            counts["literal_births"] += 1
            if p not in J:
                assert p > Z
                counts["preemptions_above_cutoff"] += 1
                break
            assert sign == 1 and (r+1) % p == 0
            assert w == (3*p+1)//2
            x = X-p+1
            h = r+w-(p-1)//2
            assert h == r+p+1 and gcd((x-1)*(x+1), 2*3*5) == 1
            post = next_by_ticks(x, h, prime_table, W)
            if post is None:
                counts["two_true_waits"] += 1
                elapsed, gain = w, p-1
                steps = 0
                while gain < Z-1:
                    witnesses = [q for q in small if q not in J and
                                 ((gain-1) % q == 0 or (gain+1) % q == 0)]
                    assert witnesses
                    q = min(witnesses)
                    assert (x-1) % q == 0 or (x+1) % q == 0
                    next_move = next_by_ticks(x, h, prime_table, 2*q)
                    assert next_move
                    delay, label, _ = next_move
                    if steps == 0:
                        assert W < delay <= 2*(p-2)
                    steps += 1
                    elapsed += delay
                    gain += label-1
                    x -= label-1
                    h += delay-(label-1)//2
                assert elapsed <= 5*Z+2 and gain >= Z-1
                counts["mirror_exits"] += 1
                counts["mirror_moves"] += steps
                if example is None:
                    example = (r, n, p, w-1, r+p+1, W, elapsed, gain)
            else:
                j, q, sg = post
                counts["post_competitors"] += 1
                if q <= Z and q not in J:
                    assert sg == 1 and (p-2) % q == 0
                if q in J:
                    assert q != p
                    c = 1 if sg==1 else 3
                    assert (4*p+2*j-c) % q == 0
            break
    assert counts["two_true_waits"] > 0
    print("canonical integer proxies", dict(sorted(counts.items())))
    print("first reproducible example", example, "v=v0+n*M, M=4*product(odd primes<=401)")


if __name__ == "__main__":
    collision_identities()
    actual_witnesses()
