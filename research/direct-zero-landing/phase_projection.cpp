#include <algorithm>
#include <climits>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

int main() {
    const vector<int> primes{3,5,7,11,13,17,19,23,29};
    constexpr int W = 19;
    for (int p : primes) {
        int M = 2;
        for (int q : primes) if (q <= min(W,p)) M *= q;
        const int K = (p+1)/2;
        vector<vector<unsigned char>> reach(K, vector<unsigned char>(M));
        vector<bool> has(K);
        fill(reach[0].begin(), reach[0].end(), 1);
        has[0] = true;
        int last = 0, count = 1;
        for (int x = 2; x-last < p; x += 2) {
            int idx = (x/2)%K;
            auto &dst = reach[idx];
            fill(dst.begin(), dst.end(), 0);
            has[idx] = false;
            vector<pair<int,int>> low, high;
            for (int q : primes) {
                if (q > p || q > x+1) break;
                int a = (x+1)%q == 0 ? 0 : x>2 && (x-1)%q == 0 ? q+2 : -1;
                if (a >= 0) (q <= W ? low : high).emplace_back(q,a);
            }
            bool anyprev = false;
            for (const auto *g : {&low,&high})
                for (auto [q,a] : *g) if (has[((x-q+1)/2)%K]) anyprev = true;
            if (!anyprev) continue;
            vector<int> d(M, INT_MAX);
            // Exact next event among tracked primes; ties go to the smaller prime.
            if (!low.empty()) {
                vector<unsigned char> ev(M,0);
                for (auto it=low.rbegin(); it!=low.rend(); ++it) {
                    auto [q,a] = *it;
                    for (int t=a; t<M; t+=2*q) ev[t]=q;
                }
                int anchor=0;
                while (!ev[anchor]) ++anchor;
                unsigned char res=0;
                int dt=0;
                for (int k=0; k<M; ++k) {
                    int t=anchor-k; if (t<0) t+=M;
                    int q=ev[t];
                    if (q) { res=reach[((x-q+1)/2)%K][t]; dt=0; }
                    int prev=t?t-1:M-1;
                    dst[prev]=res;
                    d[prev]=++dt;
                }
            }
            // Untracked prime q may fire at any parity-compatible time within
            // 2q ticks, strictly before the first tracked event. This relaxes
            // its phase consistency and all other untracked competition.
            for (auto [q,a] : high) {
                int hidx=((x-q+1)/2)%K;
                if (!has[hidx]) continue;
                const auto &v=reach[hidx];
                int anchor=-1;
                for (int t=a%2; t<M; t+=2) if (v[t]) { anchor=t; break; }
                if (anchor<0) continue;
                int dt=0;
                for (int k=0; k<M; ++k) {
                    int t=anchor-k; if(t<0) t+=M;
                    if (t%2==a%2 && v[t]) dt=0;
                    int prev=t?t-1:M-1;
                    ++dt;
                    if (dt<d[prev] && dt<=2*q) dst[prev]=1;
                }
            }
            if (find(dst.begin(),dst.end(),1)!=dst.end()) {
                has[idx]=true;
                last=x;
                ++count;
            }
        }
        cout << "p " << p << " M " << M << " max " << last << " positions " << count << '\n';
    }
}
