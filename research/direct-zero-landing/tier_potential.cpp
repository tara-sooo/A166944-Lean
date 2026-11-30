// Exact capacities of uninterrupted low-cutoff MIN blocks.
// k=0,1,2,4 measures 2T-kD (k=1 is twice height gain).
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
int main(int argc,char**argv){
 int maxw=argc>1?atoi(argv[1]):11;
 assert(maxw<=13);
 for(int w:{3,5,7,11,13}){
  if(w>maxw)break;
  vector<int> ps;int M=2;
  for(int q=3;q<=w;q+=2){bool b=true;for(int d=3;d*d<=q;d+=2)if(q%d==0)b=false;if(b){ps.push_back(q);M*=q;}}
  int K=(w+1)/2;
  size_t n=size_t(K)*M;
  vector<array<int,4>> V(n);
  vector<int> D(n);array<int,4> maxv{};int maxD=0;long long audits=0;
  constexpr array<int,4> ks{0,1,2,4};
  for(int x=2;x<M;x+=2){vector<pair<int,int>> G;for(int q:ps){if((x+1)%q==0)G.emplace_back(q,0);else if((x-1)%q==0)G.emplace_back(q,q+2);}
   for(int t=0;t<M;t++){
    size_t i=size_t((x/2)%K)*M+t;D[i]=0;V[i]={};
    if(!G.empty()){
     int best=2*w+1,q0=0;for(auto [q,a]:G){int d=(a-t-1)%(2*q);if(d<0)d+=2*q;++d;if(d<best){best=d;q0=q;}}
     int y=x-q0+1;assert(y>=0);size_t j=size_t((y/2)%K)*M+(t+best)%M;
     D[i]=q0-1+D[j];maxD=max(maxD,D[i]);
     for(int l=0;l<4;l++){V[i][l]=max(0,2*best-ks[l]*(q0-1)+V[j][l]);maxv[l]=max(maxv[l],V[i][l]);}
    }
    if(w<=7 || (1LL*(x/2)*M+t)%100003==0){
     int z=x,s=t,idle=0,last=0;array<int,4> a{};
     while(idle<2*w){++s;int g=gcd(z+(s%2==0?1:-1),s%2==0?s:s-2);int r=0;for(int q:ps)if(g%q==0){r=q;break;}
      if(!r){++idle;continue;}idle=0;z-=r-1;last=x-z;for(int l=0;l<4;l++)a[l]=max(a[l],2*(s-t)-ks[l]*last);
     }
     assert(D[i]==last && V[i]==a);++audits;
    }
   }
  }
  cout<<w<<' '<<M<<' '<<maxD;for(auto v:maxv)cout<<' '<<v;cout<<' '<<audits<<endl;
 }
}
