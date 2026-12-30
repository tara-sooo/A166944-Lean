"""Direct subset comparisons on a rational grid of labelled prime slots.

Each integer partition of 100 is tested in units of 10/1000. A second
pass adds 5/1000 to the smallest and subtracts 5/1000 from the next
two coordinates, then sorts again. Ties still have distinct
slot indices. No prime distribution or primality is inferred.
"""
from collections import Counter
from itertools import combinations
import json
from pin_budget import cuts


def check(test, row):
    if not test:
        raise ArithmeticError(row)


def partitions(n, k, start=1):
    if k==1:
        if n>=start:
            yield (n,)
        return
    for i in range(start,n//k+1):
        for tail in partitions(n-i,k-1,i):
            yield (i,)+tail


def pinned(a,b):
    return a<=80 and b>=cuts[(a-1)//10]


def subsets(n):
    return [tuple(i for i in range(n) if (mask>>i)&1) for mask in range(1<<n)]


def signs(s):
    return -1 if len(s)%2 else 1


def make_tests(n):
    ss = subsets(n)
    return [(s, [(b, signs(b)) for b in ss if set(s).isdisjoint(b)])
            for s in ss if 1<=len(s)<=3]


tests = {n:make_tests(n) for n in [5,6]}


def evaluate(a, counts):
    # The six-slot comparison is restricted to the pinned family.
    n = len(a)
    pin = pinned(a[0],a[1])
    if n==6 and not pin:
        return
    counts["pin" if pin else "outside"]+=1
    sigma = sum(a)
    sums = {s:sum(a[i] for i in s) for s in choices[n]}
    B = ZA = ZP = YA = YP = XA = XP = 0
    for s,subs in tests[n]:
        w = sums[s]
        if len(s)==1:
            if not pin:
                continue
            if w>10 and a[-1]<=520:
                B += w*sum(mu for b,mu in subs if sums[b]>480)
            if 3*w<=1000:
                z = sum(mu for b,mu in subs if w+sums[b]<=480)
                ZA += 1000*z
                if w>10 and sigma-w>960:
                    ZP += w*z
        elif w<=480:
            cut = 480 if w<=460 else 490
            v = sum(mu for b,mu in subs if w+sums[b]<=cut)
            if len(s)==2:
                YA += v*(2500 if w<=200 else 4000 if w<=460 else 1000)
                YP += v*1000*(w<=460)
            else:
                i,j,_ = s
                if pinned(a[i],a[j]):
                    continue
                if w<=460:
                    XA += v*30000
                    XP += v*6000
                elif a[j]>95:
                    XA += v*6000
                    XP += v*1500
    if not pin:
        check(min(YA+XA,YP+XP)>=0,a)
        if min(YA,YP)<0:
            counts["negative_pair"]+=1
        return
    check(XA==XP==0,a)
    if n==5:
        f = sum(a[0]+i+j<=480 for i,j in combinations(a[1:],2))
        late = a[0]+a[-1]>460
        check(f<=3 and (not late or f==3),a)
        cap = [0,0,2010 if a[0]>40 else 2500,8000][f]+4000*late
        counts["late" if late else "f"+str(f)] += 1
    else:
        cap = 60000
    check(max(B-ZA-YA, -B-ZP-YP, -YA, -YP)<=cap,a)


choices = {n:subsets(n) for n in tests}


def run():
    out = {}
    for n in [5,6]:
        for drop in [0,5]:
            counts = Counter()
            for ps in partitions(100,n):
                a = tuple(sorted(10*x+drop*w for x,w in zip(ps,(1,-1,-1,0,0,0))))
                evaluate(a,counts)
            if n==5:
                check(counts["outside"]+counts["pin"]==38225 and counts["negative_pair"]>0,counts)
                check(all(counts[key] for key in ("f0","f1","f2","f3","late")),counts)
            else:
                check(counts["pin"]>0,counts)
            out[f"{n}_{1000-drop}"] = dict(counts)
    return out


if __name__=="__main__":
    print(json.dumps(run(),sort_keys=True,indent=2))
