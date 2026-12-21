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
let src=['app.js','ext.js','ext2.js','ext3.js','ext4.js','ext5.js','ext6.js','ext7.js','ext8.js','ext9.js','ext10.js','ext11.js','ext12.js','ext13.js','ext14.js','ext15.js','ext16.js','ext17.js','ext18.js','ext19.js','ext20.js','ext21.js','ext22.js','ext23.js','ext24.js','ext25.js','ext26.js','ext27.js','ext28.js','ext29.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').replace(/\ninit\(\);\n/,'\n');
src+=`
globalThis.X={ses29:S=>ses29(S),setS:v=>{S29=v},getS:()=>S29,load:()=>loadS29(),html:()=>el._h,sesHtml:()=>sesHtml29(),bilan:()=>bilan29(),A,render,setUser:u=>{user=u},setView:v=>{view=v},mev:()=>mev(),LS,facts:()=>facts24(blk24(),nxt24(blk24())),weekStart,cdDay,sub:()=>st29.textContent};`;
(0,eval)(src);

const X=globalThis.X,o={};global.confirm=()=>true;
const D=864e5,now=Date.now();
const R=(ex,mu,w,r,k)=>Array.from({length:k||3},()=>({ex:ex,mu:mu,w:w,r:r,wu:false}));
const mk=(ago,day,rows)=>({d:new Date(now-ago*D).toISOString(),day:day,rows:rows,dur:50});
const S=(l)=>l.map(x=>({d:x.d,day:x.day,dur:50,rows:x.rows}));
/* 1 : pas assez de séances */
X.setS(S([mk(5,'A',R('Développé couché barre','Pectoraux',60,8)),mk(2,'B',R('Squat Smith','Quadriceps',90,8))]));
o.few=X.ses29(X.getS())===null&&/au moins 3 séances/.test(X.sesHtml());
/* 2 : progression régulière */
let l=[];for(let i=0;i<6;i++)l.push(mk(18-i*3,i%2?'B':'A',[].concat(R('Développé couché barre','Pectoraux',60+i*2.5,8),R('Rowing barre','Dos',70+i*2,8),R('Squat Smith','Quadriceps',90,8,4))));
X.setS(S(l));let r=X.ses29(X.getS());
o.up=r&&r.ex.up.some(x=>x.ex=='Développé couché barre')&&r.n==6&&!r.fl.some(f=>f.t=='Plateau général'||f.t=='Plusieurs exercices en recul');
o.perW=r&&r.perW>2&&r.perW<2.6&&Math.abs(r.gAvg-3)<0.1;
/* 3 : hausse brutale du volume */
l=[];for(let i=0;i<6;i++)l.push(mk(18-i*3,'A',R('Développé couché barre','Pectoraux',60,8,i>=3?8:3)));
X.setS(S(l));r=X.ses29(X.getS());o.spike=r.fl.some(f=>f.t=='Charge de séance en forte hausse')&&r.ratio>1.3;
/* 4 : baisse */
l=[];for(let i=0;i<6;i++)l.push(mk(18-i*3,'A',R('Développé couché barre','Pectoraux',60,8,i>=3?2:6)));
X.setS(S(l));r=X.ses29(X.getS());o.drop=r.fl.some(f=>f.t=='Charge de séance en baisse');
/* 5 : recul sur plusieurs exercices */
l=[];for(let i=0;i<5;i++)l.push(mk(15-i*3,'A',[].concat(R('Développé couché barre','Pectoraux',i==4?50:60,8),R('Rowing barre','Dos',i==4?50:70,8),R('Squat Smith','Quadriceps',i==4?70:90,8))));
X.setS(S(l));r=X.ses29(X.getS());o.down=r.ex.down.length==3&&r.fl.some(f=>f.t=='Plusieurs exercices en recul'&&f.s.includes('kno'));
/* 6 : perte de répétitions dans la séance */
l=[];for(let i=0;i<4;i++)l.push(mk(12-i*3,'A',[].concat([10,8,6].map(rr=>({ex:'Développé couché barre',mu:'Pectoraux',w:60,r:rr,wu:false})),[10,7,5].map(rr=>({ex:'Rowing barre',mu:'Dos',w:60,r:rr,wu:false})))));
X.setS(S(l));r=X.ses29(X.getS());o.reps=r.drop>0.3&&r.fl.some(f=>f.t=='Perte de répétitions dans la séance');
/* 7 : pause */
l=[];for(let i=0;i<4;i++)l.push(mk(25-i*3,'A',R('Développé couché barre','Pectoraux',60,8)));
X.setS(S(l));r=X.ses29(X.getS());o.pause=r.fl.some(f=>f.t=='Pause depuis la dernière séance'&&f.s.includes('acsm'));
/* 8 : muscles oubliés */
l=[];for(let i=0;i<6;i++)l.push(mk(15-i*2,'A',[].concat(R('Développé couché barre','Pectoraux',60,8),R('Rowing barre','Dos',60,8))));
X.setS(S(l));r=X.ses29(X.getS());const mf=r.fl.find(f=>f.t=='Muscles oubliés');o.miss=!!mf&&/Quadriceps/.test(mf.m)&&!/Pectoraux/.test(mf.m);
/* 9 : sommeil et performance (association) */
const fe={};l=[];for(let i=0;i<8;i++){const lowN=i%2==0,ago=24-i*3;l.push(mk(ago,'A',R('Développé couché barre','Pectoraux',lowN?55:62,8)));fe[X.cdDay(now-ago*D)]={k0:3,k1:2,k2:lowN?1:4}}
localStorage.setItem('forge_feel',JSON.stringify(fe));X.setS(S(l));r=X.ses29(X.getS());
o.sleep=r.fl.some(f=>f.t=='Sommeil et performance'&&f.s.includes('kno')&&/association/.test(f.m));
localStorage.setItem('forge_feel','{}');r=X.ses29(X.getS());o.noSleep=!r.fl.some(f=>f.t=='Sommeil et performance');
/* 10 : chargement invité depuis l'historique local */
const gl=[];for(let i=0;i<5;i++)gl.push(mk(12-i*2,'Full A',R('Développé couché barre','Pectoraux',60+i,8)));
localStorage.setItem('forge_hist',JSON.stringify(gl));X.setUser(null);
X.load().then(()=>{
 o.guest=X.getS().length==5&&X.getS()[0].rows.length==3;
 /* 11 : chargement connecté (Supabase simulé, séries imbriquées) */
 DB.workouts=[];for(let i=0;i<4;i++)DB.workouts.push({performed_at:new Date(now-(9-i*2)*D).toISOString(),day:'Haut',duration_min:50,workout_sets:[{exercise:'Rowing barre',muscle:'Dos',weight:70+i,reps:8,is_warmup:false,set_number:1},{exercise:'Rowing barre',muscle:'Dos',weight:40,reps:10,is_warmup:true,set_number:0}]});
 X.setUser({id:'u1',email:'a@b.c'});localStorage.setItem('forge_pending','[]');
 return X.load()}).then(()=>{
 o.cloud=X.getS().length==4&&X.getS().every(s=>s.rows.length==1)&&X.getS()[0].d<X.getS()[3].d;
 X.setUser(null);
 /* 12 : bilan global et vue complète */
 l=[];for(let i=0;i<6;i++)l.push(mk(18-i*3,'A',[].concat(R('Développé couché barre','Pectoraux',i==5?50:60,8),R('Rowing barre','Dos',i==5?50:70,8),R('Squat Smith','Quadriceps',i==5?70:90,8))));
 X.setS(S(l));const b=X.bilan();
 o.bilan=b.length>0&&b.length<=5&&b.some(x=>x.g=='Séances')&&b.every(x=>x.t&&x.m&&x.g);
 X.setView('ana');X.render();const h=X.html();
 o.view=/Bilan global du coach/.test(h)&&/Analyse des dernières séances/.test(h)&&/Les 7 derniers jours/.test(h)&&h.indexOf('Bilan global')<h.indexOf('Les 7 derniers jours')&&h.indexOf('Analyse des dernières séances')<h.indexOf('Principes d’entraînement');
 o.clean=!/undefined|NaN|\[object/.test(h);
 o.src=/Knowles OE et al/.test(h);
 /* 13 : le coach de l'accueil reprend le signal des séances */
 const f=X.facts();o.home=f.length>=1&&f.length<=3&&/Plusieurs exercices en recul/.test(f[0]);
 /* 14 : menu Progrès sans défilement horizontal, version */
 const cs=fs.readFileSync('ext29.js','utf8');o.menu=/\.sub28\{flex-wrap:wrap;overflow:visible/.test(cs)&&/html,body\{max-width:100%;overflow-x:hidden\}/.test(cs);
 o.ver=/Forge v35/.test(X.mev());
 console.log(JSON.stringify(o))})
