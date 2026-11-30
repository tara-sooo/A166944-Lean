#include <iostream>
#include <vector>
#include <numeric>
#include <cassert>
#include <cstdlib>
using namespace std;
long long md(long long x,long long m){return (x%m+m)%m;}
int main(int argc,char** argv){int R=argc>1?atoi(argv[1]):1000000;vector<int> f(R+2);for(int i=2;i<=R+1;i++)if(!f[i]){f[i]=i;if(1LL*i*i<=R+1)for(long long j=1LL*i*i;j<=R+1;j+=i)if(!f[j])f[j]=i;}
long long n=0,zero=0,twin=0,non=0,miss=0,maxg=0;int largest=0,largestp=0;long long checks=0;for(int A=6;A<=R;A+=6){int p=min(f[A-1],f[A+1]);bool tw=f[A-1]==A-1&&f[A+1]==A+1;twin+=tw;n++;int x=A;long long t=3-A/2;int moves=0;while(x>0){long long bt=1LL<<60;int bq=0;for(int side:{1,-1}){int v=x+side;while(v>1){int q=f[v];if(q>p)break;long long phase=side==1?0:q+2;long long tt=t+1+md(phase-t-1,2LL*q);if(tt<bt||(tt==bt&&q<bq)){bt=tt;bq=q;}while(v%q==0)v/=q;}}if(!bq)break;assert(moves||bq==p);x-=bq-1;t=bt;moves++;assert(2*t+x>=0);} if(A<=6000){int y=A;long long s=3-A/2;int idle=0;while(y&&idle<2*p){s++;int d=gcd((long long)(y+(s%2==0?1:-1)),s%2==0?s:s-2);int q=0;if(d==0)abort();if(d>1)q=f[d];if(q>0&&q<=p){y-=q-1;idle=0;}else idle++;}assert(y==x);checks++;}
if(x==0){zero++;largest=A;largestp=p;if(!tw){non++;if(non<=10)cout<<"counterexample "<<A<<" "<<p<<" "<<moves<<"\n";}}else if(tw){miss++;}maxg=max(maxg,(long long)A-x);}
cout<<"R "<<R<<" roots "<<n<<" twins "<<twin<<" zero "<<zero<<" non-twin-zero "<<non<<" twin-not-zero "<<miss<<" largest-zero "<<largest<<" p "<<largestp<<" tick_checks "<<checks<<" max_gain "<<maxg<<"\n";}
