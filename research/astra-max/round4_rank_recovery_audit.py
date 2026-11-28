"""Independent finite coverage and recovery checks for the round-4 clock tree.

Run next to round4_macro_clock_audit.py using Python 3.10+.
"""
from collections import Counter
from math import isqrt
from round4_macro_clock_audit import advance, crt_join, earliest, exact, spf_table


def full_period_tree():
    small=(3,5)
    pool=(7,11,13)
    r=37
    total_words=0
    covered=0
    empty_codes=0
    active_roots=0
    max_old_choices=0
    for residue in range(0,60,2):
        base,mod=crt_join(residue,60,0,r)
        predicted={}
        def explore(b,M,g,h,known,key,weight_den):
            nonlocal max_old_choices
            if len(key)==3:
                return
            x=b-g
            old_macro_options=0
            for small_count in range(16):
                old=earliest(x,h,known)
                for p in pool:
                    if p in known:
                        continue
                    for sign in (-1,1):
                        bp,mp=crt_join(b,M,g-sign,p)
                        event=earliest(bp-g,h,[p])
                        if old and (old.wait,old.p)<(event.wait,p):
                            continue
                        ng=g+p-1
                        nh=h+event.wait-(p-1)//2
                        newkey=key+((small_count,p,sign,ng,nh),)
                        assert newkey not in predicted
                        predicted[newkey]=weight_den*p
                        explore(bp,mp,ng,nh,known+(p,),newkey,weight_den*p)
                if old is None:
                    break
                ng=g+old.p-1
                nh=h+old.wait-(old.p-1)//2
                if old.p not in small:
                    old_macro_options+=1
                    newkey=key+((small_count,old.p,old.sign,ng,nh),)
                    assert newkey not in predicted
                    predicted[newkey]=weight_den
                    explore(b,M,ng,nh,known,newkey,weight_den)
                    break
                g,h,x=ng,nh,b-ng
            else:
                raise AssertionError("small-only wall exceeded")
            max_old_choices=max(old_macro_options,max_old_choices)
        explore(base,mod,0,r,small+(r,),(),1)
        observed=Counter()
        period=7*11*13
        for v in range(period):
            X=base+mod*(period+v)
            x,h=X,r
            key=()
            small_count=0
            for _ in range(75):
                event=earliest(x,h,small+(r,)+pool)
                if event is None:
                    break
                x,h=advance(x,h,event)
                if event.p in small:
                    small_count+=1
                else:
                    key+=((small_count,event.p,event.sign,X-x,h),)
                    observed[key]+=1
                    covered+=1
                    if len(key)==3:
                        break
                    small_count=0
            active_roots+=bool(key)
        for key,n in observed.items():
            assert key in predicted
            assert n<=period//predicted[key]
        total_words+=len(predicted)
        empty_codes+=len(predicted.keys()-observed.keys())
    assert max_old_choices==1 and covered>0 and empty_codes>0
    print("finite restricted alphabet on 30030 residue anchors:",
          f"{total_words} predicted prefixes, {covered} observed incidences,",
          f"{active_roots} moving-macro anchors, {empty_codes} unoccupied codes;",
          "max deterministic old branches",max_old_choices)


def recovery_paths():
    tab=spf_table(432_005)
    counts=Counter()
    example=None
    for R in (18_000,72_000,216_000):
        for A in range(R,2*R+1,6):
            first=exact(A,3,tab)
            if first.sign!=1 or first.p<=17 or first.p>isqrt(R):
                continue
            X,r=advance(A,3,first)
            if first.p!=r or min(tab[A-1],tab[(A+1)//r])<=r:
                continue
            H=3*r+41
            x,h=X,r
            events=[]
            for _ in range(120):
                event=exact(x,h,tab)
                if h+event.wait-1>=H:
                    break
                events.append((x,h,event))
                x,h=advance(x,h,event)
            else:
                continue
            I=H-h
            assert I<2*min(tab[x-1],tab[x+1])
            old={3,5,r}
            for j,(before,old_h,e) in enumerate(events):
                if e.p in old:
                    continue
                old.add(e.p)
                counts["marked_moves"]+=1
                landing=before-e.p+1
                tail_gain=landing-x
                recovered=(e.p-1)//2-3*tail_gain
                assert I>=recovered
                if recovered>5 and e.wait>5:
                    assert min(tab[before-1],tab[before+1])*2>=e.wait
                    counts["two_long_wait_sites"]+=1
                    if example is None and tail_gain>0:
                        example=(A,r,H,e.p,e.wait,tail_gain,recovered,I)
                for z,zh,nxt in events[j+1:]:
                    disp=landing-z
                    if disp<e.p-3:
                        assert (z-1)%e.p and (z+1)%e.p
                        counts["no_spatial_reuse"]+=1
                    if nxt.p==r:
                        dist=min(e.p%r,(-e.p)%r)
                        assert dist<=X-before+disp+5
                        counts["actual_original_revivals"]+=1
                        break
                    if nxt.p==e.p:
                        break
    assert all(counts[k]>0 for k in ("two_long_wait_sites","no_spatial_reuse","actual_original_revivals"))
    assert example
    print("actual unrestricted calendar:",dict(sorted(counts.items())))
    print("two-site example (A,r,H,p,first_wait,later_gain,idle_lower,actual_idle):",example)


if __name__=="__main__":
    full_period_tree()
    recovery_paths()
