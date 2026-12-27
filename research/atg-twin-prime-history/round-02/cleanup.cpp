#include <cmath>
#include <algorithm>
#include <cstdint>
#include <iostream>
#include <vector>
#include <iomanip>
int main(){
 std::vector<unsigned> prevF(1,0);
 for(unsigned B: {5,7,11,13,17,19,23}){
  std::vector<unsigned> ps; unsigned n=1;
  for(unsigned p: {5,7,11,13,17,19,23}) if(p<=B){ps.push_back(p);n*=p;}
  std::vector<unsigned> F(n), mass(n);
  std::vector<uint16_t> top(n);
  std::vector<uint64_t> tail(30),steps(30),wgt(30);
  for(unsigned i=0;i<n;i++){
   unsigned lab=0;
   for(auto p:ps){auto s=(6ull*i)%p;if(s==1 || s==p-1){lab=p;break;}}
   if(!lab){F[i]=i;continue;}
   unsigned d=(lab+(lab%6==5?1:-1))/6;
   if(i<d)return 2;
   F[i]=F[i-d];
   top[i]=top[i-d]+(lab==B);
  }
  unsigned ng=0,mx=0,md=0;
  uint64_t active=0, repeats=0, top_total=0;unsigned rep_example=n;
  unsigned pa=prevF.size();
  std::vector<uint8_t> active_per_old_residue(pa,0);
  for(unsigned i=0;i<n;i++){
   unsigned old=i-i%pa+prevF[i%pa];
   auto v=(6ull*old)%B;
   bool change=(v==1 || v==B-1);
   if((F[i]!=old)!=change || (top[i]>0)!=change)return 3;
   active+=change;active_per_old_residue[i%pa]+=change;repeats+=top[i]>1;top_total+=top[i];
   if(top[i]>1)rep_example=std::min(rep_example,i);
  }
  if(active*B!=2ull*n)return 4;
  for(unsigned j=0;j<pa;j++)if(active_per_old_residue[j]!=2)return 6;
  std::cout<<"record "<<B<<" active "<<active<<" repeated "<<repeats<<" p_fires "<<top_total<<" example "<<rep_example<<'\n';
  if(rep_example<n){
    unsigned i=rep_example;std::cout<<"trace ";
    while(i!=F[i]){
      unsigned lab=0;
      for(auto p:ps){auto v=(6ull*i)%p;if(v==1||v==p-1){lab=p;break;}}
      if(!lab)return 5;std::cout<<6ull*i<<'('<<lab<<") ";
      i-=(lab+(lab%6==5?1:-1))/6;
    }
    std::cout<<6ull*i<<'\n';
  }
  uint64_t ds=0,e=0;long double d2=0;
  for(unsigned i=0;i<n;i++){
   auto f=F[i];++mass[f];auto d=i-f;ds+=d;d2+=(long double)d*d;md=std::max(md,d);
   for(unsigned j=0;j<30 && (1ULL<<j)<=d;j++)tail[j]++;
  }
  for(unsigned i=0;i<n;i++){auto m=mass[i];if(m)ng++;mx=std::max(mx,m);e+=(uint64_t)m*m;for(unsigned j=0;j<30&&(1ULL<<j)<=m;j++)wgt[j]+=m;}
  std::cout<<B<<' '<<n<<" gates "<<ng<<" mean_disp_sites "<<double(ds)/n<<" rms_disp "<<double(sqrt(d2/n))<<" max_disp "<<md<<" energy "<<double(e)/n<<" uniform_gate "<<double(n)/ng<<" max_mass "<<mx<<'\n';
  std::cout<<" tail ";for(int j=0;j<30&&tail[j];j++)std::cout<<(1ULL<<j)<<':'<<double(tail[j])/n<<' ';std::cout<<'\n';
  std::cout<<" mass_tail ";for(int j=0;j<30&&wgt[j];j++)std::cout<<(1ULL<<j)<<':'<<double(wgt[j])/n<<' ';std::cout<<std::endl;
  prevF.swap(F);
 }
}
