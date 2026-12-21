
const store={};global.localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
let SETS=[],NTS=[];
global.el={style:{},textContent:'',value:'',dataset:{},setAttribute(){},appendChild(){},classList:{contains(){return false},toggle(){}},set innerHTML(v){this._h=v},get innerHTML(){return this._h},querySelector(){return el},querySelectorAll(){return[]},closest(){return null}};
global.document={head:{appendChild(){}},body:{appendChild(){}},addEventListener(){},querySelector:()=>el,querySelectorAll:(s)=>s=='.set'?SETS:s=='.nt'?NTS:[],createElement:()=>({set textContent(v){},set textContent(v){this._t=v},get innerHTML(){return String(this._t)},set innerHTML(v){}})};
global.CAP=[];const mkp=(v)=>{const p=Promise.resolve(v);p.select=()=>({single:()=>Promise.resolve({data:{id:'wid'},error:null})});p.order=()=>p;p.limit=()=>p;p.eq=()=>p;return p};const stub={from:()=>({insert:o=>{CAP.push(o);return mkp({data:null,error:null})},select:()=>mkp({data:[],error:null}),delete:()=>mkp({}),upsert:()=>mkp({})}),auth:{onAuthStateChange(){},getSession:async()=>({data:{session:null}})}};global.window={scrollTo(){},scrollY:0,supabase:{createClient:()=>stub}};global.location={hash:'',pathname:'/'};global.history={replaceState(){}};global.navigator={};
global.setTimeout=()=>0;global.setInterval=()=>0;global.clearInterval=()=>{};
const mk=(ex,mu,o,n,w,r,ck,wu)=>({dataset:{ex,mu,o:String(o),n:String(n),wu:wu?'1':'0'},querySelector(s){return s=='.ck'?{checked:ck}:s=='.w'?{value:String(w)}:{value:String(r)}}});
store['forge_guest']='1';
const fs=require('fs');

let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src=src.replace("function ik(a,b,l1,l2,pr){","function ik(a,b,l1,l2,pr){{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d>l1+l2||d<Math.abs(l1-l2)){(globalThis.RCH=globalThis.RCH||[]).push([globalThis.CTX,Math.round(d),l1+l2])}}");
src+=`
globalThis.X={EX,MAP,DG,POSE,CUE,PD7,genAdv,SP7,LM7,gp,A,wk,setCur:v=>{cur=v},gsr:()=>gs,home,TP7,LIST7,sv,unit,B};`;
(0,eval)(src);
const X=globalThis.X;const out={};
// pictos
out.exN=X.EX.length;out.noMap=X.EX.filter(e=>!X.MAP[e[0]]).map(e=>e[0]);out.noDG=[...new Set(X.EX.map(e=>X.MAP[e[0]]))].filter(k=>!X.DG[k]||!X.CUE[k]);
globalThis.RCH=[];const reach={};Object.keys(X.PD7).forEach(k=>X.PD7[k].forEach((f,i)=>{globalThis.CTX=k+i;f()}));out.reach=globalThis.RCH.filter(r=>r[0]);
const bad=[];Object.keys(X.POSE).forEach(k=>X.POSE[k].forEach((p,i)=>{let xs=[],ys=[];[...p.matchAll(/points='([^']+)'/g)].forEach(m=>m[1].split(' ').forEach(q=>{const [x,y]=q.split(',').map(Number);xs.push(x);ys.push(y)}));[...p.matchAll(/c([xy])='(-?[\d.]+)'/g)].forEach(m=>(m[1]=='x'?xs:ys).push(+m[2]));[...p.matchAll(/([xy])([12])='(-?[\d.]+)'/g)].forEach(m=>(m[1]=='x'?xs:ys).push(+m[3]));
if([...xs,...ys].some(v=>isNaN(v))||Math.min(...xs)<-2||Math.max(...xs)>102||Math.min(...ys)<-16||Math.max(...ys)>98)bad.push([k,i,Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)])}));out.bad=bad;
// generator
const probs=[];let n=0;const gsx=X.gsr();
const names=new Set(X.EX.map(e=>e[0]));
for(const sp of Object.keys(X.SP7))for(const d of X.SP7[sp].dd)for(const goal of ['hyper','force','pow'])for(const lvl of ['int','av','el'])for(const meth of ['std','hard'])for(const eq of ['gym','dumb'])for(const lim of [[],['sd','ss','sh','sk']])for(const time of [60,120])for(const foc of [[],['Dos','Épaules','Biceps']]){
 const p={mode:'adv',sp7:sp,days:d,goal,lvl,meth,eq,lim,time,foc,rec:'bon'};let r;try{r=X.genAdv(p,n%3)}catch(e){probs.push(['throw',sp,d,e.message]);continue}n++;
 const ks=Object.keys(r.d);if(ks.length!=d)probs.push(['days',sp,d,ks.length]);
 ks.forEach(k=>{const e=r.d[k].e;const nm=e.map(x=>x[0]);if(new Set(nm).size!=nm.length)probs.push(['dup',sp,d,k]);if(e.length>({60:5,120:8}[time]))probs.push(['cap',sp,d,k,e.length]);if(e.length<3)probs.push(['short',sp,d,k,e.length,eq,lim.length]);
  e.forEach(x=>{const ex=X.EX.find(z=>z[0]==x[0]);if(!ex)probs.push(['unknown',x[0]]);else{ if(eq=='dumb'&&ex[2]=='g')probs.push(['equip',x[0]]); if(lim.includes('sd')&&ex[4]=='hinge')probs.push(['lim sd',x[0]]);if(lim.includes('ss')&&ex[4]=='squat')probs.push(['lim ss',x[0]]);if(lim.includes('sh')&&ex[4]=='oh')probs.push(['lim sh',x[0]]);if(lim.includes('sk')&&ex[4]=='knee')probs.push(['lim sk',x[0]])}
   if(!X.MAP[x[0]])probs.push(['nomap',x[0]]);if(!(x[2]>=2&&x[2]<=6))probs.push(['sets',x[0],x[2]]);if(!/^\d+-\d+$/.test(x[3]))probs.push(['reps',x[3]]);if(typeof x[4]!='string'||!x[4])probs.push(['note',x[0]])})});
}
out.combos=n;const uniq={};probs.forEach(p=>{const k=p.slice(0,1).concat(p.length>3?[]:p.slice(1)).join('|');uniq[k]=(uniq[k]||0)+1});out.probs=probs.filter(p=>p[0]=='short').slice(0,8);out.nprobs=probs.length;
// volumes de référence
const ref=(sp,d)=>{const r=X.genAdv({mode:'adv',sp7:sp,days:d,goal:'hyper',lvl:'av',meth:'std',eq:'gym',lim:[],time:75,foc:[],rec:'bon'},0);return Object.keys(r.vol).map(m=>m+':'+r.vol[m]+'/'+r.fq[m]).join(' ')};
out.ref={ppl6:ref('ppl',6),ul4:ref('ul',4),bro5:ref('bro',5),phul4:ref('phul',4),arn6:ref('arn',6),full3:ref('full',3)};
console.log(JSON.stringify(out,null,0));
