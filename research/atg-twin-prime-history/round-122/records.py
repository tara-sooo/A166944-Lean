"""Finite tests of both orientations. All signs are decided by integer products."""
from collections import Counter
from itertools import combinations
from math import isqrt, prod
import json


def require(ok, msg):
    if not ok:
        raise ArithmeticError(msg)


def factor_segment(lo, hi):
    sieve = bytearray([1])*(isqrt(hi)+1)
    unfactored = list(range(lo,hi+1))
    out = [[] for _ in unfactored]
    for p in range(2,len(sieve)):
        if not sieve[p]:
            continue
        if p*p < len(sieve):
            sieve[p*p::p] = bytes(1+(len(sieve)-1-p*p)//p)
        for i in range((-lo)%p, len(unfactored), p):
            while unfactored[i] % p == 0:
                unfactored[i] //= p
                out[i].append(p)
    for i,r in enumerate(unfactored):
        if r > 1:
            out[i].append(r)
        require(prod(out[i]) == lo+i, "factorization")
    return out


def threshold(x, k, n):
    # floor(x^(k/n))
    a, b = 1, x+1
    t = x**k
    while b-a > 1:
        m = (a+b)//2
        if m**n <= t:
            a = m
        else:
            b = m
    return a


def compare(ps, coeff, x, exponent):
    # sign of sum coeff_i log(p_i) + exponent log(x)
    a, b = 1, 1
    for p,k in zip(ps+[x],coeff+[exponent]):
        if k > 0:
            a *= p**k
        if k < 0:
            b *= p**(-k)
    return (a>b)-(a<b)


def literal(ps, D, V, K, E):
    # Enumerate all squarefree divisors. No incidence formulas here.
    m = prod(ps)
    raw, amark, pmark = [], [], []
    for q in ps:
        other = [p for p in ps if p != q]
        high, low = 0, 0
        for size in range(len(ps)):
            for factors in combinations(other,size):
                d = prod(factors)
                if d > D:
                    high += (-1)**size
                if q*d <= D:
                    low += (-1)**size
        raw.append(high if q > V else 0)
        amark.append(low if q <= K else 0)
        pmark.append(low if q > V and m//q > E else 0)
    return raw, amark, pmark


def run(power, side, count=131072):
    x = 1 << power
    lo = x//2 if side == 'left' else x-count-1
    hi = lo+count+1
    fs = factor_segment(lo,hi)
    D,V,K,E = [threshold(x,*s) for s in [(12,25),(1,100),(1,3),(24,25)]]
    require(x//2 > E and x < 2**3650, "slab and roughness")
    counts, examples = Counter(), {}
    for i in range(count):
        for a,b in ((i,i+2),(i+2,i)):
            ps, ys = fs[a],fs[b]
            m,y = lo+a,lo+b
            if len(ys) == 1:
                kind = "P"
            elif len(ys)==2 and V < ys[0] < ys[1]:
                kind = "A"
            else:
                continue
            if len(set(ps)) != len(ps):
                continue
            j = len(ps)
            raw, amark, pmark = literal(ps,D,V,K,E)
            z = sum(amark)
            if j < 3 or ps[-1]**25 > x**13:
                raw = [0]*j  # original B includes its exact support restriction
            aprime = compare(ps,raw,x,-z)
            pprime = compare(ps,[-a-b for a,b in zip(raw,pmark)],x,0)
            sign = aprime if kind=="A" else pprime
            big = sum(p>D for p in ps)
            short = [(a,b) for a,b in combinations(ps,2) if a*b<=D]
            triangle = j==4 and ps[1]*ps[2]<=D
            common = (big<=1 and m//ps[-1]>D)
            if j <= 3:
                require(max(aprime,pprime) <= 0,"low sign")
            if j>=4 and not common:
                require(all(t==0 for t in raw+amark+pmark),"support")
            if j==4 and common:
                for q,h,r,s in zip(ps,raw,amark,pmark):
                    deg = sum(q in e for e in short)
                    check = 2-(big-int(q>D))-(len(short)-deg)
                    require(h == (check if q>V else 0),"Vaughan graph")
                    require(r == (1-deg if q<=K else 0),"A graph")
                    require(s == (1-deg if q>V and m//q>E else 0),"P graph")
                if not short:
                    require(aprime <= 0,"no short pair")
                if not (triangle and big==1):
                    require(pprime <= 0,"outside large triangle")
                else:
                    require(min(aprime,pprime)>0,"large triangle")
            keep = j>=4 and common and (j>4 or
                    (kind=="A" and bool(short)) or
                    (kind=="P" and triangle and big==1))
            require(keep or sign<=0,"deleted positive row")
            counts["selected"] += 1
            if j == 3:
                counts["triple_"+kind] += 1
            if keep:
                counts["kept_"+("four" if j==4 else "higher")+"_"+kind] += 1
            witness = None
            if j==4 and common and triangle and big==1:
                counts["triangle_"+kind] += 1
                witness = "triangle_"+kind
            if j==3 and kind=="A" and compare(ps,raw,x,0)>0:
                counts["paid_triple_A"] += 1
                witness = "paid_triple_A"
            if keep and j>=5 and sign:
                label = "higher_"+kind+("_plus" if sign>0 else "_minus")
                counts[label] += 1
                witness = label
            if witness and witness not in examples:
                examples[witness] = dict(m=m,y=y,factors=ps,partner=ys,raw=raw,
                                         A_mark=z,P_mark=pmark,corrected_sign=sign)
    return dict(x=x,n_min=lo,n_max=hi-2,orientations=2*count,counts=counts,examples=examples)


def previous_triples():
    # R121's exceptional +log 3 examples have zero corrected prime entry.
    from pathlib import Path
    f = Path(__file__).resolve().parent.parent/"round-121"/"records.json"
    prior = json.loads(f.read_text())["two_large"]
    require(len(prior) == 2 and {row["step"] for row in prior} == {-2,2}, "two directions")
    for row in prior:
        x,ps,m,y = row["x"],row["factors"],row["m"],row["y"]
        require(m == prod(ps) and m+row["step"] == y, "prior products")
        fac = factor_segment(min(m,y),max(m,y))
        require(fac[m-min(m,y)] == ps and fac[y-min(m,y)] == [y], "prior primes")
        raw,amark,pmark = literal(ps,*[threshold(x,*s) for s in
                                    [(12,25),(1,100),(1,3),(24,25)]])
        require(raw == [-1,0,0] and pmark == [1,0,0] and sum(amark)==1, "paid +log 3")
    return [row["m"] for row in prior]


def main():
    runs = [run(26,"left"),run(44,"right")]
    labels = set().union(*(r["examples"] for r in runs))
    require({"triangle_A","triangle_P","paid_triple_A","higher_A_minus",
             "higher_A_plus","higher_P_minus","higher_P_plus"} <= labels,"missing signs")
    print(json.dumps(dict(runs=runs,prior_paid=previous_triples()),sort_keys=True,indent=2))


if __name__ == "__main__":
    main()
