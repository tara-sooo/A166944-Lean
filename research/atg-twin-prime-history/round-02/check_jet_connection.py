from fractions import Fraction as F
from functools import reduce
from math import prod
import json
from incident_coordinates import old,diamond
D=(-2,-1,0,1,2)
def mul(a,b):
 r=[F(0)]*(len(a)+len(b)-1)
 for i,v in enumerate(a):
  for j,w in enumerate(b):r[i+j]+=v*w
 return r
def polypow(a,n):
 return reduce(mul,[a]*n,[F(1)])
def plus(a,b,c=1):
 n=max(len(a),len(b));return [(a[i] if i<len(a) else 0)+c*(b[i] if i<len(b) else 0) for i in range(n)]
def ev(a,x):
 return reduce(lambda y,k:y*x+k,a[::-1],F(0))
def jets(n):
 U=[F(0)];J=[F(0)]
 for t in D:
  q=reduce(mul,[[-v,1] for v in D if v!=t],[F(1)])
  base=polypow(q,n)
  shift=reduce(lambda a,b:plus(a,b),[ [x*c for x in polypow([t,1],i)] for i,c in enumerate(base)],[0])
  inv=[1/shift[0]]
  for i in range(1,n):inv.append(-sum(shift[j]*inv[i-j] for j in range(1,i+1))/shift[0])
  term=mul(base,reduce(lambda a,b:plus(a,b),[[x*c for x in polypow([-t,1],i)] for i,c in enumerate(inv)],[0]))
  U=plus(U,term,int(t in (0,-2,2)));J=plus(J,term,t)
 P=plus([F(0),F(1)],J,-1)
 for pol in (U,J,P):
  for c in pol:assert (24**n*12**(n-1))%c.denominator==0
 return U,J,P
# group coordinates A,B0,B1,C0,C1
I=(0,0,0,0,0)
def mm(x,y):
 a,b,c,d,e=x;f,g,h,i,j=y
 return a+f,b+g,c+h,d+i+a*g,e+j+a*h
def mi(x):
 a,b,c,d,e=x;return -a,-b,-c,a*b-d,a*c-e
def mod(x,m):
 return tuple(int(F(i).numerator*pow(int(F(i).denominator),-1,m)%m) for i in x)
def sig(x,p):return 1 if x%p==1 else -1
def token(x,p):
 s=sig(x,p);assert x%p==s%p
 e=p-old.d(p);k=(x-s)//p
 return -1,-e,p,s+e,p*(k-1)
w,J=160,936;labels,_=old.graph(w,J)
edges=[(x,p,x-old.d(p)) for x,l in labels.items() for p in l if x-old.d(p) in labels]
d=diamond(); S=d["top"]; pp=d["labels_plus"]; rr=d["labels_minus"]
tested=0
for a in range(1,6):
 U,K,P=jets(a)
 def V(x):return ev(U,x),ev(K,x),ev(P,x),0,0
 cache={x:V(x) for x in labels}
 def actual(x,p):return mm(cache[x],mi(cache[x-old.d(p)]))
 for x,p,y in edges:
  assert mod(actual(x,p),p**a)==mod(token(x,p),p**a);tested+=1
 for qs in (pp,rr):
  x=S;cache[x]=V(x)
  for p in qs:x-=old.d(p);cache[x]=V(x)
 target=mm(cache[S],mi(cache[x]))
 for place in pp+rr:
  for qs in (pp,rr):
   t=S;out=I;exact=I
   for p in qs:
    m=actual(t,p);out=mm(out,token(t,p) if p==place else m);exact=mm(exact,m);t-=old.d(p)
   assert exact==target and mod(out,place**a)==mod(target,place**a)
 def word(qs):
  g=I;t=S
  for p in qs:g=mm(g,token(t,p));t-=old.d(p)
  return g
 assert word(pp)!=word(rr)
x,y=token(S,pp[0]),token(S,rr[0]);comm=mm(mm(x,y),mm(mi(x),mi(y)))
assert comm==(0,0,0,-2,pp[0]-rr[0])
print(json.dumps({'cut':{'w':w,'J':J,'vertices':len(labels),'edges':len(edges)},
 'precision_range':[1,5],'exact_edge_token_mod_checks':tested,
 'diamond_places':pp+rr,'all_40_separate_place_walk_comparisons':True,
 'nominal_plus_minus_commutator':comm,'whole_nominal_path_equality':False,
 'all_global_path_products_equal':True},indent=2))
