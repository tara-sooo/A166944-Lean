// g++ -O3 -std=c++17 -Wall -Wextra -Werror locality_audit.cpp -o locality_audit
// ./locality_audit
#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <set>
#include <vector>
#include <cmath>
using U=uint32_t; using L=uint64_t;
U step(U q){return q%6==1?q-1:q+1;}
U trial(U n){if(n<2)return 0;for(U q=2;L(q)*q<=n;++q)if(n%q==0)return q;return n;}
int main(){
 const U N=60100002; std::vector<U> spf(N+2);for(U q=2;q<=N;++q)if(!spf[q]){spf[q]=q;if(L(q)*q<=N)for(L m=L(q)*q;m<=N;m+=q)if(!spf[m])spf[m]=q;}
 auto lp=[&](U x){return std::min(spf[x-1],spf[x+1]);};
 auto twin=[&](U x){return x&&spf[x-1]==x-1&&spf[x+1]==x+1;};
 for(U w:{5u,7u,11u,13u,17u,19u}){
 U P=6;for(U q=5;q<=w;++q)if(spf[q]==q)P*=q;
 std::vector<U> drop(P/6);U maxdrop=0;L sinks=1;for(U x=6;x<P;x+=6){U q=lp(x);if(q<=w){U d=step(q);assert(d<=x);drop[x/6]=d+drop[(x-d)/6];}else ++sinks;maxdrop=std::max(maxdrop,drop[x/6]);}
 L expect=1;for(U q=5;q<=w;++q)if(spf[q]==q)expect*=q-2;assert(expect==sinks);
 std::cout<<"period w="<<w<<" P="<<P<<" sinks="<<sinks<<" maxdrop="<<maxdrop<<"\n";
 auto T=[&](U x){return x-drop[(x%P)/6];};
 L oracle=0;for(U x=6;x<300000;x+=42){U y=x;while(y){U q=std::min(trial(y-1),trial(y+1));if(q>w)break;y-=step(q);}assert(T(x)==y);++oracle;}
 std::cout<<"trial_oracle="<<oracle<<"\n";
 if(w!=7&&w!=13&&w!=19)continue;
 for(U R:{100000u,1000000u,10000000u,30000000u}){
 U Q=std::max(w+1,U(std::ceil(std::pow(double(R),.25)))), Umax=U(std::floor(std::pow(double(R),.4))), Z=Q-1;
 const U end=2*R+3*(Umax+1+maxdrop)+12;assert(end<N);
 L roots=0,rough=0;for(U B=((R+5)/6)*6;B<=2*R;B+=6){if(twin(B))++roots;if(lp(B)>Z)++rough;}
 L chain[3]={},ends_rough[3]={},ends_twin[3]={};std::set<U> rt[3],tt[3];U maxgap=0;L independent=0;
 for(U x=((R+5)/6)*6;x<=end;x+=6){U a=x;for(unsigned k=0;k<3;++k){if(!a)break;U q=lp(a);if(q<Q||q>Umax||twin(a))break;U y=a-step(q),b=T(y);assert(a>b);maxgap=std::max(maxgap,y-b);
 if(x%1009==0){U v=y;while(v){U r=std::min(trial(v-1),trial(v+1));if(r>w)break;v-=step(r);}assert(v==b);++independent;}
 if(b>=R&&b<=2*R){++chain[k];if(lp(b)>Z){++ends_rough[k];rt[k].insert(b);}if(twin(b)){++ends_twin[k];tt[k].insert(b);}}
 a=b;}}
 std::cout<<"R="<<R<<" Q="<<Q<<" U="<<Umax<<" Z="<<Z<<" roots="<<roots<<" rough="<<rough<<" maxgap="<<maxgap<<" oracle="<<independent<<"\n";
 for(unsigned k=0;k<3;++k)std::cout<<" k="<<k+1<<" chains="<<chain[k]<<" rough_ends="<<ends_rough[k]<<" distinct_rough="<<rt[k].size()<<" twin_ends="<<ends_twin[k]<<" distinct_twins="<<tt[k].size()<<"\n";
 }
 }
}
