#include <algorithm>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;
using U=uint64_t;
struct Slot{vector<U> masks; vector<int> live; vector<unsigned char> seen; Slot(int M,int E):masks(M*E),seen(M){} void clear(){fill(masks.begin(),masks.end(),0);fill(seen.begin(),seen.end(),0);live.clear();}};
struct Gate{int q,a,i;};
int mod(int a,int b){int r=a%b;return r<0?r+b:r;}
U rotback(U a,int d,int r,U full){d%=r;return d?((a>>d)|(a<<(r-d)))&full:a;}
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):31,W=argc>2?atoi(argv[2]):7,limit=argc>3?atoi(argv[3]):100000;assert(p<=61);vector<int> ps,extra;int M=2;for(int q=3;q<=p;q+=2){bool prime=true;for(int d=3;d*d<=q;d+=2)if(q%d==0)prime=false;if(prime){ps.push_back(q);if(q<=W)M*=q;else extra.push_back(q);}}
int E=extra.size(),K=(p+1)/2;vector<U> full;for(int r:extra)full.push_back((U(1)<<r)-1);vector<Slot> R;for(int k=0;k<K;k++)R.emplace_back(M,E);for(int t=0;t<M;t++){R[0].live.push_back(t);R[0].seen[t]=1;copy(full.begin(),full.end(),R[0].masks.begin()+t*E);}int last=0,positions=1;long long edges=0, root_any=0, root_canonical=0;vector<U> allow(E),tmp(E);vector<int> bd(M),bq(M);
for(int x=2;x<=limit&&x-last<p;x+=2){auto &dst=R[(x/2)%K];dst.clear();vector<Gate> gs;int lpf=p+1;for(int q:ps){if(q>x+1)break;int a=(x+1)%q==0?0:x>2&&(x-1)%q==0?q+2:-1;if(a<0)continue;lpf=min(lpf,q);int i=q<=W?-1:int(lower_bound(extra.begin(),extra.end(),q)-extra.begin());gs.push_back({q,a,i});}if(gs.empty())continue;
 bool any=false;for(auto g:gs)if(!R[((x-g.q+1)/2)%K].live.empty())any=true;if(!any)continue;
 for(int s=0;s<M;s++){bd[s]=1000000;bq[s]=0;for(auto g:gs)if(g.i<0){int d=1+mod(g.a-s-1,2*g.q);if(d<bd[s]){bd[s]=d;bq[s]=g.q;}}}
 for(auto g:gs){const auto &src=R[((x-g.q+1)/2)%K];if(src.live.empty())continue;for(int d=1;d<=2*lpf;d++){
  allow=full;for(auto h:gs)if(h.i>=0){U &m=allow[h.i];if(h.q==g.q)m=U(1)<<(h.a%h.q);else for(int j=(g.a-h.a)&1;j<d;j+=2){if(j==0&&h.q>g.q)continue;m &= ~(U(1)<<((h.a+j)%h.q));}}
  if(find(allow.begin(),allow.end(),0)!=allow.end())continue;
  for(int t:src.live){if((t&1)!=(g.a&1))continue;int s=mod(t-d,M);if(g.i<0){if(bd[s]!=d||bq[s]!=g.q)continue;}else{if(bd[s]<=d)continue;} // tracked labels all smaller
   bool ok=true;for(int i=0;i<E;i++){tmp[i]=src.masks[t*E+i]&allow[i];if(!tmp[i]){ok=false;break;}}if(!ok)continue;
   ++edges;if(!dst.seen[s]){dst.seen[s]=1;dst.live.push_back(s);}for(int i=0;i<E;i++)dst.masks[s*E+i]|=rotback(tmp[i],d,extra[i],full[i]);
  }
 }}
 if(!dst.live.empty()){last=x;++positions;
 if(x%6==0 && 1LL*x+1>=1LL*p*p && lpf==p){++root_any;int t=3-x/2,s=mod(t,M);bool ok=dst.seen[s];for(int i=0;i<E&&ok;i++)ok=(dst.masks[s*E+i]>>mod(t,extra[i]))&1;if(ok)++root_canonical;cout<<"candidate "<<x<<" canonical "<<ok<<" phases "<<dst.live.size()<<'\n';}
}
}
cout<<"p "<<p<<" W "<<W<<" M "<<M<<" last "<<last<<" positions "<<positions<<" closed "<<(limit-last>=p)<<" root_any "<<root_any<<" root_canonical "<<root_canonical<<" edges "<<edges<<endl;
}
