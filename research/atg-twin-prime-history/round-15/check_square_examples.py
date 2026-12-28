"""Only re-evaluate the supplied finite factorizations and Pell seed."""
from collections import Counter
from math import isqrt, prod
import json

children = {5:[7],7:[5],11:[13],13:[11],17:[19],19:[17],23:[5,5],
            167:[13,13],223:[13,17]}
for q, qs in children.items():
    assert prod(qs) == q - (2 if q%6==1 else -2)
def gamma_list(qs):
    return [r for q in qs for r in [q]+children[q]]
cases = [(1,[],True),(5,[5],True),(35,[5,7],True),(143,[11,13],True),
         (167,[167],False),(169,[13,13],True),(221,[13,17],True),
         (223,[223],False),(6875,[11,5,5,5,5],True),(6877,[13,23,23],True)]
rows=[]
for n,qs,want in cases:
    assert prod(qs)==n
    f=prod(r for q in qs for r in children[q])
    second=prod(gamma_list(gamma_list(qs)))
    square=isqrt(second)**2==second
    core=prod(q for q,c in Counter(qs).items() if c%2==1)
    assert square==want
    rows.append(dict(n=n,input_core=core,F_fixed=f==n,double_iterate=second,is_square=square))
assert 13*23**2-11*25**2==2
print(json.dumps(rows,indent=2))
