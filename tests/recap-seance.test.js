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
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js','ext26.js','ext27.js','ext28.js','ext29.js','ext30.js','ext31.js','ext32.js','ext33.js','ext34.js','ext35.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={A,curP:()=>curP(),setCur:c=>{cur=c},getView:()=>view,setView:v=>{view=v},setFin:f=>{fin35=f},fin:()=>finish(),scan:()=>scan35(),recap:()=>recapv(),rc:()=>RC35,skl:()=>SKL35,sumv:()=>sumv(),wk:()=>wk(),gp,mev:()=>mev(),setS:v=>{S29=v},ses:S=>ses29(S),html:()=>el._h,render,SRset:v=>{SR=v}};`;
(0,eval)(src);

const X=globalThis.X,o={};global.confirm=()=>true;
const P=X.gp(),k=Object.keys(P.d)[0];X.setCur({p:X.curP(),k:k,t:Date.now()});
const mkrow=(o_,n,ex,mu,w,r,ck,wu)=>({dataset:{o:String(o_),n:String(n),ex:ex,mu:mu,wu:wu?'1':'0'},querySelector:s=>s=='.ck'?{checked:ck}:s=='.w'?{value:String(w),classList:{add(){}}}:{value:String(r),classList:{add(){}}},closest:()=>null});
const setRows=l=>{global.document.querySelectorAll=s=>s=='.set'?l:[]};
const full=(o_,ex,mu,w,r,ns)=>Array.from({length:ns||3},(_,i)=>mkrow(o_,i+1,ex,mu,w,r,true,false));
let finCalls=0;X.setFin(async()=>{finCalls++});
/* 1 : tout est fait -> pas de récapitulatif */
X.setView('wk');setRows([].concat(full(0,'Hack squat','Quadriceps',100,8),full(1,'Développé couché barre','Pectoraux',60,8)));
X.fin().then(()=>{
 o.allDone=finCalls==1&&X.getView()=='wk';
 /* 2 : exercice sauté + partiel + donnée manquante */
 finCalls=0;X.setView('wk');
 setRows([].concat(full(0,'Hack squat','Quadriceps',100,8),
  [mkrow(1,1,'Développé couché barre','Pectoraux',60,8,true,false),mkrow(1,2,'Développé couché barre','Pectoraux',60,8,false,false),mkrow(1,3,'Développé couché barre','Pectoraux',60,8,false,false)],
  Array.from({length:3},(_,i)=>mkrow(2,i+1,'Rowing barre','Dos',70,8,false,false)),
  [mkrow(3,1,'Leg curl assis','Ischios',40,0,true,false),mkrow(3,2,'Leg curl assis','Ischios',40,10,true,false)],
  [mkrow(4,1,'Pompes','Pectoraux',0,12,true,false)],
  [mkrow(5,1,'Presse à cuisses','Quadriceps',0,10,true,false)]));
 return X.fin()}).then(()=>{
 const sc=X.scan(),by={};sc.forEach(x=>by[x.o]=x);
 o.scan=by[0].st=='done'&&by[1].st=='part'&&by[1].n==1&&by[1].tot==3&&by[2].st=='none'&&by[3].st=='inc'&&by[3].miss.join()=='1'&&by[4].st=='done'&&by[5].st=='inc';
 o.recapView=finCalls==0&&X.getView()=='recap';
 X.render();const h=X.html();
 o.recapUi=/Avant de terminer/.test(h)&&/Rowing barre/.test(h)&&/Sauté/.test(h)&&/Partiel/.test(h)&&/À compléter/.test(h)&&/Leg curl assis/.test(h)&&/Terminer quand même/.test(h)&&/Revenir à la séance/.test(h)&&/data-a=rcgo data-v=2/.test(h)&&!/Hack squat/.test(h)&&/rappelés/.test(h);
 o.recapClean=!/undefined|NaN|\[object/.test(h);
 /* poids du corps : pas signalé ; machine sans charge : signalé */
 o.bodyweight=!/>Pompes</.test(h)&&/Presse à cuisses/.test(h);
 /* 3 : revenir */
 X.A.rcback();o.back=X.getView()=='wk'&&finCalls==0;
 /* 4 : compléter */
 X.setView('recap');X.A.rcgo('2');o.go=X.getView()=='wk';
 /* 5 : terminer quand même */
 X.setView('recap');localStorage.setItem('forge_skips','[]');X.A.rcfin();return new Promise(r=>setImmediate(r))}).then(()=>{
 o.force=finCalls==1;
 const sk=JSON.parse(localStorage.getItem('forge_skips')||'[]');
 o.log=sk.length==1&&sk[0].day==P.d[k].n&&sk[0].ex.join()=='Rowing barre';
 o.sum=/Exercices non faits/.test(X.sumv())&&/Rowing barre/.test(X.sumv());
 /* 6 : rien de coché -> comportement d'origine */
 finCalls=0;X.setView('wk');setRows(Array.from({length:3},(_,i)=>mkrow(0,i+1,'Hack squat','Quadriceps',100,8,false,false)));
 return X.fin()}).then(()=>{
 o.noneAll=finCalls==1&&X.getView()=='wk';
 /* 7 : rappel en début de séance */
 localStorage.setItem('forge_skips',JSON.stringify([{d:new Date().toISOString(),day:P.d[k].n,ex:['Rowing barre','Curl barre EZ']}]));
 let h2=X.wk();o.reminder=/Rappel/.test(h2)&&/Rowing barre, Curl barre EZ/.test(h2)&&!/undefined|NaN/.test(h2);
 localStorage.setItem('forge_skips',JSON.stringify([{d:new Date(Date.now()-40*864e5).toISOString(),day:P.d[k].n,ex:['Vieux']}]));
 o.reminderOld=!/La dernière fois, tu as sauté/.test(X.wk());
 /* 8 : signal du coach */
 const D=864e5,now=Date.now(),R=(ex,mu,w,r)=>Array.from({length:3},()=>({ex:ex,mu:mu,w:w,r:r,wu:false}));
 const S=[9,6,3].map(a=>({d:new Date(now-a*D).toISOString(),day:'A',dur:50,rows:R('Développé couché barre','Pectoraux',60,8)}));
 localStorage.setItem('forge_skips',JSON.stringify([{d:new Date(now-2*D).toISOString(),day:'A',ex:['Rowing barre']},{d:new Date(now-5*D).toISOString(),day:'A',ex:['Rowing barre','Curl']}]));
 const r1=X.ses(S);o.coach=r1.fl.some(f=>f.t=='Exercices souvent sautés'&&/Rowing barre/.test(f.m)&&!/Curl\b/.test(f.m.split(':')[0]));
 localStorage.setItem('forge_skips',JSON.stringify([{d:new Date(now-2*D).toISOString(),day:'A',ex:['Rowing barre']}]));
 o.coachOnce=!X.ses(S).fl.some(f=>f.t=='Exercices souvent sautés');
 o.ver=/Forge v40/.test(X.mev());
 console.log(JSON.stringify(o))});
