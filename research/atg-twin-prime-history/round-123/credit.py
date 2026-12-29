"""R123. Rational bounds for the response of the square, and the missed sum."""
from fractions import Fraction as Q
from math import factorial
import json
from pair_budget import old, up, require, dec, delta, v, u

half = Q(1,2)
a = Q(72391,100000)
cost = Q(411,100)
beta = 2*(1-old.log_upper(Q(33,16)))


def down(t):
    return -up(-t,10**15)


def floor_dec(t):
    return str(-up(-t))


def extra(b,k=Q(4)):
    # Bound 2/(1/2-t) by its chord on [v,b]. Integrate against k^2 (b-t).
    return k*k*(b-v)**2 * (2/(half-v)+1/(half-b))/3


def response():
    require(a < old.log_lower(Q(33,16)), "ordinary A mass")
    require(4+extra(Q(1,16)) < cost, "P+A upper")
    e, c, b = Q(8,100), Q(13,100), Q(7,100)
    slope = 4*(1-c)
    k = slope+c/e
    require(v<b<e<Q(1,4) and slope*e+c==k*e and slope/4+c==1,"response nodes")
    start = k*e
    late = old.log_upper(Q(3,4)/u) - (u-Q(1,4))
    middle = (old.log_upper((1-e)/(Q(3,4)*start))/(slope+c)**2 +
              c/(slope*(slope+c))*(1-1/start))
    g = (old.log_upper((1-v)/(1-b))/(k*k*b) +
         old.log_upper(e*(1-b)/((1-e)*b))/(k*k)+middle+late)
    s = 4+c*c*(1/e-4)+extra(b,k)
    aa = 2*s*g
    raw = 2*(1-old.log_lower(Q(33,16)))+aa
    old34 = raw + Q("0.000152781405") + Q("0.000088208436")
    require(old34<Q(3381,1000), "raw upper")
    return dict(abs_partner=dec(4+extra(Q(1,16))), w_upper=dec(s),
                g_upper=dec(g), AA_upper=dec(aa), R_upper=dec(raw),
                R34_upper=dec(old34))


def slab(lo,hi,z):
    require(delta <= lo < hi <= Q(8,100) and z>=hi+Q(8,100)
            and 6*z>1 and 2*z<half-hi and half-lo<4*z,
            "pin, pair, factor count, linear sieve")
    f = 2/(half-lo)*down(old.log_lower((half-hi)/z-1))
    # Terminal loss for two cofactor primes, then the three-slot and full tails.
    a0 = u-hi
    two = min(hi,Q(4,100))/a0 + max(0,hi-Q(4,100))/(a0*(1-hi))
    three = max(0,u-lo-2*z)**2/(4*z*z*(1-hi-2*z))
    loss = [two,three]
    for k in (4,5):
        low = 1-hi-(k-1)*z
        require(low>0,"last coordinate")
        loss.append(max(0,1-lo-k*z)**(k-1) /
                    (factorial(k)*factorial(k-1)*z**(k-1)*low))
    mass_lo = down(old.log_lower(hi/lo))
    mass_hi = up(old.log_upper(hi/lo),10**15)
    return [down(2*mass_lo*a*f)] + [up(2*mass_hi*cost*r,10**15) for r in loss]


def main():
    point = delta
    totals = [Q(0)]*5
    blocks = []
    count = 0
    for i,h in enumerate([195,190,185,185,180,175,170,170],1):
        z = Q(h,1000)
        limit = Q(i,100)
        tmp = [Q(0)]*5
        while point<limit:
            next_point = min(limit,point+Q(1,4000))
            vals = slab(point,next_point,z)
            tmp = [x+y for x,y in zip(tmp,vals)]
            count += 1
            point = next_point
        totals = [x+y for x,y in zip(totals,tmp)]
        blocks.append(dict(end=str(limit),z=str(z),net_lower=floor_dec(tmp[0]-sum(tmp[1:]))))
    credit = totals[0]-sum(totals[1:])
    require(credit>Q(815,100), "credit threshold")
    obstruction = beta+credit-8-Q("0.005665000088")
    require(obstruction>Q(69,100), "deletion fails")
    print(json.dumps(dict(response=response(), intervals=count, bands=blocks,
                          sieve_lower=floor_dec(totals[0]),loss_upper=[dec(t) for t in totals[1:]],
                          credit_lower=floor_dec(credit), S_minus_AA_lower=floor_dec(obstruction)),indent=2))


if __name__=="__main__":
    main()
