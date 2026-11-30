#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
#include <cstdlib>
using namespace std;
using U=uint64_t;
int mod(long long n,int m){int r=n%m;return r<0?r+m:r;}
int main(int argc,char**argv){int P=argc>1?atoi(argv[1]):103;int cap=argc>2?atoi(argv[2]):100000000;vector<int> ps;for(int q=3;q<=P;q+=2){bool b=true;for(int d=3;d*d<=q;d+=2)if(q%d==0)b=false;if(b)ps.push_back(q);}assert(!ps.empty()&&ps.back()==P&&ps.size()<=64&&cap>=0&&cap<2000000000);constexpr int B=1<<18;vector<bool> reach(B+P+1);reach[0]=true;vector<U> mask(B);int last=0;long long cnt=0,roots=0,bad=0;int maxgain=0;long long tickchecks=0;bool closed=false;
for(int lo=0;lo<=cap/2;lo+=B){fill(mask.begin(),mask.end(),0);for(int j=0;j<(int)ps.size();j++){int q=ps[j];U m=U(1)<<j;for(int k=mod(-lo,q);k<B;k+=q)mask[k]|=m;for(int k=mod(1-lo,q);k<B;k+=q)mask[k]|=m;}
 if((int)reach.size()<lo+B+P+1)reach.resize(lo+B+P+1);
 for(int k=0;k<B&&lo+k<=cap/2;k++){int n=lo+k;if(n-last>(P-1)/2){closed=true;goto done;}if(!reach[n])continue;last=n;++cnt;U m=mask[k];while(m){int j=__builtin_ctzll(m);m&=m-1;reach[n+(ps[j]-1)/2]=true;}
  int A=2*n;if(A<6||A%6||1LL*A+1<1LL*P*P)continue;int lpf=0;for(int q:ps)if((A-1)%q==0||(A+1)%q==0){lpf=q;break;}if(lpf!=P)continue;++roots;int x=A;long long t=3-A/2;while(x){int bd=2*P+1,bq=0;for(int q:ps){int a=(x+1)%q==0?0:(x>2&&(x-1)%q==0?q+2:-1);if(a<0)continue;int d=1+mod(a-t-1,2*q);if(d<bd){bd=d;bq=q;}if(bd==1)break;}if(!bq)break;x-=bq-1;t+=bd;}if(roots<=1000||roots%1000==0){int y=A,idle=0;long long s=3-A/2;while(y&&idle<2*P){++s;long long g=gcd((long long)y+(s%2==0?1:-1),s%2==0?s:s-2);int q=0;for(int r:ps)if(g%r==0){q=r;break;}if(q){y-=q-1;idle=0;}else ++idle;}assert(y==x);++tickchecks;}if(!x){++bad;cout<<"counter "<<A<<'\n';}maxgain=max(maxgain,A-x);
 }
}
done: cout<<"p "<<P<<" closed "<<closed<<" max "<<2*last<<" positions "<<cnt<<" candidate roots "<<roots<<" bad "<<bad<<" max gain "<<maxgain<<" tick checks "<<tickchecks<<endl;
}
