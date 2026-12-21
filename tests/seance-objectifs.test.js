global.DB={workouts:[],workout_sets:[],cardio_sessions:[],body_weights:[],body_measurements:[],user_data:[]};global.NID=0;global.OPS=[];global.CAP=[];
global.MOCK=t=>{const f=[];let op='select',rng=null,pend=null,sel=false;const q={select(){sel=true;return q},order(){return q},range(a,b){rng=[a,b];return q},eq(c,v){f.push(r=>r[c]==v);return q},in(c,vs){f.push(r=>vs.includes(r[c]));return q},gte(c,v){f.push(r=>r[c]>=v);return q},limit(){return q},lt(){return q},delete(){op='delete';return q},insert(o){op='insert';pend=Array.isArray(o)?o:[o];return q},upsert(){return q},single(){return q},
then(res,rej){let d=null;const rows=()=>(DB[t]||[]).filter(x=>f.every(g=>g(x)));if(op=='insert'){const n=pend.map(x=>Object.assign({id:'n'+(++NID)},x));n.forEach(x=>DB[t].push(x));OPS.push('ins:'+t+':'+n.length);d=sel?n[0]:null}else if(op=='delete'){const del=rows();DB[t]=DB[t].filter(x=>!del.includes(x));OPS.push('del:'+t);d=[]}else{let r=rows();if(rng)r=r.slice(rng[0],rng[1]+1);d=r}return Promise.resolve({data:d,error:null}).then(res,rej)}};return q};
const store={};global.localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]},get length(){return Object.keys(store).length},key:i=>Object.keys(store)[i]};
let SETS=[],NTS=[];
global.el={style:{},textContent:'',value:'',dataset:{},setAttribute(){},appendChild(){},classList:{contains(){return false},toggle(){}},set innerHTML(v){this._h=v},get innerHTML(){return this._h},querySelector(){return el},querySelectorAll(){return[]},closest(){return null}};
global.document={head:{appendChild(){}},body:{appendChild(){}},addEventListener(){},querySelector:()=>el,querySelectorAll:()=>[],createElement:()=>({set textContent(v){},set textContent(v){this._t=v},get innerHTML(){return String(this._t)},set innerHTML(v){}})};
const stub={from:t=>global.MOCK(t),auth:{onAuthStateChange(){},getSession:async()=>({data:{session:null}})}};global.window={scrollTo(){},scrollY:0,supabase:{createClient:()=>stub}};global.location={hash:'',pathname:'/'};global.history={replaceState(){}};global.navigator={};
global.setTimeout=()=>0;global.setInterval=()=>0;global.clearInterval=()=>{};
store['forge_guest']='1';
const fs=require('fs');
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js','ext26.js','ext27.js','ext28.js','ext29.js','ext30.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={curP:()=>curP(),setS:v=>{S29=v},SRset:v=>{SR=v},setCur:c=>{cur=c},wk:()=>wk(),gp,mev:()=>mev(),phase,unit:()=>unit()};`;
(0,eval)(src);

const X=globalThis.X,o={};global.confirm=()=>true;
const D=864e5,now=Date.now();
const P=X.gp(),k=Object.keys(P.d)[0],e0=P.d[k].e[0],e1=P.d[k].e[1],e2=P.d[k].e[2];
X.setCur({p:X.curP(),k:k,t:Date.now()});
const mkSR=(n,w,r,flat)=>Array.from({length:n},(_,i)=>({d:new Date(now-(n-i)*D).toISOString().slice(0,10),top:w,e1:flat?120:60+i*4,vol:900,n:3,best:w+'×'+r}));
/* aucun historique : pas d'objectif, pas d'erreur */
X.SRset({});X.setS(null);let h=X.wk();
o.none=!/Objectif :/.test(h)&&!/undefined|NaN|\[object/.test(h);
/* objectif du jour : double progression */
X.SRset({[e0[0]]:mkSR(3,100,8,false),[e1[0]]:mkSR(3,50,6,false)});h=X.wk();
const hi0=+String(e0[3]).split('-').pop(),lo0=+String(e0[3]).split('-')[0];
o.goalUp=/Objectif : 102,5 × /.test(h)&&/Dernière : 100×8/.test(h);
o.goalRep=/Objectif : 50 × 7/.test(h)&&/Dernière : 50×6/.test(h);
o.rir=/réserve/.test(h);
/* plateau : suggestion −10 % */
X.SRset({[e0[0]]:mkSR(5,100,8,true)});h=X.wk();
o.plateau=/Stagne : essaie 90 kg \(−10 %\)/.test(h);
/* alerte de prudence du coach en séance */
const R=(ex,mu,w,r,n)=>Array.from({length:n||3},()=>({ex:ex,mu:mu,w:w,r:r,wu:false}));
const S=[25,22,19,16].map(a=>({d:new Date(now-a*D).toISOString(),day:'A',dur:50,rows:R('Développé couché barre','Pectoraux',60,8)}));
X.setS(S);h=X.wk();
o.banner=/class=cb30/.test(h)&&/Pause depuis la dernière séance/.test(h);
X.setS([22,19,16,13].map((a,i)=>({d:new Date(now-a*D*0.2).toISOString(),day:'A',dur:50,rows:R('Développé couché barre','Pectoraux',60,8)})));h=X.wk();
o.noBanner=!/class=cb30/.test(h);
o.clean=!/undefined|NaN|\[object/.test(h);
o.ver=/Forge v36/.test(X.mev());
console.log(JSON.stringify(o));
