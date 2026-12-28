// Exact n=1 search in the family 25 times three of the first 102
// upper primes, minus 2. Products of two roots use 128 bits.
#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <stdexcept>
#include <vector>

using U = std::uint64_t;
using W = __uint128_t;
constexpr U B = U(1) << 36;
constexpr U Q = 6;
struct Root { U p, w, x, y, z; };
struct Edge { int a, b; };

void check(bool ok) { if (!ok) throw std::logic_error("census invariant"); }

int main() {
    std::vector<int> primes, palette;
    std::vector<bool> sieve(1<<18, true);
    sieve[0]=sieve[1]=false;
    for (U p=2; p<sieve.size(); ++p) if (sieve[p]) {
        primes.push_back(p);
        for (U m=p*p; m<sieve.size(); m+=p) sieve[m]=false;
        if (p>=7 && p<=3931 && sieve[p-2]) palette.push_back(p);
    }
    check(palette.size()==102);
    auto prime = [&](U x) {
        check(x<=B);
        for (U p: primes) {
            if (p*p>x) break;
            if (x%p==0) return false;
        }
        return x>=2;
    };
    std::vector<Root> rs;
    for (U u: palette) for (U v: palette) if (u<=v)
      for (U w: palette) if (v<=w) {
        U m=u*v*w, p=25*m-2;
        if (p>B/2 && p<=B && prime(p)) rs.push_back({p,m,u,v,w});
      }
    std::sort(rs.begin(),rs.end(),[](Root x,Root y){return x.p<y.p;});
    const int N=static_cast<int>(rs.size());
    std::vector<Edge> edges;
    for (int i=0; i<N; ++i) for (int j=i+1; j<N; ++j) {
        U p=rs[i].p, q=rs[j].p;
        check(p<q && p%30==23 && q%30==23 && (q-p)%Q==0);
        if (Q*(q-p)>p) break;
        edges.push_back({i,j});
    }
    auto raw = [&](Edge x,Edge y) {return W(rs[x.a].p)*rs[y.b].p;};
    auto shifted = [&](Edge x,Edge y) {return W(rs[x.a].w)*rs[y.b].w;};
    auto labels=edges;
    std::sort(labels.begin(),labels.end(),[&](Edge x,Edge y){
        return shifted(x,y)>shifted(y,x);
    });
    U distinct=0, mult=0, maxmult=0;
    for (std::size_t i=0; i<labels.size(); ++i) {
        if (!i || shifted(labels[i-1],labels[i])!=shifted(labels[i],labels[i-1])) {
            ++distinct;
            mult=0;
        }
        maxmult=std::max(maxmult,++mult);
    }
    std::sort(edges.begin(),edges.end(),[&](Edge x,Edge y){
        return raw(x,y)>raw(y,x);
    });
    W best=W(B)*B;
    std::array<int,4> hit{};
    // Raw slopes increase, with denominators in (B/2,B].
    // Any later area for the same left edge exceeds a quarter
    // of the current one. This stopping rule needs no floats.
    for (std::size_t i=0; i<edges.size(); ++i) {
        Edge x=edges[i];
        for (std::size_t j=i+1; j<edges.size(); ++j) {
            Edge y=edges[j];
            check(raw(x,y)>raw(y,x));
            W det=raw(x,y)-raw(y,x);
            if (det>=4*best) break;
            if (det>=best || shifted(x,y)==shifted(y,x)) continue;
            if (x.a==y.a || x.a==y.b || x.b==y.a || x.b==y.b) continue;
            hit={x.a,x.b,y.a,y.b};
            best=det;
        }
    }
    check(best<(W(1)<<64));
    std::cout << "roots " << N << "\nrows " << edges.size() << "\nlabels "
              << distinct << "\nmax_multiplicity " << maxmult << "\narea " << U(best) << "\n";
    for (auto i: hit) {
        Root r=rs[i];
        std::cout << "root " << r.p << ' ' << r.w << ' ' << r.x << ' ' << r.y << ' ' << r.z << '\n';
    }
}
