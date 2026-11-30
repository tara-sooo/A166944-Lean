#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    constexpr int P = 101;
    vector<int> primes;
    for (int q = 3; q <= P; q += 2) {
        bool prime = true;
        for (int d = 3; d*d <= q; d += 2) if (q%d == 0) prime = false;
        if (prime) primes.push_back(q);
    }
    // Exact spatial reverse closure, ignoring clock. Index is y/2.
    vector<unsigned char> reachable(1, 1);
    for (int i = 0; i < (int)reachable.size(); ++i) {
        if (!reachable[i]) continue;
        int y = 2*i;
        for (int q : primes) if (y%q == 0 || (y >= 2 && (y-2)%q == 0)) {
            int j = i + (q-1)/2;
            if (j >= (int)reachable.size()) reachable.resize(j+1);
            reachable[j] = 1;
        }
    }
    int B = 2*((int)reachable.size()-1);
    long long count = 0, roots = 0, bad = 0;
    int max_gain = 0;
    for (auto v : reachable) count += v;
    // Every candidate with p(A)<=P and F(A)=0 must belong to this closure.
    // Independent tick oracle: no event-calendar or SPF implementation.
    for (int A = 6; A <= B; A += 6) {
        if (!reachable[A/2]) continue;
        int p = 0;
        for (int q : primes) if ((A-1)%q == 0 || (A+1)%q == 0) { p = q; break; }
        if (!p || 1LL*A+1 < 1LL*p*p) continue;
        ++roots;
        int x = A, idle = 0;
        long long t = 3-A/2;
        while (x && idle < 2*p) {
            ++t;
            int g = (int)std::gcd((long long)(x+(t%2==0?1:-1)), t%2==0?t:t-2);
            int q = 0;
            for (int v : primes) { if (v > p) break; if (g%v == 0) { q = v; break; } }
            if (q) { x -= q-1; idle = 0; } else ++idle;
        }
        if (!x) { ++bad; cout << "COUNTER " << A << ' ' << p << '\n'; }
        max_gain = max(max_gain, A-x);
    }
    cout << "P " << P << " B " << B << " reachable " << count
         << " candidate roots " << roots << " non-twin zeros " << bad
         << " max gain " << max_gain << '\n';
    return bad ? 1 : 0;
}
