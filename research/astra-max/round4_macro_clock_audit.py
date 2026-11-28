"""Round 4 audit. Standard library, Python 3.10+. No asymptotic inference."""
from dataclasses import dataclass
from fractions import Fraction
from math import gcd, isqrt, prod


def spf_table(n):
    tab = list(range(n + 1))
    for p in range(2, isqrt(n) + 1):
        if tab[p] == p:
            for a in range(p*p, n+1, p):
                if tab[a] == a:
                    tab[a] = p
    return tab


def factors(n, tab):
    result = []
    while n > 1:
        p = tab[n]
        result.append(p)
        while n % p == 0:
            n //= p
    return result


@dataclass(frozen=True)
class Move:
    wait: int
    p: int
    sign: int


def earliest(x, h, allowed):
    clock = h - x // 2
    options = []
    for p in allowed:
        for sign, target in ((1, 0), (-1, p+2)):
            if (x+sign) % p == 0:
                wait = (target-clock-1) % (2*p) + 1
                options.append((wait, p, sign))
    return Move(*min(options)) if options else None


def exact(x, h, tab):
    return earliest(x, h, factors(x-1, tab) + factors(x+1, tab))


def literal(x, h, tab):
    clk = h - x//2 + 1
    d = gcd(x+1, clk) if clk%2 == 0 else gcd(x-1, clk-2)
    return (tab[d], 1 if clk%2 == 0 else -1) if d > 1 else (0, 0)


def advance(x, h, move):
    return x-move.p+1, h+move.wait-(move.p-1)//2


def crt_join(b, modulus, value, p):
    return b + modulus * (((value-b)*pow(modulus,-1,p)) % p), modulus*p


def true_suffix(X, r, H, tab, cap=120):
    x, h = X, r
    moves = []
    while len(moves) < cap:
        e = exact(x, h, tab)
        assert e is not None
        if h+e.wait-1 >= H:
            return moves, x, True
        moves.append(e)
        x, h = advance(x, h, e)
    return moves, x, False


def encode(moves, r, small):
    seen = set(small) | {r}
    ranks, rank = [], 1
    for move in moves:
        if move.p in seen:
            rank += 1
        else:
            ranks.append((rank, move.p, move.sign))
            seen.add(move.p)
            rank = 1
    return ranks, rank-1


def decode(X, r, small, ranks, tail, counters):
    # Only the initial small residue and r enter, not the actual X thereafter.
    Q = 2*prod(small)
    base, mod = crt_join(X%(2*Q), 2*Q, 0, r)
    known = set(small) | {r}
    g, h, P = 0, r, 1
    replay = []

    def apply(e):
        nonlocal g, h
        replay.append(e)
        g += e.p-1
        h += e.wait-(e.p-1)//2
        if Q*P < r-3:
            assert g < Q*P and e.p != r
            assert X//(Q*P) == (X-g)//(Q*P)
            counters["wall"] += 1

    for rank,p,sign in ranks:
        for _ in range(rank-1):
            old = earliest(base-g, h, known)
            assert old is not None
            apply(old)
        old = earliest(base-g, h, known)
        base,mod = crt_join(base,mod,g-sign,p)
        e = earliest(base-g, h, [p])
        assert e.sign == sign
        assert old is None or (e.wait,p) < (old.wait,old.p)
        assert (2*h+2*e.wait+(1 if sign == 1 else -5)) % p == 0
        if e.wait > 10:
            assert min(SPF[X-g-1], SPF[X-g+1])*2 >= e.wait
            counters["slow"] += 1
        P *= p
        known.add(p)
        apply(e)
        counters["fresh"] += 1
    for _ in range(tail):
        e = earliest(base-g, h, known)
        assert e is not None
        apply(e)
    return replay, g, h, P, known, base


def rank_and_wall_audit():
    counters = dict(roots=0, fresh=0, slow=0, wall=0, repeats=0, ticks=0,
                    quiet_traps=0, stopped=0, long_ranks=0)
    small=(3,5)
    Q=2*prod(small)
    examples=[]
    for R in (18_000,72_000,216_000):
        for A in range(R+(6-R%6)%6,2*R+1,6):
            first=exact(A,3,SPF)
            if first.sign != 1 or first.p <= 35 or first.p > isqrt(R):
                continue
            X,h=advance(A,3,first)
            r=first.p
            if h != r or min(SPF[A-1], SPF[(A+1)//r]) <= r:
                continue
            H=3*r+41  # exceeds the original prefire peak; finite proxy
            moves,y,hit=true_suffix(X,r,H,SPF)
            ranks,tail=encode(moves,r,small)
            replay,g,last,P,known,base=decode(X,r,small,ranks,tail,counters)
            assert replay == moves and X-g == y
            counters["roots"]+=1
            counters["repeats"]+=sum(e.p not in small for e in moves)-len(ranks)
            counters["long_ranks"]+=sum(d>=4 for d,_,_ in ranks)
            if hit:
                counters["stopped"]+=1
            if hit and Q*P < r-3 and min(SPF[y-1],SPF[y+1]) > max([1]+[p for _,p,_ in ranks]+list(small)):
                assert earliest(base-g,last,known) is None
                counters["quiet_traps"]+=1
            if counters["roots"]%19 == 1:
                x,ht=A,3
                for e in [first]+moves:
                    for _ in range(e.wait-1):
                        assert literal(x,ht,SPF) == (0,0)
                        ht+=1
                    assert literal(x,ht,SPF) == (e.p,e.sign)
                    x-=e.p-1
                    ht+=1-(e.p-1)//2
                    counters["ticks"]+=e.wait
                assert x==y and ht==last
                if hit:
                    for _ in range(H-ht):
                        assert literal(x,ht,SPF) == (0,0)
                        ht+=1
                        counters["ticks"]+=1
            if len(examples)<3 and tail>=2 and ranks and hit:
                examples.append((A,r,H,len(moves),ranks,tail,g))
    assert all(value>0 for value in counters.values()), counters
    print("finite actual replay", counters)
    for example in examples:
        print("birth, r, H, moves, fresh ranks/prime/sign, old tail, suffix gain:",example)


def nonvacuous_wall_cells():
    checks=0
    for ps in ((3,5),(3,7),(3,5,11),(5,11,13)):
        modulus=2*prod(ps)
        for x in range(0,3*modulus,2):
            for p in ps:
                if not ((x-1)%p and (x+1)%p):
                    assert x//modulus==(x-p+1)//modulus
                    checks+=1
    return checks


def tiny_bonferroni():
    tests=0
    for densities in ((Fraction(2,11),Fraction(2,13),Fraction(2,17)),
                      (Fraction(4,13),Fraction(4,17),Fraction(4,19),Fraction(4,23))):
        sym=[Fraction(1)]
        for p in densities:
            sym.append(Fraction(0))
            for j in range(len(sym)-1,0,-1):
                sym[j]+=p*sym[j-1]
        actual=prod(1-p for p in densities)
        for j in range(0,len(sym)-1,2):
            upper=sum((-1)**i*sym[i] for i in range(j+1))
            assert actual<=upper<=actual+sym[j+1]
            tests+=1
    return tests


if __name__=="__main__":
    SPF=spf_table(432_005)
    assert Fraction(28,10)*(Fraction(5,100)+Fraction(6,10))<2
    assert 36*(Fraction(5,100)+Fraction(1,1000))<2*Fraction(95,100)
    assert Fraction(2856+2134+5000,10_000)==Fraction(999,1000)
    print("exact exponent margins passed; wall edges",nonvacuous_wall_cells(),
          "Bonferroni checks",tiny_bonferroni())
    rank_and_wall_audit()
