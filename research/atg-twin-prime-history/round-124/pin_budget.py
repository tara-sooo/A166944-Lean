"""Outward rational strip bounds on the original R123 pin set."""
import json
import sys
from fractions import Fraction as Q
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "round-123"))
import credit as prev

require, old, up, dec = prev.require, prev.old, prev.up, prev.dec
delta, u = prev.delta, prev.u
half = Q(1, 2)
a0 = Q(72391, 100000)
mult = Q(4094, 1000)
cuts = [195,190,185,185,180,175,170,170]


def lower(q):
    return -up(-q, 10**15)


def low_decimal(q):
    return "-" + dec(-q) if q < 0 else dec(-up(-q))


def pos(q):
    return max(Q(0), q)


def strip(l, h, z):
    require(delta<=l<h<=Q(".08") and z>=h+Q(".08") and 6*z>1,
            "pin and cofactor separation")
    require(2*z<half-h and half-l<4*z and 1-l-3*z<=Q(".45"),
            "sieve interval, largest cofactor slot")
    require(1-l-3*z<=Q(".46") and 1-4*z<Q(1,3),"six slots")
    f = 2*a0/(half-l)*lower(old.log_lower((half-h)/z-1))
    # Loss on an ordered cofactor with two primes.
    first = min(h,Q(".04"))
    a = u-h
    two = first/2*(1/a+1/(a+first))
    two += pos(h-Q(".04"))/(2*(1-u-h)*u)

    # Projection volumes and lower bounds on the retained moments.
    C, c = u-l-2*z, u-h-2*z
    U, w = 1-l-4*z, 1-h-4*z
    require(c>0 and w>0 and 2*C<U and 2*c<w, "short edge range")
    e3 = c*(2*(1-h-3*z)/3-5*C/12)
    top3 = ((u-l)/2)**2*(1-u)
    gain3 = z*e3/top3
    three = C**2/(4*z*z*(1-h-2*z))*(1-gain3)
    gain4 = z**2*Q(3,10)*w**2/((1-l)/4)**4
    den = 144*z**3*(1-h-3*z)
    four = U**3/den*(1-gain4)
    gain5 = z**3*pos(1-h-5*z)**2/3/((1-l)/5)**5
    five = pos(1-l-5*z)**4/(2880*z**4*w)*(1-gain5)

    # Pay for both the positive part and the positive change, using their max.
    b = Q(5,2) if l<Q(".04") else Q(201,100)
    gain_wedge = z*z*c*(w-Q(4,5)*C)/((1-l)/4)**4
    require(all(0<=r<1 for r in (gain3,gain4,gain5,gain_wedge)), "moment gains")
    star = pos(3*C-U)
    wedge = 24*C**3*(1-gain_wedge)
    triple = 6*C**3+2*star**3
    late = 16*pos(Q(".54")-3*z)**3
    adverse5 = (b*wedge+(8-3*b)*triple+late)/den
    adverse6 = 60*five
    return [f]+[mult*q for q in [two,three,four,five,adverse5,adverse6]]


def transfer():
    import pair_budget as pair
    import product_cost
    m,_ = product_cost.certify()
    small = m.pop("X")
    h = pair.h
    t = {k:v*Q(411,600) for k,v in pair.fourier().items()}
    rows = []
    for j in (34,37,38,39,40,41,42):
        y = 5*(h*t[j-1]+h*h*t[j-2])
        e = sum(m.values())+2*t[j]+2*h*t[j-1]+y
        tail = 36*(h*h/2*t[j-2]+h**3/3*t[j-3])
        full = e+small+tail
        if j==40:
            require(full<Q(".00322"),"combined transfer cost")
            require(prev.beta+Q("5.147")-full-Q("5.68")>Q(".0158"),"transfer margin")
        if j in (39,41):
            total = e if j==39 else full
            require(total<Q(".001") and prev.beta+Q("5.147")-total-Q("5.68")>Q(".018"),
                    "common margin")
        rows.append(dict(J=j,pair_version=dec(e),triple_tail=dec(tail),combined=dec(full)))
    return dict(pair_small=dec(sum(m.values()),27),triple_small=dec(small,27),
                original_34=dec(m["B"]+t[34]),budgets=rows)


def certify():
    prev.response()
    require(4+prev.extra(Q(1,16))<mult,"partner")
    require(a0<old.log_lower(Q(33,16)),"ordinary mass")
    point = delta
    total = [Q(0)]*7
    regions = []
    worst = Q(100)
    n = 0
    for i,cut in enumerate(cuts,1):
        end = Q(i,100)
        step = Q(1,4000)
        z = Q(cut,1000)
        minimum = Q(100)
        sub = Q(0)
        while point < end:
            nxt = min(end,point+step)
            vals = strip(point,nxt,z)
            net = vals[0]-sum(vals[1:])
            minimum = min(minimum, net)
            mass_lo = lower(old.log_lower(nxt/point))
            mass_hi = up(old.log_upper(nxt/point),10**15)
            scaled = [lower(2*mass_lo*vals[0])]+[up(2*mass_hi*r,10**15) for r in vals[1:]]
            total = [x+y for x,y in zip(total,scaled)]
            sub += scaled[0]-sum(scaled[1:])
            n += 1
            point = nxt
        worst = min(worst, minimum)
        regions.append(dict(t_end=str(end),z=str(z),pin_floor=low_decimal(minimum),
                            two_orientations_floor=low_decimal(sub)))
    credit = total[0]-sum(total[1:5])
    net = credit-sum(total[5:])
    require(n==319 and worst>Q(".01"),"per-prime margin")
    require(total[5]+total[6]<Q(".426")*credit, "relative cost")
    require(credit>Q("8.9634") and total[5]<Q("3.79887") and total[6]<Q(".01761"),
            "separate estimates")
    require(net>Q("5.147"), "global margin")
    return dict(strips=n,regions=regions,minimum_pin_floor=low_decimal(worst),
                sieve_lower=low_decimal(total[0]),loss_upper=[dec(x) for x in total[1:5]],
                credit_lower=low_decimal(credit),five_upper=dec(total[5]),six_upper=dec(total[6]),
                combined_lower=low_decimal(net),transfer=transfer())


if __name__ == "__main__":
    print(json.dumps(certify(),indent=2))
