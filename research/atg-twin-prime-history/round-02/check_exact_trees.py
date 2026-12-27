"""Exact finite all-choice control. No external packages or input files.
The illustrated labels are small, not an asymptotic SW progression. We check
the small local classes directly and do not claim the polynomial anchor here.
"""
import hashlib, json, math, random
def primes(n):
    a=bytearray([1])*(n+1); a[:2]=b'\0\0'
    for p in range(2,math.isqrt(n)+1):
        if a[p]: a[p*p:n+1:p]=b'\0'*((n-p*p)//p+1)
    return [p for p in range(2,n+1) if a[p]]
def eps(p): return 1 if p%6==1 else -1
z=180; top=4*z*z; P=primes(top)
band=[p for p in P if z<=p<=2*z and p%30 in (1,29)]
rng=random.Random(2726); parents=(0,0,1,1,2,2)
assert len(band)>=6
for trial in range(30000):
    qs=rng.sample(band,6); ss=[rng.choice([-1,1]) for _ in range(6)]
    if len(set(ss))<2 or len({eps(p) for p in qs})<2: continue
    s=[0]
    for par,p in zip(parents,qs): s.append(s[par]+p-eps(p))
    if len(set(s))<7:continue
    pins={p:(s[parents[t]]+ss[t])%p for t,p in enumerate(qs)}
    ok=True
    for i,p in enumerate(qs):
        for v in range(7):
            pos=(pins[p]-s[v])%p
            if v==parents[i]:ok &= pos==ss[i]%p
            elif v==i+1:ok &= pos==(ss[i]+eps(p))%p
            else:ok &= pos not in {a%p for a in (-2,-1,0,1,2)}
    if not ok: continue
    if all(any(all((a-t)%p not in (1,p-1) for t in s) for a in range(p)) for p in (5,7,11,13)):break
else:raise AssertionError("no finite template")
a=0;D=1
for p in P:
    if p in pins:r=pins[p]
    elif p in (2,3):r=0
    else:
        bans=(-2,-1,0,1,2) if z<=p<=2*z else (-1,1)
        bad={(t+b)%p for t in s for b in bans}
        r=next(k for k in range(p) if k not in bad)
    a+=D*(((r-a)*pow(D,-1,p))%p);D*=p
assert a<D
roots=[a+2*D,a+3*D];seen=set();data=[]
for x in roots:
    w=math.isqrt(28*x);X=6*(w*w//48); J=6*((x-5*w//2)//6)
    assert X//4<=J<=X//3 and J+2*w<x-max(s)<x<J+3*w and w>top
    for i,t in enumerate(s):
        v=x-t
        assert v%6==0 and v not in seen;seen.add(v)
        hits=[]; rev=[]
        for p in P[2:]:
            k=v%p
            if k in (1,p-1):hits.append(p)
            if z<=p<=2*z and k in (0,2,p-2):rev.append(p)
        assert rev==([] if i==0 else [qs[i-1]])
        expect=sorted(qs[j] for j,k in enumerate(parents) if k==i)
        if expect:assert hits==expect and max(hits)<=min(hits)**2<=top
        else:assert not hits
    data.append({'bits':x.bit_length(),'sha256_hex':hashlib.sha256(hex(x).encode()).hexdigest()})
print(json.dumps({'depth':2,'parents':parents,'labels':qs,'source_signs':ss,
   'mod6_signs':[eps(p) for p in qs],'offsets':s,'tested_cutoff':top,
   'wheel_bits':D.bit_length(),'real_origins':data,
   'physically_distinct_vertices':len(seen),'all_outgoing_internal_verified':True,
   'all_external_band_backward_links_excluded':True,'all_leaves_rough_to_cutoff':True,
   'polynomial_anchor_tested':False},indent=2))
