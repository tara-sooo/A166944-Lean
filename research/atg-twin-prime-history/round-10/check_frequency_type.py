#!/usr/bin/env python3
"""Exact finite checks for same-direction frequency interpolation.

The six roots are the already verified R09 finite.md fixture. This script
uses only their given values, gcd of known coordinates, and integer products;
it does not search for other primes, infer unknown factorisations, or verify
any analytic/adelic limit. Python 3.10+; deterministic JSON on stdout.
"""
from collections import Counter, defaultdict
from itertools import combinations, combinations_with_replacement, product
from math import factorial, gcd, prod
import json

P = (39558124673, 42084519173, 42180762773,
     42973214573, 45717715073, 45822267473)
Q = 6


def check(condition, description):
    if not condition:
        raise AssertionError(description)


def label(a, b):
    x, y = a + 2, b + 2
    g = gcd(x, y)
    return (x // g, y // g), g


def egcd(a, b):
    """Return (g,x,y) with ax+by=g for nonnegative a,b."""
    if b == 0:
        return a, 1, 0
    g, x, y = egcd(b, a % b)
    return g, y, x - (a // b) * y


def gcd_bezout(values):
    g, coefficients = 0, []
    for a in values:
        d, x, y = egcd(g, a)
        coefficients = [x * c for c in coefficients] + [y]
        g = d
    check(sum(a * c for a, c in zip(values, coefficients)) == g, 'Bezout sum')
    check(all(a % g == 0 for a in values), 'integer quotient recovery')
    return g


def det(a, b):
    return a[0] * b[1] - a[1] * b[0]


def dot(a, b):
    return a[0] * b[0] + a[1] * b[1]


def fixture():
    W = defaultdict(list)
    for a, b, c in combinations(P, 3):
        i, g1 = label(a, b)
        j, g2 = label(a, c)
        W[i, j].append((g1, g2))
    E = tuple(sorted(W))
    I = tuple(sorted({i for i, j in E}))
    J = tuple(sorted({j for i, j in E}))
    check((len(E), len(I), len(J), sum(map(len, W.values()))) == (19, 8, 7, 20), 'fixture counts')
    check(sorted(map(len, W.values())) == [1] * 18 + [2], 'one repeated shape')
    for labels in (I, J):
        for a, b in combinations(labels, 2):
            check(0 < Q * abs(det(a, b)) <= a[0] * b[0], 'exact close-ratio bound')
    return W, E, I, J


def norm_sq(v, D):
    u, w = v
    return sum((u ** (D - k) * w ** k) ** 2 for k in range(D + 1))


def compressed_weights(W, E, D1, D2):
    w, raw_norm, compressed_norm = {}, 0, 0
    for i, j in E:
        values = [g ** (2 * D1) * h ** (2 * D2) for g, h in W[i, j]]
        w[i, j] = gcd_bezout(values)
        if D1 == D2:
            check(w[i, j] == gcd(*(g * h for g, h in W[i, j])) ** (2 * D1), 'common gcd degree')
        outside_norm = norm_sq(i, D1)**2 * norm_sq(j, D2)**2
        raw_norm += sum(a*a for a in values) * outside_norm
        compressed_norm += w[i, j]**2 * outside_norm
    check(raw_norm >= compressed_norm > 0, 'original >= compressed squared norm')
    return w, raw_norm > compressed_norm


def axis(labels, freq, D):
    labels = tuple(sorted(labels, key=lambda i: (-freq.get(i, 0), i)))
    n = [freq.get(i, 0) for i in labels]
    m = len(labels)
    check(D >= m - 1, 'degree range')
    L = sum(min(n[i], n[j]) for i, j in combinations(range(m), 2))
    check(L == sum(i * a for i, a in enumerate(n)), 'rank identity')
    for i, a in enumerate(n):
        exp = i * a + sum(n[i+1:])
        check(exp == sum(min(a, b) for k, b in enumerate(n) if k != i), 'exact exponent')
        check(exp <= (m - 1) * a <= D * a, 'nonpositive denominator exponent')

    bezout = []
    diag = {}
    for j, (u, v) in enumerate(labels):
        g, l, r = egcd(u, v)
        check(g == 1 and l * u + r * v == 1, 'primitive linear form')
        bezout.append((l, r))
        for i, label_i in enumerate(labels):
            prefix = prod(det(k, label_i) for k in labels[:j])
            val = dot(bezout[j], label_i) ** (D - j) * prefix
            if j > i:
                check(val == 0, 'same-direction triangular zero')
            elif j == i:
                check(val == prefix != 0, 'signed diagonal value')
                diag[label_i] = abs(val)
    denominator_credit = prod(label_i[0] ** (2 * (D - m + 1) * n_i)
                              for label_i, n_i in zip(labels, n))
    return labels, diag, L, denominator_credit


def types(s):
    for N in (1, 2, 3):
        for word in combinations_with_replacement(range(s), N):
            counts = Counter(word)
            yield tuple(counts.get(i, 0) for i in range(s)), word
    # More nonuniform full-support types, not just tiny types with zeros.
    for i in range(s):
        yield tuple(7 if j == i else 1 + j % 3 for j in range(s)), None
    yield tuple(1 + (i * 7) % 11 for i in range(s)), None
    yield tuple(1 for _ in range(s)), None


def check_words(word, E, labels1, labels2):
    for axis_i, labels in enumerate((labels1, labels2)):
        ranks = {key: i for i, key in enumerate(labels)}
        xs = tuple(ranks[E[e][axis_i]] for e in word)
        # Each of the two opposite legs uses exactly this condition.
        survives = [ys for ys in product(*(range(x+1) for x in xs)) if sum(ys) == sum(xs)]
        check(survives == [xs], 'diagonal sum projection (both independent legs)')


def main():
    W, E, I, J = fixture()
    result = {'roots_from_R09': len(P), 'actual_triples': 20, 'cells': len(E),
              'axis_sizes': [len(I), len(J)], 'Q': Q, 'degree_pairs': []}
    for D1, D2 in ((7, 6), (14, 14), (9, 8)):
        weights, raw_strict = compressed_weights(W, E, D1, D2)
        tested = strict = nonuniform = full_support = word_checks = 0
        order1, order2 = set(), set()
        min_positive_slack_units = None
        # The actual X coordinates on mutually orthogonal centre tags.
        X = {e: weights[e] * e[0][0] ** (2*D1) * e[1][0] ** (2*D2) for e in E}
        sum_X_sq = sum(x*x for x in X.values())
        for n, word in types(len(E)):
            N = sum(n)
            check(N > 0, 'nonempty type')
            f1, f2 = Counter(), Counter()
            for (i, j), count in zip(E, n):
                f1[i] += count
                f2[j] += count
            labels1, r1, L1, den1 = axis(I, f1, D1)
            labels2, r2, L2, den2 = axis(J, f2, D2)
            order1.add(labels1); order2.add(labels2)
            if word is not None:
                check_words(word, E, labels1, labels2)
                word_checks += 2
            cprod = prod((weights[e] * r1[e[0]]**2 * r2[e[1]]**2) ** k
                         for e, k in zip(E, n))
            xprod = prod(X[e] ** k for e, k in zip(E, n))
            check(cprod * Q**(2*(L1+L2)) * den1 * den2 <= xprod,
                  'full exact witness-gcd product with denominator and gap slack')
            # The finite multinomial counterpart of the Gibbs norm lower bound.
            cardinal = factorial(N) // prod(factorial(k) for k in n)
            check(cardinal * xprod**2 <= sum_X_sq**N, 'multinomial norm lower bound')
            if L1 + L2 > 0:
                check(cprod < xprod, 'strict integer gap when two labels in a marginal')
                strict += 1
                if min_positive_slack_units is None or 2*(L1+L2) < min_positive_slack_units:
                    min_positive_slack_units = 2*(L1+L2)
            if len(set(n)) > 1:
                nonuniform += 1
            if all(k > 0 for k in n):
                full_support += 1
            tested += 1
        result['degree_pairs'].append({'D': [D1,D2], 'types': tested,
            'strict_positive_gap_types': strict, 'nonuniform_types': nonuniform,
            'full_support_types': full_support, 'axis_word_checks': word_checks,
            'horizontal_orders': len(order1), 'vertical_orders': len(order2),
            'least_positive_gap_exponent_in_Q': min_positive_slack_units,
            'raw_norm_strictly_larger': raw_strict})
    print(json.dumps(result, indent=2, sort_keys=True))

if __name__ == '__main__':
    main()
