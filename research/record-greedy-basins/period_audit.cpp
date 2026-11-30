// g++ -O3 -std=c++17 -Wall -Wextra -Werror period_audit.cpp -o period_audit
// ./period_audit [largest prime, default 29]
#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <vector>
#include <string>
using U=uint32_t;using L=uint64_t;
U step(U q){return q%6==1?q-1:q+1;}
int main(int argc,char**argv){U limit=argc>1?std::stoul(argv[1]):29;assert(limit<=29);std::vector<U> ps;L P=1,baseP=1;std::vector<uint8_t> base;
 for(U p:{5u,7u,11u,13u,17u,19u,23u,29u}){if(p>limit)break;ps.push_back(p);P*=p;
  auto mark=[&](std::vector<uint8_t>&l,L start,U q){U a=0;while((6*a)%q!=1)++a;for(U s:{a,q-a})for(L k=(s+q-start%q)%q;k<l.size();k+=q)if(!l[k])l[k]=q;};
  if(p<=19){baseP=P;base.assign(baseP,0);for(U q:ps)mark(base,0,q);}
  std::vector<uint8_t> block(baseP);U ring[16]={},maxD=0;L at=0,zero=0,sum=0,sinks=0;
  for(L start=0;start<P;start+=baseP){block=base;for(U q:ps)if(q>19)mark(block,start,q);
   for(L i=0;i<baseP;++i){L k=start+i;U q=block[i],d=q?step(q)/6:0;assert(d<=k);U v=q?d+ring[(k-d)%16]:0;ring[k%16]=v;sum+=v;if(v>maxD){maxD=v;at=k;}if(v==k)zero=k;if(!q)++sinks;}}
  auto label=[&](L k){for(U q:ps)if((6*k+1)%q==0||(6*k+q-1)%q==0)return q;return 0u;};
  std::map<U,U> mult;L k=at;while(U q=label(k)){++mult[q];k-=step(q)/6;}assert(at-k==maxD);L expected=1;for(U q:ps)expected*=q-2;assert(sinks==expected);
  std::cout<<"p="<<p<<" period="<<6*P<<" max="<<6*maxD<<" source="<<6*at<<" end="<<6*k<<" zero_max="<<6*zero<<" mean="<<6.0*sum/P<<" sinks="<<sinks<<" maxword:";for(auto [q,n]:mult)std::cout<<" "<<q<<":"<<n;std::cout<<std::endl;
 }
}
