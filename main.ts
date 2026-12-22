import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let f=R('/input')[0],r=F('/input/'+f,'utf8').split('\n').slice(0,-1),d=c=>c>'/'&&c<':'
let c=(a,b)=>{let i=0,j=0;while(i<a.length&&j<b.length){let x=a[i],y=b[j]
if(d(x)&&d(y)){let p=i,q=j;while(d(a[i]))i++;while(d(b[j]))j++
let u=a.slice(p,i).replace(/^0+/,''),v=b.slice(q,j).replace(/^0+/,''),t=u.length-v.length||(u<v?-1:u>v?1:0)
if(t)return t}else{if(x!=y)return x<y?-1:1;i++;j++}}
return(i<a.length)-(j<b.length)}
r.sort((a,b)=>c(a.split('\t')[1],b.split('\t')[1]))
W('/output/'+f.slice(0,-2)+'out',r.join('\n')+'\n')
