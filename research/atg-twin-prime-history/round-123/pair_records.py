"""Direct enumeration of all subset sums on the two R122 test segments."""
from itertools import combinations
from collections import Counter
from math import prod
from pathlib import Path
import json
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "round-122"))
from records import factor_segment, threshold, literal, compare, require


def mark_terms(ps, D, tiny, early, late):
    terms = []
    for p,q in combinations(ps,2):
        pair = p*q
        if pair <= early:
            # First coefficient is twice the A weight. Second is the P weight.
            w, wp, cut = (5 if pair<=tiny else 8),1,D
        elif pair <= D:
            w, wp, cut = 2,0,late
        else:
            continue
        others = [r for r in ps if r!=p and r!=q]
        s = sum((-1)**k for k in range(len(others)+1)
                for sub in combinations(others,k) if pair*prod(sub) <= cut)
        terms.append((p,q,w,wp,s))
    return terms


def run(power, side, count=131072):
    x = 1 << power
    start = x//2 if side == "left" else x-count-1
    fs = factor_segment(start,start+count+1)
    D,V,K,E,early,late = [threshold(x,*t) for t in
        [(12,25),(1,100),(1,3),(24,25),(23,50),(49,100)]]
    tiny = threshold(x,1,5)
    require(x//2 > E and x < 2**3650, "slab and roughness")
    pin = [(threshold(x,h,100),threshold(x,z,1000)) for h,z in
           enumerate([195,190,185,185,180,175,170,170],1)]
    counts, sample = Counter(), {}
    for i in range(count):
        for a,b in ((i,i+2),(i+2,i)):
            ps,ys = fs[a],fs[b]
            if len(set(ps)) < len(ps):
                continue
            if len(ys)==1:
                kind = "P"
            elif len(ys)==2 and V < ys[0] < ys[1]:
                kind = "A"
            else:
                continue
            m,y = start+a,start+b
            j = len(ps)
            raw,am,pm = literal(ps,D,V,K,E)
            if j<3 or ps[-1]**25 > x**13:
                raw = [0]*j
            marks = mark_terms(ps,D,tiny,early,late)
            za2 = sum(t[2]*t[4] for t in marks)
            zp = sum(t[3]*t[4] for t in marks)
            anew = compare(ps,[2*c for c in raw],x,-2*sum(am)-za2)
            pcoeff = [-r-p for r,p in zip(raw,pm)]
            pnew = compare(ps,pcoeff,x,-zp)
            old = compare(ps,raw,x,-sum(am)) if kind=="A" else compare(ps,pcoeff,x,0)
            new = anew if kind=="A" else pnew
            common = m//ps[-1]>D and sum(p>D for p in ps)<=1
            triple = j>=3 and prod(ps[:3])<=D
            keep = j>=5 and common and triple
            if j<=4:
                require(min(za2,zp)>=0,"negative pair mark up to degree four")
            if kind=="A" and j>=2 and ps[0]<=pin[-1][0]:
                z0 = next(z for cap,z in pin if ps[0]<=cap)
                # x is a power of 2 and the cofactor is odd, so equality
                # with a cutoff x^z cannot occur.
                if ps[1]>z0:
                    counts["pin_"+str(j)] += 1
                    require(j<=6,"pin cofactor count")
                    charge = j==2 or j==3 or (j==4 and not triple)
                    budget = [2*c for c in raw]
                    if j==3 and ps[0]*ps[1]>D and ps[1]<=D:
                        if ps[2]>D:
                            budget[-1] -= 2  # partial loss log b
                        else:
                            charge = False
                    if charge:
                        require(compare(ps,budget,x,2-2*sum(am)-za2)<=0,"pinned credit")
                        counts["pin_credit"] += 1
            if j==5 and not triple:
                require(za2>=32 and zp>=4,"no short triple at degree five")
            if j==6 and not triple:
                require(za2==120 and zp==15,"no short triple at degree six")
            if j>=7:
                require(triple,"forced short triple")
            if not keep:
                require(max(anew,pnew)<=0,("adverse row removed",m,ps,za2,zp,anew,pnew))
            if j>=5 and not common:
                require(za2==zp==0 and anew==0 and pnew==0,"large factor")
            counts["eligible"] += 1
            if j==4:
                counts["four"] += 1
                if old>0:
                    counts["four_adverse_before_"+kind] += 1
                if common and ps[1]*ps[2]<=D and ps[-1]>D:
                    counts["triangle_"+kind] += 1
                    require(old>0 and new<=0,"R122 triangle")
                if common and prod(ps[:2])>early and prod(ps[:2])<=D:
                    counts["four_upper_band"] += 1
            if j in (5,6) and not triple:
                counts["no_triple_"+str(j)] += 1
            if keep:
                counts["kept"] += 1
                name = kind+"_"+str(new)
                counts[name] += 1
                if j==5 and new>0 and old<=0:
                    counts["turned_adverse_"+kind] += 1
                    sample.setdefault(kind,dict(m=m,y=y,factors=ps,partner=ys,raw=raw,
                        amark=am,pmark=pm,pairs=marks,old=old,new=new))
    return dict(x=x,n_min=start,n_max=start+count-1,orientations=2*count,
                counts=counts,sample=sample)


def upper_band():
    # A four-slot row on which using only the first range fails.
    x = 1 << 44
    m = 1301*1409*1493*3313
    y = m+2
    ps,_,ys = factor_segment(m,y)
    require(x//2<=m and y<=x and ps==[1301,1409,1493,3313]
            and ys==[707153,12822011],"upper band factorization")
    D,V,K,E,early,late,tiny = [threshold(x,*t) for t in
        [(12,25),(1,100),(1,3),(24,25),(23,50),(49,100),(1,5)]]
    require(ys[0]>V and ps[0]*ps[1]>early,"upper band thresholds")
    raw,am,pm = literal(ps,D,V,K,E)
    marks = mark_terms(ps,D,tiny,early,late)
    za2 = sum(t[2]*t[4] for t in marks)
    require(za2==6 and compare(ps,raw,x,-sum(am))>0 and
            compare(ps,[2*c for c in raw],x,-2*sum(am)-za2)<0,
            "upper band strict reversal")
    return dict(x=x,m=m,y=y,factors=ps,partner=ys,raw=raw,amark=am,
                pmark=pm,pairs=marks,before=1,after=-1)


def upper_pin():
    x = 1 << 32
    m = 3*8999*159017
    ps,_,ys = factor_segment(m,m+2)
    D,V,K,E,early,late,tiny = [threshold(x,*t) for t in
        [(12,25),(1,100),(1,3),(24,25),(23,50),(49,100),(1,5)]]
    require(x//2<=m and m+2<=x and ps==[3,8999,159017] and
            ys==[7687,558473] and ys[0]>V, "upper pin factors")
    require(3**100<=x**8 and ps[1]**1000>x**195 and
            early<3*8999<=D, "upper pin range")
    raw,am,pm = literal(ps,D,V,K,E)
    marks = mark_terms(ps,D,tiny,early,late)
    require(not any(raw+am) and marks==[(3,8999,2,0,1)], "one upper unit")
    return dict(x=x,m=m,y=m+2,factors=ps,partner=ys,raw=raw,amark=am,
                pmark=pm,pairs=marks,before=0,after=-1)


def main():
    rows=[run(26,"left"),run(44,"right")]
    require([r["counts"]["eligible"] for r in rows]==[40623,26920],"R122 coverage")
    require(sum(r['counts'][k] for r in rows for k in
                ('four_adverse_before_A','four_adverse_before_P')) == 5254, "four rows")

    require(sum(r['counts'][k] for r in rows for k in
                ('turned_adverse_A','turned_adverse_P')) == 1812, "new five costs")
    print(json.dumps(dict(runs=rows,wide=upper_band(),pin=upper_pin()),sort_keys=True,indent=2))


if __name__ == "__main__":
    main()
