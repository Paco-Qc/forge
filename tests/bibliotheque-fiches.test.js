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
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js','ext26.js','ext27.js','ext28.js','ext29.js','ext30.js','ext31.js','ext32.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={EX:()=>EX,MAP:()=>MAP,DG:()=>DG,CUE:()=>CUE,FI:()=>FI32,arc:n=>arc32(n),fiche:(n,o)=>fiche32(n,o),NX:()=>NX32,MU:()=>MU,EQL:()=>EQL21,xl:v=>{XL=v;return xlList()},SRset:v=>{SR=v}};`;
(0,eval)(src);

const X=globalThis.X,o={};global.confirm=()=>true;
const EX=X.EX(),MAP=X.MAP(),DG=X.DG(),CUE=X.CUE(),FI=X.FI(),MU=X.MU(),EQL=X.EQL();
o.count=EX.length>=208&&X.NX().length==25;
const names=EX.map(e=>e[0]);o.unique=new Set(names).size==names.length;
o.muscle=EX.every(e=>MU.includes(e[1]));
o.equip=EX.every(e=>EQL[e[2]]);
o.type=EX.every(e=>e[3]=='c'||e[3]=='i');
o.map=EX.every(e=>MAP[e[0]]);
o.svg=EX.every(e=>{const s=DG[MAP[e[0]]];return typeof s=='string'&&s.startsWith('<svg')&&/viewBox=/.test(s)&&s.includes('</svg>')&&(s.match(/<svg/g)||[]).length==1});
o.cue=EX.every(e=>{const c=CUE[MAP[e[0]]];return typeof c=='string'&&c.length>=60&&!/undefined/.test(c)});
o.fiche=EX.every(e=>{const a=X.arc(e[0]);const f=a&&FI[a];return f&&f[0]&&Array.isArray(f[2])&&f[2].length>=2&&f[3]&&f[4]});
o.noundef=EX.every(e=>!/undefined|NaN|\[object/.test(X.fiche(e[0],false)));
o.fich=/Fiche complète du mouvement/.test(X.fiche('Développé couché barre',true))&&/Erreurs fréquentes/.test(X.fiche('Squat barre',false))&&/Sécurité/.test(X.fiche('Planche (gainage)',false))&&/<details class=fi32 open>/.test(X.fiche('Squat barre',true));
const nm=['Rowing Pendlay','Rack pull','Landmine press','Fentes avant haltères','Glute-ham raise','Nordic curl','Pull-through poulie','Frog pump','Curl Bayesian poulie','JM press','Planche (gainage)','Planche latérale'];
o.new=nm.every(n=>names.includes(n)&&MAP[n]&&X.arc(n));
const h=X.xl({q:'',mu:'Abdos',eq:'',open:'Planche (gainage)'});o.lib=/Fiche complète du mouvement/.test(h)&&/Planche/.test(h)&&!/undefined|NaN/.test(h);
const per={};EX.forEach(e=>{per[e[1]]=(per[e[1]]||0)+1});o.perMuscle=MU.every(m=>per[m]>=10);
console.log(JSON.stringify(o));
