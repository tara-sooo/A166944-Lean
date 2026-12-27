#!/usr/bin/env python3
"""CRT-compressed contiguous 3-row block at the actual deep case8 contact.
Run deep_contact.py separately to verify these two original incoming arcs.
All arithmetic is exact and uses Z[w] with w*w+w+1=0.
"""
import json
def add(A,B):return A[0]+B[0],A[1]+B[1]
def mul(A,B):
    a,b=A;c,d=B
    return a*c-b*d,a*d+b*c-b*d
def pow_mod(A,n,p):
    R=(1,0)
    while n:
        if n%2:R=tuple(x%p for x in mul(R,A))
        A=tuple(x%p for x in mul(A,A)); n//=2
    return R
def crt(a,b,p,r):return a+p*((b-a)*pow(p,-1,r)%r)
def norm(z):a,b=z;return a*a-a*b+b*b
def main():
    p,r=41,17851;w=p*r; exps=[42,17850]; rows=[]
    for ell in exps:
        xs=[]
        for t in (p,r):
            u=(15*pow(13,-1,t)%t,7*pow(13,-1,t)%t)
            phase=pow_mod(u,ell,t)
            xs.append(((phase[0]-1)%t,phase[1]%t))
        lift=tuple(crt(a,b,p,r) for a,b in zip(*xs))
        for j in range(3):
            a=add(lift,(j*w,0))
            if a!=(0,0) and a not in rows:break
        else:assert False
        assert all(tuple(t0%mod for t0 in a)==res for mod,res in zip((p,r),xs))
        rows.append(a)
    a,b=rows; c=add(b,(-a[0],-a[1]))
    det=mul(mul(a,b),c)
    assert norm(det)>0 and all(norm(z)<=20*w*w for z in rows)
    rank={k:1+int(any(x%k for x in a+b)) for k in (p,r)}
    # At p and r at least one of the two rows of the leaf block vanishes modulo the *full* O_E/k.
    # For split r the nonzero leaf must be a unit in both F_r-factors; check by its norm.
    for k in (p,r):
        assert any(all(x%k==0 for x in z) for z in (a,b))
        for z in (a,b):
            if any(x%k for x in z):assert norm(z)%k!=0
    assert rank=={41:1,17851:2}
    return dict(physical_labels=[p,r],displacements=exps,crt_modulus=w,leaf_deltas=rows,determinant=det,norm_det=norm(det),char0_rank=3,residue_rank=rank)
if __name__=='__main__':
    if not __debug__:raise RuntimeError('Run without -O')
    print(json.dumps(main(),sort_keys=True,indent=2))
