"""Exact tests of the R123 coefficients on the common pin family."""
from collections import Counter
from itertools import combinations
from math import prod
from pathlib import Path
import json
import sys
from pin_budget import cuts

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "round-123"))
from pair_records import mark_terms, factor_segment, threshold, literal, compare, require


class Pins:
    def __init__(self, power):
        self.x = x = 1 << power
        self.params = [threshold(x,*s) for s in
                       [(12,25),(1,100),(1,3),(24,25),(1,5),(23,50),(49,100)]]
        self.bands = [(threshold(x,h,100),threshold(x,z,1000))
                      for h,z in enumerate(cuts,1)]
        self.high = threshold(x,99,100)
        require(x<2**3650 and x//2>self.params[3], "slab")

    def member(self,ps):
        if len(ps)<2:
            return False
        for top,z in self.bands:
            if ps[0]<=top:
                return ps[1]>z  # cofactor is odd so equality at a power of 2 is impossible
        return False

    def transfer(self,ps):
        D,_,_,_,_,early,late = self.params
        a,p = 0,0
        for triple in combinations(ps,3):
            T = prod(triple)
            if T>D or self.member(triple):
                continue
            if T<=early:
                cap,wa,wp = D,30,12
            elif triple[1]**200>self.x**19:
                cap,wa,wp = late,6,3
            else:
                continue
            rest = [q for q in ps if q not in triple]
            val = sum((-1)**n for n in range(len(rest)+1)
                      for sub in combinations(rest,n) if T*prod(sub)<=cap)
            a += val*wa
            p += val*wp
        return a,p  # A weight and twice P weight

    def check(self,ps,kind):
        x,m = self.x,prod(ps)
        D,V,K,E,tiny,early,late = self.params
        r,rest = ps[0],ps[1:]
        j = len(ps)
        pin = self.member(ps)
        raw,az,pz = literal(ps,D,V,K,E)
        if ps[-1]**25 > x**13:
            raw = [0]*j
        marks = mark_terms(ps,D,tiny,early,late)
        y2 = sum(v[2]*v[4] for v in marks)
        yp = sum(v[3]*v[4] for v in marks)
        prime = [-b-c for b,c in zip(raw,pz)]
        oldA,newA = compare(ps,raw,x,-sum(az)),compare(ps,[2*b for b in raw],x,-2*sum(az)-y2)
        oldP,newP = compare(ps,prime,x,0),compare(ps,prime,x,-yp)
        old,new = (oldA,newA) if kind=="A" else (oldP,newP)
        row = dict(pin=pin,old=old,new=new,pair_A_twice=y2,pair_P=yp)
        a,p = self.transfer(ps)
        if j<=5:
            require(min(a,p)>=0,"nonnegative on low degrees")
        if j<=6:
            nowA = compare(ps,[2*b for b in raw],x,-2*sum(az)-y2-2*a)
            nowP = compare(ps,[2*b for b in prime],x,-2*yp-p)
            row.update(post=nowA if kind=="A" else nowP,transfer_A=a,transfer_P_twice=p)
        if not pin:
            if j==5 and m>self.high:
                require(2*a+y2>=0 and p+2*yp>=0,("deficit transfer",ps,a,p,y2,yp))
            return row
        require(a==p==0,"transfer touches the credited rows")
        f = sum(r*p*q<=D for p,q in combinations(rest,2))
        g = sum(p*q<=D<r*p*q for p,q in combinations(rest,2))
        wide = r*ps[-1]>early
        top = m>self.high
        row.update(f=f,g=g,wide=wide,top=top,raw=raw,amark=az,pmark=pz)
        if j==5:
            require(f<=3 and g<=6-2*f,"edge counts")
            if wide:
                require(f==3 and g==0,"upper pin")
            else:
                require(sum(az)==f-3-2*g, "singleton total")
                require(y2>=8*(4-2*f) and yp>=4-2*f, "mark bounds")
                expected = [int(r>V)*(3-f-g)]
                for p in rest:
                    deg = sum(p*q<=D<r*p*q for q in rest if q!=p)
                    expected.append(deg-g)
                require(raw==expected, ("raw slots",ps,raw,expected))
            cap = [0,0,201 if r**25>x else 250,800][f]+400*wide
        else:
            require(j==6 and f+g==10 and not wide,"six slots")
            require(raw[0]==-6*int(r>V) and sum(az)==6-3*g,"six identities")
            require(y2>=-120+8*g and yp==-15+3*g,"six marks")
            cap = 6000
        if top:
            require(-50*y2<=cap and -100*yp<=cap, "increase cap")
            require(compare(ps,[100*b for b in raw],x,-100*sum(az)-50*y2-cap)<=0,
                    ("A cap",ps,row))
            require(compare(ps,[100*b for b in prime],x,-100*yp-cap)<=0,
                    ("P cap",ps,row))
        return row


def segment(power,side):
    pins = Pins(power)
    n = 131072
    start = pins.x//2 if side=="left" else pins.x-n-1
    fs = factor_segment(start,start+n+1)
    counts = Counter()
    sample = None
    for i in range(n):
        for a,b in [(i,i+2),(i+2,i)]:
            ps,ys = fs[a],fs[b]
            if len(ps)<5 or len(set(ps))!=len(ps):
                continue
            if len(ys)==1:
                kind = "P"
            elif len(ys)==2 and pins.params[1]<ys[0]<ys[1]:
                kind = "A"
            else:
                continue
            row = pins.check(ps,kind)
            if not row["pin"] and len(ps)==5:
                counts["outside_5"] += 1
                require(2*row["transfer_A"]+row["pair_A_twice"]>=0 and
                        row["transfer_P_twice"]+2*row["pair_P"]>=0,
                        "outside five on the finite sample")
            if len(ps)==6 and not row["pin"]:
                counts["outside_6"] += 1
                if row["new"]<=0<row["post"]:
                    counts["new_six"] += 1
                    if sample is None:
                        sample = dict(m=start+a,y=start+b,ps=ps,ys=ys,**row)
            if len(ps)==5 and row["old"]<=0<row["new"]:
                counts["turned"] += 1
                if row["pin"]:
                    counts["turned_pin"] += 1
                    if row["top"]:
                        counts["turned_pin_top"] += 1
                else:
                    require(row["post"]<=0,("old turn remains",ps,ys))
                    counts["turned_offset"] += 1
            if row["pin"]:
                counts[f"pinned_{len(ps)}_{kind}"] += 1
                counts["cap_checked" if row["top"] else "below_099"] += 1
                counts["f_"+str(row["f"])] += 1
    return dict(power=power,n_min=start,n_max=start+n-1,counts=counts,sample=sample)


def witness(m,y):
    pins = Pins(32)
    fs = factor_segment(min(m,y),max(m,y))
    ps,ys = fs[m-min(m,y)],fs[y-min(m,y)]
    require(abs(m-y)==2 and pins.x//2<=min(m,y) and max(m,y)<=pins.x,"pair")
    require(len(set(ps))==len(ps) and len(ps) in (5,6),"squarefree")
    require(len(ys)==1 or (len(ys)==2 and pins.params[1]<ys[0]<ys[1]),"partner")
    kind = "P" if len(ys)==1 else "A"
    row = pins.check(ps,kind)
    require(row["pin"] and row["top"],"scope")
    return dict(m=m,y=y,ps=ps,ys=ys,kind=kind,**row)


def main():
    rows = [segment(26,"left"),segment(44,"right")]
    require(sum(r["counts"]["turned"] for r in rows)==1812,"R123 baseline")
    require(sum(r["counts"]["turned_pin"] for r in rows)==17,"pinned turns")
    require(sum(r["counts"]["turned_offset"] for r in rows)==1795,"outside turns")
    require(sum(r["counts"]["new_six"] for r in rows)==171,"cost of transfer")
    examples = [witness(m,y) for m,y in [
        (3446283695,3446283697),(3472750805,3472750807),
        (3455976035,3455976037),(3491248595,3491248597),
        (3541218055,3541218053),(4086473045,4086473047)]]
    require(all(r["old"]==0<r["new"] and r["pair_A_twice"]==-16 and
                r["pair_P"]==-2 for r in examples[2:4]),"exact five")
    print(json.dumps(dict(segments=rows,power=32,examples=examples),indent=2,sort_keys=True))


if __name__=="__main__":
    main()
