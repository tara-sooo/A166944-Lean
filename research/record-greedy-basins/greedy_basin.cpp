// Exact full-basin certificate for clock-reset least-prime descent on 6Z.
// g++ -O3 -std=c++17 -Wall -Wextra -Werror greedy_basin.cpp -o greedy_basin
// ./greedy_basin 30000000 15000000
#include <algorithm>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
#include <set>
#include <queue>
using U=uint32_t; using L=uint64_t;
static U least_trial(U n){ if(n<2) return 0; for(U q=2;L(q)*q<=n;++q) if(n%q==0)return q;return n; }
static U step(U q){ assert(q>=5&&(q%6==1||q%6==5));return q%6==1?q-1:q+1; }
int main(int argc,char**argv){
 U N=argc>1?std::stoul(argv[1]):30000000u, P=argc>2?std::stoul(argv[2]):15000000u;
 if(N%6||N<60||P<5||P>=N-6||N>1000000000u)throw std::runtime_error("invalid bounds");
 std::vector<U> spf(N+3); for(U q=2;q<=N+2;++q)if(!spf[q]){spf[q]=q;if(L(q)*q<=N+2)for(L m=L(q)*q;m<=N+2;m+=q)if(!spf[m])spf[m]=q;}
 auto lp=[&](U x){return std::min(spf[x-1],spf[x+1]);};
 U K=N/6;std::vector<U> root(K+1),last(K+1),size(K+1),maxinner(K+1); L roots=0,selected=0,selected_nodes=0,non_twin_bad=0,roots_bad=0,trial=0,closed_count=0; U M=0,ratio_b=0,ratio_x=0,max_b=0,max_q=0,max_q_x=0; double stretch=0;
 for(U k=1;k<=K;++k){U x=6*k,q=lp(x),d=step(q);assert(d<=x&&d%6==0);U y=x-d,b;
  if(!y){assert(q==x-1&&spf[x-1]==x-1&&spf[x+1]==x+1);b=x;++roots;}else{assert(L(q)*q<=L(x)+1);b=root[y/6];assert(b>0);}
  root[k]=b;last[b/6]=x;++size[b/6];if(y)maxinner[b/6]=std::max(maxinner[b/6],q);
  if(b<=P+1){M=std::max(M,x);++selected_nodes;if(y&&q>=b-1){++non_twin_bad;}}
  if(k<=10000||k%1009==0){assert(q==std::min(least_trial(x-1),least_trial(x+1)));++trial;}
 }
 for(U k=1;k<=K;++k)if(root[k]==6*k&&6*k<=P+1){U b=6*k,x=last[k];++selected;
  if(maxinner[k]>=b-1)++roots_bad;
  if(ratio_b==0||L(x)*ratio_b>L(ratio_x)*b){ratio_b=b;ratio_x=x;}
  double z=double(x-b)/std::sqrt(double(b));if(z>stretch){stretch=z;max_b=b;}
  if(maxinner[k]>max_q){max_q=maxinner[k];max_q_x=b;}
  L next=L(N)+6; L gap=next-x-1;if(gap*gap>next+1)++closed_count;
 }
 // A first unscanned descendant x>N of any selected root would have y<=M,
 // but x-y<=sqrt(x+1)+1. The function x-sqrt(x+1)-1 is increasing.
 L next=L(N)+6, gap=next-M-1;bool certified=gap*gap>next+1;
 // Independent exact reverse enumeration: q≡1 mod6 divides y or y-2;
 // q≡5 mod6 divides y or y+2. Trial-factor the three positive integers;
 // verify candidate parent using trial least factors, not the SPF table.
 L reverse_roots=0,reverse_nodes=0;
 auto factors=[](U v){std::set<U> out;for(U q=2;L(q)*q<=v;++q)if(v%q==0){out.insert(q);while(v%q==0)v/=q;}if(v>1)out.insert(v);return out;};
 for(U k=1;k<=K;++k)if(root[k]==6*k&&6*k<=P+1 && (6*k<=10000||k%997==0)){
  U b=6*k; std::set<U> seen{b};std::queue<U> todo;todo.push(b);
  while(!todo.empty()){U y=todo.front();todo.pop();std::set<U> qs=factors(y);auto a=factors(y-2),c=factors(y+2);for(U q:a)if(q%6==1)qs.insert(q);for(U q:c)if(q%6==5)qs.insert(q);
   for(U q:qs){if(q<5)continue;U x=y+step(q);if(std::min(least_trial(x-1),least_trial(x+1))!=q)continue;assert(x<=N&&root[x/6]==b);if(seen.insert(x).second)todo.push(x);}
  }
  assert(seen.size()==size[k]&&*seen.rbegin()==last[k]);++reverse_roots;reverse_nodes+=seen.size();
 }
 std::cout<<"N="<<N<<" P="<<P<<" roots_scanned="<<roots<<" selected_roots="<<selected<<" selected_nodes="<<selected_nodes<<" max_selected="<<M<<" all_A_closed="<<certified<<" individually_closed="<<closed_count<<" non_twin_high_labels="<<non_twin_bad<<" roots_with_high_label="<<roots_bad<<"\n";
 std::cout<<"max_ratio="<<double(ratio_x)/ratio_b<<" root="<<ratio_b<<" descendant="<<ratio_x<<" max_sqrt_stretch="<<stretch<<" root="<<max_b<<" descendant="<<last[max_b/6]<<" max_inner_label="<<max_q<<" root="<<max_q_x<<"\n";
 std::cout<<"trial_factor_checks="<<trial<<" complete_reverse_audit_roots="<<reverse_roots<<" complete_reverse_audit_nodes="<<reverse_nodes<<"\n";
 if(!certified||closed_count!=selected||non_twin_bad||roots_bad) return 2;
}
