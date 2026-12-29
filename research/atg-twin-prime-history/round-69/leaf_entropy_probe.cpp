#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <iomanip>
#include <fstream>
#include <numeric>
#include <vector>
using namespace std;
int main(int argc,char**argv){
    uint32_t X=argc>1?strtoul(argv[1],nullptr,10):(1u<<22), Z=2*X+3;
    vector<uint32_t> spf(Z+1), primes;
    for(uint32_t i=2;i<=Z;i++){
        if(!spf[i]){spf[i]=i;primes.push_back(i);}
        for(uint32_t q:primes){if(q>spf[i] || uint64_t(i)*q>Z) break;spf[i*q]=q;}
    }
    vector<uint64_t> visits(Z+1);
    uint64_t nr=0,N=0;long double sumlog=0;
    for(uint32_t p:primes)if(p>X&&p<=2*X){visits[p]=1;nr++;sumlog+=logl(p);}
    vector<pair<uint32_t,uint64_t>> leaves;
    for(auto iter=primes.rbegin();iter!=primes.rend();++iter){uint32_t p=*iter; if(p<=3||!visits[p]) continue;uint64_t w=visits[p]; uint32_t d=(p%6==1)?p-2:p+2;
        if(spf[d]==d){leaves.push_back({p,w});N+=w;continue;}
        while(d>1){uint32_t q=spf[d]; visits[q]+=w;d/=q;}
    }
    sort(leaves.begin(),leaves.end(),[](auto a,auto b){return a.second>b.second;});
    long double A=N/sumlog,H=0, mx=0;
    for(auto [p,n]:leaves){long double pi=(long double)n/N;H-=pi*logl(pi);mx=max(mx,pi);}
    long double z=expl(H-1/A), rho=z*mx, crit=rho<.5L?2*(1-rho)*logl(2*(1-rho))-1+2*rho:0;
    cout<<setprecision(14)<<"X="<<X<<" primes="<<nr<<" total_leaf_occurrences="<<N<<" distinct_terminal_labels_in_sample="<<leaves.size()<<"\n";
    cout<<"A_est="<<A<<" count_entropy="<<H<<" pi_max="<<mx<<" optimized_leaf_mass_est="<<z<<" rho_est="<<rho<<" multiset_bound_est="<<crit<<"\n";
    if(argc>2){ ofstream out(argv[2]); out<<setprecision(18); for(auto [p,n]:leaves) out<<p<<" "<<n<<" "<<z*(long double)n/N<<"\n"; }
    for(size_t i=0;i<min(size_t(12),leaves.size());i++)cout<<leaves[i].first<<" "<<leaves[i].second<<" "<<(long double)leaves[i].second/N<<"\n";
}
