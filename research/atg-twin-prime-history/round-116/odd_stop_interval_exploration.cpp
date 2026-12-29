// Exact integer endpoint tests and upward rational-box volume bound.
// No floating comparison is used in the bound.  The implementation is
// exploratory until its returned integral bound is below the target.
#include <bits/stdc++.h>
using namespace std; using I=__int128_t; using U=unsigned long long;
const int N=100000000, AA=12479000, CC=24999000, BB=62400000,
         GAP=AA+2*CC-BB, WW=BB/3;
const U Q=1000000000000000ULL;
template<int J> struct Box {array<int,J> l,u; U weight; bool operator<(const Box&o)const{return weight<o.weight;}};
U mulup(U a,U b,U c){if(!a||!b)return 0;return (U)(((I)a*b+c-1)/c);}
bool recloop(const int* t,int n,int i,int a,int b,int c){
 if(a<0||b<0||c<0)return false;if(i==n)return true;int v=t[i];
 return (a>=v&&recloop(t,n,i+1,a-v,b,c))|| (b>=v&&recloop(t,n,i+1,a,b-v,c))||(c>=v&&b!=c&&recloop(t,n,i+1,a,b,c-v));
}
template<size_t K> bool fit(const array<int,K>&x,int j){
 int t[50];for(int i=0;i<j;i++)t[i]=x[i];t[j]=x[j-1];sort(t,t+j+1,greater<int>());
 int a=AA,b=CC,c=CC;bool pass=true;for(int i=0;i<=j;i++){
  if(a>=b&&a>=c)a-=t[i];else if(b>=c)b-=t[i];else c-=t[i];
  if(min(a,min(b,c))<0){pass=false;break;}}
 if(pass)return true;
 return recloop(t,j+1,0,AA,CC,CC);
}

template<int J> bool tighten(Box<J>& z){
 for(int rep=0;rep<5;rep++){
  for(int i=J-2;i>=0;i--)z.l[i]=max(z.l[i],z.l[i+1]);
  for(int i=1;i<J;i++)z.u[i]=min(z.u[i],z.u[i-1]);
  for(int j=0;j<J;j+=2){
   long long S=0;for(int i=0;i<j;i++)S+=z.l[i];
   if(S+3LL*z.l[j]>BB)return false;
   z.u[j]=min(z.u[j],(int)((BB-S+2)/3));
   for(int i=0;i<j;i++)z.u[i]=min(z.u[i],(int)(BB-S+z.l[i]-3LL*z.l[j]));
  }
  long long S=0;for(int i=0;i<J-1;i++)S+=z.u[i];
  z.l[J-1]=max(z.l[J-1],(int)((AA+2LL*CC-S)/4));
  for(int i=0;i<J-1;i++)z.l[i]=max(z.l[i],(int)(AA+2LL*CC-S+z.u[i]-4LL*z.u[J-1]));
  for(int i=0;i<J;i++)if(z.l[i]>=z.u[i])return false;
 }
 return true;
}
template<int J> bool absorb_rec(const Box<J>&z,int k,int i,int au,int bu,int cu,int al,int bl,int cl){
 if(au>AA||bu>CC||cu>CC)return false;
 if(i==k)return al>=AA-GAP||bl>=CC-GAP||cl>=CC-GAP;
 int u=z.u[i],l=z.l[i];
 return absorb_rec(z,k,i+1,au+u,bu,cu,al+l,bl,cl)
       ||absorb_rec(z,k,i+1,au,bu+u,cu,al,bl+l,cl)
       ||absorb_rec(z,k,i+1,au,bu,cu+u,al,bl,cl+l);
}

template<int J> U weight(Box<J>& z){
 if(!tighten(z))return 0;
 long long S=0;for(int j=0;j<J;j++){
  if(j+1<J&&z.u[j]<z.l[j+1])return 0;
  if(j%2==0&&S+3LL*z.l[j]>BB)return 0;S+=z.l[j];
 }
 long long T=0;for(int i=0;i<J-1;i++)T+=z.u[i];
 if(T+4LL*z.u[J-1]<AA+2*CC)return 0; // first unsafe necessary
 // discard certainly unsafe earlier prefixes
 for(int j=1;j<J;j+=2)if(!fit(z.l,j))return 0;
 // an absorbing robust prefix assignment suffices for all its continuations
 for(int j=2;j<J;j+=2)if(absorb_rec(z,j,0,0,0,0,0,0,0))return 0;
 // discard certainly safe final prefix
 if(fit(z.u,J))return 0;
 long long v=BB-S-2LL*z.l[J-1];if(v<=0)return 0;
 // f(s)/(2e^gamma) <= min((s-2)/s, 0.232), since true first bad s<3.
 U g1=mulup(Q,(U)v,(U)(BB-S)),g2=232000000000000ULL;
 U q=mulup(min(g1,g2),BB,z.l[J-1]);
 for(int i=0;i<J;i++){if(z.u[i]<=z.l[i])return 0;q=mulup(q,z.u[i]-z.l[i],z.l[i]);}
 return q;
}
template<int J> void initial(int i,int last,const vector<pair<int,int>>& bins,Box<J> &z,priority_queue<Box<J>>&pq,I& tot,long long &cnt){
 if(i==J){U w=weight(z);if(w){z.weight=w;pq.push(z);tot+=w;cnt++;}return;}
 for(int v=last;v>=0;v--){
 z.l[i]=bins[v].first;z.u[i]=bins[v].second;
 if(i%2==0){long long S=0;for(int j=0;j<i;j++)S+=z.l[j];if(S+3LL*z.l[i]>BB)continue;
 if(i+1<J&&!fit(z.l,i+1))continue;}
 if(i%2==1&&i+1<J&&absorb_rec(z,i+1,0,0,0,0,0,0,0))continue;
 initial(i+1,v,bins,z,pq,tot,cnt);
 }
}
string i_str(I v){if(v==0)return "0";string s="";while(v){s.push_back('0'+v%10);v/=10;}reverse(s.begin(),s.end());return s;}
template<int J> void run(long long iters,long double threshold){
 vector<pair<int,int>> bins;for(int l=GAP;l<WW;){int u=min(WW,(int)(l*2LL));bins.push_back({l,u});l=u;}
 priority_queue<Box<J>>pq;I tot=0;long long cnt=0;Box<J>z;initial(0,bins.size()-1,bins,z,pq,tot,cnt);
 cerr<<"initial "<<J<<" cells "<<cnt<<" upper "<<(long double)tot/Q<<"\n";
 long long i=0;
 while(i<iters&&!pq.empty()&&(long double)tot/Q>threshold){
 auto z=pq.top();pq.pop();tot-=z.weight;
 int j=-1;double ratio=0;bool ambiguous=fit(z.l,J);for(int k=0;k<J;k++){int d=z.u[k]-z.l[k];double q=ambiguous?d:(double)d/z.l[k];if(d>1&&q>ratio){ratio=q;j=k;}}
 if(j<0){tot+=z.weight;break;}
 int m=(z.l[j]+z.u[j])/2;auto y=z;z.u[j]=m;y.l[j]=m;
 auto w=weight(z);if(w){z.weight=w;pq.push(z);tot+=w;}w=weight(y);if(w){y.weight=w;pq.push(y);tot+=w;}
 ++i;if(i%100000==0)cerr<<"j "<<J<<" i "<<i<<" upper "<<(long double)tot/Q<<" boxes "<<pq.size()<<"\n";
 }
 cout<<"j="<<J<<" iterations="<<i<<" exact_box_upper="<<i_str(tot)<<"/"<<Q<<" approx="<<(long double)tot/Q<<" cells="<<pq.size()<<"\n";
}
int main(int argc,char**argv){int j=atoi(argv[1]);long long it=atoll(argv[2]);long double t=atof(argv[3]);if(j==3)run<3>(it,t);if(j==5)run<5>(it,t);if(j==7)run<7>(it,t);if(j==9)run<9>(it,t);if(j==11)run<11>(it,t);if(j==13)run<13>(it,t);if(j==15)run<15>(it,t);if(j==17)run<17>(it,t);if(j==19)run<19>(it,t);if(j==21)run<21>(it,t);if(j==23)run<23>(it,t);if(j==25)run<25>(it,t);return 0;}
